// QTranslate Review: desktop translation tool with service plugins
// Slug: qtranslate-review
// Sources (all read 2026-12-25, no hands-on testing): qtranslate-app.web.app, github.com/ahatem/QTranslate (README, wiki/AI-Services.md, NOTICE.md,
// release v1.5.0 of 2026-09-29, issues 232 and 242, commits up to 2026-12-12). HQ: no privacy policy or imprint found -> no flag.
// Free, no prices. No pictures (owner rule 2026-12-25).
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
    "title": "QTranslate Review: Google Is the Default, Not Local AI",
    "seoTitle": "QTranslate Review: Google Is the Default, Not Local AI",
    "intro": "QTranslate is a free, open-source desktop tool with its own [official website](https://qtranslate-app.web.app): select text in any application, press Ctrl+Q and read the translation. Its developer says it was rebuilt as a successor to an older program of the same name that had been abandoned. This review is based on the website, the repository and the release notes, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "QTranslate review: free desktop translator for Windows, macOS and Linux. Which service gets your text by default, and how to switch to local AI.",
    "twitterDescription": "QTranslate review: a free pop-up translator. Google is the default, so set up a local server first if text must stay on your computer.",
    "audience": "People who want a hotkey translator on the desktop and need to know where the selected text goes.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "originalSource": "https://qtranslate-app.web.app/",
    "nugget": {
      "angle": "Google is the default",
      "fact": "According to the 1.5.0 release notes, a fresh install uses Google as translator and text-to-speech; local AI translation needs you to point the AI Services plugin at a local server.",
      "sourceUrl": "https://github.com/ahatem/QTranslate/releases/tag/v1.5.0",
      "readDate": "2026-12-25"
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
    "leadAnswerBlock": "**QTranslate is a free pop-up translator for Windows, macOS and Linux that works through plugins.** **In a new install, the text you translate goes to Google; translation by local AI works only after you set up a local server.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does QTranslate translate offline out of the box?",
        "answer": "No. The release notes name Google as the default translator. For local translation you point the AI Services plugin at Ollama or LM Studio, or use a LibreTranslate server you host.",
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
            "text": "Based on the project website, repository and release notes, read on 25 December 2026. Translation quality was not tested."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install QTranslate",
        "content": "**Change the default service before you select anything private.**",
        "items": [
          "Not said up front: the [1.5.0 release notes](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) list Google for translation and text-to-speech on a fresh install. OCR and spell checking start on your operating system's own engines, and the dictionary on Wiktionary.",
          "Local AI takes three steps per the [AI Services guide](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md): run Ollama or LM Studio, enter its local address in the plugin, then select the AI translator as the service in use. The plugin's own default address is OpenRouter, an online service.",
          "Windows warning: a user reported that [Smart App Control blocks the app](https://github.com/ahatem/QTranslate/issues/242); on 21 September 2026 the developer wrote, about version 1.4.1, that `QTranslate.exe` was not code-signed. The report was still open when we read it.",
          "Antivirus: another [open report](https://github.com/ahatem/QTranslate/issues/232) says Windows Defender removed a 1.4.1 download. Compare your file with the `SHA256SUMS.txt` published with each release.",
          "Online services without a key include unofficial endpoints, which the project says may change or be rate-limited. Check each provider's terms."
        ],
        "note": "Points come from the project's own pages and from user reports, which are labelled as such. PromptQuorum tested none of them."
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
            "text": "We found no privacy policy page for the app or website, and we did not inspect network traffic."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Quality.** No translation or OCR accuracy test was run.",
          "**Hardware.** No memory or GPU requirement is published; a local model sets its own needs.",
          "**Network calls.** Update checks and other background connections were not observed.",
          "**Mac and Linux behavior.** The project says system OCR and speech availability varies by platform."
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
        ],
        "note": "Check current platforms and prices on each page; none was tested against QTranslate."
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
        "content": "QTranslate fits people who liked a hotkey pop-up translator and want to choose their own engines on any of three desktop systems. Its default translator is an online service, so switch it before handling confidential text. On a locked-down Windows machine, the launcher that the developer described as unsigned in version 1.4.1 may be an obstacle."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[QTranslate website](https://qtranslate-app.web.app) — features, plugins and downloads, checked 25 December 2026.",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate) — README, license and source, checked 25 December 2026.",
          "[Release 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) — defaults, assets and changes, published 29 September 2026.",
          "[AI Services setup](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) — local server configuration, checked 25 December 2026.",
          "[Issue 242](https://github.com/ahatem/QTranslate/issues/242) and [issue 232](https://github.com/ahatem/QTranslate/issues/232) — user reports and developer replies, checked 25 December 2026."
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
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "QTranslate Review: Google ist voreingestellt, nicht lokal",
    "seoTitle": "QTranslate Review: Google ist voreingestellt, nicht lokal",
    "intro": "QTranslate ist ein kostenloses Open-Source-Werkzeug für den Desktop mit eigener [offizieller Website](https://qtranslate-app.web.app): Text in einem beliebigen Programm markieren, Strg+Q drücken, Übersetzung lesen. Laut Entwickler wurde es als Nachfolger eines älteren, aufgegebenen Programms gleichen Namens neu geschrieben. Grundlage sind Website, Repository und Release-Notizen, gelesen am 25. Dezember 2026; PromptQuorum hat es weder installiert noch getestet.",
    "metaDescription": "QTranslate-Review: kostenloser Desktop-Übersetzer für Windows, macOS und Linux. Wohin Ihr Text standardmäßig geht und wie Sie lokale KI einrichten.",
    "twitterDescription": "QTranslate: kostenloser Pop-up-Übersetzer. Google ist voreingestellt, wer Text lokal halten will, muss zuerst einen lokalen Server einrichten.",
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
    "leadAnswerBlock": "**QTranslate ist ein kostenloser Pop-up-Übersetzer für Windows, macOS und Linux, der über Plugins arbeitet.** **In einer neuen Installation geht der zu übersetzende Text an Google; lokale KI übersetzt erst, nachdem Sie einen lokalen Server eingerichtet haben.**",
    "quickAnswerTop": {
      "de": {
        "question": "Übersetzt QTranslate ab Werk offline?",
        "answer": "Nein. Die Release-Notizen nennen Google als voreingestellten Übersetzer. Für lokale Übersetzung richten Sie das Plugin AI Services auf Ollama oder LM Studio aus oder nutzen einen selbst betriebenen LibreTranslate-Server.",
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
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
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
            "text": "Basiert auf Website, Repository und Release-Notizen, gelesen am 25. Dezember 2026. Die Übersetzungsqualität wurde nicht getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von QTranslate",
        "content": "**Stellen Sie den Standarddienst um, bevor Sie etwas Vertrauliches markieren.**",
        "items": [
          "Nicht vorab gesagt: Die [Release-Notizen zu 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) nennen für neue Installationen Google für Übersetzung und Sprachausgabe. OCR und Rechtschreibprüfung nutzen zunächst die Engines Ihres Betriebssystems, das Wörterbuch Wiktionary.",
          "Lokale KI braucht laut [Anleitung zu AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) drei Schritte: Ollama oder LM Studio starten, die lokale Adresse im Plugin eintragen und dann den KI-Übersetzer als aktiven Dienst wählen. Die Voreinstellung des Plugins ist OpenRouter, ein Onlinedienst.",
          "Windows-Warnung: Ein Nutzer meldete, dass [Smart App Control die App blockiert](https://github.com/ahatem/QTranslate/issues/242); der Entwickler schrieb am 21. September 2026 zu Version 1.4.1, `QTranslate.exe` sei nicht signiert. Die Meldung war beim Lesen noch offen.",
          "Virenschutz: Eine weitere [offene Meldung](https://github.com/ahatem/QTranslate/issues/232) besagt, dass Windows Defender einen Download der Version 1.4.1 entfernt hat. Vergleichen Sie Ihre Datei mit der `SHA256SUMS.txt` des jeweiligen Releases.",
          "Zu den Onlinediensten ohne Schlüssel gehören inoffizielle Endpunkte, die sich laut Projekt ändern oder drosseln können. Prüfen Sie die Bedingungen des jeweiligen Anbieters."
        ],
        "note": "Die Punkte stammen aus Projektseiten und aus Nutzermeldungen, die als solche gekennzeichnet sind. PromptQuorum hat nichts davon getestet."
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
            "text": "Eine Datenschutzerklärung zur App oder Website haben wir nicht gefunden; den Netzwerkverkehr haben wir nicht untersucht."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Qualität.** Keine Prüfung der Übersetzungs- oder OCR-Genauigkeit.",
          "**Hardware.** Keine Angaben zu Arbeitsspeicher oder GPU; ein lokales Modell bestimmt seinen Bedarf selbst.",
          "**Netzwerkzugriffe.** Update-Prüfungen und andere Verbindungen wurden nicht beobachtet.",
          "**Verhalten unter Mac und Linux.** Laut Projekt hängt die Verfügbarkeit von System-OCR und Sprachausgabe von der Plattform ab."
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
        ],
        "note": "Prüfen Sie Plattformen und Preise auf den jeweiligen Seiten; keines der Tools wurde gegen QTranslate getestet."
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
        "content": "QTranslate passt zu allen, die per Tastenkürzel übersetzen und ihre Engines selbst wählen wollen, auf drei Desktop-Systemen. Der voreingestellte Übersetzer ist ein Onlinedienst: Wechseln Sie ihn, bevor Sie Vertrauliches übersetzen. Auf streng abgesicherten Windows-Rechnern kann die Startdatei, die der Entwickler für 1.4.1 als unsigniert beschrieb, ein Hindernis sein."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[QTranslate-Website](https://qtranslate-app.web.app) — Funktionen, Plugins und Downloads, geprüft am 25. Dezember 2026.",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate) — README, Lizenz und Quellcode, geprüft am 25. Dezember 2026.",
          "[Release 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) — Voreinstellungen, Dateien und Änderungen, veröffentlicht am 29. September 2026.",
          "[Einrichtung AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) — lokale Serverkonfiguration, geprüft am 25. Dezember 2026.",
          "[Issue 242](https://github.com/ahatem/QTranslate/issues/242) und [Issue 232](https://github.com/ahatem/QTranslate/issues/232) — Nutzermeldungen und Antworten, geprüft am 25. Dezember 2026."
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Avis QTranslate : Google par défaut, pas l’IA locale",
    "seoTitle": "Avis QTranslate : Google par défaut, pas l’IA locale",
    "intro": "QTranslate est un outil de bureau gratuit et open source doté de son [site officiel](https://qtranslate-app.web.app) : sélectionnez du texte dans n’importe quelle application, faites Ctrl+Q et lisez la traduction. Selon son développeur, il a été réécrit pour succéder à un ancien logiciel abandonné du même nom. Cet avis s’appuie sur le site, le dépôt et les notes de version, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "Avis QTranslate : traducteur de bureau gratuit pour Windows, macOS et Linux. Où part votre texte par défaut et comment passer à l’IA locale.",
    "twitterDescription": "QTranslate : traducteur en fenêtre surgissante, gratuit. Google est le réglage par défaut ; configurez un serveur local pour garder votre texte chez vous.",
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
    "leadAnswerBlock": "**QTranslate est un traducteur gratuit à fenêtre surgissante pour Windows, macOS et Linux, fondé sur des plugins.** **Sur une installation neuve, le texte à traduire part chez Google ; l’IA locale ne traduit qu’après la mise en place d’un serveur local.**",
    "quickAnswerTop": {
      "fr": {
        "question": "QTranslate traduit-il hors ligne dès l’installation ?",
        "answer": "Non. Les notes de version désignent Google comme traducteur par défaut. Pour une traduction locale, orientez le plugin AI Services vers Ollama ou LM Studio, ou utilisez un serveur LibreTranslate que vous hébergez.",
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
        "label": "Circulation des données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Ce que nous n’avons pas pu vérifier",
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
            "text": "Fondé sur le site, le dépôt et les notes de version, lus le 25 décembre 2026. La qualité de traduction n’a pas été testée."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer QTranslate",
        "content": "**Changez le service par défaut avant de sélectionner un contenu confidentiel.**",
        "items": [
          "Pas dit d’emblée : les [notes de la version 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) indiquent Google pour la traduction et la synthèse vocale sur une installation neuve. L’OCR et la correction partent sur les moteurs de votre système, le dictionnaire sur Wiktionary.",
          "L’IA locale demande trois étapes selon le [guide AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) : lancer Ollama ou LM Studio, saisir son adresse locale dans le plugin, puis choisir le traducteur IA comme service actif. L’adresse par défaut du plugin est OpenRouter, un service en ligne.",
          "Alerte Windows : un utilisateur signale que [Smart App Control bloque l’application](https://github.com/ahatem/QTranslate/issues/242) ; le 21 septembre 2026, le développeur a écrit, au sujet de la 1.4.1, que `QTranslate.exe` n’était pas signé. Le signalement était encore ouvert à la lecture.",
          "Antivirus : un autre [signalement ouvert](https://github.com/ahatem/QTranslate/issues/232) indique que Windows Defender a supprimé un téléchargement de la 1.4.1. Comparez votre fichier avec le `SHA256SUMS.txt` publié avec chaque version.",
          "Parmi les services sans clé figurent des points d’accès non officiels, qui peuvent changer ou être limités selon le projet. Vérifiez les conditions de chaque fournisseur."
        ],
        "note": "Ces points viennent des pages du projet et de signalements d’utilisateurs, identifiés comme tels. PromptQuorum n’en a testé aucun."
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
            "text": "Nous n’avons pas trouvé de politique de confidentialité pour l’application ni le site, et nous n’avons pas inspecté le trafic réseau."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité.** Aucun test de précision de la traduction ou de l’OCR.",
          "**Matériel.** Aucune exigence de mémoire ou de GPU publiée ; un modèle local fixe ses propres besoins.",
          "**Connexions réseau.** Les vérifications de mise à jour et autres connexions n’ont pas été observées.",
          "**Comportement sous Mac et Linux.** Selon le projet, l’OCR et la voix du système varient d’une plateforme à l’autre."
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
        ],
        "note": "Vérifiez plateformes et prix sur chaque page ; aucun n’a été testé face à QTranslate."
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
        "content": "QTranslate convient à qui veut traduire avec un raccourci et choisir ses moteurs, sur trois systèmes de bureau. Son traducteur par défaut est un service en ligne : changez-le avant tout texte confidentiel. Sur un Windows verrouillé, le lanceur, décrit par le développeur comme non signé en 1.4.1, peut poser problème."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de QTranslate](https://qtranslate-app.web.app) — fonctions, plugins et téléchargements, consulté le 25 décembre 2026.",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate) — README, licence et code, consulté le 25 décembre 2026.",
          "[Version 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) — réglages par défaut, fichiers et changements, publiée le 29 septembre 2026.",
          "[Guide AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) — configuration d’un serveur local, consulté le 25 décembre 2026.",
          "[Issue 242](https://github.com/ahatem/QTranslate/issues/242) et [issue 232](https://github.com/ahatem/QTranslate/issues/232) — signalements et réponses, consultés le 25 décembre 2026."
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
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Análisis de QTranslate: Google por defecto, no IA local",
    "seoTitle": "Análisis de QTranslate: Google por defecto, no IA local",
    "intro": "QTranslate es una herramienta de escritorio gratuita y de código abierto con [sitio web oficial](https://qtranslate-app.web.app): seleccionas texto en cualquier aplicación, pulsas Ctrl+Q y lees la traducción. Según su desarrollador, se reescribió como sucesor de un programa antiguo y abandonado del mismo nombre. Este análisis se basa en el sitio, el repositorio y las notas de versión, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Análisis de QTranslate: traductor de escritorio gratis para Windows, macOS y Linux. Adónde va tu texto por defecto y cómo pasar a la IA local.",
    "twitterDescription": "QTranslate: traductor emergente gratuito. Google viene activado, así que configura antes un servidor local si el texto no debe salir de tu equipo.",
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
    "leadAnswerBlock": "**QTranslate es un traductor emergente gratuito para Windows, macOS y Linux basado en complementos.** **En una instalación nueva, el texto que traduces va a Google; la IA local solo traduce después de que configures un servidor local.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿QTranslate traduce sin conexión nada más instalarlo?",
        "answer": "No. Las notas de versión señalan a Google como traductor predeterminado. Para traducir en local, apunta el complemento AI Services a Ollama o LM Studio, o usa un servidor LibreTranslate propio.",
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
            "text": "Basado en el sitio, el repositorio y las notas de versión, leídos el 25 de diciembre de 2026. No se probó la calidad de traducción."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar QTranslate",
        "content": "**Cambia el servicio predeterminado antes de seleccionar algo privado.**",
        "items": [
          "No se dice de entrada: las [notas de la 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) indican Google para traducción y voz en una instalación nueva. El OCR y la ortografía arrancan con los motores de tu sistema, y el diccionario con Wiktionary.",
          "La IA local requiere tres pasos según la [guía de AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md): iniciar Ollama o LM Studio, escribir su dirección local en el complemento y elegir el traductor de IA como servicio activo. La dirección por defecto del complemento es OpenRouter, un servicio en línea.",
          "Aviso en Windows: un usuario informó de que [Smart App Control bloquea la app](https://github.com/ahatem/QTranslate/issues/242); el 21 de septiembre de 2026 el desarrollador escribió, sobre la 1.4.1, que `QTranslate.exe` no estaba firmado. El informe seguía abierto al leerlo.",
          "Antivirus: otro [informe abierto](https://github.com/ahatem/QTranslate/issues/232) dice que Windows Defender eliminó una descarga de la 1.4.1. Compara tu archivo con el `SHA256SUMS.txt` de cada versión.",
          "Entre los servicios sin clave hay puntos de acceso no oficiales que, según el proyecto, pueden cambiar o limitar el uso. Revisa las condiciones de cada proveedor."
        ],
        "note": "Los puntos proceden de las páginas del proyecto y de informes de usuarios, marcados como tales. PromptQuorum no probó ninguno."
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
            "text": "No encontramos política de privacidad de la app ni del sitio, y no inspeccionamos el tráfico de red."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad.** No se midió la precisión de la traducción ni del OCR.",
          "**Hardware.** No se publica requisito de memoria o GPU; un modelo local fija los suyos.",
          "**Conexiones.** No se observaron las comprobaciones de actualización ni otras conexiones.",
          "**Comportamiento en Mac y Linux.** Según el proyecto, el OCR y la voz del sistema varían según la plataforma."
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
        ],
        "note": "Comprueba plataformas y precios en cada página; ninguno se probó frente a QTranslate."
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
        "content": "QTranslate encaja con quien quiere traducir con un atajo y elegir sus motores en tres sistemas de escritorio. Su traductor predeterminado es un servicio en línea: cámbialo antes de tratar texto confidencial. En equipos Windows restringidos, el lanzador, que el desarrollador describió como sin firma en la 1.4.1, puede ser un obstáculo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de QTranslate](https://qtranslate-app.web.app) — funciones, complementos y descargas, consultado el 25 de diciembre de 2026.",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate) — README, licencia y código, consultado el 25 de diciembre de 2026.",
          "[Versión 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) — valores predeterminados, archivos y cambios, publicada el 29 de septiembre de 2026.",
          "[Guía de AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) — configuración de servidor local, consultada el 25 de diciembre de 2026.",
          "[Incidencia 242](https://github.com/ahatem/QTranslate/issues/242) e [incidencia 232](https://github.com/ahatem/QTranslate/issues/232) — informes y respuestas, consultados el 25 de diciembre de 2026."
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Análise do QTranslate: Google por padrão, não IA local",
    "seoTitle": "Análise do QTranslate: Google por padrão, não IA local",
    "intro": "O QTranslate é uma ferramenta de desktop gratuita e de código aberto com [site oficial](https://qtranslate-app.web.app): selecione um texto em qualquer aplicativo, pressione Ctrl+Q e leia a tradução. Segundo o desenvolvedor, ele foi reescrito como sucessor de um programa antigo e abandonado com o mesmo nome. Esta análise se baseia no site, no repositório e nas notas de versão, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem testou.",
    "metaDescription": "Análise do QTranslate: tradutor de desktop grátis para Windows, macOS e Linux. Para onde o seu texto vai por padrão e como passar a usar a IA local.",
    "twitterDescription": "QTranslate: tradutor pop-up gratuito. O Google vem ativado; configure antes um servidor local se o texto não puder sair do seu computador.",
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
    "leadAnswerBlock": "**O QTranslate é um tradutor pop-up gratuito para Windows, macOS e Linux baseado em plugins.** **Numa instalação nova, o texto que você traduz vai para o Google; a IA local só traduz depois que você configura um servidor local.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O QTranslate traduz offline logo após instalado?",
        "answer": "Não. As notas de versão indicam o Google como tradutor padrão. Para traduzir localmente, aponte o plugin AI Services para o Ollama ou o LM Studio, ou use um servidor LibreTranslate seu.",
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
            "text": "Baseado no site, no repositório e nas notas de versão, lidos em 25 de dezembro de 2026. A qualidade da tradução não foi testada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o QTranslate",
        "content": "**Troque o serviço padrão antes de selecionar algo confidencial.**",
        "items": [
          "Não é dito de cara: as [notas da versão 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) apontam o Google para tradução e voz numa instalação nova. OCR e ortografia começam com os motores do seu sistema, e o dicionário com o Wiktionary.",
          "A IA local exige três passos segundo o [guia do AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md): iniciar o Ollama ou o LM Studio, informar o endereço local no plugin e escolher o tradutor de IA como serviço ativo. O endereço padrão do plugin é o OpenRouter, um serviço online.",
          "Alerta no Windows: um usuário relatou que o [Smart App Control bloqueia o app](https://github.com/ahatem/QTranslate/issues/242); em 21 de setembro de 2026 o desenvolvedor escreveu, sobre a 1.4.1, que o `QTranslate.exe` não era assinado. O relato seguia aberto quando lemos.",
          "Antivírus: outro [relato aberto](https://github.com/ahatem/QTranslate/issues/232) diz que o Windows Defender apagou um download da 1.4.1. Compare seu arquivo com o `SHA256SUMS.txt` de cada versão.",
          "Entre os serviços sem chave há endpoints não oficiais que, segundo o projeto, podem mudar ou limitar o uso. Verifique os termos de cada provedor."
        ],
        "note": "Os pontos vêm das páginas do projeto e de relatos de usuários, identificados como tais. O PromptQuorum não testou nenhum deles."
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
            "text": "Não encontramos política de privacidade do app nem do site, e não inspecionamos o tráfego de rede."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade.** Não houve teste de precisão da tradução ou do OCR.",
          "**Hardware.** Nenhum requisito de memória ou GPU é publicado; um modelo local define os próprios.",
          "**Conexões.** Verificações de atualização e outras conexões não foram observadas.",
          "**Comportamento no Mac e Linux.** Segundo o projeto, OCR e voz do sistema variam conforme a plataforma."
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
        ],
        "note": "Confira plataformas e preços em cada página; nenhum foi testado contra o QTranslate."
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
        "content": "O QTranslate serve a quem quer traduzir com um atalho e escolher os próprios motores em três sistemas de desktop. O tradutor padrão é um serviço online: troque-o antes de lidar com texto confidencial. Em Windows restrito, o inicializador, que o desenvolvedor descreveu como não assinado na 1.4.1, pode atrapalhar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do QTranslate](https://qtranslate-app.web.app) — recursos, plugins e downloads, consultado em 25 de dezembro de 2026.",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate) — README, licença e código, consultado em 25 de dezembro de 2026.",
          "[Versão 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) — padrões, arquivos e mudanças, publicada em 29 de setembro de 2026.",
          "[Guia do AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) — configuração de servidor local, consultado em 25 de dezembro de 2026.",
          "[Issue 242](https://github.com/ahatem/QTranslate/issues/242) e [issue 232](https://github.com/ahatem/QTranslate/issues/232) — relatos e respostas, consultados em 25 de dezembro de 2026."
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "QTranslateレビュー：初期設定はGoogle翻訳",
    "seoTitle": "QTranslateレビュー：初期設定はGoogle翻訳",
    "intro": "QTranslateは[公式サイト](https://qtranslate-app.web.app)を持つ無料のオープンソース・デスクトップツールです。どのアプリでもテキストを選んでCtrl+Qを押すと翻訳が表示されます。開発者によると、放棄された同名の旧ソフトの後継として作り直されたものです。本記事は2026年12月25日に読んだ公式サイト、リポジトリ、リリースノートに基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "QTranslateレビュー：Windows・macOS・Linux対応の無料翻訳ツール。初期設定で文章がどこへ送られるか、ローカルAIに切り替える方法を整理します。",
    "twitterDescription": "QTranslateは無料のポップアップ翻訳ツールです。初期設定はGoogleのため、社外に出せない文章はローカルサーバーを先に設定してください。",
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
    "leadAnswerBlock": "**QTranslateはWindows・macOS・Linux向けの無料ポップアップ翻訳ツールで、プラグインで動きます。** **新規インストールでは翻訳する文章はGoogleに送られ、ローカルAIで翻訳するにはローカルサーバーの設定が必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "QTranslateは最初からオフラインで翻訳できますか？",
        "answer": "できません。リリースノートでは既定の翻訳サービスはGoogleです。ローカル翻訳にはAI ServicesプラグインをOllamaかLM Studioに向けるか、自分で運用するLibreTranslateサーバーを使います。",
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
            "text": "公式サイト、リポジトリ、リリースノート（2026年12月25日閲覧）に基づきます。翻訳品質は検証していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "QTranslateをインストールする前に",
        "content": "**社外秘の文章を選ぶ前に、既定のサービスを切り替えてください。**",
        "items": [
          "最初に目立たない点：[1.5.0のリリースノート](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0)によると、新規インストールの翻訳と読み上げはGoogleです。OCRとスペルチェックはOSの機能、辞書はWiktionaryが初期値です。",
          "[AI Servicesの手順](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md)ではローカルAIに3段階が必要です。OllamaかLM Studioを起動し、そのローカルアドレスをプラグインに入力し、AI翻訳を使用サービスに選びます。プラグインの初期アドレスはオンラインサービスのOpenRouterです。",
          "Windowsの注意：[Smart App Controlがアプリを遮断する](https://github.com/ahatem/QTranslate/issues/242)という利用者の報告があり、開発者は2026年9月21日に1.4.1の`QTranslate.exe`は未署名だったと書いています。閲覧時点で未解決でした。",
          "ウイルス対策：Windows Defenderが1.4.1のダウンロードを削除したという[未解決の報告](https://github.com/ahatem/QTranslate/issues/232)もあります。各リリースの`SHA256SUMS.txt`とファイルを照合してください。",
          "キー不要のサービスには非公式の接続先があり、プロジェクトは変更や利用制限の可能性を述べています。各事業者の利用規約を確認してください。"
        ],
        "note": "内容はプロジェクトのページと利用者の報告（報告と明記）に基づき、PromptQuorumは検証していません。"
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
            "text": "アプリやサイトのプライバシーポリシーは見つからず、通信内容も調べていません。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**品質。** 翻訳やOCRの精度は測定していません。",
          "**ハードウェア。** メモリやGPUの要件は公開されていません。必要量はローカルモデル次第です。",
          "**通信。** 更新確認などの接続は観察していません。",
          "**MacとLinux。** プロジェクトによると、OS標準のOCRや音声は環境で異なります。"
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
        ],
        "note": "対応環境と価格は各ページで確認してください。QTranslateとの比較テストはしていません。"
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
        "content": "キー操作で訳し、エンジンを自分で選びたい人に向き、3つのデスクトップOSで使えます。既定の翻訳サービスはオンラインのため、機密文章の前に切り替えてください。制限の厳しいWindows PCでは、開発者が1.4.1で未署名と述べた起動ファイルが障害になり得ます。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[QTranslate公式サイト](https://qtranslate-app.web.app)：機能、プラグイン、ダウンロード（2026年12月25日確認）。",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate)：README、ライセンス、ソース（2026年12月25日確認）。",
          "[リリース1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0)：初期設定、ファイル、変更点（2026年9月29日公開）。",
          "[AI Services設定](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md)：ローカルサーバーの設定（2026年12月25日確認）。",
          "[Issue 242](https://github.com/ahatem/QTranslate/issues/242)と[Issue 232](https://github.com/ahatem/QTranslate/issues/232)：利用者報告と回答（2026年12月25日確認）。"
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "QTranslate评测：默认用Google而非本地AI",
    "seoTitle": "QTranslate评测：默认用Google而非本地AI",
    "intro": "QTranslate是一款免费开源的桌面工具，有自己的[官方网站](https://qtranslate-app.web.app)：在任意程序中选中文字，按Ctrl+Q即可看到译文。开发者称，它是对一款同名、已停止维护的旧软件的重写。本文依据2026年12月25日阅读的官网、代码仓库和版本说明；PromptQuorum未安装也未测试该软件。",
    "metaDescription": "QTranslate评测：支持Windows、macOS和Linux的免费桌面翻译工具。了解默认情况下文字发往何处，以及如何改用本地AI翻译。",
    "twitterDescription": "QTranslate是免费的弹窗翻译工具。默认使用Google，若文字不能离开电脑，请先配置本地服务器。",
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
    "leadAnswerBlock": "**QTranslate是面向Windows、macOS和Linux的免费弹窗翻译工具，功能由插件提供。** **全新安装时，待翻译的文字会发给Google；要用本地AI翻译，需要先自行配置本地服务器。**",
    "quickAnswerTop": {
      "zh": {
        "question": "QTranslate装好就能离线翻译吗？",
        "answer": "不能。版本说明列出的默认翻译服务是Google。要本地翻译，需要把AI Services插件指向Ollama或LM Studio，或使用自己搭建的LibreTranslate服务器。",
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
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "我们无法核实的内容",
        "anchor": "who-should-not-use"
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
            "text": "依据2026年12月25日阅读的官网、仓库和版本说明。未测试翻译质量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 QTranslate 之前",
        "content": "**在选中任何敏感内容之前，先更换默认服务。**",
        "items": [
          "不显眼的一点：[1.5.0版本说明](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0)显示，全新安装的翻译和朗读默认为Google。OCR和拼写检查先用操作系统自带引擎，词典用Wiktionary。",
          "按[AI Services指南](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md)，本地AI需三步：启动Ollama或LM Studio，在插件中填入本地地址，再把AI翻译选为当前服务。插件自身的默认地址是在线服务OpenRouter。",
          "Windows提醒：有用户报告[智能应用控制拦截该应用](https://github.com/ahatem/QTranslate/issues/242)；开发者于2026年9月21日就1.4.1版写道，`QTranslate.exe`未做代码签名。阅读时该问题仍未关闭。",
          "杀毒软件：另一条[未关闭的报告](https://github.com/ahatem/QTranslate/issues/232)称Windows Defender删除了1.4.1版下载文件。请用每个版本发布的`SHA256SUMS.txt`核对文件。",
          "免密钥的服务包含非官方接口，项目说明这些接口可能变动或限流。请查看各服务商的条款。"
        ],
        "note": "以上来自项目页面和用户报告（已注明为报告），PromptQuorum均未测试。"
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
            "text": "我们未找到应用或网站的隐私政策，也未检查网络流量。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**质量。** 未测试翻译或OCR准确度。",
          "**硬件。** 未公布内存或显卡要求；本地模型决定实际需求。",
          "**网络连接。** 未观察更新检查等后台连接。",
          "**Mac与Linux表现。** 项目称系统OCR和语音的可用性因平台而异。"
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
        ],
        "note": "平台与价格请以各页面为准；均未与QTranslate做对比测试。"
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
        "content": "QTranslate适合想用快捷键翻译、自选引擎的用户，覆盖三种桌面系统。默认翻译服务是在线服务：处理保密内容前请先更换。在限制严格的Windows电脑上，开发者称在1.4.1版中未签名的启动程序可能造成障碍。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[QTranslate官网](https://qtranslate-app.web.app)：功能、插件和下载，2026年12月25日查阅。",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate)：README、许可证和源码，2026年12月25日查阅。",
          "[1.5.0版本](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0)：默认设置、文件与变更，2026年9月29日发布。",
          "[AI Services设置](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md)：本地服务器配置，2026年12月25日查阅。",
          "[Issue 242](https://github.com/ahatem/QTranslate/issues/242)和[Issue 232](https://github.com/ahatem/QTranslate/issues/232)：用户报告与回复，2026年12月25日查阅。"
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "مراجعة QTranslate: المترجم الافتراضي Google لا محليًا",
    "seoTitle": "مراجعة QTranslate: المترجم الافتراضي Google لا محليًا",
    "intro": "QTranslate أداة سطح مكتب مجانية مفتوحة المصدر لها [موقع رسمي](https://qtranslate-app.web.app): حدّد نصًا في أي تطبيق واضغط Ctrl+Q لتقرأ الترجمة. ويقول مطورها إنه أعاد كتابتها خلفًا لبرنامج قديم متروك يحمل الاسم نفسه. تستند هذه المراجعة إلى الموقع والمستودع وملاحظات الإصدار المقروءة في 25 ديسمبر 2026؛ لم يثبّت PromptQuorum البرنامج ولم يختبره.",
    "metaDescription": "مراجعة QTranslate: مترجم سطح مكتب مجاني لأنظمة Windows وmacOS وLinux. إلى أين يذهب نصك افتراضيًا، وكيف تنتقل إلى ذكاء اصطناعي محلي.",
    "twitterDescription": "QTranslate مترجم منبثق مجاني. الإعداد الافتراضي Google، فاضبط خادمًا محليًا أولًا إن وجب أن يبقى النص في جهازك.",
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
    "leadAnswerBlock": "**QTranslate مترجم منبثق مجاني لأنظمة Windows وmacOS وLinux يعمل عبر إضافات.** **في التثبيت الجديد يذهب النص المراد ترجمته إلى Google، ولا يترجم الذكاء الاصطناعي المحلي إلا بعد أن تضبط خادمًا محليًا.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يترجم QTranslate دون اتصال فور تثبيته؟",
        "answer": "لا. تذكر ملاحظات الإصدار أن Google هو المترجم الافتراضي. للترجمة المحلية وجّه إضافة AI Services إلى Ollama أو LM Studio، أو استخدم خادم LibreTranslate تشغّله بنفسك.",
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
            "text": "استنادًا إلى الموقع والمستودع وملاحظات الإصدار المقروءة في 25 ديسمبر 2026. لم تُختبر جودة الترجمة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت QTranslate",
        "content": "**غيّر الخدمة الافتراضية قبل تحديد أي محتوى خاص.**",
        "items": [
          "ما لا يظهر أولًا: تذكر [ملاحظات الإصدار 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) أن التثبيت الجديد يستخدم Google للترجمة والنطق، ويبدأ OCR والتدقيق الإملائي بمحركات نظامك، والقاموس بـ Wiktionary.",
          "يتطلب الذكاء المحلي ثلاث خطوات وفق [دليل AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md): شغّل Ollama أو LM Studio، وأدخل عنوانه المحلي في الإضافة، ثم اختر مترجم الذكاء الاصطناعي خدمةً نشطة. العنوان الافتراضي للإضافة هو OpenRouter، وهي خدمة على الإنترنت.",
          "تحذير Windows: أبلغ مستخدم أن [Smart App Control يحظر التطبيق](https://github.com/ahatem/QTranslate/issues/242)، وكتب المطور في 21 سبتمبر 2026 عن الإصدار 1.4.1 أن `QTranslate.exe` غير موقّع. كان البلاغ لا يزال مفتوحًا عند قراءته.",
          "مضاد الفيروسات: يقول [بلاغ مفتوح آخر](https://github.com/ahatem/QTranslate/issues/232) إن Windows Defender حذف تنزيلًا للإصدار 1.4.1. قارن ملفك بملف `SHA256SUMS.txt` المنشور مع كل إصدار.",
          "تشمل الخدمات التي لا تحتاج مفتاحًا نقاط وصول غير رسمية يقول المشروع إنها قد تتغير أو تُقيَّد. راجع شروط كل مزوّد."
        ],
        "note": "هذه النقاط من صفحات المشروع ومن بلاغات مستخدمين موسومة كذلك، ولم يختبر PromptQuorum أيًّا منها."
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
            "text": "لم نعثر على سياسة خصوصية للتطبيق أو الموقع، ولم نفحص حركة الشبكة."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الجودة.** لم تُقَس دقة الترجمة أو OCR.",
          "**العتاد.** لا توجد متطلبات ذاكرة أو GPU منشورة؛ النموذج المحلي يحدد احتياجه.",
          "**الاتصالات.** لم تُراقَب فحوص التحديث ولا الاتصالات الأخرى.",
          "**السلوك على Mac وLinux.** يقول المشروع إن توفر OCR والنطق في النظام يختلف بين المنصات."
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
        ],
        "note": "تحقق من المنصات والأسعار في كل صفحة؛ لم يُختبر أي منها مقابل QTranslate."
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
        "content": "يناسب QTranslate من يريد الترجمة باختصار واختيار المحركات على ثلاثة أنظمة سطح مكتب. المترجم الافتراضي خدمة على الإنترنت: غيّره قبل أي نص سري. وعلى أجهزة Windows المقيّدة قد يكون ملف التشغيل، الذي وصفه المطور بأنه غير موقّع في الإصدار 1.4.1، عائقًا."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع QTranslate](https://qtranslate-app.web.app) — الميزات والإضافات والتنزيلات، اطُّلع عليه في 25 ديسمبر 2026.",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate) — README والرخصة والشيفرة، اطُّلع عليها في 25 ديسمبر 2026.",
          "[الإصدار 1.5.0](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) — الإعدادات الافتراضية والملفات والتغييرات، نُشر في 29 سبتمبر 2026.",
          "[دليل AI Services](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) — إعداد الخادم المحلي، اطُّلع عليه في 25 ديسمبر 2026.",
          "[البلاغ 242](https://github.com/ahatem/QTranslate/issues/242) و[البلاغ 232](https://github.com/ahatem/QTranslate/issues/232) — بلاغات المستخدمين والردود، اطُّلع عليها في 25 ديسمبر 2026."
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "QTranslate 리뷰: 기본 설정은 Google 번역",
    "seoTitle": "QTranslate 리뷰: 기본 설정은 Google 번역",
    "intro": "QTranslate는 자체 [공식 웹사이트](https://qtranslate-app.web.app)가 있는 무료 오픈소스 데스크톱 도구입니다. 어느 앱에서든 글을 선택하고 Ctrl+Q를 누르면 번역이 나타납니다. 개발자에 따르면 중단된 동명의 옛 프로그램을 잇기 위해 새로 작성되었습니다. 이 리뷰는 2026년 12월 25일에 읽은 웹사이트, 저장소, 릴리스 노트를 근거로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "QTranslate 리뷰: Windows, macOS, Linux용 무료 데스크톱 번역기입니다. 기본 설정에서 글이 어디로 가는지와 로컬 AI로 바꾸는 방법을 정리합니다.",
    "twitterDescription": "QTranslate는 무료 팝업 번역기입니다. 기본값이 Google이므로 글이 PC를 벗어나면 안 된다면 먼저 로컬 서버를 설정해야 합니다.",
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
    "leadAnswerBlock": "**QTranslate는 플러그인으로 동작하는 Windows, macOS, Linux용 무료 팝업 번역기입니다.** **새로 설치한 상태에서는 번역할 글이 Google로 전송되며, 로컬 AI 번역은 로컬 서버를 직접 설정해야 작동합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "QTranslate는 설치하자마자 오프라인 번역이 됩니까?",
        "answer": "아닙니다. 릴리스 노트는 기본 번역기를 Google로 명시합니다. 로컬 번역을 하려면 AI Services 플러그인을 Ollama나 LM Studio에 연결하거나 직접 운영하는 LibreTranslate 서버를 사용해야 합니다.",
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
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "확인하지 못한 사항",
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
            "text": "2026년 12월 25일에 읽은 웹사이트, 저장소, 릴리스 노트에 근거합니다. 번역 품질은 시험하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "QTranslate 설치 전 확인할 점",
        "content": "**민감한 내용을 선택하기 전에 기본 서비스를 바꾸십시오.**",
        "items": [
          "앞에 드러나지 않는 점: [1.5.0 릴리스 노트](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0)에 따르면 새 설치의 번역과 음성 읽기는 Google입니다. OCR과 맞춤법 검사는 운영체제 엔진으로, 사전은 Wiktionary로 시작합니다.",
          "[AI Services 안내서](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md)에 따르면 로컬 AI는 세 단계가 필요합니다. Ollama나 LM Studio를 실행하고, 로컬 주소를 플러그인에 입력한 뒤, AI 번역기를 사용 서비스로 선택합니다. 플러그인의 기본 주소는 온라인 서비스인 OpenRouter입니다.",
          "Windows 경고: [Smart App Control이 앱을 차단한다](https://github.com/ahatem/QTranslate/issues/242)는 사용자 보고가 있으며, 개발자는 2026년 9월 21일에 1.4.1의 `QTranslate.exe`가 코드 서명되지 않았다고 밝혔습니다. 확인 시점에 해당 보고는 열려 있었습니다.",
          "백신: Windows Defender가 1.4.1 다운로드 파일을 삭제했다는 [미해결 보고](https://github.com/ahatem/QTranslate/issues/232)도 있습니다. 각 릴리스의 `SHA256SUMS.txt`와 파일을 대조하십시오.",
          "키가 필요 없는 서비스에는 비공식 엔드포인트가 포함되며, 프로젝트는 변경되거나 제한될 수 있다고 안내합니다. 각 제공업체의 약관을 확인하십시오."
        ],
        "note": "위 내용은 프로젝트 페이지와 사용자 보고(보고로 표시)에 근거하며 PromptQuorum은 시험하지 않았습니다."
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
            "text": "앱이나 웹사이트의 개인정보 처리방침은 찾지 못했으며 네트워크 트래픽은 조사하지 않았습니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**품질.** 번역이나 OCR 정확도 시험은 하지 않았습니다.",
          "**하드웨어.** 메모리나 GPU 요구 사항은 공개되지 않았으며 로컬 모델이 필요량을 정합니다.",
          "**네트워크 연결.** 업데이트 확인 등 백그라운드 연결은 관찰하지 않았습니다.",
          "**Mac과 Linux 동작.** 프로젝트에 따르면 시스템 OCR과 음성 지원은 플랫폼마다 다릅니다."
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
        ],
        "note": "지원 환경과 가격은 각 페이지에서 확인하십시오. QTranslate와 비교 시험한 도구는 없습니다."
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
        "content": "QTranslate는 단축키로 번역하고 엔진을 직접 고르려는 사용자에게 맞으며 세 가지 데스크톱 운영체제에서 쓸 수 있습니다. 기본 번역기는 온라인 서비스이므로 기밀 글을 다루기 전에 바꾸십시오. 제한이 많은 Windows PC에서는 개발자가 1.4.1에서 서명되지 않았다고 밝힌 실행 파일이 걸림돌이 될 수 있습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[QTranslate 웹사이트](https://qtranslate-app.web.app) — 기능, 플러그인, 다운로드, 2026년 12월 25일 확인.",
          "[ahatem/QTranslate](https://github.com/ahatem/QTranslate) — README, 라이선스, 소스, 2026년 12월 25일 확인.",
          "[1.5.0 릴리스](https://github.com/ahatem/QTranslate/releases/tag/v1.5.0) — 기본 설정, 파일, 변경 사항, 2026년 9월 29일 공개.",
          "[AI Services 설정](https://github.com/ahatem/QTranslate/blob/develop/wiki/AI-Services.md) — 로컬 서버 구성, 2026년 12월 25일 확인.",
          "[이슈 242](https://github.com/ahatem/QTranslate/issues/242)와 [이슈 232](https://github.com/ahatem/QTranslate/issues/232) — 사용자 보고와 답변, 2026년 12월 25일 확인."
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
  },
}
