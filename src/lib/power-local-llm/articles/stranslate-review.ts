// STranslate Review: Windows translation and OCR tool with plugins
// Slug: stranslate-review
// Sources (all read 2026-12-25, no hands-on testing): stranslate.zggsong.com (home, docs), github.com/STranslate/STranslate (README, LICENSE,
// PRIVACY.md, source, release v2.0.12 of 2026-11-21, last main commit 2026-12-09), STranslate.Plugin.Translate.Ollama, docs.ollama.com/cloud.
// HQ: no country stated on any primary page -> no flag. Free, no prices. No pictures (owner rule 2026-12-25).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "STranslate Review: Ollama Plugin Also Lists Cloud Models",
    "seoTitle": "STranslate Review: Ollama Plugin Also Lists Cloud Models",
    "intro": "STranslate is a free, MIT-licensed translation and OCR tool for Windows with its own [official website](https://stranslate.zggsong.com). You select text or capture part of the screen and read results from several services side by side. This review is based on the website, the documentation, the source repository and the plugin repositories, read on 25 December 2026; PromptQuorum has not installed or tested STranslate.",
    "metaDescription": "STranslate review: free Windows translation and OCR tool. What runs locally, what goes online, and which Ollama preset models are cloud models.",
    "twitterDescription": "STranslate review: Windows translation and OCR with plugins. Local options exist, but check which service receives your text.",
    "audience": "Windows users who want to translate selected text or screenshots and need to know which parts of STranslate run on their own PC.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "originalSource": "https://stranslate.zggsong.com",
    "nugget": {
      "angle": "Local model setup",
      "fact": "The Ollama plugin is a separate download, and its preset model list includes two Ollama cloud models (:cloud), which do not run on your PC.",
      "sourceUrl": "https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs",
      "readDate": "2026-12-25"
    },
    "primaryTerm": "STranslate review",
    "targetKeywords": [
      "STranslate review",
      "stranslate ollama",
      "stranslate download",
      "stranslate offline ocr",
      "stranslate windows translator",
      "stranslate local translation",
      "zggsong stranslate"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**STranslate translates selected text and screenshots on Windows and can use a local translation server or an Ollama model.** **The services it ships with also include online ones, so check which service is switched on before you select private text.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can STranslate translate without sending text to the cloud?",
        "answer": "Yes, if you configure it that way. The repository ships a plugin for a local MTranServer, and a separate Ollama plugin points to your own computer by default.",
        "bullets": [
          "Windows only; installer and portable ZIP.",
          "Free, MIT license.",
          "Version 2.0.12, last repository change 9 December 2026."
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
        "label": "Before You Install STranslate",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is STranslate?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "STranslate is a free Windows tool that translates selected text and screenshots through services you add as plugins."
          },
          {
            "type": "plain-terms",
            "text": "You press a hotkey on some text and the translation appears. Whether the text leaves your PC depends on the service you chose."
          }
        ],
        "items": [
          "Maintenance: version 2.0.12 was published on 21 November 2026 and the newest change on the main branch is dated 9 December 2026, so no stale-project warning applies.",
          "Local options: MTranServer (included) or the Ollama plugin (separate download).",
          "OCR: a built-in WeChat OCR engine that, per the project, works offline.",
          "Online services are included as well, among them Google, Microsoft, DeepL and Baidu plugins."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the project website, documentation and source code, read on 25 December 2026. Translation and OCR quality were not tested."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install STranslate",
        "content": "**Decide which service gets your text before the first hotkey.**",
        "items": [
          "Not said up front: the Ollama plugin is a separate download, and its [preset model list](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs) holds `qwen3.5` plus two entries ending in `:cloud`. Ollama says [cloud models](https://docs.ollama.com/cloud) run on its servers, so pick a model without that suffix.",
          "Fixed problem: per the [2.0.12 release notes](https://github.com/STranslate/STranslate/releases/tag/v2.0.12), HTTP logs could record API keys and access tokens in plain text. Update older copies, and consider replacing keys that may be in old logs.",
          "Careful with the [privacy policy](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md) (Chinese, dated 22 September 2025): it says the app collects no personal data and has no analytics, but any online translation service you use still receives your text.",
          "Alternatives: [Argos Translate](/power-local-llm/argos-translate-review) for offline library use, or [LibreTranslate](/power-local-llm/libretranslate-review) for a self-hosted server.",
          "Plugins are separate programs, including community ones; install only those whose source you trust."
        ],
        "note": "All points come from the project sources; none was tested by PromptQuorum."
      },
      "overview": {
        "id": "what-is",
        "title": "What Is STranslate?",
        "content": [
          "**STranslate is a desktop tool for looking up and translating text you see on a Windows screen.** It handles selected text, typed input, screenshot OCR and translation placed over an image, and can read text aloud and save words.",
          "Services are added as plugins. The repository includes translation, OCR, speech and vocabulary plugins, and the website has a [plugin market](https://stranslate.zggsong.com/plugins/) with official and community entries."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**STranslate is a free download from the project releases, linked from its website.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Windows installer",
            "Details": "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "Item": "Windows portable",
            "Details": "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "Item": "Scoop",
            "Details": "`scoop install extras/stranslate`, per the [install guide](https://stranslate.zggsong.com/docs/install/)"
          },
          {
            "Item": "Website",
            "Details": "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            "Item": "Source code",
            "Details": "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        "note": "Version reviewed: 2.0.12. The install guide says the .NET 10 Desktop Runtime may be requested at first start. No macOS or Linux build is listed."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Each feature below is described by the project; none was tested.**"
        ],
        "items": [
          "**Selection and incremental translation.** Results from several services appear next to each other.",
          "**Screenshot OCR and image translation.** Needs an OCR service and an image translation service to be enabled.",
          "**Local HTTP interface.** Other tools can call STranslate on port 50020; the source code leaves it off by default.",
          "**AI prompts.** Large-model plugins can also polish, summarize or explain text with your own prompts.",
          "**Interface languages.** The repository has interface files for English, Chinese, Japanese, Korean and a few others."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Where text goes depends on the plugin.** An online service receives the text or image you send to it, under its own terms.",
          "For local use, the MTranServer plugin points to `localhost:8989` and needs that server running separately. The [Ollama plugin](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) points to `localhost:11434` and needs Ollama with a model pulled. The included OpenAI-compatible plugin points to OpenAI until you change its address."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "The source code switches automatic update checks on by default. PromptQuorum did not inspect network traffic."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Quality.** No translation or OCR accuracy test was run.",
          "**Offline behavior.** WeChat OCR working offline is the project's statement.",
          "**Hardware.** No memory or GPU requirement is published; local models set their own needs.",
          "**Stability.** Open reports include freezes and a blank window in a virtual machine; see the [issue list](https://github.com/STranslate/STranslate/issues)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Runs on",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/power-local-llm/immersive-translate-review)",
            "Runs on": "Browsers, iOS, Android",
            "Price / license": "Freemium / closed source",
            "Key difference": "Translates web pages, PDFs and subtitles inside the browser"
          },
          {
            "App": "[Argos Translate](/power-local-llm/argos-translate-review)",
            "Runs on": "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Offline translation library with downloadable language packages"
          },
          {
            "App": "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Runs on": "Self-hosted server",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Web page and API built on Argos Translate"
          }
        ],
        "note": "Check current platforms and prices on each page; none was tested against STranslate."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is STranslate free?",
            "a": "Yes. The code is MIT-licensed and no paid plan is listed; online services may charge for their own API keys."
          },
          {
            "q": "Does STranslate run on a Mac?",
            "a": "No Mac build is listed. The website describes it as a tool for Windows."
          },
          {
            "q": "Which local server does STranslate support out of the box?",
            "a": "MTranServer. The plugin is in the main repository; the server itself is a separate program you run."
          },
          {
            "q": "How do I report a problem?",
            "a": "Through the [GitHub issues](https://github.com/STranslate/STranslate/issues); the documentation asks you to hide API keys in screenshots and logs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "STranslate suits Windows users who want one hotkey tool for text and screenshot translation and are willing to set up services themselves. It can stay local with MTranServer or a non-cloud Ollama model, but that is a choice you have to make, not a guarantee of the download. Anyone on macOS or Linux needs another tool."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[STranslate website](https://stranslate.zggsong.com) — features, documentation and plugin market, checked 25 December 2026.",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — license, source code and privacy policy, checked 25 December 2026.",
          "[Release 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — assets and change notes, published 21 November 2026.",
          "[Ollama plugin](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — setup and default settings, checked 25 December 2026.",
          "[Ollama cloud documentation](https://docs.ollama.com/cloud) — where cloud models run, checked 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local AI translation apps compared](/power-local-llm/local-ai-translation-apps-compared) — translation tools side by side.",
          "[Immersive Translate Review](/power-local-llm/immersive-translate-review) — bilingual translation in the browser.",
          "[Argos Translate Review](/power-local-llm/argos-translate-review) — an offline translation library.",
          "[LibreTranslate Review](/power-local-llm/libretranslate-review) — a translation server you host.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "STranslate Review: Ollama-Plugin nennt Cloud-Modelle",
    "seoTitle": "STranslate Review: Ollama-Plugin nennt Cloud-Modelle",
    "intro": "STranslate ist ein kostenloses Übersetzungs- und OCR-Tool für Windows unter MIT-Lizenz mit eigener [offizieller Website](https://stranslate.zggsong.com). Sie markieren Text oder erfassen einen Bildschirmbereich und sehen die Ergebnisse mehrerer Dienste nebeneinander. Grundlage sind Website, Dokumentation, Quellcode und Plugin-Repositorys, gelesen am 25. Dezember 2026; PromptQuorum hat STranslate nicht installiert oder getestet.",
    "metaDescription": "STranslate im Check: kostenloses Übersetzen und OCR unter Windows. Was lokal läuft, was online geht und welche Ollama-Modelle in der Cloud laufen.",
    "twitterDescription": "STranslate: Übersetzung und OCR unter Windows mit Plugins. Lokale Wege gibt es; prüfen Sie, welcher Dienst Ihren Text bekommt.",
    "audience": "Windows-Nutzer, die markierten Text oder Screenshots übersetzen und wissen wollen, welche Teile von STranslate auf dem eigenen PC laufen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "STranslate Test",
    "targetKeywords": [
      "STranslate Test",
      "stranslate ollama",
      "stranslate download",
      "stranslate offline ocr",
      "stranslate übersetzer windows",
      "stranslate lokal übersetzen",
      "zggsong stranslate"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**STranslate übersetzt unter Windows markierten Text und Screenshots und kann einen lokalen Übersetzungsserver oder ein Ollama-Modell nutzen.** **Mitgeliefert werden auch Online-Dienste, prüfen Sie also vor privaten Texten, welcher Dienst aktiv ist.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann STranslate übersetzen, ohne Text in die Cloud zu senden?",
        "answer": "Ja, wenn Sie es so einrichten. Im Repository liegt ein Plugin für einen lokalen MTranServer, und ein separates Ollama-Plugin zeigt standardmäßig auf Ihren eigenen Rechner.",
        "bullets": [
          "Nur Windows; Installer und portable ZIP.",
          "Kostenlos, MIT-Lizenz.",
          "Version 2.0.12, letzte Änderung im Repository am 9. Dezember 2026."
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
        "label": "Bevor Sie STranslate installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist STranslate?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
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
            "text": "STranslate ist ein kostenloses Windows-Tool, das markierten Text und Screenshots über Plugin-Dienste übersetzt."
          },
          {
            "type": "plain-terms",
            "text": "Sie drücken eine Tastenkombination auf einem Text und die Übersetzung erscheint. Ob der Text Ihren PC verlässt, hängt vom gewählten Dienst ab."
          }
        ],
        "items": [
          "Pflege: Version 2.0.12 erschien am 21. November 2026, die neueste Änderung im Hauptzweig datiert vom 9. Dezember 2026; eine Veraltungswarnung ist daher nicht nötig.",
          "Lokale Wege: MTranServer (enthalten) oder das Ollama-Plugin (separater Download).",
          "OCR: eine eingebaute WeChat-OCR-Engine, die laut Projekt offline arbeitet.",
          "Auch Online-Dienste sind enthalten, darunter Plugins für Google, Microsoft, DeepL und Baidu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Dokumentation und Quellcode, gelesen am 25. Dezember 2026. Die Qualität von Übersetzung und OCR wurde nicht getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie STranslate installieren",
        "content": "**Legen Sie vor der ersten Tastenkombination fest, welcher Dienst Ihren Text bekommt.**",
        "items": [
          "Nicht gleich sichtbar: Das Ollama-Plugin ist ein separater Download, und seine [voreingestellte Modellliste](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs) enthält `qwen3.5` sowie zwei Einträge mit der Endung `:cloud`. Laut Ollama laufen [Cloud-Modelle](https://docs.ollama.com/cloud) auf Ollamas Servern; wählen Sie also ein Modell ohne diese Endung.",
          "Behobenes Problem: Laut den [Versionshinweisen 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) konnten HTTP-Protokolle API-Schlüssel und Zugriffstoken im Klartext speichern. Aktualisieren Sie ältere Installationen und erwägen Sie, Schlüssel aus alten Protokollen zu ersetzen.",
          "Vorsicht bei der [Datenschutzerklärung](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md) (auf Chinesisch, vom 22. September 2025): Demnach erhebt die App keine personenbezogenen Daten und enthält keine Analyse, ein von Ihnen genutzter Online-Dienst erhält Ihren Text aber trotzdem.",
          "Alternativen: [Argos Translate](/de/power-local-llm/argos-translate-review) als Offline-Bibliothek oder [LibreTranslate](/de/power-local-llm/libretranslate-review) als selbst gehosteter Server.",
          "Plugins sind eigene Programme, auch aus der Community; installieren Sie nur solche, deren Quelle Sie vertrauen."
        ],
        "note": "Alle Punkte stammen aus den Projektquellen; PromptQuorum hat keinen davon getestet."
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist STranslate?",
        "content": [
          "**STranslate ist ein Desktop-Werkzeug zum Nachschlagen und Übersetzen von Text auf einem Windows-Bildschirm.** Es verarbeitet markierten Text, Eingaben, Screenshot-OCR und Übersetzungen direkt im Bild, kann vorlesen und Wörter speichern.",
          "Dienste kommen als Plugins hinzu. Das Repository enthält Plugins für Übersetzung, OCR, Sprachausgabe und Vokabeln, und die Website hat einen [Plugin-Marktplatz](https://stranslate.zggsong.com/plugins/) mit offiziellen und Community-Einträgen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**STranslate ist ein kostenloser Download aus den Releases des Projekts, verlinkt von der Website.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Windows-Installer",
            "Angaben": "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "Punkt": "Windows portabel",
            "Angaben": "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "Punkt": "Scoop",
            "Angaben": "`scoop install extras/stranslate`, laut [Installationsanleitung](https://stranslate.zggsong.com/docs/install/)"
          },
          {
            "Punkt": "Website",
            "Angaben": "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        "note": "Geprüfte Version: 2.0.12. Laut Installationsanleitung kann beim ersten Start die .NET 10 Desktop Runtime verlangt werden. Ein Build für macOS oder Linux ist nicht aufgeführt."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Quellen",
        "content": [
          "**Jede Funktion unten beschreibt das Projekt selbst; keine wurde getestet.**"
        ],
        "items": [
          "**Übersetzung von Markierungen, auch fortlaufend.** Ergebnisse mehrerer Dienste stehen nebeneinander.",
          "**Screenshot-OCR und Bildübersetzung.** Dafür müssen ein OCR-Dienst und ein Bildübersetzungsdienst aktiviert sein.",
          "**Lokale HTTP-Schnittstelle.** Andere Werkzeuge können STranslate auf Port 50020 aufrufen; im Quellcode ist sie standardmäßig aus.",
          "**KI-Prompts.** Plugins für große Modelle können mit eigenen Prompts auch glätten, zusammenfassen oder erklären.",
          "**Oberflächensprachen.** Das Repository enthält Sprachdateien für Englisch, Chinesisch, Japanisch, Koreanisch und einige weitere; Deutsch ist nicht darunter."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Wohin der Text geht, hängt vom Plugin ab.** Ein Online-Dienst erhält den Text oder das Bild, das Sie ihm senden, zu seinen eigenen Bedingungen.",
          "Für die lokale Nutzung zeigt das MTranServer-Plugin auf `localhost:8989` und braucht diesen Server separat. Das [Ollama-Plugin](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) zeigt auf `localhost:11434` und braucht Ollama mit heruntergeladenem Modell. Das mitgelieferte OpenAI-kompatible Plugin zeigt auf OpenAI, bis Sie die Adresse ändern."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Im Quellcode ist die automatische Update-Prüfung standardmäßig eingeschaltet. PromptQuorum hat den Netzwerkverkehr nicht untersucht."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Qualität.** Weder Übersetzungs- noch OCR-Genauigkeit wurde getestet.",
          "**Offline-Verhalten.** Dass WeChat OCR offline arbeitet, ist die Angabe des Projekts.",
          "**Hardware.** Ein Speicher- oder GPU-Bedarf ist nicht veröffentlicht; lokale Modelle haben eigene Anforderungen.",
          "**Stabilität.** Offene Meldungen nennen unter anderem Einfrieren und ein leeres Fenster in einer virtuellen Maschine; siehe die [Issue-Liste](https://github.com/STranslate/STranslate/issues)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "itemHeadings": true,
        "columns": [
          "App",
          "Läuft auf",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/de/power-local-llm/immersive-translate-review)",
            "Läuft auf": "Browser, iOS, Android",
            "Preis / Lizenz": "Freemium / proprietär",
            "Wesentlicher Unterschied": "Übersetzt Webseiten, PDFs und Untertitel im Browser"
          },
          {
            "App": "[Argos Translate](/de/power-local-llm/argos-translate-review)",
            "Läuft auf": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Offline-Übersetzungsbibliothek mit ladbaren Sprachpaketen"
          },
          {
            "App": "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Läuft auf": "Eigener Server",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wesentlicher Unterschied": "Weboberfläche und API auf Basis von Argos Translate"
          }
        ],
        "note": "Prüfen Sie Plattformen und Preise auf der jeweiligen Seite; keine wurde gegen STranslate getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist STranslate kostenlos?",
            "a": "Ja. Der Code steht unter MIT-Lizenz und ein kostenpflichtiger Tarif ist nicht aufgeführt; Online-Dienste können für ihre API-Schlüssel Geld verlangen."
          },
          {
            "q": "Läuft STranslate auf dem Mac?",
            "a": "Ein Mac-Build ist nicht aufgeführt. Die Website beschreibt es als Werkzeug für Windows."
          },
          {
            "q": "Welchen lokalen Server unterstützt STranslate ab Werk?",
            "a": "MTranServer. Das Plugin liegt im Haupt-Repository; der Server selbst ist ein eigenes Programm, das Sie betreiben."
          },
          {
            "q": "Wie melde ich ein Problem?",
            "a": "Über die [GitHub-Issues](https://github.com/STranslate/STranslate/issues); die Dokumentation bittet darum, API-Schlüssel in Screenshots und Protokollen zu verbergen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "STranslate passt zu Windows-Nutzern, die ein Tastenkombinations-Werkzeug für Text- und Screenshot-Übersetzung wollen und die Dienste selbst einrichten. Mit MTranServer oder einem Ollama-Modell ohne Cloud-Endung kann es lokal bleiben, doch das müssen Sie selbst wählen. Unter macOS oder Linux brauchen Sie ein anderes Werkzeug."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[STranslate-Website](https://stranslate.zggsong.com) — Funktionen, Dokumentation und Plugin-Marktplatz, geprüft am 25. Dezember 2026.",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — Lizenz, Quellcode und Datenschutzerklärung, geprüft am 25. Dezember 2026.",
          "[Release 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — Dateien und Änderungen, veröffentlicht am 21. November 2026.",
          "[Ollama-Plugin](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — Einrichtung und Voreinstellungen, geprüft am 25. Dezember 2026.",
          "[Ollama-Cloud-Dokumentation](https://docs.ollama.com/cloud) — wo Cloud-Modelle laufen, geprüft am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale Übersetzungs-Apps im Vergleich](/de/power-local-llm/local-ai-translation-apps-compared) — Übersetzungswerkzeuge nebeneinander.",
          "[Immersive Translate im Check](/de/power-local-llm/immersive-translate-review) — zweisprachig übersetzen im Browser.",
          "[Argos Translate im Check](/de/power-local-llm/argos-translate-review) — Offline-Übersetzungsbibliothek.",
          "[LibreTranslate im Check](/de/power-local-llm/libretranslate-review) — eigener Übersetzungsserver.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "STranslate : le plugin Ollama cite des modèles cloud",
    "seoTitle": "STranslate : le plugin Ollama cite des modèles cloud",
    "intro": "STranslate est un outil gratuit de traduction et d'OCR pour Windows sous licence MIT, doté de son propre [site officiel](https://stranslate.zggsong.com). Vous sélectionnez du texte ou capturez une zone de l'écran et comparez les résultats de plusieurs services. Cet avis repose sur le site, la documentation, le code source et les dépôts de plugins, lus le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé STranslate.",
    "metaDescription": "Avis STranslate : traduction et OCR gratuits sous Windows. Ce qui reste local, ce qui part en ligne et quels modèles Ollama tournent dans le cloud.",
    "twitterDescription": "STranslate : traduction et OCR sous Windows avec plugins. Des options locales existent, mais vérifiez quel service reçoit votre texte.",
    "audience": "Les utilisateurs Windows qui traduisent du texte ou des captures et veulent savoir ce qui tourne sur leur PC.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis STranslate",
    "targetKeywords": [
      "avis STranslate",
      "stranslate ollama",
      "télécharger stranslate",
      "stranslate ocr hors ligne",
      "traducteur windows stranslate",
      "traduction locale stranslate",
      "zggsong stranslate"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**STranslate traduit sous Windows le texte sélectionné et les captures, et peut utiliser un serveur de traduction local ou un modèle Ollama.** **Des services en ligne sont aussi fournis : vérifiez lequel est actif avant de sélectionner un texte privé.**",
    "quickAnswerTop": {
      "fr": {
        "question": "STranslate peut-il traduire sans envoyer de texte dans le cloud ?",
        "answer": "Oui, si vous le configurez ainsi. Le dépôt contient un plugin pour un MTranServer local, et un plugin Ollama séparé pointe par défaut vers votre ordinateur.",
        "bullets": [
          "Windows uniquement ; installateur et ZIP portable.",
          "Gratuit, licence MIT.",
          "Version 2.0.12, dernière modification du dépôt le 9 décembre 2026."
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
        "label": "Avant d'installer STranslate",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que STranslate ?",
        "anchor": "what-is"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Ce que nous n'avons pas pu vérifier",
        "anchor": "who-should-not-use"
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
            "text": "STranslate est un outil Windows gratuit qui traduit texte sélectionné et captures via des services ajoutés en plugins."
          },
          {
            "type": "plain-terms",
            "text": "Vous appuyez sur un raccourci sur un texte et la traduction apparaît. Qu'il quitte ou non votre PC dépend du service choisi."
          }
        ],
        "items": [
          "Maintenance : la version 2.0.12 date du 21 novembre 2026 et la dernière modification de la branche principale du 9 décembre 2026 ; aucun avertissement d'abandon n'est donc justifié.",
          "Options locales : MTranServer (inclus) ou le plugin Ollama (à télécharger à part).",
          "OCR : un moteur WeChat OCR intégré qui, selon le projet, fonctionne hors ligne.",
          "Des services en ligne sont aussi inclus, dont des plugins Google, Microsoft, DeepL et Baidu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le site, la documentation et le code source, lus le 25 décembre 2026. La qualité de traduction et d'OCR n'a pas été testée."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer STranslate",
        "content": "**Décidez quel service reçoit votre texte avant le premier raccourci.**",
        "items": [
          "Non annoncé d'emblée : le plugin Ollama se télécharge à part, et sa [liste de modèles par défaut](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs) contient `qwen3.5` et deux entrées en `:cloud`. Ollama indique que les [modèles cloud](https://docs.ollama.com/cloud) s'exécutent sur ses serveurs ; choisissez un modèle sans ce suffixe.",
          "Problème corrigé : d'après les [notes de la 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12), les journaux HTTP pouvaient enregistrer clés d'API et jetons en clair. Mettez à jour les anciennes copies et pensez à remplacer les clés présentes dans d'anciens journaux.",
          "Prudence avec la [politique de confidentialité](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md) (en chinois, datée du 22 septembre 2025) : elle dit que l'application ne collecte aucune donnée personnelle et n'intègre pas d'analytique, mais tout service en ligne utilisé reçoit quand même votre texte.",
          "Alternatives : [Argos Translate](/fr/power-local-llm/argos-translate-review) comme bibliothèque hors ligne, ou [LibreTranslate](/fr/power-local-llm/libretranslate-review) comme serveur auto-hébergé.",
          "Les plugins sont des programmes distincts, y compris communautaires ; n'installez que ceux dont vous approuvez la source."
        ],
        "note": "Tous ces points viennent des sources du projet ; PromptQuorum n'en a testé aucun."
      },
      "overview": {
        "id": "what-is",
        "title": "Qu'est-ce que STranslate ?",
        "content": [
          "**STranslate est un outil de bureau pour traduire le texte affiché sur un écran Windows.** Il gère le texte sélectionné ou saisi, l'OCR de captures et la traduction superposée à l'image, lit à voix haute et mémorise des mots.",
          "Les services s'ajoutent en plugins. Le dépôt contient des plugins de traduction, d'OCR, de synthèse vocale et de vocabulaire, et le site propose un [marché de plugins](https://stranslate.zggsong.com/plugins/) officiels et communautaires."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**STranslate se télécharge gratuitement depuis les versions publiées du projet, liées depuis son site.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Installateur Windows",
            "Détails": "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "Élément": "Version portable",
            "Détails": "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "Élément": "Scoop",
            "Détails": "`scoop install extras/stranslate`, selon le [guide d’installation](https://stranslate.zggsong.com/docs/install/)"
          },
          {
            "Élément": "Site web",
            "Détails": "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            "Élément": "Code source",
            "Détails": "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        "note": "Version examinée : 2.0.12. Le guide d'installation indique que .NET 10 Desktop Runtime peut être demandé au premier lancement. Aucune version macOS ou Linux n'est listée."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque fonction ci-dessous est décrite par le projet ; aucune n'a été testée.**"
        ],
        "items": [
          "**Traduction de sélection, y compris incrémentale.** Les résultats de plusieurs services s’affichent côte à côte.",
          "**OCR de captures et traduction d'images.** Un service d'OCR et un service de traduction d'image doivent être activés.",
          "**Interface HTTP locale.** D'autres outils peuvent appeler STranslate sur le port 50020 ; le code la laisse désactivée par défaut.",
          "**Prompts IA.** Les plugins de grands modèles peuvent aussi reformuler, résumer ou expliquer avec vos prompts.",
          "**Langues d'interface.** Le dépôt contient des fichiers pour l'anglais, le chinois, le japonais, le coréen et quelques autres ; le français n'y figure pas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La destination du texte dépend du plugin.** Un service en ligne reçoit le texte ou l'image envoyés, selon ses propres conditions.",
          "En local, le plugin MTranServer vise `localhost:8989` et suppose ce serveur lancé à part. Le [plugin Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) vise `localhost:11434` et demande Ollama avec un modèle téléchargé. Le plugin compatible OpenAI fourni pointe vers OpenAI tant que vous ne changez pas l'adresse."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Le code active par défaut la recherche automatique de mises à jour. PromptQuorum n'a pas examiné le trafic réseau."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n'avons pas pu vérifier",
        "items": [
          "**Qualité.** Aucun test de précision de traduction ou d'OCR.",
          "**Fonctionnement hors ligne.** Que WeChat OCR marche hors ligne est l'affirmation du projet.",
          "**Matériel.** Aucune exigence de mémoire ou de GPU publiée ; les modèles locaux ont les leurs.",
          "**Stabilité.** Des signalements ouverts évoquent des blocages et une fenêtre blanche dans une machine virtuelle ; voir la [liste des issues](https://github.com/STranslate/STranslate/issues)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Fonctionne sur",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Immersive Translate](/fr/power-local-llm/immersive-translate-review)",
            "Fonctionne sur": "Navigateurs, iOS, Android",
            "Prix / licence": "Freemium / propriétaire",
            "Différence principale": "Traduit pages web, PDF et sous-titres dans le navigateur"
          },
          {
            "Application": "[Argos Translate](/fr/power-local-llm/argos-translate-review)",
            "Fonctionne sur": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Bibliothèque de traduction hors ligne avec paquets de langues"
          },
          {
            "Application": "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "Fonctionne sur": "Serveur auto-hébergé",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Page web et API bâties sur Argos Translate"
          }
        ],
        "note": "Vérifiez plateformes et tarifs sur chaque page ; aucun n'a été comparé à STranslate par un test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "STranslate est-il gratuit ?",
            "a": "Oui. Le code est sous licence MIT et aucune offre payante n'est listée ; les services en ligne peuvent facturer leurs clés d'API."
          },
          {
            "q": "STranslate fonctionne-t-il sur Mac ?",
            "a": "Aucune version Mac n'est listée. Le site le présente comme un outil pour Windows."
          },
          {
            "q": "Quel serveur local est pris en charge d’origine ?",
            "a": "MTranServer. Le plugin est dans le dépôt principal ; le serveur est un programme distinct que vous lancez."
          },
          {
            "q": "Comment signaler un problème ?",
            "a": "Via les [issues GitHub](https://github.com/STranslate/STranslate/issues) ; la documentation demande de masquer les clés d'API dans les captures et journaux."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "STranslate convient aux utilisateurs Windows qui veulent un outil à raccourci pour traduire texte et captures et acceptent de configurer les services. Avec MTranServer ou un modèle Ollama non cloud, il peut rester local, mais c'est un choix à faire vous-même. Sous macOS ou Linux, il faut un autre outil."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site STranslate](https://stranslate.zggsong.com) — fonctions, documentation et marché de plugins, consulté le 25 décembre 2026.",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — licence, code source et politique de confidentialité, consulté le 25 décembre 2026.",
          "[Version 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — fichiers et notes, publiée le 21 novembre 2026.",
          "[Plugin Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — configuration et réglages par défaut, consulté le 25 décembre 2026.",
          "[Documentation Ollama Cloud](https://docs.ollama.com/cloud) — où tournent les modèles cloud, consultée le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Applications de traduction locale comparées](/fr/power-local-llm/local-ai-translation-apps-compared) — les outils côte à côte.",
          "[Avis Immersive Translate](/fr/power-local-llm/immersive-translate-review) — traduction bilingue dans le navigateur.",
          "[Avis Argos Translate](/fr/power-local-llm/argos-translate-review) — bibliothèque de traduction hors ligne.",
          "[Avis LibreTranslate](/fr/power-local-llm/libretranslate-review) — un serveur de traduction à soi.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "STranslate: el plugin de Ollama lista modelos en la nube",
    "seoTitle": "STranslate: el plugin de Ollama lista modelos en la nube",
    "intro": "STranslate es una herramienta gratuita de traducción y OCR para Windows con licencia MIT y [sitio web oficial](https://stranslate.zggsong.com) propio. Seleccionas texto o capturas parte de la pantalla y ves los resultados de varios servicios juntos. Este análisis se basa en el sitio, la documentación, el código fuente y los repositorios de plugins, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado STranslate.",
    "metaDescription": "Análisis de STranslate: traducción y OCR gratis para Windows. Qué se queda en local, qué sale a internet y qué modelos de Ollama son de la nube.",
    "twitterDescription": "STranslate: traducción y OCR en Windows con plugins. Hay opciones locales, pero revisa qué servicio recibe tu texto.",
    "audience": "Usuarios de Windows que traducen texto o capturas y quieren saber qué partes de STranslate se ejecutan en su PC.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis STranslate",
    "targetKeywords": [
      "análisis STranslate",
      "stranslate ollama",
      "descargar stranslate",
      "stranslate ocr sin conexión",
      "traductor windows stranslate",
      "traducción local stranslate",
      "zggsong stranslate"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**STranslate traduce en Windows el texto seleccionado y las capturas, y puede usar un servidor de traducción local o un modelo de Ollama.** **También trae servicios en línea, así que revisa cuál está activo antes de seleccionar texto privado.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede STranslate traducir sin enviar texto a la nube?",
        "answer": "Sí, si lo configuras así. El repositorio incluye un plugin para un MTranServer local, y un plugin de Ollama aparte apunta por defecto a tu propio equipo.",
        "bullets": [
          "Solo Windows; instalador y ZIP portátil.",
          "Gratis, licencia MIT.",
          "Versión 2.0.12, último cambio en el repositorio el 9 de diciembre de 2026."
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
        "label": "Antes de instalar STranslate",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es STranslate?",
        "anchor": "what-is"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "STranslate es una herramienta gratuita para Windows que traduce texto seleccionado y capturas mediante servicios añadidos como plugins."
          },
          {
            "type": "plain-terms",
            "text": "Pulsas un atajo sobre un texto y aparece la traducción. Que el texto salga de tu PC depende del servicio elegido."
          }
        ],
        "items": [
          "Mantenimiento: la versión 2.0.12 se publicó el 21 de noviembre de 2026 y el cambio más reciente de la rama principal es del 9 de diciembre de 2026, así que no procede ningún aviso de abandono.",
          "Opciones locales: MTranServer (incluido) o el plugin de Ollama (descarga aparte).",
          "OCR: un motor WeChat OCR integrado que, según el proyecto, funciona sin conexión.",
          "También incluye servicios en línea, entre ellos plugins de Google, Microsoft, DeepL y Baidu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio, la documentación y el código fuente, leídos el 25 de diciembre de 2026. No se probó la calidad de traducción ni de OCR."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar STranslate",
        "content": "**Decide qué servicio recibe tu texto antes del primer atajo.**",
        "items": [
          "Lo que no se dice de entrada: el plugin de Ollama se descarga aparte y su [lista de modelos predefinida](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs) contiene `qwen3.5` y dos entradas terminadas en `:cloud`. Ollama explica que los [modelos en la nube](https://docs.ollama.com/cloud) se ejecutan en sus servidores; elige uno sin ese sufijo.",
          "Problema corregido: según las [notas de la 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12), los registros HTTP podían guardar claves de API y tokens en texto plano. Actualiza copias antiguas y plantéate cambiar las claves que aparezcan en registros viejos.",
          "Ojo con la [política de privacidad](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md) (en chino, fechada el 22 de septiembre de 2025): dice que la app no recoge datos personales ni incluye analítica, pero cualquier servicio en línea que uses recibe igualmente tu texto.",
          "Alternativas: [Argos Translate](/es/power-local-llm/argos-translate-review) como biblioteca sin conexión, o [LibreTranslate](/es/power-local-llm/libretranslate-review) como servidor propio.",
          "Los plugins son programas aparte, algunos de la comunidad; instala solo los de fuentes en las que confíes."
        ],
        "note": "Todos los puntos salen de las fuentes del proyecto; PromptQuorum no ha probado ninguno."
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es STranslate?",
        "content": [
          "**STranslate es una herramienta de escritorio para traducir el texto que ves en una pantalla de Windows.** Trabaja con texto seleccionado o escrito, OCR de capturas y traducción sobre la imagen, lee en voz alta y guarda palabras.",
          "Los servicios se añaden como plugins. El repositorio incluye plugins de traducción, OCR, voz y vocabulario, y el sitio tiene un [mercado de plugins](https://stranslate.zggsong.com/plugins/) oficiales y de la comunidad."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**STranslate se descarga gratis desde las versiones del proyecto, enlazadas desde su sitio.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Instalador de Windows",
            "Detalles": "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "Elemento": "Versión portátil",
            "Detalles": "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "Elemento": "Scoop",
            "Detalles": "`scoop install extras/stranslate`, según la [guía de instalación](https://stranslate.zggsong.com/docs/install/)"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            "Elemento": "Privacidad",
            "Detalles": "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        "note": "Versión analizada: 2.0.12. La guía de instalación indica que en el primer arranque puede pedirse .NET 10 Desktop Runtime. No figura versión para macOS ni Linux."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada función la describe el proyecto; ninguna se ha probado.**"
        ],
        "items": [
          "**Traducción de selección, también incremental.** Los resultados de varios servicios aparecen juntos.",
          "**OCR de capturas y traducción de imágenes.** Requiere activar un servicio de OCR y uno de traducción de imágenes.",
          "**Interfaz HTTP local.** Otras herramientas pueden llamar a STranslate en el puerto 50020; el código la deja desactivada por defecto.",
          "**Prompts de IA.** Los plugins de modelos grandes pueden además pulir, resumir o explicar con tus prompts.",
          "**Idiomas de la interfaz.** El repositorio tiene archivos para inglés, chino, japonés, coreano y algunos más; el español no está."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El destino del texto depende del plugin.** Un servicio en línea recibe el texto o la imagen que le envías, bajo sus propias condiciones.",
          "Para uso local, el plugin MTranServer apunta a `localhost:8989` y necesita ese servidor en marcha. El [plugin de Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) apunta a `localhost:11434` y requiere Ollama con un modelo descargado. El plugin compatible con OpenAI apunta a OpenAI hasta que cambies la dirección."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "El código activa por defecto la comprobación automática de actualizaciones. PromptQuorum no inspeccionó el tráfico de red."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad.** No se midió la precisión de traducción ni de OCR.",
          "**Funcionamiento sin conexión.** Que WeChat OCR funcione sin internet es lo que afirma el proyecto.",
          "**Hardware.** No se publica requisito de memoria ni de GPU; los modelos locales tienen los suyos.",
          "**Estabilidad.** Hay avisos abiertos sobre bloqueos y una ventana en blanco en una máquina virtual; consulta las [incidencias](https://github.com/STranslate/STranslate/issues)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "Aplicación",
          "Funciona en",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Immersive Translate](/es/power-local-llm/immersive-translate-review)",
            "Funciona en": "Navegadores, iOS, Android",
            "Precio / licencia": "Freemium / código cerrado",
            "Diferencia principal": "Traduce páginas web, PDF y subtítulos en el navegador"
          },
          {
            "Aplicación": "[Argos Translate](/es/power-local-llm/argos-translate-review)",
            "Funciona en": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Biblioteca de traducción sin conexión con paquetes de idioma"
          },
          {
            "Aplicación": "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Funciona en": "Servidor propio",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Página web y API sobre Argos Translate"
          }
        ],
        "note": "Comprueba plataformas y precios en cada página; ninguna se probó frente a STranslate."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿STranslate es gratis?",
            "a": "Sí. El código tiene licencia MIT y no figura ningún plan de pago; los servicios en línea pueden cobrar por sus claves de API."
          },
          {
            "q": "¿Funciona en Mac?",
            "a": "No figura versión para Mac. El sitio lo describe como una herramienta para Windows."
          },
          {
            "q": "¿Qué servidor local admite de serie?",
            "a": "MTranServer. El plugin está en el repositorio principal; el servidor es un programa aparte que tú ejecutas."
          },
          {
            "q": "¿Cómo informo de un problema?",
            "a": "En las [incidencias de GitHub](https://github.com/STranslate/STranslate/issues); la documentación pide ocultar las claves de API en capturas y registros."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "STranslate encaja con usuarios de Windows que quieren una herramienta con atajos para traducir texto y capturas y están dispuestos a configurar los servicios. Con MTranServer o un modelo de Ollama que no sea de la nube puede quedarse en local, pero eso lo eliges tú. En macOS o Linux hace falta otra herramienta."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de STranslate](https://stranslate.zggsong.com) — funciones, documentación y mercado de plugins, consultado el 25 de diciembre de 2026.",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — licencia, código y política de privacidad, consultado el 25 de diciembre de 2026.",
          "[Versión 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — archivos y cambios, publicada el 21 de noviembre de 2026.",
          "[Plugin de Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — configuración y valores por defecto, consultado el 25 de diciembre de 2026.",
          "[Documentación de Ollama Cloud](https://docs.ollama.com/cloud) — dónde se ejecutan los modelos en la nube, consultada el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Comparativa de apps de traducción local](/es/power-local-llm/local-ai-translation-apps-compared) — herramientas lado a lado.",
          "[Análisis de Immersive Translate](/es/power-local-llm/immersive-translate-review) — traducción bilingüe en el navegador.",
          "[Análisis de Argos Translate](/es/power-local-llm/argos-translate-review) — biblioteca de traducción sin conexión.",
          "[Análisis de LibreTranslate](/es/power-local-llm/libretranslate-review) — tu propio servidor de traducción.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "STranslate: plugin do Ollama lista modelos na nuvem",
    "seoTitle": "STranslate: plugin do Ollama lista modelos na nuvem",
    "intro": "O STranslate é uma ferramenta gratuita de tradução e OCR para Windows, sob licença MIT, com [site oficial](https://stranslate.zggsong.com) próprio. Você seleciona um texto ou captura parte da tela e vê os resultados de vários serviços lado a lado. Esta análise se baseia no site, na documentação, no código-fonte e nos repositórios de plugins, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o STranslate.",
    "metaDescription": "Análise do STranslate: tradução e OCR grátis no Windows. O que fica local, o que vai para a internet e quais modelos do Ollama rodam na nuvem.",
    "twitterDescription": "STranslate: tradução e OCR no Windows com plugins. Há opções locais, mas confira qual serviço recebe seu texto.",
    "audience": "Usuários de Windows que traduzem textos ou capturas e querem saber o que o STranslate roda no próprio PC.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise STranslate",
    "targetKeywords": [
      "análise STranslate",
      "stranslate ollama",
      "baixar stranslate",
      "stranslate ocr offline",
      "tradutor windows stranslate",
      "tradução local stranslate",
      "zggsong stranslate"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**O STranslate traduz no Windows textos selecionados e capturas, e pode usar um servidor de tradução local ou um modelo do Ollama.** **Ele também traz serviços online, então confira qual está ativo antes de selecionar um texto privado.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O STranslate consegue traduzir sem enviar texto para a nuvem?",
        "answer": "Sim, se você configurar assim. O repositório traz um plugin para um MTranServer local, e um plugin separado do Ollama aponta por padrão para o seu computador.",
        "bullets": [
          "Somente Windows; instalador e ZIP portátil.",
          "Grátis, licença MIT.",
          "Versão 2.0.12, última alteração no repositório em 9 de dezembro de 2026."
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
        "label": "Antes de instalar o STranslate",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o STranslate?",
        "anchor": "what-is"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
        "label": "Leia também",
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
            "text": "O STranslate é uma ferramenta gratuita para Windows que traduz textos selecionados e capturas por meio de serviços adicionados como plugins."
          },
          {
            "type": "plain-terms",
            "text": "Você aperta um atalho sobre um texto e a tradução aparece. Se o texto sai do seu PC depende do serviço escolhido."
          }
        ],
        "items": [
          "Manutenção: a versão 2.0.12 saiu em 21 de novembro de 2026 e a alteração mais recente do ramo principal é de 9 de dezembro de 2026, então não cabe aviso de abandono.",
          "Opções locais: MTranServer (incluído) ou o plugin do Ollama (download separado).",
          "OCR: um mecanismo WeChat OCR integrado que, segundo o projeto, funciona offline.",
          "Há também serviços online incluídos, como plugins do Google, Microsoft, DeepL e Baidu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, na documentação e no código-fonte, lidos em 25 de dezembro de 2026. A qualidade de tradução e OCR não foi testada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o STranslate",
        "content": "**Decida qual serviço recebe seu texto antes do primeiro atalho.**",
        "items": [
          "O que não aparece de cara: o plugin do Ollama é um download separado, e a [lista de modelos predefinida](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs) traz `qwen3.5` e duas entradas terminadas em `:cloud`. O Ollama informa que os [modelos em nuvem](https://docs.ollama.com/cloud) rodam nos servidores dele; escolha um modelo sem esse sufixo.",
          "Problema corrigido: segundo as [notas da 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12), os registros HTTP podiam guardar chaves de API e tokens em texto puro. Atualize cópias antigas e considere trocar as chaves que estejam em registros antigos.",
          "Atenção à [política de privacidade](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md) (em chinês, de 22 de setembro de 2025): ela diz que o app não coleta dados pessoais nem tem análise de uso, mas qualquer serviço online usado recebe seu texto mesmo assim.",
          "Alternativas: [Argos Translate](/pt/power-local-llm/argos-translate-review) como biblioteca offline ou [LibreTranslate](/pt/power-local-llm/libretranslate-review) como servidor próprio.",
          "Plugins são programas separados, inclusive da comunidade; instale apenas os de fontes em que você confia."
        ],
        "note": "Todos os pontos vêm das fontes do projeto; o PromptQuorum não testou nenhum deles."
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o STranslate?",
        "content": [
          "**O STranslate é uma ferramenta de desktop para traduzir o texto que você vê na tela do Windows.** Lida com texto selecionado ou digitado, OCR de capturas e tradução sobre a imagem, lê em voz alta e salva palavras.",
          "Os serviços entram como plugins. O repositório inclui plugins de tradução, OCR, voz e vocabulário, e o site tem um [mercado de plugins](https://stranslate.zggsong.com/plugins/) oficiais e da comunidade."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**O STranslate é baixado gratuitamente nas versões do projeto, com link no site.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Instalador para Windows",
            "Detalhes": "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "Item": "Versão portátil",
            "Detalhes": "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "Item": "Scoop",
            "Detalhes": "`scoop install extras/stranslate`, conforme o [guia de instalação](https://stranslate.zggsong.com/docs/install/)"
          },
          {
            "Item": "Site",
            "Detalhes": "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        "note": "Versão analisada: 2.0.12. O guia de instalação diz que o .NET 10 Desktop Runtime pode ser pedido no primeiro uso. Não há versão para macOS ou Linux listada."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada recurso abaixo é descrito pelo projeto; nenhum foi testado.**"
        ],
        "items": [
          "**Tradução de seleção, inclusive incremental.** Resultados de vários serviços aparecem lado a lado.",
          "**OCR de capturas e tradução de imagens.** É preciso ativar um serviço de OCR e um de tradução de imagem.",
          "**Interface HTTP local.** Outras ferramentas podem chamar o STranslate na porta 50020; o código a deixa desligada por padrão.",
          "**Prompts de IA.** Plugins de modelos grandes também podem revisar, resumir ou explicar com seus prompts.",
          "**Idiomas da interface.** O repositório tem arquivos para inglês, chinês, japonês, coreano e alguns outros; português não está entre eles."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O destino do texto depende do plugin.** Um serviço online recebe o texto ou a imagem que você envia, nos termos dele.",
          "Para uso local, o plugin MTranServer aponta para `localhost:8989` e precisa desse servidor rodando. O [plugin do Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) aponta para `localhost:11434` e exige o Ollama com um modelo baixado. O plugin compatível com OpenAI aponta para a OpenAI até você mudar o endereço."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O código deixa a verificação automática de atualizações ligada por padrão. O PromptQuorum não inspecionou o tráfego de rede."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade.** Não houve teste de precisão de tradução ou OCR.",
          "**Funcionamento offline.** Que o WeChat OCR funciona offline é afirmação do projeto.",
          "**Hardware.** Não há requisito de memória ou GPU publicado; modelos locais têm os seus.",
          "**Estabilidade.** Há relatos abertos de travamentos e janela em branco em máquina virtual; veja as [issues](https://github.com/STranslate/STranslate/issues)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "Aplicativo",
          "Roda em",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Immersive Translate](/pt/power-local-llm/immersive-translate-review)",
            "Roda em": "Navegadores, iOS, Android",
            "Preço / licença": "Freemium / código fechado",
            "Principal diferença": "Traduz páginas, PDFs e legendas no navegador"
          },
          {
            "Aplicativo": "[Argos Translate](/pt/power-local-llm/argos-translate-review)",
            "Roda em": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Biblioteca de tradução offline com pacotes de idioma"
          },
          {
            "Aplicativo": "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Roda em": "Servidor próprio",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Página web e API sobre o Argos Translate"
          }
        ],
        "note": "Confira plataformas e preços em cada página; nenhuma foi testada contra o STranslate."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O STranslate é gratuito?",
            "a": "Sim. O código é MIT e não há plano pago listado; serviços online podem cobrar pelas próprias chaves de API."
          },
          {
            "q": "Funciona no Mac?",
            "a": "Não há versão para Mac listada. O site o descreve como ferramenta para Windows."
          },
          {
            "q": "Qual servidor local ele suporta de fábrica?",
            "a": "MTranServer. O plugin está no repositório principal; o servidor é um programa separado que você executa."
          },
          {
            "q": "Como relato um problema?",
            "a": "Pelas [issues do GitHub](https://github.com/STranslate/STranslate/issues); a documentação pede para esconder chaves de API em capturas e registros."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O STranslate serve a usuários de Windows que querem uma ferramenta por atalho para traduzir textos e capturas e topam configurar os serviços. Com MTranServer ou um modelo do Ollama que não seja de nuvem, ele pode ficar local, mas essa escolha é sua. Em macOS ou Linux é preciso outra ferramenta."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do STranslate](https://stranslate.zggsong.com) — recursos, documentação e mercado de plugins, consultado em 25 de dezembro de 2026.",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — licença, código e política de privacidade, consultado em 25 de dezembro de 2026.",
          "[Versão 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — arquivos e mudanças, publicada em 21 de novembro de 2026.",
          "[Plugin do Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — configuração e padrões, consultado em 25 de dezembro de 2026.",
          "[Documentação do Ollama Cloud](https://docs.ollama.com/cloud) — onde rodam os modelos em nuvem, consultada em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Apps de tradução local comparados](/pt/power-local-llm/local-ai-translation-apps-compared) — ferramentas lado a lado.",
          "[Análise do Immersive Translate](/pt/power-local-llm/immersive-translate-review) — tradução bilíngue no navegador.",
          "[Análise do Argos Translate](/pt/power-local-llm/argos-translate-review) — biblioteca de tradução offline.",
          "[Análise do LibreTranslate](/pt/power-local-llm/libretranslate-review) — seu próprio servidor de tradução.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "STranslate：Ollamaプラグインにクラウドモデルも",
    "seoTitle": "STranslate：Ollamaプラグインにクラウドモデルも",
    "intro": "STranslateは、独自の[公式サイト](https://stranslate.zggsong.com)を持つMITライセンスの無料Windows向け翻訳・OCRツールです。文字を選択するか画面の一部を取り込むと、複数サービスの結果を並べて読めます。この記事は2026年12月25日に読んだ公式サイト、ドキュメント、ソースコード、プラグインのリポジトリに基づきます。PromptQuorumはSTranslateをインストールもテストもしていません。",
    "metaDescription": "STranslateレビュー：Windows向けの無料翻訳・OCRツール。何がローカルで動き、何がオンラインに送られるか、Ollamaの初期モデルにあるクラウドモデルを解説します。",
    "twitterDescription": "STranslateはプラグイン式のWindows翻訳・OCRツール。ローカルの選択肢はありますが、どのサービスに文字が届くか確認してください。",
    "audience": "選択した文字やスクリーンショットを翻訳したく、どの部分が自分のPCで動くか知りたいWindowsユーザー。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "STranslate レビュー",
    "targetKeywords": [
      "STranslate レビュー",
      "stranslate ollama",
      "stranslate ダウンロード",
      "stranslate オフライン ocr",
      "stranslate windows 翻訳",
      "stranslate ローカル翻訳",
      "zggsong stranslate"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**STranslateはWindowsで選択文字やスクリーンショットを翻訳し、ローカルの翻訳サーバーやOllamaのモデルも使えます。** **オンラインサービスも同梱されているため、個人的な文章を選ぶ前に有効なサービスを確認してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "STranslateは文章をクラウドに送らずに翻訳できますか？",
        "answer": "はい、そのように設定すれば可能です。リポジトリにはローカルのMTranServer用プラグインがあり、別配布のOllamaプラグインは初期状態で自分のPCを指します。",
        "bullets": [
          "Windows専用。インストーラーとポータブルZIP。",
          "無料、MITライセンス。",
          "バージョン2.0.12、リポジトリの最終変更は2026年12月9日。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "STranslateを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "STranslateとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できる機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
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
        "label": "情報源",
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
            "text": "STranslateは、プラグインで追加したサービスを使って選択文字やスクリーンショットを翻訳する無料のWindowsツールです。"
          },
          {
            "type": "plain-terms",
            "text": "文字の上でショートカットを押すと翻訳が表示されます。文字がPCの外に出るかは選んだサービスで決まります。"
          }
        ],
        "items": [
          "更新状況：バージョン2.0.12は2026年11月21日公開、メインブランチの最新変更は2026年12月9日なので、放置の警告は不要です。",
          "ローカルの選択肢：MTranServer（同梱）またはOllamaプラグイン（別途ダウンロード）。",
          "OCR：内蔵のWeChat OCRエンジン。プロジェクトによればオフラインで動きます。",
          "Google、Microsoft、DeepL、Baiduなどのオンラインサービス用プラグインも含まれます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、ドキュメント、ソースコードを2026年12月25日に確認した内容です。翻訳やOCRの精度は試していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "STranslateを入れる前に",
        "content": "**最初にショートカットを使う前に、どのサービスが文章を受け取るか決めてください。**",
        "items": [
          "最初は目立たない点：Ollamaプラグインは別途ダウンロードが必要で、[初期モデル一覧](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs)には`qwen3.5`と、末尾が`:cloud`の項目が2つあります。Ollamaによれば[クラウドモデル](https://docs.ollama.com/cloud)はOllama側のサーバーで動くため、この接尾辞のないモデルを選んでください。",
          "修正済みの問題：[2.0.12のリリースノート](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)によると、HTTPログにAPIキーやアクセストークンが平文で残る可能性がありました。古い版は更新し、古いログに残ったキーは交換を検討してください。",
          "[プライバシーポリシー](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)（中国語、2025年9月22日付）に注意：アプリは個人情報を収集せず解析も含まないとしていますが、使ったオンライン翻訳サービスには文章が届きます。",
          "代替：オフラインライブラリなら[Argos Translate](/ja/power-local-llm/argos-translate-review)、自前サーバーなら[LibreTranslate](/ja/power-local-llm/libretranslate-review)。",
          "プラグインはコミュニティ製を含む別プログラムです。信頼できる配布元のものだけを入れてください。"
        ],
        "note": "いずれもプロジェクトの情報に基づくもので、PromptQuorumは試していません。"
      },
      "overview": {
        "id": "what-is",
        "title": "STranslateとは",
        "content": [
          "**STranslateはWindowsの画面に表示された文章を調べて翻訳するデスクトップツールです。** 選択文字や入力文字、スクリーンショットのOCR、画像上への翻訳表示に対応し、読み上げや単語保存もできます。",
          "サービスはプラグインで追加します。リポジトリには翻訳、OCR、音声、単語帳のプラグインがあり、サイトには公式とコミュニティ製の[プラグイン市場](https://stranslate.zggsong.com/plugins/)があります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**STranslateは、公式サイトからリンクされたプロジェクトのリリースで無料配布されています。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Windowsインストーラー",
            "内容": "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "項目": "ポータブル版",
            "内容": "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "項目": "Scoop",
            "内容": "`scoop install extras/stranslate`（[インストール手順](https://stranslate.zggsong.com/docs/install/)による）"
          },
          {
            "項目": "公式サイト",
            "内容": "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            "項目": "プライバシー",
            "内容": "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            "項目": "ソースコード",
            "内容": "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        "note": "確認した版は2.0.12です。インストール手順によると、初回起動時に.NET 10 Desktop Runtimeを求められる場合があります。macOS版やLinux版は掲載されていません。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "content": [
          "**以下はプロジェクトが説明している機能で、いずれも試していません。**"
        ],
        "items": [
          "**選択翻訳と追加翻訳。** 複数サービスの結果が並んで表示されます。",
          "**スクリーンショットOCRと画像翻訳。** OCRサービスと画像翻訳サービスを有効にする必要があります。",
          "**ローカルHTTPインターフェース。** 他のツールがポート50020で呼び出せます。ソース上、初期状態はオフです。",
          "**AIプロンプト。** 大規模モデル用プラグインでは、独自のプロンプトで推敲、要約、解説もできます。",
          "**画面の言語。** リポジトリには日本語、韓国語、英語、中国語などの言語ファイルがあり、日本語のメニューで使えます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**文章の行き先はプラグインで決まります。** オンラインサービスには、送った文章や画像がそのサービスの規約に基づいて届きます。",
          "ローカル利用では、MTranServerプラグインは`localhost:8989`を指し、サーバーを別に起動する必要があります。[Ollamaプラグイン](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama)は`localhost:11434`を指し、モデルを取得したOllamaが必要です。同梱のOpenAI互換プラグインは、アドレスを変えるまでOpenAIを指します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "ソースコードでは自動更新確認が初期状態で有効です。PromptQuorumは通信内容を調べていません。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**品質。** 翻訳やOCRの精度は測っていません。",
          "**オフライン動作。** WeChat OCRがオフラインで動くという点はプロジェクトの説明です。",
          "**ハードウェア。** 必要なメモリやGPUは公表されていません。ローカルモデルには別途要件があります。",
          "**安定性。** フリーズや仮想マシンでの白い画面などの報告が未解決です。[Issue一覧](https://github.com/STranslate/STranslate/issues)を参照してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Immersive Translate](/ja/power-local-llm/immersive-translate-review)",
            "対応環境": "ブラウザー、iOS、Android",
            "価格・ライセンス": "フリーミアム / 非公開ソース",
            "主な違い": "ブラウザー内でウェブページ、PDF、字幕を翻訳"
          },
          {
            "アプリ": "[Argos Translate](/ja/power-local-llm/argos-translate-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料 / MIT",
            "主な違い": "言語パッケージを取得して使うオフライン翻訳ライブラリ"
          },
          {
            "アプリ": "[LibreTranslate](/ja/power-local-llm/libretranslate-review)",
            "対応環境": "自前サーバー",
            "価格・ライセンス": "無料 / AGPL-3.0",
            "主な違い": "Argos Translateを土台にしたウェブ画面とAPI"
          }
        ],
        "note": "対応環境と価格は各ページで確認してください。STranslateと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "STranslateは無料ですか？",
            "a": "はい。コードはMITライセンスで有料プランの記載はありません。オンラインサービスはAPIキーに課金する場合があります。"
          },
          {
            "q": "Macで使えますか？",
            "a": "Mac版の掲載はありません。サイトはWindows向けのツールとして説明しています。"
          },
          {
            "q": "標準で対応するローカルサーバーは？",
            "a": "MTranServerです。プラグインは本体のリポジトリにあり、サーバーは自分で動かす別プログラムです。"
          },
          {
            "q": "不具合はどう報告しますか？",
            "a": "[GitHubのIssue](https://github.com/STranslate/STranslate/issues)で受け付けています。ドキュメントは画像やログのAPIキーを隠すよう求めています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "STranslateは、ショートカットで文章やスクリーンショットを翻訳したく、サービスの設定も自分で行えるWindowsユーザーに向きます。MTranServerやクラウドでないOllamaモデルを使えばローカルで完結できますが、それは利用者の選択です。macOSやLinuxでは別のツールが必要です。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[STranslate公式サイト](https://stranslate.zggsong.com) — 機能、ドキュメント、プラグイン市場。2026年12月25日確認。",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — ライセンス、ソース、プライバシーポリシー。2026年12月25日確認。",
          "[リリース2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — 配布ファイルと変更点。2026年11月21日公開。",
          "[Ollamaプラグイン](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — 設定と初期値。2026年12月25日確認。",
          "[Ollama Cloudのドキュメント](https://docs.ollama.com/cloud) — クラウドモデルの実行場所。2026年12月25日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカル翻訳アプリの比較](/ja/power-local-llm/local-ai-translation-apps-compared) — 翻訳ツールを並べて比較。",
          "[Immersive Translateレビュー](/ja/power-local-llm/immersive-translate-review) — ブラウザーでの対訳翻訳。",
          "[Argos Translateレビュー](/ja/power-local-llm/argos-translate-review) — オフライン翻訳ライブラリ。",
          "[LibreTranslateレビュー](/ja/power-local-llm/libretranslate-review) — 自分で立てる翻訳サーバー。",
          "[ローカルLLMソフト一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "STranslate评测：Ollama插件预设含云端模型",
    "seoTitle": "STranslate评测：Ollama插件预设含云端模型",
    "intro": "STranslate是一款采用MIT许可证的免费Windows翻译与OCR工具，拥有自己的[官方网站](https://stranslate.zggsong.com)。选中文字或截取屏幕区域，即可并排查看多个服务的结果。本文依据2026年12月25日阅读的官网、文档、源代码和插件仓库撰写；PromptQuorum未安装也未测试STranslate。",
    "metaDescription": "STranslate评测：免费的Windows翻译与OCR工具。哪些功能在本地运行、哪些会联网发送文本，以及Ollama插件预设列表中的云端模型。",
    "twitterDescription": "STranslate是插件式的Windows翻译与OCR工具。有本地方案，但请确认哪个服务接收您的文本。",
    "audience": "需要翻译选中文字或截图、并想了解哪些部分在自己电脑上运行的Windows用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "STranslate评测",
    "targetKeywords": [
      "STranslate评测",
      "stranslate ollama",
      "stranslate下载",
      "stranslate离线ocr",
      "stranslate windows翻译",
      "stranslate本地翻译",
      "zggsong stranslate"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**STranslate可在Windows上翻译选中文字和截图，并可使用本地翻译服务器或Ollama模型。** **它也自带联网服务，选中私密文字前请确认启用的是哪个服务。**",
    "quickAnswerTop": {
      "zh": {
        "question": "STranslate能否不把文本发到云端就完成翻译？",
        "answer": "可以，但需要这样配置。仓库内附带用于本地MTranServer的插件，另行下载的Ollama插件默认指向您自己的电脑。",
        "bullets": [
          "仅支持Windows；安装版和便携版ZIP。",
          "免费，MIT许可证。",
          "版本2.0.12，仓库最近一次改动为2026年12月9日。"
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
        "label": "安装 STranslate 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "STranslate 是什么？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源可证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "我们未能核实的内容",
        "anchor": "who-should-not-use"
      },
      {
        "label": "同类工具与替代方案",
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
        "label": "延伸阅读",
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
            "text": "STranslate是一款免费的Windows工具，通过插件形式的服务翻译选中文字和截图。"
          },
          {
            "type": "plain-terms",
            "text": "在文字上按下快捷键即可看到译文。文字是否离开电脑，取决于您选择的服务。"
          }
        ],
        "items": [
          "维护情况：2.0.12版于2026年11月21日发布，主分支最新改动为2026年12月9日，因此无需停更警告。",
          "本地方案：MTranServer（自带）或Ollama插件（另行下载）。",
          "OCR：内置微信OCR引擎，项目称可离线使用。",
          "同时自带联网服务插件，包括Google、Microsoft、DeepL和百度。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官网、文档和源代码，阅读日期2026年12月25日。翻译与OCR质量未经测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 STranslate 之前",
        "content": "**在第一次按快捷键前，先决定哪个服务接收您的文本。**",
        "items": [
          "容易忽略：Ollama插件需另行下载，其[预设模型列表](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs)包含`qwen3.5`以及两个以`:cloud`结尾的条目。Ollama说明[云端模型](https://docs.ollama.com/cloud)在其服务器上运行，请选择不带该后缀的模型。",
          "已修复问题：据[2.0.12发布说明](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)，HTTP日志曾可能以明文记录API密钥和访问令牌。请更新旧版本，并考虑更换旧日志中出现过的密钥。",
          "请留意[隐私政策](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)（中文，2025年9月22日）：其称软件不收集个人信息、不含分析功能，但您使用的任何联网翻译服务仍会收到文本。",
          "替代方案：需要离线库可用[Argos Translate](/zh/power-local-llm/argos-translate-review)，需要自建服务器可用[LibreTranslate](/zh/power-local-llm/libretranslate-review)。",
          "插件是独立程序，含社区作品；只安装来源可信的插件。"
        ],
        "note": "以上均来自项目资料，PromptQuorum未逐项测试。"
      },
      "overview": {
        "id": "what-is",
        "title": "STranslate 是什么？",
        "content": [
          "**STranslate是用于查阅和翻译Windows屏幕文字的桌面工具。** 支持划词、输入、截图OCR和图上翻译，还能朗读并收藏生词。",
          "服务以插件方式添加。仓库内含翻译、OCR、语音和生词本插件，官网还有包含官方与社区插件的[插件市场](https://stranslate.zggsong.com/plugins/)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**STranslate可从项目发布页免费下载，官网提供链接。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Windows安装版",
            "说明": "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "项目": "Windows便携版",
            "说明": "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "项目": "Scoop",
            "说明": "`scoop install extras/stranslate`（见[安装说明](https://stranslate.zggsong.com/docs/install/)）"
          },
          {
            "项目": "官网",
            "说明": "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            "项目": "隐私政策",
            "说明": "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            "项目": "源代码",
            "说明": "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        "note": "本文对应版本2.0.12。安装说明称首次启动时可能要求安装.NET 10 Desktop Runtime。未列出macOS或Linux版本。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可证实的功能",
        "content": [
          "**以下功能均为项目方描述，未经测试。**"
        ],
        "items": [
          "**划词与增量翻译。** 多个服务的结果并排显示。",
          "**截图OCR与图片翻译。** 需启用一个OCR服务和一个图片翻译服务。",
          "**本地HTTP接口。** 其他工具可通过50020端口调用；源代码中默认关闭。",
          "**AI提示词。** 大模型插件可按自定义提示词润色、总结或解释文本。",
          "**界面语言。** 仓库含简体中文、繁体中文、英文、日文、韩文等语言文件。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**文本去向取决于插件。** 联网服务会按其自身条款接收您发送的文字或图片。",
          "本地使用时，MTranServer插件指向`localhost:8989`，需另行运行该服务器。[Ollama插件](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama)指向`localhost:11434`，需要已拉取模型的Ollama。自带的OpenAI兼容插件在您修改地址前指向OpenAI。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "源代码默认开启自动检查更新。PromptQuorum未检查网络流量。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们未能核实的内容",
        "items": [
          "**质量。** 未做翻译或OCR准确度测试。",
          "**离线表现。** 微信OCR可离线使用是项目方的说法。",
          "**硬件。** 未公布内存或GPU要求；本地模型另有自身要求。",
          "**稳定性。** 有未关闭的反馈提到卡死和虚拟机中白屏，见[问题列表](https://github.com/STranslate/STranslate/issues)。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类工具与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "运行平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Immersive Translate](/zh/power-local-llm/immersive-translate-review)",
            "运行平台": "浏览器、iOS、Android",
            "价格 / 许可证": "免费增值 / 闭源",
            "主要区别": "在浏览器内翻译网页、PDF和字幕"
          },
          {
            "应用": "[Argos Translate](/zh/power-local-llm/argos-translate-review)",
            "运行平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "下载语言包后离线使用的翻译库"
          },
          {
            "应用": "[LibreTranslate](/zh/power-local-llm/libretranslate-review)",
            "运行平台": "自建服务器",
            "价格 / 许可证": "免费 / AGPL-3.0",
            "主要区别": "基于Argos Translate的网页与API"
          }
        ],
        "note": "请在各页面核对当前平台与价格；未与STranslate做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "STranslate免费吗？",
            "a": "免费。代码采用MIT许可证，未列出付费方案；联网服务可能对其API密钥收费。"
          },
          {
            "q": "能在Mac上运行吗？",
            "a": "未列出Mac版本。官网将其描述为Windows工具。"
          },
          {
            "q": "默认支持哪种本地服务器？",
            "a": "MTranServer。插件在主仓库中，服务器是需要您自行运行的独立程序。"
          },
          {
            "q": "如何反馈问题？",
            "a": "通过[GitHub Issues](https://github.com/STranslate/STranslate/issues)；文档提醒在截图和日志中隐藏API密钥。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "STranslate适合想用快捷键翻译文字和截图、并愿意自行配置服务的Windows用户。使用MTranServer或非云端的Ollama模型即可保持本地，但这需要您主动选择。macOS或Linux用户需要其他工具。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[STranslate官网](https://stranslate.zggsong.com) — 功能、文档与插件市场，2026年12月25日查阅。",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — 许可证、源代码与隐私政策，2026年12月25日查阅。",
          "[2.0.12版发布页](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — 文件与更新说明，2026年11月21日发布。",
          "[Ollama插件](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — 设置与默认值，2026年12月25日查阅。",
          "[Ollama Cloud文档](https://docs.ollama.com/cloud) — 云端模型在何处运行，2026年12月25日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[本地翻译应用对比](/zh/power-local-llm/local-ai-translation-apps-compared) — 并排比较翻译工具。",
          "[Immersive Translate评测](/zh/power-local-llm/immersive-translate-review) — 浏览器内双语翻译。",
          "[Argos Translate评测](/zh/power-local-llm/argos-translate-review) — 离线翻译库。",
          "[LibreTranslate评测](/zh/power-local-llm/libretranslate-review) — 自建翻译服务器。",
          "[本地LLM软件目录](/zh/directory) — 完整的本地AI工具目录。"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "مراجعة STranslate: إضافة Ollama تدرج نماذج سحابية",
    "seoTitle": "مراجعة STranslate: إضافة Ollama تدرج نماذج سحابية",
    "intro": "STranslate أداة مجانية للترجمة والتعرف الضوئي على الحروف لنظام Windows برخصة MIT ولها [موقع رسمي](https://stranslate.zggsong.com) خاص. تحدد نصًا أو تلتقط جزءًا من الشاشة فتظهر نتائج عدة خدمات جنبًا إلى جنب. تستند هذه المراجعة إلى الموقع والتوثيق والشيفرة المصدرية ومستودعات الإضافات، وقُرئت في 25 ديسمبر 2026؛ ولم يقم PromptQuorum بتثبيت STranslate أو اختباره.",
    "metaDescription": "مراجعة STranslate: ترجمة وOCR مجانًا على Windows. ما يعمل محليًا وما يُرسل عبر الإنترنت، وأي نماذج Ollama المضبوطة مسبقًا تعمل في السحابة.",
    "twitterDescription": "STranslate أداة ترجمة وOCR بإضافات على Windows. توجد خيارات محلية، لكن تحقق من الخدمة التي تستلم نصك.",
    "audience": "مستخدمو Windows الذين يترجمون نصوصًا أو لقطات شاشة ويريدون معرفة ما يعمل على أجهزتهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة STranslate",
    "targetKeywords": [
      "مراجعة STranslate",
      "stranslate ollama",
      "تحميل stranslate",
      "stranslate ocr بدون إنترنت",
      "مترجم ويندوز stranslate",
      "ترجمة محلية stranslate",
      "zggsong stranslate"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**يترجم STranslate على Windows النص المحدد ولقطات الشاشة، ويمكنه استخدام خادم ترجمة محلي أو نموذج Ollama.** **وهو يأتي أيضًا بخدمات عبر الإنترنت، فتحقق من الخدمة المفعّلة قبل تحديد نص خاص.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع STranslate الترجمة دون إرسال النص إلى السحابة؟",
        "answer": "نعم، إذا ضبطته على ذلك. يضم المستودع إضافة لخادم MTranServer محلي، وتشير إضافة Ollama المنفصلة إلى جهازك افتراضيًا.",
        "bullets": [
          "Windows فقط؛ مثبّت وملف ZIP محمول.",
          "مجاني برخصة MIT.",
          "الإصدار 2.0.12، وآخر تغيير في المستودع في 9 ديسمبر 2026."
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
        "label": "قبل تثبيت STranslate",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو STranslate؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
      },
      {
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "أسئلة شائعة",
        "anchor": "faq"
      },
      {
        "label": "الحكم",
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
            "text": "STranslate أداة مجانية لنظام Windows تترجم النص المحدد ولقطات الشاشة عبر خدمات تضاف كإضافات."
          },
          {
            "type": "plain-terms",
            "text": "تضغط اختصارًا على نص فتظهر الترجمة. ومغادرة النص جهازك من عدمها تتوقف على الخدمة المختارة."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 2.0.12 في 21 نوفمبر 2026 وأحدث تغيير في الفرع الرئيسي في 9 ديسمبر 2026، فلا حاجة إلى تحذير من توقف المشروع.",
          "خيارات محلية: MTranServer (مرفق) أو إضافة Ollama (تنزيل منفصل).",
          "التعرف الضوئي: محرك WeChat OCR مدمج يعمل دون اتصال بحسب المشروع.",
          "وتُرفق خدمات عبر الإنترنت أيضًا، منها إضافات Google وMicrosoft وDeepL وBaidu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند هذا إلى الموقع والتوثيق والشيفرة، وقُرئت في 25 ديسمبر 2026. لم تُختبر جودة الترجمة أو التعرف الضوئي."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت STranslate",
        "content": "**حدد قبل أول اختصار أي خدمة ستستلم نصك.**",
        "items": [
          "ما لا يظهر أولًا: إضافة Ollama تنزيل منفصل، و[قائمة نماذجها المضبوطة مسبقًا](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs) تضم `qwen3.5` ومدخلين ينتهيان بـ `:cloud`. ويوضح Ollama أن [النماذج السحابية](https://docs.ollama.com/cloud) تعمل على خوادمه، فاختر نموذجًا بلا هذه اللاحقة.",
          "مشكلة أُصلحت: بحسب [ملاحظات الإصدار 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) كان بإمكان سجلات HTTP تخزين مفاتيح API ورموز الوصول نصًا صريحًا. حدّث النسخ القديمة وفكّر في استبدال المفاتيح الواردة في السجلات القديمة.",
          "انتبه إلى [سياسة الخصوصية](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md) (بالصينية، بتاريخ 22 سبتمبر 2025): تقول إن التطبيق لا يجمع بيانات شخصية ولا يتضمن تحليلات، لكن أي خدمة ترجمة عبر الإنترنت تستخدمها تستلم نصك.",
          "البدائل: [Argos Translate](/ar/power-local-llm/argos-translate-review) كمكتبة دون اتصال، أو [LibreTranslate](/ar/power-local-llm/libretranslate-review) كخادم تستضيفه بنفسك.",
          "الإضافات برامج منفصلة وبعضها من المجتمع؛ ثبّت ما تثق بمصدره فقط."
        ],
        "note": "كل النقاط مأخوذة من مصادر المشروع، ولم يختبرها PromptQuorum."
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو STranslate؟",
        "content": [
          "**STranslate أداة سطح مكتب للبحث في النص الظاهر على شاشة Windows وترجمته.** تتعامل مع النص المحدد أو المكتوب، والتعرف الضوئي على اللقطات، والترجمة فوق الصورة، وتقرأ بصوت عالٍ وتحفظ الكلمات.",
          "تضاف الخدمات كإضافات. يضم المستودع إضافات للترجمة والتعرف الضوئي والصوت والمفردات، وفي الموقع [متجر إضافات](https://stranslate.zggsong.com/plugins/) رسمية ومجتمعية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يمكن تنزيل STranslate مجانًا من إصدارات المشروع التي يرتبط بها موقعه.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "مثبّت Windows",
            "التفاصيل": "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "البند": "النسخة المحمولة",
            "التفاصيل": "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "البند": "Scoop",
            "التفاصيل": "`scoop install extras/stranslate` بحسب [دليل التثبيت](https://stranslate.zggsong.com/docs/install/)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            "البند": "الخصوصية",
            "التفاصيل": "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        "note": "الإصدار المراجَع 2.0.12. يذكر دليل التثبيت أنه قد يُطلب .NET 10 Desktop Runtime عند أول تشغيل. لا تظهر نسخة لنظام macOS أو Linux."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**كل ميزة أدناه من وصف المشروع؛ ولم تُختبر أي منها.**"
        ],
        "items": [
          "**ترجمة التحديد والترجمة التراكمية.** تظهر نتائج عدة خدمات جنبًا إلى جنب.",
          "**التعرف الضوئي على اللقطات وترجمة الصور.** يلزم تفعيل خدمة OCR وخدمة ترجمة صور.",
          "**واجهة HTTP محلية.** يمكن لأدوات أخرى استدعاء STranslate على المنفذ 50020، وهي متوقفة افتراضيًا في الشيفرة.",
          "**أوامر الذكاء الاصطناعي.** يمكن لإضافات النماذج الكبيرة التنقيح أو التلخيص أو الشرح بأوامرك.",
          "**لغات الواجهة.** يضم المستودع ملفات للإنجليزية والصينية واليابانية والكورية وغيرها، ولا توجد العربية بينها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**وجهة النص تتوقف على الإضافة.** تستلم الخدمة عبر الإنترنت النص أو الصورة التي ترسلها وفق شروطها.",
          "للاستخدام المحلي تشير إضافة MTranServer إلى `localhost:8989` وتحتاج إلى تشغيل الخادم بشكل منفصل. وتشير [إضافة Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) إلى `localhost:11434` وتتطلب Ollama مع نموذج مُنزّل. أما الإضافة المتوافقة مع OpenAI فتشير إلى OpenAI حتى تغيّر العنوان."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "الشيفرة تفعّل التحقق التلقائي من التحديثات افتراضيًا. لم يفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الجودة.** لم تُقَس دقة الترجمة أو التعرف الضوئي.",
          "**العمل دون اتصال.** عمل WeChat OCR دون اتصال هو قول المشروع.",
          "**العتاد.** لا توجد متطلبات ذاكرة أو GPU منشورة، وللنماذج المحلية متطلباتها.",
          "**الاستقرار.** توجد بلاغات مفتوحة عن تجمّد ونافذة بيضاء في آلة افتراضية؛ انظر [قائمة المشكلات](https://github.com/STranslate/STranslate/issues)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "يعمل على",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Immersive Translate](/ar/power-local-llm/immersive-translate-review)",
            "يعمل على": "المتصفحات، iOS، Android",
            "السعر / الترخيص": "مجاني مع مدفوع / مغلق المصدر",
            "الفرق الرئيسي": "يترجم صفحات الويب وPDF والترجمات داخل المتصفح"
          },
          {
            "التطبيق": "[Argos Translate](/ar/power-local-llm/argos-translate-review)",
            "يعمل على": "Mac، Windows، Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "مكتبة ترجمة دون اتصال بحزم لغات قابلة للتنزيل"
          },
          {
            "التطبيق": "[LibreTranslate](/ar/power-local-llm/libretranslate-review)",
            "يعمل على": "خادم ذاتي الاستضافة",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "صفحة ويب وAPI مبنية على Argos Translate"
          }
        ],
        "note": "تحقق من المنصات والأسعار في كل صفحة؛ لم تُختبر أي منها مقابل STranslate."
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "هل STranslate مجاني؟",
            "a": "نعم. الشيفرة برخصة MIT ولا توجد خطة مدفوعة مذكورة؛ وقد تتقاضى الخدمات عبر الإنترنت رسوم مفاتيح API."
          },
          {
            "q": "هل يعمل على Mac؟",
            "a": "لا توجد نسخة لنظام Mac. ويصفه الموقع بأنه أداة لنظام Windows."
          },
          {
            "q": "ما الخادم المحلي المدعوم افتراضيًا؟",
            "a": "MTranServer. الإضافة في المستودع الرئيسي، أما الخادم فبرنامج منفصل تشغّله بنفسك."
          },
          {
            "q": "كيف أبلغ عن مشكلة؟",
            "a": "عبر [مشكلات GitHub](https://github.com/STranslate/STranslate/issues)؛ ويطلب التوثيق إخفاء مفاتيح API في اللقطات والسجلات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "يناسب STranslate مستخدمي Windows الذين يريدون أداة باختصارات لترجمة النصوص واللقطات ويقبلون إعداد الخدمات بأنفسهم. ومع MTranServer أو نموذج Ollama غير سحابي يمكن أن يبقى محليًا، لكن هذا اختيارك. أما على macOS أو Linux فتحتاج إلى أداة أخرى."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع STranslate](https://stranslate.zggsong.com) — الميزات والتوثيق ومتجر الإضافات، روجع في 25 ديسمبر 2026.",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — الرخصة والشيفرة وسياسة الخصوصية، روجع في 25 ديسمبر 2026.",
          "[الإصدار 2.0.12](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — الملفات وملاحظات التغيير، نُشر في 21 نوفمبر 2026.",
          "[إضافة Ollama](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — الإعداد والقيم الافتراضية، روجعت في 25 ديسمبر 2026.",
          "[توثيق Ollama Cloud](https://docs.ollama.com/cloud) — مكان تشغيل النماذج السحابية، روجع في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة تطبيقات الترجمة المحلية](/ar/power-local-llm/local-ai-translation-apps-compared) — الأدوات جنبًا إلى جنب.",
          "[مراجعة Immersive Translate](/ar/power-local-llm/immersive-translate-review) — ترجمة ثنائية اللغة في المتصفح.",
          "[مراجعة Argos Translate](/ar/power-local-llm/argos-translate-review) — مكتبة ترجمة دون اتصال.",
          "[مراجعة LibreTranslate](/ar/power-local-llm/libretranslate-review) — خادم ترجمة تستضيفه.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Productivity & Knowledge Tools",
    "title": "STranslate 리뷰: Ollama 플러그인에 클라우드 모델",
    "seoTitle": "STranslate 리뷰: Ollama 플러그인에 클라우드 모델",
    "intro": "STranslate는 자체 [공식 웹사이트](https://stranslate.zggsong.com)가 있는 MIT 라이선스의 무료 Windows 번역·OCR 도구입니다. 글자를 선택하거나 화면 일부를 캡처하면 여러 서비스의 결과를 나란히 볼 수 있습니다. 이 글은 2026년 12월 25일에 읽은 웹사이트, 문서, 소스 코드, 플러그인 저장소를 바탕으로 합니다. PromptQuorum은 STranslate를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "STranslate 리뷰: 무료 Windows 번역·OCR 도구입니다. 로컬에서 되는 기능과 온라인으로 전송되는 기능, Ollama 기본 목록의 클라우드 모델을 정리했습니다.",
    "twitterDescription": "STranslate는 플러그인 방식의 Windows 번역·OCR 도구입니다. 로컬 선택지가 있지만 어떤 서비스가 글을 받는지 확인하십시오.",
    "audience": "선택한 글이나 스크린샷을 번역하면서 어떤 부분이 자신의 PC에서 실행되는지 알고 싶은 Windows 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "STranslate 리뷰",
    "targetKeywords": [
      "STranslate 리뷰",
      "stranslate ollama",
      "stranslate 다운로드",
      "stranslate 오프라인 ocr",
      "stranslate 윈도우 번역",
      "stranslate 로컬 번역",
      "zggsong stranslate"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC"
    ],
    "leadAnswerBlock": "**STranslate는 Windows에서 선택한 글과 스크린샷을 번역하며 로컬 번역 서버나 Ollama 모델을 사용할 수 있습니다.** **온라인 서비스도 함께 제공되므로 사적인 글을 선택하기 전에 켜져 있는 서비스를 확인하십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "STranslate는 글을 클라우드로 보내지 않고 번역할 수 있습니까?",
        "answer": "그렇게 설정하면 가능합니다. 저장소에 로컬 MTranServer용 플러그인이 있고, 별도의 Ollama 플러그인은 기본값이 사용자의 컴퓨터입니다.",
        "bullets": [
          "Windows 전용이며 설치 파일과 포터블 ZIP이 있습니다.",
          "무료, MIT 라이선스입니다.",
          "버전 2.0.12, 저장소의 마지막 변경은 2026년 12월 9일입니다."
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
        "label": "STranslate 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "STranslate란?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처에서 확인되는 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "확인하지 못한 것",
        "anchor": "who-should-not-use"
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
            "text": "STranslate는 플러그인으로 추가한 서비스를 통해 선택한 글과 스크린샷을 번역하는 무료 Windows 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "글에서 단축키를 누르면 번역이 나타납니다. 글이 PC를 벗어나는지는 선택한 서비스에 달려 있습니다."
          }
        ],
        "items": [
          "유지 관리: 2.0.12 버전은 2026년 11월 21일에 공개되었고 기본 브랜치의 최신 변경은 2026년 12월 9일이므로 방치 경고는 필요 없습니다.",
          "로컬 선택지: MTranServer(포함) 또는 Ollama 플러그인(별도 다운로드).",
          "OCR: 내장 WeChat OCR 엔진이며 프로젝트에 따르면 오프라인에서 동작합니다.",
          "Google, Microsoft, DeepL, Baidu 등 온라인 서비스 플러그인도 포함되어 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "웹사이트, 문서, 소스 코드를 2026년 12월 25일에 확인했습니다. 번역과 OCR 품질은 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "STranslate 설치 전에",
        "content": "**첫 단축키를 누르기 전에 어떤 서비스가 글을 받을지 정하십시오.**",
        "items": [
          "처음에는 드러나지 않는 점: Ollama 플러그인은 별도 다운로드이며 [기본 모델 목록](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama/blob/main/STranslate.Plugin.Translate.Ollama/Settings.cs)에 `qwen3.5`와 `:cloud`로 끝나는 항목 두 개가 있습니다. Ollama에 따르면 [클라우드 모델](https://docs.ollama.com/cloud)은 Ollama 서버에서 실행되므로 이 접미사가 없는 모델을 선택하십시오.",
          "수정된 문제: [2.0.12 릴리스 노트](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)에 따르면 HTTP 로그에 API 키와 액세스 토큰이 평문으로 남을 수 있었습니다. 이전 버전은 업데이트하고 오래된 로그에 있는 키는 교체를 검토하십시오.",
          "[개인정보 처리방침](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)(중국어, 2025년 9월 22일자)에 주의하십시오. 앱은 개인정보를 수집하지 않고 분석 도구도 없다고 하지만, 사용하는 온라인 번역 서비스는 글을 받게 됩니다.",
          "대안: 오프라인 라이브러리는 [Argos Translate](/ko/power-local-llm/argos-translate-review), 직접 운영하는 서버는 [LibreTranslate](/ko/power-local-llm/libretranslate-review)입니다.",
          "플러그인은 커뮤니티 제작을 포함한 별도 프로그램이므로 출처를 신뢰할 수 있는 것만 설치하십시오."
        ],
        "note": "모든 항목은 프로젝트 자료에서 가져왔으며 PromptQuorum은 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is",
        "title": "STranslate란?",
        "content": [
          "**STranslate는 Windows 화면의 글을 찾아보고 번역하는 데스크톱 도구입니다.** 선택한 글과 입력한 글, 스크린샷 OCR, 이미지 위 번역을 지원하며 읽어 주기와 단어 저장도 가능합니다.",
          "서비스는 플러그인으로 추가합니다. 저장소에는 번역, OCR, 음성, 단어장 플러그인이 있고 웹사이트에는 공식·커뮤니티 [플러그인 마켓](https://stranslate.zggsong.com/plugins/)이 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**STranslate는 웹사이트에 연결된 프로젝트 릴리스에서 무료로 받을 수 있습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Windows 설치 파일",
            "내용": "[STranslate-win-Setup.exe](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "항목": "포터블 버전",
            "내용": "[STranslate-win-Portable.zip](https://github.com/STranslate/STranslate/releases/tag/v2.0.12)"
          },
          {
            "항목": "Scoop",
            "내용": "`scoop install extras/stranslate` ([설치 안내](https://stranslate.zggsong.com/docs/install/) 참조)"
          },
          {
            "항목": "웹사이트",
            "내용": "[stranslate.zggsong.com](https://stranslate.zggsong.com)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[PRIVACY.md](https://github.com/STranslate/STranslate/blob/main/PRIVACY.md)"
          },
          {
            "항목": "소스 코드",
            "내용": "[STranslate/STranslate](https://github.com/STranslate/STranslate)"
          }
        ],
        "note": "확인한 버전은 2.0.12입니다. 설치 안내에 따르면 첫 실행 때 .NET 10 Desktop Runtime 설치를 요청할 수 있습니다. macOS나 Linux 빌드는 목록에 없습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처에서 확인되는 기능",
        "content": [
          "**아래 기능은 모두 프로젝트의 설명이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**선택 번역과 누적 번역.** 여러 서비스의 결과가 나란히 표시됩니다.",
          "**스크린샷 OCR과 이미지 번역.** OCR 서비스와 이미지 번역 서비스를 켜야 합니다.",
          "**로컬 HTTP 인터페이스.** 다른 도구가 50020 포트로 호출할 수 있으며 소스상 기본값은 꺼짐입니다.",
          "**AI 프롬프트.** 대형 모델 플러그인은 직접 만든 프롬프트로 다듬기, 요약, 설명도 합니다.",
          "**화면 언어.** 저장소에 한국어 언어 파일이 있어 한국어 메뉴로 사용할 수 있으며 영어, 중국어, 일본어 등도 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**글의 목적지는 플러그인에 달려 있습니다.** 온라인 서비스는 보낸 글이나 이미지를 해당 서비스 약관에 따라 받습니다.",
          "로컬로 쓰려면 MTranServer 플러그인은 `localhost:8989`를 가리키며 서버를 따로 실행해야 합니다. [Ollama 플러그인](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama)은 `localhost:11434`를 가리키며 모델을 받은 Ollama가 필요합니다. 포함된 OpenAI 호환 플러그인은 주소를 바꾸기 전까지 OpenAI를 가리킵니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "소스 코드에서 자동 업데이트 확인은 기본으로 켜져 있습니다. PromptQuorum은 네트워크 통신을 점검하지 않았습니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 것",
        "items": [
          "**품질.** 번역이나 OCR 정확도 테스트를 하지 않았습니다.",
          "**오프라인 동작.** WeChat OCR이 오프라인에서 된다는 것은 프로젝트의 설명입니다.",
          "**하드웨어.** 메모리나 GPU 요구 사항은 공개되어 있지 않으며 로컬 모델은 별도 요구 사항이 있습니다.",
          "**안정성.** 멈춤과 가상 머신의 흰 화면 같은 신고가 열려 있습니다. [이슈 목록](https://github.com/STranslate/STranslate/issues)을 참조하십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "실행 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Immersive Translate](/ko/power-local-llm/immersive-translate-review)",
            "실행 환경": "브라우저, iOS, Android",
            "가격 / 라이선스": "부분 유료 / 비공개 소스",
            "주요 차이": "브라우저에서 웹페이지, PDF, 자막 번역"
          },
          {
            "앱": "[Argos Translate](/ko/power-local-llm/argos-translate-review)",
            "실행 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "언어 패키지를 받아 쓰는 오프라인 번역 라이브러리"
          },
          {
            "앱": "[LibreTranslate](/ko/power-local-llm/libretranslate-review)",
            "실행 환경": "직접 운영 서버",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "Argos Translate 기반 웹 화면과 API"
          }
        ],
        "note": "지원 환경과 가격은 각 페이지에서 확인하십시오. STranslate와 비교 테스트한 것은 아닙니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "STranslate는 무료입니까?",
            "a": "네. 코드는 MIT 라이선스이며 유료 요금제는 안내되어 있지 않습니다. 온라인 서비스는 API 키에 요금을 받을 수 있습니다."
          },
          {
            "q": "Mac에서 실행됩니까?",
            "a": "Mac 빌드는 안내되어 있지 않습니다. 웹사이트는 Windows용 도구로 설명합니다."
          },
          {
            "q": "기본 지원하는 로컬 서버는 무엇입니까?",
            "a": "MTranServer입니다. 플러그인은 본체 저장소에 있고 서버는 직접 실행하는 별도 프로그램입니다."
          },
          {
            "q": "문제는 어떻게 신고합니까?",
            "a": "[GitHub 이슈](https://github.com/STranslate/STranslate/issues)로 접수합니다. 문서는 스크린샷과 로그의 API 키를 가려 달라고 요청합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "STranslate는 단축키로 글과 스크린샷을 번역하고 서비스를 직접 설정할 수 있는 Windows 사용자에게 적합합니다. MTranServer나 클라우드가 아닌 Ollama 모델을 쓰면 로컬로 유지할 수 있지만 이는 사용자가 선택해야 합니다. macOS나 Linux에서는 다른 도구가 필요합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[STranslate 웹사이트](https://stranslate.zggsong.com) — 기능, 문서, 플러그인 마켓. 2026년 12월 25일 확인.",
          "[STranslate/STranslate](https://github.com/STranslate/STranslate) — 라이선스, 소스, 개인정보 처리방침. 2026년 12월 25일 확인.",
          "[2.0.12 릴리스](https://github.com/STranslate/STranslate/releases/tag/v2.0.12) — 파일과 변경 내용. 2026년 11월 21일 공개.",
          "[Ollama 플러그인](https://github.com/STranslate/STranslate.Plugin.Translate.Ollama) — 설정과 기본값. 2026년 12월 25일 확인.",
          "[Ollama Cloud 문서](https://docs.ollama.com/cloud) — 클라우드 모델 실행 위치. 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 번역 앱 비교](/ko/power-local-llm/local-ai-translation-apps-compared) — 번역 도구를 나란히 비교합니다.",
          "[Immersive Translate 리뷰](/ko/power-local-llm/immersive-translate-review) — 브라우저 대역 번역.",
          "[Argos Translate 리뷰](/ko/power-local-llm/argos-translate-review) — 오프라인 번역 라이브러리.",
          "[LibreTranslate 리뷰](/ko/power-local-llm/libretranslate-review) — 직접 운영하는 번역 서버.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
