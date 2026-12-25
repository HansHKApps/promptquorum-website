// OhMyShot review, added 2026-12-25. Facts and sources: docs/name-search-facts/ohmyshot.md. Not installed or tested by PromptQuorum.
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
    "originalSource": "https://www.ohmyshot.org",
    "nugget": {
      "angle": "usage reports are on by default",
      "fact": "Release builds since 0.3.0 send daily usage counts to www.ohmyshot.org unless the user turns the setting off.",
      "sourceUrl": "https://www.ohmyshot.org/privacy/",
      "readDate": "2026-12-25"
    },
    "title": "OhMyShot: Usage Reports Are On by Default in Releases",
    "seoTitle": "OhMyShot: Usage Reports Are On by Default in Releases",
    "intro": "OhMyShot is a free GPL-3.0 menu bar app for Apple silicon Macs that takes screenshots and screen recordings and reads text in them with on-device OCR. This review rests on the official website, privacy notice, guides, GitHub repository and update feed, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "OhMyShot is a free Mac screenshot and OCR app. Release builds send daily usage counts unless you opt out, and the official macOS requirements differ.",
    "twitterDescription": "OhMyShot is a free Mac screenshot and OCR app. Release builds send daily usage counts unless you opt out, and the official macOS requirements differ.",
    "audience": "Mac users looking for a free screenshot, recording and OCR tool who want to know what it sends out.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ohmyshot review",
    "targetKeywords": [
      "ohmyshot review",
      "ohmyshot mac",
      "ohmyshot ocr",
      "ohmyshot privacy",
      "ohmyshot download"
    ],
    "current_models_mentioned": [
      "PP-OCRv6",
      "PaddleOCR-VL-1.6"
    ],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**OhMyShot captures your Mac screen and reads the text in it on the device.** **Release builds also send daily feature counts to the project website unless you switch that off.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does OhMyShot send data off my Mac?",
        "answer": "By default, only usage counts and update checks, according to the project. Captures and recognised text stay on the Mac unless you share them or set up a cloud model.",
        "bullets": [
          "Turn reports off under Settings, General, Usage Data.",
          "Cloud OCR needs your own API key.",
          "Uploads go to storage you configure."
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
        "label": "What Is OhMyShot?",
        "anchor": "what-is-ohmyshot"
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
            "text": "OhMyShot is a menu bar app for screenshots, recordings, annotation, pins and text recognition on the Mac."
          },
          {
            "type": "plain-terms",
            "text": "You drag over part of the screen and get a picture, or the text inside it, without a subscription."
          }
        ],
        "items": [
          "Maintenance: version 0.12.1 was released on 23 December 2026 and the code changed on 25 December 2026, so no stale-project warning applies.",
          "Licence and price: GPL-3.0, free, with optional donations to MMFoundation.",
          "OCR: Apple Vision plus optional downloadable model packs.",
          "Maturity: the project is young; its GitHub repository was created in October 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, privacy notice, guides, repository and update feed. PromptQuorum did not run OhMyShot or observe its network traffic."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Usage reports.** On by default in release builds since 0.3.0. Newer versions report feature counts, chip, number of displays, app language and some settings under an identifier that changes daily; captures and recognised text are excluded, according to the [privacy notice](https://www.ohmyshot.org/privacy/).",
          "**macOS version.** The website says macOS 26 or later and that it has not been run on 26. The README and the 0.12.1 update feed say macOS 15 or later. Check before installing on an older system.",
          "**Hardware.** The published download is for Apple silicon. Intel Macs only have an experimental build from source.",
          "**Permission.** Screen Recording access is required."
        ]
      },
      "overview": {
        "id": "what-is-ohmyshot",
        "title": "What Is OhMyShot?",
        "content": [
          "**OhMyShot combines area, window and display screenshots, scrolling capture, screen recording with a simple editor, annotation, pins, a color picker, a pixel ruler and text recognition.** It is a project of MMFoundation.",
          "Recognised text can be searched in the capture history, translated with Apple Translation and exported from tables as CSV or TSV. Optional model packs add better Chinese and Japanese reading (15.8 MB), formulas as LaTeX (219 MB) and tables and charts (1.12 GB)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the disk image and drag the app onto Applications.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "macOS (Apple silicon)",
            "How to get it": ".dmg from [ohmyshot.org/download](https://www.ohmyshot.org/download/) or [GitHub Releases](https://github.com/MMFoundation/OhMyShot/releases/latest); signed and notarized according to the project"
          },
          {
            "Option": "Price",
            "How to get it": "Free and open source"
          },
          {
            "Option": "Website",
            "How to get it": "[ohmyshot.org](https://www.ohmyshot.org)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/MMFoundation/OhMyShot](https://github.com/MMFoundation/OhMyShot)"
          }
        ],
        "note": "The website shows an interface in English and Chinese; the app lists English, Simplified and Traditional Chinese, Japanese, Spanish and French."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Captures, recognised text, file names and clipboard contents stay on the Mac by default, according to the project.** They leave when you share by email or the Share menu, upload to your own S3-compatible, WebDAV or HTTP storage, or enable a cloud OCR model.",
          "The app also checks for updates about every six hours through the project website, with GitHub as fallback, and does not install one without your confirmation. A local app for reading text is not the same as an app with no connections."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Mac users with Apple silicon** who want capture and OCR in one free tool.",
          "**Developers** who want URL commands, Shortcuts actions or a Raycast extension.",
          "**Not for Windows, Linux or anyone who needs a mature, long-proven tool.**"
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
            "Key difference": "Cross-platform; its default settings can send a recognised line online"
          },
          {
            "App": "[Easydict](/power-local-llm/easydict-review)",
            "Platforms": "macOS",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Translator and dictionary first, screenshot OCR included"
          },
          {
            "App": "[Snow Shot](/power-local-llm/snow-shot-review)",
            "Platforms": "Windows, macOS",
            "Price / license": "Freemium / GPL-3.0-or-later",
            "Key difference": "Screenshot and recording tool; table and formula recognition run online"
          }
        ],
        "note": "Based on the linked reviews; none was tested against OhMyShot."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OhMyShot free?",
            "a": "Yes. The project says there is no subscription or paid tier, and donations unlock nothing."
          },
          {
            "q": "Can it translate text in a screenshot?",
            "a": "Yes, with Apple on-device Translation, painted over the original; available language pairs depend on macOS."
          },
          {
            "q": "Can I use my own cloud model for OCR?",
            "a": "Yes, with your own API key. The picture then goes from your Mac to that service, which may charge you."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OhMyShot puts capture, recording and on-device OCR into one free Mac app with a clear privacy notice. Decide about the usage reports on first launch, and check the macOS requirement if you are not on a current release. On Windows or Linux, look at eSearch instead."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official site](https://www.ohmyshot.org)",
          "[Privacy Notice](https://www.ohmyshot.org/privacy/)",
          "[Install guide](https://www.ohmyshot.org/guides/install/)",
          "[Text recognition guide](https://www.ohmyshot.org/guides/text-recognition/)",
          "[GitHub repository and README](https://github.com/MMFoundation/OhMyShot)",
          "[Release 0.12.1](https://github.com/MMFoundation/OhMyShot/releases/tag/v0.12.1)",
          "[Update feed (appcast.xml)](https://github.com/MMFoundation/OhMyShot/releases/download/v0.12.1/appcast.xml)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[eSearch Review](/power-local-llm/esearch-review)",
          "[Easydict Review](/power-local-llm/easydict-review)",
          "[Snow Shot Review](/power-local-llm/snow-shot-review)",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OhMyShot: Usage Reports Are On by Default in Releases",
      "description": "OhMyShot is a free Mac screenshot and OCR app. Release builds send daily usage counts unless you opt out, and the official macOS requirements differ.",
      "url": "https://www.promptquorum.com/power-local-llm/ohmyshot-review",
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
          "name": "OhMyShot"
        },
        {
          "@type": "Thing",
          "name": "Screen capture and OCR software"
        }
      ],
      "author": authorPerson(),
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ohmyshot-review"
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
          "name": "OhMyShot Review",
          "item": "https://www.promptquorum.com/power-local-llm/ohmyshot-review"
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
    "title": "OhMyShot: Nutzungsberichte sind ab Werk eingeschaltet",
    "seoTitle": "OhMyShot: Nutzungsberichte sind ab Werk eingeschaltet",
    "intro": "OhMyShot ist eine kostenlose Menüleisten-App unter GPL-3.0 für Macs mit Apple Silicon, die Screenshots und Bildschirmaufnahmen erstellt und darin enthaltenen Text per OCR auf dem Gerät liest. Grundlage sind Website, Datenschutzhinweis, Anleitungen, GitHub-Repository und Update-Feed, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "OhMyShot ist eine kostenlose Screenshot- und OCR-App für den Mac. Release-Versionen senden täglich Nutzungszahlen, bis Sie das selbst abschalten.",
    "twitterDescription": "OhMyShot ist eine kostenlose Screenshot- und OCR-App für den Mac. Release-Versionen senden täglich Nutzungszahlen, bis Sie das selbst abschalten.",
    "audience": "Mac-Nutzer, die ein kostenloses Werkzeug für Screenshots, Aufnahmen und OCR suchen und wissen wollen, was es nach außen sendet.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ohmyshot test",
    "targetKeywords": [
      "ohmyshot test",
      "ohmyshot mac",
      "ohmyshot ocr",
      "ohmyshot datenschutz",
      "ohmyshot download"
    ],
    "current_models_mentioned": [
      "PP-OCRv6",
      "PaddleOCR-VL-1.6"
    ],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**OhMyShot nimmt den Mac-Bildschirm auf und liest den Text darin direkt auf dem Gerät.** **Release-Versionen senden außerdem täglich Funktionszähler an die Projektwebsite, bis Sie das abschalten.**",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet OhMyShot Daten von meinem Mac?",
        "answer": "Laut Projekt standardmäßig nur Nutzungszähler und Update-Abfragen. Aufnahmen und erkannter Text bleiben auf dem Mac, solange Sie sie nicht teilen oder ein Cloud-Modell einrichten.",
        "bullets": [
          "Abschalten unter Settings, General, Usage Data.",
          "Cloud-OCR braucht Ihren eigenen API-Schlüssel.",
          "Uploads gehen an Speicher, den Sie einrichten."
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
        "label": "Was ist OhMyShot?",
        "anchor": "what-is-ohmyshot"
      },
      {
        "label": "Download und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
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
            "text": "OhMyShot ist eine Menüleisten-App für Screenshots, Aufnahmen, Anmerkungen, angeheftete Bilder und Texterkennung auf dem Mac."
          },
          {
            "type": "plain-terms",
            "text": "Sie ziehen einen Rahmen über einen Bildschirmbereich und erhalten ein Bild oder den Text darin, ohne Abo."
          }
        ],
        "items": [
          "Pflege: Version 0.12.1 erschien am 23. Dezember 2026, die letzte Codeänderung ist vom 25. Dezember 2026, daher gilt keine Veraltungswarnung.",
          "Lizenz und Preis: GPL-3.0, kostenlos, Spenden an MMFoundation sind freiwillig.",
          "OCR: Apple Vision plus optional herunterladbare Modellpakete.",
          "Reifegrad: Das Projekt ist jung; sein GitHub-Repository wurde im Oktober 2026 angelegt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Datenschutzhinweis, Anleitungen, Repository und Update-Feed. PromptQuorum hat OhMyShot nicht ausgeführt und den Netzwerkverkehr nicht beobachtet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Nutzungsberichte.** In Release-Versionen seit 0.3.0 ab Werk aktiv. Neuere Versionen melden laut [Datenschutzhinweis](https://www.ohmyshot.org/privacy/) Funktionszähler, Chip, Zahl der Bildschirme, App-Sprache und einige Einstellungen unter einer täglich wechselnden Kennung; Aufnahmen und erkannter Text sind ausgenommen.",
          "**macOS-Version.** Die Website nennt macOS 26 oder neuer und sagt, die App sei auf 26 noch nicht ausgeführt worden. README und Update-Feed von 0.12.1 nennen macOS 15 oder neuer. Prüfen Sie das vor der Installation auf älteren Systemen.",
          "**Hardware.** Der veröffentlichte Download gilt für Apple Silicon. Für Intel-Macs gibt es nur einen experimentellen Build aus dem Quellcode.",
          "**Berechtigung.** Die Freigabe zur Bildschirmaufnahme ist erforderlich."
        ]
      },
      "overview": {
        "id": "what-is-ohmyshot",
        "title": "Was ist OhMyShot?",
        "content": [
          "**OhMyShot vereint Screenshots von Bereich, Fenster und Display, Scroll-Aufnahmen, Bildschirmvideo mit einfachem Editor, Anmerkungen, angeheftete Bilder, Farbpipette, Pixellineal und Texterkennung.** Es ist ein Projekt der MMFoundation.",
          "Erkannter Text lässt sich im Aufnahmeverlauf durchsuchen, mit Apple Translation übersetzen und bei Tabellen als CSV oder TSV ausgeben. Optionale Modellpakete verbessern Chinesisch und Japanisch (15,8 MB), liefern Formeln als LaTeX (219 MB) und lesen Tabellen und Diagramme (1,12 GB)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": [
          "**Laden Sie das Disk-Image und ziehen Sie die App in den Ordner Programme.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "macOS (Apple Silicon)",
            "So erhalten Sie es": ".dmg von [ohmyshot.org/download](https://www.ohmyshot.org/download/) oder [GitHub Releases](https://github.com/MMFoundation/OhMyShot/releases/latest); laut Projekt signiert und notarisiert"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos und quelloffen"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[ohmyshot.org](https://www.ohmyshot.org)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[github.com/MMFoundation/OhMyShot](https://github.com/MMFoundation/OhMyShot)"
          }
        ],
        "note": "Die Website gibt es auf Englisch und Chinesisch; die App nennt Englisch, vereinfachtes und traditionelles Chinesisch, Japanisch, Spanisch und Französisch, aber kein Deutsch."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Aufnahmen, erkannter Text, Dateinamen und Zwischenablage bleiben laut Projekt standardmäßig auf dem Mac.** Sie verlassen ihn, wenn Sie per E-Mail oder Teilen-Menü versenden, in eigenen S3-kompatiblen, WebDAV- oder HTTP-Speicher hochladen oder ein Cloud-OCR-Modell aktivieren.",
          "Zudem prüft die App etwa alle sechs Stunden über die Projektwebsite auf Updates, ersatzweise über GitHub, und installiert nichts ohne Bestätigung. Lokale Texterkennung heißt also nicht, dass die App ohne jede Verbindung arbeitet."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Mac-Nutzer mit Apple Silicon**, die Aufnahme und OCR in einem kostenlosen Werkzeug wollen.",
          "**Entwickler**, die URL-Befehle, Kurzbefehle-Aktionen oder eine Raycast-Erweiterung nutzen möchten.",
          "**Nicht für Windows, Linux oder alle, die ein lange erprobtes Werkzeug brauchen.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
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
            "Wichtigster Unterschied": "Plattformübergreifend; ab Werk kann eine erkannte Zeile online gehen"
          },
          {
            "App": "[Easydict](/de/power-local-llm/easydict-review)",
            "Plattformen": "macOS",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Vor allem Übersetzer und Wörterbuch, mit Screenshot-OCR"
          },
          {
            "App": "[Snow Shot](/de/power-local-llm/snow-shot-review)",
            "Plattformen": "Windows, macOS",
            "Preis / Lizenz": "Freemium / GPL-3.0-or-later",
            "Wichtigster Unterschied": "Screenshot- und Aufnahmewerkzeug; Tabellen und Formeln werden online erkannt"
          }
        ],
        "note": "Grundlage sind die verlinkten Artikel; keine der Apps wurde gegen OhMyShot getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist OhMyShot kostenlos?",
            "a": "Ja. Laut Projekt gibt es weder Abo noch Bezahlstufe, und Spenden schalten nichts frei."
          },
          {
            "q": "Kann es Text im Screenshot übersetzen?",
            "a": "Ja, mit Apples Übersetzung auf dem Gerät, über das Original gelegt; welche Sprachpaare gehen, hängt von macOS ab."
          },
          {
            "q": "Kann ich ein eigenes Cloud-Modell für OCR nutzen?",
            "a": "Ja, mit eigenem API-Schlüssel. Das Bild geht dann vom Mac an diesen Dienst, der Kosten berechnen kann."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OhMyShot bündelt Aufnahme, Bildschirmvideo und lokale OCR in einer kostenlosen Mac-App mit verständlichem Datenschutzhinweis. Entscheiden Sie beim ersten Start über die Nutzungsberichte und prüfen Sie die macOS-Anforderung, wenn Ihr System älter ist. Unter Windows oder Linux passt eher eSearch."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Official site](https://www.ohmyshot.org)",
          "[Privacy Notice](https://www.ohmyshot.org/privacy/)",
          "[Install guide](https://www.ohmyshot.org/guides/install/)",
          "[Text recognition guide](https://www.ohmyshot.org/guides/text-recognition/)",
          "[GitHub repository and README](https://github.com/MMFoundation/OhMyShot)",
          "[Release 0.12.1](https://github.com/MMFoundation/OhMyShot/releases/tag/v0.12.1)",
          "[Update feed (appcast.xml)](https://github.com/MMFoundation/OhMyShot/releases/download/v0.12.1/appcast.xml)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[eSearch im Überblick](/de/power-local-llm/esearch-review)",
          "[Easydict im Überblick](/de/power-local-llm/easydict-review)",
          "[Snow Shot im Überblick](/de/power-local-llm/snow-shot-review)",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "OhMyShot: los informes de uso vienen activados de serie",
    "seoTitle": "OhMyShot: los informes de uso vienen activados de serie",
    "intro": "OhMyShot es una app gratuita de barra de menús, bajo GPL-3.0, para Mac con Apple silicon: hace capturas y grabaciones de pantalla y lee su texto con OCR en el propio equipo. Este análisis se basa en el sitio oficial, el aviso de privacidad, las guías, el repositorio de GitHub y el canal de actualizaciones, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "OhMyShot es una app gratuita de capturas y OCR para Mac. Las versiones publicadas envían recuentos diarios de uso salvo que usted lo desactive.",
    "twitterDescription": "OhMyShot es una app gratuita de capturas y OCR para Mac. Las versiones publicadas envían recuentos diarios de uso salvo que usted lo desactive.",
    "audience": "Usuarios de Mac que buscan una herramienta gratuita de capturas, grabación y OCR y quieren saber qué envía fuera.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ohmyshot análisis",
    "targetKeywords": [
      "ohmyshot análisis",
      "ohmyshot mac",
      "ohmyshot ocr",
      "ohmyshot privacidad",
      "descargar ohmyshot"
    ],
    "current_models_mentioned": [
      "PP-OCRv6",
      "PaddleOCR-VL-1.6"
    ],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**OhMyShot captura la pantalla del Mac y lee su texto en el propio dispositivo.** **Las versiones publicadas también envían recuentos diarios de funciones a la web del proyecto hasta que usted lo desactiva.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿OhMyShot envía datos fuera de mi Mac?",
        "answer": "De forma predeterminada, según el proyecto, solo recuentos de uso y comprobaciones de actualizaciones. Las capturas y el texto reconocido se quedan en el Mac salvo que los comparta o configure un modelo en la nube.",
        "bullets": [
          "Se desactiva en Settings, General, Usage Data.",
          "El OCR en la nube requiere su propia clave de API.",
          "Las subidas van al almacenamiento que usted configure."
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
        "label": "¿Qué es OhMyShot?",
        "anchor": "what-is-ohmyshot"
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
            "text": "OhMyShot es una app de barra de menús para capturas, grabaciones, anotaciones, imágenes fijadas y reconocimiento de texto en Mac."
          },
          {
            "type": "plain-terms",
            "text": "Arrastra sobre una parte de la pantalla y obtiene una imagen, o el texto que contiene, sin suscripción."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.12.1 salió el 23 de diciembre de 2026 y el código cambió el 25 de diciembre de 2026, así que no procede aviso de proyecto abandonado.",
          "Licencia y precio: GPL-3.0, gratuita, con donaciones opcionales a MMFoundation.",
          "OCR: Apple Vision y paquetes de modelos descargables opcionales.",
          "Madurez: el proyecto es joven; su repositorio de GitHub se creó en octubre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio, el aviso de privacidad, las guías, el repositorio y el canal de actualizaciones. PromptQuorum no ejecutó OhMyShot ni observó su tráfico de red."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Informes de uso.** Activados de serie en las versiones publicadas desde la 0.3.0. Las recientes comunican recuentos de funciones, chip, número de pantallas, idioma y algunos ajustes con un identificador que cambia cada día; según el [aviso de privacidad](https://www.ohmyshot.org/privacy/), no incluyen capturas ni texto reconocido.",
          "**Versión de macOS.** La web indica macOS 26 o posterior y que aún no se ha ejecutado en la 26. El README y el canal de actualizaciones de la 0.12.1 indican macOS 15 o posterior. Compruébelo antes de instalar en un sistema antiguo.",
          "**Hardware.** La descarga publicada es para Apple silicon. Para Mac con Intel solo hay una compilación experimental desde el código.",
          "**Permiso.** Requiere acceso a la grabación de pantalla."
        ]
      },
      "overview": {
        "id": "what-is-ohmyshot",
        "title": "¿Qué es OhMyShot?",
        "content": [
          "**OhMyShot reúne capturas de área, ventana y pantalla, captura con desplazamiento, grabación con un editor sencillo, anotaciones, imágenes fijadas, cuentagotas, regla de píxeles y reconocimiento de texto.** Es un proyecto de MMFoundation.",
          "El texto reconocido se puede buscar en el historial, traducir con Apple Translation y exportar de las tablas como CSV o TSV. Los paquetes opcionales mejoran chino y japonés (15.8 MB), convierten fórmulas en LaTeX (219 MB) y leen tablas y gráficos (1.12 GB)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descargue la imagen de disco y arrastre la app a Aplicaciones.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "macOS (Apple silicon)",
            "Cómo conseguirlo": ".dmg desde [ohmyshot.org/download](https://www.ohmyshot.org/download/) o [GitHub Releases](https://github.com/MMFoundation/OhMyShot/releases/latest); firmado y notarizado según el proyecto"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratuita y de código abierto"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[ohmyshot.org](https://www.ohmyshot.org)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/MMFoundation/OhMyShot](https://github.com/MMFoundation/OhMyShot)"
          }
        ],
        "note": "La web está en inglés y chino; la app indica inglés, chino simplificado y tradicional, japonés, español y francés."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el proyecto, capturas, texto reconocido, nombres de archivo y portapapeles se quedan en el Mac de forma predeterminada.** Salen si los comparte por correo o con el menú Compartir, los sube a su propio almacenamiento compatible con S3, WebDAV o HTTP, o activa un modelo de OCR en la nube.",
          "La app además busca actualizaciones cada seis horas aproximadamente a través de la web del proyecto, con GitHub como alternativa, y no instala nada sin confirmación. Leer texto en local no significa que no haya conexiones."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Mac con Apple silicon** que quieren captura y OCR en una herramienta gratuita.",
          "**Desarrolladores** que buscan comandos por URL, acciones de Atajos o una extensión de Raycast.",
          "**No sirve para Windows o Linux, ni para quien necesite una herramienta muy rodada.**"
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
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[eSearch](/es/power-local-llm/esearch-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Multiplataforma; de serie puede enviar una línea reconocida a internet"
          },
          {
            "App": "[Easydict](/es/power-local-llm/easydict-review)",
            "Plataformas": "macOS",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Sobre todo traductor y diccionario, con OCR de capturas"
          },
          {
            "App": "[Snow Shot](/es/power-local-llm/snow-shot-review)",
            "Plataformas": "Windows, macOS",
            "Precio / licencia": "Freemium / GPL-3.0-or-later",
            "Diferencia principal": "Capturas y grabación; tablas y fórmulas se reconocen en línea"
          }
        ],
        "note": "Basado en los análisis enlazados; ninguna se probó frente a OhMyShot."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿OhMyShot es gratis?",
            "a": "Sí. Según el proyecto no hay suscripción ni plan de pago, y las donaciones no desbloquean nada."
          },
          {
            "q": "¿Puede traducir el texto de una captura?",
            "a": "Sí, con la traducción de Apple en el dispositivo, superpuesta al original; los pares de idiomas dependen de macOS."
          },
          {
            "q": "¿Puedo usar mi propio modelo en la nube para OCR?",
            "a": "Sí, con su clave de API. La imagen va entonces del Mac a ese servicio, que puede cobrarle."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OhMyShot junta captura, grabación y OCR local en una app gratuita para Mac con un aviso de privacidad claro. Decida sobre los informes de uso al instalarla y revise el requisito de macOS si no tiene un sistema reciente. En Windows o Linux, mire eSearch."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Official site](https://www.ohmyshot.org)",
          "[Privacy Notice](https://www.ohmyshot.org/privacy/)",
          "[Install guide](https://www.ohmyshot.org/guides/install/)",
          "[Text recognition guide](https://www.ohmyshot.org/guides/text-recognition/)",
          "[GitHub repository and README](https://github.com/MMFoundation/OhMyShot)",
          "[Release 0.12.1](https://github.com/MMFoundation/OhMyShot/releases/tag/v0.12.1)",
          "[Update feed (appcast.xml)](https://github.com/MMFoundation/OhMyShot/releases/download/v0.12.1/appcast.xml)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de eSearch](/es/power-local-llm/esearch-review)",
          "[Análisis de Easydict](/es/power-local-llm/easydict-review)",
          "[Análisis de Snow Shot](/es/power-local-llm/snow-shot-review)",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "OhMyShot : les rapports d'usage sont activés par défaut",
    "seoTitle": "OhMyShot : les rapports d'usage sont activés par défaut",
    "intro": "OhMyShot est une app gratuite de barre des menus, sous GPL-3.0, pour les Mac Apple silicon : elle prend des captures et des vidéos d'écran et lit leur texte avec un OCR exécuté sur l'appareil. Cet avis s'appuie sur le site officiel, la notice de confidentialité, les guides, le dépôt GitHub et le flux de mise à jour, lus le 25 décembre 2026 ; PromptQuorum ne l'a ni installée ni testée.",
    "metaDescription": "OhMyShot est une app gratuite de capture et d'OCR pour Mac. Les versions publiées envoient chaque jour des compteurs d'usage, sauf désactivation.",
    "twitterDescription": "OhMyShot est une app gratuite de capture et d'OCR pour Mac. Les versions publiées envoient chaque jour des compteurs d'usage, sauf désactivation.",
    "audience": "Utilisateurs de Mac qui cherchent un outil gratuit de capture, d'enregistrement et d'OCR et veulent savoir ce qu'il envoie.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ohmyshot avis",
    "targetKeywords": [
      "ohmyshot avis",
      "ohmyshot mac",
      "ohmyshot ocr",
      "ohmyshot confidentialité",
      "télécharger ohmyshot"
    ],
    "current_models_mentioned": [
      "PP-OCRv6",
      "PaddleOCR-VL-1.6"
    ],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**OhMyShot capture l'écran du Mac et en lit le texte directement sur l'appareil.** **Les versions publiées envoient aussi chaque jour des compteurs de fonctions au site du projet tant que vous ne le désactivez pas.**",
    "quickAnswerTop": {
      "fr": {
        "question": "OhMyShot envoie-t-il des données hors de mon Mac ?",
        "answer": "Par défaut, selon le projet, seulement des compteurs d'usage et la recherche de mises à jour. Les captures et le texte reconnu restent sur le Mac, sauf si vous les partagez ou configurez un modèle dans le cloud.",
        "bullets": [
          "Désactivation dans Settings, General, Usage Data.",
          "L'OCR dans le cloud demande votre propre clé d'API.",
          "Les envois vont vers le stockage que vous configurez."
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
        "label": "Avant d'installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que OhMyShot ?",
        "anchor": "what-is-ohmyshot"
      },
      {
        "label": "Obtenir l'outil",
        "anchor": "get-it"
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
            "text": "OhMyShot est une app de barre des menus pour les captures, les enregistrements, les annotations, les images épinglées et la reconnaissance de texte sur Mac."
          },
          {
            "type": "plain-terms",
            "text": "Vous sélectionnez une zone de l'écran et obtenez une image, ou son texte, sans abonnement."
          }
        ],
        "items": [
          "Maintenance : la version 0.12.1 est sortie le 23 décembre 2026 et le code a changé le 25 décembre 2026 ; aucun avertissement de projet délaissé ne s'applique.",
          "Licence et prix : GPL-3.0, gratuit, dons facultatifs à MMFoundation.",
          "OCR : Apple Vision et des paquets de modèles téléchargeables en option.",
          "Maturité : le projet est jeune ; son dépôt GitHub date d’octobre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D'après le site, la notice de confidentialité, les guides, le dépôt et le flux de mise à jour. PromptQuorum n'a pas exécuté OhMyShot ni observé son trafic."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer",
        "items": [
          "**Rapports d'usage.** Activés par défaut dans les versions publiées depuis la 0.3.0. Les versions récentes transmettent des compteurs de fonctions, la puce, le nombre d'écrans, la langue et quelques réglages sous un identifiant qui change chaque jour ; selon la [notice de confidentialité](https://www.ohmyshot.org/privacy/), les captures et le texte reconnu en sont exclus.",
          "**Version de macOS.** Le site indique macOS 26 ou plus et précise que l'app n'a pas encore tourné sur la 26. Le README et le flux de mise à jour de la 0.12.1 indiquent macOS 15 ou plus. Vérifiez avant d'installer sur un système plus ancien.",
          "**Matériel.** Le téléchargement publié vise Apple silicon. Les Mac Intel n'ont qu'une compilation expérimentale à partir du code.",
          "**Autorisation.** L'accès à l'enregistrement de l'écran est requis."
        ]
      },
      "overview": {
        "id": "what-is-ohmyshot",
        "title": "Qu'est-ce que OhMyShot ?",
        "content": [
          "**OhMyShot réunit la capture de zone, de fenêtre et d'écran, la capture défilante, l'enregistrement vidéo avec un éditeur simple, les annotations, les images épinglées, une pipette, une règle en pixels et la reconnaissance de texte.** C'est un projet de MMFoundation.",
          "Le texte reconnu peut être recherché dans l'historique, traduit avec Apple Translation et exporté des tableaux en CSV ou TSV. Des paquets facultatifs améliorent le chinois et le japonais (15.8 MB), convertissent les formules en LaTeX (219 MB) et lisent tableaux et graphiques (1.12 GB)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l'outil",
        "content": [
          "**Téléchargez l'image disque et glissez l'app dans Applications.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "macOS (Apple silicon)",
            "Comment l'obtenir": ".dmg depuis [ohmyshot.org/download](https://www.ohmyshot.org/download/) ou [GitHub Releases](https://github.com/MMFoundation/OhMyShot/releases/latest) ; signé et notarié selon le projet"
          },
          {
            "Option": "Prix",
            "Comment l'obtenir": "Gratuit et open source"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[ohmyshot.org](https://www.ohmyshot.org)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[github.com/MMFoundation/OhMyShot](https://github.com/MMFoundation/OhMyShot)"
          }
        ],
        "note": "Le site existe en anglais et en chinois ; l'app annonce l'anglais, le chinois simplifié et traditionnel, le japonais, l'espagnol et le français."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Selon le projet, les captures, le texte reconnu, les noms de fichiers et le presse-papiers restent par défaut sur le Mac.** Ils en sortent si vous les partagez par e-mail ou via le menu Partager, les envoyez vers votre propre stockage compatible S3, WebDAV ou HTTP, ou activez un modèle d'OCR dans le cloud.",
          "L'app recherche aussi des mises à jour environ toutes les six heures via le site du projet, avec GitHub en secours, et n'installe rien sans confirmation. Une lecture locale du texte ne veut pas dire zéro connexion."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Utilisateurs de Mac Apple silicon** qui veulent capture et OCR dans un seul outil gratuit.",
          "**Développeurs** qui cherchent des commandes par URL, des actions Raccourcis ou une extension Raycast.",
          "**Pas pour Windows ou Linux, ni pour qui a besoin d'un outil éprouvé de longue date.**"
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
            "Différence principale": "Multiplateforme ; par défaut une ligne reconnue peut partir en ligne"
          },
          {
            "Application": "[Easydict](/fr/power-local-llm/easydict-review)",
            "Plateformes": "macOS",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "D'abord traducteur et dictionnaire, avec OCR de capture"
          },
          {
            "Application": "[Snow Shot](/fr/power-local-llm/snow-shot-review)",
            "Plateformes": "Windows, macOS",
            "Prix / licence": "Freemium / GPL-3.0-or-later",
            "Différence principale": "Capture et enregistrement ; tableaux et formules reconnus en ligne"
          }
        ],
        "note": "D'après les articles liés ; aucune de ces apps n'a été testée face à OhMyShot."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OhMyShot est-il gratuit ?",
            "a": "Oui. Selon le projet, il n’y a ni abonnement ni offre payante, et les dons ne débloquent rien."
          },
          {
            "q": "Peut-il traduire le texte d'une capture ?",
            "a": "Oui, avec la traduction d'Apple sur l'appareil, affichée sur l'original ; les paires de langues dépendent de macOS."
          },
          {
            "q": "Puis-je utiliser mon propre modèle cloud pour l'OCR ?",
            "a": "Oui, avec votre clé d'API. L'image part alors du Mac vers ce service, qui peut facturer."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OhMyShot rassemble capture, enregistrement et OCR local dans une app Mac gratuite dotée d'une notice claire. Décidez du sort des rapports d'usage dès l'installation et vérifiez la version de macOS requise si votre système est ancien. Sous Windows ou Linux, voyez plutôt eSearch."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official site](https://www.ohmyshot.org)",
          "[Privacy Notice](https://www.ohmyshot.org/privacy/)",
          "[Install guide](https://www.ohmyshot.org/guides/install/)",
          "[Text recognition guide](https://www.ohmyshot.org/guides/text-recognition/)",
          "[GitHub repository and README](https://github.com/MMFoundation/OhMyShot)",
          "[Release 0.12.1](https://github.com/MMFoundation/OhMyShot/releases/tag/v0.12.1)",
          "[Update feed (appcast.xml)](https://github.com/MMFoundation/OhMyShot/releases/download/v0.12.1/appcast.xml)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur eSearch](/fr/power-local-llm/esearch-review)",
          "[Avis sur Easydict](/fr/power-local-llm/easydict-review)",
          "[Avis sur Snow Shot](/fr/power-local-llm/snow-shot-review)",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d'IA locale."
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
    "title": "OhMyShot: os relatórios de uso vêm ligados por padrão",
    "seoTitle": "OhMyShot: os relatórios de uso vêm ligados por padrão",
    "intro": "O OhMyShot é um app grátis de barra de menus, sob GPL-3.0, para Macs com Apple silicon: faz capturas e gravações de tela e lê o texto delas com OCR no próprio aparelho. Esta análise se baseia no site oficial, no aviso de privacidade, nos guias, no repositório do GitHub e no feed de atualização, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.",
    "metaDescription": "O OhMyShot é um app grátis de captura e OCR para Mac. As versões publicadas enviam contagens diárias de uso até que você desative essa opção.",
    "twitterDescription": "O OhMyShot é um app grátis de captura e OCR para Mac. As versões publicadas enviam contagens diárias de uso até que você desative essa opção.",
    "audience": "Usuários de Mac que procuram uma ferramenta grátis de captura, gravação e OCR e querem saber o que ela envia.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ohmyshot análise",
    "targetKeywords": [
      "ohmyshot análise",
      "ohmyshot mac",
      "ohmyshot ocr",
      "ohmyshot privacidade",
      "baixar ohmyshot"
    ],
    "current_models_mentioned": [
      "PP-OCRv6",
      "PaddleOCR-VL-1.6"
    ],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**O OhMyShot captura a tela do Mac e lê o texto no próprio aparelho.** **As versões publicadas também enviam contagens diárias de recursos ao site do projeto até você desativar.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O OhMyShot envia dados para fora do meu Mac?",
        "answer": "Por padrão, segundo o projeto, apenas contagens de uso e verificação de atualizações. Capturas e texto reconhecido ficam no Mac, a menos que você compartilhe ou configure um modelo na nuvem.",
        "bullets": [
          "Desative em Settings, General, Usage Data.",
          "O OCR na nuvem exige sua própria chave de API.",
          "Uploads vão para o armazenamento que você configurar."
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
        "label": "O que é o OhMyShot?",
        "anchor": "what-is-ohmyshot"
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
            "text": "O OhMyShot é um app de barra de menus para capturas, gravações, anotações, imagens fixadas e reconhecimento de texto no Mac."
          },
          {
            "type": "plain-terms",
            "text": "Você arrasta sobre parte da tela e recebe uma imagem, ou o texto dela, sem assinatura."
          }
        ],
        "items": [
          "Manutenção: a versão 0.12.1 saiu em 23 de dezembro de 2026 e o código mudou em 25 de dezembro de 2026, então não há aviso de projeto parado.",
          "Licença e preço: GPL-3.0, grátis, com doações opcionais à MMFoundation.",
          "OCR: Apple Vision e pacotes de modelos opcionais para baixar.",
          "Maturidade: o projeto é novo; o repositório no GitHub foi criado em outubro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, aviso de privacidade, guias, repositório e feed de atualização. A PromptQuorum não executou o OhMyShot nem observou seu tráfego."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Relatórios de uso.** Ligados por padrão nas versões publicadas desde a 0.3.0. As recentes informam contagens de recursos, chip, número de telas, idioma e alguns ajustes com um identificador que muda a cada dia; segundo o [aviso de privacidade](https://www.ohmyshot.org/privacy/), capturas e texto reconhecido ficam de fora.",
          "**Versão do macOS.** O site fala em macOS 26 ou superior e diz que o app ainda não rodou no 26. O README e o feed de atualização da 0.12.1 dizem macOS 15 ou superior. Confira antes de instalar em um sistema antigo.",
          "**Hardware.** O download publicado é para Apple silicon. Macs com Intel têm só uma compilação experimental a partir do código.",
          "**Permissão.** É preciso liberar a gravação de tela."
        ]
      },
      "overview": {
        "id": "what-is-ohmyshot",
        "title": "O que é o OhMyShot?",
        "content": [
          "**O OhMyShot reúne captura de área, janela e tela, captura com rolagem, gravação com um editor simples, anotações, imagens fixadas, conta-gotas, régua de pixels e reconhecimento de texto.** É um projeto da MMFoundation.",
          "O texto reconhecido pode ser buscado no histórico, traduzido com o Apple Translation e exportado de tabelas como CSV ou TSV. Pacotes opcionais melhoram chinês e japonês (15.8 MB), convertem fórmulas em LaTeX (219 MB) e leem tabelas e gráficos (1.12 GB)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe a imagem de disco e arraste o app para Aplicativos.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "macOS (Apple silicon)",
            "Como obter": ".dmg em [ohmyshot.org/download](https://www.ohmyshot.org/download/) ou [GitHub Releases](https://github.com/MMFoundation/OhMyShot/releases/latest); assinado e notarizado segundo o projeto"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis e de código aberto"
          },
          {
            "Opção": "Site",
            "Como obter": "[ohmyshot.org](https://www.ohmyshot.org)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/MMFoundation/OhMyShot](https://github.com/MMFoundation/OhMyShot)"
          }
        ],
        "note": "O site está em inglês e chinês; o app lista inglês, chinês simplificado e tradicional, japonês, espanhol e francês, sem português."
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o projeto, capturas, texto reconhecido, nomes de arquivo e área de transferência ficam no Mac por padrão.** Eles saem quando você compartilha por e-mail ou pelo menu Compartilhar, envia ao seu armazenamento compatível com S3, WebDAV ou HTTP, ou ativa um modelo de OCR na nuvem.",
          "O app também verifica atualizações cerca de a cada seis horas pelo site do projeto, com o GitHub como reserva, e não instala nada sem confirmação. Ler texto localmente não significa não ter conexões."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Usuários de Mac com Apple silicon** que querem captura e OCR em uma ferramenta grátis.",
          "**Desenvolvedores** que querem comandos por URL, ações dos Atalhos ou uma extensão do Raycast.",
          "**Não serve para Windows ou Linux, nem para quem precisa de algo muito testado pelo tempo.**"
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
            "Principal diferença": "Multiplataforma; por padrão uma linha reconhecida pode ir para a internet"
          },
          {
            "App": "[Easydict](/pt/power-local-llm/easydict-review)",
            "Plataformas": "macOS",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Antes de tudo tradutor e dicionário, com OCR de capturas"
          },
          {
            "App": "[Snow Shot](/pt/power-local-llm/snow-shot-review)",
            "Plataformas": "Windows, macOS",
            "Preço / licença": "Freemium / GPL-3.0-or-later",
            "Principal diferença": "Captura e gravação; tabelas e fórmulas são reconhecidas online"
          }
        ],
        "note": "Com base nas análises ligadas; nenhuma foi testada contra o OhMyShot."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OhMyShot é grátis?",
            "a": "Sim. Segundo o projeto, não há assinatura nem plano pago, e doações não liberam nada."
          },
          {
            "q": "Ele traduz o texto de uma captura?",
            "a": "Sim, com a tradução da Apple no aparelho, sobreposta ao original; os pares de idiomas dependem do macOS."
          },
          {
            "q": "Posso usar meu modelo na nuvem para OCR?",
            "a": "Sim, com sua chave de API. A imagem vai do Mac para esse serviço, que pode cobrar."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OhMyShot junta captura, gravação e OCR local em um app grátis para Mac com um aviso de privacidade claro. Decida sobre os relatórios de uso logo na instalação e confira a versão de macOS exigida se o seu sistema for antigo. No Windows ou Linux, veja o eSearch."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Official site](https://www.ohmyshot.org)",
          "[Privacy Notice](https://www.ohmyshot.org/privacy/)",
          "[Install guide](https://www.ohmyshot.org/guides/install/)",
          "[Text recognition guide](https://www.ohmyshot.org/guides/text-recognition/)",
          "[GitHub repository and README](https://github.com/MMFoundation/OhMyShot)",
          "[Release 0.12.1](https://github.com/MMFoundation/OhMyShot/releases/tag/v0.12.1)",
          "[Update feed (appcast.xml)](https://github.com/MMFoundation/OhMyShot/releases/download/v0.12.1/appcast.xml)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do eSearch](/pt/power-local-llm/esearch-review)",
          "[Análise do Easydict](/pt/power-local-llm/easydict-review)",
          "[Análise do Snow Shot](/pt/power-local-llm/snow-shot-review)",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "OhMyShotは利用状況の送信が初期状態でオン",
    "seoTitle": "OhMyShotは利用状況の送信が初期状態でオン",
    "intro": "OhMyShotはApple silicon搭載Mac向けの無料メニューバーアプリです（GPL-3.0）。画面の撮影と録画を行い、写った文字を端末内のOCRで読み取ります。本記事は公式サイト、プライバシー告知、ガイド、GitHubリポジトリ、更新フィードを2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Mac向けの無料スクリーンショット兼OCRアプリOhMyShot。配布版は日ごとの利用回数を送信します。設定でオフにでき、対応macOSの表記にも違いがあります。",
    "twitterDescription": "Mac向けの無料スクリーンショット兼OCRアプリOhMyShot。配布版は日ごとの利用回数を送信します。設定でオフにでき、対応macOSの表記にも違いがあります。",
    "audience": "無料の撮影・録画・OCRツールを探し、外部への送信内容を知りたいMacユーザー向けです。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ohmyshot レビュー",
    "targetKeywords": [
      "ohmyshot レビュー",
      "ohmyshot mac",
      "ohmyshot ocr",
      "ohmyshot プライバシー",
      "ohmyshot ダウンロード"
    ],
    "current_models_mentioned": [
      "PP-OCRv6",
      "PaddleOCR-VL-1.6"
    ],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**OhMyShotはMacの画面を撮影し、文字を端末内で読み取ります。** **配布版は、オフにしない限り日ごとの機能利用回数をプロジェクトのサイトへ送ります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "OhMyShotはMacの外にデータを送りますか？",
        "answer": "プロジェクトによれば、初期状態で送るのは利用回数と更新確認だけです。共有やクラウドモデルの設定をしない限り、画像と認識した文字はMacに残ります。",
        "bullets": [
          "Settings、General、Usage Dataでオフにできます。",
          "クラウドOCRには自分のAPIキーが必要です。",
          "アップロード先は自分で設定します。"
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
        "label": "OhMyShotとは",
        "anchor": "what-is-ohmyshot"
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
            "text": "OhMyShotは、撮影、録画、注釈、画像の固定表示、文字認識をまとめたMac用メニューバーアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "画面の一部をドラッグすると、画像かその中の文字が得られます。定期課金はありません。"
          }
        ],
        "items": [
          "保守状況：バージョン0.12.1は2026年12月23日公開、コードの更新は12月25日で、放置の警告は該当しません。",
          "ライセンスと価格：GPL-3.0、無料。MMFoundationへの寄付は任意です。",
          "OCR：Apple Visionと、任意で追加できるモデルパック。",
          "成熟度：新しいプロジェクトで、GitHubリポジトリの作成は2026年10月です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、プライバシー告知、ガイド、リポジトリ、更新フィードに基づきます。PromptQuorumは実行も通信の観察もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "items": [
          "**利用状況の送信。** 0.3.0以降の配布版は初期状態でオンです。[プライバシー告知](https://www.ohmyshot.org/privacy/)によれば、新しい版は機能の利用回数、チップ、画面数、言語、一部の設定を日替わりの識別子で送ります。画像と認識文字は含まれません。",
          "**macOSのバージョン。** 公式サイトはmacOS 26以降とし、26ではまだ実行していないと記しています。READMEと0.12.1の更新フィードはmacOS 15以降です。古い環境では事前に確認してください。",
          "**ハードウェア。** 配布版はApple silicon向けです。Intel Macはソースからの実験的ビルドのみです。",
          "**権限。** 画面収録の許可が必要です。"
        ]
      },
      "overview": {
        "id": "what-is-ohmyshot",
        "title": "OhMyShotとは",
        "content": [
          "**OhMyShotは範囲・ウインドウ・画面の撮影、スクロール撮影、簡易編集つき録画、注釈、画像の固定表示、カラーピッカー、ピクセル定規、文字認識を備えます。** MMFoundationのプロジェクトです。",
          "認識した文字は履歴で検索でき、Apple Translationで翻訳し、表はCSVやTSVで書き出せます。追加パックで中国語と日本語の精度向上（15.8 MB）、数式のLaTeX化（219 MB）、表とグラフの読み取り（1.12 GB）ができます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**ディスクイメージを入手し、アプリをApplicationsへドラッグします。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "macOS（Apple silicon）",
            "入手方法": "[ohmyshot.org/download](https://www.ohmyshot.org/download/)または[GitHub Releases](https://github.com/MMFoundation/OhMyShot/releases/latest)の.dmg。プロジェクトによれば署名・公証済み"
          },
          {
            "項目": "価格",
            "入手方法": "無料・オープンソース"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[ohmyshot.org](https://www.ohmyshot.org)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/MMFoundation/OhMyShot](https://github.com/MMFoundation/OhMyShot)"
          }
        ],
        "note": "公式サイトは英語と中国語です。アプリは英語、簡体字・繁体字中国語、日本語、スペイン語、フランス語に対応するとしています。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プロジェクトによれば、画像、認識文字、ファイル名、クリップボードは初期状態でMacに残ります。** メールや共有メニューでの送信、自分のS3互換・WebDAV・HTTPストレージへのアップロード、クラウドOCRの有効化をすると外に出ます。",
          "更新確認も約6時間ごとにプロジェクトのサイト経由（予備はGitHub）で行い、確認なしには導入しません。文字認識がローカルでも、通信がまったくないわけではありません。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "撮影とOCRを無料の1本にまとめたい**Apple silicon Macの利用者**。",
          "URLコマンド、ショートカット、Raycast拡張を使いたい**開発者**。",
          "**WindowsやLinuxの利用者、長い実績を重視する人には向きません。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[eSearch](/ja/power-local-llm/esearch-review)",
            "対応環境": "Windows、macOS、Linux",
            "価格 / ライセンス": "無料 / GPL-3.0",
            "主な違い": "クロスプラットフォーム。初期設定では認識した1行がオンラインに送られる場合あり"
          },
          {
            "アプリ": "[Easydict](/ja/power-local-llm/easydict-review)",
            "対応環境": "macOS",
            "価格 / ライセンス": "無料 / GPL-3.0",
            "主な違い": "翻訳と辞書が中心で、画面OCRも搭載"
          },
          {
            "アプリ": "[Snow Shot](/ja/power-local-llm/snow-shot-review)",
            "対応環境": "Windows、macOS",
            "価格 / ライセンス": "フリーミアム / GPL-3.0-or-later",
            "主な違い": "撮影と録画のツール。表と数式の認識はオンライン"
          }
        ],
        "note": "リンク先の記事に基づきます。OhMyShotとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OhMyShotは無料ですか？",
            "a": "はい。プロジェクトによれば定期課金も有料プランもなく、寄付で機能は増えません。"
          },
          {
            "q": "画面内の文字を翻訳できますか？",
            "a": "はい。Appleの端末内翻訳を使い、原文の上に表示します。対応言語の組はmacOSによります。"
          },
          {
            "q": "OCRに自分のクラウドモデルを使えますか？",
            "a": "はい、自分のAPIキーで使えます。画像はMacからそのサービスへ送られ、料金がかかる場合があります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "OhMyShotは撮影、録画、端末内OCRを1本にまとめた無料のMacアプリで、プライバシー告知も明快です。導入時に利用状況の送信をどうするか決め、古い環境なら対応macOSを確認してください。WindowsやLinuxならeSearchが候補です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Official site](https://www.ohmyshot.org)",
          "[Privacy Notice](https://www.ohmyshot.org/privacy/)",
          "[Install guide](https://www.ohmyshot.org/guides/install/)",
          "[Text recognition guide](https://www.ohmyshot.org/guides/text-recognition/)",
          "[GitHub repository and README](https://github.com/MMFoundation/OhMyShot)",
          "[Release 0.12.1](https://github.com/MMFoundation/OhMyShot/releases/tag/v0.12.1)",
          "[Update feed (appcast.xml)](https://github.com/MMFoundation/OhMyShot/releases/download/v0.12.1/appcast.xml)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[eSearchレビュー](/ja/power-local-llm/esearch-review)",
          "[Easydictレビュー](/ja/power-local-llm/easydict-review)",
          "[Snow Shotレビュー](/ja/power-local-llm/snow-shot-review)",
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
    "title": "OhMyShot 发布版默认开启每日使用情况上报",
    "seoTitle": "OhMyShot 发布版默认开启每日使用情况上报",
    "intro": "OhMyShot 是面向 Apple 芯片 Mac 的免费菜单栏应用（GPL-3.0），可截图、录屏，并用本机 OCR 读取画面中的文字。本文依据 2026年12月25日查阅的官网、隐私声明、使用指南、GitHub 仓库和更新源；PromptQuorum 未安装也未测试。",
    "metaDescription": "OhMyShot 是 Mac 上免费的截图与 OCR 工具。发布版默认每天向项目网站发送功能使用次数，可在设置中关闭。官网与 README 标注的系统要求也不一致。",
    "twitterDescription": "OhMyShot 是 Mac 上免费的截图与 OCR 工具。发布版默认每天向项目网站发送功能使用次数，可在设置中关闭。官网与 README 标注的系统要求也不一致。",
    "audience": "想找免费截图、录屏和 OCR 工具，并希望了解其对外发送内容的 Mac 用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ohmyshot 评测",
    "targetKeywords": [
      "ohmyshot 评测",
      "ohmyshot mac",
      "ohmyshot ocr",
      "ohmyshot 隐私",
      "ohmyshot 下载"
    ],
    "current_models_mentioned": [
      "PP-OCRv6",
      "PaddleOCR-VL-1.6"
    ],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**OhMyShot 截取 Mac 屏幕，并在本机识别其中的文字。** **发布版还会每天向项目网站发送功能使用次数，除非你手动关闭。**",
    "quickAnswerTop": {
      "zh": {
        "question": "OhMyShot 会把数据发出 Mac 吗？",
        "answer": "据项目说明，默认只发送使用次数和检查更新。截图与识别出的文字保留在 Mac 上，除非你主动分享或配置云端模型。",
        "bullets": [
          "在 Settings、General、Usage Data 中关闭。",
          "云端 OCR 需要你自己的 API 密钥。",
          "上传目标由你自行配置。"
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
        "label": "OhMyShot 是什么？",
        "anchor": "what-is-ohmyshot"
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
        "label": "适合谁",
        "anchor": "who-should-use"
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
            "text": "OhMyShot 是集截图、录屏、标注、贴图和文字识别于一体的 Mac 菜单栏应用。"
          },
          {
            "type": "plain-terms",
            "text": "框选屏幕的一部分，就能得到图片或其中的文字，无需订阅。"
          }
        ],
        "items": [
          "维护情况：0.12.1 版发布于 2026年12月23日，代码最近更新于 12月25日，不适用停更警告。",
          "许可与价格：GPL-3.0，免费；向 MMFoundation 捐赠纯属自愿。",
          "OCR：Apple Vision，另有可选下载的模型包。",
          "成熟度：项目很新，GitHub 仓库创建于 2026年10月。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官网、隐私声明、指南、仓库和更新源。PromptQuorum 未运行 OhMyShot，也未观察其网络流量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**使用情况上报。** 0.3.0 起的发布版默认开启。据[隐私声明](https://www.ohmyshot.org/privacy/)，新版本以每日更换的标识发送功能次数、芯片型号、显示器数量、应用语言和部分设置；不含截图和识别文字。",
          "**macOS 版本。** 官网写需要 macOS 26 或更高，并称尚未在 26 上运行过；README 和 0.12.1 的更新源写 macOS 15 或更高。旧系统请先确认。",
          "**硬件。** 发布的安装包仅支持 Apple 芯片；Intel Mac 只有从源码构建的实验版本。",
          "**权限。** 需要授予屏幕录制权限。"
        ]
      },
      "overview": {
        "id": "what-is-ohmyshot",
        "title": "OhMyShot 是什么？",
        "content": [
          "**OhMyShot 提供区域、窗口和全屏截图、滚动截图、带简易剪辑的录屏、标注、贴图、取色器、像素标尺和文字识别。** 它是 MMFoundation 的项目。",
          "识别出的文字可在历史记录中搜索、用 Apple 翻译转换，表格可导出为 CSV 或 TSV。可选模型包用于提升中日文识别（15.8 MB）、把公式转为 LaTeX（219 MB）、读取表格和图表（1.12 GB）。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**下载磁盘映像，把应用拖入“应用程序”文件夹。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "macOS（Apple 芯片）",
            "获取方式": "从 [ohmyshot.org/download](https://www.ohmyshot.org/download/) 或 [GitHub Releases](https://github.com/MMFoundation/OhMyShot/releases/latest) 获取 .dmg；项目称已签名并公证"
          },
          {
            "项目": "价格",
            "获取方式": "免费开源"
          },
          {
            "项目": "官方网站",
            "获取方式": "[ohmyshot.org](https://www.ohmyshot.org)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/MMFoundation/OhMyShot](https://github.com/MMFoundation/OhMyShot)"
          }
        ],
        "note": "官网提供英文和中文；应用标注支持英语、简体与繁体中文、日语、西班牙语和法语。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目称，截图、识别文字、文件名和剪贴板内容默认保留在 Mac 上。** 通过邮件或分享菜单发送、上传到自己的 S3 兼容、WebDAV 或 HTTP 存储、或启用云端 OCR 模型时才会离开本机。",
          "应用还会大约每六小时经项目网站检查一次更新（备用为 GitHub），未经确认不会安装。本地识别文字并不等于完全没有网络连接。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "想用一款免费工具完成截图和 OCR 的 **Apple 芯片 Mac 用户**。",
          "需要 URL 命令、快捷指令动作或 Raycast 扩展的**开发者**。",
          "**不适合 Windows、Linux 用户，也不适合看重长期口碑的人。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[eSearch](/zh/power-local-llm/esearch-review)",
            "平台": "Windows、macOS、Linux",
            "价格 / 许可证": "免费 / GPL-3.0",
            "主要区别": "跨平台；默认设置下识别出的单行文字可能被发到网上"
          },
          {
            "应用": "[Easydict](/zh/power-local-llm/easydict-review)",
            "平台": "macOS",
            "价格 / 许可证": "免费 / GPL-3.0",
            "主要区别": "以翻译和词典为主，带截图 OCR"
          },
          {
            "应用": "[Snow Shot](/zh/power-local-llm/snow-shot-review)",
            "平台": "Windows、macOS",
            "价格 / 许可证": "免费增值 / GPL-3.0-or-later",
            "主要区别": "截图录屏工具；表格和公式识别在线完成"
          }
        ],
        "note": "依据链接中的文章；未与 OhMyShot 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OhMyShot 免费吗？",
            "a": "是。项目称没有订阅或付费档位，捐赠不解锁任何功能。"
          },
          {
            "q": "能翻译截图里的文字吗？",
            "a": "能，使用 Apple 本机翻译并覆盖在原文上；可用语言组合取决于 macOS。"
          },
          {
            "q": "能用自己的云端模型做 OCR 吗？",
            "a": "能，需自备 API 密钥。图片会从 Mac 发送到该服务，可能产生费用。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "OhMyShot 把截图、录屏和本机 OCR 集中在一款免费 Mac 应用里，隐私说明也清楚。安装时先决定是否保留使用情况上报；系统较旧时请确认版本要求。Windows 或 Linux 用户可看 eSearch。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Official site](https://www.ohmyshot.org)",
          "[Privacy Notice](https://www.ohmyshot.org/privacy/)",
          "[Install guide](https://www.ohmyshot.org/guides/install/)",
          "[Text recognition guide](https://www.ohmyshot.org/guides/text-recognition/)",
          "[GitHub repository and README](https://github.com/MMFoundation/OhMyShot)",
          "[Release 0.12.1](https://github.com/MMFoundation/OhMyShot/releases/tag/v0.12.1)",
          "[Update feed (appcast.xml)](https://github.com/MMFoundation/OhMyShot/releases/download/v0.12.1/appcast.xml)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[eSearch 评测解读](/zh/power-local-llm/esearch-review)",
          "[Easydict 评测解读](/zh/power-local-llm/easydict-review)",
          "[Snow Shot 评测解读](/zh/power-local-llm/snow-shot-review)",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "title": "OhMyShot: تقارير الاستخدام مفعّلة افتراضياً في الإصدارات",
    "seoTitle": "OhMyShot: تقارير الاستخدام مفعّلة افتراضياً في الإصدارات",
    "intro": "OhMyShot تطبيق مجاني في شريط القوائم برخصة GPL-3.0 لأجهزة Mac بمعالجات Apple silicon، يلتقط الشاشة ويسجلها ويقرأ النص فيها بتقنية OCR على الجهاز. تستند هذه المراجعة إلى الموقع الرسمي وإشعار الخصوصية والأدلة ومستودع GitHub وموجز التحديثات، وقُرئت في 25 ديسمبر 2026؛ لم تثبّته PromptQuorum ولم تختبره.",
    "metaDescription": "OhMyShot تطبيق مجاني للقطات الشاشة وقراءة النص على Mac. ترسل إصداراته المنشورة أعداد الاستخدام يومياً ما لم توقف هذا الخيار بنفسك من الإعدادات.",
    "twitterDescription": "OhMyShot تطبيق مجاني للقطات الشاشة وقراءة النص على Mac. ترسل إصداراته المنشورة أعداد الاستخدام يومياً ما لم توقف هذا الخيار بنفسك من الإعدادات.",
    "audience": "مستخدمو Mac الذين يبحثون عن أداة مجانية للالتقاط والتسجيل وقراءة النص ويريدون معرفة ما ترسله.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة ohmyshot",
    "targetKeywords": [
      "مراجعة ohmyshot",
      "ohmyshot mac",
      "ohmyshot ocr",
      "خصوصية ohmyshot",
      "تحميل ohmyshot"
    ],
    "current_models_mentioned": [
      "PP-OCRv6",
      "PaddleOCR-VL-1.6"
    ],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**يلتقط OhMyShot شاشة Mac ويقرأ النص فيها على الجهاز نفسه.** **وترسل الإصدارات المنشورة أيضاً أعداد استخدام الميزات يومياً إلى موقع المشروع ما لم توقفها.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل OhMyShot بيانات خارج جهازي؟",
        "answer": "بحسب المشروع، لا يرسل افتراضياً سوى أعداد الاستخدام وفحص التحديثات. تبقى اللقطات والنص المتعرَّف عليه على الجهاز ما لم تشاركها أو تضبط نموذجاً سحابياً.",
        "bullets": [
          "أوقف التقارير من Settings ثم General ثم Usage Data.",
          "القراءة السحابية تحتاج مفتاح API خاصاً بك.",
          "يذهب الرفع إلى التخزين الذي تضبطه أنت."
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
        "label": "ما هو OhMyShot؟",
        "anchor": "what-is-ohmyshot"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "مسار البيانات والخصوصية",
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
            "text": "OhMyShot تطبيق في شريط القوائم للقطات والتسجيل والتعليق وتثبيت الصور والتعرف على النص على Mac."
          },
          {
            "type": "plain-terms",
            "text": "تسحب فوق جزء من الشاشة فتحصل على صورة أو على النص الذي فيها، دون اشتراك."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.12.1 في 23 ديسمبر 2026 وتغيّرت الشيفرة في 25 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "الترخيص والسعر: GPL-3.0، مجاني، والتبرع لمؤسسة MMFoundation اختياري.",
          "قراءة النص: Apple Vision مع حزم نماذج اختيارية للتنزيل.",
          "النضج: المشروع حديث؛ أُنشئ مستودعه على GitHub في أكتوبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى الموقع وإشعار الخصوصية والأدلة والمستودع وموجز التحديثات. لم تشغّل PromptQuorum التطبيق ولم ترصد اتصالاته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**تقارير الاستخدام.** مفعّلة افتراضياً في الإصدارات المنشورة منذ 0.3.0. ووفق [إشعار الخصوصية](https://www.ohmyshot.org/privacy/) ترسل الإصدارات الأحدث أعداد الميزات ونوع الشريحة وعدد الشاشات واللغة وبعض الإعدادات بمعرّف يتغير يومياً، دون اللقطات أو النص.",
          "**إصدار macOS.** يذكر الموقع macOS 26 أو أحدث ويقول إنه لم يُشغَّل عليه بعد، بينما يذكر ملف README وموجز تحديث 0.12.1 إصدار macOS 15 أو أحدث. تحقق قبل التثبيت على نظام أقدم.",
          "**العتاد.** ملف التنزيل المنشور لمعالجات Apple silicon. ولأجهزة Intel بناء تجريبي من الشيفرة فقط.",
          "**الصلاحية.** يلزم السماح بتسجيل الشاشة."
        ]
      },
      "overview": {
        "id": "what-is-ohmyshot",
        "title": "ما هو OhMyShot؟",
        "content": [
          "**يجمع OhMyShot لقطات المنطقة والنافذة والشاشة، والالتقاط مع التمرير، وتسجيل الفيديو بمحرر بسيط، والتعليقات، والصور المثبتة، وملتقط الألوان، ومسطرة البكسل، والتعرف على النص.** وهو مشروع لمؤسسة MMFoundation.",
          "يمكن البحث في النص المتعرَّف عليه ضمن السجل وترجمته بترجمة Apple وتصدير الجداول بصيغة CSV أو TSV. وتضيف حزم اختيارية تحسيناً للصينية واليابانية (15.8 MB)، وتحويل المعادلات إلى LaTeX (219 MB)، وقراءة الجداول والمخططات (1.12 GB)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل صورة القرص واسحب التطبيق إلى مجلد التطبيقات.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "macOS (Apple silicon)",
            "طريقة الحصول": "ملف .dmg من [ohmyshot.org/download](https://www.ohmyshot.org/download/) أو [GitHub Releases](https://github.com/MMFoundation/OhMyShot/releases/latest)؛ موقّع وموثّق من Apple بحسب المشروع"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني ومفتوح المصدر"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[ohmyshot.org](https://www.ohmyshot.org)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/MMFoundation/OhMyShot](https://github.com/MMFoundation/OhMyShot)"
          }
        ],
        "note": "الموقع بالإنجليزية والصينية؛ ويذكر التطبيق الإنجليزية والصينية المبسطة والتقليدية واليابانية والإسبانية والفرنسية، دون العربية."
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**بحسب المشروع، تبقى اللقطات والنص وأسماء الملفات والحافظة على الجهاز افتراضياً.** وتغادره عند المشاركة بالبريد أو قائمة المشاركة، أو الرفع إلى تخزينك المتوافق مع S3 أو WebDAV أو HTTP، أو تفعيل نموذج قراءة سحابي.",
          "ويفحص التطبيق التحديثات كل ست ساعات تقريباً عبر موقع المشروع مع GitHub بديلاً، ولا يثبّت شيئاً دون تأكيد. القراءة المحلية للنص لا تعني انعدام الاتصالات."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو Mac بمعالجات Apple silicon** الذين يريدون الالتقاط وقراءة النص في أداة مجانية.",
          "**المطورون** الراغبون في أوامر URL أو إجراءات الاختصارات أو إضافة Raycast.",
          "**لا يناسب مستخدمي Windows أو Linux ولا من يحتاج أداة مجرَّبة منذ زمن طويل.**"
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
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[eSearch](/ar/power-local-llm/esearch-review)",
            "المنصات": "Windows وmacOS وLinux",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الرئيسي": "متعدد المنصات؛ قد يرسل سطراً متعرَّفاً عليه إلى الإنترنت بالإعدادات الافتراضية"
          },
          {
            "التطبيق": "[Easydict](/ar/power-local-llm/easydict-review)",
            "المنصات": "macOS",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الرئيسي": "مترجم وقاموس أساساً مع قراءة نص اللقطات"
          },
          {
            "التطبيق": "[Snow Shot](/ar/power-local-llm/snow-shot-review)",
            "المنصات": "Windows وmacOS",
            "السعر / الترخيص": "مجاني جزئياً / GPL-3.0-or-later",
            "الفرق الرئيسي": "التقاط وتسجيل؛ قراءة الجداول والمعادلات تتم عبر الإنترنت"
          }
        ],
        "note": "استناداً إلى المقالات المرتبطة؛ لم يُختبر أي منها مقابل OhMyShot."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OhMyShot مجاني؟",
            "a": "نعم. يقول المشروع إنه لا اشتراك ولا خطة مدفوعة، ولا يفتح التبرع أي ميزة."
          },
          {
            "q": "هل يترجم النص داخل اللقطة؟",
            "a": "نعم، بترجمة Apple على الجهاز فوق النص الأصلي؛ وأزواج اللغات تعتمد على macOS."
          },
          {
            "q": "هل يمكنني استخدام نموذجي السحابي للقراءة؟",
            "a": "نعم بمفتاح API خاص بك. تنتقل الصورة عندئذ من جهازك إلى تلك الخدمة وقد تترتب رسوم."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يجمع OhMyShot الالتقاط والتسجيل وقراءة النص على الجهاز في تطبيق Mac مجاني بإشعار خصوصية واضح. قرّر مصير تقارير الاستخدام عند التثبيت وتحقق من متطلب macOS إن كان نظامك أقدم. وعلى Windows أو Linux انظر eSearch."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Official site](https://www.ohmyshot.org)",
          "[Privacy Notice](https://www.ohmyshot.org/privacy/)",
          "[Install guide](https://www.ohmyshot.org/guides/install/)",
          "[Text recognition guide](https://www.ohmyshot.org/guides/text-recognition/)",
          "[GitHub repository and README](https://github.com/MMFoundation/OhMyShot)",
          "[Release 0.12.1](https://github.com/MMFoundation/OhMyShot/releases/tag/v0.12.1)",
          "[Update feed (appcast.xml)](https://github.com/MMFoundation/OhMyShot/releases/download/v0.12.1/appcast.xml)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة eSearch](/ar/power-local-llm/esearch-review)",
          "[مراجعة Easydict](/ar/power-local-llm/easydict-review)",
          "[مراجعة Snow Shot](/ar/power-local-llm/snow-shot-review)",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "OhMyShot은 사용 통계 전송이 기본으로 켜져 있습니다",
    "seoTitle": "OhMyShot은 사용 통계 전송이 기본으로 켜져 있습니다",
    "intro": "OhMyShot은 Apple silicon Mac용 무료 메뉴 막대 앱(GPL-3.0)으로, 화면을 캡처하고 녹화하며 그 안의 글자를 기기 안의 OCR로 읽습니다. 이 글은 2026년 12월 25일에 확인한 공식 사이트, 개인정보 고지, 안내서, GitHub 저장소, 업데이트 피드를 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Mac용 무료 스크린샷·OCR 앱 OhMyShot을 정리했습니다. 배포판은 끄지 않으면 매일 기능 사용 횟수를 보내며, 공식 자료의 macOS 요구 사항도 서로 다릅니다.",
    "twitterDescription": "Mac용 무료 스크린샷·OCR 앱 OhMyShot을 정리했습니다. 배포판은 끄지 않으면 매일 기능 사용 횟수를 보내며, 공식 자료의 macOS 요구 사항도 서로 다릅니다.",
    "audience": "무료 캡처·녹화·OCR 도구를 찾고 외부로 무엇이 전송되는지 알고 싶은 Mac 사용자에게 맞습니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "ohmyshot 리뷰",
    "targetKeywords": [
      "ohmyshot 리뷰",
      "ohmyshot mac",
      "ohmyshot ocr",
      "ohmyshot 개인정보",
      "ohmyshot 다운로드"
    ],
    "current_models_mentioned": [
      "PP-OCRv6",
      "PaddleOCR-VL-1.6"
    ],
    "current_hardware_mentioned": [
      "Apple silicon"
    ],
    "leadAnswerBlock": "**OhMyShot은 Mac 화면을 캡처하고 글자를 기기에서 바로 읽습니다.** **배포판은 끄지 않는 한 매일 기능 사용 횟수를 프로젝트 사이트로 보냅니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "OhMyShot은 Mac 밖으로 데이터를 보냅니까?",
        "answer": "프로젝트에 따르면 기본으로는 사용 횟수와 업데이트 확인만 전송합니다. 공유하거나 클라우드 모델을 설정하지 않으면 캡처와 인식한 글자는 Mac에 남습니다.",
        "bullets": [
          "Settings, General, Usage Data에서 끕니다.",
          "클라우드 OCR에는 본인의 API 키가 필요합니다.",
          "업로드 대상은 직접 설정합니다."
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
        "label": "OhMyShot란 무엇입니까?",
        "anchor": "what-is-ohmyshot"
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
        "label": "적합한 사용자",
        "anchor": "who-should-use"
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
            "text": "OhMyShot은 캡처, 녹화, 주석, 이미지 고정, 문자 인식을 모은 Mac 메뉴 막대 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "화면 일부를 드래그하면 이미지나 그 안의 글자를 얻으며 구독은 없습니다."
          }
        ],
        "items": [
          "유지 관리: 0.12.1 버전은 2026년 12월 23일에 나왔고 코드는 12월 25일에 바뀌어 방치 경고 대상이 아닙니다.",
          "라이선스와 가격: GPL-3.0, 무료이며 MMFoundation 기부는 선택입니다.",
          "OCR: Apple Vision과 선택해서 받는 모델 팩을 씁니다.",
          "성숙도: 신생 프로젝트로 GitHub 저장소는 2026년 10월에 만들어졌습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "사이트, 개인정보 고지, 안내서, 저장소, 업데이트 피드를 바탕으로 합니다. PromptQuorum은 앱을 실행하거나 통신을 관찰하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**사용 통계.** 0.3.0 이후 배포판은 기본으로 켜져 있습니다. [개인정보 고지](https://www.ohmyshot.org/privacy/)에 따르면 최신 버전은 기능 횟수, 칩, 화면 수, 앱 언어, 일부 설정을 매일 바뀌는 식별자로 보내며 캡처와 인식 글자는 제외합니다.",
          "**macOS 버전.** 웹사이트는 macOS 26 이상이며 26에서는 아직 실행해 보지 않았다고 적습니다. README와 0.12.1 업데이트 피드는 macOS 15 이상입니다. 구형 시스템이라면 먼저 확인하십시오.",
          "**하드웨어.** 배포 파일은 Apple silicon용이며 Intel Mac은 소스에서 만드는 실험 빌드만 있습니다.",
          "**권한.** 화면 녹화 권한이 필요합니다."
        ]
      },
      "overview": {
        "id": "what-is-ohmyshot",
        "title": "OhMyShot란 무엇입니까?",
        "content": [
          "**OhMyShot은 영역·창·화면 캡처, 스크롤 캡처, 간단한 편집기가 있는 녹화, 주석, 이미지 고정, 색상 추출, 픽셀 자, 문자 인식을 제공합니다.** MMFoundation의 프로젝트입니다.",
          "인식한 글자는 기록에서 검색하고 Apple 번역으로 옮기며 표는 CSV나 TSV로 내보낼 수 있습니다. 선택 팩은 중국어·일본어 인식(15.8 MB), 수식의 LaTeX 변환(219 MB), 표와 차트 읽기(1.12 GB)를 더합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**디스크 이미지를 받아 앱을 응용 프로그램 폴더로 드래그합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "macOS (Apple silicon)",
            "받는 방법": "[ohmyshot.org/download](https://www.ohmyshot.org/download/) 또는 [GitHub Releases](https://github.com/MMFoundation/OhMyShot/releases/latest)의 .dmg. 프로젝트에 따르면 서명·공증됨"
          },
          {
            "항목": "가격",
            "받는 방법": "무료 오픈 소스"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[ohmyshot.org](https://www.ohmyshot.org)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/MMFoundation/OhMyShot](https://github.com/MMFoundation/OhMyShot)"
          }
        ],
        "note": "웹사이트는 영어와 중국어입니다. 앱은 영어, 중국어 간체·번체, 일본어, 스페인어, 프랑스어를 명시하며 한국어는 없습니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**프로젝트에 따르면 캡처, 인식 글자, 파일 이름, 클립보드는 기본으로 Mac에 남습니다.** 메일이나 공유 메뉴로 보내거나, 본인의 S3 호환·WebDAV·HTTP 저장소에 올리거나, 클라우드 OCR 모델을 켜면 외부로 나갑니다.",
          "앱은 약 6시간마다 프로젝트 사이트(대체 경로는 GitHub)를 통해 업데이트를 확인하며 확인 없이 설치하지 않습니다. 글자 인식이 로컬이라고 해서 연결이 전혀 없는 것은 아닙니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "캡처와 OCR을 무료 도구 하나로 쓰려는 **Apple silicon Mac 사용자**.",
          "URL 명령, 단축어 동작, Raycast 확장이 필요한 **개발자**.",
          "**Windows·Linux 사용자나 오래 검증된 도구가 필요한 분께는 맞지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이점"
        ],
        "rows": [
          {
            "앱": "[eSearch](/ko/power-local-llm/esearch-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이점": "크로스 플랫폼. 기본 설정에서는 인식한 한 줄이 온라인으로 갈 수 있음"
          },
          {
            "앱": "[Easydict](/ko/power-local-llm/easydict-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이점": "번역기·사전이 중심이며 화면 OCR 포함"
          },
          {
            "앱": "[Snow Shot](/ko/power-local-llm/snow-shot-review)",
            "플랫폼": "Windows, macOS",
            "가격 / 라이선스": "부분 유료 / GPL-3.0-or-later",
            "주요 차이점": "캡처·녹화 도구. 표와 수식 인식은 온라인"
          }
        ],
        "note": "연결된 글을 바탕으로 했으며 OhMyShot과 비교 테스트한 적은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OhMyShot은 무료입니까?",
            "a": "예. 프로젝트에 따르면 구독이나 유료 등급이 없고 기부로 열리는 기능도 없습니다."
          },
          {
            "q": "캡처 속 글자를 번역할 수 있습니까?",
            "a": "예. Apple의 기기 내 번역을 원문 위에 표시하며 가능한 언어 조합은 macOS에 따라 다릅니다."
          },
          {
            "q": "OCR에 내 클라우드 모델을 쓸 수 있습니까?",
            "a": "예, 본인 API 키가 필요합니다. 이미지가 Mac에서 해당 서비스로 전송되며 요금이 생길 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "OhMyShot은 캡처, 녹화, 기기 내 OCR을 무료 Mac 앱 하나에 담았고 개인정보 고지도 분명합니다. 설치할 때 사용 통계 전송 여부를 정하고 구형 시스템이면 macOS 요구 사항을 확인하십시오. Windows나 Linux라면 eSearch를 살펴보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Official site](https://www.ohmyshot.org)",
          "[Privacy Notice](https://www.ohmyshot.org/privacy/)",
          "[Install guide](https://www.ohmyshot.org/guides/install/)",
          "[Text recognition guide](https://www.ohmyshot.org/guides/text-recognition/)",
          "[GitHub repository and README](https://github.com/MMFoundation/OhMyShot)",
          "[Release 0.12.1](https://github.com/MMFoundation/OhMyShot/releases/tag/v0.12.1)",
          "[Update feed (appcast.xml)](https://github.com/MMFoundation/OhMyShot/releases/download/v0.12.1/appcast.xml)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[eSearch 리뷰](/ko/power-local-llm/esearch-review)",
          "[Easydict 리뷰](/ko/power-local-llm/easydict-review)",
          "[Snow Shot 리뷰](/ko/power-local-llm/snow-shot-review)",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
