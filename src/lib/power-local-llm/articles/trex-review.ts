// TRex review, added 2026-12-25. Facts and sources: docs/name-search-facts/trex.md. Not installed or tested by PromptQuorum.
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
    "originalSource": "https://ameba.co/trex",
    "nugget": {
      "angle": "when LLM OCR sends captures out",
      "fact": "Since 2.1.0, LLM OCR with automatic language detection sends images to the configured provider; earlier versions silently used Apple Vision in that combination.",
      "sourceUrl": "https://github.com/amebalabs/TRex/releases/tag/v2.1.0",
      "readDate": "2026-12-25"
    },
    "title": "TRex 2.1.0: When LLM OCR Sends Your Captures Out",
    "seoTitle": "TRex 2.1.0: When LLM OCR Sends Your Captures Out",
    "intro": "TRex is an MIT-licensed menu bar app that copies text from anything visible on a Mac screen. It uses Apple Vision on the Mac by default and can optionally send captures to a language model. This review rests on the official page, the GitHub repository, release notes, source code and App Store listing, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "TRex is a free open-source Mac screen OCR tool. Version 2.1.0 changed when captures reach an AI provider, and the App Store still listed 2.0.0.",
    "twitterDescription": "TRex is a free open-source Mac screen OCR tool. Version 2.1.0 changed when captures reach an AI provider, and the App Store still listed 2.0.0.",
    "audience": "Mac users who want to copy text from screenshots and need to know when a capture leaves the computer.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "trex ocr review",
    "targetKeywords": [
      "trex ocr review",
      "trex mac ocr",
      "trex app privacy",
      "trex ocr ollama",
      "trex download mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**TRex copies text from your Mac screen with OCR that runs on the Mac by default.** **If you switch on LLM OCR, version 2.1.0 sends the image to the provider you configured, including with automatic language detection.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does TRex keep my screenshots on the Mac?",
        "answer": "With the default Apple Vision engine it does, according to the project. LLM OCR and cloud post-processing are opt-in and send the capture or its text to the configured provider.",
        "bullets": [
          "LLM OCR is off unless you enable it.",
          "Settings, General shows the active engine.",
          "A custom endpoint such as Ollama can stay local."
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
        "label": "What Is TRex?",
        "anchor": "what-is-trex"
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
            "text": "TRex is a small Mac tool that turns a selected screen area into text on the clipboard."
          },
          {
            "type": "plain-terms",
            "text": "You drag a box around text you cannot select, and it is ready to paste."
          }
        ],
        "items": [
          "Maintenance: version 2.1.0 was released on 20 December 2026, so no stale-project warning applies.",
          "Licence: MIT; the GitHub build is free.",
          "Price in the Mac App Store: $7.99 once (US store).",
          "Engines: Apple Vision by default, Tesseract or a language model as options."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official page, repository, release notes, source code and store listing. PromptQuorum did not run TRex or observe its network traffic."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**LLM OCR changed in 2.1.0.** The [release notes](https://github.com/amebalabs/TRex/releases/tag/v2.1.0) say that with automatic language detection, images now go to your provider, where earlier versions silently used Apple Vision. Turn off cloud post-processing too if recognised text should stay local.",
          "**Store version.** On 25 December 2026 the App Store listed version 2.0.0 while GitHub had 2.1.0.",
          "**macOS version.** The official page says macOS 11 or later, but the 2.1.0 release notes and README say macOS 14 or later, and the App Store listing says 14.6.",
          "**Permission.** macOS Screen Recording access is needed."
        ]
      },
      "overview": {
        "id": "what-is-trex",
        "title": "What Is TRex?",
        "content": [
          "**TRex lives in the menu bar: you trigger a capture, select an area and the recognised text lands on the clipboard.** It also reads QR codes and barcodes, keeps a capture history and can watch a region for changing text.",
          "Table detection exports Markdown, CSV, TSV or JSON according to the official page. A command line tool, URL commands, Alfred and Raycast support automation."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Pick the free GitHub build, Homebrew or the paid App Store copy.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "GitHub",
            "How to get it": "[GitHub Releases](https://github.com/amebalabs/TRex/releases/latest), TRex-2.1.0.zip, free"
          },
          {
            "Option": "Homebrew",
            "How to get it": "`brew install --cask trex`"
          },
          {
            "Option": "Mac App Store",
            "How to get it": "[Mac App Store](https://apps.apple.com/us/app/trex-easy-ocr/id1554515538), $7.99 once"
          },
          {
            "Option": "Website",
            "How to get it": "[ameba.co/trex](https://ameba.co/trex)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/amebalabs/TRex](https://github.com/amebalabs/TRex)"
          }
        ],
        "note": "The official page says both versions have the same features. Runs on Apple silicon and Intel Macs."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The default engine is Apple Vision, on the Mac.** Tesseract also runs offline once its language data is installed, according to the README.",
          "LLM OCR can use OpenAI, Anthropic, Apple Intelligence or an OpenAI-compatible endpoint such as Ollama or LM Studio. A remote provider receives your capture and may charge you. The GitHub build also checks for app updates automatically by its default settings."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Mac users** who often need text from videos, images or locked PDFs.",
          "**Script users** who want OCR from the command line or a launcher.",
          "**Not for Windows or Linux, and not a document scanner for large PDF batches.**"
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
            "Key difference": "Screenshot suite; its default settings can send a recognised line online"
          },
          {
            "App": "[Easydict](/power-local-llm/easydict-review)",
            "Platforms": "macOS",
            "Price / license": "Free / GPL-3.0",
            "Key difference": "Translator and dictionary with screenshot OCR"
          },
          {
            "App": "[Text Grab](/power-local-llm/text-grab-review)",
            "Platforms": "Windows",
            "Price / license": "Freemium / MIT",
            "Key difference": "The Windows counterpart for screen OCR"
          }
        ],
        "note": "Based on the linked reviews; none was tested against TRex."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is TRex free?",
            "a": "The GitHub and Homebrew builds are free. The App Store copy is a one-time purchase that supports development."
          },
          {
            "q": "Which OCR languages work?",
            "a": "The official page says over 100 with automatic detection; Apple Vision coverage depends on your macOS version, and Tesseract adds more."
          },
          {
            "q": "Are there known problems?",
            "a": "Open reports include [slow processing](https://github.com/amebalabs/TRex/issues/115) and a [crosshair limited to one screen](https://github.com/amebalabs/TRex/issues/110) on multi-monitor setups."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "TRex is a focused way to copy text off the screen, and with the default engine the recognition stays on the Mac. If you use the language model option, check the engine shown in Settings after updating to 2.1.0. Windows users can look at Text Grab."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official TRex page](https://ameba.co/trex)",
          "[GitHub repository and README](https://github.com/amebalabs/TRex)",
          "[Release 2.1.0 notes](https://github.com/amebalabs/TRex/releases/tag/v2.1.0)",
          "[Mac App Store listing (US)](https://apps.apple.com/us/app/trex-easy-ocr/id1554515538)",
          "[Default preferences in the source code](https://github.com/amebalabs/TRex/blob/main/Packages/TRexCore/Sources/TRexCore/Preferences.swift)",
          "[Open issues](https://github.com/amebalabs/TRex/issues)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[eSearch Review](/power-local-llm/esearch-review)",
          "[Easydict Review](/power-local-llm/easydict-review)",
          "[Text Grab Review](/power-local-llm/text-grab-review)",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "TRex 2.1.0: When LLM OCR Sends Your Captures Out",
      "description": "TRex is a free open-source Mac screen OCR tool. Version 2.1.0 changed when captures reach an AI provider, and the App Store still listed 2.0.0.",
      "url": "https://www.promptquorum.com/power-local-llm/trex-review",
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
          "name": "TRex"
        },
        {
          "@type": "Thing",
          "name": "Screen OCR software"
        }
      ],
      "author": authorPerson(),
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/trex-review"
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
          "name": "TRex Review",
          "item": "https://www.promptquorum.com/power-local-llm/trex-review"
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
    "title": "TRex 2.1.0: Wann die LLM-OCR Aufnahmen versendet",
    "seoTitle": "TRex 2.1.0: Wann die LLM-OCR Aufnahmen versendet",
    "intro": "TRex ist eine Menüleisten-App unter MIT-Lizenz, die Text aus allem kopiert, was auf dem Mac-Bildschirm zu sehen ist. Standardmäßig nutzt sie Apple Vision auf dem Gerät und kann Aufnahmen optional an ein Sprachmodell senden. Grundlage sind offizielle Seite, GitHub-Repository, Versionshinweise, Quellcode und App-Store-Eintrag, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "TRex ist ein kostenloses quelloffenes OCR-Werkzeug für den Mac. Version 2.1.0 änderte, wann Aufnahmen an einen KI-Anbieter gehen. Das sollten Sie prüfen.",
    "twitterDescription": "TRex ist ein kostenloses quelloffenes OCR-Werkzeug für den Mac. Version 2.1.0 änderte, wann Aufnahmen an einen KI-Anbieter gehen. Das sollten Sie prüfen.",
    "audience": "Mac-Nutzer, die Text aus Screenshots kopieren und wissen müssen, wann eine Aufnahme den Rechner verlässt.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "trex ocr test",
    "targetKeywords": [
      "trex ocr test",
      "trex mac ocr",
      "trex app datenschutz",
      "trex ocr ollama",
      "trex download mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**TRex kopiert Text vom Mac-Bildschirm mit einer OCR, die standardmäßig auf dem Gerät läuft.** **Ist die LLM-OCR eingeschaltet, sendet Version 2.1.0 das Bild an den eingerichteten Anbieter, auch bei automatischer Spracherkennung.**",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben meine Screenshots mit TRex auf dem Mac?",
        "answer": "Mit der voreingestellten Engine Apple Vision laut Projekt ja. LLM-OCR und Cloud-Nachbearbeitung sind freiwillig und senden die Aufnahme oder den Text an den eingerichteten Anbieter.",
        "bullets": [
          "LLM-OCR ist aus, bis Sie sie aktivieren.",
          "Settings, General zeigt die aktive Engine.",
          "Ein eigener Endpunkt wie Ollama kann lokal bleiben."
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
        "label": "Was ist TRex?",
        "anchor": "what-is-trex"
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
            "text": "TRex ist ein kleines Mac-Werkzeug, das einen markierten Bildschirmbereich als Text in die Zwischenablage legt."
          },
          {
            "type": "plain-terms",
            "text": "Sie ziehen einen Rahmen um Text, den Sie nicht markieren können, und fügen ihn direkt ein."
          }
        ],
        "items": [
          "Pflege: Version 2.1.0 erschien am 20. Dezember 2026, daher gilt keine Veraltungswarnung.",
          "Lizenz: MIT; der GitHub-Build ist kostenlos.",
          "Preis im Mac App Store: einmalig 8,99 € (deutscher Store).",
          "Engines: Apple Vision als Standard, Tesseract oder ein Sprachmodell als Optionen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind offizielle Seite, Repository, Versionshinweise, Quellcode und Store-Eintrag. PromptQuorum hat TRex nicht ausgeführt und den Netzwerkverkehr nicht beobachtet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**LLM-OCR in 2.1.0 geändert.** Laut [Versionshinweisen](https://github.com/amebalabs/TRex/releases/tag/v2.1.0) gehen Bilder bei automatischer Spracherkennung jetzt an Ihren Anbieter; frühere Versionen nutzten dabei stillschweigend Apple Vision. Schalten Sie auch die Cloud-Nachbearbeitung ab, wenn erkannter Text lokal bleiben soll.",
          "**Store-Version.** Am 25. Dezember 2026 führte der App Store Version 2.0.0, GitHub bereits 2.1.0.",
          "**macOS-Version.** Die offizielle Seite nennt macOS 11 oder neuer, Versionshinweise zu 2.1.0 und README nennen macOS 14 oder neuer, der App Store 14.6.",
          "**Berechtigung.** macOS verlangt die Freigabe zur Bildschirmaufnahme."
        ]
      },
      "overview": {
        "id": "what-is-trex",
        "title": "Was ist TRex?",
        "content": [
          "**TRex sitzt in der Menüleiste: Aufnahme auslösen, Bereich markieren, und der erkannte Text liegt in der Zwischenablage.** Es liest auch QR- und Strichcodes, führt einen Verlauf und kann einen Bereich auf wechselnden Text überwachen.",
          "Die Tabellenerkennung exportiert laut offizieller Seite Markdown, CSV, TSV oder JSON. Kommandozeilenwerkzeug, URL-Befehle, Alfred und Raycast erlauben Automatisierung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": [
          "**Wählen Sie den kostenlosen GitHub-Build, Homebrew oder die bezahlte Store-Version.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "GitHub",
            "So erhalten Sie es": "[GitHub Releases](https://github.com/amebalabs/TRex/releases/latest), TRex-2.1.0.zip, kostenlos"
          },
          {
            "Option": "Homebrew",
            "So erhalten Sie es": "`brew install --cask trex`"
          },
          {
            "Option": "Mac App Store",
            "So erhalten Sie es": "[Mac App Store](https://apps.apple.com/de/app/trex-easy-ocr/id1554515538), einmalig 8,99 €"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[ameba.co/trex](https://ameba.co/trex)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[github.com/amebalabs/TRex](https://github.com/amebalabs/TRex)"
          }
        ],
        "note": "Laut offizieller Seite haben beide Versionen denselben Funktionsumfang. Läuft auf Macs mit Apple Silicon und Intel."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Standard-Engine ist Apple Vision auf dem Mac.** Tesseract läuft laut README ebenfalls offline, sobald die Sprachdaten installiert sind.",
          "Die LLM-OCR kann OpenAI, Anthropic, Apple Intelligence oder einen OpenAI-kompatiblen Endpunkt wie Ollama oder LM Studio nutzen. Ein entfernter Anbieter erhält Ihre Aufnahme und kann Kosten berechnen. Der GitHub-Build sucht außerdem nach den Voreinstellungen automatisch nach Updates."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Mac-Nutzer**, die oft Text aus Videos, Bildern oder gesperrten PDFs brauchen.",
          "**Skript-Nutzer**, die OCR aus der Kommandozeile oder einem Launcher wollen.",
          "**Nicht für Windows oder Linux und kein Scanner für große PDF-Stapel.**"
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
            "Wichtigster Unterschied": "Screenshot-Paket; ab Werk kann eine erkannte Zeile online gehen"
          },
          {
            "App": "[Easydict](/de/power-local-llm/easydict-review)",
            "Plattformen": "macOS",
            "Preis / Lizenz": "Kostenlos / GPL-3.0",
            "Wichtigster Unterschied": "Übersetzer und Wörterbuch mit Screenshot-OCR"
          },
          {
            "App": "[Text Grab](/de/power-local-llm/text-grab-review)",
            "Plattformen": "Windows",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Das Windows-Gegenstück für Bildschirm-OCR"
          }
        ],
        "note": "Grundlage sind die verlinkten Artikel; keine der Apps wurde gegen TRex getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist TRex kostenlos?",
            "a": "Die Builds von GitHub und Homebrew sind kostenlos. Die App-Store-Version ist ein Einmalkauf zur Unterstützung der Entwicklung."
          },
          {
            "q": "Welche OCR-Sprachen gehen?",
            "a": "Die offizielle Seite nennt über 100 mit automatischer Erkennung; die Abdeckung von Apple Vision hängt von macOS ab, Tesseract ergänzt weitere."
          },
          {
            "q": "Gibt es bekannte Probleme?",
            "a": "Offene Meldungen betreffen [langsame Verarbeitung](https://github.com/amebalabs/TRex/issues/115) und ein [Fadenkreuz nur auf einem Bildschirm](https://github.com/amebalabs/TRex/issues/110) bei mehreren Monitoren."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "TRex kopiert Text gezielt vom Bildschirm, und mit der Standard-Engine bleibt die Erkennung auf dem Mac. Wer das Sprachmodell nutzt, sollte nach dem Update auf 2.1.0 die angezeigte Engine prüfen. Unter Windows lohnt ein Blick auf Text Grab."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Official TRex page](https://ameba.co/trex)",
          "[GitHub repository and README](https://github.com/amebalabs/TRex)",
          "[Release 2.1.0 notes](https://github.com/amebalabs/TRex/releases/tag/v2.1.0)",
          "[Mac App Store listing (US)](https://apps.apple.com/us/app/trex-easy-ocr/id1554515538)",
          "[Default preferences in the source code](https://github.com/amebalabs/TRex/blob/main/Packages/TRexCore/Sources/TRexCore/Preferences.swift)",
          "[Open issues](https://github.com/amebalabs/TRex/issues)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[eSearch im Überblick](/de/power-local-llm/esearch-review)",
          "[Easydict im Überblick](/de/power-local-llm/easydict-review)",
          "[Text Grab im Überblick](/de/power-local-llm/text-grab-review)",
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
    "title": "TRex 2.1.0: cuándo el OCR con LLM envía sus capturas",
    "seoTitle": "TRex 2.1.0: cuándo el OCR con LLM envía sus capturas",
    "intro": "TRex es una app de barra de menús con licencia MIT que copia texto de todo lo visible en la pantalla del Mac. Usa de forma predeterminada Apple Vision en el equipo y, opcionalmente, puede enviar capturas a un modelo de lenguaje. El análisis se basa en la página oficial, el repositorio de GitHub, las notas de versión, el código y la ficha del App Store, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "TRex es una herramienta OCR gratuita y de código abierto para Mac. La versión 2.1.0 cambió cuándo las capturas llegan a un proveedor de IA externo.",
    "twitterDescription": "TRex es una herramienta OCR gratuita y de código abierto para Mac. La versión 2.1.0 cambió cuándo las capturas llegan a un proveedor de IA externo.",
    "audience": "Usuarios de Mac que copian texto de capturas y necesitan saber cuándo una imagen sale del equipo.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "trex ocr análisis",
    "targetKeywords": [
      "trex ocr análisis",
      "trex mac ocr",
      "trex app privacidad",
      "trex ocr ollama",
      "descargar trex mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**TRex copia texto de la pantalla del Mac con un OCR que de forma predeterminada se ejecuta en el equipo.** **Si activa el OCR con LLM, la versión 2.1.0 envía la imagen al proveedor configurado, también con detección automática de idioma.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿TRex deja mis capturas en el Mac?",
        "answer": "Con el motor predeterminado Apple Vision, según el proyecto, sí. El OCR con LLM y el posprocesado en la nube son opcionales y envían la captura o su texto al proveedor configurado.",
        "bullets": [
          "El OCR con LLM está apagado hasta que lo active.",
          "Settings, General muestra el motor activo.",
          "Un punto de acceso propio como Ollama puede quedar en local."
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
        "label": "¿Qué es TRex?",
        "anchor": "what-is-trex"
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
            "text": "TRex es una pequeña herramienta para Mac que convierte un área seleccionada en texto del portapapeles."
          },
          {
            "type": "plain-terms",
            "text": "Dibuja un recuadro sobre un texto que no puede seleccionar y ya puede pegarlo."
          }
        ],
        "items": [
          "Mantenimiento: la versión 2.1.0 salió el 20 de diciembre de 2026, así que no procede aviso de proyecto abandonado.",
          "Licencia: MIT; la compilación de GitHub es gratuita.",
          "Precio en Mac App Store: 8,99 € en un solo pago (tienda española).",
          "Motores: Apple Vision por defecto; Tesseract o un modelo de lenguaje como opciones."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la página oficial, el repositorio, las notas de versión, el código y la ficha de la tienda. PromptQuorum no ejecutó TRex ni observó su tráfico."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**El OCR con LLM cambió en 2.1.0.** Las [notas de versión](https://github.com/amebalabs/TRex/releases/tag/v2.1.0) dicen que con detección automática de idioma las imágenes van ahora a su proveedor, cuando antes se usaba Apple Vision sin avisar. Desactive también el posprocesado en la nube si el texto debe quedarse en local.",
          "**Versión de la tienda.** El 25 de diciembre de 2026 el App Store mostraba la 2.0.0 y GitHub ya tenía la 2.1.0.",
          "**Versión de macOS.** La página oficial dice macOS 11 o posterior; las notas de la 2.1.0 y el README, macOS 14 o posterior, y el App Store, 14.6.",
          "**Permiso.** Se necesita acceso a la grabación de pantalla."
        ]
      },
      "overview": {
        "id": "what-is-trex",
        "title": "¿Qué es TRex?",
        "content": [
          "**TRex vive en la barra de menús: inicia una captura, selecciona el área y el texto reconocido queda en el portapapeles.** También lee códigos QR y de barras, guarda un historial y puede vigilar una zona cuyo texto cambia.",
          "Según la página oficial, la detección de tablas exporta Markdown, CSV, TSV o JSON. La herramienta de línea de comandos, los comandos por URL, Alfred y Raycast permiten automatizar."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Elija la compilación gratuita de GitHub, Homebrew o la copia de pago del App Store.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "GitHub",
            "Cómo conseguirlo": "[GitHub Releases](https://github.com/amebalabs/TRex/releases/latest), TRex-2.1.0.zip, gratis"
          },
          {
            "Opción": "Homebrew",
            "Cómo conseguirlo": "`brew install --cask trex`"
          },
          {
            "Opción": "Mac App Store",
            "Cómo conseguirlo": "[Mac App Store](https://apps.apple.com/es/app/trex-easy-ocr/id1554515538), 8,99 € en un pago"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[ameba.co/trex](https://ameba.co/trex)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/amebalabs/TRex](https://github.com/amebalabs/TRex)"
          }
        ],
        "note": "La página oficial afirma que ambas versiones tienen las mismas funciones. Funciona en Mac con Apple silicon e Intel."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El motor predeterminado es Apple Vision, en el propio Mac.** Según el README, Tesseract también funciona sin conexión una vez instalados sus datos de idioma.",
          "El OCR con LLM puede usar OpenAI, Anthropic, Apple Intelligence o un punto de acceso compatible con OpenAI como Ollama o LM Studio. Un proveedor remoto recibe la captura y puede cobrarle. La compilación de GitHub además busca actualizaciones automáticamente con sus ajustes de serie."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de Mac** que necesitan texto de vídeos, imágenes o PDF bloqueados.",
          "**Quienes usan scripts** y quieren OCR desde la línea de comandos o un lanzador.",
          "**No sirve para Windows o Linux ni para escanear grandes lotes de PDF.**"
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
            "Diferencia principal": "Paquete de capturas; de serie puede enviar una línea reconocida a internet"
          },
          {
            "App": "[Easydict](/es/power-local-llm/easydict-review)",
            "Plataformas": "macOS",
            "Precio / licencia": "Gratis / GPL-3.0",
            "Diferencia principal": "Traductor y diccionario con OCR de capturas"
          },
          {
            "App": "[Text Grab](/es/power-local-llm/text-grab-review)",
            "Plataformas": "Windows",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia principal": "El equivalente en Windows para OCR de pantalla"
          }
        ],
        "note": "Basado en los análisis enlazados; ninguna se probó frente a TRex."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿TRex es gratis?",
            "a": "Las compilaciones de GitHub y Homebrew son gratuitas. La del App Store es una compra única que apoya el desarrollo."
          },
          {
            "q": "¿Qué idiomas reconoce?",
            "a": "La página oficial habla de más de 100 con detección automática; la cobertura de Apple Vision depende de macOS y Tesseract añade más."
          },
          {
            "q": "¿Hay problemas conocidos?",
            "a": "Hay avisos abiertos sobre [procesamiento lento](https://github.com/amebalabs/TRex/issues/115) y un [cursor de selección limitado a una pantalla](https://github.com/amebalabs/TRex/issues/110) con varios monitores."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "TRex es una forma concreta de copiar texto de la pantalla y con el motor predeterminado el reconocimiento se queda en el Mac. Si usa la opción con modelo de lenguaje, revise en Ajustes el motor activo tras actualizar a la 2.1.0. En Windows, mire Text Grab."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Official TRex page](https://ameba.co/trex)",
          "[GitHub repository and README](https://github.com/amebalabs/TRex)",
          "[Release 2.1.0 notes](https://github.com/amebalabs/TRex/releases/tag/v2.1.0)",
          "[Mac App Store listing (US)](https://apps.apple.com/us/app/trex-easy-ocr/id1554515538)",
          "[Default preferences in the source code](https://github.com/amebalabs/TRex/blob/main/Packages/TRexCore/Sources/TRexCore/Preferences.swift)",
          "[Open issues](https://github.com/amebalabs/TRex/issues)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de eSearch](/es/power-local-llm/esearch-review)",
          "[Análisis de Easydict](/es/power-local-llm/easydict-review)",
          "[Análisis de Text Grab](/es/power-local-llm/text-grab-review)",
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
    "title": "TRex 2.1.0 : quand l'OCR par LLM envoie vos captures",
    "seoTitle": "TRex 2.1.0 : quand l'OCR par LLM envoie vos captures",
    "intro": "TRex est une app de barre des menus sous licence MIT qui copie le texte de tout ce qui s'affiche sur l'écran du Mac. Par défaut, elle utilise Apple Vision sur l'appareil et peut, en option, envoyer les captures à un modèle de langage. Cet avis s'appuie sur la page officielle, le dépôt GitHub, les notes de version, le code et la fiche App Store, lus le 25 décembre 2026 ; PromptQuorum ne l'a ni installée ni testée.",
    "metaDescription": "TRex est un outil d'OCR gratuit et open source pour Mac. La version 2.1.0 a changé les cas où vos captures partent chez un fournisseur d'IA externe.",
    "twitterDescription": "TRex est un outil d'OCR gratuit et open source pour Mac. La version 2.1.0 a changé les cas où vos captures partent chez un fournisseur d'IA externe.",
    "audience": "Utilisateurs de Mac qui copient du texte depuis des captures et veulent savoir quand une image quitte la machine.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "trex ocr avis",
    "targetKeywords": [
      "trex ocr avis",
      "trex mac ocr",
      "trex app confidentialité",
      "trex ocr ollama",
      "télécharger trex mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**TRex copie le texte de l'écran du Mac avec un OCR qui tourne par défaut sur l'appareil.** **Si vous activez l'OCR par LLM, la version 2.1.0 envoie l'image au fournisseur configuré, même avec la détection automatique de la langue.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Mes captures restent-elles sur le Mac avec TRex ?",
        "answer": "Avec le moteur Apple Vision par défaut, oui selon le projet. L'OCR par LLM et le post-traitement cloud sont facultatifs et envoient la capture ou son texte au fournisseur configuré.",
        "bullets": [
          "L'OCR par LLM reste désactivé tant que vous ne l'activez pas.",
          "Settings, General indique le moteur actif.",
          "Un point de terminaison comme Ollama peut rester local."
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
        "label": "Qu'est-ce que TRex ?",
        "anchor": "what-is-trex"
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
            "text": "TRex est un petit outil Mac qui transforme une zone d'écran en texte dans le presse-papiers."
          },
          {
            "type": "plain-terms",
            "text": "Vous encadrez un texte impossible à sélectionner et pouvez le coller aussitôt."
          }
        ],
        "items": [
          "Maintenance : la version 2.1.0 est sortie le 20 décembre 2026 ; aucun avertissement de projet délaissé ne s'applique.",
          "Licence : MIT ; la version GitHub est gratuite.",
          "Prix sur le Mac App Store : 8,99 € en une fois (boutique française).",
          "Moteurs : Apple Vision par défaut, Tesseract ou un modèle de langage en option."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D'après la page officielle, le dépôt, les notes de version, le code et la fiche de la boutique. PromptQuorum n'a pas exécuté TRex ni observé son trafic."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer",
        "items": [
          "**L'OCR par LLM a changé en 2.1.0.** Les [notes de version](https://github.com/amebalabs/TRex/releases/tag/v2.1.0) indiquent qu'avec la détection automatique de la langue les images vont désormais chez votre fournisseur, alors que les versions précédentes utilisaient Apple Vision sans le dire. Coupez aussi le post-traitement cloud si le texte doit rester local.",
          "**Version de la boutique.** Le 25 décembre 2026, l’App Store affichait la 2.0.0 alors que GitHub proposait la 2.1.0.",
          "**Version de macOS.** La page officielle indique macOS 11 ou plus, les notes de la 2.1.0 et le README macOS 14 ou plus, l’App Store 14.6.",
          "**Autorisation.** L'accès à l'enregistrement de l'écran est nécessaire."
        ]
      },
      "overview": {
        "id": "what-is-trex",
        "title": "Qu'est-ce que TRex ?",
        "content": [
          "**TRex loge dans la barre des menus : vous lancez une capture, sélectionnez la zone et le texte reconnu arrive dans le presse-papiers.** Il lit aussi les QR codes et codes-barres, conserve un historique et peut surveiller une zone au texte changeant.",
          "Selon la page officielle, la détection de tableaux exporte en Markdown, CSV, TSV ou JSON. L'outil en ligne de commande, les commandes par URL, Alfred et Raycast permettent l'automatisation."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l'outil",
        "content": [
          "**Choisissez la version GitHub gratuite, Homebrew ou la copie payante de l'App Store.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "GitHub",
            "Comment l'obtenir": "[GitHub Releases](https://github.com/amebalabs/TRex/releases/latest), TRex-2.1.0.zip, gratuit"
          },
          {
            "Option": "Homebrew",
            "Comment l'obtenir": "`brew install --cask trex`"
          },
          {
            "Option": "Mac App Store",
            "Comment l'obtenir": "[Mac App Store](https://apps.apple.com/fr/app/trex-easy-ocr/id1554515538), 8,99 € en une fois"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[ameba.co/trex](https://ameba.co/trex)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[github.com/amebalabs/TRex](https://github.com/amebalabs/TRex)"
          }
        ],
        "note": "Selon la page officielle, les deux versions ont les mêmes fonctions. Compatible avec les Mac Apple silicon et Intel."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le moteur par défaut est Apple Vision, sur le Mac.** D'après le README, Tesseract fonctionne aussi hors ligne une fois ses données de langue installées.",
          "L'OCR par LLM peut utiliser OpenAI, Anthropic, Apple Intelligence ou un point de terminaison compatible OpenAI comme Ollama ou LM Studio. Un fournisseur distant reçoit votre capture et peut facturer. La version GitHub recherche aussi les mises à jour automatiquement avec ses réglages par défaut."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Utilisateurs de Mac** qui récupèrent souvent du texte de vidéos, d'images ou de PDF verrouillés.",
          "**Adeptes des scripts** qui veulent un OCR en ligne de commande ou depuis un lanceur.",
          "**Pas pour Windows ou Linux, ni pour numériser de gros lots de PDF.**"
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
            "Différence principale": "Suite de capture ; par défaut une ligne reconnue peut partir en ligne"
          },
          {
            "Application": "[Easydict](/fr/power-local-llm/easydict-review)",
            "Plateformes": "macOS",
            "Prix / licence": "Gratuit / GPL-3.0",
            "Différence principale": "Traducteur et dictionnaire avec OCR de capture"
          },
          {
            "Application": "[Text Grab](/fr/power-local-llm/text-grab-review)",
            "Plateformes": "Windows",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "L'équivalent Windows pour l'OCR d'écran"
          }
        ],
        "note": "D'après les articles liés ; aucune de ces apps n'a été testée face à TRex."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "TRex est-il gratuit ?",
            "a": "Les versions GitHub et Homebrew sont gratuites. Celle de l'App Store est un achat unique qui soutient le développement."
          },
          {
            "q": "Quelles langues reconnaît-il ?",
            "a": "La page officielle en annonce plus de 100 avec détection automatique ; la couverture d'Apple Vision dépend de macOS et Tesseract en ajoute."
          },
          {
            "q": "Y a-t-il des problèmes connus ?",
            "a": "Des signalements ouverts concernent un [traitement lent](https://github.com/amebalabs/TRex/issues/115) et un [réticule limité à un écran](https://github.com/amebalabs/TRex/issues/110) avec plusieurs moniteurs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "TRex copie efficacement le texte de l'écran et, avec le moteur par défaut, la reconnaissance reste sur le Mac. Si vous utilisez le modèle de langage, vérifiez le moteur affiché dans les réglages après la mise à jour en 2.1.0. Sous Windows, voyez Text Grab."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official TRex page](https://ameba.co/trex)",
          "[GitHub repository and README](https://github.com/amebalabs/TRex)",
          "[Release 2.1.0 notes](https://github.com/amebalabs/TRex/releases/tag/v2.1.0)",
          "[Mac App Store listing (US)](https://apps.apple.com/us/app/trex-easy-ocr/id1554515538)",
          "[Default preferences in the source code](https://github.com/amebalabs/TRex/blob/main/Packages/TRexCore/Sources/TRexCore/Preferences.swift)",
          "[Open issues](https://github.com/amebalabs/TRex/issues)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur eSearch](/fr/power-local-llm/esearch-review)",
          "[Avis sur Easydict](/fr/power-local-llm/easydict-review)",
          "[Avis sur Text Grab](/fr/power-local-llm/text-grab-review)",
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
    "title": "TRex 2.1.0: quando o OCR com LLM envia suas capturas",
    "seoTitle": "TRex 2.1.0: quando o OCR com LLM envia suas capturas",
    "intro": "O TRex é um app de barra de menus com licença MIT que copia texto de tudo o que aparece na tela do Mac. Por padrão, usa o Apple Vision no próprio aparelho e pode, opcionalmente, enviar capturas a um modelo de linguagem. Esta análise se baseia na página oficial, no repositório do GitHub, nas notas de versão, no código e na ficha da App Store, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.",
    "metaDescription": "O TRex é uma ferramenta de OCR grátis e de código aberto para Mac. A versão 2.1.0 mudou quando as capturas chegam a um provedor de IA externo.",
    "twitterDescription": "O TRex é uma ferramenta de OCR grátis e de código aberto para Mac. A versão 2.1.0 mudou quando as capturas chegam a um provedor de IA externo.",
    "audience": "Usuários de Mac que copiam texto de capturas e precisam saber quando uma imagem sai do computador.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "trex ocr análise",
    "targetKeywords": [
      "trex ocr análise",
      "trex mac ocr",
      "trex app privacidade",
      "trex ocr ollama",
      "baixar trex mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**O TRex copia texto da tela do Mac com um OCR que, por padrão, roda no aparelho.** **Com o OCR por LLM ligado, a versão 2.1.0 envia a imagem ao provedor configurado, inclusive com detecção automática de idioma.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O TRex mantém minhas capturas no Mac?",
        "answer": "Com o mecanismo padrão Apple Vision, segundo o projeto, sim. O OCR por LLM e o pós-processamento na nuvem são opcionais e enviam a captura ou o texto ao provedor configurado.",
        "bullets": [
          "O OCR por LLM fica desligado até você ativar.",
          "Settings, General mostra o mecanismo ativo.",
          "Um endpoint próprio como o Ollama pode ficar local."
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
        "label": "O que é o TRex?",
        "anchor": "what-is-trex"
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
            "text": "O TRex é uma pequena ferramenta para Mac que transforma uma área da tela em texto na área de transferência."
          },
          {
            "type": "plain-terms",
            "text": "Você desenha uma caixa sobre um texto que não dá para selecionar e já pode colar."
          }
        ],
        "items": [
          "Manutenção: a versão 2.1.0 saiu em 20 de dezembro de 2026, então não há aviso de projeto parado.",
          "Licença: MIT; a versão do GitHub é grátis.",
          "Preço na Mac App Store: R$ 49,90 em pagamento único (loja brasileira).",
          "Mecanismos: Apple Vision por padrão; Tesseract ou um modelo de linguagem como opções."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base na página oficial, repositório, notas de versão, código e ficha da loja. A PromptQuorum não executou o TRex nem observou seu tráfego."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**O OCR por LLM mudou na 2.1.0.** As [notas de versão](https://github.com/amebalabs/TRex/releases/tag/v2.1.0) dizem que, com detecção automática de idioma, as imagens agora vão ao seu provedor, enquanto antes o Apple Vision era usado sem aviso. Desligue também o pós-processamento na nuvem se o texto precisar ficar local.",
          "**Versão da loja.** Em 25 de dezembro de 2026 a App Store mostrava a 2.0.0, e o GitHub já tinha a 2.1.0.",
          "**Versão do macOS.** A página oficial diz macOS 11 ou superior; as notas da 2.1.0 e o README dizem macOS 14 ou superior, e a App Store, 14.6.",
          "**Permissão.** É preciso liberar a gravação de tela."
        ]
      },
      "overview": {
        "id": "what-is-trex",
        "title": "O que é o TRex?",
        "content": [
          "**O TRex fica na barra de menus: você inicia a captura, seleciona a área e o texto reconhecido vai para a área de transferência.** Também lê QR codes e códigos de barras, guarda histórico e pode vigiar uma região com texto que muda.",
          "Segundo a página oficial, a detecção de tabelas exporta Markdown, CSV, TSV ou JSON. Ferramenta de linha de comando, comandos por URL, Alfred e Raycast permitem automação."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Escolha a versão grátis do GitHub, o Homebrew ou a cópia paga da App Store.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "GitHub",
            "Como obter": "[GitHub Releases](https://github.com/amebalabs/TRex/releases/latest), TRex-2.1.0.zip, grátis"
          },
          {
            "Opção": "Homebrew",
            "Como obter": "`brew install --cask trex`"
          },
          {
            "Opção": "Mac App Store",
            "Como obter": "[Mac App Store](https://apps.apple.com/br/app/trex-easy-ocr/id1554515538), R$ 49,90 uma vez"
          },
          {
            "Opção": "Site",
            "Como obter": "[ameba.co/trex](https://ameba.co/trex)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/amebalabs/TRex](https://github.com/amebalabs/TRex)"
          }
        ],
        "note": "A página oficial diz que as duas versões têm os mesmos recursos. Roda em Macs com Apple silicon e Intel."
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O mecanismo padrão é o Apple Vision, no próprio Mac.** Segundo o README, o Tesseract também funciona offline depois de instalados os dados de idioma.",
          "O OCR por LLM pode usar OpenAI, Anthropic, Apple Intelligence ou um endpoint compatível com OpenAI, como Ollama ou LM Studio. Um provedor remoto recebe sua captura e pode cobrar. A versão do GitHub também verifica atualizações automaticamente nas configurações padrão."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Usuários de Mac** que precisam de texto de vídeos, imagens ou PDFs bloqueados.",
          "**Quem usa scripts** e quer OCR pela linha de comando ou por um lançador.",
          "**Não serve para Windows ou Linux nem para digitalizar grandes lotes de PDF.**"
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
            "Principal diferença": "Pacote de capturas; por padrão uma linha reconhecida pode ir para a internet"
          },
          {
            "App": "[Easydict](/pt/power-local-llm/easydict-review)",
            "Plataformas": "macOS",
            "Preço / licença": "Grátis / GPL-3.0",
            "Principal diferença": "Tradutor e dicionário com OCR de capturas"
          },
          {
            "App": "[Text Grab](/pt/power-local-llm/text-grab-review)",
            "Plataformas": "Windows",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "O equivalente no Windows para OCR de tela"
          }
        ],
        "note": "Com base nas análises ligadas; nenhuma foi testada contra o TRex."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O TRex é grátis?",
            "a": "As versões do GitHub e do Homebrew são grátis. A da App Store é uma compra única que apoia o desenvolvimento."
          },
          {
            "q": "Quais idiomas ele reconhece?",
            "a": "A página oficial fala em mais de 100 com detecção automática; a cobertura do Apple Vision depende do macOS e o Tesseract acrescenta outros."
          },
          {
            "q": "Há problemas conhecidos?",
            "a": "Há relatos abertos de [processamento lento](https://github.com/amebalabs/TRex/issues/115) e de [mira restrita a uma tela](https://github.com/amebalabs/TRex/issues/110) com vários monitores."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O TRex é um jeito direto de copiar texto da tela e, com o mecanismo padrão, o reconhecimento fica no Mac. Se você usa a opção com modelo de linguagem, confira nos ajustes o mecanismo ativo após atualizar para a 2.1.0. No Windows, veja o Text Grab."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Official TRex page](https://ameba.co/trex)",
          "[GitHub repository and README](https://github.com/amebalabs/TRex)",
          "[Release 2.1.0 notes](https://github.com/amebalabs/TRex/releases/tag/v2.1.0)",
          "[Mac App Store listing (US)](https://apps.apple.com/us/app/trex-easy-ocr/id1554515538)",
          "[Default preferences in the source code](https://github.com/amebalabs/TRex/blob/main/Packages/TRexCore/Sources/TRexCore/Preferences.swift)",
          "[Open issues](https://github.com/amebalabs/TRex/issues)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do eSearch](/pt/power-local-llm/esearch-review)",
          "[Análise do Easydict](/pt/power-local-llm/easydict-review)",
          "[Análise do Text Grab](/pt/power-local-llm/text-grab-review)",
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
    "title": "TRex 2.1.0でLLM OCRの画像送信条件が変化",
    "seoTitle": "TRex 2.1.0でLLM OCRの画像送信条件が変化",
    "intro": "TRexはMITライセンスのメニューバーアプリで、Macの画面に映る文字をコピーできます。初期設定では端末内のApple Visionを使い、任意で画像を言語モデルに送れます。本記事は公式ページ、GitHubリポジトリ、リリースノート、ソースコード、App Storeの掲載情報を2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Mac向けの無料オープンソースOCRツールTRex。2.1.0で、画面の画像がAI事業者に送られる条件が変わりました。App Store版の版数の違いも確認できます。",
    "twitterDescription": "Mac向けの無料オープンソースOCRツールTRex。2.1.0で、画面の画像がAI事業者に送られる条件が変わりました。App Store版の版数の違いも確認できます。",
    "audience": "画面の文字をコピーしたいが、画像がいつ端末の外に出るかを知りたいMacユーザー向けです。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "trex ocr レビュー",
    "targetKeywords": [
      "trex ocr レビュー",
      "trex mac ocr",
      "trex プライバシー",
      "trex ocr ollama",
      "trex ダウンロード"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**TRexは、初期設定では端末内で動くOCRでMacの画面の文字をコピーします。** **LLM OCRを有効にすると、2.1.0は自動言語判定の場合も含め、設定した事業者へ画像を送ります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "TRexで撮った画面はMacに残りますか？",
        "answer": "初期のApple Visionなら残る、とプロジェクトは説明しています。LLM OCRとクラウド後処理は任意で、画像や文字を設定先へ送ります。",
        "bullets": [
          "LLM OCRは有効にするまでオフです。",
          "Settings、Generalで使用中のエンジンを確認できます。",
          "Ollamaなどの独自接続先ならローカル運用も可能です。"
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
        "label": "TRexとは",
        "anchor": "what-is-trex"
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
            "text": "TRexは、選んだ画面範囲を文字にしてクリップボードへ入れるMac用の小さなツールです。"
          },
          {
            "type": "plain-terms",
            "text": "選択できない文字を枠で囲むと、そのまま貼り付けられます。"
          }
        ],
        "items": [
          "保守状況：2.1.0は2026年12月20日公開で、放置の警告は該当しません。",
          "ライセンス：MIT。GitHub版は無料です。",
          "Mac App Storeの価格：¥1,300の買い切り（日本のストア）。",
          "エンジン：標準はApple Vision。Tesseractか言語モデルも選べます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式ページ、リポジトリ、リリースノート、ソースコード、ストア掲載情報に基づきます。PromptQuorumは実行も通信の観察もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "items": [
          "**2.1.0でLLM OCRが変化。** [リリースノート](https://github.com/amebalabs/TRex/releases/tag/v2.1.0)によれば、自動言語判定でも画像は事業者へ送られます。以前の版はこの場合、通知なくApple Visionを使っていました。文字を手元に残すならクラウド後処理も切ってください。",
          "**ストア版の版数。** 2026年12月25日時点でApp Storeは2.0.0、GitHubは2.1.0でした。",
          "**macOSのバージョン。** 公式ページはmacOS 11以降、2.1.0のリリースノートとREADMEは14以降、App Storeは14.6です。",
          "**権限。** 画面収録の許可が必要です。"
        ]
      },
      "overview": {
        "id": "what-is-trex",
        "title": "TRexとは",
        "content": [
          "**TRexはメニューバーから撮影を始め、範囲を選ぶと認識した文字がクリップボードに入ります。** QRコードとバーコードの読み取り、履歴、文字が変わる領域の監視にも対応します。",
          "公式ページによれば、表はMarkdown、CSV、TSV、JSONで書き出せます。コマンドラインツール、URLコマンド、Alfred、Raycastで自動化できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**無料のGitHub版、Homebrew、有料のApp Store版から選びます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "GitHub",
            "入手方法": "[GitHub Releases](https://github.com/amebalabs/TRex/releases/latest)のTRex-2.1.0.zip、無料"
          },
          {
            "項目": "Homebrew",
            "入手方法": "`brew install --cask trex`"
          },
          {
            "項目": "Mac App Store",
            "入手方法": "[Mac App Store](https://apps.apple.com/jp/app/trex-easy-ocr/id1554515538)、¥1,300の買い切り"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[ameba.co/trex](https://ameba.co/trex)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/amebalabs/TRex](https://github.com/amebalabs/TRex)"
          }
        ],
        "note": "公式ページは両版の機能が同じとしています。Apple siliconとIntelのMacで動作します。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**標準エンジンは端末内のApple Visionです。** READMEによれば、Tesseractも言語データ導入後はオフラインで動きます。",
          "LLM OCRはOpenAI、Anthropic、Apple Intelligence、またはOllamaやLM StudioなどのOpenAI互換接続先を使えます。外部事業者は画像を受け取り、料金がかかる場合があります。GitHub版は初期設定で更新確認も自動で行います。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "動画や画像、コピー不可のPDFから文字を取りたい**Macユーザー**。",
          "コマンドラインやランチャーからOCRを使いたい**スクリプト利用者**。",
          "**WindowsやLinux、大量のPDFの読み取りには向きません。**"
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
            "主な違い": "撮影ツール一式。初期設定では認識した1行がオンラインに送られる場合あり"
          },
          {
            "アプリ": "[Easydict](/ja/power-local-llm/easydict-review)",
            "対応環境": "macOS",
            "価格 / ライセンス": "無料 / GPL-3.0",
            "主な違い": "画面OCRを備えた翻訳・辞書"
          },
          {
            "アプリ": "[Text Grab](/ja/power-local-llm/text-grab-review)",
            "対応環境": "Windows",
            "価格 / ライセンス": "フリーミアム / MIT",
            "主な違い": "画面OCRのWindows版にあたる選択肢"
          }
        ],
        "note": "リンク先の記事に基づきます。TRexとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "TRexは無料ですか？",
            "a": "GitHub版とHomebrew版は無料です。App Store版は開発支援を兼ねた買い切りです。"
          },
          {
            "q": "どの言語を認識できますか？",
            "a": "公式ページは自動判定つきで100超としています。Apple Visionの対応はmacOSによって異なり、Tesseractで追加できます。"
          },
          {
            "q": "既知の不具合はありますか？",
            "a": "[処理が遅い](https://github.com/amebalabs/TRex/issues/115)、複数画面で[十字カーソルが1画面にしか出ない](https://github.com/amebalabs/TRex/issues/110)という報告が未解決です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "TRexは画面の文字をコピーする用途に絞ったツールで、標準エンジンなら認識はMac内で完結します。言語モデルを使う人は2.1.0へ更新後、設定に表示されるエンジンを確認してください。WindowsではText Grabが候補です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Official TRex page](https://ameba.co/trex)",
          "[GitHub repository and README](https://github.com/amebalabs/TRex)",
          "[Release 2.1.0 notes](https://github.com/amebalabs/TRex/releases/tag/v2.1.0)",
          "[Mac App Store listing (US)](https://apps.apple.com/us/app/trex-easy-ocr/id1554515538)",
          "[Default preferences in the source code](https://github.com/amebalabs/TRex/blob/main/Packages/TRexCore/Sources/TRexCore/Preferences.swift)",
          "[Open issues](https://github.com/amebalabs/TRex/issues)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[eSearchレビュー](/ja/power-local-llm/esearch-review)",
          "[Easydictレビュー](/ja/power-local-llm/easydict-review)",
          "[Text Grabレビュー](/ja/power-local-llm/text-grab-review)",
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
    "title": "TRex 2.1.0 改变了 LLM OCR 发送截图的条件",
    "seoTitle": "TRex 2.1.0 改变了 LLM OCR 发送截图的条件",
    "intro": "TRex 是采用 MIT 许可的菜单栏应用，可复制 Mac 屏幕上任何可见内容中的文字。默认使用本机的 Apple Vision，也可选择把截图发给语言模型。本文依据 2026年12月25日查阅的官方页面、GitHub 仓库、版本说明、源代码和 App Store 页面；PromptQuorum 未安装也未测试。",
    "metaDescription": "TRex 是 Mac 上免费开源的屏幕 OCR 工具。2.1.0 版改变了截图发送给 AI 服务商的条件，本文同时说明 App Store 版本落后与系统要求差异。",
    "twitterDescription": "TRex 是 Mac 上免费开源的屏幕 OCR 工具。2.1.0 版改变了截图发送给 AI 服务商的条件，本文同时说明 App Store 版本落后与系统要求差异。",
    "audience": "需要从屏幕复制文字，并想知道截图何时离开电脑的 Mac 用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "trex ocr 评测",
    "targetKeywords": [
      "trex ocr 评测",
      "trex mac ocr",
      "trex 隐私",
      "trex ocr ollama",
      "trex 下载"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**TRex 默认用本机运行的 OCR 复制 Mac 屏幕上的文字。** **若开启 LLM OCR，2.1.0 版会把图片发送给你配置的服务商，即使使用自动语言识别也是如此。**",
    "quickAnswerTop": {
      "zh": {
        "question": "TRex 会把截图留在 Mac 上吗？",
        "answer": "项目称默认的 Apple Vision 引擎会。LLM OCR 和云端后处理是可选项，会把截图或文字发给所配置的服务商。",
        "bullets": [
          "LLM OCR 在你启用前是关闭的。",
          "可在 Settings、General 查看当前引擎。",
          "使用 Ollama 等自定义接口可保持本地。"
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
        "label": "TRex 是什么？",
        "anchor": "what-is-trex"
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
            "text": "TRex 是把选中的屏幕区域转成剪贴板文字的 Mac 小工具。"
          },
          {
            "type": "plain-terms",
            "text": "框住无法选中的文字，就能直接粘贴。"
          }
        ],
        "items": [
          "维护情况：2.1.0 版发布于 2026年12月20日，不适用停更警告。",
          "许可：MIT；GitHub 版本免费。",
          "Mac App Store 价格：一次性 $7.99（美国区）。",
          "引擎：默认 Apple Vision，可选 Tesseract 或语言模型。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官方页面、仓库、版本说明、源代码和商店页面。PromptQuorum 未运行 TRex，也未观察其网络流量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**2.1.0 的 LLM OCR 行为改变。** [版本说明](https://github.com/amebalabs/TRex/releases/tag/v2.1.0)称，使用自动语言识别时图片现在会发给服务商，而此前版本会在不提示的情况下改用 Apple Vision。若要让文字留在本机，请同时关闭云端后处理。",
          "**商店版本。** 2026年12月25日时 App Store 为 2.0.0，GitHub 已是 2.1.0。",
          "**macOS 版本。** 官方页面写 macOS 11 或更高，2.1.0 版本说明和 README 写 14 或更高，App Store 写 14.6。",
          "**权限。** 需要授予屏幕录制权限。"
        ]
      },
      "overview": {
        "id": "what-is-trex",
        "title": "TRex 是什么？",
        "content": [
          "**TRex 常驻菜单栏：启动截取、框选区域，识别出的文字即进入剪贴板。** 它还能读取二维码和条形码、保留历史记录，并监视文字不断变化的区域。",
          "官方页面称表格检测可导出 Markdown、CSV、TSV 或 JSON。命令行工具、URL 命令、Alfred 和 Raycast 支持自动化。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**可选免费的 GitHub 版本、Homebrew 或付费的 App Store 版本。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "GitHub",
            "获取方式": "[GitHub Releases](https://github.com/amebalabs/TRex/releases/latest)，TRex-2.1.0.zip，免费"
          },
          {
            "项目": "Homebrew",
            "获取方式": "`brew install --cask trex`"
          },
          {
            "项目": "Mac App Store",
            "获取方式": "[Mac App Store](https://apps.apple.com/us/app/trex-easy-ocr/id1554515538)，一次性 $7.99"
          },
          {
            "项目": "官方网站",
            "获取方式": "[ameba.co/trex](https://ameba.co/trex)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/amebalabs/TRex](https://github.com/amebalabs/TRex)"
          }
        ],
        "note": "官方页面称两个版本功能相同。支持 Apple 芯片和 Intel Mac。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**默认引擎是本机的 Apple Vision。** README 称 Tesseract 安装语言数据后也可离线运行。",
          "LLM OCR 可使用 OpenAI、Anthropic、Apple Intelligence，或 Ollama、LM Studio 等 OpenAI 兼容接口。远程服务商会收到你的截图并可能收费。GitHub 版本默认设置下还会自动检查更新。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "经常需要从视频、图片或锁定 PDF 中取字的 **Mac 用户**。",
          "想从命令行或启动器调用 OCR 的**脚本使用者**。",
          "**不适合 Windows、Linux，也不适合批量扫描大量 PDF。**"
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
            "主要区别": "截图工具套件；默认设置下识别出的单行文字可能被发到网上"
          },
          {
            "应用": "[Easydict](/zh/power-local-llm/easydict-review)",
            "平台": "macOS",
            "价格 / 许可证": "免费 / GPL-3.0",
            "主要区别": "带截图 OCR 的翻译和词典"
          },
          {
            "应用": "[Text Grab](/zh/power-local-llm/text-grab-review)",
            "平台": "Windows",
            "价格 / 许可证": "免费增值 / MIT",
            "主要区别": "Windows 上的屏幕 OCR 对应选择"
          }
        ],
        "note": "依据链接中的文章；未与 TRex 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "TRex 免费吗？",
            "a": "GitHub 和 Homebrew 版本免费。App Store 版本是一次性购买，用于支持开发。"
          },
          {
            "q": "支持哪些识别语言？",
            "a": "官方页面称支持 100 多种并自动识别；Apple Vision 的覆盖取决于 macOS 版本，Tesseract 可补充。"
          },
          {
            "q": "有已知问题吗？",
            "a": "未解决的反馈包括[处理缓慢](https://github.com/amebalabs/TRex/issues/115)，以及多显示器下[十字光标只出现在一块屏幕](https://github.com/amebalabs/TRex/issues/110)。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "TRex 专注于从屏幕复制文字，默认引擎下识别过程留在 Mac 上。使用语言模型的人在升级到 2.1.0 后应检查设置中显示的引擎。Windows 用户可看看 Text Grab。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Official TRex page](https://ameba.co/trex)",
          "[GitHub repository and README](https://github.com/amebalabs/TRex)",
          "[Release 2.1.0 notes](https://github.com/amebalabs/TRex/releases/tag/v2.1.0)",
          "[Mac App Store listing (US)](https://apps.apple.com/us/app/trex-easy-ocr/id1554515538)",
          "[Default preferences in the source code](https://github.com/amebalabs/TRex/blob/main/Packages/TRexCore/Sources/TRexCore/Preferences.swift)",
          "[Open issues](https://github.com/amebalabs/TRex/issues)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[eSearch 评测解读](/zh/power-local-llm/esearch-review)",
          "[Easydict 评测解读](/zh/power-local-llm/easydict-review)",
          "[Text Grab 评测解读](/zh/power-local-llm/text-grab-review)",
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
    "title": "TRex 2.1.0: متى ترسل قراءة LLM لقطاتك إلى الخارج",
    "seoTitle": "TRex 2.1.0: متى ترسل قراءة LLM لقطاتك إلى الخارج",
    "intro": "TRex تطبيق في شريط القوائم برخصة MIT ينسخ النص من كل ما يظهر على شاشة Mac. يستخدم افتراضياً Apple Vision على الجهاز، ويمكنه اختيارياً إرسال اللقطات إلى نموذج لغوي. تستند المراجعة إلى الصفحة الرسمية ومستودع GitHub وملاحظات الإصدار والشيفرة وصفحة App Store، وقُرئت في 25 ديسمبر 2026؛ لم تثبّته PromptQuorum ولم تختبره.",
    "metaDescription": "TRex أداة مجانية مفتوحة المصدر لقراءة نص الشاشة على Mac. غيّر الإصدار 2.1.0 الحالات التي تصل فيها اللقطات إلى مزود ذكاء اصطناعي خارجي.",
    "twitterDescription": "TRex أداة مجانية مفتوحة المصدر لقراءة نص الشاشة على Mac. غيّر الإصدار 2.1.0 الحالات التي تصل فيها اللقطات إلى مزود ذكاء اصطناعي خارجي.",
    "audience": "مستخدمو Mac الذين ينسخون نصاً من اللقطات ويحتاجون إلى معرفة متى تغادر الصورة جهازهم.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة trex ocr",
    "targetKeywords": [
      "مراجعة trex ocr",
      "trex mac ocr",
      "خصوصية trex",
      "trex ocr ollama",
      "تحميل trex"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**ينسخ TRex نص شاشة Mac بقراءة تعمل افتراضياً على الجهاز.** **وإذا فعّلت قراءة LLM، يرسل الإصدار 2.1.0 الصورة إلى المزود الذي ضبطته، حتى مع الكشف التلقائي عن اللغة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تبقى لقطاتي على الجهاز مع TRex؟",
        "answer": "مع محرك Apple Vision الافتراضي نعم بحسب المشروع. أما قراءة LLM والمعالجة السحابية اللاحقة فاختياريتان وترسلان اللقطة أو نصها إلى المزود المضبوط.",
        "bullets": [
          "قراءة LLM متوقفة حتى تفعّلها.",
          "تعرض Settings ثم General المحرك النشط.",
          "يمكن لنقطة وصول مثل Ollama أن تبقى محلية."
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
        "label": "ما هو TRex؟",
        "anchor": "what-is-trex"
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
            "text": "TRex أداة صغيرة لنظام Mac تحوّل منطقة محددة من الشاشة إلى نص في الحافظة."
          },
          {
            "type": "plain-terms",
            "text": "ترسم إطاراً حول نص لا يمكن تحديده فيصبح جاهزاً للصق."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 2.1.0 في 20 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "الترخيص: MIT؛ ونسخة GitHub مجانية.",
          "السعر في Mac App Store: $7.99 دفعة واحدة (المتجر الأمريكي).",
          "المحركات: Apple Vision افتراضياً، وTesseract أو نموذج لغوي خياران."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى الصفحة الرسمية والمستودع وملاحظات الإصدار والشيفرة وصفحة المتجر. لم تشغّل PromptQuorum الأداة ولم ترصد اتصالاتها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**تغيّرت قراءة LLM في 2.1.0.** تقول [ملاحظات الإصدار](https://github.com/amebalabs/TRex/releases/tag/v2.1.0) إن الصور تذهب الآن إلى مزودك مع الكشف التلقائي عن اللغة، بينما كانت الإصدارات السابقة تستخدم Apple Vision دون إعلام. أوقف المعالجة السحابية أيضاً إن أردت بقاء النص محلياً.",
          "**نسخة المتجر.** في 25 ديسمبر 2026 كان App Store يعرض 2.0.0 بينما وصل GitHub إلى 2.1.0.",
          "**إصدار macOS.** تذكر الصفحة الرسمية macOS 11 أو أحدث، وتذكر ملاحظات 2.1.0 وREADME إصدار 14 أو أحدث، ويذكر App Store 14.6.",
          "**الصلاحية.** يلزم السماح بتسجيل الشاشة."
        ]
      },
      "overview": {
        "id": "what-is-trex",
        "title": "ما هو TRex؟",
        "content": [
          "**يقيم TRex في شريط القوائم: تبدأ الالتقاط وتحدد المنطقة فيصل النص المتعرَّف عليه إلى الحافظة.** ويقرأ رموز QR والباركود، ويحفظ سجلاً، ويمكنه مراقبة منطقة يتغير نصها.",
          "وبحسب الصفحة الرسمية يصدّر كشف الجداول بصيغ Markdown أو CSV أو TSV أو JSON. وتتيح أداة سطر الأوامر وأوامر URL وAlfred وRaycast الأتمتة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**اختر نسخة GitHub المجانية أو Homebrew أو نسخة App Store المدفوعة.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "GitHub",
            "طريقة الحصول": "[GitHub Releases](https://github.com/amebalabs/TRex/releases/latest)، الملف TRex-2.1.0.zip، مجاناً"
          },
          {
            "الخيار": "Homebrew",
            "طريقة الحصول": "`brew install --cask trex`"
          },
          {
            "الخيار": "Mac App Store",
            "طريقة الحصول": "[Mac App Store](https://apps.apple.com/us/app/trex-easy-ocr/id1554515538)، $7.99 دفعة واحدة"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[ameba.co/trex](https://ameba.co/trex)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/amebalabs/TRex](https://github.com/amebalabs/TRex)"
          }
        ],
        "note": "تقول الصفحة الرسمية إن النسختين متطابقتان في الميزات. ويعمل على أجهزة Apple silicon وIntel."
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**المحرك الافتراضي هو Apple Vision على الجهاز.** ويعمل Tesseract أيضاً دون اتصال بعد تثبيت بيانات اللغة بحسب README.",
          "يمكن لقراءة LLM استخدام OpenAI أو Anthropic أو Apple Intelligence أو نقطة وصول متوافقة مع OpenAI مثل Ollama أو LM Studio. يتلقى المزود البعيد لقطتك وقد يحاسبك. كما تفحص نسخة GitHub التحديثات تلقائياً بإعداداتها الافتراضية."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو Mac** الذين يحتاجون نصاً من فيديو أو صور أو ملفات PDF مقفلة.",
          "**مستخدمو السكربتات** الذين يريدون القراءة من سطر الأوامر أو من مشغّل.",
          "**لا يناسب Windows أو Linux ولا مسح دفعات كبيرة من ملفات PDF.**"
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
            "الفرق الرئيسي": "حزمة التقاط؛ قد يُرسل سطر متعرَّف عليه إلى الإنترنت بالإعدادات الافتراضية"
          },
          {
            "التطبيق": "[Easydict](/ar/power-local-llm/easydict-review)",
            "المنصات": "macOS",
            "السعر / الترخيص": "مجاني / GPL-3.0",
            "الفرق الرئيسي": "مترجم وقاموس مع قراءة نص اللقطات"
          },
          {
            "التطبيق": "[Text Grab](/ar/power-local-llm/text-grab-review)",
            "المنصات": "Windows",
            "السعر / الترخيص": "مجاني جزئياً / MIT",
            "الفرق الرئيسي": "البديل على Windows لقراءة نص الشاشة"
          }
        ],
        "note": "استناداً إلى المقالات المرتبطة؛ لم يُختبر أي منها مقابل TRex."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل TRex مجاني؟",
            "a": "نسختا GitHub وHomebrew مجانيتان. ونسخة App Store شراء لمرة واحدة يدعم التطوير."
          },
          {
            "q": "ما اللغات التي يقرأها؟",
            "a": "تذكر الصفحة الرسمية أكثر من 100 لغة مع كشف تلقائي؛ وتغطية Apple Vision تعتمد على إصدار macOS ويضيف Tesseract غيرها."
          },
          {
            "q": "هل توجد مشكلات معروفة؟",
            "a": "تشمل البلاغات المفتوحة [بطء المعالجة](https://github.com/amebalabs/TRex/issues/115) و[اقتصار مؤشر التحديد على شاشة واحدة](https://github.com/amebalabs/TRex/issues/110) مع تعدد الشاشات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "TRex وسيلة مركزة لنسخ النص من الشاشة، ومع المحرك الافتراضي تبقى القراءة على جهاز Mac. ومن يستخدم النموذج اللغوي فليتحقق من المحرك الظاهر في الإعدادات بعد التحديث إلى 2.1.0. وعلى Windows انظر Text Grab."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Official TRex page](https://ameba.co/trex)",
          "[GitHub repository and README](https://github.com/amebalabs/TRex)",
          "[Release 2.1.0 notes](https://github.com/amebalabs/TRex/releases/tag/v2.1.0)",
          "[Mac App Store listing (US)](https://apps.apple.com/us/app/trex-easy-ocr/id1554515538)",
          "[Default preferences in the source code](https://github.com/amebalabs/TRex/blob/main/Packages/TRexCore/Sources/TRexCore/Preferences.swift)",
          "[Open issues](https://github.com/amebalabs/TRex/issues)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة eSearch](/ar/power-local-llm/esearch-review)",
          "[مراجعة Easydict](/ar/power-local-llm/easydict-review)",
          "[مراجعة Text Grab](/ar/power-local-llm/text-grab-review)",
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
    "title": "TRex 2.1.0, LLM OCR의 이미지 전송 조건이 바뀌었습니다",
    "seoTitle": "TRex 2.1.0, LLM OCR의 이미지 전송 조건이 바뀌었습니다",
    "intro": "TRex는 MIT 라이선스의 메뉴 막대 앱으로, Mac 화면에 보이는 모든 곳의 글자를 복사합니다. 기본으로는 기기 안의 Apple Vision을 쓰고 원하면 캡처를 언어 모델로 보낼 수 있습니다. 이 글은 2026년 12월 25일에 확인한 공식 페이지, GitHub 저장소, 릴리스 노트, 소스 코드, App Store 등록 정보를 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Mac용 무료 오픈 소스 화면 OCR 도구 TRex를 정리했습니다. 2.1.0에서 캡처가 AI 업체로 전송되는 조건이 바뀌었고, 스토어 버전은 뒤처져 있었습니다.",
    "twitterDescription": "Mac용 무료 오픈 소스 화면 OCR 도구 TRex를 정리했습니다. 2.1.0에서 캡처가 AI 업체로 전송되는 조건이 바뀌었고, 스토어 버전은 뒤처져 있었습니다.",
    "audience": "캡처에서 글자를 복사하면서 이미지가 언제 컴퓨터를 벗어나는지 알아야 하는 Mac 사용자에게 맞습니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "trex ocr 리뷰",
    "targetKeywords": [
      "trex ocr 리뷰",
      "trex mac ocr",
      "trex 개인정보",
      "trex ocr ollama",
      "trex 다운로드"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Intel Mac"
    ],
    "leadAnswerBlock": "**TRex는 기본적으로 기기에서 동작하는 OCR로 Mac 화면의 글자를 복사합니다.** **LLM OCR을 켜면 2.1.0 버전은 자동 언어 감지를 쓸 때도 설정한 업체로 이미지를 보냅니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "TRex를 쓰면 캡처가 Mac에 남습니까?",
        "answer": "기본 엔진인 Apple Vision이라면 그렇다고 프로젝트는 설명합니다. LLM OCR과 클라우드 후처리는 선택 사항이며 캡처나 글자를 설정한 업체로 보냅니다.",
        "bullets": [
          "LLM OCR은 켜기 전까지 꺼져 있습니다.",
          "Settings, General에서 현재 엔진을 확인합니다.",
          "Ollama 같은 자체 엔드포인트는 로컬로 둘 수 있습니다."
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
        "label": "TRex란 무엇입니까?",
        "anchor": "what-is-trex"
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
            "text": "TRex는 선택한 화면 영역을 글자로 바꿔 클립보드에 넣는 작은 Mac 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "선택할 수 없는 글자를 상자로 감싸면 바로 붙여 넣을 수 있습니다."
          }
        ],
        "items": [
          "유지 관리: 2.1.0은 2026년 12월 20일에 나와 방치 경고 대상이 아닙니다.",
          "라이선스: MIT. GitHub 빌드는 무료입니다.",
          "Mac App Store 가격: ₩12,000 일회 구매(한국 스토어).",
          "엔진: 기본은 Apple Vision이며 Tesseract나 언어 모델을 선택할 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "공식 페이지, 저장소, 릴리스 노트, 소스 코드, 스토어 정보를 바탕으로 합니다. PromptQuorum은 TRex를 실행하거나 통신을 관찰하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**2.1.0에서 LLM OCR이 바뀌었습니다.** [릴리스 노트](https://github.com/amebalabs/TRex/releases/tag/v2.1.0)에 따르면 자동 언어 감지에서도 이제 이미지가 업체로 전송되며, 이전 버전은 이 경우 알리지 않고 Apple Vision을 썼습니다. 글자를 기기에 남기려면 클라우드 후처리도 끄십시오.",
          "**스토어 버전.** 2026년 12월 25일 기준 App Store는 2.0.0, GitHub는 2.1.0이었습니다.",
          "**macOS 버전.** 공식 페이지는 macOS 11 이상, 2.1.0 릴리스 노트와 README는 14 이상, App Store는 14.6으로 적습니다.",
          "**권한.** 화면 녹화 권한이 필요합니다."
        ]
      },
      "overview": {
        "id": "what-is-trex",
        "title": "TRex란 무엇입니까?",
        "content": [
          "**TRex는 메뉴 막대에서 캡처를 시작해 영역을 고르면 인식한 글자가 클립보드에 들어갑니다.** QR 코드와 바코드도 읽고 기록을 남기며 글자가 바뀌는 영역을 감시할 수 있습니다.",
          "공식 페이지에 따르면 표 감지는 Markdown, CSV, TSV, JSON으로 내보냅니다. 명령줄 도구, URL 명령, Alfred, Raycast로 자동화할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**무료 GitHub 빌드, Homebrew, 유료 App Store 버전 중에서 고릅니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "GitHub",
            "받는 방법": "[GitHub Releases](https://github.com/amebalabs/TRex/releases/latest)의 TRex-2.1.0.zip, 무료"
          },
          {
            "항목": "Homebrew",
            "받는 방법": "`brew install --cask trex`"
          },
          {
            "항목": "Mac App Store",
            "받는 방법": "[Mac App Store](https://apps.apple.com/kr/app/trex-easy-ocr/id1554515538), ₩12,000 일회 구매"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[ameba.co/trex](https://ameba.co/trex)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/amebalabs/TRex](https://github.com/amebalabs/TRex)"
          }
        ],
        "note": "공식 페이지는 두 버전의 기능이 같다고 합니다. Apple silicon과 Intel Mac에서 실행됩니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**기본 엔진은 기기 안의 Apple Vision입니다.** README에 따르면 Tesseract도 언어 데이터를 설치하면 오프라인으로 동작합니다.",
          "LLM OCR은 OpenAI, Anthropic, Apple Intelligence 또는 Ollama, LM Studio 같은 OpenAI 호환 엔드포인트를 쓸 수 있습니다. 외부 업체는 캡처를 받으며 요금을 청구할 수 있습니다. GitHub 빌드는 기본 설정에서 업데이트도 자동 확인합니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "영상, 이미지, 잠긴 PDF에서 글자가 자주 필요한 **Mac 사용자**.",
          "명령줄이나 런처에서 OCR을 쓰려는 **스크립트 사용자**.",
          "**Windows·Linux 사용자나 대량 PDF 스캔에는 맞지 않습니다.**"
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
            "주요 차이점": "캡처 도구 모음. 기본 설정에서는 인식한 한 줄이 온라인으로 갈 수 있음"
          },
          {
            "앱": "[Easydict](/ko/power-local-llm/easydict-review)",
            "플랫폼": "macOS",
            "가격 / 라이선스": "무료 / GPL-3.0",
            "주요 차이점": "화면 OCR이 있는 번역기·사전"
          },
          {
            "앱": "[Text Grab](/ko/power-local-llm/text-grab-review)",
            "플랫폼": "Windows",
            "가격 / 라이선스": "부분 유료 / MIT",
            "주요 차이점": "화면 OCR의 Windows 대응 도구"
          }
        ],
        "note": "연결된 글을 바탕으로 했으며 TRex와 비교 테스트한 적은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "TRex는 무료입니까?",
            "a": "GitHub와 Homebrew 빌드는 무료입니다. App Store 버전은 개발을 후원하는 일회 구매입니다."
          },
          {
            "q": "어떤 언어를 인식합니까?",
            "a": "공식 페이지는 자동 감지를 포함해 100개 이상이라고 합니다. Apple Vision 지원 범위는 macOS에 따라 다르고 Tesseract로 더할 수 있습니다."
          },
          {
            "q": "알려진 문제가 있습니까?",
            "a": "[처리 속도 저하](https://github.com/amebalabs/TRex/issues/115)와 다중 모니터에서 [십자 커서가 한 화면에만 표시되는 문제](https://github.com/amebalabs/TRex/issues/110)가 열려 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "TRex는 화면의 글자를 복사하는 데 집중한 도구이며 기본 엔진이면 인식이 Mac 안에서 끝납니다. 언어 모델을 쓴다면 2.1.0으로 올린 뒤 설정에 표시되는 엔진을 확인하십시오. Windows라면 Text Grab을 살펴보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Official TRex page](https://ameba.co/trex)",
          "[GitHub repository and README](https://github.com/amebalabs/TRex)",
          "[Release 2.1.0 notes](https://github.com/amebalabs/TRex/releases/tag/v2.1.0)",
          "[Mac App Store listing (US)](https://apps.apple.com/us/app/trex-easy-ocr/id1554515538)",
          "[Default preferences in the source code](https://github.com/amebalabs/TRex/blob/main/Packages/TRexCore/Sources/TRexCore/Preferences.swift)",
          "[Open issues](https://github.com/amebalabs/TRex/issues)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[eSearch 리뷰](/ko/power-local-llm/esearch-review)",
          "[Easydict 리뷰](/ko/power-local-llm/easydict-review)",
          "[Text Grab 리뷰](/ko/power-local-llm/text-grab-review)",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
