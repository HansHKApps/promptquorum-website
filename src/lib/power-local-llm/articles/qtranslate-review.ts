// QTranslate Review: desktop translation tool with service plugins
// Slug: qtranslate-review
// Sources (all read 2026-12-25, no hands-on testing): qtranslate-app.web.app, github.com/ahatem/QTranslate (README, wiki/AI-Services.md, NOTICE.md,
// release v1.5.0 of 2026-09-29, issues 232 and 242, commits up to 2026-12-12). HQ: no privacy policy or imprint found -> no flag.
// Free, no prices. No pictures (owner rule 2026-12-25).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "QTranslate Review: Ctrl+Q Pop-up Translation With Local AI",
    "seoTitle": "QTranslate Review: Ctrl+Q Pop-up Translation With Local AI",
    "intro": "QTranslate is a free, open-source desktop tool with its own [official website](https://qtranslate-app.web.app): select text in any application, press Ctrl+Q and read the translation. Its developer says it was rebuilt as a successor to an older program of the same name that had been abandoned. This review draws on the website, the repository, the release notes and the issue tracker.",
    "metaDescription": "QTranslate review: free pop-up translator for Windows, macOS and Linux. Compare translators side by side, or use local AI through Ollama.",
    "twitterDescription": "QTranslate review: select text, press Ctrl+Q and translate. Local AI works through Ollama or LM Studio.",
    "audience": "People who want a hotkey translator on the desktop and need to know where the selected text goes.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "originalSource": "https://qtranslate-app.web.app/",
    "nugget": {
      "angle": "Ctrl+Q pop-up translation with a local AI option",
      "fact": "The README says: select text, press Ctrl+Q and a pop-up shows the translation; with a local Ollama or LM Studio endpoint the requests stay on your machine or network.",
      "sourceUrl": "https://github.com/ahatem/QTranslate",
      "readDate": "2027-01-01"
    },
    "primaryTerm": "QTranslate review",
    "targetKeywords": [
      "QTranslate review",
      "qtranslate download",
      "qtranslate ollama",
      "qtranslate open source",
      "qtranslate mac",
      "qtranslate linux",
      "qtranslate local translation"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Mac"
    ],
    "leadAnswerBlock": "**QTranslate translates the text you select in any app when you press Ctrl+Q, and per its [README](https://github.com/ahatem/QTranslate) a local Ollama or LM Studio server keeps those requests on your own machine or network.** It is free for Windows, macOS and Linux. A new install uses Google, so switch the service first if the text is private.",
    "quickAnswerTop": {
      "en": {
        "question": "Can QTranslate translate with local AI?",
        "answer": "Yes, after setup. Point the AI Services plugin at Ollama or LM Studio and select the AI translator as the service in use, or use a LibreTranslate server you host. A new install uses Google.",
        "bullets": [
          "Version 1.5.0, released 29 September 2026.",
          "Free under the Mozilla Public License 2.0.",
          "The Windows package brings its own Java; macOS and Linux need Java 17 or newer."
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
        "label": "Before You Install QTranslate",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is QTranslate?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up QTranslate",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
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
            "text": "QTranslate is a free desktop app that translates the text you select, using translation services you can swap."
          },
          {
            "type": "plain-terms",
            "text": "You mark a sentence in any program, press a key and the translation pops up. Who receives that sentence depends on the service you have selected."
          }
        ],
        "items": [
          "Maintenance: the newest code change on the main development branch read here is dated 12 December 2026, so no stale-project warning applies.",
          "Local AI: works with a local OpenAI-compatible server such as Ollama or LM Studio, after setup.",
          "Extras: screen OCR, document translation for DOCX, PDF, TXT, SRT and VTT, dictionary and read-aloud.",
          "Windows caution: the launcher file has been reported as blocked by Smart App Control."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review rests on the project's website, repository, release notes and issue tracker."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install QTranslate",
        "content": "**Change the default service before you select anything private.**",
        "items": [
          "The [1.5.0 release notes](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) list Google for translation and text-to-speech on a fresh install. OCR and spell checking start on your operating system's own engines, and the dictionary on Wiktionary.",
          "Local AI takes three steps per the [AI Services guide](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md): run Ollama or LM Studio, enter its local address in the plugin, then select the AI translator as the service in use. The plugin's own default address is OpenRouter, an online service.",
          "Windows warning: a user reported that [Smart App Control blocks the app](https://github.com/ahatem/QTranslate/issues/242); on 21 September 2026 the developer wrote, about version 1.4.1, that `QTranslate.exe` was not code-signed. The report was still open when we read it.",
          "Antivirus: another [open report](https://github.com/ahatem/QTranslate/issues/232) says Windows Defender removed a 1.4.1 download. Compare your file with the `SHA256SUMS.txt` published with each release.",
          "Online services without a key include unofficial endpoints, which the project says may change or be rate-limited. Check each provider's terms."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "What Is QTranslate?",
        "content": [
          "**QTranslate is a small desktop window and pop-up that sends selected, typed or screenshotted text to a translation service of your choice.** It can put the translation back in place of your selection and show a round-trip translation to spot odd phrasing.",
          "Translation, OCR, speech, spell checking and dictionaries are separate plugin files. The packages bundle Google, Bing, DeepL, Mozhi, MyMemory, Reverso, Yandex, LibreTranslate, System Services, AI Services, Wikimedia and a CSV dictionary. A comparison layout shows several translators side by side. The developer is Ahmed Hatem, with contributions from others."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download QTranslate from the project's releases, linked from its [website](https://qtranslate-app.web.app).**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Windows 10 or later (x64)",
            "Details": "[QTranslate-1.5.0-windows-x64.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0): extract and open `QTranslate.exe`"
          },
          {
            "Item": "macOS and Linux",
            "Details": "[QTranslate-1.5.0.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0): install Java 17+, then open `QTranslate.jar`"
          },
          {
            "Item": "Website",
            "Details": "[qtranslate-app.web.app](https://qtranslate-app.web.app)"
          },
          {
            "Item": "Source code",
            "Details": "[ahatem/QTranslate](https://github.com/ahatem/QTranslate), MPL-2.0"
          },
          {
            "Item": "Price",
            "Details": "Free; donations are optional"
          }
        ],
        "note": "Version reviewed: 1.5.0. No separate installer is offered; the developer states this in the issue tracker."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up QTranslate",
        "content": [
          "**These steps follow the README and the [AI Services guide](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md).**"
        ],
        "numberedItems": [
          "Download the 1.5.0 package for your system from the releases page; on macOS and Linux install Java 17 or newer first.",
          "Open `QTranslate.exe` on Windows or `QTranslate.jar` elsewhere.",
          "For local AI, install Ollama and run `ollama pull qwen2.5`.",
          "In Settings, Plugins, AI Services, set the Base URL to `http://localhost:11434/v1`, leave the API key blank and enter the model name.",
          "Press Test connection, then select the AI translator under Settings, Services & Presets."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**The project states platform needs but no RAM or GPU figure.**"
        ],
        "items": [
          "**Windows:** 10 or later, 64-bit; the package includes Java. Windows 7 and 8.1 are not supported.",
          "**macOS and Linux:** Java 17 or newer; which system OCR and speech functions work varies by platform.",
          "**Local model:** its size sets the memory need. The guide says `qwen2.5` runs on modest hardware."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Any local OpenAI-compatible server can serve as the translator; the guide walks through two.**"
        ],
        "items": [
          "**Ollama:** `http://localhost:11434/v1`, with `qwen2.5` as the suggested starting model.",
          "**LM Studio:** `http://127.0.0.1:1234/v1`, with the model name LM Studio shows.",
          "**Screenshots:** OCR through the AI plugin needs a model that accepts images.",
          "**Quality:** the guide says small local models translate more weakly, so try a larger one before blaming the setup."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Read a foreign text:** select it in any app and press Ctrl+Q.",
          "**Check phrasing:** show several translators side by side, or translate back to the source language.",
          "**Whole files:** translate DOCX, PDF, TXT, SRT or VTT documents; the project says PDF layout is rebuilt on a best-effort basis."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**“No API key set” with a local server.** The guide says to use `localhost`, `127.0.0.1` or a private address, not another hostname.",
          "**Connection refused.** The local server is not running or uses another port.",
          "**Screenshot text not read by a local model.** A text-only model cannot do OCR.",
          "**User reports, open on 1 January 2027:** [OCR failing on Windows 10](https://github.com/ahatem/QTranslate/issues/490) and [characters dropped when typing fast](https://github.com/ahatem/QTranslate/issues/487)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Your text goes wherever the selected plugin sends it.** A cloud translator receives it under that provider's terms.",
          "With a local Ollama or LM Studio address, the project says requests stay on your computer or network and need no account or API key. A LibreTranslate server you run is the other local route. Plugins run with access to local resources, so add only files from publishers you trust."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "We found no privacy policy page for the app or website."
          }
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
            "App": "[STranslate](/power-local-llm/stranslate-review)",
            "Runs on": "Windows",
            "Price / license": "Free / MIT",
            "Key difference": "Similar plugin approach with screenshot translation, Windows only"
          },
          {
            "App": "[Easydict](/power-local-llm/easydict-review)",
            "Runs on": "macOS",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Mac dictionary and translator with Ollama and Apple offline options"
          },
          {
            "App": "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Runs on": "Self-hosted server",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Translation server you host; QTranslate can use it as a service"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is this the original QTranslate?",
            "a": "No. The developer says the older program was abandoned and that this is a rewrite from scratch."
          },
          {
            "q": "Which local model should I use?",
            "a": "The project guide suggests `qwen2.5` as a starting point and notes that a small local model translates more weakly than a large hosted one."
          },
          {
            "q": "Can it translate the app interface into my language?",
            "a": "The website lists a built-in string editor, and 1.5.0 ships 18 interface language files."
          },
          {
            "q": "How do I report a bug?",
            "a": "Through [GitHub issues](https://github.com/ahatem/QTranslate/issues); include your version and operating system."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "QTranslate fits people who like a hotkey pop-up translator and want to choose their own engines on any of three desktop systems. Its default translator is an online service, so switch it before handling confidential text. On a locked-down Windows machine, the launcher that the developer described as unsigned in version 1.4.1 may be an obstacle."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[QTranslate website](https://qtranslate-app.web.app) — features, plugins and downloads, checked 25 December 2026.",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate) — README, license and source, checked 25 December 2026.",
          "[Release 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) — defaults, assets and changes, published 29 September 2026.",
          "[AI Services setup](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) — local server configuration, checked 25 December 2026.",
          "[Issue 242](https://github.com/ahatem/QTranslate/issues/242) and [issue 232](https://github.com/ahatem/QTranslate/issues/232) — user reports and developer replies, checked 25 December 2026.",
          "[Issue 490](https://github.com/ahatem/QTranslate/issues/490) and [issue 487](https://github.com/ahatem/QTranslate/issues/487) — user reports, read 1 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local AI translation apps compared](/power-local-llm/local-ai-translation-apps-compared) — translation tools side by side.",
          "[STranslate Review](/power-local-llm/stranslate-review) — Windows translation and OCR with plugins.",
          "[Easydict Review](/power-local-llm/easydict-review) — translator and dictionary for macOS.",
          "[LibreTranslate Review](/power-local-llm/libretranslate-review) — a translation server you host.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "QTranslate Review: Strg+Q-Übersetzer mit lokaler KI",
    "seoTitle": "QTranslate Review: Strg+Q-Übersetzer mit lokaler KI",
    "intro": "QTranslate ist ein kostenloses Open-Source-Werkzeug für den Desktop mit eigener [offizieller Website](https://qtranslate-app.web.app): Text in einem beliebigen Programm markieren, Strg+Q drücken, Übersetzung lesen. Laut Entwickler wurde es als Nachfolger eines älteren, aufgegebenen Programms gleichen Namens neu geschrieben. Grundlage dieser Rezension sind Website, Repository, Release-Notizen und Issue-Tracker.",
    "metaDescription": "QTranslate-Review: kostenloser Pop-up-Übersetzer für Windows, macOS und Linux. Dienste nebeneinander vergleichen oder lokale KI mit Ollama nutzen.",
    "twitterDescription": "QTranslate-Review: Text markieren, Strg+Q drücken, übersetzen. Lokale KI läuft über Ollama oder LM Studio.",
    "audience": "Nutzer, die per Tastenkürzel übersetzen wollen und wissen müssen, wohin der markierte Text geht.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "QTranslate Review",
    "targetKeywords": [
      "QTranslate Review",
      "qtranslate download",
      "qtranslate ollama",
      "qtranslate open source",
      "qtranslate mac",
      "qtranslate linux",
      "qtranslate lokal übersetzen"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Mac"
    ],
    "leadAnswerBlock": "**QTranslate übersetzt markierten Text in jedem Programm per Strg+Q, und laut [README](https://github.com/ahatem/QTranslate) bleiben die Anfragen mit einem lokalen Ollama- oder LM-Studio-Server auf Ihrem Rechner oder in Ihrem Netzwerk.** Es ist für Windows, macOS und Linux kostenlos. Eine neue Installation nutzt Google, wechseln Sie bei vertraulichem Text also zuerst den Dienst.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann QTranslate mit lokaler KI übersetzen?",
        "answer": "Ja, nach der Einrichtung. Richten Sie das Plugin AI Services auf Ollama oder LM Studio und wählen Sie den KI-Übersetzer als aktiven Dienst, oder nutzen Sie einen eigenen LibreTranslate-Server. Eine neue Installation verwendet Google.",
        "bullets": [
          "Version 1.5.0, veröffentlicht am 29. September 2026.",
          "Kostenlos unter der Mozilla Public License 2.0.",
          "Das Windows-Paket bringt Java mit; macOS und Linux brauchen Java 17 oder neuer."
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
        "label": "Vor der Installation von QTranslate",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist QTranslate?",
        "anchor": "what-is"
      },
      {
        "label": "Download und Bezug",
        "anchor": "get-it"
      },
      {
        "label": "QTranslate einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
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
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "QTranslate ist eine kostenlose Desktop-App, die markierten Text mit austauschbaren Übersetzungsdiensten übersetzt."
          },
          {
            "type": "plain-terms",
            "text": "Sie markieren einen Satz, drücken eine Taste und die Übersetzung erscheint. Wer den Satz erhält, hängt vom gewählten Dienst ab."
          }
        ],
        "items": [
          "Pflege: die neueste hier gelesene Codeänderung im Entwicklungszweig ist vom 12. Dezember 2026, daher keine Veraltungswarnung.",
          "Lokale KI: funktioniert nach Einrichtung mit einem lokalen OpenAI-kompatiblen Server wie Ollama oder LM Studio.",
          "Zusätze: Bildschirm-OCR, Dokumentübersetzung für DOCX, PDF, TXT, SRT und VTT, Wörterbuch und Vorlesen.",
          "Windows-Vorsicht: Es wurde gemeldet, dass Smart App Control die Startdatei blockiert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Diese Rezension beruht auf Website, Repository, Release-Notizen und Issue-Tracker des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von QTranslate",
        "content": "**Stellen Sie den Standarddienst um, bevor Sie etwas Vertrauliches markieren.**",
        "items": [
          "Die [Release-Notizen zu 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) nennen für neue Installationen Google für Übersetzung und Sprachausgabe. OCR und Rechtschreibprüfung nutzen zunächst die Engines Ihres Betriebssystems, das Wörterbuch Wiktionary.",
          "Lokale KI braucht laut [Anleitung zu AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) drei Schritte: Ollama oder LM Studio starten, die lokale Adresse im Plugin eintragen und dann den KI-Übersetzer als aktiven Dienst wählen. Die Voreinstellung des Plugins ist OpenRouter, ein Onlinedienst.",
          "Windows-Warnung: Ein Nutzer meldete, dass [Smart App Control die App blockiert](https://github.com/ahatem/QTranslate/issues/242); der Entwickler schrieb am 21. September 2026 zu Version 1.4.1, `QTranslate.exe` sei nicht signiert. Die Meldung war beim Lesen noch offen.",
          "Virenschutz: Eine weitere [offene Meldung](https://github.com/ahatem/QTranslate/issues/232) besagt, dass Windows Defender einen Download der Version 1.4.1 entfernt hat. Vergleichen Sie Ihre Datei mit der `SHA256SUMS.txt` des jeweiligen Releases.",
          "Zu den Onlinediensten ohne Schlüssel gehören inoffizielle Endpunkte, die sich laut Projekt ändern oder drosseln können. Prüfen Sie die Bedingungen des jeweiligen Anbieters."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist QTranslate?",
        "content": [
          "**QTranslate ist ein kleines Desktop-Fenster mit Pop-up, das markierten, getippten oder fotografierten Text an einen Übersetzungsdienst Ihrer Wahl sendet.** Es kann die Auswahl durch die Übersetzung ersetzen und eine Rückübersetzung zeigen, um schiefe Formulierungen zu finden.",
          "Übersetzung, OCR, Sprachausgabe, Rechtschreibprüfung und Wörterbücher sind eigene Plugin-Dateien. Die Pakete enthalten Google, Bing, DeepL, Mozhi, MyMemory, Reverso, Yandex, LibreTranslate, System Services, AI Services, Wikimedia und ein CSV-Wörterbuch. Ein Vergleichslayout zeigt mehrere Übersetzer nebeneinander. Entwickler ist Ahmed Hatem, mit Beiträgen anderer."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Bezug",
        "content": [
          "**Sie laden QTranslate über die Releases des Projekts, verlinkt auf der [Website](https://qtranslate-app.web.app).**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Windows 10 oder neuer (x64)",
            "Angaben": "[QTranslate-1.5.0-windows-x64.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0): entpacken und `QTranslate.exe` öffnen"
          },
          {
            "Punkt": "macOS und Linux",
            "Angaben": "[QTranslate-1.5.0.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0): Java 17+ installieren, dann `QTranslate.jar` öffnen"
          },
          {
            "Punkt": "Website",
            "Angaben": "[qtranslate-app.web.app](https://qtranslate-app.web.app)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[ahatem/QTranslate](https://github.com/ahatem/QTranslate), MPL-2.0"
          },
          {
            "Punkt": "Preis",
            "Angaben": "Kostenlos; Spenden sind freiwillig"
          }
        ],
        "note": "Geprüfte Version: 1.5.0. Ein eigener Installer wird nicht angeboten; das sagt der Entwickler im Issue-Tracker."
      },
      "setup": {
        "id": "setup",
        "title": "QTranslate einrichten",
        "content": [
          "**Die Schritte folgen dem README und der [AI-Services-Anleitung](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md).**"
        ],
        "numberedItems": [
          "Laden Sie das Paket 1.5.0 für Ihr System von der Release-Seite; unter macOS und Linux zuerst Java 17 oder neuer installieren.",
          "Starten Sie unter Windows `QTranslate.exe`, sonst `QTranslate.jar`.",
          "Für lokale KI Ollama installieren und `ollama pull qwen2.5` ausführen.",
          "Unter Settings, Plugins, AI Services die Base URL `http://localhost:11434/v1` eintragen, den API-Schlüssel leer lassen und den Modellnamen angeben.",
          "Auf Test connection klicken und unter Settings, Services & Presets den KI-Übersetzer wählen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Das Projekt nennt Plattformvorgaben, aber keine Angaben zu RAM oder GPU.**"
        ],
        "items": [
          "**Windows:** ab Version 10, 64 Bit; Java liegt bei. Windows 7 und 8.1 werden nicht unterstützt.",
          "**macOS und Linux:** Java 17 oder neuer; welche System-OCR- und Sprachfunktionen laufen, hängt von der Plattform ab.",
          "**Lokales Modell:** Seine Größe bestimmt den Speicherbedarf. Laut Anleitung läuft `qwen2.5` auf bescheidener Hardware."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "content": [
          "**Jeder lokale OpenAI-kompatible Server kann übersetzen; die Anleitung erklärt zwei.**"
        ],
        "items": [
          "**Ollama:** `http://localhost:11434/v1`, als Startmodell wird `qwen2.5` vorgeschlagen.",
          "**LM Studio:** `http://127.0.0.1:1234/v1` mit dem Modellnamen, den LM Studio anzeigt.",
          "**Screenshots:** OCR über das KI-Plugin braucht ein Modell, das Bilder annimmt.",
          "**Qualität:** Laut Anleitung übersetzen kleine lokale Modelle schwächer; probieren Sie ein größeres, bevor Sie die Einrichtung verdächtigen."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Fremdsprachigen Text lesen:** in einem beliebigen Programm markieren und Strg+Q drücken.",
          "**Formulierungen prüfen:** mehrere Übersetzer nebeneinander anzeigen oder in die Ausgangssprache zurückübersetzen.",
          "**Ganze Dateien:** DOCX, PDF, TXT, SRT oder VTT übersetzen; das PDF-Layout wird laut Projekt nur nach bestem Bemühen nachgebaut."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**„No API key set“ trotz lokalem Server.** Laut Anleitung `localhost`, `127.0.0.1` oder eine private Adresse verwenden, keinen anderen Hostnamen.",
          "**Verbindung abgelehnt.** Der lokale Server läuft nicht oder nutzt einen anderen Port.",
          "**Lokales Modell liest Screenshot-Text nicht.** Ein reines Textmodell kann keine OCR.",
          "**Nutzerberichte, offen am 1. Januar 2027:** [OCR scheitert unter Windows 10](https://github.com/ahatem/QTranslate/issues/490) und [verschluckte Zeichen beim schnellen Tippen](https://github.com/ahatem/QTranslate/issues/487)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Ihr Text geht dorthin, wohin das gewählte Plugin ihn sendet.** Ein Cloud-Übersetzer erhält ihn zu den Bedingungen des Anbieters.",
          "Mit der Adresse eines lokalen Ollama oder LM Studio bleiben Anfragen laut Projekt auf Ihrem Rechner oder in Ihrem Netz und brauchen weder Konto noch API-Schlüssel. Ein selbst betriebener LibreTranslate-Server ist der zweite lokale Weg. Plugins haben Zugriff auf lokale Ressourcen, fügen Sie also nur Dateien vertrauenswürdiger Herausgeber hinzu."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Eine Datenschutzerklärung für App oder Website haben wir nicht gefunden."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Konkurrenten und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Läuft auf",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[STranslate](/de/power-local-llm/stranslate-review)",
            "Läuft auf": "Windows",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Ähnliches Plugin-Prinzip mit Screenshot-Übersetzung, nur Windows"
          },
          {
            "App": "[Easydict](/de/power-local-llm/easydict-review)",
            "Läuft auf": "macOS",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Wörterbuch und Übersetzer für den Mac mit Ollama und Apple-Offline-Option"
          },
          {
            "App": "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Läuft auf": "Selbst gehosteter Server",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Eigener Übersetzungsserver, den QTranslate als Dienst nutzen kann"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist das das ursprüngliche QTranslate?",
            "a": "Nein. Der Entwickler schreibt, das alte Programm sei aufgegeben worden und dies sei eine Neuentwicklung."
          },
          {
            "q": "Welches lokale Modell soll ich nehmen?",
            "a": "Die Anleitung schlägt `qwen2.5` als Einstieg vor und weist darauf hin, dass ein kleines lokales Modell schwächer übersetzt als ein großes gehostetes."
          },
          {
            "q": "Gibt es die Oberfläche auf Deutsch?",
            "a": "Die Version 1.5.0 liefert 18 Sprachdateien, darunter Deutsch."
          },
          {
            "q": "Wie melde ich einen Fehler?",
            "a": "Über die [GitHub-Issues](https://github.com/ahatem/QTranslate/issues), mit Version und Betriebssystem."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "QTranslate passt zu Menschen, die einen Pop-up-Übersetzer per Tastenkürzel mögen und auf drei Desktop-Systemen ihre Dienste selbst wählen wollen. Der voreingestellte Übersetzer ist ein Online-Dienst, wechseln Sie ihn also vor vertraulichen Texten. Auf streng abgesicherten Windows-Rechnern kann die Startdatei, die der Entwickler für Version 1.4.1 als unsigniert beschrieb, ein Hindernis sein."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[QTranslate-Website](https://qtranslate-app.web.app) — Funktionen, Plugins und Downloads, geprüft am 25. Dezember 2026.",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate) — README, Lizenz und Quellcode, geprüft am 25. Dezember 2026.",
          "[Release 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) — Voreinstellungen, Dateien und Änderungen, veröffentlicht am 29. September 2026.",
          "[Einrichtung AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) — lokale Serverkonfiguration, geprüft am 25. Dezember 2026.",
          "[Issue 242](https://github.com/ahatem/QTranslate/issues/242) und [Issue 232](https://github.com/ahatem/QTranslate/issues/232) — Nutzermeldungen und Antworten, geprüft am 25. Dezember 2026.",
          "[Issue 490](https://github.com/ahatem/QTranslate/issues/490) und [Issue 487](https://github.com/ahatem/QTranslate/issues/487) — Nutzerberichte, gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale KI-Übersetzer im Vergleich](/de/power-local-llm/local-ai-translation-apps-compared) — Übersetzungstools nebeneinander.",
          "[STranslate-Review](/de/power-local-llm/stranslate-review) — Übersetzung und OCR für Windows mit Plugins.",
          "[Easydict-Review](/de/power-local-llm/easydict-review) — Übersetzer und Wörterbuch für macOS.",
          "[LibreTranslate-Review](/de/power-local-llm/libretranslate-review) — ein selbst gehosteter Übersetzungsserver.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der Katalog lokaler KI-Tools."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "QTranslate Review : traduction par Ctrl+Q avec IA locale",
    "seoTitle": "QTranslate Review : traduction par Ctrl+Q avec IA locale",
    "intro": "QTranslate est un outil de bureau gratuit et open source doté d'un [site officiel](https://qtranslate-app.web.app) : sélectionnez un texte dans n'importe quelle application, appuyez sur Ctrl+Q et lisez la traduction. Son développeur indique l'avoir réécrit pour succéder à un ancien programme du même nom, abandonné. Cet avis s'appuie sur le site, le dépôt, les notes de version et le suivi des tickets.",
    "metaDescription": "Avis QTranslate : traducteur contextuel gratuit pour Windows, macOS et Linux. Comparez les services côte à côte ou utilisez une IA locale.",
    "twitterDescription": "QTranslate : sélectionnez un texte, appuyez sur Ctrl+Q et traduisez. IA locale via Ollama ou LM Studio.",
    "audience": "Personnes qui veulent traduire avec un raccourci clavier et savoir où part le texte sélectionné.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis QTranslate",
    "targetKeywords": [
      "avis QTranslate",
      "qtranslate télécharger",
      "qtranslate ollama",
      "qtranslate open source",
      "qtranslate mac",
      "qtranslate linux",
      "traduction locale qtranslate"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Mac"
    ],
    "leadAnswerBlock": "**QTranslate traduit le texte sélectionné dans toute application avec Ctrl+Q, et selon son [README](https://github.com/ahatem/QTranslate) un serveur local Ollama ou LM Studio garde ces requêtes sur votre machine ou votre réseau.** Il est gratuit sous Windows, macOS et Linux. Une nouvelle installation utilise Google : changez d'abord de service pour un texte confidentiel.",
    "quickAnswerTop": {
      "fr": {
        "question": "QTranslate peut-il traduire avec une IA locale ?",
        "answer": "Oui, après configuration. Dirigez l'extension AI Services vers Ollama ou LM Studio et choisissez le traducteur IA comme service actif, ou utilisez votre propre serveur LibreTranslate. Une nouvelle installation utilise Google.",
        "bullets": [
          "Version 1.5.0, publiée le 29 septembre 2026.",
          "Gratuit sous licence Mozilla Public License 2.0.",
          "Le paquet Windows embarque Java ; macOS et Linux exigent Java 17 ou plus récent."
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
        "label": "Avant d’installer QTranslate",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que QTranslate ?",
        "anchor": "what-is"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Comment configurer QTranslate",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d'utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Circulation des données et confidentialité",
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
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "QTranslate est une application de bureau gratuite qui traduit le texte sélectionné avec des services interchangeables."
          },
          {
            "type": "plain-terms",
            "text": "Vous marquez une phrase, appuyez sur une touche et la traduction s’affiche. Le destinataire de la phrase dépend du service choisi."
          }
        ],
        "items": [
          "Entretien : la dernière modification de code lue sur la branche de développement date du 12 décembre 2026, aucun avertissement d’abandon.",
          "IA locale : fonctionne, après réglage, avec un serveur local compatible OpenAI comme Ollama ou LM Studio.",
          "En plus : OCR d’écran, traduction de documents DOCX, PDF, TXT, SRT et VTT, dictionnaire et lecture à voix haute.",
          "Windows : un blocage du lanceur par Smart App Control a été signalé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testé en pratique : cet avis repose sur le site, le dépôt, les notes de version et le suivi des tickets du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer QTranslate",
        "content": "**Changez le service par défaut avant de sélectionner un contenu confidentiel.**",
        "items": [
          "Les [notes de la version 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) indiquent Google pour la traduction et la synthèse vocale sur une installation neuve. L’OCR et la correction partent sur les moteurs de votre système, le dictionnaire sur Wiktionary.",
          "L’IA locale demande trois étapes selon le [guide AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) : lancer Ollama ou LM Studio, saisir son adresse locale dans le plugin, puis choisir le traducteur IA comme service actif. L’adresse par défaut du plugin est OpenRouter, un service en ligne.",
          "Alerte Windows : un utilisateur signale que [Smart App Control bloque l’application](https://github.com/ahatem/QTranslate/issues/242) ; le 21 septembre 2026, le développeur a écrit, au sujet de la 1.4.1, que `QTranslate.exe` n’était pas signé. Le signalement était encore ouvert à la lecture.",
          "Antivirus : un autre [signalement ouvert](https://github.com/ahatem/QTranslate/issues/232) indique que Windows Defender a supprimé un téléchargement de la 1.4.1. Comparez votre fichier avec le `SHA256SUMS.txt` publié avec chaque version.",
          "Parmi les services sans clé figurent des points d’accès non officiels, qui peuvent changer ou être limités selon le projet. Vérifiez les conditions de chaque fournisseur."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce que QTranslate ?",
        "content": [
          "**QTranslate est une petite fenêtre de bureau avec bulle surgissante qui envoie un texte sélectionné, saisi ou capturé à l’écran au service de traduction de votre choix.** Il peut remplacer la sélection par la traduction et afficher une rétrotraduction pour repérer les tournures bancales.",
          "Traduction, OCR, voix, correction et dictionnaires sont des fichiers plugins distincts. Les paquets incluent Google, Bing, DeepL, Mozhi, MyMemory, Reverso, Yandex, LibreTranslate, System Services, AI Services, Wikimedia et un dictionnaire CSV. Une disposition de comparaison montre plusieurs traducteurs côte à côte. Le développeur est Ahmed Hatem, aidé de contributeurs."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**Téléchargez QTranslate depuis les versions publiées du projet, liées sur son [site](https://qtranslate-app.web.app).**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Windows 10 ou plus (x64)",
            "Détails": "[QTranslate-1.5.0-windows-x64.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) : décompresser et ouvrir `QTranslate.exe`"
          },
          {
            "Élément": "macOS et Linux",
            "Détails": "[QTranslate-1.5.0.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) : installer Java 17+, puis ouvrir `QTranslate.jar`"
          },
          {
            "Élément": "Site web",
            "Détails": "[qtranslate-app.web.app](https://qtranslate-app.web.app)"
          },
          {
            "Élément": "Code source",
            "Détails": "[ahatem/QTranslate](https://github.com/ahatem/QTranslate), MPL-2.0"
          },
          {
            "Élément": "Prix",
            "Détails": "Gratuit ; les dons sont facultatifs"
          }
        ],
        "note": "Version examinée : 1.5.0. Aucun programme d’installation distinct n’est proposé, comme l’indique le développeur dans le suivi des problèmes."
      },
      "setup": {
        "id": "setup",
        "title": "Comment configurer QTranslate",
        "content": [
          "**Ces étapes suivent le README et le [guide AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md).**"
        ],
        "numberedItems": [
          "Téléchargez le paquet 1.5.0 pour votre système depuis la page des versions ; sous macOS et Linux, installez d'abord Java 17 ou plus récent.",
          "Ouvrez `QTranslate.exe` sous Windows, ou `QTranslate.jar` ailleurs.",
          "Pour l'IA locale, installez Ollama et lancez `ollama pull qwen2.5`.",
          "Dans Settings, Plugins, AI Services, saisissez la Base URL `http://localhost:11434/v1`, laissez la clé API vide et indiquez le nom du modèle.",
          "Cliquez sur Test connection, puis choisissez le traducteur IA dans Settings, Services & Presets."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "content": [
          "**Le projet indique les plateformes, mais aucun chiffre de RAM ou de GPU.**"
        ],
        "items": [
          "**Windows :** version 10 ou ultérieure, 64 bits ; Java est fourni. Windows 7 et 8.1 ne sont pas pris en charge.",
          "**macOS et Linux :** Java 17 ou plus récent ; les fonctions d'OCR et de voix du système varient selon la plateforme.",
          "**Modèle local :** sa taille fixe le besoin en mémoire. Selon le guide, `qwen2.5` fonctionne sur du matériel modeste."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "content": [
          "**Tout serveur local compatible OpenAI peut servir de traducteur ; le guide en détaille deux.**"
        ],
        "items": [
          "**Ollama :** `http://localhost:11434/v1`, avec `qwen2.5` comme modèle de départ suggéré.",
          "**LM Studio :** `http://127.0.0.1:1234/v1`, avec le nom de modèle affiché par LM Studio.",
          "**Captures d'écran :** l'OCR via l'extension IA exige un modèle qui accepte les images.",
          "**Qualité :** selon le guide, les petits modèles locaux traduisent moins bien ; essayez-en un plus grand avant d'incriminer la configuration."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d'utilisation",
        "items": [
          "**Lire un texte étranger :** sélectionnez-le dans une application et appuyez sur Ctrl+Q.",
          "**Vérifier une formulation :** affichez plusieurs traducteurs côte à côte ou retraduisez vers la langue source.",
          "**Fichiers entiers :** traduisez des documents DOCX, PDF, TXT, SRT ou VTT ; la mise en page PDF est reconstituée au mieux, selon le projet."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**« No API key set » avec un serveur local.** Le guide recommande `localhost`, `127.0.0.1` ou une adresse privée, pas un autre nom d'hôte.",
          "**Connexion refusée.** Le serveur local n'est pas lancé ou utilise un autre port.",
          "**Le modèle local ne lit pas le texte d'une capture.** Un modèle texte seul ne fait pas d'OCR.",
          "**Signalements d'utilisateurs, ouverts au 1er janvier 2027 :** [échec de l'OCR sous Windows 10](https://github.com/ahatem/QTranslate/issues/490) et [caractères perdus en tapant vite](https://github.com/ahatem/QTranslate/issues/487)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Circulation des données et confidentialité",
        "content": [
          "**Votre texte va là où le plugin choisi l’envoie.** Un traducteur en ligne le reçoit selon les conditions de son fournisseur.",
          "Avec l’adresse d’un Ollama ou LM Studio local, le projet affirme que les requêtes restent sur votre machine ou votre réseau, sans compte ni clé API. Un serveur LibreTranslate que vous gérez est l’autre voie locale. Les plugins accèdent aux ressources locales : n’ajoutez que des fichiers d’éditeurs fiables."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nous n'avons trouvé aucune politique de confidentialité pour l'application ni pour le site."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[STranslate](/fr/power-local-llm/stranslate-review)",
            "Plateformes": "Windows",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Même principe de plugins avec traduction de captures, Windows seulement"
          },
          {
            "Application": "[Easydict](/fr/power-local-llm/easydict-review)",
            "Plateformes": "macOS",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Dictionnaire et traducteur pour Mac avec options Ollama et hors ligne d’Apple"
          },
          {
            "Application": "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "Plateformes": "Serveur auto-hébergé",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Serveur de traduction que vous hébergez, utilisable comme service par QTranslate"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Est-ce le QTranslate d’origine ?",
            "a": "Non. Le développeur indique que l’ancien logiciel a été abandonné et qu’il s’agit d’une réécriture complète."
          },
          {
            "q": "Quel modèle local choisir ?",
            "a": "Le guide propose `qwen2.5` pour commencer et précise qu’un petit modèle local traduit moins bien qu’un grand modèle hébergé."
          },
          {
            "q": "L’interface existe-t-elle en français ?",
            "a": "La version 1.5.0 fournit 18 fichiers de langue, dont le français."
          },
          {
            "q": "Comment signaler un bogue ?",
            "a": "Via les [issues GitHub](https://github.com/ahatem/QTranslate/issues), avec la version et le système utilisés."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "QTranslate convient à ceux qui aiment un traducteur contextuel à raccourci clavier et veulent choisir leurs services sur trois systèmes de bureau. Le traducteur par défaut est un service en ligne : changez-le avant de traiter un texte confidentiel. Sur un poste Windows verrouillé, le lanceur que le développeur a décrit comme non signé en version 1.4.1 peut poser problème."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de QTranslate](https://qtranslate-app.web.app) — fonctions, plugins et téléchargements, consulté le 25 décembre 2026.",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate) — README, licence et code, consulté le 25 décembre 2026.",
          "[Version 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) — réglages par défaut, fichiers et changements, publiée le 29 septembre 2026.",
          "[Guide AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) — configuration d’un serveur local, consulté le 25 décembre 2026.",
          "[Issue 242](https://github.com/ahatem/QTranslate/issues/242) et [issue 232](https://github.com/ahatem/QTranslate/issues/232) — signalements et réponses, consultés le 25 décembre 2026.",
          "[Ticket 490](https://github.com/ahatem/QTranslate/issues/490) et [ticket 487](https://github.com/ahatem/QTranslate/issues/487) — signalements d'utilisateurs, lus le 1er janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Comparatif des applications de traduction par IA locale](/fr/power-local-llm/local-ai-translation-apps-compared) — les outils côte à côte.",
          "[Avis STranslate](/fr/power-local-llm/stranslate-review) — traduction et OCR à plugins pour Windows.",
          "[Avis Easydict](/fr/power-local-llm/easydict-review) — traducteur et dictionnaire pour macOS.",
          "[Avis LibreTranslate](/fr/power-local-llm/libretranslate-review) — un serveur de traduction à héberger.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue des outils d’IA locale."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "QTranslate Review: traducción con Ctrl+Q e IA local",
    "seoTitle": "QTranslate Review: traducción con Ctrl+Q e IA local",
    "intro": "QTranslate es una herramienta de escritorio gratuita y de código abierto con [sitio oficial](https://qtranslate-app.web.app): selecciona texto en cualquier aplicación, pulsa Ctrl+Q y lee la traducción. Su desarrollador dice que lo reconstruyó como sucesor de un programa anterior del mismo nombre que había quedado abandonado. Esta reseña se basa en el sitio, el repositorio, las notas de versión y el registro de incidencias.",
    "metaDescription": "Reseña de QTranslate: traductor emergente gratis para Windows, macOS y Linux. Compara servicios lado a lado o usa IA local con Ollama.",
    "twitterDescription": "QTranslate: selecciona texto, pulsa Ctrl+Q y traduce. IA local con Ollama o LM Studio.",
    "audience": "Quien quiere traducir con un atajo de teclado y saber adónde va el texto seleccionado.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis QTranslate",
    "targetKeywords": [
      "análisis QTranslate",
      "descargar qtranslate",
      "qtranslate ollama",
      "qtranslate código abierto",
      "qtranslate mac",
      "qtranslate linux",
      "traducción local qtranslate"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Mac"
    ],
    "leadAnswerBlock": "**QTranslate traduce el texto seleccionado en cualquier aplicación con Ctrl+Q y, según su [README](https://github.com/ahatem/QTranslate), con un servidor local de Ollama o LM Studio esas peticiones se quedan en tu equipo o tu red.** Es gratuito para Windows, macOS y Linux. Una instalación nueva usa Google, así que cambia de servicio antes si el texto es privado.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede QTranslate traducir con IA local?",
        "answer": "Sí, tras configurarlo. Apunta el complemento AI Services a Ollama o LM Studio y elige el traductor de IA como servicio en uso, o usa tu propio servidor LibreTranslate. Una instalación nueva usa Google.",
        "bullets": [
          "Versión 1.5.0, publicada el 29 de septiembre de 2026.",
          "Gratis bajo la Mozilla Public License 2.0.",
          "El paquete de Windows incluye Java; macOS y Linux necesitan Java 17 o superior."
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
        "label": "Antes de instalar QTranslate",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es QTranslate?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar QTranslate",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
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
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "QTranslate es una app de escritorio gratuita que traduce el texto seleccionado con servicios intercambiables."
          },
          {
            "type": "plain-terms",
            "text": "Marcas una frase, pulsas una tecla y aparece la traducción. Quién recibe la frase depende del servicio elegido."
          }
        ],
        "items": [
          "Mantenimiento: el último cambio de código leído en la rama de desarrollo es del 12 de diciembre de 2026, así que no hay aviso de abandono.",
          "IA local: funciona, tras configurarla, con un servidor local compatible con OpenAI como Ollama o LM Studio.",
          "Extras: OCR de pantalla, traducción de documentos DOCX, PDF, TXT, SRT y VTT, diccionario y lectura en voz alta.",
          "Windows: se ha informado de que Smart App Control bloquea el lanzador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No probado de forma práctica: esta reseña se basa en el sitio, el repositorio, las notas de versión y el registro de incidencias del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar QTranslate",
        "content": "**Cambia el servicio predeterminado antes de seleccionar algo privado.**",
        "items": [
          "Las [notas de la 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) indican Google para traducción y voz en una instalación nueva. El OCR y la ortografía arrancan con los motores de tu sistema, y el diccionario con Wiktionary.",
          "La IA local requiere tres pasos según la [guía de AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md): iniciar Ollama o LM Studio, escribir su dirección local en el complemento y elegir el traductor de IA como servicio activo. La dirección por defecto del complemento es OpenRouter, un servicio en línea.",
          "Aviso en Windows: un usuario informó de que [Smart App Control bloquea la app](https://github.com/ahatem/QTranslate/issues/242); el 21 de septiembre de 2026 el desarrollador escribió, sobre la 1.4.1, que `QTranslate.exe` no estaba firmado. El informe seguía abierto al leerlo.",
          "Antivirus: otro [informe abierto](https://github.com/ahatem/QTranslate/issues/232) dice que Windows Defender eliminó una descarga de la 1.4.1. Compara tu archivo con el `SHA256SUMS.txt` de cada versión.",
          "Entre los servicios sin clave hay puntos de acceso no oficiales que, según el proyecto, pueden cambiar o limitar el uso. Revisa las condiciones de cada proveedor."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es QTranslate?",
        "content": [
          "**QTranslate es una pequeña ventana de escritorio con un globo emergente que envía texto seleccionado, escrito o capturado al servicio de traducción que elijas.** Puede sustituir la selección por la traducción y mostrar una traducción inversa para detectar frases raras.",
          "Traducción, OCR, voz, ortografía y diccionarios son archivos de complemento separados. Los paquetes traen Google, Bing, DeepL, Mozhi, MyMemory, Reverso, Yandex, LibreTranslate, System Services, AI Services, Wikimedia y un diccionario CSV. Un diseño de comparación muestra varios traductores a la vez. El desarrollador es Ahmed Hatem, con colaboraciones de otros."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga QTranslate desde las versiones del proyecto, enlazadas en su [sitio web](https://qtranslate-app.web.app).**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Windows 10 o superior (x64)",
            "Detalles": "[QTranslate-1.5.0-windows-x64.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0): descomprime y abre `QTranslate.exe`"
          },
          {
            "Elemento": "macOS y Linux",
            "Detalles": "[QTranslate-1.5.0.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0): instala Java 17+ y abre `QTranslate.jar`"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[qtranslate-app.web.app](https://qtranslate-app.web.app)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[ahatem/QTranslate](https://github.com/ahatem/QTranslate), MPL-2.0"
          },
          {
            "Elemento": "Precio",
            "Detalles": "Gratis; las donaciones son opcionales"
          }
        ],
        "note": "Versión revisada: 1.5.0. No hay instalador aparte; lo dice el desarrollador en el gestor de incidencias."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar QTranslate",
        "content": [
          "**Los pasos siguen el README y la [guía de AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md).**"
        ],
        "numberedItems": [
          "Descarga el paquete 1.5.0 para tu sistema desde la página de versiones; en macOS y Linux instala antes Java 17 o superior.",
          "Abre `QTranslate.exe` en Windows o `QTranslate.jar` en los demás sistemas.",
          "Para la IA local, instala Ollama y ejecuta `ollama pull qwen2.5`.",
          "En Settings, Plugins, AI Services, pon la Base URL `http://localhost:11434/v1`, deja vacía la clave API e indica el modelo.",
          "Pulsa Test connection y elige el traductor de IA en Settings, Services & Presets."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**El proyecto indica las plataformas, pero ninguna cifra de RAM o GPU.**"
        ],
        "items": [
          "**Windows:** 10 o posterior, 64 bits; incluye Java. Windows 7 y 8.1 no son compatibles.",
          "**macOS y Linux:** Java 17 o superior; las funciones de OCR y voz del sistema varían según la plataforma.",
          "**Modelo local:** su tamaño determina la memoria necesaria. La guía dice que `qwen2.5` funciona en hardware modesto."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "content": [
          "**Cualquier servidor local compatible con OpenAI puede traducir; la guía explica dos.**"
        ],
        "items": [
          "**Ollama:** `http://localhost:11434/v1`, con `qwen2.5` como modelo inicial sugerido.",
          "**LM Studio:** `http://127.0.0.1:1234/v1`, con el nombre de modelo que muestre LM Studio.",
          "**Capturas:** el OCR mediante el complemento de IA necesita un modelo que acepte imágenes.",
          "**Calidad:** según la guía, los modelos locales pequeños traducen peor; prueba uno mayor antes de culpar a la configuración."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Leer un texto extranjero:** selecciónalo en cualquier aplicación y pulsa Ctrl+Q.",
          "**Revisar la redacción:** muestra varios traductores lado a lado o retraduce al idioma de origen.",
          "**Archivos completos:** traduce DOCX, PDF, TXT, SRT o VTT; según el proyecto, el diseño del PDF se reconstruye en la medida de lo posible."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**«No API key set» con un servidor local.** La guía pide usar `localhost`, `127.0.0.1` o una dirección privada, no otro nombre de host.",
          "**Conexión rechazada.** El servidor local no está en marcha o usa otro puerto.",
          "**El modelo local no lee el texto de una captura.** Un modelo solo de texto no hace OCR.",
          "**Informes de usuarios, abiertos el 1 de enero de 2027:** [fallo de OCR en Windows 10](https://github.com/ahatem/QTranslate/issues/490) y [caracteres perdidos al teclear rápido](https://github.com/ahatem/QTranslate/issues/487)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Tu texto va adonde lo envíe el complemento elegido.** Un traductor en la nube lo recibe según las condiciones de ese proveedor.",
          "Con la dirección de un Ollama o LM Studio local, el proyecto afirma que las peticiones se quedan en tu equipo o red y no necesitan cuenta ni clave API. Un servidor LibreTranslate propio es la otra vía local. Los complementos acceden a recursos locales: añade solo archivos de editores de confianza."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No encontramos ninguna política de privacidad de la aplicación ni del sitio."
          }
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
          "Diferencia clave"
        ],
        "rows": [
          {
            "Aplicación": "[STranslate](/es/power-local-llm/stranslate-review)",
            "Funciona en": "Windows",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Mismo enfoque de complementos con traducción de capturas, solo Windows"
          },
          {
            "Aplicación": "[Easydict](/es/power-local-llm/easydict-review)",
            "Funciona en": "macOS",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Diccionario y traductor para Mac con opciones Ollama y sin conexión de Apple"
          },
          {
            "Aplicación": "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Funciona en": "Servidor propio",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Servidor de traducción que alojas; QTranslate puede usarlo como servicio"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es el QTranslate original?",
            "a": "No. El desarrollador dice que el programa antiguo fue abandonado y que este es una reescritura desde cero."
          },
          {
            "q": "¿Qué modelo local uso?",
            "a": "La guía propone `qwen2.5` para empezar y advierte que un modelo local pequeño traduce peor que uno grande alojado."
          },
          {
            "q": "¿Hay interfaz en español?",
            "a": "La versión 1.5.0 trae 18 archivos de idioma, entre ellos el español."
          },
          {
            "q": "¿Cómo informo de un fallo?",
            "a": "En las [incidencias de GitHub](https://github.com/ahatem/QTranslate/issues), indicando versión y sistema."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "QTranslate encaja con quien quiere un traductor emergente por atajo y elegir sus propios servicios en cualquiera de tres sistemas de escritorio. El traductor predeterminado es un servicio en línea, así que cámbialo antes de tratar texto confidencial. En un Windows muy restringido, el lanzador que el desarrollador describió como sin firmar en la versión 1.4.1 puede ser un obstáculo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de QTranslate](https://qtranslate-app.web.app) — funciones, complementos y descargas, consultado el 25 de diciembre de 2026.",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate) — README, licencia y código, consultado el 25 de diciembre de 2026.",
          "[Versión 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) — valores predeterminados, archivos y cambios, publicada el 29 de septiembre de 2026.",
          "[Guía de AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) — configuración de servidor local, consultada el 25 de diciembre de 2026.",
          "[Incidencia 242](https://github.com/ahatem/QTranslate/issues/242) e [incidencia 232](https://github.com/ahatem/QTranslate/issues/232) — informes y respuestas, consultados el 25 de diciembre de 2026.",
          "[Incidencia 490](https://github.com/ahatem/QTranslate/issues/490) e [incidencia 487](https://github.com/ahatem/QTranslate/issues/487) — informes de usuarios, leídos el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Comparativa de apps de traducción con IA local](/es/power-local-llm/local-ai-translation-apps-compared) — herramientas lado a lado.",
          "[Análisis de STranslate](/es/power-local-llm/stranslate-review) — traducción y OCR con complementos en Windows.",
          "[Análisis de Easydict](/es/power-local-llm/easydict-review) — traductor y diccionario para macOS.",
          "[Análisis de LibreTranslate](/es/power-local-llm/libretranslate-review) — un servidor de traducción propio.",
          "[Directorio de software LLM local](/es/directory) — el catálogo de herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "QTranslate Review: tradução com Ctrl+Q e IA local",
    "seoTitle": "QTranslate Review: tradução com Ctrl+Q e IA local",
    "intro": "O QTranslate é uma ferramenta de desktop gratuita e de código aberto com [site oficial](https://qtranslate-app.web.app): selecione um texto em qualquer aplicativo, pressione Ctrl+Q e leia a tradução. O desenvolvedor diz que o reconstruiu como sucessor de um programa antigo de mesmo nome que havia sido abandonado. Esta análise se baseia no site, no repositório, nas notas de versão e no rastreador de problemas.",
    "metaDescription": "Análise do QTranslate: tradutor pop-up grátis para Windows, macOS e Linux. Compare serviços lado a lado ou use IA local com o Ollama.",
    "twitterDescription": "QTranslate: selecione o texto, pressione Ctrl+Q e traduza. IA local com Ollama ou LM Studio.",
    "audience": "Quem quer traduzir com um atalho de teclado e saber para onde vai o texto selecionado.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise QTranslate",
    "targetKeywords": [
      "análise QTranslate",
      "baixar qtranslate",
      "qtranslate ollama",
      "qtranslate código aberto",
      "qtranslate mac",
      "qtranslate linux",
      "tradução local qtranslate"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Mac"
    ],
    "leadAnswerBlock": "**O QTranslate traduz o texto selecionado em qualquer aplicativo com Ctrl+Q e, segundo o [README](https://github.com/ahatem/QTranslate), com um servidor local Ollama ou LM Studio essas requisições ficam no seu computador ou na sua rede.** É gratuito para Windows, macOS e Linux. Uma instalação nova usa o Google, então troque o serviço antes se o texto for privado.",
    "quickAnswerTop": {
      "pt": {
        "question": "O QTranslate consegue traduzir com IA local?",
        "answer": "Sim, depois de configurar. Aponte o plugin AI Services para o Ollama ou o LM Studio e escolha o tradutor de IA como serviço em uso, ou use um servidor LibreTranslate próprio. Uma instalação nova usa o Google.",
        "bullets": [
          "Versão 1.5.0, publicada em 29 de setembro de 2026.",
          "Gratuito sob a Mozilla Public License 2.0.",
          "O pacote do Windows já traz o Java; macOS e Linux precisam do Java 17 ou mais novo."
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
        "label": "Antes de instalar o QTranslate",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o QTranslate?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o QTranslate",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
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
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O QTranslate é um aplicativo de desktop gratuito que traduz o texto selecionado com serviços que você pode trocar."
          },
          {
            "type": "plain-terms",
            "text": "Você marca uma frase, aperta uma tecla e a tradução aparece. Quem recebe a frase depende do serviço escolhido."
          }
        ],
        "items": [
          "Manutenção: a mudança de código mais recente lida na branch de desenvolvimento é de 12 de dezembro de 2026, sem alerta de abandono.",
          "IA local: funciona, após configurar, com um servidor local compatível com OpenAI, como Ollama ou LM Studio.",
          "Extras: OCR de tela, tradução de documentos DOCX, PDF, TXT, SRT e VTT, dicionário e leitura em voz alta.",
          "Windows: há relato de bloqueio do inicializador pelo Smart App Control."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sem teste prático: esta análise se baseia no site, no repositório, nas notas de versão e no rastreador de problemas do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o QTranslate",
        "content": "**Troque o serviço padrão antes de selecionar algo confidencial.**",
        "items": [
          "As [notas da versão 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) apontam o Google para tradução e voz numa instalação nova. OCR e ortografia começam com os motores do seu sistema, e o dicionário com o Wiktionary.",
          "A IA local exige três passos segundo o [guia do AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md): iniciar o Ollama ou o LM Studio, informar o endereço local no plugin e escolher o tradutor de IA como serviço ativo. O endereço padrão do plugin é o OpenRouter, um serviço online.",
          "Alerta no Windows: um usuário relatou que o [Smart App Control bloqueia o app](https://github.com/ahatem/QTranslate/issues/242); em 21 de setembro de 2026 o desenvolvedor escreveu, sobre a 1.4.1, que o `QTranslate.exe` não era assinado. O relato seguia aberto quando lemos.",
          "Antivírus: outro [relato aberto](https://github.com/ahatem/QTranslate/issues/232) diz que o Windows Defender apagou um download da 1.4.1. Compare seu arquivo com o `SHA256SUMS.txt` de cada versão.",
          "Entre os serviços sem chave há endpoints não oficiais que, segundo o projeto, podem mudar ou limitar o uso. Verifique os termos de cada provedor."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o QTranslate?",
        "content": [
          "**O QTranslate é uma pequena janela de desktop com pop-up que envia texto selecionado, digitado ou capturado da tela ao serviço de tradução que você escolher.** Ele pode substituir a seleção pela tradução e mostrar uma retrotradução para achar frases estranhas.",
          "Tradução, OCR, voz, ortografia e dicionários são arquivos de plugin separados. Os pacotes trazem Google, Bing, DeepL, Mozhi, MyMemory, Reverso, Yandex, LibreTranslate, System Services, AI Services, Wikimedia e um dicionário CSV. Um layout de comparação mostra vários tradutores lado a lado. O desenvolvedor é Ahmed Hatem, com contribuições de outras pessoas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o QTranslate pelas versões publicadas do projeto, com link no [site](https://qtranslate-app.web.app).**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Windows 10 ou mais novo (x64)",
            "Detalhes": "[QTranslate-1.5.0-windows-x64.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0): extraia e abra o `QTranslate.exe`"
          },
          {
            "Item": "macOS e Linux",
            "Detalhes": "[QTranslate-1.5.0.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0): instale o Java 17+ e abra o `QTranslate.jar`"
          },
          {
            "Item": "Site",
            "Detalhes": "[qtranslate-app.web.app](https://qtranslate-app.web.app)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[ahatem/QTranslate](https://github.com/ahatem/QTranslate), MPL-2.0"
          },
          {
            "Item": "Preço",
            "Detalhes": "Grátis; doações são opcionais"
          }
        ],
        "note": "Versão analisada: 1.5.0. Não há instalador separado; o desenvolvedor afirma isso no rastreador de problemas."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o QTranslate",
        "content": [
          "**Os passos seguem o README e o [guia AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md).**"
        ],
        "numberedItems": [
          "Baixe o pacote 1.5.0 para o seu sistema na página de versões; no macOS e no Linux, instale antes o Java 17 ou mais recente.",
          "Abra o `QTranslate.exe` no Windows ou o `QTranslate.jar` nos demais.",
          "Para IA local, instale o Ollama e execute `ollama pull qwen2.5`.",
          "Em Settings, Plugins, AI Services, defina a Base URL `http://localhost:11434/v1`, deixe a chave de API vazia e informe o modelo.",
          "Clique em Test connection e escolha o tradutor de IA em Settings, Services & Presets."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**O projeto informa as plataformas, mas nenhum número de RAM ou GPU.**"
        ],
        "items": [
          "**Windows:** 10 ou posterior, 64 bits; o Java vem junto. Windows 7 e 8.1 não são suportados.",
          "**macOS e Linux:** Java 17 ou mais recente; os recursos de OCR e voz do sistema variam conforme a plataforma.",
          "**Modelo local:** o tamanho define a memória necessária. O guia diz que o `qwen2.5` roda em hardware modesto."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "content": [
          "**Qualquer servidor local compatível com OpenAI pode traduzir; o guia explica dois.**"
        ],
        "items": [
          "**Ollama:** `http://localhost:11434/v1`, com `qwen2.5` como modelo inicial sugerido.",
          "**LM Studio:** `http://127.0.0.1:1234/v1`, com o nome de modelo mostrado pelo LM Studio.",
          "**Capturas de tela:** o OCR pelo plugin de IA exige um modelo que aceite imagens.",
          "**Qualidade:** segundo o guia, modelos locais pequenos traduzem pior; tente um maior antes de culpar a configuração."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Ler um texto estrangeiro:** selecione em qualquer aplicativo e pressione Ctrl+Q.",
          "**Conferir a redação:** mostre vários tradutores lado a lado ou traduza de volta para o idioma de origem.",
          "**Arquivos inteiros:** traduza DOCX, PDF, TXT, SRT ou VTT; segundo o projeto, o layout do PDF é reconstruído na medida do possível."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**“No API key set” com servidor local.** O guia manda usar `localhost`, `127.0.0.1` ou um endereço privado, não outro nome de host.",
          "**Conexão recusada.** O servidor local não está rodando ou usa outra porta.",
          "**O modelo local não lê o texto da captura.** Um modelo só de texto não faz OCR.",
          "**Relatos de usuários, abertos em 1º de janeiro de 2027:** [falha de OCR no Windows 10](https://github.com/ahatem/QTranslate/issues/490) e [caracteres perdidos ao digitar rápido](https://github.com/ahatem/QTranslate/issues/487)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Seu texto vai para onde o plugin escolhido o envia.** Um tradutor na nuvem o recebe nos termos do provedor.",
          "Com o endereço de um Ollama ou LM Studio local, o projeto afirma que as requisições ficam no seu computador ou rede e não exigem conta nem chave de API. Um servidor LibreTranslate seu é o outro caminho local. Plugins acessam recursos locais: adicione só arquivos de publicadores confiáveis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não encontramos política de privacidade do aplicativo nem do site."
          }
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
            "Aplicativo": "[STranslate](/pt/power-local-llm/stranslate-review)",
            "Roda em": "Windows",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Mesma ideia de plugins com tradução de capturas, só Windows"
          },
          {
            "Aplicativo": "[Easydict](/pt/power-local-llm/easydict-review)",
            "Roda em": "macOS",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Dicionário e tradutor para Mac com opções Ollama e offline da Apple"
          },
          {
            "Aplicativo": "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Roda em": "Servidor próprio",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Servidor de tradução que você hospeda; o QTranslate pode usá-lo como serviço"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "É o QTranslate original?",
            "a": "Não. O desenvolvedor diz que o programa antigo foi abandonado e que este é uma reescrita do zero."
          },
          {
            "q": "Qual modelo local usar?",
            "a": "O guia sugere o `qwen2.5` para começar e avisa que um modelo local pequeno traduz pior que um grande hospedado."
          },
          {
            "q": "Há interface em português?",
            "a": "A versão 1.5.0 traz 18 arquivos de idioma, incluindo o português."
          },
          {
            "q": "Como relato um problema?",
            "a": "Pelas [issues do GitHub](https://github.com/ahatem/QTranslate/issues), informando versão e sistema."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O QTranslate serve a quem gosta de um tradutor pop-up por atalho e quer escolher os próprios serviços em três sistemas de desktop. O tradutor padrão é um serviço online, então troque-o antes de lidar com texto confidencial. Em um Windows bloqueado, o inicializador que o desenvolvedor descreveu como não assinado na versão 1.4.1 pode ser um obstáculo."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do QTranslate](https://qtranslate-app.web.app) — recursos, plugins e downloads, consultado em 25 de dezembro de 2026.",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate) — README, licença e código, consultado em 25 de dezembro de 2026.",
          "[Versão 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) — padrões, arquivos e mudanças, publicada em 29 de setembro de 2026.",
          "[Guia do AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) — configuração de servidor local, consultado em 25 de dezembro de 2026.",
          "[Issue 242](https://github.com/ahatem/QTranslate/issues/242) e [issue 232](https://github.com/ahatem/QTranslate/issues/232) — relatos e respostas, consultados em 25 de dezembro de 2026.",
          "[Issue 490](https://github.com/ahatem/QTranslate/issues/490) e [issue 487](https://github.com/ahatem/QTranslate/issues/487) — relatos de usuários, lidos em 1º de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Comparativo de apps de tradução com IA local](/pt/power-local-llm/local-ai-translation-apps-compared) — ferramentas lado a lado.",
          "[Análise do STranslate](/pt/power-local-llm/stranslate-review) — tradução e OCR com plugins no Windows.",
          "[Análise do Easydict](/pt/power-local-llm/easydict-review) — tradutor e dicionário para macOS.",
          "[Análise do LibreTranslate](/pt/power-local-llm/libretranslate-review) — um servidor de tradução próprio.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo de ferramentas de IA local."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "QTranslate レビュー：Ctrl+QとローカルAI",
    "seoTitle": "QTranslate レビュー：Ctrl+QとローカルAI",
    "intro": "QTranslateは無料のオープンソース・デスクトップツールで、[公式サイト](https://qtranslate-app.web.app)があります。任意のアプリでテキストを選択し、Ctrl+Qを押すと訳文が表示されます。開発者は、開発が放棄された同名の旧ソフトの後継として作り直したと述べています。本レビューは公式サイト、リポジトリ、リリースノート、Issueに基づきます。",
    "metaDescription": "QTranslateのレビュー。Windows・macOS・Linux向けの無料ポップアップ翻訳ツール。複数の翻訳を並べて比較でき、OllamaでローカルAIも使えます。",
    "twitterDescription": "QTranslateレビュー：テキストを選んでCtrl+Qで翻訳。OllamaやLM StudioでローカルAIにも対応。",
    "audience": "キー操作で翻訳したく、選んだ文章の送信先を把握したい人。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "QTranslate レビュー",
    "targetKeywords": [
      "QTranslate レビュー",
      "qtranslate ダウンロード",
      "qtranslate ollama",
      "qtranslate オープンソース",
      "qtranslate mac",
      "qtranslate linux",
      "qtranslate ローカル翻訳"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Mac"
    ],
    "leadAnswerBlock": "**QTranslateは、どのアプリでも選択したテキストをCtrl+Qで翻訳でき、[README](https://github.com/ahatem/QTranslate)によれば、ローカルのOllamaやLM Studioを使うとリクエストは自分のPCかネットワーク内にとどまります。** Windows・macOS・Linuxで無料です。新規インストールはGoogleを使うため、機密文書は先にサービスを切り替えてください。",
    "quickAnswerTop": {
      "ja": {
        "question": "QTranslateはローカルAIで翻訳できる？",
        "answer": "はい、設定すれば可能です。AI ServicesプラグインをOllamaかLM Studioに向けてAI翻訳を使用サービスに選ぶか、自分で立てたLibreTranslateサーバーを使います。新規インストールはGoogleを使います。",
        "bullets": [
          "バージョン1.5.0は2026年9月29日公開。",
          "Mozilla Public License 2.0の無料ソフト。",
          "Windows版はJava同梱、macOSとLinuxはJava 17以降が必要。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "QTranslateをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "QTranslateとは？",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "QTranslateの設定方法",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデルへの対応",
        "anchor": "local-models"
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
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "QTranslateは、選択した文章を差し替え可能な翻訳サービスで訳す無料のデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "文を選んでキーを押すと訳が出ます。その文を受け取る相手は、選んでいるサービス次第です。"
          }
        ],
        "items": [
          "保守状況：開発ブランチで確認した最新のコード変更は2026年12月12日で、放置の警告は不要です。",
          "ローカルAI：設定すればOllamaやLM StudioなどOpenAI互換のローカルサーバーで動きます。",
          "追加機能：画面OCR、DOCX・PDF・TXT・SRT・VTTの文書翻訳、辞書、読み上げ。",
          "Windowsの注意：起動ファイルがSmart App Controlに止められるとの報告があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機テストはしていません。本レビューはプロジェクトの公式サイト、リポジトリ、リリースノート、Issueに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "QTranslateをインストールする前に",
        "content": "**社外秘の文章を選ぶ前に、既定のサービスを切り替えてください。**",
        "items": [
          "[1.5.0のリリースノート](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0)によると、新規インストールの翻訳と読み上げはGoogleです。OCRとスペルチェックはOSの機能、辞書はWiktionaryが初期値です。",
          "[AI Servicesの手順](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md)ではローカルAIに3段階が必要です。OllamaかLM Studioを起動し、そのローカルアドレスをプラグインに入力し、AI翻訳を使用サービスに選びます。プラグインの初期アドレスはオンラインサービスのOpenRouterです。",
          "Windowsの注意：[Smart App Controlがアプリを遮断する](https://github.com/ahatem/QTranslate/issues/242)という利用者の報告があり、開発者は2026年9月21日に1.4.1の`QTranslate.exe`は未署名だったと書いています。閲覧時点で未解決でした。",
          "ウイルス対策：Windows Defenderが1.4.1のダウンロードを削除したという[未解決の報告](https://github.com/ahatem/QTranslate/issues/232)もあります。各リリースの`SHA256SUMS.txt`とファイルを照合してください。",
          "キー不要のサービスには非公式の接続先があり、プロジェクトは変更や利用制限の可能性を述べています。各事業者の利用規約を確認してください。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "QTranslateとは？",
        "content": [
          "**QTranslateは、選択・入力・画面キャプチャした文章を好みの翻訳サービスへ送る、小さなデスクトップ画面とポップアップです。** 選択部分を訳文に置き換えたり、逆翻訳で不自然な表現を確認したりできます。",
          "翻訳、OCR、音声、スペルチェック、辞書は別々のプラグインファイルです。配布パッケージにはGoogle、Bing、DeepL、Mozhi、MyMemory、Reverso、Yandex、LibreTranslate、System Services、AI Services、Wikimedia、CSV辞書が含まれます。比較レイアウトで複数の訳を並べられます。開発者はAhmed Hatem氏で、他の人の貢献もあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**[公式サイト](https://qtranslate-app.web.app)から案内されるプロジェクトのリリースで入手します。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Windows 10以降（x64）",
            "内容": "[QTranslate-1.5.0-windows-x64.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0)：展開して`QTranslate.exe`を起動"
          },
          {
            "項目": "macOSとLinux",
            "内容": "[QTranslate-1.5.0.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0)：Java 17以降を入れて`QTranslate.jar`を開く"
          },
          {
            "項目": "公式サイト",
            "内容": "[qtranslate-app.web.app](https://qtranslate-app.web.app)"
          },
          {
            "項目": "ソースコード",
            "内容": "[ahatem/QTranslate](https://github.com/ahatem/QTranslate)、MPL-2.0"
          },
          {
            "項目": "価格",
            "内容": "無料（寄付は任意）"
          }
        ],
        "note": "確認したバージョン：1.5.0。専用インストーラーはないと開発者がIssueで述べています。"
      },
      "setup": {
        "id": "setup",
        "title": "QTranslateの設定方法",
        "content": [
          "**以下はREADMEと[AI Servicesガイド](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md)に沿った手順です。**"
        ],
        "numberedItems": [
          "リリースページから自分のOS向けの1.5.0をダウンロードする。macOSとLinuxは先にJava 17以降を入れる。",
          "Windowsは`QTranslate.exe`、その他は`QTranslate.jar`を起動する。",
          "ローカルAIを使うにはOllamaを入れ、`ollama pull qwen2.5`を実行する。",
          "Settings、Plugins、AI ServicesでBase URLに`http://localhost:11434/v1`を指定し、APIキーは空欄、モデル名を入力する。",
          "Test connectionを押し、Settings、Services & PresetsでAI翻訳を選ぶ。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**対応プラットフォームは示されていますが、RAMやGPUの数値はありません。**"
        ],
        "items": [
          "**Windows:** 10以降の64ビット。Java同梱。Windows 7と8.1は非対応。",
          "**macOS・Linux:** Java 17以降。システムのOCRや読み上げの可否はOSにより異なります。",
          "**ローカルモデル:** 必要メモリはモデルのサイズ次第。ガイドは`qwen2.5`が控えめな環境でも動くと説明しています。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデルへの対応",
        "content": [
          "**OpenAI互換のローカルサーバーを翻訳エンジンにでき、ガイドは2つを解説しています。**"
        ],
        "items": [
          "**Ollama:** `http://localhost:11434/v1`。最初のモデルには`qwen2.5`が提案されています。",
          "**LM Studio:** `http://127.0.0.1:1234/v1`。モデル名はLM Studioの表示どおりに。",
          "**スクリーンショット:** AIプラグインでのOCRには画像入力対応モデルが必要です。",
          "**品質:** 小型のローカルモデルは訳が弱くなるとガイドは述べています。設定を疑う前に大きいモデルを試してください。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**外国語を読む:** どのアプリでも選択してCtrl+Qを押す。",
          "**表現を確認する:** 複数の翻訳を並べるか、原文の言語へ訳し戻す。",
          "**ファイル全体:** DOCX、PDF、TXT、SRT、VTTを翻訳できる。PDFのレイアウト再現は可能な範囲とされています。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**ローカルサーバーなのに「No API key set」。** `localhost`、`127.0.0.1`、プライベートアドレスを使うようガイドは指示しています。",
          "**接続が拒否される。** ローカルサーバーが起動していないか、ポートが違います。",
          "**ローカルモデルが画像の文字を読めない。** テキスト専用モデルはOCRできません。",
          "**利用者の報告（2027年1月1日時点で未解決）:** [Windows 10でのOCR失敗](https://github.com/ahatem/QTranslate/issues/490)、[高速入力で文字が抜ける](https://github.com/ahatem/QTranslate/issues/487)。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**文章は選んだプラグインの送信先へ届きます。** クラウド翻訳は各事業者の条件で受け取ります。",
          "ローカルのOllamaやLM Studioのアドレスを使うと、リクエストは自分のPCかネットワーク内にとどまり、アカウントもAPIキーも不要だとプロジェクトは説明しています。自分で運用するLibreTranslateも別のローカル手段です。プラグインはローカル資源にアクセスするため、信頼できる提供元のファイルだけを追加してください。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "アプリや公式サイトのプライバシーポリシーは見つかりませんでした。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[STranslate](/ja/power-local-llm/stranslate-review)",
            "対応環境": "Windows",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "同じくプラグイン式で画面翻訳に対応、Windows専用"
          },
          {
            "アプリ": "[Easydict](/ja/power-local-llm/easydict-review)",
            "対応環境": "macOS",
            "価格／ライセンス": "無料／GPL-3.0",
            "主な違い": "OllamaやAppleのオフライン翻訳も使えるMac用の辞書・翻訳"
          },
          {
            "アプリ": "[LibreTranslate](/ja/power-local-llm/libretranslate-review)",
            "対応環境": "自己ホストサーバー",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "自分で運用する翻訳サーバー。QTranslateのサービスとしても使える"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "オリジナルのQTranslateですか？",
            "a": "いいえ。開発者は旧ソフトが放棄されたため一から作り直したと説明しています。"
          },
          {
            "q": "ローカルモデルは何を使えばよいですか？",
            "a": "手順書は入門用に`qwen2.5`を挙げ、小さいローカルモデルは大きなクラウドモデルより訳が弱いと述べています。"
          },
          {
            "q": "日本語の画面はありますか？",
            "a": "1.5.0には日本語を含む18の言語ファイルが同梱されています。"
          },
          {
            "q": "不具合はどこに報告しますか？",
            "a": "バージョンとOSを添えて[GitHub Issues](https://github.com/ahatem/QTranslate/issues)へ。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "QTranslateは、ホットキーのポップアップ翻訳が好きで、3つのデスクトップOSで翻訳エンジンを自分で選びたい人に向いています。初期設定の翻訳はオンラインサービスなので、機密文書を扱う前に切り替えてください。制限の厳しいWindowsでは、開発者がバージョン1.4.1について未署名と説明した起動ファイルが障害になる可能性があります。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[QTranslate公式サイト](https://qtranslate-app.web.app)：機能、プラグイン、ダウンロード（2026年12月25日確認）。",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate)：README、ライセンス、ソース（2026年12月25日確認）。",
          "[リリース1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0)：初期設定、ファイル、変更点（2026年9月29日公開）。",
          "[AI Services設定](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md)：ローカルサーバーの設定（2026年12月25日確認）。",
          "[Issue 242](https://github.com/ahatem/QTranslate/issues/242)と[Issue 232](https://github.com/ahatem/QTranslate/issues/232)：利用者報告と回答（2026年12月25日確認）。",
          "[Issue 490](https://github.com/ahatem/QTranslate/issues/490)と[Issue 487](https://github.com/ahatem/QTranslate/issues/487) — 利用者の報告。2027年1月1日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAI翻訳アプリ比較](/ja/power-local-llm/local-ai-translation-apps-compared)：翻訳ツールを並べて比較。",
          "[STranslateレビュー](/ja/power-local-llm/stranslate-review)：Windows向けのプラグイン式翻訳・OCR。",
          "[Easydictレビュー](/ja/power-local-llm/easydict-review)：macOS向けの翻訳と辞書。",
          "[LibreTranslateレビュー](/ja/power-local-llm/libretranslate-review)：自分で運用する翻訳サーバー。",
          "[ローカルLLMソフト一覧](/ja/directory)：ローカルAIツールの目録。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "QTranslate 评测：Ctrl+Q 翻译与本地 AI",
    "seoTitle": "QTranslate 评测：Ctrl+Q 翻译与本地 AI",
    "intro": "QTranslate 是一款免费开源的桌面工具，设有[官方网站](https://qtranslate-app.web.app)：在任意应用中选中文字，按 Ctrl+Q 即可查看译文。开发者称，它是为接替一款已停止维护的同名旧软件而重写的。本评测依据官网、代码仓库、版本说明和问题追踪页面。",
    "metaDescription": "QTranslate 评测：面向 Windows、macOS 和 Linux 的免费弹窗翻译工具，可并排比较多种翻译服务，也可通过 Ollama 使用本地 AI。",
    "twitterDescription": "QTranslate 评测：选中文字按 Ctrl+Q 即可翻译，支持经 Ollama 或 LM Studio 使用本地 AI。",
    "audience": "想用快捷键翻译、并清楚选中文字发往何处的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "QTranslate评测",
    "targetKeywords": [
      "QTranslate评测",
      "qtranslate下载",
      "qtranslate ollama",
      "qtranslate开源",
      "qtranslate mac",
      "qtranslate linux",
      "qtranslate本地翻译"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Mac"
    ],
    "leadAnswerBlock": "**QTranslate 可在任意应用中用 Ctrl+Q 翻译选中文字；据其 [README](https://github.com/ahatem/QTranslate)，配置本地 Ollama 或 LM Studio 服务器后，这些请求只留在本机或本地网络。** 它在 Windows、macOS 和 Linux 上免费。新安装默认使用 Google，处理私密内容前请先更换服务。",
    "quickAnswerTop": {
      "zh": {
        "question": "QTranslate 能用本地 AI 翻译吗？",
        "answer": "能，但需要先设置。把 AI Services 插件指向 Ollama 或 LM Studio，并将 AI 翻译器选为当前服务，也可以使用自建的 LibreTranslate 服务器。新安装默认使用 Google。",
        "bullets": [
          "1.5.0版于2026年9月29日发布。",
          "采用Mozilla Public License 2.0，免费。",
          "Windows包自带Java；macOS和Linux需要Java 17或更高版本。"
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
        "label": "安装 QTranslate 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "QTranslate 是什么？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 QTranslate",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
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
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "竞品与替代方案",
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
            "text": "QTranslate是一款免费桌面应用，用可替换的翻译服务翻译你选中的文字。"
          },
          {
            "type": "plain-terms",
            "text": "选中一句话，按一个键，译文就弹出来。这句话发给谁，取决于当前选用的服务。"
          }
        ],
        "items": [
          "维护情况：在开发分支上读到的最新代码改动为2026年12月12日，因此无需过时警告。",
          "本地AI：配置后可配合Ollama、LM Studio等兼容OpenAI接口的本地服务器使用。",
          "附加功能：屏幕OCR、DOCX/PDF/TXT/SRT/VTT文档翻译、词典和朗读。",
          "Windows提醒：有用户报告启动程序被智能应用控制拦截。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未经实机测试：本评测依据项目官网、代码仓库、版本说明和问题追踪页面。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 QTranslate 之前",
        "content": "**在选中任何敏感内容之前，先更换默认服务。**",
        "items": [
          "[1.5.0版本说明](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0)显示，全新安装的翻译和朗读默认为Google。OCR和拼写检查先用操作系统自带引擎，词典用Wiktionary。",
          "按[AI Services指南](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md)，本地AI需三步：启动Ollama或LM Studio，在插件中填入本地地址，再把AI翻译选为当前服务。插件自身的默认地址是在线服务OpenRouter。",
          "Windows提醒：有用户报告[智能应用控制拦截该应用](https://github.com/ahatem/QTranslate/issues/242)；开发者于2026年9月21日就1.4.1版写道，`QTranslate.exe`未做代码签名。阅读时该问题仍未关闭。",
          "杀毒软件：另一条[未关闭的报告](https://github.com/ahatem/QTranslate/issues/232)称Windows Defender删除了1.4.1版下载文件。请用每个版本发布的`SHA256SUMS.txt`核对文件。",
          "免密钥的服务包含非官方接口，项目说明这些接口可能变动或限流。请查看各服务商的条款。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "QTranslate 是什么？",
        "content": [
          "**QTranslate是一个小型桌面窗口加弹窗，把选中、输入或截图中的文字发给你指定的翻译服务。** 它可以用译文替换选中内容，也能显示回译，便于发现别扭的表达。",
          "翻译、OCR、语音、拼写检查和词典各是独立的插件文件。安装包内含Google、Bing、DeepL、Mozhi、MyMemory、Reverso、Yandex、LibreTranslate、System Services、AI Services、Wikimedia和CSV词典。对比布局可并排查看多个译文。开发者为Ahmed Hatem，另有其他贡献者。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从[官网](https://qtranslate-app.web.app)链接的项目发布页下载。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Windows 10及以上（x64）",
            "说明": "[QTranslate-1.5.0-windows-x64.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0)：解压后打开`QTranslate.exe`"
          },
          {
            "项目": "macOS和Linux",
            "说明": "[QTranslate-1.5.0.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0)：安装Java 17+后打开`QTranslate.jar`"
          },
          {
            "项目": "官网",
            "说明": "[qtranslate-app.web.app](https://qtranslate-app.web.app)"
          },
          {
            "项目": "源代码",
            "说明": "[ahatem/QTranslate](https://github.com/ahatem/QTranslate)，MPL-2.0"
          },
          {
            "项目": "价格",
            "说明": "免费；捐赠自愿"
          }
        ],
        "note": "本次查看版本：1.5.0。开发者在问题追踪中说明目前没有单独的安装程序。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 QTranslate",
        "content": [
          "**以下步骤依据 README 和 [AI Services 指南](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md)。**"
        ],
        "numberedItems": [
          "从发布页下载适合你系统的 1.5.0 版本；macOS 和 Linux 需先安装 Java 17 或更高版本。",
          "Windows 运行 `QTranslate.exe`，其他系统运行 `QTranslate.jar`。",
          "使用本地 AI：安装 Ollama 并执行 `ollama pull qwen2.5`。",
          "在 Settings、Plugins、AI Services 中将 Base URL 设为 `http://localhost:11434/v1`，API 密钥留空，并填写模型名称。",
          "点击 Test connection，再到 Settings、Services & Presets 中选择 AI 翻译器。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**项目列出了平台要求，但没有给出内存或显卡数值。**"
        ],
        "items": [
          "**Windows：** 10 或更高版本（64 位），自带 Java。不支持 Windows 7 和 8.1。",
          "**macOS 和 Linux：** Java 17 或更高版本；系统 OCR 和语音功能因平台而异。",
          "**本地模型：** 内存需求取决于模型大小。指南称 `qwen2.5` 可在普通硬件上运行。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**兼容 OpenAI 的本地服务器可用作翻译引擎，指南介绍了两种。**"
        ],
        "items": [
          "**Ollama：** `http://localhost:11434/v1`，建议从 `qwen2.5` 开始。",
          "**LM Studio：** `http://127.0.0.1:1234/v1`，模型名称以 LM Studio 显示为准。",
          "**截图：** 通过 AI 插件做 OCR 需要支持图像输入的模型。",
          "**质量：** 指南称小型本地模型译文较弱，怀疑设置出错前可先换更大的模型。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**阅读外文：** 在任意应用中选中文字并按 Ctrl+Q。",
          "**核对措辞：** 并排显示多个翻译结果，或回译成原文语言。",
          "**整份文件：** 可翻译 DOCX、PDF、TXT、SRT、VTT；项目称 PDF 版式只能尽力还原。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**本地服务器却提示“No API key set”。** 指南要求使用 `localhost`、`127.0.0.1` 或私有地址。",
          "**连接被拒绝。** 本地服务器未运行或端口不同。",
          "**本地模型读不出截图文字。** 纯文本模型无法做 OCR。",
          "**用户报告（2027 年 1 月 1 日仍未关闭）：** [Windows 10 上 OCR 失败](https://github.com/ahatem/QTranslate/issues/490)、[快速输入时丢字](https://github.com/ahatem/QTranslate/issues/487)。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**文字会发到所选插件指定的地方。** 云端翻译服务按其自身条款接收。",
          "项目称，使用本地Ollama或LM Studio地址时，请求留在你的电脑或网络内，无需账号或API密钥。自己运行的LibreTranslate服务器是另一条本地途径。插件可访问本地资源，只应添加可信发布者的文件。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "我们没有找到该应用或网站的隐私政策页面。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "运行平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[STranslate](/zh/power-local-llm/stranslate-review)",
            "运行平台": "Windows",
            "价格／许可证": "免费 / MIT",
            "主要区别": "同样的插件思路，支持截图翻译，仅Windows"
          },
          {
            "应用": "[Easydict](/zh/power-local-llm/easydict-review)",
            "运行平台": "macOS",
            "价格／许可证": "免费 / GPL-3.0",
            "主要区别": "Mac词典兼翻译，可用Ollama和苹果离线翻译"
          },
          {
            "应用": "[LibreTranslate](/zh/power-local-llm/libretranslate-review)",
            "运行平台": "自建服务器",
            "价格／许可证": "免费 / AGPL-3.0",
            "主要区别": "自己托管的翻译服务器，QTranslate可作为服务调用"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "这是原版QTranslate吗？",
            "a": "不是。开发者称旧软件已停止维护，本项目是从头重写。"
          },
          {
            "q": "本地用哪个模型？",
            "a": "指南建议先用`qwen2.5`，并指出小型本地模型的译文弱于大型托管模型。"
          },
          {
            "q": "有中文界面吗？",
            "a": "1.5.0版附带18个语言文件，包括简体和繁体中文。"
          },
          {
            "q": "在哪里报告问题？",
            "a": "到[GitHub Issues](https://github.com/ahatem/QTranslate/issues)提交，附上版本和系统。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "QTranslate 适合喜欢快捷键弹窗翻译、并想在三种桌面系统上自选翻译引擎的用户。默认翻译服务是在线服务，处理机密内容前请先更换。在管控严格的 Windows 电脑上，开发者称 1.4.1 版未做代码签名的启动程序可能无法运行。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[QTranslate官网](https://qtranslate-app.web.app)：功能、插件和下载，2026年12月25日查阅。",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate)：README、许可证和源码，2026年12月25日查阅。",
          "[1.5.0版本](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0)：默认设置、文件与变更，2026年9月29日发布。",
          "[AI Services设置](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md)：本地服务器配置，2026年12月25日查阅。",
          "[Issue 242](https://github.com/ahatem/QTranslate/issues/242)和[Issue 232](https://github.com/ahatem/QTranslate/issues/232)：用户报告与回复，2026年12月25日查阅。",
          "[Issue 490](https://github.com/ahatem/QTranslate/issues/490) 和 [Issue 487](https://github.com/ahatem/QTranslate/issues/487) —— 用户报告，2027 年 1 月 1 日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地AI翻译应用对比](/zh/power-local-llm/local-ai-translation-apps-compared)：多款翻译工具并列比较。",
          "[STranslate评测](/zh/power-local-llm/stranslate-review)：Windows插件式翻译与OCR。",
          "[Easydict评测](/zh/power-local-llm/easydict-review)：macOS翻译与词典。",
          "[LibreTranslate评测](/zh/power-local-llm/libretranslate-review)：自建翻译服务器。",
          "[本地LLM软件目录](/zh/directory)：本地AI工具大全。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "QTranslate مراجعة: ترجمة بـ Ctrl+Q مع ذكاء محلي",
    "seoTitle": "QTranslate مراجعة: ترجمة بـ Ctrl+Q مع ذكاء محلي",
    "intro": "QTranslate أداة سطح مكتب مجانية ومفتوحة المصدر لها [موقع رسمي](https://qtranslate-app.web.app): حدد نصاً في أي تطبيق واضغط Ctrl+Q لتقرأ الترجمة. يقول مطوّرها إنه أعاد بناءها خلفاً لبرنامج أقدم بالاسم نفسه كان قد أُهمل. تستند هذه المراجعة إلى الموقع والمستودع وملاحظات الإصدار وسجل المشكلات.",
    "metaDescription": "مراجعة QTranslate: مترجم منبثق مجاني لأنظمة Windows وmacOS وLinux. قارن بين خدمات الترجمة جنباً إلى جنب أو استخدم ذكاءً محلياً عبر Ollama.",
    "twitterDescription": "QTranslate: حدد النص واضغط Ctrl+Q للترجمة، مع ذكاء محلي عبر Ollama أو LM Studio.",
    "audience": "من يريد الترجمة باختصار لوحة المفاتيح ومعرفة وجهة النص المحدد.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة QTranslate",
    "targetKeywords": [
      "مراجعة QTranslate",
      "تحميل qtranslate",
      "qtranslate ollama",
      "qtranslate مفتوح المصدر",
      "qtranslate mac",
      "qtranslate linux",
      "ترجمة محلية qtranslate"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Mac"
    ],
    "leadAnswerBlock": "**يترجم QTranslate النص المحدد في أي تطبيق بالضغط على Ctrl+Q، ووفق [ملف README](https://github.com/ahatem/QTranslate) تبقى الطلبات على جهازك أو شبكتك عند استخدام خادم Ollama أو LM Studio محلي.** وهو مجاني على Windows وmacOS وLinux. التثبيت الجديد يستخدم Google، فبدّل الخدمة أولاً إن كان النص خاصاً.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يترجم QTranslate بالذكاء الاصطناعي المحلي؟",
        "answer": "نعم بعد الإعداد. وجّه إضافة AI Services إلى Ollama أو LM Studio واختر مترجم الذكاء الاصطناعي خدمةً مستخدمة، أو استخدم خادم LibreTranslate تستضيفه بنفسك. التثبيت الجديد يستخدم Google.",
        "bullets": [
          "الإصدار 1.5.0 نُشر في 29 سبتمبر 2026.",
          "مجاني برخصة Mozilla Public License 2.0.",
          "حزمة Windows تضم Java، ويحتاج macOS وLinux إلى Java 17 أو أحدث."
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
        "label": "قبل تثبيت QTranslate",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو QTranslate؟",
        "anchor": "what-is"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيفية إعداد QTranslate",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "QTranslate تطبيق سطح مكتب مجاني يترجم النص المحدد بخدمات ترجمة قابلة للتبديل."
          },
          {
            "type": "plain-terms",
            "text": "تحدد جملة وتضغط زرًا فتظهر الترجمة، ومن يستلم الجملة يتوقف على الخدمة المختارة."
          }
        ],
        "items": [
          "الصيانة: أحدث تغيير برمجي قرأناه في فرع التطوير مؤرخ في 12 ديسمبر 2026، فلا تحذير من الإهمال.",
          "الذكاء المحلي: يعمل بعد الضبط مع خادم محلي متوافق مع OpenAI مثل Ollama أو LM Studio.",
          "إضافات: OCR للشاشة وترجمة مستندات DOCX وPDF وTXT وSRT وVTT وقاموس وقراءة صوتية.",
          "تنبيه Windows: أُبلغ عن حظر Smart App Control لملف التشغيل."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يُختبر عملياً: تستند هذه المراجعة إلى موقع المشروع ومستودعه وملاحظات الإصدار وسجل المشكلات."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت QTranslate",
        "content": "**غيّر الخدمة الافتراضية قبل تحديد أي محتوى خاص.**",
        "items": [
          "تذكر [ملاحظات الإصدار 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) أن التثبيت الجديد يستخدم Google للترجمة والنطق، ويبدأ OCR والتدقيق الإملائي بمحركات نظامك، والقاموس بـ Wiktionary.",
          "يتطلب الذكاء المحلي ثلاث خطوات وفق [دليل AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md): شغّل Ollama أو LM Studio، وأدخل عنوانه المحلي في الإضافة، ثم اختر مترجم الذكاء الاصطناعي خدمةً نشطة. العنوان الافتراضي للإضافة هو OpenRouter، وهي خدمة على الإنترنت.",
          "تحذير Windows: أبلغ مستخدم أن [Smart App Control يحظر التطبيق](https://github.com/ahatem/QTranslate/issues/242)، وكتب المطور في 21 سبتمبر 2026 عن الإصدار 1.4.1 أن `QTranslate.exe` غير موقّع. كان البلاغ لا يزال مفتوحًا عند قراءته.",
          "مضاد الفيروسات: يقول [بلاغ مفتوح آخر](https://github.com/ahatem/QTranslate/issues/232) إن Windows Defender حذف تنزيلًا للإصدار 1.4.1. قارن ملفك بملف `SHA256SUMS.txt` المنشور مع كل إصدار.",
          "تشمل الخدمات التي لا تحتاج مفتاحًا نقاط وصول غير رسمية يقول المشروع إنها قد تتغير أو تُقيَّد. راجع شروط كل مزوّد."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو QTranslate؟",
        "content": [
          "**QTranslate نافذة سطح مكتب صغيرة ومربع منبثق يرسلان النص المحدد أو المكتوب أو المصوَّر من الشاشة إلى خدمة الترجمة التي تختارها.** ويمكنه استبدال التحديد بالترجمة وعرض ترجمة عكسية لكشف الصياغات الغريبة.",
          "الترجمة وOCR والنطق والتدقيق والقواميس ملفات إضافات مستقلة. تتضمن الحزم Google وBing وDeepL وMozhi وMyMemory وReverso وYandex وLibreTranslate وSystem Services وAI Services وWikimedia وقاموس CSV. ويعرض تخطيط المقارنة عدة ترجمات جنبًا إلى جنب. المطور Ahmed Hatem مع مساهمات من آخرين."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**نزّل QTranslate من إصدارات المشروع المرتبطة في [موقعه](https://qtranslate-app.web.app).**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "Windows 10 أو أحدث (x64)",
            "التفاصيل": "[QTranslate-1.5.0-windows-x64.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0): فك الضغط وافتح `QTranslate.exe`"
          },
          {
            "البند": "macOS وLinux",
            "التفاصيل": "[QTranslate-1.5.0.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0): ثبّت Java 17+ ثم افتح `QTranslate.jar`"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[qtranslate-app.web.app](https://qtranslate-app.web.app)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[ahatem/QTranslate](https://github.com/ahatem/QTranslate)، MPL-2.0"
          },
          {
            "البند": "السعر",
            "التفاصيل": "مجاني؛ التبرع اختياري"
          }
        ],
        "note": "الإصدار المراجَع: 1.5.0. لا يتوفر مثبّت منفصل كما يذكر المطور في متتبّع المشكلات."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية إعداد QTranslate",
        "content": [
          "**تتبع هذه الخطوات ملف README و[دليل AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md).**"
        ],
        "numberedItems": [
          "نزّل حزمة 1.5.0 المناسبة لنظامك من صفحة الإصدارات، وثبّت أولاً Java 17 أو أحدث على macOS وLinux.",
          "شغّل `QTranslate.exe` على Windows أو `QTranslate.jar` على غيره.",
          "للذكاء المحلي ثبّت Ollama ونفّذ `ollama pull qwen2.5`.",
          "في Settings ثم Plugins ثم AI Services اضبط Base URL على `http://localhost:11434/v1` واترك مفتاح API فارغاً وأدخل اسم النموذج.",
          "اضغط Test connection ثم اختر مترجم الذكاء الاصطناعي في Settings ثم Services & Presets."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**يذكر المشروع متطلبات الأنظمة دون أرقام للذاكرة أو بطاقة الرسومات.**"
        ],
        "items": [
          "**Windows:** الإصدار 10 أو أحدث (64 بت) وJava مضمّنة. لا يُدعم Windows 7 و8.1.",
          "**macOS وLinux:** ‏Java 17 أو أحدث، وتختلف وظائف التعرف الضوئي والنطق في النظام حسب المنصة.",
          "**النموذج المحلي:** حجمه يحدد الذاكرة المطلوبة. يقول الدليل إن `qwen2.5` يعمل على عتاد متواضع."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**يمكن لخادم محلي متوافق مع OpenAI أن يتولى الترجمة، والدليل يشرح خادمين.**"
        ],
        "items": [
          "**Ollama:** ‏`http://localhost:11434/v1` ويُقترح البدء بالنموذج `qwen2.5`.",
          "**LM Studio:** ‏`http://127.0.0.1:1234/v1` مع اسم النموذج الذي يعرضه LM Studio.",
          "**لقطات الشاشة:** يحتاج التعرف الضوئي عبر إضافة الذكاء الاصطناعي إلى نموذج يقبل الصور.",
          "**الجودة:** يذكر الدليل أن النماذج المحلية الصغيرة أضعف ترجمةً، فجرّب نموذجاً أكبر قبل الشك في الإعداد."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**قراءة نص أجنبي:** حدده في أي تطبيق واضغط Ctrl+Q.",
          "**مراجعة الصياغة:** اعرض عدة مترجمين جنباً إلى جنب أو أعد الترجمة إلى لغة المصدر.",
          "**ملفات كاملة:** ترجم ملفات DOCX وPDF وTXT وSRT وVTT، ويقول المشروع إن تنسيق PDF يُعاد بناؤه قدر الإمكان."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**ظهور «No API key set» مع خادم محلي.** يطلب الدليل استخدام `localhost` أو `127.0.0.1` أو عنوان خاص.",
          "**رفض الاتصال.** الخادم المحلي لا يعمل أو يستخدم منفذاً آخر.",
          "**النموذج المحلي لا يقرأ نص اللقطة.** النموذج النصي فقط لا يجري التعرف الضوئي.",
          "**بلاغات مستخدمين مفتوحة في 1 يناير 2027:** [تعطل التعرف الضوئي على Windows 10](https://github.com/ahatem/QTranslate/issues/490) و[سقوط أحرف عند الكتابة السريعة](https://github.com/ahatem/QTranslate/issues/487)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يذهب نصك حيث ترسله الإضافة المختارة.** يستلمه المترجم السحابي وفق شروط مزوّده.",
          "مع عنوان Ollama أو LM Studio محلي يقول المشروع إن الطلبات تبقى في جهازك أو شبكتك دون حساب أو مفتاح API. وخادم LibreTranslate الذي تشغّله هو الطريق المحلي الآخر. للإضافات وصول إلى الموارد المحلية، فلا تضف إلا ملفات ناشرين تثق بهم."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نعثر على صفحة سياسة خصوصية للتطبيق أو الموقع."
          }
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[STranslate](/ar/power-local-llm/stranslate-review)",
            "يعمل على": "Windows",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "فكرة الإضافات نفسها مع ترجمة لقطات الشاشة، على Windows فقط"
          },
          {
            "التطبيق": "[Easydict](/ar/power-local-llm/easydict-review)",
            "يعمل على": "macOS",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الأساسي": "قاموس ومترجم لنظام Mac مع Ollama وترجمة Apple دون اتصال"
          },
          {
            "التطبيق": "[LibreTranslate](/ar/power-local-llm/libretranslate-review)",
            "يعمل على": "خادم ذاتي الاستضافة",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "خادم ترجمة تستضيفه بنفسك ويمكن لـ QTranslate استخدامه"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل هذا هو QTranslate الأصلي؟",
            "a": "لا. يقول المطور إن البرنامج القديم تُرك وإن هذا إعادة كتابة من الصفر."
          },
          {
            "q": "أي نموذج محلي أستخدم؟",
            "a": "يقترح الدليل `qwen2.5` للبداية وينبّه إلى أن النموذج المحلي الصغير يترجم أضعف من نموذج كبير مستضاف."
          },
          {
            "q": "هل توجد واجهة عربية؟",
            "a": "يشحن الإصدار 1.5.0 بثمانية عشر ملف لغة منها العربية، ويصف المشروع دعم تخطيط RTL."
          },
          {
            "q": "كيف أبلّغ عن خلل؟",
            "a": "عبر [مشكلات GitHub](https://github.com/ahatem/QTranslate/issues) مع ذكر الإصدار ونظام التشغيل."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب QTranslate من يحب المترجم المنبثق باختصار لوحة المفاتيح ويريد اختيار محركاته على ثلاثة أنظمة سطح مكتب. المترجم الافتراضي خدمة عبر الإنترنت، فبدّله قبل التعامل مع نص سري. وعلى أجهزة Windows المقيّدة قد يشكّل ملف التشغيل الذي وصفه المطوّر بأنه غير موقّع في الإصدار 1.4.1 عائقاً."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع QTranslate](https://qtranslate-app.web.app) — الميزات والإضافات والتنزيلات، اطُّلع عليه في 25 ديسمبر 2026.",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate) — README والرخصة والشيفرة، اطُّلع عليها في 25 ديسمبر 2026.",
          "[الإصدار 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) — الإعدادات الافتراضية والملفات والتغييرات، نُشر في 29 سبتمبر 2026.",
          "[دليل AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) — إعداد الخادم المحلي، اطُّلع عليه في 25 ديسمبر 2026.",
          "[البلاغ 242](https://github.com/ahatem/QTranslate/issues/242) و[البلاغ 232](https://github.com/ahatem/QTranslate/issues/232) — بلاغات المستخدمين والردود، اطُّلع عليها في 25 ديسمبر 2026.",
          "[البلاغ 490](https://github.com/ahatem/QTranslate/issues/490) و[البلاغ 487](https://github.com/ahatem/QTranslate/issues/487) — بلاغات مستخدمين، قُرئت في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[مقارنة تطبيقات الترجمة بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-ai-translation-apps-compared) — الأدوات جنبًا إلى جنب.",
          "[مراجعة STranslate](/ar/power-local-llm/stranslate-review) — ترجمة وOCR بالإضافات على Windows.",
          "[مراجعة Easydict](/ar/power-local-llm/easydict-review) — مترجم وقاموس لنظام macOS.",
          "[مراجعة LibreTranslate](/ar/power-local-llm/libretranslate-review) — خادم ترجمة تستضيفه.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "QTranslate(Q번역) 리뷰: Ctrl+Q 번역과 로컬 AI",
    "seoTitle": "QTranslate(Q번역) 리뷰: Ctrl+Q 번역과 로컬 AI",
    "intro": "QTranslate는 [공식 웹사이트](https://qtranslate-app.web.app)를 둔 무료 오픈소스 데스크톱 도구입니다. 어떤 앱에서든 텍스트를 선택하고 Ctrl+Q를 누르면 번역이 나타납니다. 개발자는 방치된 같은 이름의 옛 프로그램을 잇기 위해 새로 만들었다고 밝힙니다. 이 리뷰는 웹사이트, 저장소, 릴리스 노트, 이슈 트래커를 바탕으로 합니다.",
    "metaDescription": "QTranslate(Q번역) 리뷰: Windows, macOS, Linux용 무료 팝업 번역기. 여러 번역 서비스를 나란히 비교하거나 Ollama로 로컬 AI를 씁니다.",
    "twitterDescription": "QTranslate 리뷰: 텍스트를 선택하고 Ctrl+Q로 번역. Ollama, LM Studio로 로컬 AI도 사용.",
    "audience": "단축키로 번역하면서 선택한 글이 어디로 전송되는지 알아야 하는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "QTranslate 리뷰",
    "targetKeywords": [
      "QTranslate 리뷰",
      "qtranslate 다운로드",
      "qtranslate ollama",
      "qtranslate 오픈소스",
      "qtranslate mac",
      "qtranslate linux",
      "qtranslate 로컬 번역"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "Windows PC",
      "Mac"
    ],
    "leadAnswerBlock": "**QTranslate는 어느 앱에서든 선택한 텍스트를 Ctrl+Q로 번역하며, [README](https://github.com/ahatem/QTranslate)에 따르면 로컬 Ollama나 LM Studio 서버를 쓰면 요청이 내 컴퓨터나 내부 네트워크에 머뭅니다.** Windows, macOS, Linux에서 무료입니다. 새로 설치하면 Google을 쓰므로 민감한 글은 먼저 서비스를 바꾸세요.",
    "quickAnswerTop": {
      "ko": {
        "question": "QTranslate는 로컬 AI로 번역할 수 있나요?",
        "answer": "네, 설정하면 됩니다. AI Services 플러그인을 Ollama나 LM Studio에 연결하고 AI 번역기를 사용 서비스로 선택하거나, 직접 운영하는 LibreTranslate 서버를 씁니다. 새로 설치하면 Google을 사용합니다.",
        "bullets": [
          "1.5.0 버전은 2026년 9월 29일에 공개되었습니다.",
          "Mozilla Public License 2.0의 무료 소프트웨어입니다.",
          "Windows 패키지는 Java를 포함하며 macOS와 Linux는 Java 17 이상이 필요합니다."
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
        "label": "QTranslate 설치 전 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "QTranslate(이)란?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "QTranslate 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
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
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "QTranslate는 선택한 글을 교체 가능한 번역 서비스로 옮기는 무료 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "문장을 선택하고 키를 누르면 번역이 뜹니다. 그 문장을 받는 곳은 선택한 서비스에 따라 달라집니다."
          }
        ],
        "items": [
          "유지 관리: 개발 브랜치에서 확인한 최신 코드 변경은 2026년 12월 12일이므로 방치 경고는 해당하지 않습니다.",
          "로컬 AI: 설정하면 Ollama, LM Studio 같은 OpenAI 호환 로컬 서버와 작동합니다.",
          "부가 기능: 화면 OCR, DOCX·PDF·TXT·SRT·VTT 문서 번역, 사전, 읽어주기.",
          "Windows 주의: Smart App Control이 실행 파일을 차단했다는 보고가 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 사용해 보고 쓴 글이 아닙니다. 프로젝트 웹사이트, 저장소, 릴리스 노트, 이슈 트래커를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "QTranslate 설치 전 확인할 점",
        "content": "**민감한 내용을 선택하기 전에 기본 서비스를 바꾸십시오.**",
        "items": [
          "[1.5.0 릴리스 노트](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0)에 따르면 새 설치의 번역과 음성 읽기는 Google입니다. OCR과 맞춤법 검사는 운영체제 엔진으로, 사전은 Wiktionary로 시작합니다.",
          "[AI Services 안내서](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md)에 따르면 로컬 AI는 세 단계가 필요합니다. Ollama나 LM Studio를 실행하고, 로컬 주소를 플러그인에 입력한 뒤, AI 번역기를 사용 서비스로 선택합니다. 플러그인의 기본 주소는 온라인 서비스인 OpenRouter입니다.",
          "Windows 경고: [Smart App Control이 앱을 차단한다](https://github.com/ahatem/QTranslate/issues/242)는 사용자 보고가 있으며, 개발자는 2026년 9월 21일에 1.4.1의 `QTranslate.exe`가 코드 서명되지 않았다고 밝혔습니다. 확인 시점에 해당 보고는 열려 있었습니다.",
          "백신: Windows Defender가 1.4.1 다운로드 파일을 삭제했다는 [미해결 보고](https://github.com/ahatem/QTranslate/issues/232)도 있습니다. 각 릴리스의 `SHA256SUMS.txt`와 파일을 대조하십시오.",
          "키가 필요 없는 서비스에는 비공식 엔드포인트가 포함되며, 프로젝트는 변경되거나 제한될 수 있다고 안내합니다. 각 제공업체의 약관을 확인하십시오."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "QTranslate(이)란?",
        "content": [
          "**QTranslate는 선택하거나 입력하거나 화면에서 캡처한 글을 원하는 번역 서비스로 보내는 작은 데스크톱 창과 팝업입니다.** 선택 영역을 번역문으로 바꾸거나 역번역을 보여 어색한 표현을 확인할 수 있습니다.",
          "번역, OCR, 음성, 맞춤법 검사, 사전은 각각 별도의 플러그인 파일입니다. 패키지에는 Google, Bing, DeepL, Mozhi, MyMemory, Reverso, Yandex, LibreTranslate, System Services, AI Services, Wikimedia, CSV 사전이 포함됩니다. 비교 레이아웃은 여러 번역을 나란히 보여 줍니다. 개발자는 Ahmed Hatem이며 다른 기여자도 참여합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**[웹사이트](https://qtranslate-app.web.app)에 연결된 프로젝트 릴리스에서 내려받습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Windows 10 이상(x64)",
            "내용": "[QTranslate-1.5.0-windows-x64.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0): 압축을 풀고 `QTranslate.exe` 실행"
          },
          {
            "항목": "macOS 및 Linux",
            "내용": "[QTranslate-1.5.0.zip](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0): Java 17+ 설치 후 `QTranslate.jar` 열기"
          },
          {
            "항목": "웹사이트",
            "내용": "[qtranslate-app.web.app](https://qtranslate-app.web.app)"
          },
          {
            "항목": "소스 코드",
            "내용": "[ahatem/QTranslate](https://github.com/ahatem/QTranslate), MPL-2.0"
          },
          {
            "항목": "가격",
            "내용": "무료, 후원은 선택"
          }
        ],
        "note": "검토한 버전: 1.5.0. 개발자는 이슈 트래커에서 별도 설치 프로그램이 없다고 밝혔습니다."
      },
      "setup": {
        "id": "setup",
        "title": "QTranslate 설정 방법",
        "content": [
          "**README와 [AI Services 안내서](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md)를 따른 순서입니다.**"
        ],
        "numberedItems": [
          "릴리스 페이지에서 운영체제에 맞는 1.5.0 패키지를 받습니다. macOS와 Linux는 Java 17 이상을 먼저 설치합니다.",
          "Windows에서는 `QTranslate.exe`, 그 외에는 `QTranslate.jar`를 실행합니다.",
          "로컬 AI를 쓰려면 Ollama를 설치하고 `ollama pull qwen2.5`를 실행합니다.",
          "Settings, Plugins, AI Services에서 Base URL을 `http://localhost:11434/v1`로 지정하고 API 키는 비운 뒤 모델 이름을 입력합니다.",
          "Test connection을 누른 다음 Settings, Services & Presets에서 AI 번역기를 선택합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**플랫폼 조건은 공개돼 있지만 RAM이나 GPU 수치는 없습니다.**"
        ],
        "items": [
          "**Windows:** 10 이상 64비트, Java 포함. Windows 7과 8.1은 지원하지 않습니다.",
          "**macOS, Linux:** Java 17 이상. 시스템 OCR과 음성 기능은 플랫폼마다 다릅니다.",
          "**로컬 모델:** 필요한 메모리는 모델 크기에 달려 있습니다. 안내서는 `qwen2.5`가 소박한 사양에서도 돈다고 설명합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**OpenAI 호환 로컬 서버를 번역 엔진으로 쓸 수 있고, 안내서는 두 가지를 설명합니다.**"
        ],
        "items": [
          "**Ollama:** `http://localhost:11434/v1`, 시작 모델로 `qwen2.5`를 권합니다.",
          "**LM Studio:** `http://127.0.0.1:1234/v1`, 모델 이름은 LM Studio에 표시된 대로 입력합니다.",
          "**스크린샷:** AI 플러그인으로 OCR을 하려면 이미지 입력을 지원하는 모델이 필요합니다.",
          "**품질:** 작은 로컬 모델은 번역이 약하다고 안내서는 말합니다. 설정을 의심하기 전에 더 큰 모델을 써 보세요."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**외국어 읽기:** 아무 앱에서나 선택하고 Ctrl+Q를 누릅니다.",
          "**표현 확인:** 여러 번역기를 나란히 보거나 원문 언어로 다시 번역합니다.",
          "**파일 전체:** DOCX, PDF, TXT, SRT, VTT를 번역합니다. PDF 레이아웃은 가능한 범위에서 복원한다고 합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**로컬 서버인데 “No API key set”.** `localhost`, `127.0.0.1` 또는 사설 주소를 쓰라고 안내합니다.",
          "**연결 거부.** 로컬 서버가 꺼져 있거나 포트가 다릅니다.",
          "**로컬 모델이 스크린샷 글자를 못 읽음.** 텍스트 전용 모델은 OCR을 할 수 없습니다.",
          "**사용자 보고(2027년 1월 1일 기준 미해결):** [Windows 10에서 OCR 실패](https://github.com/ahatem/QTranslate/issues/490), [빠르게 입력할 때 글자 누락](https://github.com/ahatem/QTranslate/issues/487)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**글은 선택한 플러그인이 보내는 곳으로 전달됩니다.** 클라우드 번역기는 해당 업체의 약관에 따라 받습니다.",
          "프로젝트에 따르면 로컬 Ollama나 LM Studio 주소를 쓰면 요청이 사용자의 PC나 네트워크 안에 머물며 계정이나 API 키가 필요 없습니다. 직접 운영하는 LibreTranslate 서버가 또 다른 로컬 방법입니다. 플러그인은 로컬 자원에 접근하므로 신뢰하는 배포자의 파일만 추가하십시오."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "앱이나 웹사이트의 개인정보 처리방침 페이지는 찾지 못했습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "지원 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[STranslate](/ko/power-local-llm/stranslate-review)",
            "지원 환경": "Windows",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "플러그인 방식이 비슷하고 스크린샷 번역을 지원하며 Windows 전용"
          },
          {
            "앱": "[Easydict](/ko/power-local-llm/easydict-review)",
            "지원 환경": "macOS",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "Ollama와 Apple 오프라인 번역을 쓸 수 있는 Mac용 사전 겸 번역기"
          },
          {
            "앱": "[LibreTranslate](/ko/power-local-llm/libretranslate-review)",
            "지원 환경": "자체 호스팅 서버",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "직접 운영하는 번역 서버이며 QTranslate의 서비스로 쓸 수 있음"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "원래의 QTranslate입니까?",
            "a": "아닙니다. 개발자는 옛 프로그램이 방치되어 처음부터 다시 작성했다고 설명합니다."
          },
          {
            "q": "어떤 로컬 모델을 써야 합니까?",
            "a": "안내서는 `qwen2.5`를 시작점으로 제안하며, 작은 로컬 모델은 큰 호스팅 모델보다 번역이 약하다고 설명합니다."
          },
          {
            "q": "한국어 화면이 있습니까?",
            "a": "1.5.0에서 한국어가 추가되어 18개 언어 파일 중 하나로 제공됩니다."
          },
          {
            "q": "버그는 어디에 신고합니까?",
            "a": "버전과 운영체제를 적어 [GitHub Issues](https://github.com/ahatem/QTranslate/issues)에 올립니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "QTranslate는 단축키 팝업 번역을 좋아하고 세 가지 데스크톱 운영체제에서 엔진을 직접 고르려는 사람에게 맞습니다. 기본 번역기는 온라인 서비스이므로 기밀 글을 다루기 전에 바꾸세요. 제한이 엄격한 Windows PC에서는 개발자가 1.4.1 버전 기준 서명되지 않았다고 설명한 실행 파일이 걸림돌이 될 수 있습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[QTranslate 웹사이트](https://qtranslate-app.web.app) — 기능, 플러그인, 다운로드, 2026년 12월 25일 확인.",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate) — README, 라이선스, 소스, 2026년 12월 25일 확인.",
          "[1.5.0 릴리스](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) — 기본 설정, 파일, 변경 사항, 2026년 9월 29일 공개.",
          "[AI Services 설정](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) — 로컬 서버 구성, 2026년 12월 25일 확인.",
          "[이슈 242](https://github.com/ahatem/QTranslate/issues/242)와 [이슈 232](https://github.com/ahatem/QTranslate/issues/232) — 사용자 보고와 답변, 2026년 12월 25일 확인.",
          "[이슈 490](https://github.com/ahatem/QTranslate/issues/490), [이슈 487](https://github.com/ahatem/QTranslate/issues/487) — 사용자 보고, 2027년 1월 1일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 번역 앱 비교](/ko/power-local-llm/local-ai-translation-apps-compared) — 번역 도구를 나란히 비교.",
          "[STranslate 리뷰](/ko/power-local-llm/stranslate-review) — Windows용 플러그인 번역과 OCR.",
          "[Easydict 리뷰](/ko/power-local-llm/easydict-review) — macOS용 번역기 겸 사전.",
          "[LibreTranslate 리뷰](/ko/power-local-llm/libretranslate-review) — 직접 운영하는 번역 서버.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록."
        ]
      }
    }
  }
}
