// Text Grab review, added 2026-12-25. Facts and sources: docs/name-search-facts/text-grab.md. Not installed or tested by PromptQuorum.
import { authorPerson } from '@/lib/author'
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
    "originalSource": "https://textgrab.net",
    "nugget": {
      "angle": "translation needs a Copilot+ PC",
      "fact": "Translation and the Local AI tools need the Microsoft Store version on a Copilot+ PC; the free GitHub build has no Windows AI features.",
      "sourceUrl": "https://textgrab.net/docs/getting-started.html",
      "readDate": "2026-12-25"
    },
    "title": "Text Grab Translation Needs a Copilot+ PC: Check First",
    "seoTitle": "Text Grab Translation Needs a Copilot+ PC: Check First",
    "intro": "Text Grab is an MIT-licensed Windows utility that copies text from anything on screen with OCR that runs on your PC. This review rests on the official site and documentation, the privacy policy, the GitHub repository and the Microsoft Store listing, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "Text Grab copies screen text offline on Windows. Translation and Local AI tools need the Store version on a Copilot+ PC; the free build lacks them.",
    "twitterDescription": "Text Grab copies screen text offline on Windows. Translation and Local AI tools need the Store version on a Copilot+ PC; the free build lacks them.",
    "audience": "Windows users who want offline screen OCR and need to know which features the free build and an ordinary PC do not get.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "text grab review",
    "targetKeywords": [
      "text grab review",
      "text grab ocr",
      "text grab microsoft store",
      "offline screen ocr windows",
      "text grab free version"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Tesseract"
    ],
    "current_hardware_mentioned": [
      "Copilot+ PC",
      "NPU"
    ],
    "leadAnswerBlock": "**Text Grab copies text from your screen with OCR that runs on your Windows PC.** **Its translation and Local AI tools work only in the Microsoft Store version on a Copilot+ PC.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is the free Text Grab the same as the Store version?",
        "answer": "Not quite. The GitHub build has the OCR and editing features but no Windows AI features and no automatic updates.",
        "bullets": [
          "The Store version costs US$9.99 on the US listing.",
          "Transcription uses a Whisper model on the CPU and works on any supported PC.",
          "The documentation says the app has no telemetry."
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
        "label": "What Is Text Grab?",
        "anchor": "what-is-text-grab"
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "Text Grab is a Windows tool that turns any selected screen region, image or PDF into editable text and, according to its documentation, does the recognition without sending it to a server."
          },
          {
            "type": "plain-terms",
            "text": "Press a shortcut, draw a box around the text, and it is on your clipboard."
          }
        ],
        "items": [
          "Maintenance: version 4.17.1 was released on 6 December 2026, so no stale-project warning applies.",
          "Licence and platform: MIT source code; Windows 10 and 11 only.",
          "Engines: Windows OCR by default, built-in Tesseract from 4.17, Windows AI on Copilot+ PCs, and a beta mode that reads native controls directly.",
          "Extras: audio and video transcription, spreadsheet-style editing, patterns and bulk folder OCR."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official pages, repository and store listing, checked on 25 December 2026. PromptQuorum did not run Text Grab, so recognition accuracy is not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Which build.** Translation, the Local AI menu, Windows AI recognition and camera capture come with the Store version; the AI features also need a Copilot+ PC.",
          "**Languages.** Windows OCR needs the matching Windows language pack; Tesseract data and Whisper models download when you choose them.",
          "**Screenshots on disk.** With history on, the app keeps recent text and up to 10 grabs with their screenshots; turn it off or clear it on a shared PC.",
          "**Reported issue.** An open GitHub issue from a user says the beta Direct Text mode garbles English when the keyboard language is Arabic; not checked here."
        ]
      },
      "overview": {
        "id": "what-is-text-grab",
        "title": "What Is Text Grab?",
        "content": [
          "**Text Grab is a screen OCR tool by Joe Finney with four modes: full-screen grab, a floating grab frame, an edit window and a quick lookup list.** The repository says the full-screen mode is also the basis of the PowerToys Text Extractor.",
          "Captured text can be trimmed, turned into tables, searched with regular expressions or calculated in a side pane. A separate open-source Chromium extension copies web tables and lists with their structure."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Buy it in the Microsoft Store or download the free signed build from GitHub.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows (Store)",
            "How to get it": "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b), US$9.99"
          },
          {
            "Option": "Windows (GitHub)",
            "How to get it": "[Text-Grab.exe](https://github.com/TheJoeFin/Text-Grab/releases/latest), free"
          },
          {
            "Option": "winget",
            "How to get it": "`winget install text-grab`"
          },
          {
            "Option": "Price",
            "How to get it": "Store US$9.99; GitHub build free"
          },
          {
            "Option": "Website",
            "How to get it": "[textgrab.net](https://textgrab.net)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[joefinapps.wordpress.com](https://joefinapps.wordpress.com/text-grab-privacy-policy/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/TheJoeFin/Text-Grab](https://github.com/TheJoeFin/Text-Grab)"
          }
        ],
        "note": "Scoop and Chocolatey packages are listed as community options. The Store version and the GitHub build differ in features as described above."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The documentation says recognition runs on the PC and screenshots are not uploaded.** The short privacy policy states that Text Grab does not store or transmit data; the documentation is more detailed and says settings and history are saved on your disk.",
          "According to the documentation, the app goes online for Tesseract language files, speech models and web images in Markdown documents; a web search you trigger opens in your browser."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Windows users** who often retype text from images, videos or locked dialogs.",
          "**People with sensitive material** who want OCR without a cloud service.",
          "**Not for Mac or Linux.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[eSearch](/power-local-llm/esearch-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Cross-platform screenshot tool with offline OCR, but default settings can open online search or translation"
          },
          {
            "App": "[Stirling-PDF](/power-local-llm/stirling-pdf-review)",
            "Platforms": "Windows, macOS, Linux, Docker",
            "Price / license": "Freemium / open core",
            "Key difference": "PDF toolkit with OCR rather than a screen-capture tool"
          },
          {
            "App": "[Buzz Captions](/power-local-llm/buzz-captions-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Transcribes recordings; no screen OCR"
          }
        ],
        "note": "Prices and licences differ by edition; check each project page. None was tested against Text Grab."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which Windows versions does it need?",
            "a": "Windows 10 or 11; Windows AI features additionally need a Copilot+ PC."
          },
          {
            "q": "Can it read PDFs and folders of images?",
            "a": "Yes, it can process a folder of images and PDFs in one pass and collect the text in the edit window."
          },
          {
            "q": "Does it work offline?",
            "a": "Yes, once the language data and speech models you need are downloaded, per the documentation."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Text Grab fits Windows users who want offline OCR with good tools for cleaning up the result. The free GitHub build covers OCR and editing; pay for the Store version for automatic updates, camera capture or, on a Copilot+ PC, translation and Local AI. Accuracy claims are the project’s own."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official site](https://textgrab.net)",
          "[Documentation](https://textgrab.net/docs/getting-started.html)",
          "[Privacy policy](https://joefinapps.wordpress.com/text-grab-privacy-policy/)",
          "[GitHub repository](https://github.com/TheJoeFin/Text-Grab)",
          "[Release 4.17.1](https://github.com/TheJoeFin/Text-Grab/releases/tag/v4.17.1)",
          "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[eSearch Review](/power-local-llm/esearch-review)",
          "[Stirling-PDF Review](/power-local-llm/stirling-pdf-review)",
          "[Buzz Captions Review](/power-local-llm/buzz-captions-review)",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Text Grab Translation Needs a Copilot+ PC: Check First",
      "description": "Text Grab copies screen text offline on Windows. Translation and Local AI tools need the Store version on a Copilot+ PC; the free build lacks them.",
      "url": "https://www.promptquorum.com/power-local-llm/text-grab-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Text Grab"
        },
        {
          "@type": "Thing",
          "name": "Offline screen OCR for Windows"
        }
      ],
      "author": authorPerson(),
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/text-grab-review"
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
          "name": "Text Grab Review",
          "item": "https://www.promptquorum.com/power-local-llm/text-grab-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Text Grab: Übersetzen erfordert einen Copilot+ PC",
    "seoTitle": "Text Grab: Übersetzen erfordert einen Copilot+ PC",
    "intro": "Text Grab ist ein Windows-Werkzeug unter MIT-Lizenz, das Text von allem auf dem Bildschirm per OCR auf dem eigenen PC kopiert. Diese Rezension stützt sich auf die offizielle Seite und Dokumentation, die Datenschutzerklärung, das GitHub-Repository und den Microsoft Store, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "Text Grab liest Bildschirmtext offline unter Windows. Übersetzen und lokale KI-Werkzeuge brauchen die Store-Version auf einem Copilot+ PC. Vorher prüfen.",
    "twitterDescription": "Text Grab liest Bildschirmtext offline unter Windows. Übersetzen und lokale KI-Werkzeuge brauchen die Store-Version auf einem Copilot+ PC. Vorher prüfen.",
    "audience": "Windows-Nutzer, die offline Bildschirmtext erkennen wollen und wissen müssen, was der kostenlose Build und ein normaler PC nicht bieten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "text grab rezension",
    "targetKeywords": [
      "text grab rezension",
      "text grab ocr",
      "text grab microsoft store",
      "offline bildschirm ocr windows",
      "text grab kostenlos"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Tesseract"
    ],
    "current_hardware_mentioned": [
      "Copilot+ PC",
      "NPU"
    ],
    "leadAnswerBlock": "**Text Grab kopiert Bildschirmtext mit einer OCR, die auf Ihrem Windows-PC läuft.** **Übersetzung und lokale KI-Werkzeuge gibt es nur in der Store-Version auf einem Copilot+ PC.**",
    "quickAnswerTop": {
      "de": {
        "question": "Ist das kostenlose Text Grab dasselbe wie die Store-Version?",
        "answer": "Nicht ganz. Der GitHub-Build hat OCR und Bearbeitung, aber keine Windows-AI-Funktionen und keine automatischen Updates.",
        "bullets": [
          "Die Store-Version kostet im deutschen Store 9,99 €.",
          "Die Transkription nutzt ein Whisper-Modell auf der CPU und läuft auf jedem unterstützten PC.",
          "Laut Dokumentation enthält die App keine Telemetrie."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Text Grab?",
        "anchor": "what-is-text-grab"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
        "label": "Weiterführende Artikel",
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
            "text": "Text Grab macht aus jedem markierten Bildschirmbereich, Bild oder PDF bearbeitbaren Text und erkennt ihn laut Dokumentation, ohne ihn an einen Server zu schicken."
          },
          {
            "type": "plain-terms",
            "text": "Tastenkürzel drücken, Rahmen um den Text ziehen, fertig: Er liegt in der Zwischenablage."
          }
        ],
        "items": [
          "Pflege: Version 4.17.1 erschien am 6. Dezember 2026; kein Warnhinweis nötig.",
          "Lizenz und Plattform: MIT-Quellcode; nur Windows 10 und 11.",
          "Erkennung: standardmäßig Windows OCR, ab 4.17 integriertes Tesseract, Windows AI auf Copilot+ PCs und ein Beta-Modus, der native Steuerelemente direkt liest.",
          "Extras: Transkription von Audio und Video, tabellenartiges Bearbeiten, Muster und Stapel-OCR für Ordner."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind die offiziellen Seiten, das Repository und der Store-Eintrag, geprüft am 25. Dezember 2026. PromptQuorum hat Text Grab nicht ausgeführt; die Erkennungsgenauigkeit wird nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Welche Version.** Übersetzung, das Local-AI-Menü, Windows-AI-Erkennung und Kameraaufnahme gehören zur Store-Version; die KI-Funktionen verlangen zusätzlich einen Copilot+ PC.",
          "**Sprachen.** Windows OCR braucht das passende Windows-Sprachpaket; Tesseract-Daten und Whisper-Modelle werden bei Auswahl geladen.",
          "**Screenshots auf der Festplatte.** Mit aktivem Verlauf speichert die App letzte Texte und bis zu 10 Erfassungen samt Screenshots; auf geteilten PCs abschalten oder löschen.",
          "**Gemeldetes Problem.** Eine offene GitHub-Meldung eines Nutzers beschreibt, dass der Beta-Modus Direct Text englischen Text bei arabischer Tastatursprache verstümmelt; hier nicht geprüft."
        ]
      },
      "overview": {
        "id": "what-is-text-grab",
        "title": "Was ist Text Grab?",
        "content": [
          "**Text Grab ist ein Bildschirm-OCR-Werkzeug von Joe Finney mit vier Modi: Vollbild-Erfassung, schwebender Rahmen, Bearbeitungsfenster und Schnellnachschlageliste.** Laut Repository ist der Vollbildmodus auch die Grundlage des PowerToys Text Extractor.",
          "Erfassten Text kann man säubern, in Tabellen umwandeln, mit regulären Ausdrücken durchsuchen oder in einer Seitenleiste verrechnen. Eine separate quelloffene Chromium-Erweiterung kopiert Web-Tabellen und Listen samt Struktur."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Kaufen Sie die App im Microsoft Store oder laden Sie den kostenlosen signierten Build von GitHub.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Windows (Store)",
            "So erhalten Sie es": "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b), 9,99 €"
          },
          {
            "Option": "Windows (GitHub)",
            "So erhalten Sie es": "[Text-Grab.exe](https://github.com/TheJoeFin/Text-Grab/releases/latest), kostenlos"
          },
          {
            "Option": "winget",
            "So erhalten Sie es": "`winget install text-grab`"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Store 9,99 €; GitHub-Build kostenlos"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[textgrab.net](https://textgrab.net)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[joefinapps.wordpress.com](https://joefinapps.wordpress.com/text-grab-privacy-policy/)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[github.com/TheJoeFin/Text-Grab](https://github.com/TheJoeFin/Text-Grab)"
          }
        ],
        "note": "Pakete für Scoop und Chocolatey sind als Community-Optionen genannt. Store-Version und GitHub-Build unterscheiden sich wie oben beschrieben."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Dokumentation läuft die Erkennung auf dem PC, Screenshots werden nicht hochgeladen.** Die kurze Datenschutzerklärung sagt, Text Grab speichere und übertrage keine Daten; die Dokumentation ist genauer und nennt auf der Festplatte gespeicherte Einstellungen und Verlaufsdaten.",
          "Ins Netz geht die App laut Dokumentation für Tesseract-Sprachdateien, Sprachmodelle und Web-Bilder in Markdown-Dokumenten; eine von Ihnen ausgelöste Websuche öffnet im Browser."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Windows-Nutzer**, die oft Text aus Bildern, Videos oder gesperrten Dialogen abtippen.",
          "**Wer mit sensiblem Material arbeitet** und OCR ohne Cloud-Dienst will.",
          "**Nicht für Mac oder Linux.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[eSearch](/de/power-local-llm/esearch-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Plattformübergreifendes Screenshot-Werkzeug mit Offline-OCR, dessen Standardeinstellungen aber Websuche oder Online-Übersetzung öffnen können"
          },
          {
            "App": "[Stirling-PDF](/de/power-local-llm/stirling-pdf-review)",
            "Plattformen": "Windows, macOS, Linux, Docker",
            "Preis / Lizenz": "Freemium / open core",
            "Wichtigster Unterschied": "PDF-Werkzeugkasten mit OCR statt Bildschirmerfassung"
          },
          {
            "App": "[Buzz Captions](/de/power-local-llm/buzz-captions-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Transkribiert Aufnahmen; keine Bildschirm-OCR"
          }
        ],
        "note": "Preise und Lizenzen unterscheiden sich je Ausgabe; siehe Projektseiten. Keine App wurde gegen Text Grab getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Welche Windows-Version ist nötig?",
            "a": "Windows 10 oder 11; für Windows-AI-Funktionen zusätzlich ein Copilot+ PC."
          },
          {
            "q": "Liest es PDFs und Bilderordner?",
            "a": "Ja, es kann einen Ordner mit Bildern und PDFs in einem Durchgang verarbeiten und den Text im Bearbeitungsfenster sammeln."
          },
          {
            "q": "Funktioniert es offline?",
            "a": "Laut Dokumentation ja, sobald die benötigten Sprachdaten und Sprachmodelle geladen sind."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Text Grab passt zu Windows-Nutzern, die Offline-OCR mit guten Werkzeugen zum Aufbereiten wollen. Der kostenlose GitHub-Build deckt Erkennung und Bearbeitung ab; die Store-Version lohnt für automatische Updates, Kameraaufnahme oder, auf einem Copilot+ PC, Übersetzung und lokale KI. Die Genauigkeitsangaben stammen vom Projekt."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Offizielle Seite](https://textgrab.net)",
          "[Dokumentation](https://textgrab.net/docs/getting-started.html)",
          "[Datenschutzerklärung](https://joefinapps.wordpress.com/text-grab-privacy-policy/)",
          "[GitHub-Repository](https://github.com/TheJoeFin/Text-Grab)",
          "[Release 4.17.1](https://github.com/TheJoeFin/Text-Grab/releases/tag/v4.17.1)",
          "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[eSearch-Rezension](/de/power-local-llm/esearch-review)",
          "[Stirling-PDF-Rezension](/de/power-local-llm/stirling-pdf-review)",
          "[Buzz Captions-Rezension](/de/power-local-llm/buzz-captions-review)",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Text Grab : traduire exige un PC Copilot+, à vérifier",
    "seoTitle": "Text Grab : traduire exige un PC Copilot+, à vérifier",
    "intro": "Text Grab est un utilitaire Windows sous licence MIT qui copie le texte de tout ce qui s’affiche à l’écran grâce à un OCR exécuté sur votre PC. Cette fiche s’appuie sur le site et la documentation officiels, la politique de confidentialité, le dépôt GitHub et la fiche Microsoft Store, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "Text Grab copie le texte à l’écran hors ligne sous Windows. La traduction et les outils d’IA locale exigent la version Store sur un PC Copilot+.",
    "twitterDescription": "Text Grab copie le texte à l’écran hors ligne sous Windows. La traduction et les outils d’IA locale exigent la version Store sur un PC Copilot+.",
    "audience": "Les utilisateurs de Windows qui veulent un OCR d’écran hors ligne et doivent savoir ce que la version gratuite et un PC ordinaire n’offrent pas.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "text grab avis",
    "targetKeywords": [
      "text grab avis",
      "text grab ocr",
      "text grab microsoft store",
      "ocr écran hors ligne windows",
      "text grab gratuit"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Tesseract"
    ],
    "current_hardware_mentioned": [
      "Copilot+ PC",
      "NPU"
    ],
    "leadAnswerBlock": "**Text Grab copie le texte de votre écran avec un OCR exécuté sur votre PC Windows.** **La traduction et les outils d’IA locale ne fonctionnent que dans la version Microsoft Store sur un PC Copilot+.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Le Text Grab gratuit est-il identique à la version Store ?",
        "answer": "Pas tout à fait. La version GitHub propose l’OCR et l’édition, mais aucune fonction Windows AI ni mise à jour automatique.",
        "bullets": [
          "La version Store coûte 9,99 € sur la boutique française.",
          "La transcription utilise un modèle Whisper sur le processeur, sur tout PC compatible.",
          "La documentation indique que l’application n’a pas de télémétrie."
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
        "label": "Qu’est-ce que Text Grab ?",
        "anchor": "what-is-text-grab"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui s’adresse l’application",
        "anchor": "who-should-use"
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
        "label": "Pour aller plus loin",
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
            "text": "Text Grab transforme une zone d’écran, une image ou un PDF en texte modifiable et, selon sa documentation, sans l’envoyer à un serveur."
          },
          {
            "type": "plain-terms",
            "text": "Un raccourci, un cadre autour du texte, et il est dans le presse-papiers."
          }
        ],
        "items": [
          "Suivi : version 4.17.1 publiée le 6 décembre 2026, aucun avertissement requis.",
          "Licence et plateforme : code MIT ; Windows 10 et 11 uniquement.",
          "Moteurs : OCR Windows par défaut, Tesseract intégré depuis la 4.17, Windows AI sur les PC Copilot+, et un mode bêta qui lit directement les contrôles natifs.",
          "En plus : transcription audio et vidéo, édition en tableau, motifs et OCR de dossiers entiers."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur les pages officielles, le dépôt et la fiche boutique, consultés le 25 décembre 2026. PromptQuorum n’a pas exécuté Text Grab : la précision de reconnaissance n’est pas évaluée."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Quelle version.** Traduction, menu Local AI, reconnaissance Windows AI et capture par caméra sont dans la version Store ; les fonctions d’IA exigent aussi un PC Copilot+.",
          "**Langues.** L’OCR Windows demande le module linguistique correspondant ; les données Tesseract et les modèles Whisper se téléchargent à la sélection.",
          "**Captures sur le disque.** Avec l’historique actif, l’application conserve les textes récents et jusqu’à 10 captures avec leurs images ; désactivez-le ou videz-le sur un PC partagé.",
          "**Problème signalé.** Un ticket GitHub ouvert par un utilisateur indique que le mode bêta Direct Text déforme l’anglais quand la langue du clavier est l’arabe ; non vérifié ici."
        ]
      },
      "overview": {
        "id": "what-is-text-grab",
        "title": "Qu’est-ce que Text Grab ?",
        "content": [
          "**Text Grab est un outil d’OCR d’écran de Joe Finney avec quatre modes : capture plein écran, cadre flottant, fenêtre d’édition et liste de recherche rapide.** Le dépôt indique que le mode plein écran sert aussi de base au Text Extractor de PowerToys.",
          "Le texte capturé peut être nettoyé, mis en tableau, fouillé par expressions régulières ou calculé dans un panneau latéral. Une extension Chromium distincte et libre copie les tableaux et listes web avec leur structure."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Achetez-le dans le Microsoft Store ou téléchargez gratuitement la version signée sur GitHub.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows (Store)",
            "Comment l’obtenir": "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b), 9,99 €"
          },
          {
            "Option": "Windows (GitHub)",
            "Comment l’obtenir": "[Text-Grab.exe](https://github.com/TheJoeFin/Text-Grab/releases/latest), gratuit"
          },
          {
            "Option": "winget",
            "Comment l’obtenir": "`winget install text-grab`"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Store 9,99 € ; version GitHub gratuite"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[textgrab.net](https://textgrab.net)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[joefinapps.wordpress.com](https://joefinapps.wordpress.com/text-grab-privacy-policy/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/TheJoeFin/Text-Grab](https://github.com/TheJoeFin/Text-Grab)"
          }
        ],
        "note": "Des paquets Scoop et Chocolatey sont cités comme options communautaires. Les versions Store et GitHub diffèrent comme décrit ci-dessus."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La documentation indique que la reconnaissance s’exécute sur le PC et que les captures ne sont pas envoyées.** La brève politique de confidentialité affirme que Text Grab ne stocke ni ne transmet de données ; la documentation, plus précise, mentionne des réglages et un historique enregistrés sur votre disque.",
          "Selon la documentation, l’application se connecte pour les fichiers de langue Tesseract, les modèles vocaux et les images web des documents Markdown ; une recherche web que vous lancez s’ouvre dans le navigateur."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse l’application",
        "items": [
          "**Les utilisateurs de Windows** qui recopient souvent du texte d’images, de vidéos ou de fenêtres verrouillées.",
          "**Ceux qui traitent des contenus sensibles** et veulent un OCR sans service cloud.",
          "**Pas pour Mac ni Linux.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[eSearch](/fr/power-local-llm/esearch-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Outil de capture multiplateforme avec OCR hors ligne, mais dont les réglages par défaut peuvent ouvrir une recherche ou une traduction en ligne"
          },
          {
            "Application": "[Stirling-PDF](/fr/power-local-llm/stirling-pdf-review)",
            "Plateformes": "Windows, macOS, Linux, Docker",
            "Prix / licence": "Freemium / open core",
            "Différence principale": "Boîte à outils PDF avec OCR plutôt qu’outil de capture"
          },
          {
            "Application": "[Buzz Captions](/fr/power-local-llm/buzz-captions-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Transcrit des enregistrements ; pas d’OCR d’écran"
          }
        ],
        "note": "Prix et licences varient selon l’édition ; voyez chaque projet. Aucune n’a été testée face à Text Grab."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quelle version de Windows faut-il ?",
            "a": "Windows 10 ou 11 ; les fonctions Windows AI exigent en plus un PC Copilot+."
          },
          {
            "q": "Lit-il les PDF et les dossiers d’images ?",
            "a": "Oui, il traite en une fois un dossier d’images et de PDF et rassemble le texte dans la fenêtre d’édition."
          },
          {
            "q": "Fonctionne-t-il hors ligne ?",
            "a": "Oui selon la documentation, une fois les données de langue et les modèles vocaux téléchargés."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Text Grab convient aux utilisateurs de Windows qui veulent un OCR hors ligne avec de bons outils de mise en forme. La version GitHub gratuite couvre la reconnaissance et l’édition ; la version Store apporte les mises à jour automatiques, la caméra et, sur un PC Copilot+, la traduction et l’IA locale. La précision annoncée vient du projet."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site officiel](https://textgrab.net)",
          "[Documentation](https://textgrab.net/docs/getting-started.html)",
          "[Politique de confidentialité](https://joefinapps.wordpress.com/text-grab-privacy-policy/)",
          "[Dépôt GitHub](https://github.com/TheJoeFin/Text-Grab)",
          "[Version 4.17.1](https://github.com/TheJoeFin/Text-Grab/releases/tag/v4.17.1)",
          "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Fiche eSearch](/fr/power-local-llm/esearch-review)",
          "[Fiche Stirling-PDF](/fr/power-local-llm/stirling-pdf-review)",
          "[Fiche Buzz Captions](/fr/power-local-llm/buzz-captions-review)",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "Text Grab: traducir exige un PC Copilot+, revísalo",
    "seoTitle": "Text Grab: traducir exige un PC Copilot+, revísalo",
    "intro": "Text Grab es una utilidad para Windows con licencia MIT que copia el texto de cualquier cosa en pantalla con un OCR que se ejecuta en tu PC. Esta reseña se basa en el sitio y la documentación oficiales, la política de privacidad, el repositorio de GitHub y la ficha de Microsoft Store, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "Text Grab copia texto de pantalla sin conexión en Windows. Traducir y las herramientas de IA local exigen la versión de la Store en un PC Copilot+.",
    "twitterDescription": "Text Grab copia texto de pantalla sin conexión en Windows. Traducir y las herramientas de IA local exigen la versión de la Store en un PC Copilot+.",
    "audience": "Usuarios de Windows que quieren OCR de pantalla sin conexión y necesitan saber qué no incluyen la versión gratuita ni un PC corriente.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "text grab reseña",
    "targetKeywords": [
      "text grab reseña",
      "text grab ocr",
      "text grab microsoft store",
      "ocr de pantalla sin conexión windows",
      "text grab gratis"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Tesseract"
    ],
    "current_hardware_mentioned": [
      "Copilot+ PC",
      "NPU"
    ],
    "leadAnswerBlock": "**Text Grab copia texto de tu pantalla con un OCR que funciona en tu PC con Windows.** **La traducción y las herramientas de IA local solo están en la versión de Microsoft Store en un PC Copilot+.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Es igual el Text Grab gratuito que el de la Store?",
        "answer": "No del todo. La versión de GitHub tiene el OCR y la edición, pero no las funciones de Windows AI ni actualizaciones automáticas.",
        "bullets": [
          "La versión de la Store cuesta 9,99 € en la tienda española.",
          "La transcripción usa un modelo Whisper en la CPU y funciona en cualquier PC compatible.",
          "La documentación dice que la app no tiene telemetría."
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
        "label": "¿Qué es Text Grab?",
        "anchor": "what-is-text-grab"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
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
            "text": "Text Grab convierte una zona de pantalla, una imagen o un PDF en texto editable y, según su documentación, sin enviarlo a ningún servidor."
          },
          {
            "type": "plain-terms",
            "text": "Pulsa un atajo, dibuja un recuadro sobre el texto y ya está en el portapapeles."
          }
        ],
        "items": [
          "Mantenimiento: la versión 4.17.1 salió el 6 de diciembre de 2026, sin aviso de proyecto parado.",
          "Licencia y plataforma: código MIT; solo Windows 10 y 11.",
          "Motores: OCR de Windows por defecto, Tesseract integrado desde la 4.17, Windows AI en PC Copilot+ y un modo beta que lee directamente los controles nativos.",
          "Extras: transcripción de audio y vídeo, edición tipo hoja de cálculo, patrones y OCR de carpetas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en las páginas oficiales, el repositorio y la ficha de la tienda, revisados el 25 de diciembre de 2026. PromptQuorum no ha ejecutado Text Grab, así que no valora su precisión."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Qué versión.** La traducción, el menú Local AI, el reconocimiento de Windows AI y la captura con cámara vienen con la versión de la Store; las funciones de IA exigen además un PC Copilot+.",
          "**Idiomas.** El OCR de Windows necesita el paquete de idioma correspondiente; los datos de Tesseract y los modelos Whisper se descargan al elegirlos.",
          "**Capturas en disco.** Con el historial activo, la app guarda textos recientes y hasta 10 capturas con sus imágenes; desactívalo o bórralo en un PC compartido.",
          "**Problema notificado.** Una incidencia abierta por un usuario en GitHub dice que el modo beta Direct Text desordena el inglés cuando el teclado está en árabe; no comprobado aquí."
        ]
      },
      "overview": {
        "id": "what-is-text-grab",
        "title": "¿Qué es Text Grab?",
        "content": [
          "**Text Grab es una herramienta de OCR de pantalla de Joe Finney con cuatro modos: captura a pantalla completa, marco flotante, ventana de edición y lista de consulta rápida.** Según el repositorio, el modo de pantalla completa es también la base de Text Extractor de PowerToys.",
          "El texto capturado se puede limpiar, convertir en tablas, buscar con expresiones regulares o calcular en un panel lateral. Una extensión de Chromium aparte y de código abierto copia tablas y listas web con su estructura."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Cómpralo en Microsoft Store o descarga gratis la compilación firmada de GitHub.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Windows (Store)",
            "Cómo obtenerlo": "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b), 9,99 €"
          },
          {
            "Opción": "Windows (GitHub)",
            "Cómo obtenerlo": "[Text-Grab.exe](https://github.com/TheJoeFin/Text-Grab/releases/latest), gratis"
          },
          {
            "Opción": "winget",
            "Cómo obtenerlo": "`winget install text-grab`"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Store 9,99 €; compilación de GitHub gratis"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[textgrab.net](https://textgrab.net)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[joefinapps.wordpress.com](https://joefinapps.wordpress.com/text-grab-privacy-policy/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/TheJoeFin/Text-Grab](https://github.com/TheJoeFin/Text-Grab)"
          }
        ],
        "note": "Los paquetes de Scoop y Chocolatey figuran como opciones de la comunidad. La versión de la Store y la de GitHub difieren como se explica arriba."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La documentación dice que el reconocimiento se hace en el PC y que las capturas no se suben.** La breve política de privacidad afirma que Text Grab no almacena ni transmite datos; la documentación es más detallada e indica que los ajustes y el historial se guardan en tu disco.",
          "Según la documentación, la app se conecta para los archivos de idioma de Tesseract, los modelos de voz y las imágenes web de documentos Markdown; una búsqueda web que lances se abre en el navegador."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Windows** que a menudo vuelven a teclear texto de imágenes, vídeos o ventanas bloqueadas.",
          "**Quienes manejan material sensible** y quieren OCR sin servicio en la nube.",
          "**No es para Mac ni Linux.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[eSearch](/es/power-local-llm/esearch-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia clave": "Herramienta de captura multiplataforma con OCR sin conexión, cuyos ajustes por defecto pueden abrir búsquedas o traducciones en línea"
          },
          {
            "App": "[Stirling-PDF](/es/power-local-llm/stirling-pdf-review)",
            "Plataformas": "Windows, macOS, Linux, Docker",
            "Precio / licencia": "Freemium / open core",
            "Diferencia clave": "Conjunto de herramientas PDF con OCR, no de captura de pantalla"
          },
          {
            "App": "[Buzz Captions](/es/power-local-llm/buzz-captions-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Transcribe grabaciones; no hace OCR de pantalla"
          }
        ],
        "note": "Precios y licencias varían según la edición; consulta cada proyecto. Ninguna se probó frente a Text Grab."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué Windows necesita?",
            "a": "Windows 10 u 11; las funciones de Windows AI requieren además un PC Copilot+."
          },
          {
            "q": "¿Lee PDF y carpetas de imágenes?",
            "a": "Sí, procesa de una vez una carpeta de imágenes y PDF y reúne el texto en la ventana de edición."
          },
          {
            "q": "¿Funciona sin conexión?",
            "a": "Según la documentación, sí, una vez descargados los datos de idioma y los modelos de voz necesarios."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Text Grab encaja con usuarios de Windows que quieren OCR sin conexión con buenas herramientas para limpiar el resultado. La compilación gratuita de GitHub cubre el OCR y la edición; la versión de la Store aporta actualizaciones automáticas, cámara y, en un PC Copilot+, traducción e IA local. La precisión anunciada es del propio proyecto."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio oficial](https://textgrab.net)",
          "[Documentación](https://textgrab.net/docs/getting-started.html)",
          "[Política de privacidad](https://joefinapps.wordpress.com/text-grab-privacy-policy/)",
          "[Repositorio de GitHub](https://github.com/TheJoeFin/Text-Grab)",
          "[Versión 4.17.1](https://github.com/TheJoeFin/Text-Grab/releases/tag/v4.17.1)",
          "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de eSearch](/es/power-local-llm/esearch-review)",
          "[Reseña de Stirling-PDF](/es/power-local-llm/stirling-pdf-review)",
          "[Reseña de Buzz Captions](/es/power-local-llm/buzz-captions-review)",
          "[Directorio de software de LLM local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "title": "Text Grab: traduzir exige um PC Copilot+, confira",
    "seoTitle": "Text Grab: traduzir exige um PC Copilot+, confira",
    "intro": "O Text Grab é um utilitário para Windows com licença MIT que copia o texto de qualquer coisa na tela com um OCR que roda no seu PC. Esta análise se baseia no site e na documentação oficiais, na política de privacidade, no repositório do GitHub e na página da Microsoft Store, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o app.",
    "metaDescription": "O Text Grab copia texto da tela offline no Windows. Tradução e ferramentas de IA local exigem a versão da Store em um PC Copilot+; a gratuita não os tem.",
    "twitterDescription": "O Text Grab copia texto da tela offline no Windows. Tradução e ferramentas de IA local exigem a versão da Store em um PC Copilot+; a gratuita não os tem.",
    "audience": "Usuários de Windows que querem OCR de tela offline e precisam saber o que a versão gratuita e um PC comum não oferecem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "text grab análise",
    "targetKeywords": [
      "text grab análise",
      "text grab ocr",
      "text grab microsoft store",
      "ocr de tela offline windows",
      "text grab grátis"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Tesseract"
    ],
    "current_hardware_mentioned": [
      "Copilot+ PC",
      "NPU"
    ],
    "leadAnswerBlock": "**O Text Grab copia texto da sua tela com um OCR que roda no seu PC com Windows.** **A tradução e as ferramentas de IA local só existem na versão da Microsoft Store em um PC Copilot+.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Text Grab gratuito é igual à versão da Store?",
        "answer": "Não exatamente. A versão do GitHub tem OCR e edição, mas não os recursos do Windows AI nem atualizações automáticas.",
        "bullets": [
          "A versão da Store custa R$ 36,95 na loja brasileira.",
          "A transcrição usa um modelo Whisper na CPU e funciona em qualquer PC compatível.",
          "A documentação afirma que o app não tem telemetria."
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
        "label": "O que é o Text Grab?",
        "anchor": "what-is-text-grab"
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
        "label": "Para quem é",
        "anchor": "who-should-use"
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
            "text": "O Text Grab transforma uma área da tela, uma imagem ou um PDF em texto editável e, segundo a documentação, sem enviá-lo a um servidor."
          },
          {
            "type": "plain-terms",
            "text": "Aperte um atalho, desenhe uma caixa sobre o texto e ele já está na área de transferência."
          }
        ],
        "items": [
          "Manutenção: a versão 4.17.1 saiu em 6 de dezembro de 2026, sem aviso de projeto parado.",
          "Licença e plataforma: código MIT; somente Windows 10 e 11.",
          "Motores: OCR do Windows por padrão, Tesseract embutido a partir da 4.17, Windows AI em PCs Copilot+ e um modo beta que lê diretamente controles nativos.",
          "Extras: transcrição de áudio e vídeo, edição em formato de planilha, padrões e OCR de pastas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado nas páginas oficiais, no repositório e na página da loja, conferidos em 25 de dezembro de 2026. A PromptQuorum não executou o Text Grab, portanto a precisão não é avaliada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Qual versão.** Tradução, menu Local AI, reconhecimento do Windows AI e captura por câmera vêm com a versão da Store; os recursos de IA exigem também um PC Copilot+.",
          "**Idiomas.** O OCR do Windows precisa do pacote de idioma correspondente; os dados do Tesseract e os modelos Whisper são baixados quando você os escolhe.",
          "**Capturas no disco.** Com o histórico ligado, o app guarda textos recentes e até 10 capturas com as imagens; desligue ou apague em um PC compartilhado.",
          "**Problema relatado.** Um chamado aberto por um usuário no GitHub diz que o modo beta Direct Text embaralha o inglês quando o teclado está em árabe; não verificado aqui."
        ]
      },
      "overview": {
        "id": "what-is-text-grab",
        "title": "O que é o Text Grab?",
        "content": [
          "**O Text Grab é uma ferramenta de OCR de tela de Joe Finney com quatro modos: captura em tela cheia, quadro flutuante, janela de edição e lista de consulta rápida.** Segundo o repositório, o modo de tela cheia também é a base do Text Extractor do PowerToys.",
          "O texto capturado pode ser limpo, transformado em tabelas, pesquisado com expressões regulares ou calculado em um painel lateral. Uma extensão Chromium separada e de código aberto copia tabelas e listas da web com a estrutura."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Compre na Microsoft Store ou baixe de graça a versão assinada no GitHub.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows (Store)",
            "Como obter": "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b), R$ 36,95"
          },
          {
            "Opção": "Windows (GitHub)",
            "Como obter": "[Text-Grab.exe](https://github.com/TheJoeFin/Text-Grab/releases/latest), grátis"
          },
          {
            "Opção": "winget",
            "Como obter": "`winget install text-grab`"
          },
          {
            "Opção": "Preço",
            "Como obter": "Store R$ 36,95; versão do GitHub grátis"
          },
          {
            "Opção": "Site",
            "Como obter": "[textgrab.net](https://textgrab.net)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[joefinapps.wordpress.com](https://joefinapps.wordpress.com/text-grab-privacy-policy/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/TheJoeFin/Text-Grab](https://github.com/TheJoeFin/Text-Grab)"
          }
        ],
        "note": "Pacotes Scoop e Chocolatey aparecem como opções da comunidade. A versão da Store e a do GitHub diferem como descrito acima."
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A documentação diz que o reconhecimento acontece no PC e que as capturas não são enviadas.** A breve política de privacidade afirma que o Text Grab não armazena nem transmite dados; a documentação é mais detalhada e informa que configurações e histórico ficam salvos no seu disco.",
          "Segundo a documentação, o app se conecta para baixar arquivos de idioma do Tesseract, modelos de voz e imagens da web em documentos Markdown; uma busca iniciada por você abre no navegador."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Usuários de Windows** que vivem redigitando texto de imagens, vídeos ou janelas travadas.",
          "**Quem lida com material sensível** e quer OCR sem serviço na nuvem.",
          "**Não serve para Mac nem Linux.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[eSearch](/pt/power-local-llm/esearch-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Ferramenta de captura multiplataforma com OCR offline, cujas configurações padrão podem abrir busca ou tradução online"
          },
          {
            "App": "[Stirling-PDF](/pt/power-local-llm/stirling-pdf-review)",
            "Plataformas": "Windows, macOS, Linux, Docker",
            "Preço / licença": "Freemium / open core",
            "Principal diferença": "Conjunto de ferramentas PDF com OCR, não de captura de tela"
          },
          {
            "App": "[Buzz Captions](/pt/power-local-llm/buzz-captions-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Transcreve gravações; não faz OCR de tela"
          }
        ],
        "note": "Preços e licenças variam por edição; confira cada projeto. Nenhum foi testado contra o Text Grab."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Qual Windows é necessário?",
            "a": "Windows 10 ou 11; recursos do Windows AI exigem também um PC Copilot+."
          },
          {
            "q": "Lê PDFs e pastas de imagens?",
            "a": "Sim, processa de uma vez uma pasta de imagens e PDFs e reúne o texto na janela de edição."
          },
          {
            "q": "Funciona offline?",
            "a": "Segundo a documentação, sim, depois de baixados os dados de idioma e modelos de voz necessários."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Text Grab serve a usuários de Windows que querem OCR offline com boas ferramentas para organizar o resultado. A versão gratuita do GitHub cobre OCR e edição; a da Store traz atualização automática, câmera e, em um PC Copilot+, tradução e IA local. A precisão anunciada é do próprio projeto."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site oficial](https://textgrab.net)",
          "[Documentação](https://textgrab.net/docs/getting-started.html)",
          "[Política de privacidade](https://joefinapps.wordpress.com/text-grab-privacy-policy/)",
          "[Repositório no GitHub](https://github.com/TheJoeFin/Text-Grab)",
          "[Versão 4.17.1](https://github.com/TheJoeFin/Text-Grab/releases/tag/v4.17.1)",
          "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do eSearch](/pt/power-local-llm/esearch-review)",
          "[Análise do Stirling-PDF](/pt/power-local-llm/stirling-pdf-review)",
          "[Análise do Buzz Captions](/pt/power-local-llm/buzz-captions-review)",
          "[Diretório de software de LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "title": "Text Grabの翻訳機能はCopilot+ PCが必要",
    "seoTitle": "Text Grabの翻訳機能はCopilot+ PCが必要",
    "intro": "Text Grabは、画面上のあらゆる文字を、PC内で動くOCRでコピーできるMITライセンスのWindowsツールです。本レビューは公式サイトとドキュメント、プライバシーポリシー、GitHubリポジトリ、Microsoft Storeの掲載内容（2026年12月25日閲覧）に基づきます。PromptQuorumは導入も動作確認もしていません。",
    "metaDescription": "Text GrabはWindowsで画面の文字をオフラインで認識します。翻訳とローカルAI機能はCopilot+ PC上のStore版でのみ使え、無料版にはありません。",
    "twitterDescription": "Text GrabはWindowsで画面の文字をオフラインで認識します。翻訳とローカルAI機能はCopilot+ PC上のStore版でのみ使え、無料版にはありません。",
    "audience": "オフラインの画面OCRを使いたく、無料版や一般的なPCで使えない機能を事前に知りたいWindowsユーザー向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Text Grab レビュー",
    "targetKeywords": [
      "Text Grab レビュー",
      "Text Grab OCR",
      "Text Grab Microsoft Store",
      "画面 OCR オフライン Windows",
      "Text Grab 無料版"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Tesseract"
    ],
    "current_hardware_mentioned": [
      "Copilot+ PC",
      "NPU"
    ],
    "leadAnswerBlock": "**Text Grabは、Windows PC内で動くOCRで画面の文字をコピーします。** **翻訳とローカルAI機能は、Copilot+ PCに入れたMicrosoft Store版だけで使えます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "無料版のText GrabはStore版と同じですか？",
        "answer": "完全に同じではありません。GitHub版にはOCRと編集機能がありますが、Windows AI機能と自動更新はありません。",
        "bullets": [
          "Store版の価格は日本のストアで¥1,150です。",
          "文字起こしはCPU上のWhisperモデルを使い、対応するどのPCでも動きます。",
          "ドキュメントには、テレメトリはないと書かれています。"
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
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Text Grabとは",
        "anchor": "what-is-text-grab"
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
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替アプリ",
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
            "text": "Text Grabは、画面の選択範囲や画像、PDFを編集できる文字へ変えます。ドキュメントによると、認識のためにサーバーへ送ることはありません。"
          },
          {
            "type": "plain-terms",
            "text": "ショートカットを押して文字を囲むと、クリップボードに入ります。"
          }
        ],
        "items": [
          "更新状況：バージョン4.17.1は2026年12月6日公開で、停滞の警告は不要です。",
          "ライセンスと対応OS：ソースコードはMIT、Windows 10と11のみです。",
          "認識エンジン：標準はWindows OCR、4.17からTesseractを内蔵、Copilot+ PCではWindows AI、ネイティブ部品を直接読むベータ機能もあります。",
          "その他：音声・動画の文字起こし、表形式の編集、パターン抽出、フォルダー一括OCR。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式ページ、リポジトリ、ストア掲載情報に基づき2026年12月25日に確認しました。PromptQuorumは実行していないため、認識精度は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "items": [
          "**どの版を使うか。** 翻訳、Local AIメニュー、Windows AI認識、カメラ撮影はStore版の機能で、AI機能にはCopilot+ PCも必要です。",
          "**言語。** Windows OCRには対応する言語パックが必要です。TesseractのデータとWhisperモデルは選択時にダウンロードされます。",
          "**ディスク上の画像。** 履歴を有効にすると、最近の文字と最大10件のキャプチャ画像が保存されます。共有PCでは無効化か削除をしてください。",
          "**報告されている不具合。** キーボード言語がアラビア語のとき、ベータ版のDirect Textで英文が崩れるという利用者の報告がGitHubで未解決です（未確認）。"
        ]
      },
      "overview": {
        "id": "what-is-text-grab",
        "title": "Text Grabとは",
        "content": [
          "**Text GrabはJoe Finney氏による画面OCRツールで、全画面キャプチャ、移動できる枠、編集ウィンドウ、クイック検索の4モードがあります。** リポジトリによると、全画面モードはPowerToys Text Extractorの土台でもあります。",
          "取り込んだ文字は整形、表への変換、正規表現検索、横の計算欄での集計ができます。別配布のオープンソースChromium拡張は、Webの表やリストを構造ごとコピーします。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Microsoft Storeで購入するか、GitHubから無料の署名付きビルドを入手します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Windows (Store)",
            "入手方法": "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b), ¥1,150"
          },
          {
            "項目": "Windows (GitHub)",
            "入手方法": "[Text-Grab.exe](https://github.com/TheJoeFin/Text-Grab/releases/latest), 無料"
          },
          {
            "項目": "winget",
            "入手方法": "`winget install text-grab`"
          },
          {
            "項目": "価格",
            "入手方法": "Store版¥1,150、GitHub版は無料"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[textgrab.net](https://textgrab.net)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[joefinapps.wordpress.com](https://joefinapps.wordpress.com/text-grab-privacy-policy/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/TheJoeFin/Text-Grab](https://github.com/TheJoeFin/Text-Grab)"
          }
        ],
        "note": "ScoopとChocolateyのパッケージはコミュニティ提供として案内されています。Store版とGitHub版の違いは上記のとおりです。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ドキュメントによると、認識はPC内で行われ、画面の画像はアップロードされません。** 短いプライバシーポリシーは「データを保存も送信もしない」と述べていますが、ドキュメントでは設定と履歴がディスクに保存されると詳しく説明されています。",
          "通信するのは、Tesseractの言語ファイルや音声モデルの取得、Markdown内のWeb画像の表示時とされ、自分で実行したWeb検索はブラウザで開きます。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**画像や動画、コピーできない画面の文字をよく打ち直す**Windowsユーザー。",
          "**機密性の高い資料を扱い**、クラウドを使わないOCRを求める人。",
          "**MacやLinuxには対応しません。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[eSearch](/ja/power-local-llm/esearch-review)",
            "対応OS": "Windows, macOS, Linux",
            "価格／ライセンス": "無料 / GPL-3.0",
            "主な違い": "オフラインOCRを持つマルチOS対応のキャプチャツールですが、初期設定ではWeb検索や翻訳ページが開くことがあります"
          },
          {
            "アプリ": "[Stirling-PDF](/ja/power-local-llm/stirling-pdf-review)",
            "対応OS": "Windows, macOS, Linux, Docker",
            "価格／ライセンス": "Freemium / open core",
            "主な違い": "画面キャプチャではなくOCR付きのPDFツール群"
          },
          {
            "アプリ": "[Buzz Captions](/ja/power-local-llm/buzz-captions-review)",
            "対応OS": "Windows, macOS, Linux",
            "価格／ライセンス": "無料 / MIT",
            "主な違い": "録音の文字起こし用で、画面OCRはありません"
          }
        ],
        "note": "価格やライセンスは版によって異なります。各プロジェクトで確認してください。Text Grabとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "必要なWindowsのバージョンは？",
            "a": "Windows 10または11です。Windows AI機能にはさらにCopilot+ PCが必要です。"
          },
          {
            "q": "PDFや画像フォルダーも読めますか？",
            "a": "はい。画像とPDFのフォルダーをまとめて処理し、編集ウィンドウに文字を集められます。"
          },
          {
            "q": "オフラインで使えますか？",
            "a": "ドキュメントによると、必要な言語データと音声モデルを取得しておけば使えます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Text Grabは、結果を整える機能が充実したオフラインOCRを求めるWindowsユーザーに向きます。無料のGitHub版でOCRと編集は足り、自動更新やカメラ、Copilot+ PCでの翻訳とローカルAIが必要ならStore版を選びます。精度についての説明は開発側のものです。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[公式サイト](https://textgrab.net)",
          "[ドキュメント](https://textgrab.net/docs/getting-started.html)",
          "[プライバシーポリシー](https://joefinapps.wordpress.com/text-grab-privacy-policy/)",
          "[GitHubリポジトリ](https://github.com/TheJoeFin/Text-Grab)",
          "[リリース 4.17.1](https://github.com/TheJoeFin/Text-Grab/releases/tag/v4.17.1)",
          "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[eSearchレビュー](/ja/power-local-llm/esearch-review)",
          "[Stirling-PDFレビュー](/ja/power-local-llm/stirling-pdf-review)",
          "[Buzz Captionsレビュー](/ja/power-local-llm/buzz-captions-review)",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "Text Grab翻译功能需要Copilot+ PC",
    "seoTitle": "Text Grab翻译功能需要Copilot+ PC",
    "intro": "Text Grab 是一款采用 MIT 许可的 Windows 工具，用在本机运行的 OCR 复制屏幕上任何内容里的文字。本评测依据官网与文档、隐私政策、GitHub 仓库和 Microsoft Store 页面（2026年12月25日阅读）；PromptQuorum 未安装或测试该软件。",
    "metaDescription": "Text Grab 在 Windows 上离线识别屏幕文字。翻译和本地 AI 工具仅限在 Copilot+ PC 上的商店版使用，免费版没有这些功能，购买前请先确认。",
    "twitterDescription": "Text Grab 在 Windows 上离线识别屏幕文字。翻译和本地 AI 工具仅限在 Copilot+ PC 上的商店版使用，免费版没有这些功能，购买前请先确认。",
    "audience": "想在 Windows 上离线识别屏幕文字，并需要先了解免费版和普通电脑缺少哪些功能的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Text Grab 评测",
    "targetKeywords": [
      "Text Grab 评测",
      "Text Grab OCR",
      "Text Grab 微软商店",
      "Windows 离线屏幕 OCR",
      "Text Grab 免费版"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Tesseract"
    ],
    "current_hardware_mentioned": [
      "Copilot+ PC",
      "NPU"
    ],
    "leadAnswerBlock": "**Text Grab 用在 Windows 电脑上运行的 OCR 复制屏幕文字。** **翻译和本地 AI 工具只在 Copilot+ PC 上的 Microsoft Store 版本中可用。**",
    "quickAnswerTop": {
      "zh": {
        "question": "免费版 Text Grab 和商店版一样吗？",
        "answer": "不完全一样。GitHub 版有 OCR 和编辑功能，但没有 Windows AI 功能，也不会自动更新。",
        "bullets": [
          "商店版在美国区标价 9.99 美元。",
          "转写使用在 CPU 上运行的 Whisper 模型，任何受支持的电脑都能用。",
          "文档称应用不含遥测。"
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
        "label": "Text Grab 是什么？",
        "anchor": "what-is-text-grab"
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
        "label": "适合哪些人",
        "anchor": "who-should-use"
      },
      {
        "label": "同类应用与替代方案",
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
            "text": "Text Grab 能把屏幕选区、图片或 PDF 变成可编辑文字；按其文档，识别时不会发送到服务器。"
          },
          {
            "type": "plain-terms",
            "text": "按快捷键、框住文字，内容就进了剪贴板。"
          }
        ],
        "items": [
          "维护情况：4.17.1 版发布于2026年12月6日，无需停更提示。",
          "许可与平台：源码为 MIT；仅支持 Windows 10 和 11。",
          "识别引擎：默认 Windows OCR，4.17 起内置 Tesseract，Copilot+ PC 可用 Windows AI，另有直接读取原生控件的测试模式。",
          "其他功能：音视频转写、类表格编辑、模式匹配和整文件夹 OCR。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官方页面、仓库和商店信息，于2026年12月25日核对。PromptQuorum 没有运行过 Text Grab，因此不评价识别准确率。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**选哪个版本。** 翻译、Local AI 菜单、Windows AI 识别和摄像头采集属于商店版；AI 功能还需要 Copilot+ PC。",
          "**语言。** Windows OCR 需要对应的 Windows 语言包；Tesseract 数据和 Whisper 模型在选用时下载。",
          "**磁盘上的截图。** 开启历史记录后，应用会保存近期文字和最多 10 次采集及其截图；共用电脑请关闭或清除。",
          "**已报告的问题。** GitHub 上一条用户未解决的问题称，键盘语言为阿拉伯语时，测试版 Direct Text 会把英文弄乱；本文未核实。"
        ]
      },
      "overview": {
        "id": "what-is-text-grab",
        "title": "Text Grab 是什么？",
        "content": [
          "**Text Grab 是 Joe Finney 开发的屏幕 OCR 工具，有四种模式：全屏框选、浮动取字框、编辑窗口和快速查询列表。** 仓库称其全屏模式也是 PowerToys Text Extractor 的基础。",
          "取出的文字可以清理、转成表格、用正则表达式查找，或在侧栏计算。另有一款开源的 Chromium 扩展，可按原结构复制网页表格和列表。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**在 Microsoft Store 购买，或从 GitHub 下载免费的签名版本。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows (Store)",
            "获取方式": "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b), US$9.99"
          },
          {
            "项目": "Windows (GitHub)",
            "获取方式": "[Text-Grab.exe](https://github.com/TheJoeFin/Text-Grab/releases/latest), 免费"
          },
          {
            "项目": "winget",
            "获取方式": "`winget install text-grab`"
          },
          {
            "项目": "价格",
            "获取方式": "商店版 US$9.99；GitHub 版免费"
          },
          {
            "项目": "官网",
            "获取方式": "[textgrab.net](https://textgrab.net)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[joefinapps.wordpress.com](https://joefinapps.wordpress.com/text-grab-privacy-policy/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/TheJoeFin/Text-Grab](https://github.com/TheJoeFin/Text-Grab)"
          }
        ],
        "note": "Scoop 和 Chocolatey 软件包被列为社区渠道。商店版与 GitHub 版的功能差异见上文。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**文档称识别在本机完成，截图不会上传。** 简短的隐私政策说 Text Grab 不存储也不传输任何数据；文档更具体，说明设置和历史记录保存在本机磁盘上。",
          "按文档，应用仅在下载 Tesseract 语言文件和语音模型、加载 Markdown 文档中的网络图片时联网；你主动发起的网页搜索在浏览器中打开。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**经常从图片、视频或无法复制的窗口里重打文字的** Windows 用户。",
          "**处理敏感材料**、希望不经云服务做 OCR 的人。",
          "**不适用于 Mac 和 Linux。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类应用与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[eSearch](/zh/power-local-llm/esearch-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可证": "免费 / GPL-3.0",
            "主要区别": "跨平台截图工具，支持离线 OCR，但默认设置可能打开在线搜索或翻译页面"
          },
          {
            "应用": "[Stirling-PDF](/zh/power-local-llm/stirling-pdf-review)",
            "平台": "Windows, macOS, Linux, Docker",
            "价格／许可证": "Freemium / open core",
            "主要区别": "带 OCR 的 PDF 工具箱，而非屏幕取字工具"
          },
          {
            "应用": "[Buzz Captions](/zh/power-local-llm/buzz-captions-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可证": "免费 / MIT",
            "主要区别": "用于转写录音，没有屏幕 OCR"
          }
        ],
        "note": "价格与许可证因版本而异，请查看各项目页面。以上均未与 Text Grab 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要什么版本的 Windows？",
            "a": "Windows 10 或 11；Windows AI 功能还需要 Copilot+ PC。"
          },
          {
            "q": "能读 PDF 和整个图片文件夹吗？",
            "a": "可以，一次处理包含图片和 PDF 的文件夹，并把文字汇总到编辑窗口。"
          },
          {
            "q": "能离线使用吗？",
            "a": "按文档，下载所需语言数据和语音模型后即可离线使用。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Text Grab 适合想要离线 OCR 并方便整理结果的 Windows 用户。免费的 GitHub 版已覆盖识别与编辑；需要自动更新、摄像头采集，或在 Copilot+ PC 上使用翻译和本地 AI 时，再选商店版。准确率说法来自项目方。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[官方网站](https://textgrab.net)",
          "[文档](https://textgrab.net/docs/getting-started.html)",
          "[隐私政策](https://joefinapps.wordpress.com/text-grab-privacy-policy/)",
          "[GitHub 仓库](https://github.com/TheJoeFin/Text-Grab)",
          "[4.17.1 版本发布](https://github.com/TheJoeFin/Text-Grab/releases/tag/v4.17.1)",
          "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[eSearch 评测](/zh/power-local-llm/esearch-review)",
          "[Stirling-PDF 评测](/zh/power-local-llm/stirling-pdf-review)",
          "[Buzz Captions 评测](/zh/power-local-llm/buzz-captions-review)",
          "[本地 LLM 软件目录](/zh/directory)——本地 AI 工具完整清单。"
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
    "title": "Text Grab: الترجمة تتطلب حاسوب Copilot+، تحقق أولًا",
    "seoTitle": "Text Grab: الترجمة تتطلب حاسوب Copilot+، تحقق أولًا",
    "intro": "Text Grab أداة لنظام Windows بترخيص MIT تنسخ النص من أي شيء على الشاشة عبر OCR يعمل على حاسوبك. تستند هذه المراجعة إلى الموقع والتوثيق الرسميين وسياسة الخصوصية ومستودع GitHub وصفحة Microsoft Store، المقروءة في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "ينسخ Text Grab نص الشاشة دون اتصال على Windows. الترجمة وأدوات الذكاء الاصطناعي المحلي تتطلب نسخة المتجر على حاسوب Copilot+.",
    "twitterDescription": "ينسخ Text Grab نص الشاشة دون اتصال على Windows. الترجمة وأدوات الذكاء الاصطناعي المحلي تتطلب نسخة المتجر على حاسوب Copilot+.",
    "audience": "مستخدمو Windows الذين يريدون OCR للشاشة دون اتصال ويحتاجون إلى معرفة ما ينقص النسخة المجانية والحاسوب العادي.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة text grab",
    "targetKeywords": [
      "مراجعة text grab",
      "text grab ocr",
      "text grab متجر مايكروسوفت",
      "OCR للشاشة دون اتصال على ويندوز",
      "text grab مجاني"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Tesseract"
    ],
    "current_hardware_mentioned": [
      "Copilot+ PC",
      "NPU"
    ],
    "leadAnswerBlock": "**ينسخ Text Grab النص من شاشتك بتقنية OCR تعمل على حاسوب Windows.** **أما الترجمة وأدوات الذكاء الاصطناعي المحلي فلا تعمل إلا في نسخة Microsoft Store على حاسوب Copilot+.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل النسخة المجانية مطابقة لنسخة المتجر؟",
        "answer": "ليس تمامًا. نسخة GitHub تتضمن OCR والتحرير دون ميزات Windows AI ودون تحديثات تلقائية.",
        "bullets": [
          "سعر نسخة المتجر 9.99 دولارًا في المتجر الأمريكي.",
          "يستخدم التفريغ النصي نموذج Whisper على المعالج ويعمل على أي حاسوب مدعوم.",
          "يقول التوثيق إن التطبيق لا يحتوي على قياس عن بُعد."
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
        "label": "ما هو Text Grab؟",
        "anchor": "what-is-text-grab"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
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
            "text": "يحوّل Text Grab أي منطقة من الشاشة أو صورة أو ملف PDF إلى نص قابل للتحرير، ووفق توثيقه يجري التعرّف دون إرساله إلى خادم."
          },
          {
            "type": "plain-terms",
            "text": "تضغط اختصارًا وتحيط النص بمربع فيصبح في الحافظة."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 4.17.1 في 6 ديسمبر 2026، فلا حاجة إلى تحذير توقف.",
          "الترخيص والمنصة: شفرة MIT؛ Windows 10 و11 فقط.",
          "المحركات: OCR في Windows افتراضيًا، وTesseract مدمج منذ 4.17، وWindows AI على حواسيب Copilot+، ووضع تجريبي يقرأ عناصر الواجهة مباشرة.",
          "إضافات: تفريغ الصوت والفيديو، وتحرير على شكل جداول، وأنماط، وOCR لمجلدات كاملة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الصفحات الرسمية والمستودع وصفحة المتجر بتاريخ 25 ديسمبر 2026. لم تشغّل PromptQuorum تطبيق Text Grab، لذا لا نقيّم دقة التعرّف."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**أي نسخة.** الترجمة وقائمة Local AI وتعرّف Windows AI والتقاط الكاميرا ضمن نسخة المتجر، وتتطلب ميزات الذكاء الاصطناعي أيضًا حاسوب Copilot+.",
          "**اللغات.** يحتاج OCR في Windows إلى حزمة اللغة المناسبة، وتُنزَّل بيانات Tesseract ونماذج Whisper عند اختيارها.",
          "**لقطات على القرص.** عند تفعيل السجل يحتفظ التطبيق بالنصوص الأخيرة وحتى 10 التقاطات مع صورها؛ عطّله أو امسحه على حاسوب مشترك.",
          "**مشكلة مُبلَّغ عنها.** يفيد بلاغ مفتوح من مستخدم على GitHub بأن وضع Direct Text التجريبي يشوّه الإنجليزية عندما تكون لغة لوحة المفاتيح العربية؛ لم نتحقق من ذلك."
        ]
      },
      "overview": {
        "id": "what-is-text-grab",
        "title": "ما هو Text Grab؟",
        "content": [
          "**Text Grab أداة OCR للشاشة من Joe Finney بأربعة أوضاع: التقاط ملء الشاشة، وإطار عائم، ونافذة تحرير، وقائمة بحث سريع.** ويقول المستودع إن وضع ملء الشاشة هو أساس أداة Text Extractor في PowerToys.",
          "يمكن تنظيف النص الملتقط وتحويله إلى جداول والبحث فيه بالتعابير النمطية أو الحساب في لوحة جانبية. وهناك إضافة Chromium منفصلة مفتوحة المصدر تنسخ جداول الويب وقوائمه ببنيتها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**اشترِه من Microsoft Store أو نزّل النسخة الموقّعة مجانًا من GitHub.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Windows (Store)",
            "طريقة الحصول": "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b), US$9.99"
          },
          {
            "الخيار": "Windows (GitHub)",
            "طريقة الحصول": "[Text-Grab.exe](https://github.com/TheJoeFin/Text-Grab/releases/latest), مجاني"
          },
          {
            "الخيار": "winget",
            "طريقة الحصول": "`winget install text-grab`"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "المتجر US$9.99؛ نسخة GitHub مجانية"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[textgrab.net](https://textgrab.net)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[joefinapps.wordpress.com](https://joefinapps.wordpress.com/text-grab-privacy-policy/)"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "طريقة الحصول": "[github.com/TheJoeFin/Text-Grab](https://github.com/TheJoeFin/Text-Grab)"
          }
        ],
        "note": "تُذكر حزم Scoop وChocolatey كخيارات مجتمعية. وتختلف نسخة المتجر عن نسخة GitHub كما سبق."
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول التوثيق إن التعرّف يجري على الحاسوب وإن لقطات الشاشة لا تُرفع.** تنص سياسة الخصوصية القصيرة على أن Text Grab لا يخزّن ولا ينقل أي بيانات، بينما يفصّل التوثيق أن الإعدادات والسجل تُحفظ على قرصك.",
          "وفق التوثيق يتصل التطبيق بالشبكة لتنزيل ملفات لغات Tesseract ونماذج الكلام وصور الويب داخل مستندات Markdown، ويُفتح بحث الويب الذي تطلبه في المتصفح."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو Windows** الذين يعيدون كتابة النص من الصور والفيديو والنوافذ المقفلة كثيرًا.",
          "**من يتعامل مع مواد حساسة** ويريد OCR دون خدمة سحابية.",
          "**لا يعمل على Mac أو Linux.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[eSearch](/ar/power-local-llm/esearch-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الأساسي": "أداة لقطات متعددة المنصات مع OCR دون اتصال، لكن إعداداتها الافتراضية قد تفتح بحثًا أو ترجمة عبر الإنترنت"
          },
          {
            "التطبيق": "[Stirling-PDF](/ar/power-local-llm/stirling-pdf-review)",
            "المنصات": "Windows, macOS, Linux, Docker",
            "السعر / الترخيص": "Freemium / open core",
            "الفرق الأساسي": "مجموعة أدوات PDF مع OCR وليست أداة التقاط للشاشة"
          },
          {
            "التطبيق": "[Buzz Captions](/ar/power-local-llm/buzz-captions-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "تفرّغ التسجيلات ولا تقدم OCR للشاشة"
          }
        ],
        "note": "تختلف الأسعار والتراخيص حسب الإصدار؛ راجع صفحة كل مشروع. لم يُختبر أي منها مقابل Text Grab."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما إصدار Windows المطلوب؟",
            "a": "Windows 10 أو 11، وتتطلب ميزات Windows AI أيضًا حاسوب Copilot+."
          },
          {
            "q": "هل يقرأ ملفات PDF ومجلدات الصور؟",
            "a": "نعم، يعالج مجلدًا من الصور وملفات PDF دفعة واحدة ويجمع النص في نافذة التحرير."
          },
          {
            "q": "هل يعمل دون اتصال؟",
            "a": "وفق التوثيق نعم، بعد تنزيل بيانات اللغات ونماذج الكلام المطلوبة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Text Grab مستخدمي Windows الذين يريدون OCR دون اتصال مع أدوات جيدة لتنظيف النتيجة. تغطي نسخة GitHub المجانية التعرّف والتحرير؛ أما نسخة المتجر فتضيف التحديثات التلقائية والكاميرا، وعلى حاسوب Copilot+ الترجمة والذكاء الاصطناعي المحلي. ادعاءات الدقة صادرة عن المشروع."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع الرسمي](https://textgrab.net)",
          "[التوثيق](https://textgrab.net/docs/getting-started.html)",
          "[سياسة الخصوصية](https://joefinapps.wordpress.com/text-grab-privacy-policy/)",
          "[مستودع GitHub](https://github.com/TheJoeFin/Text-Grab)",
          "[الإصدار 4.17.1](https://github.com/TheJoeFin/Text-Grab/releases/tag/v4.17.1)",
          "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة eSearch](/ar/power-local-llm/esearch-review)",
          "[مراجعة Stirling-PDF](/ar/power-local-llm/stirling-pdf-review)",
          "[مراجعة Buzz Captions](/ar/power-local-llm/buzz-captions-review)",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "Text Grab 번역 기능은 Copilot+ PC 필요",
    "seoTitle": "Text Grab 번역 기능은 Copilot+ PC 필요",
    "intro": "Text Grab은 화면의 모든 글자를 PC에서 실행되는 OCR로 복사하는 MIT 라이선스 Windows 도구입니다. 이 리뷰는 공식 사이트와 문서, 개인정보처리방침, GitHub 저장소, Microsoft Store 페이지(2026년 12월 25일 확인)를 근거로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Text Grab은 Windows에서 화면 글자를 오프라인으로 인식합니다. 번역과 로컬 AI 도구는 Copilot+ PC의 스토어 버전에서만 쓸 수 있고 무료판에는 없습니다.",
    "twitterDescription": "Text Grab은 Windows에서 화면 글자를 오프라인으로 인식합니다. 번역과 로컬 AI 도구는 Copilot+ PC의 스토어 버전에서만 쓸 수 있고 무료판에는 없습니다.",
    "audience": "오프라인 화면 OCR을 원하고 무료판과 일반 PC에서 빠지는 기능을 먼저 알고 싶은 Windows 사용자에게 맞습니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Text Grab 리뷰",
    "targetKeywords": [
      "Text Grab 리뷰",
      "Text Grab OCR",
      "Text Grab 마이크로소프트 스토어",
      "Windows 오프라인 화면 OCR",
      "Text Grab 무료"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Tesseract"
    ],
    "current_hardware_mentioned": [
      "Copilot+ PC",
      "NPU"
    ],
    "leadAnswerBlock": "**Text Grab은 Windows PC에서 실행되는 OCR로 화면의 글자를 복사합니다.** **번역과 로컬 AI 도구는 Copilot+ PC의 Microsoft Store 버전에서만 작동합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "무료 Text Grab은 스토어 버전과 같습니까?",
        "answer": "완전히 같지는 않습니다. GitHub 버전에는 OCR과 편집 기능이 있지만 Windows AI 기능과 자동 업데이트가 없습니다.",
        "bullets": [
          "스토어 버전 가격은 한국 스토어에서 ₩12,400입니다.",
          "받아쓰기는 CPU에서 Whisper 모델을 사용하며 지원되는 모든 PC에서 작동합니다.",
          "문서에는 원격 측정이 없다고 되어 있습니다."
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
        "label": "Text Grab란?",
        "anchor": "what-is-text-grab"
      },
      {
        "label": "다운로드 방법",
        "anchor": "get-it"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "추천 대상",
        "anchor": "who-should-use"
      },
      {
        "label": "경쟁 앱과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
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
            "text": "Text Grab은 화면 영역, 이미지, PDF를 편집 가능한 글자로 바꾸며, 문서에 따르면 인식할 때 서버에 보내지 않습니다."
          },
          {
            "type": "plain-terms",
            "text": "단축키를 누르고 글자를 상자로 감싸면 클립보드에 담깁니다."
          }
        ],
        "items": [
          "유지 관리: 4.17.1 버전이 2026년 12월 6일에 출시되어 중단 경고가 필요 없습니다.",
          "라이선스와 플랫폼: 소스 코드는 MIT, Windows 10과 11 전용입니다.",
          "인식 엔진: 기본은 Windows OCR, 4.17부터 Tesseract 내장, Copilot+ PC에서는 Windows AI, 기본 컨트롤을 직접 읽는 베타 모드도 있습니다.",
          "추가 기능: 오디오·동영상 받아쓰기, 표 형식 편집, 패턴, 폴더 일괄 OCR."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공식 페이지, 저장소, 스토어 정보를 2026년 12월 25일에 확인했습니다. PromptQuorum은 Text Grab을 실행하지 않아 인식 정확도는 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**어느 버전인지.** 번역, Local AI 메뉴, Windows AI 인식, 카메라 캡처는 스토어 버전에 있으며 AI 기능은 Copilot+ PC도 필요합니다.",
          "**언어.** Windows OCR은 해당 Windows 언어 팩이 필요하고, Tesseract 데이터와 Whisper 모델은 선택할 때 내려받습니다.",
          "**디스크의 스크린샷.** 기록을 켜면 최근 글자와 최대 10건의 캡처 화면이 저장되므로 공용 PC에서는 끄거나 지우십시오.",
          "**보고된 문제.** 키보드 언어가 아랍어일 때 베타 Direct Text 모드가 영어를 뒤섞는다는 사용자 이슈가 GitHub에 열려 있으며 여기서는 확인하지 않았습니다."
        ]
      },
      "overview": {
        "id": "what-is-text-grab",
        "title": "Text Grab란?",
        "content": [
          "**Text Grab은 Joe Finney가 만든 화면 OCR 도구로 전체 화면 캡처, 떠 있는 프레임, 편집 창, 빠른 조회의 네 가지 모드가 있습니다.** 저장소에 따르면 전체 화면 모드는 PowerToys Text Extractor의 기반이기도 합니다.",
          "가져온 글자는 정리하거나 표로 바꾸고 정규식으로 찾거나 옆 창에서 계산할 수 있습니다. 별도의 오픈소스 Chromium 확장은 웹의 표와 목록을 구조 그대로 복사합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드 방법",
        "content": [
          "**Microsoft Store에서 구매하거나 GitHub에서 무료 서명 빌드를 받습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows (Store)",
            "받는 방법": "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b), ₩12,400"
          },
          {
            "항목": "Windows (GitHub)",
            "받는 방법": "[Text-Grab.exe](https://github.com/TheJoeFin/Text-Grab/releases/latest), 무료"
          },
          {
            "항목": "winget",
            "받는 방법": "`winget install text-grab`"
          },
          {
            "항목": "가격",
            "받는 방법": "스토어 ₩12,400, GitHub 빌드는 무료"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[textgrab.net](https://textgrab.net)"
          },
          {
            "항목": "개인정보처리방침",
            "받는 방법": "[joefinapps.wordpress.com](https://joefinapps.wordpress.com/text-grab-privacy-policy/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/TheJoeFin/Text-Grab](https://github.com/TheJoeFin/Text-Grab)"
          }
        ],
        "note": "Scoop과 Chocolatey 패키지는 커뮤니티 옵션으로 안내됩니다. 스토어 버전과 GitHub 빌드의 차이는 위와 같습니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**문서에 따르면 인식은 PC에서 이루어지고 스크린샷은 업로드되지 않습니다.** 짧은 개인정보처리방침은 Text Grab이 데이터를 저장하거나 전송하지 않는다고 하지만, 문서는 설정과 기록이 디스크에 저장된다고 더 자세히 설명합니다.",
          "문서상 앱은 Tesseract 언어 파일과 음성 모델, Markdown 문서의 웹 이미지를 받을 때 인터넷을 사용하며, 직접 실행한 웹 검색은 브라우저에서 열립니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**이미지, 동영상, 복사되지 않는 창의 글자를 자주 다시 입력하는** Windows 사용자.",
          "**민감한 자료를 다루며** 클라우드 없이 OCR을 원하는 사람.",
          "**Mac과 Linux는 지원하지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[eSearch](/ko/power-local-llm/esearch-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이": "오프라인 OCR을 갖춘 다중 OS 캡처 도구이지만 기본 설정에서는 온라인 검색이나 번역 페이지가 열릴 수 있습니다"
          },
          {
            "앱": "[Stirling-PDF](/ko/power-local-llm/stirling-pdf-review)",
            "플랫폼": "Windows, macOS, Linux, Docker",
            "가격 / 라이선스": "Freemium / open core",
            "주요 차이": "화면 캡처가 아닌 OCR이 있는 PDF 도구 모음"
          },
          {
            "앱": "[Buzz Captions](/ko/power-local-llm/buzz-captions-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "녹음 받아쓰기용이며 화면 OCR은 없습니다"
          }
        ],
        "note": "가격과 라이선스는 에디션마다 다르니 각 프로젝트를 확인하십시오. Text Grab과 비교 시험한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "어떤 Windows 버전이 필요합니까?",
            "a": "Windows 10 또는 11이며 Windows AI 기능은 Copilot+ PC도 필요합니다."
          },
          {
            "q": "PDF와 이미지 폴더도 읽습니까?",
            "a": "예, 이미지와 PDF가 있는 폴더를 한 번에 처리해 편집 창에 글자를 모읍니다."
          },
          {
            "q": "오프라인에서 작동합니까?",
            "a": "문서에 따르면 필요한 언어 데이터와 음성 모델을 받아 두면 작동합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Text Grab은 결과 정리 기능까지 갖춘 오프라인 OCR을 원하는 Windows 사용자에게 맞습니다. 무료 GitHub 빌드로 인식과 편집은 충분하며, 자동 업데이트나 카메라, Copilot+ PC의 번역과 로컬 AI가 필요하면 스토어 버전을 택합니다. 정확도 설명은 개발 측의 주장입니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[공식 사이트](https://textgrab.net)",
          "[문서](https://textgrab.net/docs/getting-started.html)",
          "[개인정보처리방침](https://joefinapps.wordpress.com/text-grab-privacy-policy/)",
          "[GitHub 저장소](https://github.com/TheJoeFin/Text-Grab)",
          "[4.17.1 릴리스](https://github.com/TheJoeFin/Text-Grab/releases/tag/v4.17.1)",
          "[Microsoft Store](https://apps.microsoft.com/detail/9mznkqj7sl0b)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[eSearch 리뷰](/ko/power-local-llm/esearch-review)",
          "[Stirling-PDF 리뷰](/ko/power-local-llm/stirling-pdf-review)",
          "[Buzz Captions 리뷰](/ko/power-local-llm/buzz-captions-review)",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
