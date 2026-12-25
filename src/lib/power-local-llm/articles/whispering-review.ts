// Whispering Review: open-source dictation app by Epicenter
// Slug: whispering-review
// Sources read 2026-12-25 (no hands-on testing): github.com/EpicenterHQ/epicenter (root README, apps/whispering/README.md on main and at tag v7.11.0,
// release v7.11.0 and its notes, LICENSE, commit history, issue #2439). The project page epicenter.so/whispering/ is linked as the official page only
// (the README points to it); nothing on this page is sourced from it. No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Voice, Speech & Multimodal",
    "originalSource": "https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md",
    "nugget": {
      "angle": "download lags the source code",
      "fact": "The newest desktop download, Whispering 7.11.0, was published on 27 December 2025, while the README on the main branch describes a later build and says the 7.11.0 download predates its terminal commands.",
      "sourceUrl": "https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md",
      "readDate": "2026-12-25"
    },
    "title": "Whispering Review: Its Download Lags the Source Code",
    "seoTitle": "Whispering Review: Its Download Lags the Source Code",
    "intro": "Whispering is a free, open-source dictation app from the [Epicenter](https://github.com/EpicenterHQ/epicenter) project: press a shortcut, speak, press it again, and the text lands on your clipboard or at your cursor. The catch is the version. The newest desktop download is 7.11.0 from 27 December 2025, while the project's README describes a later build. This review is based on the repository, read on 25 December 2026; PromptQuorum has not installed or tested Whispering.",
    "metaDescription": "Whispering review: free open-source dictation with local models. Its newest download is from December 2025 and differs from the current README.",
    "twitterDescription": "Whispering review: the download is version 7.11.0 from December 2025, while the README describes a newer build. What that changes before you install.",
    "audience": "People who want free dictation on Mac, Windows or Linux and need to know which version they actually get, where audio goes and what has been reported as broken.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whispering review",
    "targetKeywords": [
      "whispering review",
      "whispering app",
      "epicenter whispering",
      "open source dictation app",
      "offline speech to text desktop",
      "whispering download"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Whispering is a free, AGPL-licensed dictation app for macOS, Windows and Linux that can transcribe on your own computer.** **The download you get is 7.11.0 from 27 December 2025; newer features described in the README are in the source code, not in that installer.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Whispering work offline?",
        "answer": "Yes, after you download a local model, according to the project README. If you pick a cloud transcription service instead, your audio is sent to that provider.",
        "bullets": [
          "No account is required.",
          "Downloads cover macOS on Apple silicon, Windows and Linux.",
          "Free and open source under AGPL-3.0."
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
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Whispering?",
        "anchor": "what-is-whispering"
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
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "What We Could Not Verify",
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
            "text": "Whispering is a free desktop app that turns a keyboard shortcut and your voice into pasted text."
          },
          {
            "type": "plain-terms",
            "text": "You can keep the speech recognition on your computer or hand it to a cloud service you choose; the installable version is a year older than the newest code."
          }
        ],
        "items": [
          "Version: 7.11.0, published 27 December 2025; the main branch was still receiving commits on 24 December 2026.",
          "Local engines in 7.11.0: Parakeet everywhere; Moonshine and Whisper C++ on macOS and Linux only.",
          "Analytics: the 7.11.0 README says anonymized event logging via Aptabase can be switched off in settings.",
          "Open report: a user says 7.11.0 crashes on Linux processors without AVX-512."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the GitHub repository, its release page and issue tracker. PromptQuorum has not installed or tested Whispering."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Whispering",
        "content": "**Check which Whispering you are installing before you rely on the documentation.**",
        "items": [
          "Not obvious from a download button: the [current README](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) documents terminal commands and says the 7.11.0 download predates them.",
          "Known limit: per the [7.11.0 release notes](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0), Windows builds offer only Parakeet for local transcription.",
          "Be careful: a [user report](https://github.com/EpicenterHQ/epicenter/issues/2439) says 7.11.0 stops with an illegal instruction error on some Linux CPUs; the issue was open when read.",
          "Alternatives: [Handy](/power-local-llm/handy-review) for a local-only workflow, [VoiceTypr](/power-local-llm/voicetypr-review) for a paid one-time app.",
          "What this page adds: the gap between the released installer and the source code, stated with dates."
        ],
        "note": "Read on 25 December 2026. Reports from users are not verified by PromptQuorum."
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "What Is Whispering?",
        "content": [
          "**Whispering is a dictation tool: a global shortcut starts and stops recording, and the text is copied or pasted.** It keeps recordings and transcripts as files on your computer, and you can search them in a History view.",
          "The code lives in the [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter) repository under AGPL-3.0, next to Epicenter's other software. The README says Whispering needs no Epicenter server to work."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The installers are on the [7.11.0 release page](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0).**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS",
            "How to get it": ".dmg for Apple silicon; no Intel Mac file in 7.11.0"
          },
          {
            "Option": "Windows",
            "How to get it": ".exe or .msi (64-bit)"
          },
          {
            "Option": "Linux",
            "How to get it": ".AppImage, .deb or .rpm"
          },
          {
            "Option": "Website",
            "How to get it": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/EpicenterHQ/epicenter) (AGPL-3.0)"
          }
        ],
        "note": "Version 7.11.0 is the newest desktop release on GitHub. Building the newer code yourself needs a developer setup."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**The points below come from the [current README](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) and may be ahead of the 7.11.0 installer.**"
        ],
        "items": [
          "**Cleanup.** A chat model you choose can tidy the text after transcription.",
          "**Dictionary.** Your own spellings and replacement rules, stored in a text file.",
          "**Model choice.** Parakeet and Nemotron models with a live preview on some of them.",
          "**Plain files.** Each transcript is saved as a Markdown file next to its audio."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With a local model the audio is processed on your computer; with a cloud service it goes to that service.** A cleanup service receives the transcript and instructions. The current README says server API keys are kept in the system credential store and offers an optional Epicenter account for shared preferences."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project's own statements, not audit results. The [7.11.0 README](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md) also describes opt-out analytics through Aptabase."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People who want a free dictation shortcut** and accept an installer that is a year old.",
          "**Users who switch between local and cloud transcription** with their own API key.",
          "**Developers** who are comfortable building the newer code from source."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Accuracy and speed.** PromptQuorum ran no dictation.",
          "**Network traffic.** Offline behaviour and analytics were not inspected.",
          "**Next release.** No date for a desktop release after 7.11.0 was found.",
          "**Intel Macs.** 7.11.0 lists no Intel Mac download."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / licence",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Handy](/power-local-llm/handy-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / licence": "Free / MIT",
            "Key difference": "Local Whisper or Parakeet models, pastes into any app"
          },
          {
            "App": "[Amical](/power-local-llm/amical-review)",
            "Platforms": "Mac, Windows",
            "Price / licence": "Free tier + paid cloud / MIT",
            "Key difference": "Local Whisper dictation with optional cloud features"
          },
          {
            "App": "[VoiceTypr](/power-local-llm/voicetypr-review)",
            "Platforms": "Mac, Windows",
            "Price / licence": "Paid, one-time / AGPL-3.0",
            "Key difference": "Local models by default, cloud options are opt-in"
          }
        ],
        "note": "Check current platforms, price and licence on each project's own page. None was tested against Whispering."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Whispering abandoned?",
            "a": "The repository was receiving commits in December 2026, so development continues. The desktop installer, however, has not been updated since 27 December 2025."
          },
          {
            "q": "Does Whispering cost anything?",
            "a": "The app is free. A cloud transcription or cleanup provider you connect may charge you under its own terms."
          },
          {
            "q": "Where are my recordings?",
            "a": "In Whispering's local data folder, which History opens for you; the current README says they stay until you delete them unless you set a time limit."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Whispering is a sensible free option if you want dictation with a choice between local and cloud transcription and can read the code. The main reason to hesitate is the age of the installer compared with the documentation, plus the open Linux crash report. If you want a released build that matches its docs, compare Handy first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Whispering README (main)](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[Release 7.11.0 and notes](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[README at tag 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[Issue 2439: Linux crash report](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[Repository and licence](https://github.com/EpicenterHQ/epicenter)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Handy](/power-local-llm/handy-review) — local dictation with open models.",
          "[Amical](/power-local-llm/amical-review) — dictation for Mac and Windows.",
          "[VoiceTypr](/power-local-llm/voicetypr-review) — one-time-price dictation with local models.",
          "[Local AI Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Whispering Review: Its Download Lags the Source Code",
      "description": "Whispering review: free open-source dictation with local models. Its newest download is from December 2025 and differs from the current README.",
      "url": "https://www.promptquorum.com/power-local-llm/whispering-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "about": [
        {
          "@type": "Thing",
          "name": "Whispering"
        },
        {
          "@type": "Thing",
          "name": "Dictation"
        },
        {
          "@type": "Thing",
          "name": "Speech-to-text"
        },
        {
          "@type": "Thing",
          "name": "Epicenter"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/whispering-review"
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
          "name": "Whispering Review",
          "item": "https://www.promptquorum.com/power-local-llm/whispering-review"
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
    "title": "Whispering Review: Download hinkt dem Code hinterher",
    "seoTitle": "Whispering Review: Download hinkt dem Code hinterher",
    "intro": "Whispering ist eine kostenlose Open-Source-Diktier-App aus dem [Epicenter](https://github.com/EpicenterHQ/epicenter)-Projekt: Tastenkürzel drücken, sprechen, erneut drücken, und der Text liegt in der Zwischenablage oder an der Cursorposition. Der Haken ist die Version. Der neueste Desktop-Download ist 7.11.0 vom 27. Dezember 2025, während die README einen späteren Stand beschreibt. Diese Rezension stützt sich auf das Repository, gelesen am 25. Dezember 2026; PromptQuorum hat Whispering weder installiert noch getestet.",
    "metaDescription": "Whispering Review: kostenloses Open-Source-Diktat mit lokalen Modellen. Der neueste Download stammt von Dezember 2025 und weicht von der README ab.",
    "twitterDescription": "Whispering Review: Der Download ist Version 7.11.0 von Dezember 2025, die README beschreibt einen neueren Stand. Was das vor der Installation bedeutet.",
    "audience": "Alle, die kostenlos auf Mac, Windows oder Linux diktieren wollen und wissen müssen, welche Version sie bekommen, wohin das Audio geht und was als fehlerhaft gemeldet ist.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whispering Review",
    "targetKeywords": [
      "whispering review",
      "whispering app",
      "epicenter whispering",
      "open source diktierprogramm",
      "spracherkennung offline desktop",
      "whispering download"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Whispering ist eine kostenlose Diktier-App unter AGPL-Lizenz für macOS, Windows und Linux, die auf dem eigenen Rechner transkribieren kann.** **Der Download ist Version 7.11.0 vom 27. Dezember 2025; neuere Funktionen aus der README stecken im Quellcode, nicht in diesem Installer.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Whispering offline?",
        "answer": "Ja, nachdem Sie ein lokales Modell heruntergeladen haben, so die README des Projekts. Wählen Sie stattdessen einen Cloud-Dienst, wird Ihr Audio an diesen Anbieter gesendet.",
        "bullets": [
          "Ein Konto ist nicht nötig.",
          "Downloads gibt es für macOS (Apple Silicon), Windows und Linux.",
          "Kostenlos und quelloffen unter AGPL-3.0."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Whispering?",
        "anchor": "what-is-whispering"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es passt",
        "anchor": "who-should-use"
      },
      {
        "label": "Was wir nicht prüfen konnten",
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
            "text": "Whispering ist eine kostenlose Desktop-App, die aus Tastenkürzel und Stimme eingefügten Text macht."
          },
          {
            "type": "plain-terms",
            "text": "Die Spracherkennung kann auf Ihrem Rechner bleiben oder an einen gewählten Cloud-Dienst gehen; die installierbare Version ist ein Jahr älter als der neueste Code."
          }
        ],
        "items": [
          "Version: 7.11.0, veröffentlicht am 27. Dezember 2025; der Hauptzweig erhielt noch am 24. Dezember 2026 Commits.",
          "Lokale Engines in 7.11.0: Parakeet überall; Moonshine und Whisper C++ nur unter macOS und Linux.",
          "Analyse: Laut README zu 7.11.0 lässt sich die anonymisierte Ereignisprotokollierung über Aptabase in den Einstellungen abschalten.",
          "Offene Meldung: Laut einem Nutzer stürzt 7.11.0 unter Linux auf Prozessoren ohne AVX-512 ab."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind das GitHub-Repository, die Release-Seite und der Issue-Tracker. PromptQuorum hat Whispering nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Whispering installieren",
        "content": "**Prüfen Sie, welches Whispering Sie installieren, bevor Sie sich auf die Dokumentation verlassen.**",
        "items": [
          "Am Download-Button nicht erkennbar: Die [aktuelle README](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) dokumentiert Terminalbefehle und sagt, dass der Download 7.11.0 älter ist als diese.",
          "Bekannte Grenze: Laut den [Release Notes zu 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0) bieten Windows-Builds lokal nur Parakeet.",
          "Vorsicht: Eine [Nutzermeldung](https://github.com/EpicenterHQ/epicenter/issues/2439) berichtet, dass 7.11.0 auf manchen Linux-CPUs mit einem Illegal-Instruction-Fehler abbricht; das Issue war beim Lesen offen.",
          "Alternativen: [Handy](/de/power-local-llm/handy-review) für rein lokales Arbeiten, [VoiceTypr](/de/power-local-llm/voicetypr-review) als Kauf-App mit Einmalzahlung.",
          "Was diese Seite ergänzt: den Abstand zwischen veröffentlichtem Installer und Quellcode, mit Datum."
        ],
        "note": "Gelesen am 25. Dezember 2026. Nutzermeldungen hat PromptQuorum nicht überprüft."
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "Was ist Whispering?",
        "content": [
          "**Whispering ist ein Diktierwerkzeug: Ein globales Tastenkürzel startet und beendet die Aufnahme, der Text wird kopiert oder eingefügt.** Aufnahmen und Transkripte liegen als Dateien auf Ihrem Rechner und sind in einer Verlaufsansicht durchsuchbar.",
          "Der Code liegt unter AGPL-3.0 im Repository [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter) neben der übrigen Epicenter-Software. Laut README braucht Whispering keinen Epicenter-Server."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Die Installer liegen auf der [Release-Seite 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0).**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "macOS",
            "So bekommen Sie es": ".dmg für Apple Silicon; keine Intel-Mac-Datei in 7.11.0"
          },
          {
            "Option": "Windows",
            "So bekommen Sie es": ".exe oder .msi (64 Bit)"
          },
          {
            "Option": "Linux",
            "So bekommen Sie es": ".AppImage, .deb oder .rpm"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/EpicenterHQ/epicenter) (AGPL-3.0)"
          }
        ],
        "note": "7.11.0 ist der neueste Desktop-Release auf GitHub. Den neueren Code selbst zu bauen, erfordert eine Entwicklungsumgebung."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Die folgenden Punkte stammen aus der [aktuellen README](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) und können über den Installer 7.11.0 hinausgehen.**"
        ],
        "items": [
          "**Nachbearbeitung.** Ein von Ihnen gewähltes Chatmodell kann den Text nach der Transkription glätten.",
          "**Wörterbuch.** Eigene Schreibweisen und Ersetzungsregeln in einer Textdatei.",
          "**Modellwahl.** Parakeet- und Nemotron-Modelle, teils mit Live-Vorschau.",
          "**Einfache Dateien.** Jedes Transkript wird als Markdown-Datei neben dem Audio gespeichert."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Mit lokalem Modell wird das Audio auf Ihrem Rechner verarbeitet, mit Cloud-Dienst geht es an diesen Dienst.** Ein Nachbearbeitungsdienst erhält Transkript und Anweisungen. Laut aktueller README liegen API-Schlüssel im Anmeldeinformationsspeicher des Systems; ein Epicenter-Konto für gemeinsame Einstellungen ist optional."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Projekts, keine Prüfergebnisse. Die [README zu 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md) beschreibt außerdem abschaltbare Analyse über Aptabase."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Wer ein kostenloses Diktierkürzel sucht** und mit einem ein Jahr alten Installer leben kann.",
          "**Wer zwischen lokaler und Cloud-Transkription wechseln will**, mit eigenem API-Schlüssel.",
          "**Entwickler**, die den neueren Code selbst bauen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Genauigkeit und Tempo.** PromptQuorum hat nichts diktiert.",
          "**Netzwerkverkehr.** Offline-Verhalten und Analyse wurden nicht untersucht.",
          "**Nächster Release.** Ein Termin für einen Desktop-Release nach 7.11.0 wurde nicht gefunden.",
          "**Intel-Macs.** 7.11.0 führt keinen Download für Intel-Macs."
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
            "App": "[Handy](/de/power-local-llm/handy-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Lokale Whisper- oder Parakeet-Modelle, fügt in jede App ein"
          },
          {
            "App": "[Amical](/de/power-local-llm/amical-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Gratis-Stufe + Cloud-Abo / MIT",
            "Wichtigster Unterschied": "Lokales Whisper-Diktat mit optionalen Cloud-Funktionen"
          },
          {
            "App": "[VoiceTypr](/de/power-local-llm/voicetypr-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Einmalzahlung / AGPL-3.0",
            "Wichtigster Unterschied": "Standardmäßig lokale Modelle, Cloud nur auf Wunsch"
          }
        ],
        "note": "Prüfen Sie Plattformen, Preis und Lizenz auf den Projektseiten. Keine der Apps wurde gegen Whispering getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Whispering aufgegeben?",
            "a": "Das Repository erhielt im Dezember 2026 Commits, die Entwicklung läuft also. Der Desktop-Installer wurde jedoch seit dem 27. Dezember 2025 nicht erneuert."
          },
          {
            "q": "Kostet Whispering etwas?",
            "a": "Die App ist kostenlos. Ein angebundener Cloud-Anbieter kann nach seinen Bedingungen Gebühren verlangen."
          },
          {
            "q": "Wo liegen meine Aufnahmen?",
            "a": "Im lokalen Datenordner von Whispering, den der Verlauf öffnet; laut aktueller README bleiben sie, bis Sie sie löschen, sofern Sie keine Frist einstellen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Whispering ist eine vernünftige kostenlose Wahl, wenn Sie zwischen lokaler und Cloud-Transkription wählen möchten und den Code lesen können. Gegen einen schnellen Einstieg sprechen der alte Installer im Vergleich zur Dokumentation und die offene Linux-Absturzmeldung. Wer einen Release will, der zur Dokumentation passt, sollte zuerst Handy vergleichen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README von Whispering (main)](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[Release 7.11.0 mit Hinweisen](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[README zum Tag 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[Issue 2439: Linux-Absturzmeldung](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[Repository und Lizenz](https://github.com/EpicenterHQ/epicenter)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Handy](/de/power-local-llm/handy-review) — lokales Diktat mit offenen Modellen.",
          "[Amical](/de/power-local-llm/amical-review) — Diktat für Mac und Windows.",
          "[VoiceTypr](/de/power-local-llm/voicetypr-review) — Diktat zum Einmalpreis mit lokalen Modellen.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der Katalog lokaler KI-Werkzeuge."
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
    "title": "Whispering : l’installeur est en retard sur le code",
    "seoTitle": "Whispering : l’installeur est en retard sur le code",
    "intro": "Whispering est une application de dictée gratuite et open source du projet [Epicenter](https://github.com/EpicenterHQ/epicenter) : un raccourci, vous parlez, vous appuyez de nouveau, et le texte arrive dans le presse-papiers ou au curseur. Le point faible est la version. Le dernier téléchargement de bureau est la 7.11.0 du 27 décembre 2025, alors que le README décrit un état plus récent. Cet avis s’appuie sur le dépôt, lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Whispering.",
    "metaDescription": "Avis Whispering : dictée gratuite et open source avec modèles locaux. Le dernier installeur date de décembre 2025 et diffère du README actuel.",
    "twitterDescription": "Avis Whispering : le téléchargement est la version 7.11.0 de décembre 2025, le README décrit un état plus récent. Ce que cela change avant d’installer.",
    "audience": "Pour qui veut dicter gratuitement sur Mac, Windows ou Linux et savoir quelle version il reçoit, où part l’audio et quels problèmes sont signalés.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Whispering",
    "targetKeywords": [
      "avis whispering",
      "application whispering",
      "epicenter whispering",
      "logiciel de dictée open source",
      "reconnaissance vocale hors ligne ordinateur",
      "télécharger whispering"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Whispering est une application de dictée gratuite, sous licence AGPL, pour macOS, Windows et Linux, capable de transcrire sur votre ordinateur.** **Le téléchargement est la 7.11.0 du 27 décembre 2025 ; les nouveautés du README sont dans le code source, pas dans cet installeur.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Whispering fonctionne-t-il hors ligne ?",
        "answer": "Oui, après le téléchargement d’un modèle local, selon le README du projet. Avec un service de transcription dans le cloud, votre audio est envoyé à ce fournisseur.",
        "bullets": [
          "Aucun compte n’est requis.",
          "Téléchargements pour macOS (Apple silicon), Windows et Linux.",
          "Gratuit et open source sous AGPL-3.0."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Whispering ?",
        "anchor": "what-is-whispering"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternatives",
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
            "text": "Whispering est une application de bureau gratuite qui transforme un raccourci et votre voix en texte collé."
          },
          {
            "type": "plain-terms",
            "text": "La reconnaissance vocale peut rester sur votre ordinateur ou passer par un service cloud de votre choix ; la version installable a un an de retard sur le code."
          }
        ],
        "items": [
          "Version : 7.11.0, publiée le 27 décembre 2025 ; la branche principale recevait encore des commits le 24 décembre 2026.",
          "Moteurs locaux en 7.11.0 : Parakeet partout ; Moonshine et Whisper C++ sur macOS et Linux seulement.",
          "Mesure d’audience : le README de la 7.11.0 indique que la journalisation anonymisée via Aptabase se désactive dans les réglages.",
          "Signalement ouvert : selon un utilisateur, la 7.11.0 plante sous Linux sur des processeurs sans AVX-512."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt GitHub, la page des versions et le suivi des tickets. PromptQuorum n’a ni installé ni testé Whispering."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Whispering",
        "content": "**Vérifiez quelle version vous installez avant de vous fier à la documentation.**",
        "items": [
          "Ce que le bouton de téléchargement ne montre pas : le [README actuel](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) décrit des commandes de terminal et précise que la 7.11.0 leur est antérieure.",
          "Limite connue : d’après les [notes de la 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0), la version Windows ne propose que Parakeet en local.",
          "Prudence : un [signalement d’utilisateur](https://github.com/EpicenterHQ/epicenter/issues/2439) indique que la 7.11.0 s’arrête sur une instruction illégale sur certains processeurs sous Linux ; le ticket était ouvert à la lecture.",
          "Alternatives : [Handy](/fr/power-local-llm/handy-review) pour un fonctionnement local, [VoiceTypr](/fr/power-local-llm/voicetypr-review) en achat unique.",
          "Ce que cette page ajoute : l’écart daté entre l’installeur publié et le code source."
        ],
        "note": "Lu le 25 décembre 2026. PromptQuorum n’a pas vérifié les signalements des utilisateurs."
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "Qu’est-ce que Whispering ?",
        "content": [
          "**Whispering est un outil de dictée : un raccourci global démarre et arrête l’enregistrement, puis le texte est copié ou collé.** Enregistrements et transcriptions restent sous forme de fichiers sur votre ordinateur, consultables dans un historique.",
          "Le code se trouve sous AGPL-3.0 dans le dépôt [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter), à côté des autres logiciels Epicenter. Selon le README, Whispering fonctionne sans serveur Epicenter."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Les installeurs sont sur la [page de la version 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0).**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "macOS",
            "Comment l’obtenir": ".dmg pour Apple silicon ; pas de fichier Mac Intel en 7.11.0"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": ".exe ou .msi (64 bits)"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": ".AppImage, .deb ou .rpm"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/EpicenterHQ/epicenter) (AGPL-3.0)"
          }
        ],
        "note": "La 7.11.0 est la dernière version de bureau sur GitHub. Compiler le code plus récent exige un environnement de développement."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Les points suivants viennent du [README actuel](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) et peuvent devancer l’installeur 7.11.0.**"
        ],
        "items": [
          "**Nettoyage.** Un modèle de chat de votre choix peut remettre le texte en forme après la transcription.",
          "**Dictionnaire.** Vos orthographes et règles de remplacement dans un fichier texte.",
          "**Choix du modèle.** Modèles Parakeet et Nemotron, certains avec aperçu en direct.",
          "**Fichiers simples.** Chaque transcription est enregistrée en Markdown à côté de son audio."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec un modèle local, l’audio est traité sur votre ordinateur ; avec un service cloud, il lui est envoyé.** Un service de nettoyage reçoit la transcription et les consignes. Selon le README actuel, les clés d’API sont gardées dans le gestionnaire d’identifiants du système et un compte Epicenter reste facultatif."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet, pas un audit. Le [README de la 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md) mentionne aussi une mesure d’audience désactivable via Aptabase."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Ceux qui veulent un raccourci de dictée gratuit** et acceptent un installeur vieux d’un an.",
          "**Ceux qui alternent entre transcription locale et cloud** avec leur propre clé d’API.",
          "**Les développeurs** prêts à compiler le code récent."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Précision et vitesse.** PromptQuorum n’a rien dicté.",
          "**Trafic réseau.** Le fonctionnement hors ligne et la mesure d’audience n’ont pas été inspectés.",
          "**Prochaine version.** Aucune date trouvée pour une version de bureau après la 7.11.0.",
          "**Mac Intel.** La 7.11.0 ne propose aucun fichier pour Mac Intel."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Handy](/fr/power-local-llm/handy-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Modèles Whisper ou Parakeet locaux, collage dans toute application"
          },
          {
            "Application": "[Amical](/fr/power-local-llm/amical-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Offre gratuite + cloud payant / MIT",
            "Différence principale": "Dictée Whisper locale avec options cloud"
          },
          {
            "Application": "[VoiceTypr](/fr/power-local-llm/voicetypr-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Achat unique / AGPL-3.0",
            "Différence principale": "Modèles locaux par défaut, cloud sur activation"
          }
        ],
        "note": "Vérifiez plateformes, prix et licence sur la page de chaque projet. Aucune n’a été comparée en test à Whispering."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Whispering est-il abandonné ?",
            "a": "Le dépôt recevait des commits en décembre 2026, le développement continue donc. L’installeur de bureau n’a toutefois pas changé depuis le 27 décembre 2025."
          },
          {
            "q": "Whispering est-il payant ?",
            "a": "L’application est gratuite. Un fournisseur cloud que vous connectez peut facturer selon ses conditions."
          },
          {
            "q": "Où sont mes enregistrements ?",
            "a": "Dans le dossier de données local de Whispering, ouvert depuis l’historique ; selon le README actuel, ils restent jusqu’à suppression, sauf durée limite choisie."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Whispering est une option gratuite raisonnable pour choisir entre transcription locale et cloud, surtout si vous lisez le code. Les réserves : un installeur ancien au regard de la documentation et un plantage Linux signalé et non clos. Pour une version publiée conforme à sa documentation, comparez d’abord Handy."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README de Whispering (main)](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[Version 7.11.0 et ses notes](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[README au tag 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[Ticket 2439 : plantage sous Linux](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[Dépôt et licence](https://github.com/EpicenterHQ/epicenter)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Handy](/fr/power-local-llm/handy-review) — dictée locale avec des modèles ouverts.",
          "[Amical](/fr/power-local-llm/amical-review) — dictée pour Mac et Windows.",
          "[VoiceTypr](/fr/power-local-llm/voicetypr-review) — dictée à achat unique avec modèles locaux.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue des outils d’IA locale."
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
    "title": "Whispering: la descarga va por detrás del código",
    "seoTitle": "Whispering: la descarga va por detrás del código",
    "intro": "Whispering es una app de dictado gratuita y de código abierto del proyecto [Epicenter](https://github.com/EpicenterHQ/epicenter): pulsas un atajo, hablas, vuelves a pulsarlo y el texto queda en el portapapeles o en el cursor. El problema es la versión. La descarga de escritorio más reciente es la 7.11.0 del 27 de diciembre de 2025, mientras que el README describe una compilación posterior. Esta reseña se basa en el repositorio, leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Whispering.",
    "metaDescription": "Reseña de Whispering: dictado gratuito y abierto con modelos locales. La descarga más nueva es de diciembre de 2025 y difiere del README actual.",
    "twitterDescription": "Reseña de Whispering: la descarga es la versión 7.11.0 de diciembre de 2025 y el README describe una más nueva. Qué cambia antes de instalar.",
    "audience": "Quienes quieren dictar gratis en Mac, Windows o Linux y necesitan saber qué versión reciben, adónde va el audio y qué fallos se han comunicado.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Whispering",
    "targetKeywords": [
      "reseña whispering",
      "app whispering",
      "epicenter whispering",
      "dictado de código abierto",
      "voz a texto sin conexión pc",
      "descargar whispering"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Whispering es una app de dictado gratuita con licencia AGPL para macOS, Windows y Linux que puede transcribir en tu propio equipo.** **La descarga es la 7.11.0 del 27 de diciembre de 2025; las novedades del README están en el código, no en ese instalador.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Whispering sin conexión?",
        "answer": "Sí, después de descargar un modelo local, según el README del proyecto. Si eliges un servicio de transcripción en la nube, tu audio se envía a ese proveedor.",
        "bullets": [
          "No hace falta cuenta.",
          "Hay descargas para macOS (Apple silicon), Windows y Linux.",
          "Gratis y de código abierto con AGPL-3.0."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Whispering?",
        "anchor": "what-is-whispering"
      },
      {
        "label": "Dónde conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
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
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativas",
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
            "text": "Whispering es una app de escritorio gratuita que convierte un atajo y tu voz en texto pegado."
          },
          {
            "type": "plain-terms",
            "text": "El reconocimiento de voz puede quedarse en tu equipo o ir a un servicio en la nube que elijas; la versión instalable es un año anterior al código más nuevo."
          }
        ],
        "items": [
          "Versión: 7.11.0, publicada el 27 de diciembre de 2025; la rama principal aún recibía cambios el 24 de diciembre de 2026.",
          "Motores locales en la 7.11.0: Parakeet en todas partes; Moonshine y Whisper C++ solo en macOS y Linux.",
          "Analítica: el README de la 7.11.0 dice que el registro anonimizado de eventos con Aptabase puede desactivarse en los ajustes.",
          "Aviso abierto: un usuario afirma que la 7.11.0 se cierra en Linux en procesadores sin AVX-512."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio de GitHub, su página de versiones y las incidencias. PromptQuorum no ha instalado ni probado Whispering."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Whispering",
        "content": "**Comprueba qué Whispering instalas antes de fiarte de la documentación.**",
        "items": [
          "Lo que no se ve en el botón de descarga: el [README actual](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) describe comandos de terminal y dice que la 7.11.0 es anterior a ellos.",
          "Límite conocido: según las [notas de la 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0), en Windows la transcripción local solo ofrece Parakeet.",
          "Precaución: un [aviso de un usuario](https://github.com/EpicenterHQ/epicenter/issues/2439) dice que la 7.11.0 se detiene por una instrucción ilegal en algunas CPU con Linux; la incidencia seguía abierta.",
          "Alternativas: [Handy](/es/power-local-llm/handy-review) para trabajar en local, [VoiceTypr](/es/power-local-llm/voicetypr-review) como pago único.",
          "Qué añade esta página: la distancia, con fechas, entre el instalador publicado y el código."
        ],
        "note": "Leído el 25 de diciembre de 2026. PromptQuorum no ha verificado los avisos de usuarios."
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "¿Qué es Whispering?",
        "content": [
          "**Whispering es una herramienta de dictado: un atajo global inicia y detiene la grabación y el texto se copia o se pega.** Las grabaciones y transcripciones se guardan como archivos en tu equipo y se pueden buscar en un historial.",
          "El código está con AGPL-3.0 en el repositorio [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter), junto al resto del software de Epicenter. Según el README, Whispering no necesita un servidor de Epicenter."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Dónde conseguirlo",
        "content": [
          "**Los instaladores están en la [página de la versión 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0).**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "macOS",
            "Cómo conseguirlo": ".dmg para Apple silicon; sin archivo para Mac Intel en la 7.11.0"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": ".exe o .msi (64 bits)"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": ".AppImage, .deb o .rpm"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/EpicenterHQ/epicenter) (AGPL-3.0)"
          }
        ],
        "note": "La 7.11.0 es la versión de escritorio más reciente en GitHub. Compilar el código nuevo requiere un entorno de desarrollo."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Los puntos siguientes vienen del [README actual](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) y pueden ir por delante del instalador 7.11.0.**"
        ],
        "items": [
          "**Limpieza.** Un modelo de chat que elijas puede pulir el texto tras la transcripción.",
          "**Diccionario.** Tus grafías y reglas de sustitución en un archivo de texto.",
          "**Modelos.** Parakeet y Nemotron, algunos con vista previa en directo.",
          "**Archivos sencillos.** Cada transcripción se guarda en Markdown junto a su audio."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con un modelo local, el audio se procesa en tu equipo; con un servicio en la nube, se le envía.** Un servicio de limpieza recibe la transcripción y las instrucciones. Según el README actual, las claves de API se guardan en el almacén de credenciales del sistema y la cuenta de Epicenter es opcional."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son afirmaciones del propio proyecto, no una auditoría. El [README de la 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md) describe además una analítica con Aptabase que se puede desactivar."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quien quiera un atajo de dictado gratuito** y acepte un instalador de hace un año.",
          "**Quien alterne transcripción local y en la nube** con su propia clave de API.",
          "**Desarrolladores** que puedan compilar el código reciente."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Precisión y velocidad.** PromptQuorum no dictó nada.",
          "**Tráfico de red.** No se inspeccionaron el modo sin conexión ni la analítica.",
          "**Próxima versión.** No se encontró fecha para una versión de escritorio posterior a la 7.11.0.",
          "**Mac Intel.** La 7.11.0 no ofrece descarga para Mac Intel."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Handy](/es/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Modelos Whisper o Parakeet locales, pega en cualquier app"
          },
          {
            "App": "[Amical](/es/power-local-llm/amical-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "Nivel gratis + nube de pago / MIT",
            "Diferencia principal": "Dictado local con Whisper y funciones opcionales en la nube"
          },
          {
            "App": "[VoiceTypr](/es/power-local-llm/voicetypr-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "Pago único / AGPL-3.0",
            "Diferencia principal": "Modelos locales por defecto, nube solo si la activas"
          }
        ],
        "note": "Comprueba plataformas, precio y licencia en la página de cada proyecto. Ninguna se probó frente a Whispering."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Está abandonado Whispering?",
            "a": "El repositorio recibía cambios en diciembre de 2026, así que el desarrollo sigue. El instalador de escritorio, en cambio, no se actualiza desde el 27 de diciembre de 2025."
          },
          {
            "q": "¿Whispering cuesta dinero?",
            "a": "La app es gratuita. Un proveedor en la nube que conectes puede cobrar según sus condiciones."
          },
          {
            "q": "¿Dónde quedan mis grabaciones?",
            "a": "En la carpeta de datos local de Whispering, que se abre desde el historial; según el README actual, permanecen hasta que las borres, salvo que fijes un plazo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Whispering es una opción gratuita razonable si quieres elegir entre transcripción local y en la nube y puedes leer el código. Las reservas: un instalador antiguo frente a la documentación y un cierre en Linux comunicado y sin resolver. Si prefieres una versión publicada que coincida con su documentación, compara antes Handy."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de Whispering (main)](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[Versión 7.11.0 y sus notas](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[README en la etiqueta 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[Incidencia 2439: fallo en Linux](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[Repositorio y licencia](https://github.com/EpicenterHQ/epicenter)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Handy](/es/power-local-llm/handy-review) — dictado local con modelos abiertos.",
          "[Amical](/es/power-local-llm/amical-review) — dictado para Mac y Windows.",
          "[VoiceTypr](/es/power-local-llm/voicetypr-review) — dictado de pago único con modelos locales.",
          "[Directorio de software de IA local](/es/directory) — el catálogo de herramientas de IA local."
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
    "title": "Whispering: o download está atrás do código-fonte",
    "seoTitle": "Whispering: o download está atrás do código-fonte",
    "intro": "O Whispering é um app de ditado gratuito e de código aberto do projeto [Epicenter](https://github.com/EpicenterHQ/epicenter): você aperta um atalho, fala, aperta de novo e o texto vai para a área de transferência ou para o cursor. O porém é a versão. O download para computador mais novo é o 7.11.0, de 27 de dezembro de 2025, enquanto o README descreve uma versão posterior. Esta análise se baseia no repositório, lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Whispering.",
    "metaDescription": "Análise do Whispering: ditado gratuito e de código aberto com modelos locais. O download mais novo é de dezembro de 2025 e difere do README atual.",
    "twitterDescription": "Análise do Whispering: o download é a versão 7.11.0, de dezembro de 2025, e o README descreve algo mais novo. O que isso muda antes de instalar.",
    "audience": "Para quem quer ditar de graça no Mac, Windows ou Linux e precisa saber qual versão recebe, para onde vai o áudio e quais falhas foram relatadas.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Whispering",
    "targetKeywords": [
      "whispering análise",
      "app whispering",
      "epicenter whispering",
      "programa de ditado código aberto",
      "voz para texto offline pc",
      "baixar whispering"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**O Whispering é um app de ditado gratuito, com licença AGPL, para macOS, Windows e Linux, que pode transcrever no seu próprio computador.** **O download é o 7.11.0, de 27 de dezembro de 2025; as novidades do README estão no código-fonte, não nesse instalador.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Whispering funciona offline?",
        "answer": "Sim, depois de baixar um modelo local, segundo o README do projeto. Se você escolher um serviço de transcrição na nuvem, o áudio é enviado a esse provedor.",
        "bullets": [
          "Não é preciso criar conta.",
          "Há downloads para macOS (Apple silicon), Windows e Linux.",
          "Gratuito e de código aberto sob AGPL-3.0."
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
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Whispering?",
        "anchor": "what-is-whispering"
      },
      {
        "label": "Onde obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativas",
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
            "text": "O Whispering é um app de computador gratuito que transforma um atalho e a sua voz em texto colado."
          },
          {
            "type": "plain-terms",
            "text": "O reconhecimento de voz pode ficar no seu computador ou ir para um serviço na nuvem à sua escolha; a versão instalável é um ano mais antiga que o código."
          }
        ],
        "items": [
          "Versão: 7.11.0, publicada em 27 de dezembro de 2025; o ramo principal ainda recebia commits em 24 de dezembro de 2026.",
          "Motores locais na 7.11.0: Parakeet em todos; Moonshine e Whisper C++ só no macOS e no Linux.",
          "Análise de uso: o README da 7.11.0 diz que o registro anonimizado de eventos via Aptabase pode ser desligado nas configurações.",
          "Relato aberto: um usuário diz que a 7.11.0 trava no Linux em processadores sem AVX-512."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório do GitHub, na página de versões e nas issues. A PromptQuorum não instalou nem testou o Whispering."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Whispering",
        "content": "**Confira qual Whispering você está instalando antes de confiar na documentação.**",
        "items": [
          "O que o botão de download não mostra: o [README atual](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) documenta comandos de terminal e diz que a 7.11.0 é anterior a eles.",
          "Limite conhecido: pelas [notas da 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0), no Windows a transcrição local oferece apenas o Parakeet.",
          "Atenção: um [relato de usuário](https://github.com/EpicenterHQ/epicenter/issues/2439) diz que a 7.11.0 para com erro de instrução ilegal em algumas CPUs no Linux; a issue estava aberta.",
          "Alternativas: [Handy](/pt/power-local-llm/handy-review) para trabalhar localmente, [VoiceTypr](/pt/power-local-llm/voicetypr-review) em compra única.",
          "O que esta página acrescenta: a distância, com datas, entre o instalador publicado e o código."
        ],
        "note": "Lido em 25 de dezembro de 2026. A PromptQuorum não verificou relatos de usuários."
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "O que é o Whispering?",
        "content": [
          "**O Whispering é uma ferramenta de ditado: um atalho global inicia e encerra a gravação, e o texto é copiado ou colado.** Gravações e transcrições ficam como arquivos no seu computador, pesquisáveis em um histórico.",
          "O código está sob AGPL-3.0 no repositório [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter), junto do restante do software da Epicenter. Segundo o README, o Whispering não precisa de servidor Epicenter."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Onde obter",
        "content": [
          "**Os instaladores estão na [página da versão 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0).**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS",
            "Como obter": ".dmg para Apple silicon; sem arquivo para Mac Intel na 7.11.0"
          },
          {
            "Opção": "Windows",
            "Como obter": ".exe ou .msi (64 bits)"
          },
          {
            "Opção": "Linux",
            "Como obter": ".AppImage, .deb ou .rpm"
          },
          {
            "Opção": "Site",
            "Como obter": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/EpicenterHQ/epicenter) (AGPL-3.0)"
          }
        ],
        "note": "A 7.11.0 é a versão de computador mais nova no GitHub. Compilar o código recente exige ambiente de desenvolvimento."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Os pontos abaixo vêm do [README atual](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) e podem estar à frente do instalador 7.11.0.**"
        ],
        "items": [
          "**Limpeza.** Um modelo de chat à sua escolha pode arrumar o texto depois da transcrição.",
          "**Dicionário.** Suas grafias e regras de substituição em um arquivo de texto.",
          "**Modelos.** Parakeet e Nemotron, alguns com prévia ao vivo.",
          "**Arquivos simples.** Cada transcrição é salva em Markdown ao lado do áudio."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com modelo local, o áudio é processado no seu computador; com serviço na nuvem, ele é enviado ao serviço.** Um serviço de limpeza recebe a transcrição e as instruções. Segundo o README atual, as chaves de API ficam no cofre de credenciais do sistema e a conta Epicenter é opcional."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São afirmações do próprio projeto, não uma auditoria. O [README da 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md) também descreve análise de uso via Aptabase que pode ser desligada."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Quem quer um atalho de ditado gratuito** e aceita um instalador de um ano atrás.",
          "**Quem alterna entre transcrição local e na nuvem** com a própria chave de API.",
          "**Desenvolvedores** que conseguem compilar o código recente."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Precisão e velocidade.** A PromptQuorum não ditou nada.",
          "**Tráfego de rede.** O uso offline e a análise de uso não foram inspecionados.",
          "**Próxima versão.** Não foi encontrada data para uma versão de computador após a 7.11.0.",
          "**Mac Intel.** A 7.11.0 não traz download para Mac Intel."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Handy](/pt/power-local-llm/handy-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Modelos Whisper ou Parakeet locais, cola em qualquer app"
          },
          {
            "App": "[Amical](/pt/power-local-llm/amical-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Plano grátis + nuvem paga / MIT",
            "Principal diferença": "Ditado local com Whisper e recursos opcionais na nuvem"
          },
          {
            "App": "[VoiceTypr](/pt/power-local-llm/voicetypr-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Compra única / AGPL-3.0",
            "Principal diferença": "Modelos locais por padrão, nuvem só se ativada"
          }
        ],
        "note": "Confira plataformas, preço e licença na página de cada projeto. Nenhum foi testado contra o Whispering."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Whispering foi abandonado?",
            "a": "O repositório recebia commits em dezembro de 2026, então o desenvolvimento continua. O instalador de computador, porém, não muda desde 27 de dezembro de 2025."
          },
          {
            "q": "O Whispering custa alguma coisa?",
            "a": "O app é gratuito. Um provedor de nuvem que você conectar pode cobrar conforme os próprios termos."
          },
          {
            "q": "Onde ficam minhas gravações?",
            "a": "Na pasta de dados local do Whispering, aberta pelo histórico; segundo o README atual, elas ficam até você apagar, a menos que defina um prazo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Whispering é uma opção gratuita razoável para quem quer escolher entre transcrição local e na nuvem e sabe ler o código. As ressalvas são o instalador antigo em relação à documentação e o relato de travamento no Linux ainda aberto. Se você prefere uma versão publicada que bata com a documentação, compare o Handy primeiro."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README do Whispering (main)](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[Versão 7.11.0 e notas](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[README na tag 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[Issue 2439: travamento no Linux](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[Repositório e licença](https://github.com/EpicenterHQ/epicenter)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Handy](/pt/power-local-llm/handy-review) — ditado local com modelos abertos.",
          "[Amical](/pt/power-local-llm/amical-review) — ditado para Mac e Windows.",
          "[VoiceTypr](/pt/power-local-llm/voicetypr-review) — ditado em compra única com modelos locais.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    "title": "Whisperingレビュー：配布版はコードより古い",
    "seoTitle": "Whisperingレビュー：配布版はコードより古い",
    "intro": "Whisperingは[Epicenter](https://github.com/EpicenterHQ/epicenter)プロジェクトの無料・オープンソースの音声入力アプリです。ショートカットを押して話し、もう一度押すと、文字がクリップボードやカーソル位置に入ります。注意点はバージョンです。最新のデスクトップ版ダウンロードは2025年12月27日の7.11.0ですが、READMEはそれより新しい状態を説明しています。本レビューは2026年12月25日に確認したリポジトリに基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Whisperingレビュー：ローカルモデルで使える無料の音声入力アプリ。最新の配布版は2025年12月版で、現在のREADMEの説明とは差があります。導入前の確認点をまとめます。",
    "twitterDescription": "Whisperingレビュー：ダウンロードできるのは2025年12月の7.11.0。READMEはより新しい版を説明しています。インストール前に知っておきたい点を整理します。",
    "audience": "Mac・Windows・Linuxで無料の音声入力を使いたく、入手できる版、音声の送信先、報告されている不具合を知りたい方向けです。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whispering レビュー",
    "targetKeywords": [
      "whispering レビュー",
      "whispering アプリ",
      "epicenter whispering",
      "オープンソース 音声入力",
      "オフライン 文字起こし pc",
      "whispering ダウンロード"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Whisperingは、自分のパソコン上で文字起こしもできる、AGPLライセンスの無料音声入力アプリです（macOS・Windows・Linux）。** **ダウンロードできるのは2025年12月27日の7.11.0で、READMEにある新しい機能はソースコード側にあります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Whisperingはオフラインで使えますか？",
        "answer": "READMEによると、ローカルモデルをダウンロードすれば使えます。クラウドの文字起こしサービスを選ぶと、音声はその事業者に送信されます。",
        "bullets": [
          "アカウントは不要です。",
          "macOS（Appleシリコン）・Windows・Linux版があります。",
          "AGPL-3.0の無料オープンソースです。"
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
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Whisperingとは",
        "anchor": "what-is-whispering"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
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
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "代替アプリ",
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
            "text": "Whisperingは、ショートカットと声で文章を貼り付ける無料のデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "音声認識は手元のパソコンでもクラウドでも選べますが、インストーラーは最新コードより1年ほど古い版です。"
          }
        ],
        "items": [
          "バージョン：7.11.0（2025年12月27日公開）。メインブランチは2026年12月24日も更新されていました。",
          "7.11.0のローカルエンジン：Parakeetは全OS、MoonshineとWhisper C++はmacOSとLinuxのみ。",
          "利用状況の収集：7.11.0のREADMEでは、Aptabaseによる匿名化イベント記録は設定でオフにできるとされています。",
          "未解決の報告：AVX-512非対応CPUのLinuxで7.11.0が異常終了するという利用者の報告があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "GitHubのリポジトリ、リリースページ、Issueに基づきます。PromptQuorumはインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Whisperingをインストールする前に",
        "content": "**ドキュメントを頼る前に、インストールする版を確認してください。**",
        "items": [
          "ダウンロードボタンではわからない点：[現在のREADME](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)はターミナル用コマンドを説明し、7.11.0はそれ以前の版だと記しています。",
          "既知の制限：[7.11.0のリリースノート](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)によると、Windows版のローカル文字起こしはParakeetのみです。",
          "注意：[利用者の報告](https://github.com/EpicenterHQ/epicenter/issues/2439)では、一部のCPUのLinuxで7.11.0が不正命令エラーで停止します。確認時点でIssueは未解決でした。",
          "代替：ローカル中心なら[Handy](/ja/power-local-llm/handy-review)、買い切りなら[VoiceTypr](/ja/power-local-llm/voicetypr-review)。",
          "このページで補う点：配布版とソースコードの差を日付つきで示しています。"
        ],
        "note": "2026年12月25日に確認。利用者の報告はPromptQuorumでは検証していません。"
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "Whisperingとは",
        "content": [
          "**Whisperingは音声入力ツールです。グローバルショートカットで録音を開始・停止し、文字をコピーまたは貼り付けます。** 録音と書き起こしはパソコン内のファイルとして残り、履歴画面で検索できます。",
          "コードはAGPL-3.0で[EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter)にあります。READMEによれば、利用にEpicenterのサーバーは必要ありません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**インストーラーは[7.11.0のリリースページ](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)にあります。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "macOS",
            "入手方法": "Appleシリコン用.dmg（7.11.0にIntel Mac用はなし）"
          },
          {
            "項目": "Windows",
            "入手方法": ".exeまたは.msi（64ビット）"
          },
          {
            "項目": "Linux",
            "入手方法": ".AppImage、.deb、.rpm"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/EpicenterHQ/epicenter)（AGPL-3.0）"
          }
        ],
        "note": "GitHubの最新デスクトップ版は7.11.0です。新しいコードを自分でビルドするには開発環境が必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": [
          "**以下は[現在のREADME](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)の内容で、7.11.0のインストーラーより先の機能を含む可能性があります。**"
        ],
        "items": [
          "**整文。** 選んだチャットモデルで書き起こし後の文章を整えられます。",
          "**辞書。** 独自の表記と置換ルールをテキストファイルで管理します。",
          "**モデル選択。** ParakeetとNemotron。一部はライブプレビュー対応です。",
          "**平易なファイル。** 書き起こしは音声の隣にMarkdownで保存されます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ローカルモデルなら音声は手元で処理され、クラウドサービスを使う場合はそのサービスに送られます。** 整文サービスには書き起こし文と指示が渡ります。現在のREADMEでは、APIキーはOSの資格情報ストアに保存され、Epicenterアカウントは任意とされています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはプロジェクト側の説明で、監査結果ではありません。[7.11.0のREADME](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)には、Aptabaseによる停止可能な利用状況収集の記載もあります。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**無料の音声入力ショートカットが欲しく**、1年前のインストーラーで構わない方。",
          "**自分のAPIキーで**ローカルとクラウドの文字起こしを使い分けたい方。",
          "**新しいコードをビルドできる開発者。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**精度と速度。** PromptQuorumは音声入力を試していません。",
          "**通信内容。** オフライン動作と利用状況収集は調査していません。",
          "**次の版。** 7.11.0以降のデスクトップ版の公開予定は見つかりませんでした。",
          "**Intel Mac。** 7.11.0にはIntel Mac用のダウンロードがありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Handy](/ja/power-local-llm/handy-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "ローカルのWhisperやParakeetで任意のアプリに貼り付け"
          },
          {
            "アプリ": "[Amical](/ja/power-local-llm/amical-review)",
            "対応OS": "Mac、Windows",
            "価格／ライセンス": "無料枠＋有料クラウド／MIT",
            "主な違い": "ローカルWhisper入力と任意のクラウド機能"
          },
          {
            "アプリ": "[VoiceTypr](/ja/power-local-llm/voicetypr-review)",
            "対応OS": "Mac、Windows",
            "価格／ライセンス": "買い切り／AGPL-3.0",
            "主な違い": "標準はローカルモデル、クラウドは任意"
          }
        ],
        "note": "対応OS・価格・ライセンスは各プロジェクトのページで確認してください。Whisperingとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Whisperingは開発終了ですか？",
            "a": "2026年12月もリポジトリは更新されており、開発は続いています。ただしデスクトップ版は2025年12月27日から更新されていません。"
          },
          {
            "q": "料金はかかりますか？",
            "a": "アプリは無料です。接続したクラウド事業者が、その規約に沿って課金する場合があります。"
          },
          {
            "q": "録音はどこに保存されますか？",
            "a": "Whisperingのローカルデータフォルダです。履歴から開けます。現在のREADMEでは、期限を設定しない限り削除するまで残るとされています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "ローカルとクラウドを選べる無料の音声入力を求め、コードも読める方には妥当な選択肢です。気になるのは、ドキュメントに比べて古いインストーラーと、未解決のLinux異常終了の報告です。ドキュメントと一致する配布版を望むなら、先にHandyと比べてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Whispering README（main）](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[リリース7.11.0とノート](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[タグ7.11.0のREADME](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[Issue 2439：Linuxの異常終了報告](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[リポジトリとライセンス](https://github.com/EpicenterHQ/epicenter)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Handy](/ja/power-local-llm/handy-review) — オープンモデルによるローカル音声入力。",
          "[Amical](/ja/power-local-llm/amical-review) — MacとWindows向けの音声入力。",
          "[VoiceTypr](/ja/power-local-llm/voicetypr-review) — ローカルモデル対応の買い切り型。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログです。"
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
    "title": "Whispering 评测：安装包落后于源代码版本",
    "seoTitle": "Whispering 评测：安装包落后于源代码版本",
    "intro": "Whispering 是 [Epicenter](https://github.com/EpicenterHQ/epicenter) 项目的免费开源听写应用：按快捷键、说话、再按一次，文字就进入剪贴板或光标处。问题在版本上。最新的桌面安装包是 2025 年 12 月 27 日的 7.11.0，而 README 描述的是更新的版本。本文依据 2026 年 12 月 25 日读取的代码仓库；PromptQuorum 未安装也未测试过 Whispering。",
    "metaDescription": "Whispering 评测：支持本地模型的免费开源听写工具。最新安装包发布于 2025 年 12 月，与当前 README 的描述并不一致，安装前应先确认版本。",
    "twitterDescription": "Whispering 评测：可下载的是 2025 年 12 月的 7.11.0，README 描述的版本更新。安装前这意味着什么。",
    "audience": "想在 Mac、Windows 或 Linux 上免费听写，并需要知道实际拿到哪个版本、音频发往哪里、有哪些已报告问题的用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whispering 评测",
    "targetKeywords": [
      "whispering 评测",
      "whispering 应用",
      "epicenter whispering",
      "开源听写软件",
      "离线语音转文字 电脑",
      "whispering 下载"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Whispering 是一款 AGPL 许可的免费听写应用，支持 macOS、Windows 和 Linux，可在本机完成转写。** **能下载到的是 2025 年 12 月 27 日的 7.11.0；README 中的新功能在源代码里，不在这个安装包中。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Whispering 能离线使用吗？",
        "answer": "根据项目 README，下载本地模型后可以。如果改用云端转写服务，音频会发送给该服务商。",
        "bullets": [
          "无需注册账号。",
          "提供 macOS（Apple 芯片）、Windows 和 Linux 安装包。",
          "基于 AGPL-3.0 的免费开源软件。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Whispering？",
        "anchor": "what-is-whispering"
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
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
      },
      {
        "label": "替代方案",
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
            "text": "Whispering 是一款免费桌面应用，用快捷键和语音生成并粘贴文字。"
          },
          {
            "type": "plain-terms",
            "text": "语音识别可以留在本机，也可以交给你选择的云服务；可安装的版本比最新代码旧约一年。"
          }
        ],
        "items": [
          "版本：7.11.0，发布于 2025 年 12 月 27 日；主分支在 2026 年 12 月 24 日仍有提交。",
          "7.11.0 的本地引擎：Parakeet 全平台可用；Moonshine 和 Whisper C++ 仅限 macOS 与 Linux。",
          "使用统计：7.11.0 的 README 称，通过 Aptabase 的匿名事件记录可在设置中关闭。",
          "未关闭的报告：有用户称 7.11.0 在不支持 AVX-512 的 Linux 处理器上崩溃。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 GitHub 仓库、发布页面和问题列表。PromptQuorum 未安装也未测试过 Whispering。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Whispering 之前",
        "content": "**在依赖文档之前，先确认你安装的是哪个版本。**",
        "items": [
          "下载按钮看不出来的事：[当前 README](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) 记载了终端命令，并说明 7.11.0 早于这些命令。",
          "已知限制：据 [7.11.0 发布说明](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)，Windows 版本地转写只提供 Parakeet。",
          "注意：一份[用户报告](https://github.com/EpicenterHQ/epicenter/issues/2439)称 7.11.0 在部分 Linux 处理器上因非法指令退出；读取时该问题仍未关闭。",
          "替代方案：纯本地用法看 [Handy](/zh/power-local-llm/handy-review)，一次性付费看 [VoiceTypr](/zh/power-local-llm/voicetypr-review)。",
          "本页补充：用日期说明已发布安装包与源代码之间的差距。"
        ],
        "note": "读取于 2026 年 12 月 25 日。用户报告未经 PromptQuorum 核实。"
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "什么是 Whispering？",
        "content": [
          "**Whispering 是听写工具：全局快捷键开始和停止录音，文字被复制或粘贴。** 录音和转写稿以文件形式保存在本机，可在历史记录中搜索。",
          "代码以 AGPL-3.0 许可放在 [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter) 仓库中。README 称使用 Whispering 不需要 Epicenter 服务器。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**安装包位于 [7.11.0 发布页面](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "macOS",
            "获取方式": "Apple 芯片版 .dmg；7.11.0 没有 Intel Mac 文件"
          },
          {
            "项目": "Windows",
            "获取方式": ".exe 或 .msi（64 位）"
          },
          {
            "项目": "Linux",
            "获取方式": ".AppImage、.deb 或 .rpm"
          },
          {
            "项目": "官网",
            "获取方式": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/EpicenterHQ/epicenter)（AGPL-3.0）"
          }
        ],
        "note": "7.11.0 是 GitHub 上最新的桌面版。自行编译新代码需要开发环境。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**以下内容来自[当前 README](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)，可能领先于 7.11.0 安装包。**"
        ],
        "items": [
          "**润色。** 可选择聊天模型在转写后整理文字。",
          "**词典。** 自定义写法和替换规则，保存在文本文件中。",
          "**模型选择。** Parakeet 与 Nemotron 模型，部分支持实时预览。",
          "**普通文件。** 每条转写稿以 Markdown 保存在音频旁。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**使用本地模型时音频在本机处理；使用云服务时音频会发送给该服务。** 润色服务会收到转写稿和指令。当前 README 称 API 密钥保存在系统凭据库中，Epicenter 账号为可选项。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是项目方的说法，并非审计结果。[7.11.0 的 README](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md) 还描述了可关闭的 Aptabase 使用统计。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**想要免费听写快捷键**、能接受一年前安装包的用户。",
          "**用自己的 API 密钥**在本地与云端转写之间切换的用户。",
          "**能编译新代码的开发者。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**准确率和速度。** PromptQuorum 没有做任何听写。",
          "**网络流量。** 未检查离线行为与使用统计。",
          "**下一个版本。** 未找到 7.11.0 之后桌面版的发布时间。",
          "**Intel Mac。** 7.11.0 未提供 Intel Mac 下载。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Handy](/zh/power-local-llm/handy-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "本地 Whisper 或 Parakeet 模型，粘贴到任意应用"
          },
          {
            "应用": "[Amical](/zh/power-local-llm/amical-review)",
            "平台": "Mac、Windows",
            "价格／许可证": "免费档＋付费云端／MIT",
            "主要区别": "本地 Whisper 听写，云功能可选"
          },
          {
            "应用": "[VoiceTypr](/zh/power-local-llm/voicetypr-review)",
            "平台": "Mac、Windows",
            "价格／许可证": "一次性付费／AGPL-3.0",
            "主要区别": "默认本地模型，云端需手动开启"
          }
        ],
        "note": "请在各项目页面核对平台、价格和许可证。未与 Whispering 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Whispering 停止开发了吗？",
            "a": "仓库在 2026 年 12 月仍有提交，开发仍在继续。但桌面安装包自 2025 年 12 月 27 日起没有更新。"
          },
          {
            "q": "Whispering 收费吗？",
            "a": "应用本身免费。你接入的云服务商可能按其条款收费。"
          },
          {
            "q": "录音保存在哪里？",
            "a": "在 Whispering 的本地数据文件夹中，可从历史记录打开；当前 README 称除非设置保留期限，否则会一直保留到你删除。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想在本地和云端转写之间自由选择，并且看得懂代码，Whispering 是合理的免费选项。顾虑在于安装包相对文档偏旧，以及尚未关闭的 Linux 崩溃报告。想要与文档一致的发布版本，可以先比较 Handy。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Whispering README（main）](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[7.11.0 版本及说明](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[7.11.0 标签的 README](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[问题 2439：Linux 崩溃报告](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[代码仓库与许可证](https://github.com/EpicenterHQ/epicenter)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Handy](/zh/power-local-llm/handy-review) — 使用开放模型的本地听写。",
          "[Amical](/zh/power-local-llm/amical-review) — 面向 Mac 和 Windows 的听写。",
          "[VoiceTypr](/zh/power-local-llm/voicetypr-review) — 支持本地模型的一次性付费听写。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具汇总。"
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
    "title": "مراجعة Whispering: ملف التنزيل أقدم من الشيفرة المصدرية",
    "seoTitle": "مراجعة Whispering: ملف التنزيل أقدم من الشيفرة المصدرية",
    "intro": "Whispering تطبيق إملاء مجاني مفتوح المصدر من مشروع [Epicenter](https://github.com/EpicenterHQ/epicenter): تضغط اختصارًا وتتحدث ثم تضغطه مرة أخرى، فيصل النص إلى الحافظة أو موضع المؤشر. المشكلة في الإصدار: أحدث تنزيل لسطح المكتب هو 7.11.0 بتاريخ 27 ديسمبر 2025، بينما يصف ملف README بنية أحدث. تعتمد هذه المراجعة على المستودع كما قُرئ في 25 ديسمبر 2026، ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "مراجعة Whispering: إملاء مجاني مفتوح المصدر بنماذج محلية. أحدث تنزيل يعود إلى ديسمبر 2025 ويختلف عن وصف ملف README الحالي.",
    "twitterDescription": "مراجعة Whispering: التنزيل هو الإصدار 7.11.0 من ديسمبر 2025، بينما يصف README بنية أحدث. ما الذي يعنيه ذلك قبل التثبيت.",
    "audience": "من يريد إملاءً مجانيًا على Mac أو Windows أو Linux ويحتاج إلى معرفة الإصدار الذي سيحصل عليه، ووجهة الصوت، والأعطال المبلّغ عنها.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Whispering",
    "targetKeywords": [
      "مراجعة whispering",
      "تطبيق whispering",
      "epicenter whispering",
      "برنامج إملاء مفتوح المصدر",
      "تحويل الصوت إلى نص دون اتصال",
      "تنزيل whispering"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Whispering تطبيق إملاء مجاني برخصة AGPL لأنظمة macOS وWindows وLinux، ويمكنه التفريغ على جهازك.** **التنزيل المتاح هو 7.11.0 بتاريخ 27 ديسمبر 2025، أما المزايا الأحدث في README فموجودة في الشيفرة لا في هذا المثبّت.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Whispering دون اتصال؟",
        "answer": "نعم بعد تنزيل نموذج محلي، وفق ملف README للمشروع. وإذا اخترت خدمة تفريغ سحابية فسيُرسل صوتك إلى مزوّدها.",
        "bullets": [
          "لا يلزم إنشاء حساب.",
          "تتوفر تنزيلات لـ macOS بمعالج Apple وWindows وLinux.",
          "مجاني ومفتوح المصدر برخصة AGPL-3.0."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Whispering؟",
        "anchor": "what-is-whispering"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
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
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
        "label": "قراءة ذات صلة",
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
            "text": "Whispering تطبيق سطح مكتب مجاني يحوّل اختصارًا وصوتك إلى نص ملصق."
          },
          {
            "type": "plain-terms",
            "text": "يمكن أن يبقى التعرف على الكلام على جهازك أو أن يذهب إلى خدمة سحابية تختارها؛ والنسخة القابلة للتثبيت أقدم من أحدث شيفرة بعام."
          }
        ],
        "items": [
          "الإصدار: 7.11.0 المنشور في 27 ديسمبر 2025؛ وكان الفرع الرئيسي لا يزال يستقبل تعديلات في 24 ديسمبر 2026.",
          "المحركات المحلية في 7.11.0: Parakeet على كل الأنظمة، وMoonshine وWhisper C++ على macOS وLinux فقط.",
          "التحليلات: يذكر README الخاص بـ7.11.0 أن تسجيل الأحداث المجهّل عبر Aptabase يمكن إيقافه من الإعدادات.",
          "بلاغ مفتوح: يقول مستخدم إن 7.11.0 ينهار على Linux في معالجات بلا AVX-512."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى مستودع GitHub وصفحة الإصدارات ومتتبّع المشكلات. لم تثبّت PromptQuorum تطبيق Whispering ولم تختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Whispering",
        "content": "**تحقّق من إصدار Whispering الذي تثبّته قبل الاعتماد على التوثيق.**",
        "items": [
          "ما لا يظهر على زر التنزيل: [ملف README الحالي](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) يوثّق أوامر طرفية ويذكر أن 7.11.0 أقدم منها.",
          "قيد معروف: وفق [ملاحظات الإصدار 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)، لا يوفّر إصدار Windows للتفريغ المحلي سوى Parakeet.",
          "احذر: يفيد [بلاغ مستخدم](https://github.com/EpicenterHQ/epicenter/issues/2439) بأن 7.11.0 يتوقف بخطأ تعليمة غير صالحة على بعض معالجات Linux، وكان البلاغ مفتوحًا عند القراءة.",
          "البدائل: [Handy](/ar/power-local-llm/handy-review) للعمل المحلي، و[VoiceTypr](/ar/power-local-llm/voicetypr-review) بدفعة واحدة.",
          "ما تضيفه هذه الصفحة: الفارق المؤرّخ بين المثبّت المنشور والشيفرة المصدرية."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. لم تتحقق PromptQuorum من بلاغات المستخدمين."
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "ما هو Whispering؟",
        "content": [
          "**Whispering أداة إملاء: اختصار عام يبدأ التسجيل ويوقفه، ثم يُنسخ النص أو يُلصق.** تبقى التسجيلات والنصوص ملفات على جهازك ويمكن البحث فيها من السجل.",
          "الشيفرة برخصة AGPL-3.0 في مستودع [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter). ويذكر README أن Whispering لا يحتاج إلى خادم Epicenter."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**المثبّتات في [صفحة الإصدار 7.11.0](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0).**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "macOS",
            "طريقة الحصول عليه": "ملف ‎.dmg لمعالجات Apple؛ لا ملف لأجهزة Intel في 7.11.0"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول عليه": "‎.exe أو ‎.msi (64 بت)"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول عليه": "‎.AppImage أو ‎.deb أو ‎.rpm"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/EpicenterHQ/epicenter) (AGPL-3.0)"
          }
        ],
        "note": "7.11.0 هو أحدث إصدار لسطح المكتب على GitHub. بناء الشيفرة الأحدث بنفسك يتطلب بيئة تطوير."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**النقاط التالية من [README الحالي](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md) وقد تسبق مثبّت 7.11.0.**"
        ],
        "items": [
          "**تنقيح النص.** يمكن لنموذج محادثة تختاره ترتيب النص بعد التفريغ.",
          "**القاموس.** تهجئتك وقواعد الاستبدال في ملف نصي.",
          "**اختيار النموذج.** نماذج Parakeet وNemotron، وبعضها بمعاينة مباشرة.",
          "**ملفات بسيطة.** يُحفظ كل نص بصيغة Markdown بجانب ملفه الصوتي."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**مع النموذج المحلي يُعالج الصوت على جهازك، ومع الخدمة السحابية يُرسل إليها.** وتتلقى خدمة التنقيح النص والتعليمات. يذكر README الحالي أن مفاتيح API تُحفظ في مخزن بيانات الاعتماد في النظام وأن حساب Epicenter اختياري."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع وليست نتائج تدقيق. ويصف [README الخاص بـ7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md) أيضًا تحليلات عبر Aptabase يمكن إيقافها."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يريد اختصار إملاء مجانيًا** ويقبل مثبّتًا عمره عام.",
          "**من ينتقل بين التفريغ المحلي والسحابي** بمفتاح API خاص به.",
          "**المطوّرون** القادرون على بناء الشيفرة الأحدث."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الدقة والسرعة.** لم تُجرِ PromptQuorum أي إملاء.",
          "**حركة الشبكة.** لم يُفحص العمل دون اتصال ولا التحليلات.",
          "**الإصدار القادم.** لم يُعثر على موعد لإصدار سطح مكتب بعد 7.11.0.",
          "**أجهزة Intel.** لا يوفر 7.11.0 تنزيلًا لأجهزة Mac بمعالج Intel."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "أبرز فرق"
        ],
        "rows": [
          {
            "التطبيق": "[Handy](/ar/power-local-llm/handy-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "أبرز فرق": "نماذج Whisper أو Parakeet محلية ولصق في أي تطبيق"
          },
          {
            "التطبيق": "[Amical](/ar/power-local-llm/amical-review)",
            "المنصات": "Mac وWindows",
            "السعر / الترخيص": "خطة مجانية وسحابة مدفوعة / MIT",
            "أبرز فرق": "إملاء محلي بـWhisper مع مزايا سحابية اختيارية"
          },
          {
            "التطبيق": "[VoiceTypr](/ar/power-local-llm/voicetypr-review)",
            "المنصات": "Mac وWindows",
            "السعر / الترخيص": "دفعة واحدة / AGPL-3.0",
            "أبرز فرق": "نماذج محلية افتراضيًا والسحابة اختيارية"
          }
        ],
        "note": "تحقق من المنصات والسعر والترخيص في صفحة كل مشروع. لم يُختبر أي منها مقابل Whispering."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل توقف تطوير Whispering؟",
            "a": "كان المستودع يستقبل تعديلات في ديسمبر 2026، فالتطوير مستمر. أما مثبّت سطح المكتب فلم يتغير منذ 27 ديسمبر 2025."
          },
          {
            "q": "هل Whispering مدفوع؟",
            "a": "التطبيق مجاني. وقد يتقاضى مزوّد سحابي تربطه رسومًا وفق شروطه."
          },
          {
            "q": "أين تُحفظ تسجيلاتي؟",
            "a": "في مجلد البيانات المحلي لـWhispering ويمكن فتحه من السجل؛ ويذكر README الحالي أنها تبقى حتى تحذفها ما لم تحدد مدة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Whispering خيار مجاني معقول لمن يريد الاختيار بين التفريغ المحلي والسحابي ويستطيع قراءة الشيفرة. ما يدعو للتريث هو قِدم المثبّت مقارنة بالتوثيق وبلاغ الانهيار المفتوح على Linux. وإن أردت إصدارًا منشورًا يطابق توثيقه فقارن Handy أولًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README (الفرع الرئيسي)](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[الإصدار 7.11.0 وملاحظاته](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[README عند الوسم 7.11.0](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[البلاغ 2439: انهيار على Linux](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[المستودع والترخيص](https://github.com/EpicenterHQ/epicenter)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[Handy](/ar/power-local-llm/handy-review) — إملاء محلي بنماذج مفتوحة.",
          "[Amical](/ar/power-local-llm/amical-review) — إملاء لأجهزة Mac وWindows.",
          "[VoiceTypr](/ar/power-local-llm/voicetypr-review) — إملاء بدفعة واحدة مع نماذج محلية.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    "title": "Whispering 리뷰: 배포 파일이 소스 코드보다 오래됨",
    "seoTitle": "Whispering 리뷰: 배포 파일이 소스 코드보다 오래됨",
    "intro": "Whispering은 [Epicenter](https://github.com/EpicenterHQ/epicenter) 프로젝트의 무료 오픈소스 받아쓰기 앱입니다. 단축키를 누르고 말한 뒤 다시 누르면 텍스트가 클립보드나 커서 위치에 들어갑니다. 주의할 점은 버전입니다. 최신 데스크톱 다운로드는 2025년 12월 27일의 7.11.0인데 README는 더 새로운 상태를 설명합니다. 이 리뷰는 2026년 12월 25일에 확인한 저장소를 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Whispering 리뷰: 로컬 모델을 쓸 수 있는 무료 오픈소스 받아쓰기 앱입니다. 최신 배포 파일은 2025년 12월 버전으로 현재 README 설명과 다릅니다.",
    "twitterDescription": "Whispering 리뷰: 내려받는 파일은 2025년 12월의 7.11.0이고 README는 더 새 버전을 설명합니다. 설치 전에 알아둘 점입니다.",
    "audience": "Mac, Windows, Linux에서 무료로 받아쓰기를 하려 하며 실제로 받는 버전, 음성의 전송처, 보고된 문제를 알아야 하는 분을 위한 글입니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Whispering 리뷰",
    "targetKeywords": [
      "whispering 리뷰",
      "whispering 앱",
      "epicenter whispering",
      "오픈소스 받아쓰기",
      "오프라인 음성 인식 pc",
      "whispering 다운로드"
    ],
    "current_models_mentioned": [
      "Parakeet",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Whispering은 내 컴퓨터에서 음성을 변환할 수 있는 AGPL 라이선스의 무료 받아쓰기 앱입니다(macOS, Windows, Linux).** **내려받는 파일은 2025년 12월 27일의 7.11.0이며, README의 새 기능은 설치 파일이 아니라 소스 코드에 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Whispering은 오프라인에서 작동합니까?",
        "answer": "프로젝트 README에 따르면 로컬 모델을 내려받은 뒤에는 작동합니다. 클라우드 변환 서비스를 선택하면 음성이 해당 업체로 전송됩니다.",
        "bullets": [
          "계정이 필요 없습니다.",
          "macOS(Apple 실리콘), Windows, Linux용 파일이 있습니다.",
          "AGPL-3.0의 무료 오픈소스입니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "Whispering란?",
        "anchor": "what-is-whispering"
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
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Whispering은 단축키와 목소리로 텍스트를 붙여 넣는 무료 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "음성 인식은 컴퓨터에서 하거나 선택한 클라우드에 맡길 수 있으며, 설치 가능한 버전은 최신 코드보다 약 1년 오래됐습니다."
          }
        ],
        "items": [
          "버전: 7.11.0, 2025년 12월 27일 공개. 메인 브랜치에는 2026년 12월 24일에도 커밋이 있었습니다.",
          "7.11.0의 로컬 엔진: Parakeet는 전 플랫폼, Moonshine과 Whisper C++는 macOS와 Linux 전용입니다.",
          "사용 통계: 7.11.0 README는 Aptabase를 통한 익명화 이벤트 기록을 설정에서 끌 수 있다고 설명합니다.",
          "열린 보고: AVX-512를 지원하지 않는 Linux 프로세서에서 7.11.0이 종료된다는 사용자 보고가 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "GitHub 저장소, 릴리스 페이지, 이슈를 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Whispering 설치 전에 확인할 것",
        "content": "**문서를 믿기 전에 어떤 Whispering을 설치하는지 확인하십시오.**",
        "items": [
          "다운로드 버튼으로는 알 수 없는 점: [현재 README](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)는 터미널 명령을 설명하며 7.11.0은 그보다 이전 버전이라고 밝힙니다.",
          "알려진 제한: [7.11.0 릴리스 노트](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)에 따르면 Windows 버전의 로컬 변환은 Parakeet만 제공합니다.",
          "주의: [사용자 보고](https://github.com/EpicenterHQ/epicenter/issues/2439)에 따르면 일부 Linux CPU에서 7.11.0이 잘못된 명령어 오류로 멈춥니다. 확인 당시 이슈는 열려 있었습니다.",
          "대안: 로컬 위주라면 [Handy](/ko/power-local-llm/handy-review), 일회성 구매라면 [VoiceTypr](/ko/power-local-llm/voicetypr-review).",
          "이 페이지가 더하는 것: 배포 설치 파일과 소스 코드의 차이를 날짜와 함께 정리했습니다."
        ],
        "note": "2026년 12월 25일 확인. 사용자 보고는 PromptQuorum이 검증하지 않았습니다."
      },
      "overview": {
        "id": "what-is-whispering",
        "title": "Whispering란?",
        "content": [
          "**Whispering은 받아쓰기 도구입니다. 전역 단축키로 녹음을 시작하고 멈추면 텍스트가 복사되거나 붙여 넣어집니다.** 녹음과 변환 결과는 컴퓨터에 파일로 남고 기록 화면에서 검색할 수 있습니다.",
          "코드는 AGPL-3.0으로 [EpicenterHQ/epicenter](https://github.com/EpicenterHQ/epicenter) 저장소에 있습니다. README에 따르면 Epicenter 서버 없이 작동합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**설치 파일은 [7.11.0 릴리스 페이지](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)에 있습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS",
            "받는 방법": "Apple 실리콘용 .dmg (7.11.0에는 Intel Mac 파일 없음)"
          },
          {
            "항목": "Windows",
            "받는 방법": ".exe 또는 .msi (64비트)"
          },
          {
            "항목": "Linux",
            "받는 방법": ".AppImage, .deb, .rpm"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[epicenter.so/whispering](https://epicenter.so/whispering/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/EpicenterHQ/epicenter) (AGPL-3.0)"
          }
        ],
        "note": "7.11.0이 GitHub의 최신 데스크톱 릴리스입니다. 새 코드를 직접 빌드하려면 개발 환경이 필요합니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": [
          "**아래 내용은 [현재 README](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)에서 가져온 것으로 7.11.0 설치 파일보다 앞설 수 있습니다.**"
        ],
        "items": [
          "**문장 정리.** 선택한 채팅 모델로 변환된 텍스트를 다듬을 수 있습니다.",
          "**사전.** 원하는 표기와 치환 규칙을 텍스트 파일로 관리합니다.",
          "**모델 선택.** Parakeet와 Nemotron 모델이며 일부는 실시간 미리보기를 지원합니다.",
          "**일반 파일.** 변환 결과는 음성 옆에 Markdown으로 저장됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**로컬 모델을 쓰면 음성이 컴퓨터에서 처리되고, 클라우드 서비스를 쓰면 그 서비스로 전송됩니다.** 문장 정리 서비스는 변환 텍스트와 지시문을 받습니다. 현재 README는 API 키를 시스템 자격 증명 저장소에 보관하며 Epicenter 계정은 선택 사항이라고 설명합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트의 설명이며 감사 결과가 아닙니다. [7.11.0 README](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)에는 끌 수 있는 Aptabase 사용 통계도 적혀 있습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**무료 받아쓰기 단축키를 원하고** 1년 된 설치 파일을 받아들일 수 있는 분.",
          "**자신의 API 키로** 로컬과 클라우드 변환을 오가려는 분.",
          "**새 코드를 빌드할 수 있는 개발자.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**정확도와 속도.** PromptQuorum은 받아쓰기를 하지 않았습니다.",
          "**네트워크 트래픽.** 오프라인 동작과 사용 통계를 조사하지 않았습니다.",
          "**다음 릴리스.** 7.11.0 이후 데스크톱 릴리스 일정은 찾지 못했습니다.",
          "**Intel Mac.** 7.11.0에는 Intel Mac용 파일이 없습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Handy](/ko/power-local-llm/handy-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "로컬 Whisper·Parakeet 모델로 어느 앱에나 붙여넣기"
          },
          {
            "앱": "[Amical](/ko/power-local-llm/amical-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "무료 등급 + 유료 클라우드 / MIT",
            "주요 차이": "로컬 Whisper 받아쓰기와 선택형 클라우드 기능"
          },
          {
            "앱": "[VoiceTypr](/ko/power-local-llm/voicetypr-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "일회성 구매 / AGPL-3.0",
            "주요 차이": "기본은 로컬 모델, 클라우드는 선택"
          }
        ],
        "note": "플랫폼, 가격, 라이선스는 각 프로젝트 페이지에서 확인하십시오. Whispering과 비교 테스트한 앱은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Whispering 개발이 중단됐습니까?",
            "a": "2026년 12월에도 저장소에 커밋이 있어 개발은 이어지고 있습니다. 다만 데스크톱 설치 파일은 2025년 12월 27일 이후 갱신되지 않았습니다."
          },
          {
            "q": "Whispering은 유료입니까?",
            "a": "앱은 무료입니다. 연결한 클라우드 업체는 자체 약관에 따라 요금을 부과할 수 있습니다."
          },
          {
            "q": "녹음은 어디에 저장됩니까?",
            "a": "Whispering의 로컬 데이터 폴더이며 기록 화면에서 열 수 있습니다. 현재 README는 기간을 정하지 않으면 삭제할 때까지 남는다고 설명합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "로컬과 클라우드 변환을 선택하고 싶고 코드를 읽을 수 있다면 Whispering은 무난한 무료 선택지입니다. 망설일 이유는 문서에 비해 오래된 설치 파일과 아직 열려 있는 Linux 종료 보고입니다. 문서와 일치하는 릴리스를 원한다면 Handy를 먼저 비교하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Whispering README (main)](https://github.com/EpicenterHQ/epicenter/blob/main/apps/whispering/README.md)",
          "[7.11.0 릴리스와 노트](https://github.com/EpicenterHQ/epicenter/releases/tag/v7.11.0)",
          "[7.11.0 태그의 README](https://github.com/EpicenterHQ/epicenter/blob/v7.11.0/apps/whispering/README.md)",
          "[이슈 2439: Linux 종료 보고](https://github.com/EpicenterHQ/epicenter/issues/2439)",
          "[저장소와 라이선스](https://github.com/EpicenterHQ/epicenter)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Handy](/ko/power-local-llm/handy-review) — 오픈 모델을 쓰는 로컬 받아쓰기.",
          "[Amical](/ko/power-local-llm/amical-review) — Mac·Windows용 받아쓰기.",
          "[VoiceTypr](/ko/power-local-llm/voicetypr-review) — 로컬 모델을 지원하는 일회성 구매 앱.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  },
}
