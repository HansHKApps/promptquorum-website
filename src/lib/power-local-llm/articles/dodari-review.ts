// Dodari Review: open-source EPUB, PDF and TXT book translator
// Slug: dodari-review
// Sources (all read 2026-12-25, no hands-on testing): finpin.himion.com/dodari and policy pages, github.com/vEduardovich/dodari (README,
// dodari.py, start scripts, plugins/dodari-claude, release v2.1 of 2026-10-12, commits up to 2026-11-05). HQ: KR (finPin terms of
// service, governing law and operator 희미한 주식회사). No pictures (owner rule 2026-12-25).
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
    "title": "Dodari Review: Book Translator Without German or Spanish",
    "seoTitle": "Dodari Review: Book Translator Without German or Spanish",
    "intro": "Dodari is a free, Apache-2.0 tool with its own [project page](https://finpin.himion.com/dodari) that translates EPUB, PDF and TXT books through a local web interface. This review is based on the project page, the README and the source code around version 2.1, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "Dodari review: free local AI book translation for EPUB, PDF and TXT. Which languages are missing, how slow it can be and when text leaves your PC.",
    "twitterDescription": "Dodari review: free book translator with a local Gemma engine. German, Spanish and Portuguese are not target languages.",
    "audience": "Readers who want to translate whole books on their own computer and need to know the limits first.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "originalSource": "https://github.com/vEduardovich/dodari",
    "nugget": {
      "angle": "No German, Spanish or Portuguese target",
      "fact": "The language table in dodari.py lists twelve target languages: Korean, English, Japanese, Chinese (Simplified), French, Italian, Dutch, Danish, Swedish, Norwegian, Arabic and Persian. German, Spanish and Portuguese are not in it.",
      "sourceUrl": "https://github.com/vEduardovich/dodari/blob/main/dodari.py",
      "readDate": "2026-12-25"
    },
    "primaryTerm": "Dodari review",
    "targetKeywords": [
      "Dodari review",
      "dodari translator",
      "dodari github",
      "translate epub local ai",
      "dodari ollama",
      "book translator gemma 4",
      "pdf book translation local"
    ],
    "current_models_mentioned": [
      "Gemma 4 e4b",
      "Gemma 4 31b"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "RTX 4090"
    ],
    "leadAnswerBlock": "**Dodari translates whole books on your computer with a local Gemma 4 model, or through your Claude or ChatGPT subscription.** **Its code lists twelve target languages, and German, Spanish and Portuguese are not among them.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is Dodari translation really local?",
        "answer": "Yes with the default local engine, once the model has been downloaded. If you choose the Claude or Codex engine, or follow the install-with-AI route, book text is sent to Anthropic or OpenAI under your own account.",
        "bullets": [
          "Release v2.1 is dated 12 October 2026; the latest substantive commit is dated 5 November 2026.",
          "Runs on macOS, Windows and Ubuntu through start scripts; you use it in a browser at 127.0.0.1.",
          "Free and open source; the subscription engines need a paid Claude or ChatGPT plan."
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
        "label": "Before You Install Dodari",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Dodari?",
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
            "text": "Dodari is an open-source app that translates EPUB, PDF and TXT books with a local or subscription AI model."
          },
          {
            "type": "plain-terms",
            "text": "You run a script, open a page in your browser, drop in a book and pick a language. You get a translated copy and a bilingual copy."
          }
        ],
        "items": [
          "Maintenance: last substantive commit 5 November 2026, so no stale-project warning applies.",
          "Local engine: Gemma 4 through MLX on Mac, Ollama on Windows and vLLM on Ubuntu.",
          "PDF input comes out as EPUB.",
          "The developer publishes long run times, especially for Windows laptops."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the project page, README and source code, read on 25 December 2026. Translation quality and speed were not tested."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Dodari",
        "content": "**Check the language list and your hardware before you download several gigabytes.**",
        "items": [
          "Not said up front: the [language table in the code](https://github.com/vEduardovich/dodari/blob/main/dodari.py) has Korean, English, Japanese, Chinese (Simplified), French, Italian, Dutch, Danish, Swedish, Norwegian, Arabic and Persian. German, Spanish and Portuguese are missing.",
          "The [install-with-AI route](https://github.com/vEduardovich/dodari#readme) requires Codex or Claude Code with a paid plan and sets a subscription engine, ChatGPT by default, not the local model. It also asks you to grant the assistant permissions to install software.",
          "Speed, per the developer's [README](https://github.com/vEduardovich/dodari#readme): the novel 1984 took 133 minutes on an M1 Pro with 16 GB, and one page took 15 minutes on a 2020 LG Gram laptop.",
          "PDF files are saved as EPUB, with complex formulas and tables embedded as images. On Windows, the project blocks PDF translation when the file path contains non-ASCII characters.",
          "The [Ubuntu script](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh) names CUDA 12.1 or newer and an RTX 4090 with 24 GB as its environment and downloads a model of about 20 GB."
        ],
        "note": "Timing and requirements are the developer's own statements. PromptQuorum did not measure them."
      },
      "overview": {
        "id": "what-is",
        "title": "What Is Dodari?",
        "content": [
          "**Dodari is a book translator: it takes an EPUB, PDF or TXT file and writes a translated file plus a bilingual one.** It detects the source language and genre, offers tone choices, keeps a glossary for names and can resume an interrupted job.",
          "The interface is a local web page at `http://127.0.0.1:7860`. A separate [Claude plugin](https://github.com/vEduardovich/dodari/blob/main/plugins/dodari-claude/README.md) from the same repository handles EPUB and TXT only and sends text to Anthropic or OpenAI."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the ZIP or clone the repository; the [project page](https://finpin.himion.com/dodari) introduces the app.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Project page",
            "Details": "[finpin.himion.com/dodari](https://finpin.himion.com/dodari)"
          },
          {
            "Item": "Download",
            "Details": "[ZIP of the main branch](https://github.com/vEduardovich/dodari/archive/refs/heads/main.zip)"
          },
          {
            "Item": "Source code",
            "Details": "[vEduardovich/dodari](https://github.com/vEduardovich/dodari), Apache-2.0"
          },
          {
            "Item": "Start",
            "Details": "Windows: `start_windows.bat`; Mac: `sh start_mac.sh`; Ubuntu: `sh start_ubuntu.sh`"
          },
          {
            "Item": "Minimum",
            "Details": "Python 3.11 or higher, 8 GB RAM, about 10 GB free space, per the README"
          },
          {
            "Item": "Price",
            "Details": "Free; subscription engines need a paid plan"
          }
        ],
        "note": "Version reviewed: 2.1. This is a script-based setup, not a signed installer. The README recommends 35 GB or more and much more memory for the 31b model."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With the local engine the model runs on your computer; with a subscription engine the text goes to that provider.**",
          "The code switches off Gradio analytics and launches the page without a public share link. Setup still downloads Python packages, language data and the model."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "We found no privacy statement written specifically for the app; the policy pages on the project site cover that website."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Quality.** We did not test any translation.",
          "**Speed.** The published timings were not reproduced.",
          "**Linux without the 4090.** We did not establish how the Ubuntu setup behaves on smaller GPUs.",
          "**Terms of use.** Whether your Claude or ChatGPT plan suits long batch translation is for you to check with the provider."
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
            "App": "[Translate Books with LLMs](/power-local-llm/translate-books-with-llms-review)",
            "Runs on": "Windows, macOS, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Books and subtitles with a local Ollama model or cloud providers"
          },
          {
            "App": "[PDFMathTranslate](/power-local-llm/pdfmathtranslate-review)",
            "Runs on": "Windows, macOS, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Scientific PDFs with layout kept; default service is online"
          },
          {
            "App": "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Runs on": "Windows, macOS, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Self-hosted machine translation server with text and file endpoints"
          }
        ],
        "note": "Check current platforms, languages and licenses on each page; none was tested against Dodari."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can Dodari translate into German or Spanish?",
            "a": "No. Neither is in the target list of the code we read; look at the alternatives above."
          },
          {
            "q": "Do I need a GPU?",
            "a": "The README lists no GPU requirement for the minimum Windows setup, but warns that Windows is considerably slower."
          },
          {
            "q": "What files can it read?",
            "a": "EPUB, PDF and TXT; PDF output is saved as EPUB."
          },
          {
            "q": "Where do I report a problem?",
            "a": "In [GitHub issues](https://github.com/vEduardovich/dodari/issues)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Dodari suits patient readers who translate whole books between its listed languages, ideally on an Apple Silicon Mac, and want a bilingual copy. Skip it if you need German, Spanish or Portuguese. If the text is confidential, keep the engine on local and avoid the install-with-AI route."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dodari project page](https://finpin.himion.com/dodari) — checked 25 December 2026.",
          "[vEduardovich/dodari](https://github.com/vEduardovich/dodari) — README and license, checked 25 December 2026.",
          "[dodari.py](https://github.com/vEduardovich/dodari/blob/main/dodari.py) — language table, engines and launch settings, checked 25 December 2026.",
          "[start_ubuntu.sh](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh) — Linux environment and model, checked 25 December 2026.",
          "[Release v2.1](https://github.com/vEduardovich/dodari/releases/tag/v2.1) — published 12 October 2026.",
          "[Commit history](https://github.com/vEduardovich/dodari/commits/main) — latest changes, checked 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Translate Books with LLMs Review](/power-local-llm/translate-books-with-llms-review) — book translation with Ollama or cloud models.",
          "[PDFMathTranslate Review](/power-local-llm/pdfmathtranslate-review) — layout-preserving PDF translation.",
          "[LibreTranslate Review](/power-local-llm/libretranslate-review) — self-hosted translation server.",
          "[Local AI translation apps compared](/power-local-llm/local-ai-translation-apps-compared) — translation tools side by side.",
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
    "title": "Dodari Review: Buchübersetzer ohne Deutsch als Ziel",
    "seoTitle": "Dodari Review: Buchübersetzer ohne Deutsch als Ziel",
    "intro": "Dodari ist ein kostenloses Werkzeug unter Apache-2.0 mit eigener [Projektseite](https://finpin.himion.com/dodari), das EPUB-, PDF- und TXT-Bücher über eine lokale Weboberfläche übersetzt. Grundlage sind Projektseite, README und Quellcode rund um Version 2.1, gelesen am 25. Dezember 2026; PromptQuorum hat es weder installiert noch getestet.",
    "metaDescription": "Dodari-Review: kostenlose lokale KI-Buchübersetzung für EPUB, PDF und TXT. Welche Sprachen fehlen, wie langsam es sein kann und wann Text den PC verlässt.",
    "twitterDescription": "Dodari: kostenloser Buchübersetzer mit lokaler Gemma-Engine. Deutsch, Spanisch und Portugiesisch sind keine Zielsprachen.",
    "audience": "Leser, die ganze Bücher auf dem eigenen Rechner übersetzen wollen und zuerst die Grenzen kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Dodari Review",
    "targetKeywords": [
      "Dodari Review",
      "dodari übersetzer",
      "dodari github",
      "epub lokal übersetzen ki",
      "dodari ollama",
      "buchübersetzer gemma 4",
      "pdf buch übersetzen lokal"
    ],
    "current_models_mentioned": [
      "Gemma 4 e4b",
      "Gemma 4 31b"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "RTX 4090"
    ],
    "leadAnswerBlock": "**Dodari übersetzt ganze Bücher auf Ihrem Rechner mit einem lokalen Gemma-4-Modell oder über Ihr Claude- oder ChatGPT-Abo.** **Im Code stehen zwölf Zielsprachen, Deutsch, Spanisch und Portugiesisch gehören nicht dazu.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist die Übersetzung mit Dodari wirklich lokal?",
        "answer": "Ja, mit der voreingestellten lokalen Engine, sobald das Modell geladen ist. Wählen Sie Claude oder Codex oder den Weg „Installation mit KI“, geht der Buchtext unter Ihrem Konto an Anthropic oder OpenAI.",
        "bullets": [
          "Release v2.1 ist vom 12. Oktober 2026; der letzte inhaltliche Commit vom 5. November 2026.",
          "Läuft unter macOS, Windows und Ubuntu per Startskript; die Bedienung erfolgt im Browser auf 127.0.0.1.",
          "Kostenlos und quelloffen; die Abo-Engines brauchen einen bezahlten Claude- oder ChatGPT-Tarif."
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
        "label": "Vor der Installation von Dodari",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Dodari?",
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
            "text": "Dodari ist eine quelloffene App, die EPUB-, PDF- und TXT-Bücher mit lokalem oder abonniertem KI-Modell übersetzt."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten ein Skript, öffnen eine Seite im Browser, ziehen ein Buch hinein und wählen die Sprache. Sie erhalten eine Übersetzung und eine zweisprachige Fassung."
          }
        ],
        "items": [
          "Pflege: letzter inhaltlicher Commit am 5. November 2026, daher keine Veraltungswarnung.",
          "Lokale Engine: Gemma 4 über MLX auf dem Mac, Ollama unter Windows und vLLM unter Ubuntu.",
          "PDF-Eingaben werden als EPUB ausgegeben.",
          "Der Entwickler nennt selbst lange Laufzeiten, besonders für Windows-Laptops."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basiert auf Projektseite, README und Quellcode, gelesen am 25. Dezember 2026. Qualität und Tempo wurden nicht getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Dodari",
        "content": "**Prüfen Sie Sprachliste und Hardware, bevor Sie mehrere Gigabyte laden.**",
        "items": [
          "Nicht vorab gesagt: Die [Sprachtabelle im Code](https://github.com/vEduardovich/dodari/blob/main/dodari.py) enthält Koreanisch, Englisch, Japanisch, Chinesisch (vereinfacht), Französisch, Italienisch, Niederländisch, Dänisch, Schwedisch, Norwegisch, Arabisch und Persisch. Deutsch, Spanisch und Portugiesisch fehlen.",
          "Der Weg [Installation mit KI](https://github.com/vEduardovich/dodari#readme) verlangt Codex oder Claude Code mit Bezahltarif und stellt eine Abo-Engine ein, standardmäßig ChatGPT statt des lokalen Modells. Außerdem sollen Sie dem Assistenten Rechte zur Softwareinstallation geben.",
          "Tempo laut [README](https://github.com/vEduardovich/dodari#readme) des Entwicklers: Der Roman 1984 brauchte 133 Minuten auf einem M1 Pro mit 16 GB, eine Seite 15 Minuten auf einem LG Gram von 2020.",
          "PDF-Dateien werden als EPUB gespeichert, komplexe Formeln und Tabellen als Bilder. Unter Windows blockiert das Projekt die PDF-Übersetzung, wenn der Dateipfad Nicht-ASCII-Zeichen enthält, also etwa Umlaute.",
          "Das [Ubuntu-Skript](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh) nennt CUDA 12.1 oder neuer und eine RTX 4090 mit 24 GB als Umgebung und lädt ein Modell von rund 20 GB."
        ],
        "note": "Zeiten und Anforderungen sind Angaben des Entwicklers. PromptQuorum hat sie nicht gemessen."
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist Dodari?",
        "content": [
          "**Dodari ist ein Buchübersetzer: Aus einer EPUB-, PDF- oder TXT-Datei entstehen eine Übersetzung und eine zweisprachige Fassung.** Es erkennt Ausgangssprache und Genre, bietet Tonlagen, führt ein Glossar für Namen und setzt abgebrochene Läufe fort.",
          "Die Oberfläche ist eine lokale Webseite unter `http://127.0.0.1:7860`. Ein separates [Claude-Plugin](https://github.com/vEduardovich/dodari/blob/main/plugins/dodari-claude/README.md) im selben Repository verarbeitet nur EPUB und TXT und sendet Text an Anthropic oder OpenAI."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Bezug",
        "content": [
          "**Laden Sie die ZIP-Datei oder klonen Sie das Repository; die [Projektseite](https://finpin.himion.com/dodari) stellt die App vor.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Projektseite",
            "Angaben": "[finpin.himion.com/dodari](https://finpin.himion.com/dodari)"
          },
          {
            "Punkt": "Download",
            "Angaben": "[ZIP des Hauptzweigs](https://github.com/vEduardovich/dodari/archive/refs/heads/main.zip)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[vEduardovich/dodari](https://github.com/vEduardovich/dodari), Apache-2.0"
          },
          {
            "Punkt": "Start",
            "Angaben": "Windows: `start_windows.bat`; Mac: `sh start_mac.sh`; Ubuntu: `sh start_ubuntu.sh`"
          },
          {
            "Punkt": "Minimum",
            "Angaben": "Python 3.11 oder höher, 8 GB RAM, rund 10 GB freier Speicher laut README"
          },
          {
            "Punkt": "Preis",
            "Angaben": "Kostenlos; Abo-Engines brauchen einen Bezahltarif"
          }
        ],
        "note": "Geprüfte Version: 2.1. Es ist eine Skript-Einrichtung, kein signierter Installer. Für das 31b-Modell empfiehlt das README 35 GB oder mehr und deutlich mehr Arbeitsspeicher."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Mit der lokalen Engine läuft das Modell auf Ihrem Rechner; mit einer Abo-Engine geht der Text an den Anbieter.**",
          "Der Code schaltet die Gradio-Analyse ab und startet die Seite ohne öffentlichen Freigabelink. Die Einrichtung lädt dennoch Python-Pakete, Sprachdaten und das Modell."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Eine Datenschutzerklärung eigens für die App haben wir nicht gefunden; die Seiten der Projektwebsite betreffen die Website."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Qualität.** Wir haben keine Übersetzung getestet.",
          "**Tempo.** Die veröffentlichten Zeiten wurden nicht nachgestellt.",
          "**Linux ohne 4090.** Wie sich die Ubuntu-Einrichtung auf kleineren GPUs verhält, ist offen.",
          "**Nutzungsbedingungen.** Ob Ihr Claude- oder ChatGPT-Tarif zu langen Stapelübersetzungen passt, klären Sie mit dem Anbieter."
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
            "App": "[Translate Books with LLMs](/de/power-local-llm/translate-books-with-llms-review)",
            "Läuft auf": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Bücher und Untertitel mit lokalem Ollama-Modell oder Cloud-Anbietern"
          },
          {
            "App": "[PDFMathTranslate](/de/power-local-llm/pdfmathtranslate-review)",
            "Läuft auf": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Wissenschaftliche PDFs mit Layout; Standarddienst ist online"
          },
          {
            "App": "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Läuft auf": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Selbst gehosteter Übersetzungsserver für Text und Dateien"
          }
        ],
        "note": "Prüfen Sie Plattformen, Sprachen und Lizenzen auf den jeweiligen Seiten; keines wurde gegen Dodari getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann Dodari ins Deutsche übersetzen?",
            "a": "Nein. Deutsch steht nicht in der Zielsprachenliste des gelesenen Codes; sehen Sie sich die Alternativen an."
          },
          {
            "q": "Brauche ich eine GPU?",
            "a": "Für die Windows-Mindestkonfiguration nennt das README keine GPU, warnt aber, dass Windows deutlich langsamer ist."
          },
          {
            "q": "Welche Dateien liest es?",
            "a": "EPUB, PDF und TXT; PDF wird als EPUB ausgegeben."
          },
          {
            "q": "Wo melde ich Probleme?",
            "a": "In den [GitHub-Issues](https://github.com/vEduardovich/dodari/issues)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Dodari passt zu geduldigen Lesern, die ganze Bücher zwischen den gelisteten Sprachen übersetzen, am besten auf einem Mac mit Apple Silicon, und eine zweisprachige Fassung wollen. Für Übersetzungen ins Deutsche ist es nicht geeignet. Bei vertraulichen Texten bleiben Sie bei der lokalen Engine und meiden die Installation mit KI."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Dodari-Projektseite](https://finpin.himion.com/dodari) — geprüft am 25. Dezember 2026.",
          "[vEduardovich/dodari](https://github.com/vEduardovich/dodari) — README und Lizenz, geprüft am 25. Dezember 2026.",
          "[dodari.py](https://github.com/vEduardovich/dodari/blob/main/dodari.py) — Sprachtabelle, Engines und Startoptionen, geprüft am 25. Dezember 2026.",
          "[start_ubuntu.sh](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh) — Linux-Umgebung und Modell, geprüft am 25. Dezember 2026.",
          "[Release v2.1](https://github.com/vEduardovich/dodari/releases/tag/v2.1) — veröffentlicht am 12. Oktober 2026.",
          "[Commit-Verlauf](https://github.com/vEduardovich/dodari/commits/main) — letzte Änderungen, geprüft am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Translate-Books-with-LLMs-Review](/de/power-local-llm/translate-books-with-llms-review) — Buchübersetzung mit Ollama oder Cloud-Modellen.",
          "[PDFMathTranslate-Review](/de/power-local-llm/pdfmathtranslate-review) — PDF-Übersetzung mit Layouterhalt.",
          "[LibreTranslate-Review](/de/power-local-llm/libretranslate-review) — selbst gehosteter Übersetzungsserver.",
          "[Lokale KI-Übersetzungsapps im Vergleich](/de/power-local-llm/local-ai-translation-apps-compared) — Werkzeuge nebeneinander.",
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
    "title": "Avis Dodari : traduire des livres en local sur son PC",
    "seoTitle": "Avis Dodari : traduire des livres en local sur son PC",
    "intro": "Dodari est un outil gratuit sous Apache-2.0, avec sa [page de projet](https://finpin.himion.com/dodari), qui traduit des livres EPUB, PDF et TXT via une interface web locale. Cet avis repose sur la page du projet, le README et le code autour de la version 2.1, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "Avis Dodari : traduction de livres par IA locale, gratuite, pour EPUB, PDF et TXT. Langues couvertes, lenteur possible et cas où le texte quitte le PC.",
    "twitterDescription": "Dodari : traducteur de livres gratuit avec moteur Gemma local. L’allemand, l’espagnol et le portugais ne sont pas des langues cibles.",
    "audience": "Lecteurs qui veulent traduire des livres entiers sur leur ordinateur et connaître les limites d’abord.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Dodari",
    "targetKeywords": [
      "avis Dodari",
      "dodari traducteur",
      "dodari github",
      "traduire epub ia locale",
      "dodari ollama",
      "traducteur de livres gemma 4",
      "traduire livre pdf en local"
    ],
    "current_models_mentioned": [
      "Gemma 4 e4b",
      "Gemma 4 31b"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "RTX 4090"
    ],
    "leadAnswerBlock": "**Dodari traduit des livres entiers sur votre ordinateur avec un modèle Gemma 4 local, ou via votre abonnement Claude ou ChatGPT.** **Son code liste douze langues cibles, dont le français, mais pas l’allemand, l’espagnol ni le portugais.**",
    "quickAnswerTop": {
      "fr": {
        "question": "La traduction avec Dodari est-elle vraiment locale ?",
        "answer": "Oui avec le moteur local par défaut, une fois le modèle téléchargé. Avec le moteur Claude ou Codex, ou la voie « installation par IA », le texte du livre part chez Anthropic ou OpenAI sous votre compte.",
        "bullets": [
          "La version v2.1 date du 12 octobre 2026 ; le dernier commit de fond du 5 novembre 2026.",
          "Fonctionne sur macOS, Windows et Ubuntu via des scripts ; on l’utilise dans le navigateur sur 127.0.0.1.",
          "Gratuit et open source ; les moteurs par abonnement exigent une offre payante Claude ou ChatGPT."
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
        "label": "Avant d’installer Dodari",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Dodari ?",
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
            "text": "Dodari est une application open source qui traduit des livres EPUB, PDF et TXT avec un modèle local ou par abonnement."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez un script, ouvrez une page dans le navigateur, déposez un livre et choisissez la langue. Vous obtenez une traduction et une version bilingue."
          }
        ],
        "items": [
          "Entretien : dernier commit de fond le 5 novembre 2026, pas d’avertissement d’abandon.",
          "Moteur local : Gemma 4 via MLX sur Mac, Ollama sur Windows et vLLM sur Ubuntu.",
          "Les PDF ressortent en EPUB.",
          "Le développeur publie des durées longues, surtout sur portables Windows."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur la page du projet, le README et le code, lus le 25 décembre 2026. Qualité et vitesse non testées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Dodari",
        "content": "**Vérifiez la liste des langues et votre matériel avant de télécharger plusieurs gigaoctets.**",
        "items": [
          "Pas dit d’emblée : le [tableau des langues dans le code](https://github.com/vEduardovich/dodari/blob/main/dodari.py) contient coréen, anglais, japonais, chinois simplifié, français, italien, néerlandais, danois, suédois, norvégien, arabe et persan. Allemand, espagnol et portugais manquent.",
          "La voie [installation par IA](https://github.com/vEduardovich/dodari#readme) exige Codex ou Claude Code avec une offre payante et règle un moteur par abonnement, ChatGPT par défaut, au lieu du modèle local. Elle demande aussi de donner à l’assistant le droit d’installer des logiciels.",
          "Vitesse selon le [README](https://github.com/vEduardovich/dodari#readme) du développeur : le roman 1984 a pris 133 minutes sur un M1 Pro de 16 Go, et une page 15 minutes sur un portable LG Gram de 2020.",
          "Les PDF sont enregistrés en EPUB, avec formules et tableaux complexes sous forme d’images. Sous Windows, le projet bloque la traduction PDF si le chemin du fichier contient des caractères non ASCII, par exemple des accents.",
          "Le [script Ubuntu](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh) indique CUDA 12.1 ou plus et une RTX 4090 de 24 Go comme environnement, et télécharge un modèle d’environ 20 Go."
        ],
        "note": "Durées et exigences sont les déclarations du développeur. PromptQuorum ne les a pas mesurées."
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce que Dodari ?",
        "content": [
          "**Dodari est un traducteur de livres : un fichier EPUB, PDF ou TXT donne une traduction et une version bilingue.** Il détecte la langue source et le genre, propose des tons, tient un glossaire des noms et reprend un travail interrompu.",
          "L’interface est une page web locale à `http://127.0.0.1:7860`. Un [plugin Claude](https://github.com/vEduardovich/dodari/blob/main/plugins/dodari-claude/README.md) distinct du même dépôt ne gère qu’EPUB et TXT et envoie le texte à Anthropic ou OpenAI."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**Téléchargez le ZIP ou clonez le dépôt ; la [page du projet](https://finpin.himion.com/dodari) présente l’application.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Page du projet",
            "Détails": "[finpin.himion.com/dodari](https://finpin.himion.com/dodari)"
          },
          {
            "Élément": "Téléchargement",
            "Détails": "[ZIP de la branche principale](https://github.com/vEduardovich/dodari/archive/refs/heads/main.zip)"
          },
          {
            "Élément": "Code source",
            "Détails": "[vEduardovich/dodari](https://github.com/vEduardovich/dodari), Apache-2.0"
          },
          {
            "Élément": "Lancement",
            "Détails": "Windows : `start_windows.bat` ; Mac : `sh start_mac.sh` ; Ubuntu : `sh start_ubuntu.sh`"
          },
          {
            "Élément": "Minimum",
            "Détails": "Python 3.11 ou plus, 8 Go de RAM, environ 10 Go libres selon le README"
          },
          {
            "Élément": "Prix",
            "Détails": "Gratuit ; les moteurs par abonnement exigent une offre payante"
          }
        ],
        "note": "Version examinée : 2.1. C’est une installation par scripts, pas un installeur signé. Pour le modèle 31b, le README conseille 35 Go ou plus et bien plus de mémoire."
      },
      "privacy": {
        "id": "privacy",
        "title": "Circulation des données et confidentialité",
        "content": [
          "**Avec le moteur local, le modèle tourne sur votre machine ; avec un moteur par abonnement, le texte va au fournisseur.**",
          "Le code désactive les statistiques Gradio et lance la page sans lien de partage public. L’installation télécharge tout de même paquets Python, données linguistiques et modèle."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nous n’avons trouvé aucune politique de confidentialité propre à l’application ; les pages du site du projet concernent ce site."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n’avons pas pu vérifier",
        "items": [
          "**Qualité.** Aucune traduction testée.",
          "**Vitesse.** Les durées publiées n’ont pas été reproduites.",
          "**Linux sans 4090.** Le comportement sur des GPU plus petits reste inconnu.",
          "**Conditions d’usage.** À vous de vérifier auprès du fournisseur si votre offre convient à de longues traductions en lot."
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
            "Application": "[Translate Books with LLMs](/fr/power-local-llm/translate-books-with-llms-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Livres et sous-titres avec un modèle Ollama local ou des fournisseurs cloud"
          },
          {
            "Application": "[PDFMathTranslate](/fr/power-local-llm/pdfmathtranslate-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "PDF scientifiques en gardant la mise en page ; service par défaut en ligne"
          },
          {
            "Application": "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Serveur de traduction auto-hébergé pour textes et fichiers"
          }
        ],
        "note": "Vérifiez plateformes, langues et licences sur chaque page ; aucun n’a été testé face à Dodari."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Dodari traduit-il vers le français ?",
            "a": "Oui, le français figure parmi les douze langues cibles du code consulté."
          },
          {
            "q": "Faut-il un GPU ?",
            "a": "Le README n’exige pas de GPU pour la configuration Windows minimale, mais prévient que Windows est nettement plus lent."
          },
          {
            "q": "Quels fichiers lit-il ?",
            "a": "EPUB, PDF et TXT ; le PDF ressort en EPUB."
          },
          {
            "q": "Où signaler un problème ?",
            "a": "Dans les [issues GitHub](https://github.com/vEduardovich/dodari/issues)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Dodari convient aux lecteurs patients qui traduisent des livres entiers entre les langues listées, de préférence sur un Mac Apple Silicon, et veulent une version bilingue. Écartez-le pour l’allemand, l’espagnol ou le portugais. Pour un texte confidentiel, gardez le moteur local et évitez l’installation par IA."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page du projet Dodari](https://finpin.himion.com/dodari) — consultée le 25 décembre 2026.",
          "[vEduardovich/dodari](https://github.com/vEduardovich/dodari) — README et licence, consultés le 25 décembre 2026.",
          "[dodari.py](https://github.com/vEduardovich/dodari/blob/main/dodari.py) — tableau des langues, moteurs et réglages de lancement, consulté le 25 décembre 2026.",
          "[start_ubuntu.sh](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh) — environnement Linux et modèle, consulté le 25 décembre 2026.",
          "[Version v2.1](https://github.com/vEduardovich/dodari/releases/tag/v2.1) — publiée le 12 octobre 2026.",
          "[Historique des commits](https://github.com/vEduardovich/dodari/commits/main) — derniers changements, consulté le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Translate Books with LLMs](/fr/power-local-llm/translate-books-with-llms-review) — traduction de livres avec Ollama ou le cloud.",
          "[Avis PDFMathTranslate](/fr/power-local-llm/pdfmathtranslate-review) — traduction de PDF en gardant la mise en page.",
          "[Avis LibreTranslate](/fr/power-local-llm/libretranslate-review) — serveur de traduction auto-hébergé.",
          "[Comparatif des applications de traduction IA locale](/fr/power-local-llm/local-ai-translation-apps-compared) — les outils côte à côte.",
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
    "title": "Análisis de Dodari: traduce libros, pero no al español",
    "seoTitle": "Análisis de Dodari: traduce libros, pero no al español",
    "intro": "Dodari es una herramienta gratuita con licencia Apache-2.0 y [página de proyecto](https://finpin.himion.com/dodari) propia que traduce libros EPUB, PDF y TXT desde una interfaz web local. El análisis se basa en la página, el README y el código en torno a la versión 2.1, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "Análisis de Dodari: traducción de libros con IA local y gratis para EPUB, PDF y TXT. Qué idiomas faltan, lo lenta que puede ser y cuándo sale el texto.",
    "twitterDescription": "Dodari: traductor de libros gratuito con motor Gemma local. El español, el alemán y el portugués no son idiomas de destino.",
    "audience": "Lectores que quieren traducir libros enteros en su ordenador y conocer antes los límites.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis Dodari",
    "targetKeywords": [
      "análisis Dodari",
      "dodari traductor",
      "dodari github",
      "traducir epub ia local",
      "dodari ollama",
      "traductor de libros gemma 4",
      "traducir libro pdf en local"
    ],
    "current_models_mentioned": [
      "Gemma 4 e4b",
      "Gemma 4 31b"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "RTX 4090"
    ],
    "leadAnswerBlock": "**Dodari traduce libros enteros en tu ordenador con un modelo Gemma 4 local, o con tu suscripción a Claude o ChatGPT.** **Su código enumera doce idiomas de destino, y el español no está entre ellos.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿La traducción con Dodari es realmente local?",
        "answer": "Sí con el motor local por defecto, una vez descargado el modelo. Si eliges Claude o Codex, o la vía de instalación con IA, el texto del libro se envía a Anthropic u OpenAI con tu cuenta.",
        "bullets": [
          "La versión v2.1 es del 12 de octubre de 2026; el último commit de fondo, del 5 de noviembre de 2026.",
          "Funciona en macOS, Windows y Ubuntu con scripts; se usa en el navegador en 127.0.0.1.",
          "Gratis y de código abierto; los motores por suscripción exigen un plan de pago de Claude o ChatGPT."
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
        "label": "Antes de instalar Dodari",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Dodari?",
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
            "text": "Dodari es una app de código abierto que traduce libros EPUB, PDF y TXT con un modelo local o por suscripción."
          },
          {
            "type": "plain-terms",
            "text": "Ejecutas un script, abres una página en el navegador, sueltas un libro y eliges idioma. Obtienes una traducción y una copia bilingüe."
          }
        ],
        "items": [
          "Mantenimiento: último commit de fondo el 5 de noviembre de 2026, sin aviso de abandono.",
          "Motor local: Gemma 4 con MLX en Mac, Ollama en Windows y vLLM en Ubuntu.",
          "Los PDF salen como EPUB.",
          "El desarrollador publica tiempos largos, sobre todo en portátiles Windows."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la página, el README y el código, leídos el 25 de diciembre de 2026. No se probaron calidad ni velocidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Dodari",
        "content": "**Revisa la lista de idiomas y tu equipo antes de descargar varios gigabytes.**",
        "items": [
          "No se dice de entrada: la [tabla de idiomas del código](https://github.com/vEduardovich/dodari/blob/main/dodari.py) incluye coreano, inglés, japonés, chino simplificado, francés, italiano, neerlandés, danés, sueco, noruego, árabe y persa. Faltan español, alemán y portugués.",
          "La vía de [instalación con IA](https://github.com/vEduardovich/dodari#readme) exige Codex o Claude Code con plan de pago y configura un motor por suscripción, ChatGPT por defecto, en lugar del modelo local. Además pide dar al asistente permisos para instalar software.",
          "Velocidad según el [README](https://github.com/vEduardovich/dodari#readme) del desarrollador: la novela 1984 tardó 133 minutos en un M1 Pro con 16 GB, y una página 15 minutos en un portátil LG Gram de 2020.",
          "Los PDF se guardan como EPUB, con fórmulas y tablas complejas como imágenes. En Windows, el proyecto bloquea la traducción de PDF si la ruta del archivo tiene caracteres no ASCII, como tildes.",
          "El [script de Ubuntu](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh) cita CUDA 12.1 o superior y una RTX 4090 de 24 GB como entorno, y descarga un modelo de unos 20 GB."
        ],
        "note": "Tiempos y requisitos son declaraciones del desarrollador. PromptQuorum no los ha medido."
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es Dodari?",
        "content": [
          "**Dodari es un traductor de libros: de un archivo EPUB, PDF o TXT saca una traducción y una versión bilingüe.** Detecta idioma de origen y género, ofrece tonos, mantiene un glosario de nombres y reanuda trabajos interrumpidos.",
          "La interfaz es una página web local en `http://127.0.0.1:7860`. Un [plugin de Claude](https://github.com/vEduardovich/dodari/blob/main/plugins/dodari-claude/README.md) aparte del mismo repositorio solo admite EPUB y TXT y envía el texto a Anthropic u OpenAI."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga el ZIP o clona el repositorio; la [página del proyecto](https://finpin.himion.com/dodari) presenta la app.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Página del proyecto",
            "Detalles": "[finpin.himion.com/dodari](https://finpin.himion.com/dodari)"
          },
          {
            "Elemento": "Descarga",
            "Detalles": "[ZIP de la rama principal](https://github.com/vEduardovich/dodari/archive/refs/heads/main.zip)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[vEduardovich/dodari](https://github.com/vEduardovich/dodari), Apache-2.0"
          },
          {
            "Elemento": "Arranque",
            "Detalles": "Windows: `start_windows.bat`; Mac: `sh start_mac.sh`; Ubuntu: `sh start_ubuntu.sh`"
          },
          {
            "Elemento": "Mínimo",
            "Detalles": "Python 3.11 o superior, 8 GB de RAM y unos 10 GB libres, según el README"
          },
          {
            "Elemento": "Precio",
            "Detalles": "Gratis; los motores por suscripción exigen plan de pago"
          }
        ],
        "note": "Versión revisada: 2.1. Es una instalación por scripts, no un instalador firmado. Para el modelo 31b el README recomienda 35 GB o más y bastante más memoria."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con el motor local, el modelo corre en tu equipo; con un motor por suscripción, el texto va al proveedor.**",
          "El código desactiva la analítica de Gradio y abre la página sin enlace público. La instalación descarga igualmente paquetes de Python, datos lingüísticos y el modelo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No encontramos una política de privacidad propia de la app; las páginas del sitio del proyecto tratan del sitio web."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Calidad.** No probamos ninguna traducción.",
          "**Velocidad.** No reprodujimos los tiempos publicados.",
          "**Linux sin 4090.** No sabemos cómo se comporta en GPU menores.",
          "**Condiciones de uso.** Comprueba con el proveedor si tu plan sirve para traducciones largas por lotes."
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
            "Aplicación": "[Translate Books with LLMs](/es/power-local-llm/translate-books-with-llms-review)",
            "Funciona en": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Libros y subtítulos con un modelo local de Ollama o proveedores en la nube"
          },
          {
            "Aplicación": "[PDFMathTranslate](/es/power-local-llm/pdfmathtranslate-review)",
            "Funciona en": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "PDF científicos conservando el diseño; servicio por defecto en línea"
          },
          {
            "Aplicación": "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Funciona en": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "Servidor de traducción autoalojado para texto y archivos"
          }
        ],
        "note": "Comprueba plataformas, idiomas y licencias en cada página; ninguno se probó frente a Dodari."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Dodari traduce al español?",
            "a": "No. El español no figura entre los idiomas de destino del código revisado; mira las alternativas."
          },
          {
            "q": "¿Hace falta GPU?",
            "a": "El README no la exige para la configuración mínima de Windows, pero avisa de que Windows es bastante más lento."
          },
          {
            "q": "¿Qué archivos lee?",
            "a": "EPUB, PDF y TXT; el PDF sale como EPUB."
          },
          {
            "q": "¿Dónde informo de un problema?",
            "a": "En las [incidencias de GitHub](https://github.com/vEduardovich/dodari/issues)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Dodari encaja con lectores pacientes que traducen libros enteros entre los idiomas listados, idealmente en un Mac con Apple Silicon, y quieren una copia bilingüe. No sirve para traducir al español. Con textos confidenciales, mantén el motor local y evita la instalación con IA."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página del proyecto Dodari](https://finpin.himion.com/dodari) — consultada el 25 de diciembre de 2026.",
          "[vEduardovich/dodari](https://github.com/vEduardovich/dodari) — README y licencia, consultados el 25 de diciembre de 2026.",
          "[dodari.py](https://github.com/vEduardovich/dodari/blob/main/dodari.py) — tabla de idiomas, motores y ajustes de arranque, consultado el 25 de diciembre de 2026.",
          "[start_ubuntu.sh](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh) — entorno Linux y modelo, consultado el 25 de diciembre de 2026.",
          "[Versión v2.1](https://github.com/vEduardovich/dodari/releases/tag/v2.1) — publicada el 12 de octubre de 2026.",
          "[Historial de commits](https://github.com/vEduardovich/dodari/commits/main) — últimos cambios, consultado el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Translate Books with LLMs](/es/power-local-llm/translate-books-with-llms-review) — traducción de libros con Ollama o la nube.",
          "[Análisis de PDFMathTranslate](/es/power-local-llm/pdfmathtranslate-review) — traducción de PDF conservando el diseño.",
          "[Análisis de LibreTranslate](/es/power-local-llm/libretranslate-review) — servidor de traducción autoalojado.",
          "[Comparativa de apps de traducción con IA local](/es/power-local-llm/local-ai-translation-apps-compared) — herramientas lado a lado.",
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
    "title": "Análise do Dodari: traduz livros, mas não para português",
    "seoTitle": "Análise do Dodari: traduz livros, mas não para português",
    "intro": "O Dodari é uma ferramenta gratuita sob Apache-2.0, com [página de projeto](https://finpin.himion.com/dodari) própria, que traduz livros EPUB, PDF e TXT por uma interface web local. A análise se baseia na página, no README e no código em torno da versão 2.1, lidos em 25 de dezembro de 2026; o PromptQuorum não a instalou nem testou.",
    "metaDescription": "Análise do Dodari: tradução de livros com IA local e grátis para EPUB, PDF e TXT. Que idiomas faltam, quão lenta pode ser e quando o texto sai do PC.",
    "twitterDescription": "Dodari: tradutor de livros gratuito com motor Gemma local. Português, espanhol e alemão não são idiomas de destino.",
    "audience": "Leitores que querem traduzir livros inteiros no próprio computador e saber os limites antes.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise Dodari",
    "targetKeywords": [
      "análise Dodari",
      "dodari tradutor",
      "dodari github",
      "traduzir epub ia local",
      "dodari ollama",
      "tradutor de livros gemma 4",
      "traduzir livro pdf local"
    ],
    "current_models_mentioned": [
      "Gemma 4 e4b",
      "Gemma 4 31b"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "RTX 4090"
    ],
    "leadAnswerBlock": "**O Dodari traduz livros inteiros no seu computador com um modelo Gemma 4 local, ou pela sua assinatura do Claude ou ChatGPT.** **O código lista doze idiomas de destino, e o português não está entre eles.**",
    "quickAnswerTop": {
      "pt": {
        "question": "A tradução com o Dodari é realmente local?",
        "answer": "Sim com o motor local padrão, depois de baixar o modelo. Se você escolher Claude ou Codex, ou a instalação com IA, o texto do livro vai para a Anthropic ou a OpenAI na sua conta.",
        "bullets": [
          "A versão v2.1 é de 12 de outubro de 2026; o último commit relevante, de 5 de novembro de 2026.",
          "Roda em macOS, Windows e Ubuntu por scripts; o uso é pelo navegador em 127.0.0.1.",
          "Grátis e de código aberto; os motores por assinatura exigem plano pago do Claude ou ChatGPT."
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
        "label": "Antes de instalar o Dodari",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Dodari?",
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
            "text": "O Dodari é um app de código aberto que traduz livros EPUB, PDF e TXT com modelo local ou por assinatura."
          },
          {
            "type": "plain-terms",
            "text": "Você roda um script, abre uma página no navegador, solta um livro e escolhe o idioma. Recebe uma tradução e uma cópia bilíngue."
          }
        ],
        "items": [
          "Manutenção: último commit relevante em 5 de novembro de 2026, sem alerta de abandono.",
          "Motor local: Gemma 4 com MLX no Mac, Ollama no Windows e vLLM no Ubuntu.",
          "PDFs saem como EPUB.",
          "O desenvolvedor publica tempos longos, sobretudo em notebooks Windows."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado na página, no README e no código, lidos em 25 de dezembro de 2026. Qualidade e velocidade não foram testadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Dodari",
        "content": "**Confira a lista de idiomas e o hardware antes de baixar vários gigabytes.**",
        "items": [
          "Não é dito de cara: a [tabela de idiomas no código](https://github.com/vEduardovich/dodari/blob/main/dodari.py) traz coreano, inglês, japonês, chinês simplificado, francês, italiano, holandês, dinamarquês, sueco, norueguês, árabe e persa. Faltam português, espanhol e alemão.",
          "A rota de [instalação com IA](https://github.com/vEduardovich/dodari#readme) exige Codex ou Claude Code com plano pago e define um motor por assinatura, ChatGPT por padrão, em vez do modelo local. Também pede que você dê ao assistente permissão para instalar programas.",
          "Velocidade segundo o [README](https://github.com/vEduardovich/dodari#readme) do desenvolvedor: o romance 1984 levou 133 minutos num M1 Pro com 16 GB, e uma página 15 minutos num notebook LG Gram de 2020.",
          "PDFs são salvos como EPUB, com fórmulas e tabelas complexas como imagens. No Windows, o projeto bloqueia a tradução de PDF se o caminho do arquivo tiver caracteres não ASCII, como acentos.",
          "O [script do Ubuntu](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh) cita CUDA 12.1 ou superior e uma RTX 4090 de 24 GB como ambiente, e baixa um modelo de cerca de 20 GB."
        ],
        "note": "Tempos e requisitos são declarações do desenvolvedor. O PromptQuorum não os mediu."
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o Dodari?",
        "content": [
          "**O Dodari é um tradutor de livros: de um arquivo EPUB, PDF ou TXT saem uma tradução e uma versão bilíngue.** Detecta idioma de origem e gênero, oferece tons, mantém um glossário de nomes e retoma trabalhos interrompidos.",
          "A interface é uma página web local em `http://127.0.0.1:7860`. Um [plugin do Claude](https://github.com/vEduardovich/dodari/blob/main/plugins/dodari-claude/README.md) separado, no mesmo repositório, só aceita EPUB e TXT e envia o texto à Anthropic ou à OpenAI."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o ZIP ou clone o repositório; a [página do projeto](https://finpin.himion.com/dodari) apresenta o app.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Página do projeto",
            "Detalhes": "[finpin.himion.com/dodari](https://finpin.himion.com/dodari)"
          },
          {
            "Item": "Download",
            "Detalhes": "[ZIP do ramo principal](https://github.com/vEduardovich/dodari/archive/refs/heads/main.zip)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[vEduardovich/dodari](https://github.com/vEduardovich/dodari), Apache-2.0"
          },
          {
            "Item": "Início",
            "Detalhes": "Windows: `start_windows.bat`; Mac: `sh start_mac.sh`; Ubuntu: `sh start_ubuntu.sh`"
          },
          {
            "Item": "Mínimo",
            "Detalhes": "Python 3.11 ou superior, 8 GB de RAM e cerca de 10 GB livres, segundo o README"
          },
          {
            "Item": "Preço",
            "Detalhes": "Grátis; motores por assinatura exigem plano pago"
          }
        ],
        "note": "Versão analisada: 2.1. É uma instalação por scripts, não um instalador assinado. Para o modelo 31b o README recomenda 35 GB ou mais e bem mais memória."
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com o motor local, o modelo roda no seu computador; com motor por assinatura, o texto vai ao provedor.**",
          "O código desliga as estatísticas do Gradio e abre a página sem link público. A instalação ainda baixa pacotes Python, dados de idioma e o modelo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não encontramos política de privacidade própria do app; as páginas do site do projeto tratam do site."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Qualidade.** Não testamos nenhuma tradução.",
          "**Velocidade.** Os tempos publicados não foram reproduzidos.",
          "**Linux sem 4090.** Não sabemos o comportamento em GPUs menores.",
          "**Termos de uso.** Veja com o provedor se o seu plano serve para traduções longas em lote."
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
            "Aplicativo": "[Translate Books with LLMs](/pt/power-local-llm/translate-books-with-llms-review)",
            "Roda em": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Livros e legendas com modelo Ollama local ou provedores em nuvem"
          },
          {
            "Aplicativo": "[PDFMathTranslate](/pt/power-local-llm/pdfmathtranslate-review)",
            "Roda em": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "PDFs científicos mantendo o layout; serviço padrão online"
          },
          {
            "Aplicativo": "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Roda em": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Servidor de tradução auto-hospedado para texto e arquivos"
          }
        ],
        "note": "Confira plataformas, idiomas e licenças em cada página; nenhum foi testado contra o Dodari."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Dodari traduz para português?",
            "a": "Não. O português não está entre os idiomas de destino do código lido; veja as alternativas."
          },
          {
            "q": "Preciso de GPU?",
            "a": "O README não exige GPU na configuração mínima do Windows, mas avisa que o Windows é bem mais lento."
          },
          {
            "q": "Que arquivos ele lê?",
            "a": "EPUB, PDF e TXT; o PDF sai como EPUB."
          },
          {
            "q": "Onde relato um problema?",
            "a": "Nas [issues do GitHub](https://github.com/vEduardovich/dodari/issues)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Dodari serve a leitores pacientes que traduzem livros inteiros entre os idiomas listados, de preferência num Mac com Apple Silicon, e querem cópia bilíngue. Não serve para traduzir para o português. Com textos sigilosos, mantenha o motor local e evite a instalação com IA."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do projeto Dodari](https://finpin.himion.com/dodari) — consultada em 25 de dezembro de 2026.",
          "[vEduardovich/dodari](https://github.com/vEduardovich/dodari) — README e licença, consultados em 25 de dezembro de 2026.",
          "[dodari.py](https://github.com/vEduardovich/dodari/blob/main/dodari.py) — tabela de idiomas, motores e opções de inicialização, consultado em 25 de dezembro de 2026.",
          "[start_ubuntu.sh](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh) — ambiente Linux e modelo, consultado em 25 de dezembro de 2026.",
          "[Versão v2.1](https://github.com/vEduardovich/dodari/releases/tag/v2.1) — publicada em 12 de outubro de 2026.",
          "[Histórico de commits](https://github.com/vEduardovich/dodari/commits/main) — últimas mudanças, consultado em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Translate Books with LLMs](/pt/power-local-llm/translate-books-with-llms-review) — tradução de livros com Ollama ou nuvem.",
          "[Análise do PDFMathTranslate](/pt/power-local-llm/pdfmathtranslate-review) — tradução de PDF mantendo o layout.",
          "[Análise do LibreTranslate](/pt/power-local-llm/libretranslate-review) — servidor de tradução auto-hospedado.",
          "[Comparativo de apps de tradução com IA local](/pt/power-local-llm/local-ai-translation-apps-compared) — ferramentas lado a lado.",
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
    "title": "Dodariレビュー：EPUBとPDFをローカル翻訳する無料ツール",
    "seoTitle": "Dodariレビュー：EPUBとPDFをローカル翻訳する無料ツール",
    "intro": "Dodariは[公式ページ](https://finpin.himion.com/dodari)を持つApache-2.0の無料ツールで、EPUB・PDF・TXTの本をローカルのWeb画面から翻訳します。本記事は2026年12月25日に読んだ公式ページ、README、バージョン2.1前後のソースコードに基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Dodariレビュー：EPUB・PDF・TXTの本をローカルAIで翻訳する無料ツール。対応言語、処理時間の目安、文章がPCの外に出る条件を整理します。",
    "twitterDescription": "DodariはローカルのGemmaで本を翻訳する無料ツール。日本語に対応しますが、ドイツ語などは翻訳先にありません。",
    "audience": "本を丸ごと自分のPCで翻訳したく、先に制限を知りたい読者。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Dodari レビュー",
    "targetKeywords": [
      "Dodari レビュー",
      "dodari 翻訳",
      "dodari github",
      "epub ローカル翻訳 AI",
      "dodari ollama",
      "gemma 4 書籍翻訳",
      "pdf 本 翻訳 ローカル"
    ],
    "current_models_mentioned": [
      "Gemma 4 e4b",
      "Gemma 4 31b"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "RTX 4090"
    ],
    "leadAnswerBlock": "**Dodariは本を丸ごと、ローカルのGemma 4モデル、またはClaudeかChatGPTの契約を使って翻訳します。** **コード上の翻訳先は12言語で日本語は含まれますが、ドイツ語・スペイン語・ポルトガル語はありません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Dodariの翻訳は本当にローカルですか？",
        "answer": "初期設定のローカルエンジンなら、モデル取得後はそうです。ClaudeやCodexのエンジン、または「AIでインストール」を選ぶと、本の本文は自分のアカウントでAnthropicやOpenAIに送られます。",
        "bullets": [
          "v2.1は2026年10月12日付、直近の実質的なコミットは2026年11月5日です。",
          "macOS・Windows・Ubuntuでスクリプトから起動し、127.0.0.1のブラウザ画面で使います。",
          "本体は無料。契約型エンジンにはClaudeやChatGPTの有料プランが必要です。"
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
        "label": "Dodariをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Dodariとは？",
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
            "text": "DodariはEPUB・PDF・TXTの本をローカルまたは契約中のAIで翻訳するオープンソースアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "スクリプトを実行し、ブラウザで画面を開き、本を置いて言語を選びます。訳文版と対訳版が出力されます。"
          }
        ],
        "items": [
          "保守状況：直近の実質的コミットは2026年11月5日で、放置の警告は不要です。",
          "ローカルエンジン：MacはMLX、WindowsはOllama、UbuntuはvLLMでGemma 4を動かします。",
          "PDFはEPUBとして出力されます。",
          "開発者は特にWindowsノートで長時間かかると公表しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式ページ、README、ソースコード（2026年12月25日閲覧）に基づきます。品質と速度は検証していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Dodariをインストールする前に",
        "content": "**数GBをダウンロードする前に、対応言語と手元の機器を確認してください。**",
        "items": [
          "[コードの言語表](https://github.com/vEduardovich/dodari/blob/main/dodari.py)にあるのは韓国語、英語、日本語、中国語（簡体字）、フランス語、イタリア語、オランダ語、デンマーク語、スウェーデン語、ノルウェー語、アラビア語、ペルシア語です。ドイツ語、スペイン語、ポルトガル語はありません。",
          "[AIでインストール](https://github.com/vEduardovich/dodari#readme)する手順は、有料プランのCodexかClaude Codeが必要で、ローカルモデルではなく契約型エンジン（初期はChatGPT）を設定します。アシスタントにソフト導入の権限を与える操作も求められます。",
          "速度は開発者の[README](https://github.com/vEduardovich/dodari#readme)によると、小説『1984』がM1 Pro（16GB）で133分、2020年のLG Gramでは1ページに15分です。",
          "PDFはEPUBで保存され、複雑な数式や表は画像になります。Windowsでは、ファイルのパスに日本語などの非ASCII文字があるとPDF翻訳が止められます。",
          "[Ubuntu用スクリプト](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh)は環境としてCUDA 12.1以降と24GBのRTX 4090を挙げ、約20GBのモデルを取得します。"
        ],
        "note": "時間と要件は開発者の説明です。PromptQuorumは測定していません。"
      },
      "overview": {
        "id": "what-is",
        "title": "Dodariとは？",
        "content": [
          "**Dodariは書籍翻訳ツールで、EPUB・PDF・TXTから訳文版と対訳版を作ります。** 原文の言語とジャンルを判定し、文体を選べ、固有名詞の用語集を保ち、中断した作業を再開できます。",
          "画面は`http://127.0.0.1:7860`のローカルWebページです。同じリポジトリの[Claudeプラグイン](https://github.com/vEduardovich/dodari/blob/main/plugins/dodari-claude/README.md)はEPUBとTXTのみ対応で、文章をAnthropicかOpenAIに送ります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**ZIPを取得するかリポジトリをクローンします。アプリの紹介は[公式ページ](https://finpin.himion.com/dodari)にあります。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "公式ページ",
            "内容": "[finpin.himion.com/dodari](https://finpin.himion.com/dodari)"
          },
          {
            "項目": "ダウンロード",
            "内容": "[メインブランチのZIP](https://github.com/vEduardovich/dodari/archive/refs/heads/main.zip)"
          },
          {
            "項目": "ソースコード",
            "内容": "[vEduardovich/dodari](https://github.com/vEduardovich/dodari)、Apache-2.0"
          },
          {
            "項目": "起動",
            "内容": "Windows：`start_windows.bat`、Mac：`sh start_mac.sh`、Ubuntu：`sh start_ubuntu.sh`"
          },
          {
            "項目": "最低条件",
            "内容": "READMEではPython 3.11以上、RAM 8GB、空き約10GB"
          },
          {
            "項目": "価格",
            "内容": "無料（契約型エンジンは有料プランが必要）"
          }
        ],
        "note": "確認したバージョン：2.1。署名付きインストーラーではなくスクリプトでの導入です。31bモデルには35GB以上と多くのメモリが推奨されています。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ローカルエンジンではモデルがPC上で動き、契約型エンジンでは文章が事業者に送られます。**",
          "コードはGradioの解析を無効にし、公開共有リンクなしで画面を起動します。導入時にはPythonパッケージ、言語データ、モデルの取得があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "アプリ専用のプライバシー声明は見つかりませんでした。公式サイトの規約類はサイトに関するものです。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**品質。** 翻訳は一切試していません。",
          "**速度。** 公表値は再現していません。",
          "**4090以外のLinux。** 小さいGPUでの動作は確認できていません。",
          "**利用規約。** 長時間の一括翻訳が契約プランに適するかは事業者に確認してください。"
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
            "アプリ": "[Translate Books with LLMs](/ja/power-local-llm/translate-books-with-llms-review)",
            "対応環境": "Windows、macOS、Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "ローカルのOllamaかクラウドで本と字幕を翻訳"
          },
          {
            "アプリ": "[PDFMathTranslate](/ja/power-local-llm/pdfmathtranslate-review)",
            "対応環境": "Windows、macOS、Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "レイアウトを保つ論文PDF翻訳。初期サービスはオンライン"
          },
          {
            "アプリ": "[LibreTranslate](/ja/power-local-llm/libretranslate-review)",
            "対応環境": "Windows、macOS、Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "テキストとファイルを扱う自前ホストの翻訳サーバー"
          }
        ],
        "note": "対応環境、言語、ライセンスは各ページで確認してください。Dodariとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Dodariは日本語に翻訳できますか？",
            "a": "はい。確認したコードの翻訳先に日本語があり、画面の表示言語にも日本語があります。"
          },
          {
            "q": "GPUは必要ですか？",
            "a": "READMEはWindowsの最低構成でGPUを必須としていませんが、Windowsはかなり遅いと注意しています。"
          },
          {
            "q": "どのファイルに対応しますか？",
            "a": "EPUB、PDF、TXTです。PDFはEPUBで出力されます。"
          },
          {
            "q": "不具合の報告先は？",
            "a": "[GitHub Issues](https://github.com/vEduardovich/dodari/issues)です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Dodariは、掲載言語の間で本を丸ごと訳し、対訳版が欲しくて時間をかけられる読者に向きます。できればApple SiliconのMacが適しています。機密の文章はローカルエンジンのまま使い、AIでのインストール手順は避けてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Dodari公式ページ](https://finpin.himion.com/dodari)（2026年12月25日確認）。",
          "[vEduardovich/dodari](https://github.com/vEduardovich/dodari)：READMEとライセンス（2026年12月25日確認）。",
          "[dodari.py](https://github.com/vEduardovich/dodari/blob/main/dodari.py)：言語表、エンジン、起動設定（2026年12月25日確認）。",
          "[start_ubuntu.sh](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh)：Linux環境とモデル（2026年12月25日確認）。",
          "[リリースv2.1](https://github.com/vEduardovich/dodari/releases/tag/v2.1)：2026年10月12日公開。",
          "[コミット履歴](https://github.com/vEduardovich/dodari/commits/main)：最近の変更（2026年12月25日確認）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Translate Books with LLMsレビュー](/ja/power-local-llm/translate-books-with-llms-review)：Ollamaやクラウドでの書籍翻訳。",
          "[PDFMathTranslateレビュー](/ja/power-local-llm/pdfmathtranslate-review)：レイアウトを保つPDF翻訳。",
          "[LibreTranslateレビュー](/ja/power-local-llm/libretranslate-review)：自前ホストの翻訳サーバー。",
          "[ローカルAI翻訳アプリ比較](/ja/power-local-llm/local-ai-translation-apps-compared)：翻訳ツールを並べて比較。",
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
    "title": "Dodari评测：本地翻译EPUB与PDF书籍的免费工具",
    "seoTitle": "Dodari评测：本地翻译EPUB与PDF书籍的免费工具",
    "intro": "Dodari是一款Apache-2.0许可的免费工具，有自己的[项目页面](https://finpin.himion.com/dodari)，通过本地网页界面翻译EPUB、PDF和TXT书籍。本文依据2026年12月25日阅读的项目页面、README和2.1版前后的源代码；PromptQuorum未安装也未测试。",
    "metaDescription": "Dodari评测：用本地AI免费翻译EPUB、PDF和TXT整本书。梳理支持的目标语言、缺少哪些语言、可能有多慢，以及什么情况下书中文字会离开你的电脑。",
    "twitterDescription": "Dodari是用本地Gemma翻译书籍的免费工具。支持中文，但德语、西班牙语和葡萄牙语不在目标语言中。",
    "audience": "想在自己电脑上翻译整本书、并希望先了解限制的读者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Dodari评测",
    "targetKeywords": [
      "Dodari评测",
      "dodari翻译",
      "dodari github",
      "epub本地AI翻译",
      "dodari ollama",
      "gemma 4书籍翻译",
      "本地翻译pdf书"
    ],
    "current_models_mentioned": [
      "Gemma 4 e4b",
      "Gemma 4 31b"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "RTX 4090"
    ],
    "leadAnswerBlock": "**Dodari可用本地Gemma 4模型，或你的Claude、ChatGPT订阅来翻译整本书。** **代码中的目标语言共十二种，包含简体中文，但没有德语、西班牙语和葡萄牙语。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Dodari的翻译真的在本地完成吗？",
        "answer": "使用默认的本地引擎时，模型下载完成后是本地的。若选择Claude或Codex引擎，或走“用AI安装”的路径，书中文字会以你的账号发送给Anthropic或OpenAI。",
        "bullets": [
          "v2.1发布于2026年10月12日；最近一次实质提交为2026年11月5日。",
          "在macOS、Windows和Ubuntu上用脚本启动，在浏览器访问127.0.0.1使用。",
          "软件免费开源；订阅引擎需要付费的Claude或ChatGPT套餐。"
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
        "label": "安装 Dodari 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Dodari 是什么？",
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
            "text": "Dodari是一款开源应用，用本地或订阅的AI模型翻译EPUB、PDF和TXT书籍。"
          },
          {
            "type": "plain-terms",
            "text": "运行脚本，在浏览器打开页面，放入书籍并选择语言，即可得到译本和双语对照本。"
          }
        ],
        "items": [
          "维护情况：最近实质提交为2026年11月5日，无需过时警告。",
          "本地引擎：Mac用MLX、Windows用Ollama、Ubuntu用vLLM运行Gemma 4。",
          "PDF输入会以EPUB输出。",
          "开发者公布的耗时较长，Windows笔记本尤甚。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据2026年12月25日阅读的项目页面、README和源代码。未测试质量和速度。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Dodari 之前",
        "content": "**下载数GB之前，先核对语言列表和你的硬件。**",
        "items": [
          "不显眼的一点：[代码中的语言表](https://github.com/vEduardovich/dodari/blob/main/dodari.py)只有韩语、英语、日语、中文（简体）、法语、意大利语、荷兰语、丹麦语、瑞典语、挪威语、阿拉伯语和波斯语，没有德语、西班牙语和葡萄牙语。",
          "[用AI安装](https://github.com/vEduardovich/dodari#readme)的路径需要付费套餐的Codex或Claude Code，并设置订阅引擎（默认ChatGPT），而不是本地模型；过程中还要你授予助手安装软件的权限。",
          "速度据开发者的[README](https://github.com/vEduardovich/dodari#readme)：小说《1984》在16GB的M1 Pro上用时133分钟，在2020款LG Gram笔记本上一页要15分钟。",
          "PDF会保存为EPUB，复杂公式和表格以图片嵌入。在Windows上，文件路径含中文等非ASCII字符时，项目会阻止PDF翻译。",
          "[Ubuntu脚本](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh)写明环境为CUDA 12.1以上和24GB的RTX 4090，并下载约20GB的模型。"
        ],
        "note": "耗时与要求均为开发者自述。PromptQuorum未做测量。"
      },
      "overview": {
        "id": "what-is",
        "title": "Dodari 是什么？",
        "content": [
          "**Dodari是书籍翻译工具：由EPUB、PDF或TXT生成译本和双语本。** 它自动识别原文语言和体裁，可选语气，用术语表统一专名，并能续传中断的任务。",
          "界面是位于`http://127.0.0.1:7860`的本地网页。同一仓库里另有[Claude插件](https://github.com/vEduardovich/dodari/blob/main/plugins/dodari-claude/README.md)，仅支持EPUB和TXT，会把文字发送给Anthropic或OpenAI。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**下载ZIP或克隆仓库；应用介绍见[项目页面](https://finpin.himion.com/dodari)。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "项目页面",
            "说明": "[finpin.himion.com/dodari](https://finpin.himion.com/dodari)"
          },
          {
            "项目": "下载",
            "说明": "[主分支ZIP](https://github.com/vEduardovich/dodari/archive/refs/heads/main.zip)"
          },
          {
            "项目": "源代码",
            "说明": "[vEduardovich/dodari](https://github.com/vEduardovich/dodari)，Apache-2.0"
          },
          {
            "项目": "启动",
            "说明": "Windows：`start_windows.bat`；Mac：`sh start_mac.sh`；Ubuntu：`sh start_ubuntu.sh`"
          },
          {
            "项目": "最低要求",
            "说明": "README列出Python 3.11以上、8GB内存、约10GB可用空间"
          },
          {
            "项目": "价格",
            "说明": "免费；订阅引擎需付费套餐"
          }
        ],
        "note": "本次查看版本：2.1。以脚本方式安装，并非带签名的安装程序。31b模型建议35GB以上空间和更多内存。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**本地引擎在你的电脑上运行模型；订阅引擎会把文字交给服务商。**",
          "代码关闭了Gradio分析，并在没有公开分享链接的情况下启动页面。安装时仍会下载Python包、语言数据和模型。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未找到专门针对该应用的隐私声明；项目网站的政策页面针对网站本身。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们无法核实的内容",
        "items": [
          "**质量。** 未测试任何译文。",
          "**速度。** 未复现公布的耗时。",
          "**没有4090的Linux。** 较小显卡上的表现不明。",
          "**使用条款。** 长时间批量翻译是否符合你的套餐，请向服务商确认。"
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
            "应用": "[Translate Books with LLMs](/zh/power-local-llm/translate-books-with-llms-review)",
            "运行平台": "Windows、macOS、Linux",
            "价格／许可证": "免费 / AGPL-3.0",
            "主要区别": "用本地Ollama或云端服务翻译书籍和字幕"
          },
          {
            "应用": "[PDFMathTranslate](/zh/power-local-llm/pdfmathtranslate-review)",
            "运行平台": "Windows、macOS、Linux",
            "价格／许可证": "免费 / AGPL-3.0",
            "主要区别": "保留版式的论文PDF翻译；默认服务为在线"
          },
          {
            "应用": "[LibreTranslate](/zh/power-local-llm/libretranslate-review)",
            "运行平台": "Windows、macOS、Linux",
            "价格／许可证": "免费 / AGPL-3.0",
            "主要区别": "可自建的文本与文件翻译服务器"
          }
        ],
        "note": "平台、语言和许可证请以各页面为准；均未与Dodari做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Dodari能译成中文吗？",
            "a": "可以。所读代码的目标语言包含简体中文，界面语言也有中文。"
          },
          {
            "q": "需要显卡吗？",
            "a": "README对Windows最低配置没有要求GPU，但提醒Windows明显更慢。"
          },
          {
            "q": "支持哪些文件？",
            "a": "EPUB、PDF和TXT；PDF以EPUB输出。"
          },
          {
            "q": "在哪里报告问题？",
            "a": "到[GitHub Issues](https://github.com/vEduardovich/dodari/issues)。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Dodari适合愿意等待、在所列语言之间翻译整本书并需要双语对照的读者，最好用Apple Silicon的Mac。内容敏感时请保持本地引擎，并避开“用AI安装”的路径。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Dodari项目页面](https://finpin.himion.com/dodari)，2026年12月25日查阅。",
          "[vEduardovich/dodari](https://github.com/vEduardovich/dodari)：README与许可证，2026年12月25日查阅。",
          "[dodari.py](https://github.com/vEduardovich/dodari/blob/main/dodari.py)：语言表、引擎和启动设置，2026年12月25日查阅。",
          "[start_ubuntu.sh](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh)：Linux环境与模型，2026年12月25日查阅。",
          "[v2.1版本](https://github.com/vEduardovich/dodari/releases/tag/v2.1)：2026年10月12日发布。",
          "[提交记录](https://github.com/vEduardovich/dodari/commits/main)：最近改动，2026年12月25日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Translate Books with LLMs评测](/zh/power-local-llm/translate-books-with-llms-review)：用Ollama或云端翻译书籍。",
          "[PDFMathTranslate评测](/zh/power-local-llm/pdfmathtranslate-review)：保留版式的PDF翻译。",
          "[LibreTranslate评测](/zh/power-local-llm/libretranslate-review)：可自建的翻译服务器。",
          "[本地AI翻译应用对比](/zh/power-local-llm/local-ai-translation-apps-compared)：翻译工具并列比较。",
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
    "title": "مراجعة Dodari: ترجمة الكتب محليًا على حاسوبك مجانًا",
    "seoTitle": "مراجعة Dodari: ترجمة الكتب محليًا على حاسوبك مجانًا",
    "intro": "Dodari أداة مجانية برخصة Apache-2.0 لها [صفحة مشروع](https://finpin.himion.com/dodari) خاصة، تترجم كتب EPUB وPDF وTXT عبر واجهة ويب محلية. تستند المراجعة إلى صفحة المشروع وملف README وشيفرة الإصدار 2.1 المقروءة في 25 ديسمبر 2026؛ لم يثبّتها PromptQuorum ولم يختبرها.",
    "metaDescription": "مراجعة Dodari: ترجمة كتب EPUB وPDF وTXT بذكاء اصطناعي محلي مجانًا. اللغات المتاحة، ومدى البطء، ومتى يغادر النص جهازك.",
    "twitterDescription": "Dodari مترجم كتب مجاني بمحرك Gemma محلي. يدعم العربية، لكن الألمانية والإسبانية والبرتغالية ليست من لغات الهدف.",
    "audience": "قرّاء يريدون ترجمة كتب كاملة على حاسوبهم ويريدون معرفة الحدود أولًا.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Dodari",
    "targetKeywords": [
      "مراجعة Dodari",
      "مترجم dodari",
      "dodari github",
      "ترجمة epub بالذكاء الاصطناعي المحلي",
      "dodari ollama",
      "ترجمة الكتب gemma 4",
      "ترجمة كتاب pdf محليًا"
    ],
    "current_models_mentioned": [
      "Gemma 4 e4b",
      "Gemma 4 31b"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "RTX 4090"
    ],
    "leadAnswerBlock": "**يترجم Dodari كتبًا كاملة على حاسوبك بنموذج Gemma 4 محلي، أو عبر اشتراكك في Claude أو ChatGPT.** **تسرد شيفرته اثنتي عشرة لغة هدف منها العربية، دون الألمانية والإسبانية والبرتغالية.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل الترجمة في Dodari محلية فعلًا؟",
        "answer": "نعم مع المحرك المحلي الافتراضي بعد تنزيل النموذج. أما محرك Claude أو Codex أو مسار «التثبيت بالذكاء الاصطناعي» فيرسل نص الكتاب إلى Anthropic أو OpenAI بحسابك.",
        "bullets": [
          "الإصدار v2.1 بتاريخ 12 أكتوبر 2026، وآخر تعديل جوهري في 5 نوفمبر 2026.",
          "يعمل على macOS وWindows وUbuntu بسكربتات، وتستخدمه في المتصفح على 127.0.0.1.",
          "مجاني ومفتوح المصدر، ومحركات الاشتراك تتطلب خطة مدفوعة من Claude أو ChatGPT."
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
        "label": "قبل تثبيت Dodari",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Dodari؟",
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
            "text": "Dodari تطبيق مفتوح المصدر يترجم كتب EPUB وPDF وTXT بنموذج محلي أو باشتراك."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل سكربتًا وتفتح صفحة في المتصفح وتضع الكتاب وتختار اللغة، فتحصل على ترجمة ونسخة ثنائية اللغة."
          }
        ],
        "items": [
          "الصيانة: آخر تعديل جوهري في 5 نوفمبر 2026، فلا تحذير من الإهمال.",
          "المحرك المحلي: Gemma 4 عبر MLX على Mac وOllama على Windows وvLLM على Ubuntu.",
          "ملفات PDF تخرج بصيغة EPUB.",
          "ينشر المطوّر أزمنة طويلة خصوصًا على حواسيب Windows المحمولة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى صفحة المشروع وREADME والشيفرة المقروءة في 25 ديسمبر 2026. لم تُختبر الجودة ولا السرعة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Dodari",
        "content": "**راجع قائمة اللغات وعتادك قبل تنزيل عدة غيغابايت.**",
        "items": [
          "ما لا يظهر أولًا: يضم [جدول اللغات في الشيفرة](https://github.com/vEduardovich/dodari/blob/main/dodari.py) الكورية والإنجليزية واليابانية والصينية المبسطة والفرنسية والإيطالية والهولندية والدنماركية والسويدية والنرويجية والعربية والفارسية، دون الألمانية والإسبانية والبرتغالية.",
          "يتطلب مسار [التثبيت بالذكاء الاصطناعي](https://github.com/vEduardovich/dodari#readme) Codex أو Claude Code بخطة مدفوعة، ويضبط محرك اشتراك (ChatGPT افتراضيًا) بدل النموذج المحلي، ويطلب منح المساعد صلاحية تثبيت البرامج.",
          "السرعة وفق [README](https://github.com/vEduardovich/dodari#readme) للمطوّر: استغرقت رواية 1984 مدة 133 دقيقة على M1 Pro بذاكرة 16 GB، والصفحة الواحدة 15 دقيقة على حاسوب LG Gram من 2020.",
          "تُحفظ ملفات PDF بصيغة EPUB مع تضمين المعادلات والجداول المعقدة صورًا. وعلى Windows يمنع المشروع ترجمة PDF إذا احتوى مسار الملف على حروف غير ASCII مثل العربية.",
          "يذكر [سكربت Ubuntu](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh) بيئة CUDA 12.1 أو أحدث وبطاقة RTX 4090 بسعة 24 GB، وينزّل نموذجًا بنحو 20 GB."
        ],
        "note": "الأزمنة والمتطلبات أقوال المطوّر، ولم يقسها PromptQuorum."
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو Dodari؟",
        "content": [
          "**Dodari مترجم كتب: يأخذ ملف EPUB أو PDF أو TXT ويخرج ترجمة ونسخة ثنائية اللغة.** يتعرف على لغة المصدر والنوع، ويتيح اختيار النبرة، ويحفظ مسردًا للأسماء، ويستأنف العمل المتوقف.",
          "الواجهة صفحة ويب محلية على `http://127.0.0.1:7860`. وفي المستودع نفسه [إضافة Claude](https://github.com/vEduardovich/dodari/blob/main/plugins/dodari-claude/README.md) منفصلة تدعم EPUB وTXT فقط وترسل النص إلى Anthropic أو OpenAI."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**نزّل ملف ZIP أو انسخ المستودع؛ وتعرّف [صفحة المشروع](https://finpin.himion.com/dodari) بالتطبيق.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "صفحة المشروع",
            "التفاصيل": "[finpin.himion.com/dodari](https://finpin.himion.com/dodari)"
          },
          {
            "البند": "التنزيل",
            "التفاصيل": "[ZIP للفرع الرئيسي](https://github.com/vEduardovich/dodari/archive/refs/heads/main.zip)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[vEduardovich/dodari](https://github.com/vEduardovich/dodari)، Apache-2.0"
          },
          {
            "البند": "التشغيل",
            "التفاصيل": "Windows: `start_windows.bat`، وMac: `sh start_mac.sh`، وUbuntu: `sh start_ubuntu.sh`"
          },
          {
            "البند": "الحد الأدنى",
            "التفاصيل": "Python 3.11 أو أحدث وRAM بسعة 8 GB ونحو 10 GB فارغة وفق README"
          },
          {
            "البند": "السعر",
            "التفاصيل": "مجاني؛ محركات الاشتراك تتطلب خطة مدفوعة"
          }
        ],
        "note": "الإصدار المراجَع: 2.1. التثبيت بسكربتات لا بمثبّت موقّع. ولنموذج 31b يوصي README بمساحة 35 GB أو أكثر وذاكرة أكبر بكثير."
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**مع المحرك المحلي يعمل النموذج على حاسوبك، ومع محرك الاشتراك يذهب النص إلى المزوّد.**",
          "تعطّل الشيفرة تحليلات Gradio وتشغّل الصفحة دون رابط مشاركة عام. ومع ذلك ينزّل التثبيت حزم Python وبيانات اللغة والنموذج."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نجد بيان خصوصية خاصًا بالتطبيق؛ صفحات السياسات في موقع المشروع تخص الموقع."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الجودة.** لم نختبر أي ترجمة.",
          "**السرعة.** لم نُعد إنتاج الأزمنة المنشورة.",
          "**Linux بلا 4090.** لا نعرف أداءه على بطاقات أصغر.",
          "**شروط الاستخدام.** تحقق مع المزوّد من ملاءمة خطتك للترجمة الطويلة على دفعات."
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
            "التطبيق": "[Translate Books with LLMs](/ar/power-local-llm/translate-books-with-llms-review)",
            "يعمل على": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "كتب وترجمات أفلام بنموذج Ollama محلي أو مزوّدين سحابيين"
          },
          {
            "التطبيق": "[PDFMathTranslate](/ar/power-local-llm/pdfmathtranslate-review)",
            "يعمل على": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "ملفات PDF علمية مع حفظ التنسيق؛ الخدمة الافتراضية عبر الإنترنت"
          },
          {
            "التطبيق": "[LibreTranslate](/ar/power-local-llm/libretranslate-review)",
            "يعمل على": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "خادم ترجمة مستضاف ذاتيًا للنصوص والملفات"
          }
        ],
        "note": "تحقق من المنصات واللغات والتراخيص في كل صفحة؛ لم يُختبر أي منها مقابل Dodari."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يترجم Dodari إلى العربية؟",
            "a": "نعم، العربية ضمن لغات الهدف في الشيفرة المقروءة ولغات الواجهة."
          },
          {
            "q": "هل تلزم GPU؟",
            "a": "لا يشترط README بطاقة رسوميات للحد الأدنى على Windows، لكنه ينبّه إلى أن Windows أبطأ بكثير."
          },
          {
            "q": "ما الملفات المدعومة؟",
            "a": "EPUB وPDF وTXT، ويخرج PDF بصيغة EPUB."
          },
          {
            "q": "أين أبلّغ عن مشكلة؟",
            "a": "في [مشكلات GitHub](https://github.com/vEduardovich/dodari/issues)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Dodari القارئ الصبور الذي يترجم كتبًا كاملة بين اللغات المدرجة ويريد نسخة ثنائية، ويفضّل Mac بمعالج Apple Silicon. للنصوص السرية أبقِ المحرك المحلي وتجنب التثبيت بالذكاء الاصطناعي."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة مشروع Dodari](https://finpin.himion.com/dodari) — اطُّلع عليها في 25 ديسمبر 2026.",
          "[vEduardovich/dodari](https://github.com/vEduardovich/dodari) — README والرخصة، اطُّلع عليهما في 25 ديسمبر 2026.",
          "[dodari.py](https://github.com/vEduardovich/dodari/blob/main/dodari.py) — جدول اللغات والمحركات وإعدادات التشغيل، اطُّلع عليه في 25 ديسمبر 2026.",
          "[start_ubuntu.sh](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh) — بيئة Linux والنموذج، اطُّلع عليه في 25 ديسمبر 2026.",
          "[الإصدار v2.1](https://github.com/vEduardovich/dodari/releases/tag/v2.1) — نُشر في 12 أكتوبر 2026.",
          "[سجل التعديلات](https://github.com/vEduardovich/dodari/commits/main) — آخر التغييرات، اطُّلع عليه في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[مراجعة Translate Books with LLMs](/ar/power-local-llm/translate-books-with-llms-review) — ترجمة الكتب بـ Ollama أو السحابة.",
          "[مراجعة PDFMathTranslate](/ar/power-local-llm/pdfmathtranslate-review) — ترجمة PDF مع حفظ التنسيق.",
          "[مراجعة LibreTranslate](/ar/power-local-llm/libretranslate-review) — خادم ترجمة مستضاف ذاتيًا.",
          "[مقارنة تطبيقات الترجمة بالذكاء المحلي](/ar/power-local-llm/local-ai-translation-apps-compared) — الأدوات جنبًا إلى جنب.",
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
    "title": "Dodari 리뷰: EPUB·PDF 책을 로컬에서 번역하는 도구",
    "seoTitle": "Dodari 리뷰: EPUB·PDF 책을 로컬에서 번역하는 도구",
    "intro": "Dodari는 자체 [프로젝트 페이지](https://finpin.himion.com/dodari)가 있는 Apache-2.0 무료 도구로, EPUB·PDF·TXT 책을 로컬 웹 화면에서 번역합니다. 이 리뷰는 2026년 12월 25일에 읽은 프로젝트 페이지, README, 2.1 버전 전후의 소스 코드를 근거로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Dodari 리뷰: EPUB·PDF·TXT 책을 로컬 AI로 번역하는 무료 도구입니다. 지원 언어, 걸리는 시간, 본문이 PC 밖으로 나가는 조건을 정리합니다.",
    "twitterDescription": "Dodari는 로컬 Gemma로 책을 번역하는 무료 도구입니다. 한국어를 지원하지만 독일어 등은 대상 언어가 아닙니다.",
    "audience": "책 한 권을 자기 컴퓨터에서 번역하려 하며 먼저 제약을 알고 싶은 독자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Dodari 리뷰",
    "targetKeywords": [
      "Dodari 리뷰",
      "도다리 번역기",
      "dodari github",
      "epub 로컬 AI 번역",
      "dodari ollama",
      "gemma 4 책 번역",
      "pdf 책 로컬 번역"
    ],
    "current_models_mentioned": [
      "Gemma 4 e4b",
      "Gemma 4 31b"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon Mac",
      "Windows PC",
      "RTX 4090"
    ],
    "leadAnswerBlock": "**Dodari(도다리)는 로컬 Gemma 4 모델이나 Claude·ChatGPT 구독으로 책 전체를 번역합니다.** **코드의 대상 언어는 열두 개로 한국어는 있지만 독일어, 스페인어, 포르투갈어는 없습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Dodari 번역은 정말 로컬입니까?",
        "answer": "기본 로컬 엔진이라면 모델을 받은 뒤에는 그렇습니다. Claude나 Codex 엔진, 또는 AI로 설치하는 경로를 택하면 책 본문이 본인 계정으로 Anthropic이나 OpenAI에 전송됩니다.",
        "bullets": [
          "v2.1은 2026년 10월 12일, 최근 실질 커밋은 2026년 11월 5일입니다.",
          "macOS, Windows, Ubuntu에서 스크립트로 실행하고 127.0.0.1 브라우저 화면에서 씁니다.",
          "앱은 무료 오픈소스이며 구독 엔진은 Claude나 ChatGPT 유료 요금제가 필요합니다."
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
        "label": "Dodari 설치 전 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "Dodari(이)란?",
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
            "text": "Dodari는 로컬 또는 구독 AI 모델로 EPUB·PDF·TXT 책을 번역하는 오픈소스 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "스크립트를 실행하고 브라우저에서 화면을 열어 책을 넣고 언어를 고르면 번역본과 대역본이 나옵니다."
          }
        ],
        "items": [
          "유지 관리: 최근 실질 커밋이 2026년 11월 5일이라 방치 경고는 해당하지 않습니다.",
          "로컬 엔진: Mac은 MLX, Windows는 Ollama, Ubuntu는 vLLM으로 Gemma 4를 돌립니다.",
          "PDF 입력은 EPUB으로 출력됩니다.",
          "개발자는 특히 Windows 노트북에서 시간이 오래 걸린다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 읽은 프로젝트 페이지, README, 소스 코드에 근거합니다. 품질과 속도는 시험하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Dodari 설치 전 확인할 점",
        "content": "**몇 GB를 내려받기 전에 언어 목록과 하드웨어를 확인하십시오.**",
        "items": [
          "[코드의 언어 표](https://github.com/vEduardovich/dodari/blob/main/dodari.py)에는 한국어, 영어, 일본어, 중국어(간체), 프랑스어, 이탈리아어, 네덜란드어, 덴마크어, 스웨덴어, 노르웨이어, 아랍어, 페르시아어가 있습니다. 독일어, 스페인어, 포르투갈어는 없습니다.",
          "[AI로 설치](https://github.com/vEduardovich/dodari#readme)하는 경로는 유료 요금제의 Codex나 Claude Code가 필요하며 로컬 모델이 아닌 구독 엔진(기본 ChatGPT)을 설정합니다. 도우미에게 소프트웨어 설치 권한을 주는 절차도 있습니다.",
          "속도는 개발자 [README](https://github.com/vEduardovich/dodari#readme) 기준으로 소설 1984가 16GB M1 Pro에서 133분, 2020년형 LG Gram에서는 한 쪽에 15분입니다.",
          "PDF는 EPUB으로 저장되며 복잡한 수식과 표는 그림으로 들어갑니다. Windows에서는 파일 경로에 한글 같은 비ASCII 문자가 있으면 PDF 번역을 막습니다.",
          "[Ubuntu 스크립트](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh)는 환경으로 CUDA 12.1 이상과 24GB RTX 4090을 적고 약 20GB 모델을 내려받습니다."
        ],
        "note": "시간과 요구 사항은 개발자의 설명이며 PromptQuorum은 측정하지 않았습니다."
      },
      "overview": {
        "id": "what-is",
        "title": "Dodari(이)란?",
        "content": [
          "**Dodari는 책 번역기로, EPUB·PDF·TXT에서 번역본과 대역본을 만듭니다.** 원문 언어와 장르를 감지하고 문체를 고를 수 있으며 고유명사 용어집을 유지하고 중단된 작업을 이어 갑니다.",
          "화면은 `http://127.0.0.1:7860`의 로컬 웹페이지입니다. 같은 저장소의 [Claude 플러그인](https://github.com/vEduardovich/dodari/blob/main/plugins/dodari-claude/README.md)은 EPUB과 TXT만 다루며 본문을 Anthropic이나 OpenAI에 보냅니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**ZIP을 받거나 저장소를 복제합니다. 앱 소개는 [프로젝트 페이지](https://finpin.himion.com/dodari)에 있습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "프로젝트 페이지",
            "내용": "[finpin.himion.com/dodari](https://finpin.himion.com/dodari)"
          },
          {
            "항목": "다운로드",
            "내용": "[main 브랜치 ZIP](https://github.com/vEduardovich/dodari/archive/refs/heads/main.zip)"
          },
          {
            "항목": "소스 코드",
            "내용": "[vEduardovich/dodari](https://github.com/vEduardovich/dodari), Apache-2.0"
          },
          {
            "항목": "실행",
            "내용": "Windows: `start_windows.bat`, Mac: `sh start_mac.sh`, Ubuntu: `sh start_ubuntu.sh`"
          },
          {
            "항목": "최소 사양",
            "내용": "README 기준 Python 3.11 이상, RAM 8GB, 여유 공간 약 10GB"
          },
          {
            "항목": "가격",
            "내용": "무료, 구독 엔진은 유료 요금제 필요"
          }
        ],
        "note": "검토한 버전: 2.1. 서명된 설치 프로그램이 아니라 스크립트 방식입니다. 31b 모델은 35GB 이상과 훨씬 많은 메모리를 권장합니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**로컬 엔진은 모델이 PC에서 돌고, 구독 엔진은 본문이 업체로 갑니다.**",
          "코드는 Gradio 분석을 끄고 공개 공유 링크 없이 화면을 띄웁니다. 설치 때에는 Python 패키지, 언어 데이터, 모델을 내려받습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "앱 전용 개인정보 처리방침은 찾지 못했습니다. 프로젝트 사이트의 정책 페이지는 웹사이트에 관한 것입니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**품질.** 번역은 전혀 시험하지 않았습니다.",
          "**속도.** 공개된 시간을 재현하지 않았습니다.",
          "**4090 없는 Linux.** 작은 GPU에서의 동작은 확인하지 못했습니다.",
          "**이용 약관.** 긴 일괄 번역이 요금제에 맞는지는 업체에 확인하십시오."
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
            "앱": "[Translate Books with LLMs](/ko/power-local-llm/translate-books-with-llms-review)",
            "지원 환경": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "로컬 Ollama나 클라우드로 책과 자막 번역"
          },
          {
            "앱": "[PDFMathTranslate](/ko/power-local-llm/pdfmathtranslate-review)",
            "지원 환경": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "레이아웃을 유지하는 논문 PDF 번역, 기본 서비스는 온라인"
          },
          {
            "앱": "[LibreTranslate](/ko/power-local-llm/libretranslate-review)",
            "지원 환경": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "텍스트와 파일을 다루는 자체 호스팅 번역 서버"
          }
        ],
        "note": "지원 환경, 언어, 라이선스는 각 페이지에서 확인하십시오. Dodari와 비교 시험한 도구는 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "한국어로 번역할 수 있습니까?",
            "a": "네. 읽은 코드의 대상 언어에 한국어가 있고 화면 언어와 README도 한국어를 지원합니다."
          },
          {
            "q": "GPU가 필요합니까?",
            "a": "README는 Windows 최소 구성에 GPU를 요구하지 않지만 Windows가 상당히 느리다고 안내합니다."
          },
          {
            "q": "어떤 파일을 읽습니까?",
            "a": "EPUB, PDF, TXT이며 PDF는 EPUB으로 출력합니다."
          },
          {
            "q": "문제는 어디에 신고합니까?",
            "a": "[GitHub Issues](https://github.com/vEduardovich/dodari/issues)에 올립니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Dodari는 목록에 있는 언어 사이에서 책 전체를 번역하고 대역본을 원하며 기다릴 수 있는 독자에게 맞고, Apple Silicon Mac이 유리합니다. 민감한 글은 로컬 엔진을 유지하고 AI로 설치하는 경로는 피하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Dodari 프로젝트 페이지](https://finpin.himion.com/dodari) — 2026년 12월 25일 확인.",
          "[vEduardovich/dodari](https://github.com/vEduardovich/dodari) — README와 라이선스, 2026년 12월 25일 확인.",
          "[dodari.py](https://github.com/vEduardovich/dodari/blob/main/dodari.py) — 언어 표, 엔진, 실행 설정, 2026년 12월 25일 확인.",
          "[start_ubuntu.sh](https://github.com/vEduardovich/dodari/blob/main/start_ubuntu.sh) — Linux 환경과 모델, 2026년 12월 25일 확인.",
          "[v2.1 릴리스](https://github.com/vEduardovich/dodari/releases/tag/v2.1) — 2026년 10월 12일 공개.",
          "[커밋 기록](https://github.com/vEduardovich/dodari/commits/main) — 최근 변경, 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Translate Books with LLMs 리뷰](/ko/power-local-llm/translate-books-with-llms-review) — Ollama나 클라우드로 책 번역.",
          "[PDFMathTranslate 리뷰](/ko/power-local-llm/pdfmathtranslate-review) — 레이아웃을 유지하는 PDF 번역.",
          "[LibreTranslate 리뷰](/ko/power-local-llm/libretranslate-review) — 자체 호스팅 번역 서버.",
          "[로컬 AI 번역 앱 비교](/ko/power-local-llm/local-ai-translation-apps-compared) — 번역 도구를 나란히 비교.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록."
        ]
      }
    }
  },
}
