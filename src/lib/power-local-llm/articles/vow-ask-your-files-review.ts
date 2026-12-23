// Vow Ask Your Files Review: closed-source Windows document search with cited passages (XTO Pty Ltd, Sydney)
// Slug: vow-ask-your-files-review
// Facts read 2026-12-21 from vowapps.com (product, download, privacy, terms, about pages). Maker emailed 2026-12-21 and offered a free key; not used.
// Not hands-on tested, no network capture.
// 2026-12-22: maker reply applied (facts confirmed, .msg/.eml email search, any number of folders, fromTheMaker section); founder-reviewed.
// Companion to: ai-notebook-review, anythingllm-review

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/vow-ask-your-files-review-hero-en.webp",
    "title": "Vow Ask Your Files Review: Local Document Search for Windows",
    "seoTitle": "Vow Ask Your Files Review: Local Document Q&A App",
    "intro": "**Vow Ask Your Files is a closed-source Windows app that searches a folder of your documents and shows the passage and file behind each answer.** This review covers what it does, what the free tier limits, what leaves your PC and how it compares.",
    "metaDescription": "Vow Ask Your Files answers questions from a folder on a Windows PC and cites the file and passage. Free tier, one-time Unlimited price and limits.",
    "twitterDescription": "Vow Ask Your Files review: Windows document search with cited passages. Sources checked, not hands-on tested.",
    "audience": "Windows users who want to find answers in their own files with a visible source, without setting up a model server first.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vow ask your files review",
    "targetKeywords": [
      "vow ask your files review",
      "vow ask your files",
      "offline document search windows",
      "chat with documents offline",
      "notebooklm alternative windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vow Ask Your Files is a Windows app from XTO Pty Ltd (Sydney) that answers questions from a folder of documents and quotes the passage with its file name and page.** By default it retrieves and quotes; written answers need the paid tier and your own Ollama install. This review is based on the vendor's pages, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Vow Ask Your Files run without the internet?",
        "answer": "The vendor says search works fully offline and documents stay on the PC. Its privacy policy also says the app may contact a licence server with an anonymous PC identifier.",
        "bullets": [
          "Free: one folder, 20 questions a day.",
          "Unlimited: $9.95 once, for up to 2 PCs.",
          "Windows 10 (1809 or later) and Windows 11, 64-bit."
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
        "label": "Get the App",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-it-does"
      },
      {
        "label": "Free and Unlimited",
        "anchor": "free-and-unlimited"
      },
      {
        "label": "Privacy and Network",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "From the Maker",
        "anchor": "from-the-maker"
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
            "text": "Vow Ask Your Files is a Windows search and question tool for your own document folder."
          },
          {
            "type": "plain-terms",
            "text": "You pick a folder, ask a question, and get a quoted sentence with the file and page it came from."
          }
        ],
        "items": [
          "Search combines keywords with meaning-based matching, then re-ranks the results.",
          "Both search models ship inside the installer and run on the CPU.",
          "The free tier allows one folder and 20 questions a day.",
          "Email search, OCR, exports and Ollama-written answers need Unlimited.",
          "The source code is not public."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Vow Ask Your Files",
        "content": [
          "**Download the installer or the portable zip from the vendor's website.** No account is needed. The vendor's download page says Windows SmartScreen may warn about the new download."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[vowapps.com](https://vowapps.com/ask-your-files)"
          },
          {
            "Item": "Windows installer",
            "Link": "[Download page](https://vowapps.com/download/ask-your-files) (`Setup.exe`)"
          },
          {
            "Item": "Portable version",
            "Link": "[Download page](https://vowapps.com/download/ask-your-files) (`.zip`)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[vowapps.com/privacy](https://vowapps.com/privacy)"
          },
          {
            "Item": "Terms",
            "Link": "[vowapps.com/terms](https://vowapps.com/terms)"
          }
        ],
        "note": "The installer is listed at 117 MB and the portable zip at 147 MB. It installs per user, without administrator rights."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Vow Ask Your Files"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Vow Ask Your Files": "1.0.0 (November 7, 2026)"
          },
          {
            "Attribute": "Last updated",
            "Vow Ask Your Files": "November 7, 2026"
          },
          {
            "Attribute": "Licence",
            "Vow Ask Your Files": "Proprietary, closed source"
          },
          {
            "Attribute": "Platform",
            "Vow Ask Your Files": "Windows 10 / 11, 64-bit"
          },
          {
            "Attribute": "Runs models itself",
            "Vow Ask Your Files": "Search models only"
          },
          {
            "Attribute": "Written answers",
            "Vow Ask Your Files": "Optional, via Ollama (Unlimited)"
          },
          {
            "Attribute": "Cited passages",
            "Vow Ask Your Files": "Yes, with file and page"
          },
          {
            "Attribute": "Interface language",
            "Vow Ask Your Files": "English"
          },
          {
            "Attribute": "Price",
            "Vow Ask Your Files": "Free tier; $9.95 once"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "What Vow Ask Your Files Does",
        "content": [
          "**The app indexes a folder, including subfolders, and answers each question with a sentence quoted from your files.** The answer card names the file and the page, slide, sheet or line, rates the match, and can show the passage in context. The vendor says the app states that it is not sure when nothing matches.",
          "The listed formats include PDF, Word, Excel, PowerPoint, OpenDocument, RTF, plain text, Markdown, CSV, JSON, code, HTML, EPUB and files inside zip archives. Unlimited adds email search (.msg, .eml and mbox files, per the maker) and text recognition for scans and photos through Windows' own OCR.",
          "Retrieval uses keyword search plus the bge-small-en-v1.5 embedding model and a MiniLM re-ranker. The vendor notes that the meaning-based models are trained on English, while keyword search works in any language."
        ]
      },
      "details": {
        "id": "free-and-unlimited",
        "title": "Free Tier and Unlimited",
        "columns": [
          "Feature",
          "Free",
          "Unlimited"
        ],
        "rows": [
          {
            "Feature": "Price",
            "Free": "$0",
            "Unlimited": "$9.95 once"
          },
          {
            "Feature": "Folders",
            "Free": "One",
            "Unlimited": "Any number"
          },
          {
            "Feature": "Questions",
            "Free": "20 per day",
            "Unlimited": "No daily limit"
          },
          {
            "Feature": "Email search",
            "Free": "No",
            "Unlimited": "Yes"
          },
          {
            "Feature": "OCR for scans",
            "Free": "No",
            "Unlimited": "Yes"
          },
          {
            "Feature": "Answer export",
            "Free": "No",
            "Unlimited": "Yes"
          },
          {
            "Feature": "Ollama answers",
            "Free": "No",
            "Unlimited": "Yes"
          }
        ],
        "note": "The daily count resets at midnight, and repeating a question the same day does not count again. The terms cover up to 2 PCs per licence and say updates are included. The free tier is for personal use. Prices are the vendor's US dollar prices, read December 21, 2026."
      },
      "maintenance": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**The vendor states that your documents never leave the PC.** PromptQuorum did not inspect the app's network traffic."
        ],
        "items": [
          "The privacy policy says the app may contact [license.xto.au](https://license.xto.au) with an anonymous identifier of your PC to check the daily allowance and to activate Unlimited.",
          "For Unlimited, the policy lists the licence key, your email address and the activated PCs as stored records. Card payments go through Stripe.",
          "Written answers use an Ollama installation you set up yourself. The vendor says the app never downloads a model itself."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vow Ask Your Files vs. Alternatives",
        "content": [
          "These document apps are also listed in the directory."
        ],
        "columns": [
          "App",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "App": "Vow Ask Your Files",
            "Pick it when": "You want quoted passages on Windows without setting up a model",
            "Price": "Free tier; $9.95 once"
          },
          {
            "App": "[AI Notebook](/power-local-llm/ai-notebook-review)",
            "Pick it when": "You want a free, open-source notebook and will run Ollama",
            "Price": "Free"
          },
          {
            "App": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You want a configurable open-source document chat",
            "Price": "Free"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "From the Maker",
        "content": [
          "Danny of Vow Apps replied to this review and said the facts match what the vendor publishes. His two additions are applied: Unlimited email search covers .msg and .eml files as well as mbox, and Unlimited allows any number of folders. The note below is the maker’s own words, not PromptQuorum’s independent assessment. For what the app may send over the network, see the privacy section above.",
          "“Why we built it: ordinary search tells you which files contain a word, and you still open twenty of them to find the one sentence you need. Cloud AI chat will answer, but only after your contracts and reports are uploaded to someone else’s servers. We wanted the answer and its page, with nothing leaving the PC and no multi-gigabyte model or graphics card needed.”",
          "“Who it’s for: anyone with a folder of documents they need answers from, such as leases, manuals, policies and reports. It suits people who can’t or won’t upload files, like lawyers, consultants, researchers and students.”",
          "“What it does best: every answer is a real sentence from your own files, with the file and page, and it says it isn’t sure rather than inventing something. It runs on an ordinary PC’s processor and only re-reads files that changed.”"
        ],
        "note": "— Danny, maker of Vow Ask Your Files"
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Vow Ask Your Files free?",
            "a": "There is a free tier with one folder and 20 questions a day. Unlimited costs $9.95 once."
          },
          {
            "q": "Do I need Ollama?",
            "a": "No for search and quoted answers. Yes for written local AI answers, which are part of Unlimited."
          },
          {
            "q": "Is it open source?",
            "a": "No. The vendor offers it under its own terms and publishes no source code."
          },
          {
            "q": "Does it work with documents in other languages?",
            "a": "The vendor says keyword search works in any language. The meaning-based models are trained on English, and the interface is in English."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Vow Ask Your Files is a narrow tool: find a passage in your own files and see where it came from, with the search models included in the installer. The free allowance is enough to check it against your own documents.",
          "The reservations: the source is closed, the product is young at version 1.0.0, meaning-based search is English-trained, and the vendor lists Windows only. PromptQuorum has not tested the app, so answer quality and speed are unverified."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Vow Ask Your Files](https://vowapps.com/ask-your-files) — product page, features, formats, price, version and release date.",
          "[Privacy policy](https://vowapps.com/privacy) — local processing and the licence server.",
          "[Terms](https://vowapps.com/terms) — licence scope, 2 PC limit and updates.",
          "[Download page](https://vowapps.com/download/ask-your-files) — installer files and the SmartScreen note."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[AI Notebook Review](/power-local-llm/ai-notebook-review) — free open-source notebook with cited answers.",
          "[AnythingLLM Review](/power-local-llm/anythingllm-review) — document chat with a built-in vector store.",
          "[Knowledge and Retrieval Apps Compared](/power-local-llm/local-llm-knowledge-retrieval-compared) — document chat and search tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/vow-ask-your-files-review-hero-de.webp",
    "title": "Vow Ask Your Files im Test-Überblick: Lokale Dokumentsuche für Windows",
    "seoTitle": "Vow Ask Your Files: Lokale Dokumentsuche im Check",
    "intro": "**Vow Ask Your Files ist eine Closed-Source-App für Windows, die einen Dokumentenordner durchsucht und zu jeder Antwort Textstelle und Datei anzeigt.** Dieser Überblick zeigt Funktionen, Grenzen der Gratisstufe, was den PC verlässt und wie die App im Vergleich dasteht.",
    "metaDescription": "Vow Ask Your Files beantwortet Fragen aus einem Ordner auf dem Windows-PC und nennt Datei und Textstelle. Gratisstufe, Einmalpreis und Grenzen.",
    "twitterDescription": "Vow Ask Your Files: Dokumentsuche für Windows mit zitierten Textstellen. Quellen geprüft, nicht selbst getestet.",
    "audience": "Windows-Nutzer, die Antworten in eigenen Dateien mit sichtbarer Quelle finden möchten, ohne zuerst einen Modellserver einzurichten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vow ask your files review",
    "targetKeywords": [
      "vow ask your files review",
      "vow ask your files",
      "offline document search windows",
      "chat with documents offline",
      "notebooklm alternative windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vow Ask Your Files ist eine Windows-App der XTO Pty Ltd (Sydney), die Fragen aus einem Dokumentenordner beantwortet und die Textstelle mit Dateiname und Seite zitiert.** Standardmäßig sucht und zitiert sie; ausformulierte Antworten erfordern die Bezahlstufe und eine eigene Ollama-Installation. Grundlage sind die Seiten des Anbieters, kein eigener Praxistest.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Vow Ask Your Files ohne Internet?",
        "answer": "Laut Anbieter funktioniert die Suche vollständig offline und Dokumente bleiben auf dem PC. Die Datenschutzerklärung sagt auch, dass die App einen Lizenzserver mit einer anonymen PC-Kennung kontaktieren kann.",
        "bullets": [
          "Gratis: ein Ordner, 20 Fragen pro Tag.",
          "Unlimited: einmalig 9,95 US$, für bis zu 2 PCs.",
          "Windows 10 (ab 1809) und Windows 11, 64 Bit."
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
        "label": "App herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-it-does"
      },
      {
        "label": "Gratis und Unlimited",
        "anchor": "free-and-unlimited"
      },
      {
        "label": "Datenschutz und Netzwerk",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Vom Entwickler",
        "anchor": "from-the-maker"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Vow Ask Your Files ist ein Such- und Fragewerkzeug für den eigenen Dokumentenordner unter Windows."
          },
          {
            "type": "plain-terms",
            "text": "Sie wählen einen Ordner, stellen eine Frage und erhalten einen zitierten Satz mit Datei und Seite."
          }
        ],
        "items": [
          "Die Suche verbindet Stichwörter mit Bedeutungssuche und sortiert die Treffer neu.",
          "Beide Suchmodelle stecken im Installationspaket und laufen auf der CPU.",
          "Die Gratisstufe erlaubt einen Ordner und 20 Fragen pro Tag.",
          "E-Mail-Suche, OCR, Export und Antworten über Ollama erfordern Unlimited.",
          "Der Quellcode ist nicht öffentlich."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Vow Ask Your Files herunterladen",
        "content": [
          "**Laden Sie das Installationsprogramm oder die portable ZIP-Datei von der Website des Anbieters.** Ein Konto ist nicht nötig. Laut Download-Seite kann Windows SmartScreen beim neuen Download warnen."
        ],
        "columns": [
          "Element",
          "Link"
        ],
        "rows": [
          {
            "Element": "Website",
            "Link": "[vowapps.com](https://vowapps.com/ask-your-files)"
          },
          {
            "Element": "Windows-Installer",
            "Link": "[Download-Seite](https://vowapps.com/download/ask-your-files) (`Setup.exe`)"
          },
          {
            "Element": "Portable Version",
            "Link": "[Download-Seite](https://vowapps.com/download/ask-your-files) (`.zip`)"
          },
          {
            "Element": "Datenschutzerklärung",
            "Link": "[vowapps.com/privacy](https://vowapps.com/privacy)"
          },
          {
            "Element": "Nutzungsbedingungen",
            "Link": "[vowapps.com/terms](https://vowapps.com/terms)"
          }
        ],
        "note": "Der Installer wird mit 117 MB angegeben, die portable ZIP-Datei mit 147 MB. Die Installation erfolgt pro Benutzer ohne Administratorrechte."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Vow Ask Your Files"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Vow Ask Your Files": "1.0.0 (7. November 2026)"
          },
          {
            "Merkmal": "Letztes Update",
            "Vow Ask Your Files": "7. November 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Vow Ask Your Files": "Proprietär, Closed Source"
          },
          {
            "Merkmal": "Plattform",
            "Vow Ask Your Files": "Windows 10 / 11, 64 Bit"
          },
          {
            "Merkmal": "Eigene Modelle",
            "Vow Ask Your Files": "Nur Suchmodelle"
          },
          {
            "Merkmal": "Ausformulierte Antworten",
            "Vow Ask Your Files": "Optional über Ollama (Unlimited)"
          },
          {
            "Merkmal": "Zitierte Textstellen",
            "Vow Ask Your Files": "Ja, mit Datei und Seite"
          },
          {
            "Merkmal": "Oberflächensprache",
            "Vow Ask Your Files": "Englisch"
          },
          {
            "Merkmal": "Preis",
            "Vow Ask Your Files": "Gratisstufe; einmalig 9,95 US$"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Was Vow Ask Your Files macht",
        "content": [
          "**Die App indexiert einen Ordner samt Unterordnern und beantwortet Fragen mit einem Satz aus Ihren Dateien.** Die Antwortkarte nennt Datei sowie Seite, Folie, Blatt oder Zeile, bewertet die Übereinstimmung und zeigt die Stelle im Zusammenhang. Laut Anbieter meldet die App Unsicherheit, wenn nichts passt.",
          "Zu den genannten Formaten zählen PDF, Word, Excel, PowerPoint, OpenDocument, RTF, Text, Markdown, CSV, JSON, Code, HTML, EPUB und Dateien in ZIP-Archiven. Unlimited ergänzt die E-Mail-Suche (.msg-, .eml- und mbox-Dateien, laut Hersteller) sowie Texterkennung für Scans und Fotos über die OCR von Windows.",
          "Die Suche nutzt Stichwörter, das Embedding-Modell bge-small-en-v1.5 und einen MiniLM-Re-Ranker. Der Anbieter weist darauf hin, dass die Bedeutungsmodelle auf Englisch trainiert sind, während die Stichwortsuche in jeder Sprache funktioniert."
        ]
      },
      "details": {
        "id": "free-and-unlimited",
        "title": "Gratisstufe und Unlimited",
        "columns": [
          "Funktion",
          "Gratis",
          "Unlimited"
        ],
        "rows": [
          {
            "Funktion": "Preis",
            "Gratis": "0 US$",
            "Unlimited": "9,95 US$ einmalig"
          },
          {
            "Funktion": "Ordner",
            "Gratis": "Einer",
            "Unlimited": "Beliebig viele"
          },
          {
            "Funktion": "Fragen",
            "Gratis": "20 pro Tag",
            "Unlimited": "Kein Tageslimit"
          },
          {
            "Funktion": "E-Mail-Suche",
            "Gratis": "Nein",
            "Unlimited": "Ja"
          },
          {
            "Funktion": "OCR für Scans",
            "Gratis": "Nein",
            "Unlimited": "Ja"
          },
          {
            "Funktion": "Antwortexport",
            "Gratis": "Nein",
            "Unlimited": "Ja"
          },
          {
            "Funktion": "Antworten über Ollama",
            "Gratis": "Nein",
            "Unlimited": "Ja"
          }
        ],
        "note": "Der Tageszähler wird um Mitternacht zurückgesetzt; dieselbe Frage am selben Tag zählt nicht erneut. Laut Bedingungen gilt eine Lizenz für bis zu 2 PCs und enthält Updates. Die Gratisstufe ist für die private Nutzung. Preise laut Anbieter in US-Dollar, gelesen am 21. Dezember 2026."
      },
      "maintenance": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerkzugriffe",
        "content": [
          "**Laut Anbieter verlassen Ihre Dokumente den PC nicht.** PromptQuorum hat den Netzwerkverkehr der App nicht untersucht."
        ],
        "items": [
          "Laut Datenschutzerklärung kann die App [license.xto.au](https://license.xto.au) mit einer anonymen PC-Kennung kontaktieren, um das Tageskontingent zu prüfen und Unlimited zu aktivieren.",
          "Für Unlimited nennt die Erklärung Lizenzschlüssel, E-Mail-Adresse und aktivierte PCs als gespeicherte Daten. Kartenzahlungen laufen über Stripe.",
          "Ausformulierte Antworten nutzen eine selbst eingerichtete Ollama-Installation. Laut Anbieter lädt die App selbst kein Modell herunter."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vow Ask Your Files und Alternativen",
        "content": [
          "Diese Dokument-Apps stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "App",
          "Passt, wenn",
          "Preis"
        ],
        "rows": [
          {
            "App": "Vow Ask Your Files",
            "Passt, wenn": "Sie unter Windows zitierte Stellen ohne Modell-Einrichtung wollen",
            "Preis": "Gratisstufe; 9,95 US$"
          },
          {
            "App": "[AI Notebook](/de/power-local-llm/ai-notebook-review)",
            "Passt, wenn": "Sie ein freies Open-Source-Notizbuch wollen und Ollama nutzen",
            "Preis": "Kostenlos"
          },
          {
            "App": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Passt, wenn": "Sie einen konfigurierbaren Open-Source-Dokumentenchat wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Vom Entwickler",
        "content": [
          "Danny von Vow Apps hat auf diese Übersicht geantwortet und gesagt, dass die Fakten mit dem übereinstimmen, was der Hersteller veröffentlicht. Seine beiden Ergänzungen sind eingearbeitet: Die E-Mail-Suche in Unlimited umfasst .msg- und .eml-Dateien sowie mbox, und Unlimited erlaubt beliebig viele Ordner. Die folgende Notiz gibt die Worte des Herstellers wieder, keine unabhängige Bewertung von PromptQuorum. Was die App über das Netzwerk senden kann, steht im Abschnitt zum Datenschutz weiter oben.",
          "„Warum wir sie gebaut haben: Die normale Suche sagt Ihnen, welche Dateien ein Wort enthalten, und Sie öffnen trotzdem zwanzig davon, um den einen Satz zu finden, den Sie brauchen. Ein Cloud-KI-Chat antwortet zwar, aber erst, nachdem Ihre Verträge und Berichte auf fremde Server hochgeladen wurden. Wir wollten die Antwort samt Seite, ohne dass etwas den PC verlässt und ohne ein mehrere Gigabyte großes Modell oder eine Grafikkarte.“",
          "„Für wen sie ist: für alle mit einem Ordner voller Dokumente, aus dem sie Antworten brauchen, etwa Mietverträge, Handbücher, Richtlinien und Berichte. Sie eignet sich für Menschen, die Dateien nicht hochladen können oder wollen, wie Anwälte, Berater, Forschende und Studierende.“",
          "„Was sie am besten kann: Jede Antwort ist ein echter Satz aus Ihren eigenen Dateien, mit Datei und Seite, und die App sagt, wenn sie sich nicht sicher ist, statt etwas zu erfinden. Sie läuft auf dem Prozessor eines gewöhnlichen PCs und liest nur Dateien erneut ein, die sich geändert haben.“"
        ],
        "note": "— Danny, Entwickler von Vow Ask Your Files"
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Vow Ask Your Files kostenlos?",
            "a": "Es gibt eine Gratisstufe mit einem Ordner und 20 Fragen pro Tag. Unlimited kostet einmalig 9,95 US$."
          },
          {
            "q": "Brauche ich Ollama?",
            "a": "Für Suche und zitierte Antworten nicht. Für ausformulierte lokale KI-Antworten, Teil von Unlimited, ja."
          },
          {
            "q": "Ist die App Open Source?",
            "a": "Nein. Der Anbieter vertreibt sie unter eigenen Bedingungen und veröffentlicht keinen Quellcode."
          },
          {
            "q": "Funktioniert sie mit deutschen Dokumenten?",
            "a": "Laut Anbieter funktioniert die Stichwortsuche in jeder Sprache. Die Bedeutungsmodelle sind auf Englisch trainiert und die Oberfläche ist englisch."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Vow Ask Your Files ist ein eng gefasstes Werkzeug: eine Textstelle in eigenen Dateien finden und ihre Herkunft sehen, mit Suchmodellen im Installationspaket. Das Gratiskontingent reicht, um die App mit eigenen Dokumenten zu prüfen.",
          "Die Einschränkungen: Der Code ist geschlossen, das Produkt ist mit Version 1.0.0 noch jung, die Bedeutungssuche ist englisch trainiert und der Anbieter nennt nur Windows. PromptQuorum hat die App nicht getestet; Antwortqualität und Tempo sind ungeprüft."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Vow Ask Your Files](https://vowapps.com/ask-your-files) — Produktseite, Funktionen, Formate, Preis, Version und Datum.",
          "[Datenschutzerklärung](https://vowapps.com/privacy) — lokale Verarbeitung und Lizenzserver.",
          "[Nutzungsbedingungen](https://vowapps.com/terms) — Lizenzumfang, Grenze von 2 PCs und Updates.",
          "[Download-Seite](https://vowapps.com/download/ask-your-files) — Installationsdateien und Hinweis zu SmartScreen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[AI Notebook im Überblick](/de/power-local-llm/ai-notebook-review) — freies Open-Source-Notizbuch mit zitierten Antworten.",
          "[AnythingLLM im Überblick](/de/power-local-llm/anythingllm-review) — Dokumentenchat mit integriertem Vektorspeicher.",
          "[Wissens- und Retrieval-Apps im Vergleich](/de/power-local-llm/local-llm-knowledge-retrieval-compared) — Dokumentenchat und Suche nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/vow-ask-your-files-review-hero-es.webp",
    "title": "Reseña de Vow Ask Your Files: búsqueda local de documentos en Windows",
    "seoTitle": "Vow Ask Your Files: reseña de búsqueda local en PC",
    "intro": "**Vow Ask Your Files es una app de Windows de código cerrado que busca en una carpeta de documentos y muestra el fragmento y el archivo de cada respuesta.** Esta reseña explica qué hace, qué limita el plan gratis, qué sale de tu PC y cómo se compara.",
    "metaDescription": "Vow Ask Your Files responde preguntas desde una carpeta en tu PC con Windows y cita archivo y fragmento. Plan gratis, pago único y límites claros.",
    "twitterDescription": "Reseña de Vow Ask Your Files: búsqueda de documentos en Windows con citas. Fuentes revisadas, sin prueba práctica.",
    "audience": "Usuarios de Windows que quieren respuestas de sus propios archivos con la fuente visible, sin montar antes un servidor de modelos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vow ask your files review",
    "targetKeywords": [
      "vow ask your files review",
      "vow ask your files",
      "offline document search windows",
      "chat with documents offline",
      "notebooklm alternative windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vow Ask Your Files es una app de Windows de XTO Pty Ltd (Sídney) que responde preguntas desde una carpeta de documentos y cita el fragmento con su archivo y página.** Por defecto busca y cita; las respuestas redactadas requieren el plan de pago y tu propia instalación de Ollama. Esta reseña se basa en las páginas del proveedor, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Vow Ask Your Files sin internet?",
        "answer": "Según el proveedor, la búsqueda funciona sin conexión y los documentos no salen del PC. Su política de privacidad también indica que la app puede contactar con un servidor de licencias con un identificador anónimo del equipo.",
        "bullets": [
          "Gratis: una carpeta y 20 preguntas al día.",
          "Unlimited: 9,95 US$ una sola vez, hasta 2 PC.",
          "Windows 10 (1809 o posterior) y Windows 11 de 64 bits."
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
        "label": "Descargar la app",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-it-does"
      },
      {
        "label": "Gratis y Unlimited",
        "anchor": "free-and-unlimited"
      },
      {
        "label": "Privacidad y red",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Del creador",
        "anchor": "from-the-maker"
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Vow Ask Your Files es una herramienta de Windows para buscar y preguntar en tu propia carpeta de documentos."
          },
          {
            "type": "plain-terms",
            "text": "Eliges una carpeta, haces una pregunta y recibes una frase citada con su archivo y página."
          }
        ],
        "items": [
          "La búsqueda combina palabras clave y significado, y reordena los resultados.",
          "Los dos modelos de búsqueda vienen en el instalador y usan la CPU.",
          "El plan gratis permite una carpeta y 20 preguntas al día.",
          "La búsqueda de correo, el OCR, la exportación y las respuestas con Ollama requieren Unlimited.",
          "El código fuente no es público."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar Vow Ask Your Files",
        "content": [
          "**Descarga el instalador o el zip portátil desde el sitio del proveedor.** No hace falta cuenta. La página de descarga avisa de que Windows SmartScreen puede advertir sobre la descarga nueva."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[vowapps.com](https://vowapps.com/ask-your-files)"
          },
          {
            "Elemento": "Instalador de Windows",
            "Enlace": "[Página de descarga](https://vowapps.com/download/ask-your-files) (`Setup.exe`)"
          },
          {
            "Elemento": "Versión portátil",
            "Enlace": "[Página de descarga](https://vowapps.com/download/ask-your-files) (`.zip`)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[vowapps.com/privacy](https://vowapps.com/privacy)"
          },
          {
            "Elemento": "Condiciones",
            "Enlace": "[vowapps.com/terms](https://vowapps.com/terms)"
          }
        ],
        "note": "El instalador figura con 117 MB y el zip portátil con 147 MB. Se instala por usuario, sin permisos de administrador."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Vow Ask Your Files"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Vow Ask Your Files": "1.0.0 (7 de noviembre de 2026)"
          },
          {
            "Atributo": "Última actualización",
            "Vow Ask Your Files": "7 de noviembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Vow Ask Your Files": "Propietaria, código cerrado"
          },
          {
            "Atributo": "Plataforma",
            "Vow Ask Your Files": "Windows 10 / 11, 64 bits"
          },
          {
            "Atributo": "Modelos incluidos",
            "Vow Ask Your Files": "Solo de búsqueda"
          },
          {
            "Atributo": "Respuestas redactadas",
            "Vow Ask Your Files": "Opcional, con Ollama (Unlimited)"
          },
          {
            "Atributo": "Citas",
            "Vow Ask Your Files": "Sí, con archivo y página"
          },
          {
            "Atributo": "Idioma de la interfaz",
            "Vow Ask Your Files": "Inglés"
          },
          {
            "Atributo": "Precio",
            "Vow Ask Your Files": "Plan gratis; 9,95 US$ una vez"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Qué hace Vow Ask Your Files",
        "content": [
          "**La app indexa una carpeta con sus subcarpetas y responde con una frase citada de tus archivos.** La tarjeta indica el archivo y la página, diapositiva, hoja o línea, valora la coincidencia y muestra el fragmento en contexto. Según el proveedor, la app avisa de que no está segura si nada coincide.",
          "Entre los formatos figuran PDF, Word, Excel, PowerPoint, OpenDocument, RTF, texto, Markdown, CSV, JSON, código, HTML, EPUB y archivos dentro de zip. Unlimited añade la búsqueda de correo (archivos .msg, .eml y mbox, según el creador) y reconocimiento de texto en escaneos y fotos con el OCR de Windows.",
          "La recuperación usa palabras clave, el modelo de embeddings bge-small-en-v1.5 y un reordenador MiniLM. El proveedor señala que los modelos de significado están entrenados en inglés, mientras que la búsqueda por palabras funciona en cualquier idioma."
        ]
      },
      "details": {
        "id": "free-and-unlimited",
        "title": "Plan gratis y Unlimited",
        "columns": [
          "Función",
          "Gratis",
          "Unlimited"
        ],
        "rows": [
          {
            "Función": "Precio",
            "Gratis": "0 US$",
            "Unlimited": "9,95 US$ una vez"
          },
          {
            "Función": "Carpetas",
            "Gratis": "Una",
            "Unlimited": "Cualquier número"
          },
          {
            "Función": "Preguntas",
            "Gratis": "20 al día",
            "Unlimited": "Sin límite diario"
          },
          {
            "Función": "Búsqueda de correo",
            "Gratis": "No",
            "Unlimited": "Sí"
          },
          {
            "Función": "OCR de escaneos",
            "Gratis": "No",
            "Unlimited": "Sí"
          },
          {
            "Función": "Exportar respuestas",
            "Gratis": "No",
            "Unlimited": "Sí"
          },
          {
            "Función": "Respuestas con Ollama",
            "Gratis": "No",
            "Unlimited": "Sí"
          }
        ],
        "note": "El contador diario se reinicia a medianoche y repetir una pregunta el mismo día no cuenta. Las condiciones cubren hasta 2 PC por licencia e incluyen actualizaciones. El plan gratis es para uso personal. Precios del proveedor en dólares estadounidenses, leídos el 21 de diciembre de 2026."
      },
      "maintenance": {
        "id": "privacy",
        "title": "Privacidad y uso de red",
        "content": [
          "**El proveedor afirma que tus documentos nunca salen del PC.** PromptQuorum no ha inspeccionado el tráfico de red de la app."
        ],
        "items": [
          "La política de privacidad indica que la app puede contactar con [license.xto.au](https://license.xto.au) con un identificador anónimo del PC para comprobar el cupo diario y activar Unlimited.",
          "Para Unlimited, la política enumera como datos guardados la clave de licencia, tu correo y los PC activados. Los pagos con tarjeta pasan por Stripe.",
          "Las respuestas redactadas usan una instalación de Ollama que configuras tú. El proveedor dice que la app nunca descarga modelos por sí sola."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vow Ask Your Files y alternativas",
        "content": [
          "Estas apps de documentos también están en el directorio."
        ],
        "columns": [
          "App",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "App": "Vow Ask Your Files",
            "Elígela si": "Quieres citas en Windows sin configurar un modelo",
            "Precio": "Plan gratis; 9,95 US$"
          },
          {
            "App": "[AI Notebook](/es/power-local-llm/ai-notebook-review)",
            "Elígela si": "Quieres un cuaderno libre y usarás Ollama",
            "Precio": "Gratis"
          },
          {
            "App": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela si": "Quieres un chat de documentos libre y configurable",
            "Precio": "Gratis"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Del creador",
        "content": [
          "Danny, de Vow Apps, respondió a este análisis y dijo que los datos coinciden con lo que publica el fabricante. Sus dos añadidos están aplicados: la búsqueda de correo de Unlimited abarca archivos .msg y .eml además de mbox, y Unlimited permite cualquier número de carpetas. El texto siguiente recoge palabras del creador y no una evaluación independiente de PromptQuorum. Sobre lo que la app puede enviar por la red, consulta la sección de privacidad más arriba.",
          "«Por qué la creamos: la búsqueda normal te dice qué archivos contienen una palabra, y aun así abres veinte para encontrar la frase que necesitas. Un chat de IA en la nube responde, pero solo después de subir tus contratos e informes a servidores ajenos. Queríamos la respuesta y su página, sin que nada salga del PC y sin necesitar un modelo de varios gigabytes ni una tarjeta gráfica.»",
          "«Para quién es: cualquiera con una carpeta de documentos de la que necesite respuestas, como contratos de alquiler, manuales, políticas e informes. Resulta adecuada para quienes no pueden o no quieren subir archivos, como abogados, consultores, investigadores y estudiantes.»",
          "«Lo que mejor hace: cada respuesta es una frase real de tus propios archivos, con el archivo y la página, y dice que no está segura en lugar de inventar algo. Funciona con el procesador de un PC normal y solo vuelve a leer los archivos que cambiaron.»"
        ],
        "note": "— Danny, creador de Vow Ask Your Files"
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Vow Ask Your Files?",
            "a": "Tiene un plan gratis con una carpeta y 20 preguntas al día. Unlimited cuesta 9,95 US$ una sola vez."
          },
          {
            "q": "¿Necesito Ollama?",
            "a": "No para buscar y obtener citas. Sí para las respuestas redactadas con IA local, incluidas en Unlimited."
          },
          {
            "q": "¿Es de código abierto?",
            "a": "No. El proveedor la ofrece bajo sus propias condiciones y no publica el código."
          },
          {
            "q": "¿Sirve con documentos en español?",
            "a": "Según el proveedor, la búsqueda por palabras funciona en cualquier idioma. Los modelos de significado están entrenados en inglés y la interfaz está en inglés."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Vow Ask Your Files es una herramienta acotada: encontrar un fragmento en tus archivos y ver de dónde sale, con los modelos de búsqueda en el instalador. El cupo gratis basta para probarla con tus documentos.",
          "Las reservas: el código es cerrado, el producto es joven (versión 1.0.0), la búsqueda por significado está entrenada en inglés y el proveedor solo indica Windows. PromptQuorum no ha probado la app, así que la calidad y la velocidad no están verificadas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Vow Ask Your Files](https://vowapps.com/ask-your-files) — página del producto, funciones, formatos, precio, versión y fecha.",
          "[Política de privacidad](https://vowapps.com/privacy) — procesamiento local y servidor de licencias.",
          "[Condiciones](https://vowapps.com/terms) — alcance de la licencia, límite de 2 PC y actualizaciones.",
          "[Página de descarga](https://vowapps.com/download/ask-your-files) — archivos de instalación y aviso de SmartScreen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de AI Notebook](/es/power-local-llm/ai-notebook-review) — cuaderno libre y gratuito con respuestas citadas.",
          "[Reseña de AnythingLLM](/es/power-local-llm/anythingllm-review) — chat de documentos con almacén vectorial integrado.",
          "[Apps de conocimiento y recuperación comparadas](/es/power-local-llm/local-llm-knowledge-retrieval-compared) — chat y búsqueda de documentos, lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/vow-ask-your-files-review-hero-fr.webp",
    "title": "Vow Ask Your Files : recherche locale de documents sous Windows",
    "seoTitle": "Vow Ask Your Files : avis sur la recherche locale",
    "intro": "**Vow Ask Your Files est une application Windows propriétaire qui cherche dans un dossier de documents et affiche le passage et le fichier de chaque réponse.** Cet avis présente ses fonctions, les limites gratuites, ce qui sort du PC et les alternatives.",
    "metaDescription": "Vow Ask Your Files répond à vos questions depuis un dossier sur PC Windows et cite le fichier et le passage. Offre gratuite, prix unique et limites.",
    "twitterDescription": "Vow Ask Your Files : recherche documentaire sous Windows avec passages cités. Sources vérifiées, non testé.",
    "audience": "Utilisateurs de Windows qui veulent des réponses tirées de leurs fichiers, avec la source visible, sans installer d’abord un serveur de modèles.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vow ask your files review",
    "targetKeywords": [
      "vow ask your files review",
      "vow ask your files",
      "offline document search windows",
      "chat with documents offline",
      "notebooklm alternative windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vow Ask Your Files est une application Windows de XTO Pty Ltd (Sydney) qui répond à partir d’un dossier de documents et cite le passage avec son fichier et sa page.** Par défaut, elle cherche et cite ; les réponses rédigées exigent l’offre payante et votre propre Ollama. Cet avis repose sur les pages de l’éditeur, sans test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Vow Ask Your Files fonctionne-t-il sans Internet ?",
        "answer": "Selon l’éditeur, la recherche fonctionne hors ligne et les documents restent sur le PC. Sa politique de confidentialité indique aussi que l’application peut contacter un serveur de licences avec un identifiant anonyme du PC.",
        "bullets": [
          "Gratuit : un dossier, 20 questions par jour.",
          "Unlimited : 9,95 $ US une fois, jusqu’à 2 PC.",
          "Windows 10 (1809 ou plus) et Windows 11, 64 bits."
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
        "label": "Télécharger",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-it-does"
      },
      {
        "label": "Gratuit et Unlimited",
        "anchor": "free-and-unlimited"
      },
      {
        "label": "Confidentialité et réseau",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Le mot du créateur",
        "anchor": "from-the-maker"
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
        "label": "À lire aussi",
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
            "text": "Vow Ask Your Files est un outil Windows pour interroger votre propre dossier de documents."
          },
          {
            "type": "plain-terms",
            "text": "Vous choisissez un dossier, posez une question et obtenez une phrase citée avec son fichier et sa page."
          }
        ],
        "items": [
          "La recherche combine mots-clés et sens, puis reclasse les résultats.",
          "Les deux modèles de recherche sont dans l’installateur et tournent sur le CPU.",
          "L’offre gratuite permet un dossier et 20 questions par jour.",
          "E-mails, OCR, export et réponses via Ollama nécessitent Unlimited.",
          "Le code source n’est pas public."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger Vow Ask Your Files",
        "content": [
          "**Téléchargez l’installateur ou le zip portable sur le site de l’éditeur.** Aucun compte n’est requis. La page de téléchargement prévient que Windows SmartScreen peut avertir pour ce nouveau fichier."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[vowapps.com](https://vowapps.com/ask-your-files)"
          },
          {
            "Élément": "Installateur Windows",
            "Lien": "[Page de téléchargement](https://vowapps.com/download/ask-your-files) (`Setup.exe`)"
          },
          {
            "Élément": "Version portable",
            "Lien": "[Page de téléchargement](https://vowapps.com/download/ask-your-files) (`.zip`)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[vowapps.com/privacy](https://vowapps.com/privacy)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[vowapps.com/terms](https://vowapps.com/terms)"
          }
        ],
        "note": "L’installateur est annoncé à 117 MB et le zip portable à 147 MB. L’installation se fait par utilisateur, sans droits d’administrateur."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Vow Ask Your Files"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Vow Ask Your Files": "1.0.0 (7 novembre 2026)"
          },
          {
            "Critère": "Dernière mise à jour",
            "Vow Ask Your Files": "7 novembre 2026"
          },
          {
            "Critère": "Licence",
            "Vow Ask Your Files": "Propriétaire, code fermé"
          },
          {
            "Critère": "Plateforme",
            "Vow Ask Your Files": "Windows 10 / 11, 64 bits"
          },
          {
            "Critère": "Modèles inclus",
            "Vow Ask Your Files": "Recherche uniquement"
          },
          {
            "Critère": "Réponses rédigées",
            "Vow Ask Your Files": "En option, via Ollama (Unlimited)"
          },
          {
            "Critère": "Passages cités",
            "Vow Ask Your Files": "Oui, avec fichier et page"
          },
          {
            "Critère": "Langue de l’interface",
            "Vow Ask Your Files": "Anglais"
          },
          {
            "Critère": "Prix",
            "Vow Ask Your Files": "Offre gratuite ; 9,95 $ US une fois"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Ce que fait Vow Ask Your Files",
        "content": [
          "**L’application indexe un dossier et ses sous-dossiers et répond par une phrase citée de vos fichiers.** La carte indique le fichier et la page, diapositive, feuille ou ligne, évalue la correspondance et montre le passage en contexte. Selon l’éditeur, elle signale son incertitude si rien ne correspond.",
          "Les formats annoncés comprennent PDF, Word, Excel, PowerPoint, OpenDocument, RTF, texte, Markdown, CSV, JSON, code, HTML, EPUB et fichiers zippés. Unlimited ajoute la recherche d’e-mails (fichiers .msg, .eml et mbox, selon le créateur) et la reconnaissance de texte des scans et photos via l’OCR de Windows.",
          "La recherche utilise les mots-clés, le modèle d’embeddings bge-small-en-v1.5 et un reclasseur MiniLM. L’éditeur précise que les modèles sémantiques sont entraînés en anglais, la recherche par mots-clés fonctionnant dans toute langue."
        ]
      },
      "details": {
        "id": "free-and-unlimited",
        "title": "Offre gratuite et Unlimited",
        "columns": [
          "Fonction",
          "Gratuit",
          "Unlimited"
        ],
        "rows": [
          {
            "Fonction": "Prix",
            "Gratuit": "0 $ US",
            "Unlimited": "9,95 $ US une fois"
          },
          {
            "Fonction": "Dossiers",
            "Gratuit": "Un",
            "Unlimited": "Aucune limite"
          },
          {
            "Fonction": "Questions",
            "Gratuit": "20 par jour",
            "Unlimited": "Sans limite par jour"
          },
          {
            "Fonction": "Recherche d’e-mails",
            "Gratuit": "Non",
            "Unlimited": "Oui"
          },
          {
            "Fonction": "OCR des scans",
            "Gratuit": "Non",
            "Unlimited": "Oui"
          },
          {
            "Fonction": "Export des réponses",
            "Gratuit": "Non",
            "Unlimited": "Oui"
          },
          {
            "Fonction": "Réponses via Ollama",
            "Gratuit": "Non",
            "Unlimited": "Oui"
          }
        ],
        "note": "Le compteur repart à minuit et une question répétée le même jour ne compte pas. Les conditions couvrent jusqu’à 2 PC par licence, mises à jour incluses. L’offre gratuite vise un usage personnel. Prix de l’éditeur en dollars américains, relevés le 21 décembre 2026."
      },
      "maintenance": {
        "id": "privacy",
        "title": "Confidentialité et accès réseau",
        "content": [
          "**L’éditeur affirme que vos documents ne quittent jamais le PC.** PromptQuorum n’a pas analysé le trafic réseau de l’application."
        ],
        "items": [
          "La politique de confidentialité indique que l’application peut contacter [license.xto.au](https://license.xto.au) avec un identifiant anonyme du PC pour vérifier le quota quotidien et activer Unlimited.",
          "Pour Unlimited, elle cite comme données conservées la clé de licence, votre e-mail et les PC activés. Les paiements par carte passent par Stripe.",
          "Les réponses rédigées utilisent un Ollama que vous installez vous-même. L’éditeur dit que l’application ne télécharge jamais de modèle."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vow Ask Your Files et ses alternatives",
        "content": [
          "Ces applications documentaires figurent aussi dans l’annuaire."
        ],
        "columns": [
          "App",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "App": "Vow Ask Your Files",
            "À choisir si": "Vous voulez des citations sous Windows sans configurer de modèle",
            "Prix": "Gratuit ; 9,95 $ US"
          },
          {
            "App": "[AI Notebook](/fr/power-local-llm/ai-notebook-review)",
            "À choisir si": "Vous voulez un carnet libre et utiliserez Ollama",
            "Prix": "Gratuit"
          },
          {
            "App": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "Vous voulez un chat documentaire libre et configurable",
            "Prix": "Gratuit"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Le mot du créateur",
        "content": [
          "Danny, de Vow Apps, a répondu à cette présentation et indiqué que les faits correspondent à ce que l’éditeur publie. Ses deux ajouts sont intégrés : la recherche d’e-mails d’Unlimited couvre les fichiers .msg et .eml ainsi que mbox, et Unlimited accepte un nombre quelconque de dossiers. Le texte ci-dessous reprend les mots du créateur et non une évaluation indépendante de PromptQuorum. Pour ce que l’application peut transmettre par le réseau, voir la section sur la confidentialité ci-dessus.",
          "« Pourquoi nous l’avons créée : la recherche classique vous dit quels fichiers contiennent un mot, et vous en ouvrez quand même vingt pour trouver la phrase dont vous avez besoin. Un chat IA dans le cloud répond, mais seulement après l’envoi de vos contrats et rapports sur les serveurs de quelqu’un d’autre. Nous voulions la réponse et sa page, sans que rien ne quitte le PC et sans modèle de plusieurs gigaoctets ni carte graphique. »",
          "« À qui elle s’adresse : à toute personne qui a un dossier de documents dont elle veut tirer des réponses, par exemple des baux, des notices, des politiques et des rapports. Elle convient à ceux qui ne peuvent ou ne veulent pas envoyer leurs fichiers, comme les avocats, consultants, chercheurs et étudiants. »",
          "« Ce qu’elle fait de mieux : chaque réponse est une vraie phrase tirée de vos propres fichiers, avec le fichier et la page, et l’application dit qu’elle n’est pas sûre plutôt que d’inventer. Elle fonctionne sur le processeur d’un PC ordinaire et ne relit que les fichiers modifiés. »"
        ],
        "note": "— Danny, créateur de Vow Ask Your Files"
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Vow Ask Your Files est-il gratuit ?",
            "a": "Une offre gratuite permet un dossier et 20 questions par jour. Unlimited coûte 9,95 $ US une fois."
          },
          {
            "q": "Faut-il Ollama ?",
            "a": "Non pour la recherche et les citations. Oui pour les réponses rédigées par IA locale, incluses dans Unlimited."
          },
          {
            "q": "Est-il open source ?",
            "a": "Non. L’éditeur le distribue sous ses propres conditions et ne publie pas le code."
          },
          {
            "q": "Fonctionne-t-il avec des documents en français ?",
            "a": "Selon l’éditeur, la recherche par mots-clés fonctionne dans toute langue. Les modèles sémantiques sont entraînés en anglais et l’interface est en anglais."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Vow Ask Your Files est un outil ciblé : retrouver un passage dans vos fichiers et voir d’où il vient, avec les modèles de recherche fournis. Le quota gratuit suffit pour l’essayer sur vos documents.",
          "Les réserves : code fermé, le produit est jeune (version 1.0.0), la recherche sémantique est entraînée en anglais et l’éditeur n’indique que Windows. PromptQuorum n’a pas testé l’application ; qualité et vitesse ne sont pas vérifiées."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Vow Ask Your Files](https://vowapps.com/ask-your-files) — page produit, fonctions, formats, prix, version et date.",
          "[Politique de confidentialité](https://vowapps.com/privacy) — traitement local et serveur de licences.",
          "[Conditions](https://vowapps.com/terms) — portée de la licence, limite de 2 PC et mises à jour.",
          "[Page de téléchargement](https://vowapps.com/download/ask-your-files) — fichiers d’installation et note SmartScreen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur AI Notebook](/fr/power-local-llm/ai-notebook-review) — carnet libre et gratuit avec réponses citées.",
          "[Avis sur AnythingLLM](/fr/power-local-llm/anythingllm-review) — chat documentaire avec base vectorielle intégrée.",
          "[Comparatif des apps de connaissance et de recherche](/fr/power-local-llm/local-llm-knowledge-retrieval-compared) — chat et recherche documentaire côte à côte.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/vow-ask-your-files-review-hero-ja.webp",
    "title": "Vow Ask Your Filesレビュー：Windows向けローカル文書検索",
    "seoTitle": "Vow Ask Your Filesレビュー：ローカル文書検索",
    "intro": "**Vow Ask Your Filesは、文書フォルダーを検索し、回答ごとに該当箇所とファイルを表示するWindows向けのクローズドソースアプリです。** 機能、無料枠の制限、PC外に送られる情報、他の選択肢を整理します。",
    "metaDescription": "Vow Ask Your Filesは、Windows PCのフォルダーから質問に回答し、ファイル名と該当箇所を示すアプリです。無料枠、買い切り価格、制限を整理します。",
    "twitterDescription": "Vow Ask Your Filesレビュー：引用付きのWindows向け文書検索。情報源を確認、実機テストは未実施。",
    "audience": "モデルサーバーを用意せずに、自分のファイルから出典付きで答えを探したいWindowsユーザー。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vow ask your files review",
    "targetKeywords": [
      "vow ask your files review",
      "vow ask your files",
      "offline document search windows",
      "chat with documents offline",
      "notebooklm alternative windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vow Ask Your Filesは、XTO Pty Ltd（シドニー）のWindowsアプリで、文書フォルダーから質問に答え、ファイル名とページ付きで該当箇所を引用します。** 標準では検索と引用を行い、文章で回答するには有料版と自分で導入したOllamaが必要です。本レビューは開発元の公開ページに基づき、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Vow Ask Your Filesはインターネットなしで動きますか？",
        "answer": "開発元によると検索は完全オフラインで動き、文書はPC内に残ります。一方、プライバシーポリシーには、匿名のPC識別子をライセンスサーバーに送る場合があると記載されています。",
        "bullets": [
          "無料：フォルダー1つ、1日20問まで。",
          "Unlimited：9.95米ドルの買い切り、PC 2台まで。",
          "Windows 10（1809以降）とWindows 11の64ビット版。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-it-does"
      },
      {
        "label": "無料版とUnlimited",
        "anchor": "free-and-unlimited"
      },
      {
        "label": "プライバシーと通信",
        "anchor": "privacy"
      },
      {
        "label": "代替アプリ",
        "anchor": "vs-alternatives"
      },
      {
        "label": "開発者より",
        "anchor": "from-the-maker"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Vow Ask Your Filesは、自分の文書フォルダーに質問できるWindows向けの検索ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "フォルダーを選んで質問すると、ファイル名とページ付きの引用文が返ります。"
          }
        ],
        "items": [
          "キーワード検索と意味検索を組み合わせ、結果を並べ替えます。",
          "2つの検索モデルはインストーラーに同梱され、CPUで動きます。",
          "無料版はフォルダー1つ、1日20問までです。",
          "メール検索、OCR、書き出し、Ollamaによる回答はUnlimitedが必要です。",
          "ソースコードは公開されていません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Vow Ask Your Filesの入手方法",
        "content": [
          "**開発元のサイトからインストーラーかポータブル版のzipをダウンロードします。** アカウントは不要です。ダウンロードページは、新しいファイルに対してWindows SmartScreenが警告する場合があると案内しています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[vowapps.com](https://vowapps.com/ask-your-files)"
          },
          {
            "項目": "Windowsインストーラー",
            "リンク": "[ダウンロードページ](https://vowapps.com/download/ask-your-files) (`Setup.exe`)"
          },
          {
            "項目": "ポータブル版",
            "リンク": "[ダウンロードページ](https://vowapps.com/download/ask-your-files) (`.zip`)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[vowapps.com/privacy](https://vowapps.com/privacy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[vowapps.com/terms](https://vowapps.com/terms)"
          }
        ],
        "note": "表示サイズはインストーラーが117 MB、ポータブル版が147 MBです。管理者権限なしでユーザー単位にインストールします。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目名",
          "Vow Ask Your Files"
        ],
        "rows": [
          {
            "項目名": "バージョン",
            "Vow Ask Your Files": "1.0.0（2026年11月7日）"
          },
          {
            "項目名": "最終更新",
            "Vow Ask Your Files": "2026年11月7日"
          },
          {
            "項目名": "ライセンス",
            "Vow Ask Your Files": "プロプライエタリ（非公開ソース）"
          },
          {
            "項目名": "対応環境",
            "Vow Ask Your Files": "Windows 10 / 11（64ビット）"
          },
          {
            "項目名": "同梱モデル",
            "Vow Ask Your Files": "検索用のみ"
          },
          {
            "項目名": "文章での回答",
            "Vow Ask Your Files": "任意、Ollama経由（Unlimited）"
          },
          {
            "項目名": "引用表示",
            "Vow Ask Your Files": "あり（ファイルとページ）"
          },
          {
            "項目名": "画面の言語",
            "Vow Ask Your Files": "英語"
          },
          {
            "項目名": "価格",
            "Vow Ask Your Files": "無料枠あり、9.95米ドル買い切り"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Vow Ask Your Filesでできること",
        "content": [
          "**サブフォルダーを含むフォルダーを索引化し、ファイルから引用した文で回答します。** 回答にはファイル名とページ、スライド、シート、行が示され、一致度の評価と前後の文脈表示もあります。開発元によると、一致がない場合は確信がないと表示します。",
          "対応形式はPDF、Word、Excel、PowerPoint、OpenDocument、RTF、テキスト、Markdown、CSV、JSON、コード、HTML、EPUB、zip内のファイルなどです。Unlimitedではメール検索（開発者によると.msg、.eml、mboxファイル）と、Windows標準OCRによるスキャン画像や写真の文字認識が加わります。",
          "検索にはキーワード検索、埋め込みモデルbge-small-en-v1.5、MiniLMリランカーを使います。意味検索のモデルは英語で学習されており、キーワード検索はどの言語でも使えると開発元は説明しています。"
        ]
      },
      "details": {
        "id": "free-and-unlimited",
        "title": "無料版とUnlimitedの違い",
        "columns": [
          "機能",
          "無料版",
          "Unlimited"
        ],
        "rows": [
          {
            "機能": "価格",
            "無料版": "0米ドル",
            "Unlimited": "9.95米ドル買い切り"
          },
          {
            "機能": "フォルダー",
            "無料版": "1つ",
            "Unlimited": "制限なし"
          },
          {
            "機能": "質問数",
            "無料版": "1日20問",
            "Unlimited": "1日の上限なし"
          },
          {
            "機能": "メール検索",
            "無料版": "なし",
            "Unlimited": "あり"
          },
          {
            "機能": "スキャンのOCR",
            "無料版": "なし",
            "Unlimited": "あり"
          },
          {
            "機能": "回答の書き出し",
            "無料版": "なし",
            "Unlimited": "あり"
          },
          {
            "機能": "Ollamaでの回答",
            "無料版": "なし",
            "Unlimited": "あり"
          }
        ],
        "note": "回数は深夜0時にリセットされ、同じ日の同じ質問は再カウントされません。規約ではライセンス1つでPC 2台まで、更新込みです。無料版は個人利用向けです。価格は2026年12月21日に確認した開発元の米ドル表示です。"
      },
      "maintenance": {
        "id": "privacy",
        "title": "プライバシーと通信",
        "content": [
          "**開発元は、文書がPCの外に出ることはないと説明しています。** PromptQuorumはアプリの通信内容を調べていません。"
        ],
        "items": [
          "プライバシーポリシーによると、1日の利用枠の確認とUnlimitedの有効化のため、匿名のPC識別子を[license.xto.au](https://license.xto.au)に送る場合があります。",
          "Unlimitedでは、ライセンスキー、メールアドレス、有効化したPCが保存対象として挙げられています。カード決済はStripe経由です。",
          "文章での回答には自分で導入したOllamaを使います。開発元によると、アプリがモデルを自動でダウンロードすることはありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vow Ask Your Filesと代替アプリ",
        "content": [
          "次の文書アプリもディレクトリに掲載しています。"
        ],
        "columns": [
          "アプリ",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "アプリ": "Vow Ask Your Files",
            "向いている場合": "モデル設定なしでWindows上の引用検索をしたい",
            "価格": "無料枠あり、9.95米ドル"
          },
          {
            "アプリ": "[AI Notebook](/ja/power-local-llm/ai-notebook-review)",
            "向いている場合": "無料のオープンソースノートを使いOllamaを動かせる",
            "価格": "無料"
          },
          {
            "アプリ": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "向いている場合": "設定の幅が広いオープンソースの文書チャットが欲しい",
            "価格": "無料"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "開発者より",
        "content": [
          "Vow AppsのDanny氏から本レビューへの返信があり、事実関係はベンダーが公開している内容と一致していると伝えられました。2点の補足を反映しています。Unlimitedのメール検索はmboxに加えて.msgと.emlのファイルにも対応し、Unlimitedではフォルダー数の制限がありません。以下は開発者本人の言葉であり、PromptQuorumによる独自の評価ではありません。アプリがネットワーク経由で送信する可能性のある内容については、上のプライバシーの項目をご覧ください。",
          "「作った理由：通常の検索は、どのファイルにその言葉が含まれるかを教えてくれるだけで、必要な1文を探すのに結局20個のファイルを開くことになります。クラウドのAIチャットは答えてくれますが、契約書やレポートを他社のサーバーにアップロードしてからです。私たちは、何もPCの外に出さず、数GBものモデルもグラフィックスカードも必要とせずに、答えとそのページを得られるようにしたかったのです。」",
          "「対象：リース契約書、マニュアル、規程、レポートなど、答えを引き出したい文書フォルダーを持つすべての方です。ファイルをアップロードできない、またはしたくない弁護士、コンサルタント、研究者、学生などに向いています。」",
          "「最も得意なこと：すべての回答はご自身のファイルにある実際の1文で、ファイル名とページが付き、確信がないときは何かを作り出さず、その旨を伝えます。一般的なPCのプロセッサーで動作し、変更されたファイルだけを読み直します。」"
        ],
        "note": "— Danny氏、Vow Ask Your Files開発者"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Vow Ask Your Filesは無料ですか？",
            "a": "フォルダー1つ、1日20問の無料枠があります。Unlimitedは9.95米ドルの買い切りです。"
          },
          {
            "q": "Ollamaは必要ですか？",
            "a": "検索と引用には不要です。Unlimitedのローカル生成AIによる文章回答には必要です。"
          },
          {
            "q": "オープンソースですか？",
            "a": "いいえ。開発元独自の規約で提供され、ソースコードは公開されていません。"
          },
          {
            "q": "日本語の文書でも使えますか？",
            "a": "開発元によると、キーワード検索はどの言語でも使えます。意味検索のモデルは英語で学習され、画面も英語です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Vow Ask Your Filesは用途を絞ったツールです。自分のファイルから該当箇所を見つけて出典を確認でき、検索モデルは同梱されています。無料枠でも手元の文書で相性を確かめられます。",
          "留意点は、ソースが非公開であること、まだ1.0.0と新しいこと、意味検索が英語学習であること、開発元の対応環境がWindowsのみであることです。PromptQuorumは実機テストをしておらず、回答品質と速度は未確認です。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Vow Ask Your Files](https://vowapps.com/ask-your-files) — 製品ページ、機能、対応形式、価格、バージョンと日付。",
          "[プライバシーポリシー](https://vowapps.com/privacy) — ローカル処理とライセンスサーバー。",
          "[利用規約](https://vowapps.com/terms) — ライセンス範囲、PC 2台の上限、更新。",
          "[ダウンロードページ](https://vowapps.com/download/ask-your-files) — インストールファイルとSmartScreenの注意。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[AI Notebookレビュー](/ja/power-local-llm/ai-notebook-review) — 引用付きで回答する無料のオープンソースノート。",
          "[AnythingLLMレビュー](/ja/power-local-llm/anythingllm-review) — ベクトルストア内蔵の文書チャット。",
          "[ナレッジ・検索アプリ比較](/ja/power-local-llm/local-llm-knowledge-retrieval-compared) — 文書チャットと検索ツールの比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/vow-ask-your-files-review-hero-pt.webp",
    "title": "Análise do Vow Ask Your Files: busca local em documentos no Windows",
    "seoTitle": "Vow Ask Your Files: análise da busca local no PC",
    "intro": "**O Vow Ask Your Files é um app para Windows de código fechado que pesquisa uma pasta de documentos e mostra o trecho e o arquivo de cada resposta.** Esta análise explica o que ele faz, os limites do plano grátis, o que sai do seu PC e como ele se compara.",
    "metaDescription": "O Vow Ask Your Files responde perguntas a partir de uma pasta no PC com Windows e cita arquivo e trecho. Plano grátis, preço único e limites.",
    "twitterDescription": "Análise do Vow Ask Your Files: busca em documentos no Windows com trechos citados. Fontes conferidas, sem teste prático.",
    "audience": "Usuários de Windows que querem respostas dos próprios arquivos com a fonte visível, sem montar um servidor de modelos antes.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vow ask your files review",
    "targetKeywords": [
      "vow ask your files review",
      "vow ask your files",
      "offline document search windows",
      "chat with documents offline",
      "notebooklm alternative windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Vow Ask Your Files é um app para Windows da XTO Pty Ltd (Sydney) que responde a partir de uma pasta de documentos e cita o trecho com arquivo e página.** Por padrão ele busca e cita; respostas redigidas exigem o plano pago e o seu próprio Ollama. Esta análise se baseia nas páginas do fornecedor, sem teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Vow Ask Your Files funciona sem internet?",
        "answer": "Segundo o fornecedor, a busca funciona offline e os documentos ficam no PC. A política de privacidade também informa que o app pode contatar um servidor de licenças com um identificador anônimo do computador.",
        "bullets": [
          "Grátis: uma pasta e 20 perguntas por dia.",
          "Unlimited: US$ 9,95 uma única vez, em até 2 PCs.",
          "Windows 10 (1809 ou superior) e Windows 11, 64 bits."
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
        "label": "Baixar o app",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-it-does"
      },
      {
        "label": "Grátis e Unlimited",
        "anchor": "free-and-unlimited"
      },
      {
        "label": "Privacidade e rede",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Do criador",
        "anchor": "from-the-maker"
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Vow Ask Your Files é uma ferramenta para Windows que responde perguntas sobre a sua pasta de documentos."
          },
          {
            "type": "plain-terms",
            "text": "Você escolhe uma pasta, faz uma pergunta e recebe uma frase citada com o arquivo e a página."
          }
        ],
        "items": [
          "A busca combina palavras-chave e significado e reordena os resultados.",
          "Os dois modelos de busca vêm no instalador e rodam na CPU.",
          "O plano grátis permite uma pasta e 20 perguntas por dia.",
          "Busca em e-mail, OCR, exportação e respostas com Ollama exigem o Unlimited.",
          "O código-fonte não é público."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Vow Ask Your Files",
        "content": [
          "**Baixe o instalador ou o zip portátil no site do fornecedor.** Não é preciso ter conta. A página de download avisa que o Windows SmartScreen pode alertar sobre o arquivo novo."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[vowapps.com](https://vowapps.com/ask-your-files)"
          },
          {
            "Item": "Instalador para Windows",
            "Link": "[Página de download](https://vowapps.com/download/ask-your-files) (`Setup.exe`)"
          },
          {
            "Item": "Versão portátil",
            "Link": "[Página de download](https://vowapps.com/download/ask-your-files) (`.zip`)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[vowapps.com/privacy](https://vowapps.com/privacy)"
          },
          {
            "Item": "Termos",
            "Link": "[vowapps.com/terms](https://vowapps.com/terms)"
          }
        ],
        "note": "O instalador aparece com 117 MB e o zip portátil com 147 MB. A instalação é por usuário, sem permissão de administrador."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Vow Ask Your Files"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Vow Ask Your Files": "1.0.0 (7 de novembro de 2026)"
          },
          {
            "Atributo": "Última atualização",
            "Vow Ask Your Files": "7 de novembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Vow Ask Your Files": "Proprietária, código fechado"
          },
          {
            "Atributo": "Plataforma",
            "Vow Ask Your Files": "Windows 10 / 11, 64 bits"
          },
          {
            "Atributo": "Modelos incluídos",
            "Vow Ask Your Files": "Somente de busca"
          },
          {
            "Atributo": "Respostas redigidas",
            "Vow Ask Your Files": "Opcional, via Ollama (Unlimited)"
          },
          {
            "Atributo": "Trechos citados",
            "Vow Ask Your Files": "Sim, com arquivo e página"
          },
          {
            "Atributo": "Idioma da interface",
            "Vow Ask Your Files": "Inglês"
          },
          {
            "Atributo": "Preço",
            "Vow Ask Your Files": "Plano grátis; US$ 9,95 uma vez"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "O que o Vow Ask Your Files faz",
        "content": [
          "**O app indexa uma pasta com subpastas e responde com uma frase citada dos seus arquivos.** O cartão mostra o arquivo e a página, o slide, a planilha ou a linha, avalia a correspondência e exibe o trecho no contexto. Segundo o fornecedor, o app avisa que não tem certeza quando nada corresponde.",
          "Os formatos listados incluem PDF, Word, Excel, PowerPoint, OpenDocument, RTF, texto, Markdown, CSV, JSON, código, HTML, EPUB e arquivos dentro de zip. O Unlimited adiciona a busca de e-mails (arquivos .msg, .eml e mbox, segundo o criador) e reconhecimento de texto em digitalizações e fotos com o OCR do Windows.",
          "A recuperação usa palavras-chave, o modelo de embeddings bge-small-en-v1.5 e um reordenador MiniLM. O fornecedor observa que os modelos de significado foram treinados em inglês, enquanto a busca por palavras funciona em qualquer idioma."
        ]
      },
      "details": {
        "id": "free-and-unlimited",
        "title": "Plano grátis e Unlimited",
        "columns": [
          "Recurso",
          "Grátis",
          "Unlimited"
        ],
        "rows": [
          {
            "Recurso": "Preço",
            "Grátis": "US$ 0",
            "Unlimited": "US$ 9,95 uma vez"
          },
          {
            "Recurso": "Pastas",
            "Grátis": "Uma",
            "Unlimited": "Qualquer quantidade"
          },
          {
            "Recurso": "Perguntas",
            "Grátis": "20 por dia",
            "Unlimited": "Sem limite diário"
          },
          {
            "Recurso": "Busca em e-mail",
            "Grátis": "Não",
            "Unlimited": "Sim"
          },
          {
            "Recurso": "OCR de digitalizações",
            "Grátis": "Não",
            "Unlimited": "Sim"
          },
          {
            "Recurso": "Exportar respostas",
            "Grátis": "Não",
            "Unlimited": "Sim"
          },
          {
            "Recurso": "Respostas com Ollama",
            "Grátis": "Não",
            "Unlimited": "Sim"
          }
        ],
        "note": "A contagem zera à meia-noite, e repetir uma pergunta no mesmo dia não conta. Os termos cobrem até 2 PCs por licença, com atualizações incluídas. O plano grátis é para uso pessoal. Preços do fornecedor em dólares, consultados em 21 de dezembro de 2026."
      },
      "maintenance": {
        "id": "privacy",
        "title": "Privacidade e uso de rede",
        "content": [
          "**O fornecedor afirma que seus documentos nunca saem do PC.** A PromptQuorum não inspecionou o tráfego de rede do app."
        ],
        "items": [
          "A política de privacidade diz que o app pode contatar [license.xto.au](https://license.xto.au) com um identificador anônimo do PC para verificar a cota diária e ativar o Unlimited.",
          "No Unlimited, a política lista como registros a chave de licença, seu e-mail e os PCs ativados. Pagamentos com cartão passam pelo Stripe.",
          "As respostas redigidas usam um Ollama que você mesmo instala. O fornecedor diz que o app nunca baixa modelos sozinho."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vow Ask Your Files e alternativas",
        "content": [
          "Estes apps de documentos também estão no diretório."
        ],
        "columns": [
          "App",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "App": "Vow Ask Your Files",
            "Escolha quando": "Quer trechos citados no Windows sem configurar um modelo",
            "Preço": "Plano grátis; US$ 9,95"
          },
          {
            "App": "[AI Notebook](/pt/power-local-llm/ai-notebook-review)",
            "Escolha quando": "Quer um caderno de código aberto e vai usar Ollama",
            "Preço": "Grátis"
          },
          {
            "App": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha quando": "Quer um chat de documentos aberto e configurável",
            "Preço": "Grátis"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Do criador",
        "content": [
          "Danny, da Vow Apps, respondeu a esta análise e disse que os fatos coincidem com o que o fabricante publica. Seus dois acréscimos foram aplicados: a busca de e-mails do Unlimited abrange arquivos .msg e .eml, além de mbox, e o Unlimited permite qualquer número de pastas. O texto abaixo traz palavras do criador, não uma avaliação independente da PromptQuorum. Sobre o que o app pode enviar pela rede, veja a seção de privacidade acima.",
          "“Por que a criamos: a busca comum diz quais arquivos contêm uma palavra, e você ainda abre vinte deles para achar a frase de que precisa. Um chat de IA na nuvem responde, mas só depois de seus contratos e relatórios serem enviados para servidores de terceiros. Queríamos a resposta e a sua página, sem que nada saia do PC e sem precisar de um modelo de vários gigabytes nem de placa de vídeo.”",
          "“Para quem é: qualquer pessoa com uma pasta de documentos da qual precise tirar respostas, como contratos de aluguel, manuais, políticas e relatórios. Serve para quem não pode ou não quer enviar arquivos, como advogados, consultores, pesquisadores e estudantes.”",
          "“O que faz de melhor: cada resposta é uma frase real dos seus próprios arquivos, com o arquivo e a página, e o app diz que não tem certeza em vez de inventar algo. Roda no processador de um PC comum e só relê os arquivos que mudaram.”"
        ],
        "note": "— Danny, criador do Vow Ask Your Files"
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Vow Ask Your Files é grátis?",
            "a": "Há um plano grátis com uma pasta e 20 perguntas por dia. O Unlimited custa US$ 9,95 uma única vez."
          },
          {
            "q": "Preciso do Ollama?",
            "a": "Não para buscar e receber trechos citados. Sim para respostas redigidas com IA local, parte do Unlimited."
          },
          {
            "q": "É de código aberto?",
            "a": "Não. O fornecedor o distribui sob termos próprios e não publica o código."
          },
          {
            "q": "Funciona com documentos em português?",
            "a": "Segundo o fornecedor, a busca por palavras funciona em qualquer idioma. Os modelos de significado foram treinados em inglês e a interface é em inglês."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Vow Ask Your Files é uma ferramenta focada: achar um trecho nos seus arquivos e ver de onde ele veio, com os modelos de busca no instalador. A cota grátis basta para testá-lo com seus documentos.",
          "As ressalvas: o código é fechado, o produto é novo (versão 1.0.0), a busca por significado foi treinada em inglês e o fornecedor lista apenas Windows. A PromptQuorum não testou o app; qualidade e velocidade não foram verificadas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Vow Ask Your Files](https://vowapps.com/ask-your-files) — página do produto, recursos, formatos, preço, versão e data.",
          "[Política de privacidade](https://vowapps.com/privacy) — processamento local e servidor de licenças.",
          "[Termos](https://vowapps.com/terms) — escopo da licença, limite de 2 PCs e atualizações.",
          "[Página de download](https://vowapps.com/download/ask-your-files) — arquivos de instalação e aviso do SmartScreen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do AI Notebook](/pt/power-local-llm/ai-notebook-review) — caderno gratuito e aberto com respostas citadas.",
          "[Análise do AnythingLLM](/pt/power-local-llm/anythingllm-review) — chat de documentos com banco vetorial embutido.",
          "[Apps de conhecimento e recuperação comparados](/pt/power-local-llm/local-llm-knowledge-retrieval-compared) — chat e busca em documentos lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/vow-ask-your-files-review-hero-ar.webp",
    "title": "مراجعة Vow Ask Your Files: البحث المحلي في المستندات على Windows",
    "seoTitle": "مراجعة Vow Ask Your Files: بحث محلي في المستندات",
    "intro": "**Vow Ask Your Files تطبيق Windows مغلق المصدر يبحث في مجلد مستندات ويعرض المقطع والملف خلف كل إجابة.** تعرض هذه المراجعة وظائفه وحدود الخطة المجانية وما يغادر حاسوبك ومقارنته بالبدائل.",
    "metaDescription": "يجيب Vow Ask Your Files عن الأسئلة من مجلد على حاسوب Windows ويذكر الملف والمقطع. الخطة المجانية والسعر لمرة واحدة والحدود التي ينبغي معرفتها.",
    "twitterDescription": "مراجعة Vow Ask Your Files: بحث في مستندات Windows مع اقتباس المقاطع. المصادر مراجعة دون اختبار عملي.",
    "audience": "مستخدمو Windows الراغبون في إجابات من ملفاتهم مع مصدر ظاهر، دون إعداد خادم نماذج أولًا.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vow ask your files review",
    "targetKeywords": [
      "vow ask your files review",
      "vow ask your files",
      "offline document search windows",
      "chat with documents offline",
      "notebooklm alternative windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vow Ask Your Files تطبيق Windows من XTO Pty Ltd (سيدني) يجيب من مجلد مستندات ويقتبس المقطع مع اسم الملف والصفحة.** افتراضيًا يبحث ويقتبس؛ أما الإجابات المصاغة فتتطلب الخطة المدفوعة وتثبيت Ollama بنفسك. تستند المراجعة إلى صفحات المطوّر دون اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Vow Ask Your Files دون إنترنت؟",
        "answer": "يقول المطوّر إن البحث يعمل دون اتصال وإن المستندات تبقى على الحاسوب. وتذكر سياسة الخصوصية أيضًا أن التطبيق قد يتصل بخادم تراخيص بمعرّف مجهول للحاسوب.",
        "bullets": [
          "المجاني: مجلد واحد و20 سؤالًا يوميًا.",
          "Unlimited: 9.95 دولارًا مرة واحدة حتى حاسوبين.",
          "Windows 10 (1809 أو أحدث) وWindows 11 بنواة 64 بت."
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
        "label": "تنزيل التطبيق",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-it-does"
      },
      {
        "label": "المجاني وUnlimited",
        "anchor": "free-and-unlimited"
      },
      {
        "label": "الخصوصية والشبكة",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "من المطوّر",
        "anchor": "from-the-maker"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Vow Ask Your Files أداة بحث لنظام Windows تسأل بها مجلد مستنداتك."
          },
          {
            "type": "plain-terms",
            "text": "تختار مجلدًا وتطرح سؤالًا فتحصل على جملة مقتبسة مع الملف والصفحة."
          }
        ],
        "items": [
          "يجمع البحث بين الكلمات المفتاحية والمعنى ثم يعيد ترتيب النتائج.",
          "نموذجا البحث مضمّنان في المثبّت ويعملان على المعالج.",
          "الخطة المجانية تتيح مجلدًا واحدًا و20 سؤالًا يوميًا.",
          "البحث في البريد وOCR والتصدير وإجابات Ollama تتطلب Unlimited.",
          "الشيفرة المصدرية غير منشورة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "تنزيل Vow Ask Your Files",
        "content": [
          "**نزّل المثبّت أو النسخة المحمولة المضغوطة من موقع المطوّر.** لا يلزم حساب. وتنبّه صفحة التنزيل إلى أن Windows SmartScreen قد يحذّر من الملف الجديد."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[vowapps.com](https://vowapps.com/ask-your-files)"
          },
          {
            "العنصر": "مثبّت Windows",
            "الرابط": "[صفحة التنزيل](https://vowapps.com/download/ask-your-files) (`Setup.exe`)"
          },
          {
            "العنصر": "النسخة المحمولة",
            "الرابط": "[صفحة التنزيل](https://vowapps.com/download/ask-your-files) (`.zip`)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[vowapps.com/privacy](https://vowapps.com/privacy)"
          },
          {
            "العنصر": "الشروط",
            "الرابط": "[vowapps.com/terms](https://vowapps.com/terms)"
          }
        ],
        "note": "حجم المثبّت المعلن 117 MB والنسخة المحمولة 147 MB. يُثبَّت لكل مستخدم دون صلاحيات المسؤول."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "Vow Ask Your Files"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Vow Ask Your Files": "1.0.0 (7 نوفمبر 2026)"
          },
          {
            "السمة": "آخر تحديث",
            "Vow Ask Your Files": "7 نوفمبر 2026"
          },
          {
            "السمة": "الترخيص",
            "Vow Ask Your Files": "احتكاري، مغلق المصدر"
          },
          {
            "السمة": "المنصة",
            "Vow Ask Your Files": "Windows 10 / 11 بنواة 64 بت"
          },
          {
            "السمة": "النماذج المضمّنة",
            "Vow Ask Your Files": "للبحث فقط"
          },
          {
            "السمة": "الإجابات المصاغة",
            "Vow Ask Your Files": "اختيارية عبر Ollama (Unlimited)"
          },
          {
            "السمة": "اقتباس المقاطع",
            "Vow Ask Your Files": "نعم مع الملف والصفحة"
          },
          {
            "السمة": "لغة الواجهة",
            "Vow Ask Your Files": "الإنجليزية"
          },
          {
            "السمة": "السعر",
            "Vow Ask Your Files": "خطة مجانية؛ 9.95 دولارًا مرة"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "ماذا يفعل Vow Ask Your Files",
        "content": [
          "**يفهرس التطبيق مجلدًا مع مجلداته الفرعية ويجيب بجملة مقتبسة من ملفاتك.** تذكر بطاقة الإجابة الملف والصفحة أو الشريحة أو الورقة أو السطر، وتقيّم التطابق، وتعرض المقطع في سياقه. ويقول المطوّر إن التطبيق يصرّح بعدم تأكده عند غياب التطابق.",
          "تشمل الصيغ المذكورة PDF وWord وExcel وPowerPoint وOpenDocument وRTF والنص وMarkdown وCSV وJSON والشيفرة وHTML وEPUB والملفات داخل zip. ويضيف Unlimited البحث في البريد (ملفات .msg و.eml وmbox بحسب المطوّر) والتعرف على النص في المسح والصور عبر OCR الخاص بـ Windows.",
          "يعتمد الاسترجاع على الكلمات المفتاحية ونموذج التضمين bge-small-en-v1.5 ومعيد ترتيب MiniLM. ويشير المطوّر إلى أن نماذج المعنى مدرّبة على الإنجليزية، بينما يعمل البحث بالكلمات بأي لغة."
        ]
      },
      "details": {
        "id": "free-and-unlimited",
        "title": "الخطة المجانية وUnlimited",
        "columns": [
          "الميزة",
          "المجاني",
          "Unlimited"
        ],
        "rows": [
          {
            "الميزة": "السعر",
            "المجاني": "0 دولار",
            "Unlimited": "9.95 دولارًا مرة"
          },
          {
            "الميزة": "المجلدات",
            "المجاني": "واحد",
            "Unlimited": "أي عدد"
          },
          {
            "الميزة": "الأسئلة",
            "المجاني": "20 يوميًا",
            "Unlimited": "دون حد يومي"
          },
          {
            "الميزة": "البحث في البريد",
            "المجاني": "لا",
            "Unlimited": "نعم"
          },
          {
            "الميزة": "OCR للمسح",
            "المجاني": "لا",
            "Unlimited": "نعم"
          },
          {
            "الميزة": "تصدير الإجابات",
            "المجاني": "لا",
            "Unlimited": "نعم"
          },
          {
            "الميزة": "إجابات Ollama",
            "المجاني": "لا",
            "Unlimited": "نعم"
          }
        ],
        "note": "يُصفَّر العدّاد عند منتصف الليل، ولا يُحتسب تكرار السؤال في اليوم نفسه. تغطي الشروط حتى حاسوبين لكل ترخيص مع التحديثات. الخطة المجانية للاستخدام الشخصي. الأسعار بالدولار الأمريكي كما أعلنها المطوّر، اطُّلع عليها في 21 ديسمبر 2026."
      },
      "maintenance": {
        "id": "privacy",
        "title": "الخصوصية واستخدام الشبكة",
        "content": [
          "**يقول المطوّر إن مستنداتك لا تغادر الحاسوب أبدًا.** لم تفحص PromptQuorum حركة الشبكة للتطبيق."
        ],
        "items": [
          "تذكر سياسة الخصوصية أن التطبيق قد يتصل بـ [license.xto.au](https://license.xto.au) بمعرّف مجهول للحاسوب للتحقق من الحصة اليومية وتفعيل Unlimited.",
          "في Unlimited تُذكر ضمن السجلات المحفوظة: مفتاح الترخيص وبريدك والحواسيب المفعّلة. وتمر مدفوعات البطاقات عبر Stripe.",
          "تستخدم الإجابات المصاغة تثبيت Ollama تعدّه بنفسك. ويقول المطوّر إن التطبيق لا ينزّل نموذجًا من تلقاء نفسه."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vow Ask Your Files مقابل البدائل",
        "content": [
          "هذه تطبيقات مستندات مدرجة في الدليل أيضًا."
        ],
        "columns": [
          "التطبيق",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "التطبيق": "Vow Ask Your Files",
            "اختره عندما": "تريد اقتباسات على Windows دون إعداد نموذج",
            "السعر": "خطة مجانية؛ 9.95 دولارًا"
          },
          {
            "التطبيق": "[AI Notebook](/ar/power-local-llm/ai-notebook-review)",
            "اختره عندما": "تريد دفترًا مفتوح المصدر وستشغّل Ollama",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اختره عندما": "تريد دردشة مستندات مفتوحة وقابلة للضبط",
            "السعر": "مجاني"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "من المطوّر",
        "content": [
          "ردّ Danny من Vow Apps على هذه المراجعة وقال إن الوقائع تطابق ما ينشره المطوّر. وقد أُدرجت إضافتاه: يشمل البحث في البريد ضمن Unlimited ملفات .msg و.eml إضافةً إلى mbox، ويتيح Unlimited أي عدد من المجلدات. النص التالي هو كلام المطوّر نفسه، وليس تقييمًا مستقلًا من PromptQuorum. أما ما قد يرسله التطبيق عبر الشبكة فراجع قسم الخصوصية أعلاه.",
          "«لماذا بنيناه: البحث العادي يخبرك بالملفات التي تحتوي على كلمة ما، ومع ذلك تفتح عشرين منها لتجد الجملة الواحدة التي تحتاجها. أما دردشة الذكاء الاصطناعي السحابية فتجيب، لكن بعد رفع عقودك وتقاريرك إلى خوادم جهة أخرى. أردنا الإجابة مع صفحتها، دون أن يغادر شيء الحاسوب ودون الحاجة إلى نموذج بحجم عدة غيغابايت أو إلى بطاقة رسومات.»",
          "«لمن هو: لكل من لديه مجلد مستندات يريد استخراج إجابات منه، مثل عقود الإيجار والأدلة والسياسات والتقارير. وهو مناسب لمن لا يستطيع رفع الملفات أو لا يريد ذلك، مثل المحامين والمستشارين والباحثين والطلاب.»",
          "«أفضل ما يقدمه: كل إجابة جملة حقيقية من ملفاتك أنت، مع اسم الملف والصفحة، وهو يقول إنه غير متأكد بدل أن يختلق شيئًا. يعمل على معالج حاسوب عادي ولا يعيد قراءة سوى الملفات التي تغيّرت.»"
        ],
        "note": "— Danny، مطوّر Vow Ask Your Files"
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Vow Ask Your Files مجاني؟",
            "a": "توجد خطة مجانية بمجلد واحد و20 سؤالًا يوميًا. وسعر Unlimited هو 9.95 دولارًا مرة واحدة."
          },
          {
            "q": "هل أحتاج إلى Ollama؟",
            "a": "لا للبحث والاقتباس. نعم لإجابات الذكاء الاصطناعي المحلي المصاغة ضمن Unlimited."
          },
          {
            "q": "هل هو مفتوح المصدر؟",
            "a": "لا. يوزعه المطوّر بشروطه الخاصة ولا ينشر الشيفرة."
          },
          {
            "q": "هل يعمل مع المستندات العربية؟",
            "a": "يقول المطوّر إن البحث بالكلمات يعمل بأي لغة. أما نماذج المعنى فمدرّبة على الإنجليزية والواجهة بالإنجليزية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "Vow Ask Your Files أداة محددة الغرض: إيجاد مقطع في ملفاتك ومعرفة مصدره، ونماذج البحث مضمّنة في المثبّت. تكفي الحصة المجانية لتجربته على مستنداتك.",
          "التحفظات: الشيفرة مغلقة، والمنتج حديث بالإصدار 1.0.0، والبحث بالمعنى مدرّب على الإنجليزية، ولا يذكر المطوّر سوى Windows. لم تختبر PromptQuorum التطبيق، فجودة الإجابات وسرعتها غير متحقق منهما."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Vow Ask Your Files](https://vowapps.com/ask-your-files) — صفحة المنتج: الميزات والصيغ والسعر والإصدار والتاريخ.",
          "[سياسة الخصوصية](https://vowapps.com/privacy) — المعالجة المحلية وخادم التراخيص.",
          "[الشروط](https://vowapps.com/terms) — نطاق الترخيص وحد الحاسوبين والتحديثات.",
          "[صفحة التنزيل](https://vowapps.com/download/ask-your-files) — ملفات التثبيت وملاحظة SmartScreen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة AI Notebook](/ar/power-local-llm/ai-notebook-review) — دفتر مجاني مفتوح المصدر بإجابات مع اقتباس.",
          "[مراجعة AnythingLLM](/ar/power-local-llm/anythingllm-review) — دردشة مستندات بمخزن متجهات مدمج.",
          "[مقارنة تطبيقات المعرفة والاسترجاع](/ar/power-local-llm/local-llm-knowledge-retrieval-compared) — أدوات دردشة المستندات والبحث جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات ذكاء اصطناعي محلي أخرى."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/vow-ask-your-files-review-hero-zh.webp",
    "title": "Vow Ask Your Files评测：Windows本地文档搜索工具",
    "seoTitle": "Vow Ask Your Files评测：本地文档问答工具",
    "intro": "**Vow Ask Your Files是一款闭源的Windows应用，可搜索文档文件夹，并为每个回答显示原文段落和文件。** 本文介绍其功能、免费版限制、哪些数据会离开电脑以及替代方案。",
    "metaDescription": "Vow Ask Your Files在Windows电脑上根据文件夹内容回答问题，并标明文件和原文段落。本文说明免费额度、一次性价格与限制。",
    "twitterDescription": "Vow Ask Your Files评测：带原文引用的Windows文档搜索。已核对来源，未做实测。",
    "audience": "希望在自己的文件中查到带出处的答案、又不想先搭建模型服务的Windows用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vow ask your files review",
    "targetKeywords": [
      "vow ask your files review",
      "vow ask your files",
      "offline document search windows",
      "chat with documents offline",
      "notebooklm alternative windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vow Ask Your Files是XTO Pty Ltd（悉尼）推出的Windows应用，根据文档文件夹回答问题，并引用带文件名和页码的原文。** 默认只做检索和引用；生成式回答需要付费版和自行安装的Ollama。本文依据厂商公开页面，未做上手实测。",
    "quickAnswerTop": {
      "zh": {
        "question": "Vow Ask Your Files能离线使用吗？",
        "answer": "厂商称搜索可完全离线运行，文档保留在电脑上。其隐私政策同时说明，应用可能携带匿名的电脑标识联系授权服务器。",
        "bullets": [
          "免费版：1个文件夹，每天20个问题。",
          "Unlimited：一次性9.95美元，最多2台电脑。",
          "支持Windows 10（1809及以上）和Windows 11（64位）。"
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
        "label": "下载应用",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "主要功能",
        "anchor": "what-it-does"
      },
      {
        "label": "免费版与Unlimited",
        "anchor": "free-and-unlimited"
      },
      {
        "label": "隐私与联网",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "开发者的话",
        "anchor": "from-the-maker"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Vow Ask Your Files是一款可对自己的文档文件夹提问的Windows搜索工具。"
          },
          {
            "type": "plain-terms",
            "text": "选择文件夹并提问，即可得到带文件名和页码的原文引句。"
          }
        ],
        "items": [
          "搜索结合关键词与语义匹配，并对结果重新排序。",
          "两个搜索模型随安装包提供，在CPU上运行。",
          "免费版限1个文件夹、每天20个问题。",
          "邮件搜索、OCR、导出和Ollama生成回答需要Unlimited。",
          "源代码未公开。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "下载Vow Ask Your Files",
        "content": [
          "**从厂商网站下载安装程序或便携版zip。** 无需账户。下载页面提示，Windows SmartScreen可能对新文件发出警告。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[vowapps.com](https://vowapps.com/ask-your-files)"
          },
          {
            "项目": "Windows安装程序",
            "链接": "[下载页面](https://vowapps.com/download/ask-your-files) (`Setup.exe`)"
          },
          {
            "项目": "便携版",
            "链接": "[下载页面](https://vowapps.com/download/ask-your-files) (`.zip`)"
          },
          {
            "项目": "隐私政策",
            "链接": "[vowapps.com/privacy](https://vowapps.com/privacy)"
          },
          {
            "项目": "使用条款",
            "链接": "[vowapps.com/terms](https://vowapps.com/terms)"
          }
        ],
        "note": "页面标示安装程序为117 MB，便携版zip为147 MB。按用户安装，无需管理员权限。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Vow Ask Your Files"
        ],
        "rows": [
          {
            "属性": "版本",
            "Vow Ask Your Files": "1.0.0（2026年11月7日）"
          },
          {
            "属性": "最后更新",
            "Vow Ask Your Files": "2026年11月7日"
          },
          {
            "属性": "许可",
            "Vow Ask Your Files": "专有软件，闭源"
          },
          {
            "属性": "平台",
            "Vow Ask Your Files": "Windows 10 / 11，64位"
          },
          {
            "属性": "内置模型",
            "Vow Ask Your Files": "仅搜索模型"
          },
          {
            "属性": "生成式回答",
            "Vow Ask Your Files": "可选，通过Ollama（Unlimited）"
          },
          {
            "属性": "原文引用",
            "Vow Ask Your Files": "有，含文件和页码"
          },
          {
            "属性": "界面语言",
            "Vow Ask Your Files": "英语"
          },
          {
            "属性": "价格",
            "Vow Ask Your Files": "有免费版；一次性9.95美元"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Vow Ask Your Files能做什么",
        "content": [
          "**应用为文件夹及其子文件夹建立索引，并用文件中的原句回答问题。** 回答卡片标明文件以及页、幻灯片、工作表或行号，给出匹配评级，并可查看上下文。厂商称，没有匹配内容时应用会说明不确定。",
          "支持的格式包括PDF、Word、Excel、PowerPoint、OpenDocument、RTF、纯文本、Markdown、CSV、JSON、代码、HTML、EPUB以及zip内的文件。Unlimited还支持邮件搜索（据开发者介绍，包括.msg、.eml和mbox文件），并借助Windows自带OCR识别扫描件和照片中的文字。",
          "检索使用关键词搜索、bge-small-en-v1.5嵌入模型和MiniLM重排模型。厂商说明语义模型以英语训练，关键词搜索则适用于任何语言。"
        ]
      },
      "details": {
        "id": "free-and-unlimited",
        "title": "免费版与Unlimited的区别",
        "columns": [
          "功能",
          "免费版",
          "Unlimited"
        ],
        "rows": [
          {
            "功能": "价格",
            "免费版": "0美元",
            "Unlimited": "一次性9.95美元"
          },
          {
            "功能": "文件夹",
            "免费版": "1个",
            "Unlimited": "不限数量"
          },
          {
            "功能": "提问次数",
            "免费版": "每天20次",
            "Unlimited": "无每日上限"
          },
          {
            "功能": "邮件搜索",
            "免费版": "无",
            "Unlimited": "有"
          },
          {
            "功能": "扫描件OCR",
            "免费版": "无",
            "Unlimited": "有"
          },
          {
            "功能": "导出回答",
            "免费版": "无",
            "Unlimited": "有"
          },
          {
            "功能": "Ollama回答",
            "免费版": "无",
            "Unlimited": "有"
          }
        ],
        "note": "次数在午夜重置，同一天重复同一问题不再计数。条款规定每个授权最多用于2台电脑，并包含更新。免费版供个人使用。价格为厂商美元标价，2026年12月21日查阅。"
      },
      "maintenance": {
        "id": "privacy",
        "title": "隐私与联网行为",
        "content": [
          "**厂商称您的文档绝不离开电脑。** PromptQuorum未检查该应用的网络流量。"
        ],
        "items": [
          "隐私政策称，应用可能携带匿名电脑标识联系[license.xto.au](https://license.xto.au)，以核对每日额度并激活Unlimited。",
          "对于Unlimited，政策列出会保存授权密钥、邮箱和已激活的电脑。银行卡付款经由Stripe处理。",
          "生成式回答使用您自行安装的Ollama。厂商称应用本身从不下载模型。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vow Ask Your Files与替代方案",
        "content": [
          "目录中还收录了以下文档应用。"
        ],
        "columns": [
          "应用",
          "适合情况",
          "价格"
        ],
        "rows": [
          {
            "应用": "Vow Ask Your Files",
            "适合情况": "想在Windows上直接查到引文且不配置模型",
            "价格": "有免费版；9.95美元"
          },
          {
            "应用": "[AI Notebook](/zh/power-local-llm/ai-notebook-review)",
            "适合情况": "想要免费开源笔记本并愿意运行Ollama",
            "价格": "免费"
          },
          {
            "应用": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适合情况": "想要可配置的开源文档对话工具",
            "价格": "免费"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "开发者的话",
        "content": [
          "Vow Apps 的 Danny 回复了本文，表示文中事实与开发商公布的内容一致。他的两处补充已采纳：Unlimited 的邮件搜索除 mbox 外还支持 .msg 和 .eml 文件，Unlimited 不限文件夹数量。下面是开发者本人的话，并非 PromptQuorum 的独立评价。关于应用可能通过网络发送的数据，请见上文的隐私部分。",
          "“我们为什么做它：普通搜索只能告诉你哪些文件含有某个词，你还是得打开二十个文件才能找到需要的那一句话。云端 AI 聊天能回答，但前提是你的合同和报告已经上传到别人的服务器。我们想要的是答案和它所在的页码，不让任何内容离开电脑，也不需要几个 GB 的模型或显卡。”",
          "“适合谁：任何有一个文档文件夹、需要从中得到答案的人，比如租约、手册、制度和报告。它适合不能或不愿上传文件的人，比如律师、顾问、研究人员和学生。”",
          "“最擅长什么：每个回答都是你自己文件里的一句真实原文，并附带文件和页码；不确定时它会直说，而不是编造内容。它运行在普通电脑的处理器上，只重新读取有变化的文件。”"
        ],
        "note": "— Danny，Vow Ask Your Files 开发者"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Vow Ask Your Files免费吗？",
            "a": "有免费版，限1个文件夹、每天20个问题。Unlimited一次性收费9.95美元。"
          },
          {
            "q": "需要Ollama吗？",
            "a": "搜索和引用不需要。Unlimited中的本地AI生成回答需要。"
          },
          {
            "q": "它是开源软件吗？",
            "a": "不是。厂商按自有条款提供，未公开源代码。"
          },
          {
            "q": "中文文档能用吗？",
            "a": "厂商称关键词搜索适用于任何语言。语义模型以英语训练，界面为英语。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Vow Ask Your Files用途专一：在自己的文件中找到原文并看到出处，搜索模型随安装包提供。免费额度足以用自己的文档试用。",
          "需要注意：闭源，产品尚新（版本1.0.0），语义搜索以英语训练，厂商仅列出Windows。PromptQuorum未做测试，回答质量和速度未经验证。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Vow Ask Your Files](https://vowapps.com/ask-your-files) — 产品页面：功能、格式、价格、版本与日期。",
          "[隐私政策](https://vowapps.com/privacy) — 本地处理与授权服务器。",
          "[使用条款](https://vowapps.com/terms) — 授权范围、2台电脑上限与更新。",
          "[下载页面](https://vowapps.com/download/ask-your-files) — 安装文件与SmartScreen提示。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[AI Notebook点评](/zh/power-local-llm/ai-notebook-review) — 带引用回答的免费开源笔记本。",
          "[AnythingLLM评测](/zh/power-local-llm/anythingllm-review) — 内置向量库的文档对话工具。",
          "[知识与检索应用对比](/zh/power-local-llm/local-llm-knowledge-retrieval-compared) — 文档对话和搜索工具并列比较。",
          "[本地AI应用目录](/zh/directory) — 更多本地AI工具。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/vow-ask-your-files-review-hero-ko.webp",
    "title": "Vow Ask Your Files 리뷰: Windows용 로컬 문서 검색",
    "seoTitle": "Vow Ask Your Files 리뷰: 로컬 문서 검색",
    "intro": "**Vow Ask Your Files는 문서 폴더를 검색해 답변마다 원문 구절과 파일을 보여주는 비공개 소스 Windows 앱입니다.** 기능, 무료 버전의 제한, PC 밖으로 나가는 정보, 대안을 정리합니다.",
    "metaDescription": "Vow Ask Your Files는 Windows PC의 폴더를 바탕으로 질문에 답하고 파일과 원문 구절을 표시합니다. 무료 범위, 1회 구매가, 제한을 정리합니다.",
    "twitterDescription": "Vow Ask Your Files 리뷰: 원문을 인용하는 Windows 문서 검색. 출처 확인, 직접 테스트는 하지 않았습니다.",
    "audience": "모델 서버를 먼저 구축하지 않고 자신의 파일에서 출처가 보이는 답을 찾으려는 Windows 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "vow ask your files review",
    "targetKeywords": [
      "vow ask your files review",
      "vow ask your files",
      "offline document search windows",
      "chat with documents offline",
      "notebooklm alternative windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vow Ask Your Files는 XTO Pty Ltd(시드니)의 Windows 앱으로, 문서 폴더에서 질문에 답하고 파일명과 페이지가 있는 구절을 인용합니다.** 기본 기능은 검색과 인용이며, 문장형 답변에는 유료 버전과 직접 설치한 Ollama가 필요합니다. 이 리뷰는 개발사 페이지를 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Vow Ask Your Files는 인터넷 없이 작동합니까?",
        "answer": "개발사에 따르면 검색은 완전히 오프라인으로 작동하며 문서는 PC에 남습니다. 다만 개인정보처리방침은 익명 PC 식별자를 라이선스 서버에 보낼 수 있다고 밝힙니다.",
        "bullets": [
          "무료: 폴더 1개, 하루 20개 질문.",
          "Unlimited: 9.95달러 1회 결제, PC 2대까지.",
          "Windows 10(1809 이상) 및 Windows 11 64비트."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "앱 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-it-does"
      },
      {
        "label": "무료와 Unlimited",
        "anchor": "free-and-unlimited"
      },
      {
        "label": "개인정보와 네트워크",
        "anchor": "privacy"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "개발자의 말",
        "anchor": "from-the-maker"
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
        "label": "함께 읽기",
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
            "text": "Vow Ask Your Files는 자신의 문서 폴더에 질문하는 Windows용 검색 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "폴더를 고르고 질문하면 파일명과 페이지가 붙은 인용문을 받습니다."
          }
        ],
        "items": [
          "키워드 검색과 의미 검색을 결합하고 결과를 재정렬합니다.",
          "검색 모델 2개가 설치 파일에 포함되며 CPU에서 실행됩니다.",
          "무료 버전은 폴더 1개, 하루 20개 질문까지입니다.",
          "메일 검색, OCR, 내보내기, Ollama 답변에는 Unlimited가 필요합니다.",
          "소스 코드는 공개되어 있지 않습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Vow Ask Your Files 받기",
        "content": [
          "**개발사 웹사이트에서 설치 파일이나 휴대용 zip을 내려받습니다.** 계정은 필요 없습니다. 다운로드 페이지는 새 파일에 대해 Windows SmartScreen이 경고할 수 있다고 안내합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[vowapps.com](https://vowapps.com/ask-your-files)"
          },
          {
            "항목": "Windows 설치 파일",
            "링크": "[다운로드 페이지](https://vowapps.com/download/ask-your-files) (`Setup.exe`)"
          },
          {
            "항목": "휴대용 버전",
            "링크": "[다운로드 페이지](https://vowapps.com/download/ask-your-files) (`.zip`)"
          },
          {
            "항목": "개인정보처리방침",
            "링크": "[vowapps.com/privacy](https://vowapps.com/privacy)"
          },
          {
            "항목": "이용 약관",
            "링크": "[vowapps.com/terms](https://vowapps.com/terms)"
          }
        ],
        "note": "설치 파일은 117 MB, 휴대용 zip은 147 MB로 표시됩니다. 관리자 권한 없이 사용자별로 설치합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Vow Ask Your Files"
        ],
        "rows": [
          {
            "속성": "버전",
            "Vow Ask Your Files": "1.0.0 (2026년 11월 7일)"
          },
          {
            "속성": "마지막 업데이트",
            "Vow Ask Your Files": "2026년 11월 7일"
          },
          {
            "속성": "라이선스",
            "Vow Ask Your Files": "독점, 비공개 소스"
          },
          {
            "속성": "플랫폼",
            "Vow Ask Your Files": "Windows 10 / 11, 64비트"
          },
          {
            "속성": "내장 모델",
            "Vow Ask Your Files": "검색 모델만"
          },
          {
            "속성": "문장형 답변",
            "Vow Ask Your Files": "선택, Ollama 사용(Unlimited)"
          },
          {
            "속성": "구절 인용",
            "Vow Ask Your Files": "지원, 파일과 페이지 표시"
          },
          {
            "속성": "화면 언어",
            "Vow Ask Your Files": "영어"
          },
          {
            "속성": "가격",
            "Vow Ask Your Files": "무료 버전; 9.95달러 1회"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Vow Ask Your Files가 하는 일",
        "content": [
          "**앱은 하위 폴더를 포함한 폴더를 색인하고 파일에서 인용한 문장으로 답합니다.** 답변 카드는 파일과 페이지, 슬라이드, 시트 또는 줄을 표시하고 일치 정도를 평가하며 앞뒤 문맥을 보여줍니다. 개발사에 따르면 일치하는 내용이 없으면 확실하지 않다고 알립니다.",
          "지원 형식에는 PDF, Word, Excel, PowerPoint, OpenDocument, RTF, 텍스트, Markdown, CSV, JSON, 코드, HTML, EPUB, zip 내부 파일이 포함됩니다. Unlimited는 이메일 검색(개발자에 따르면 .msg, .eml, mbox 파일)과, Windows 자체 OCR을 이용한 스캔본·사진 문자 인식을 추가합니다.",
          "검색에는 키워드 검색, bge-small-en-v1.5 임베딩 모델, MiniLM 재정렬 모델을 사용합니다. 개발사는 의미 검색 모델이 영어로 학습되었고 키워드 검색은 어떤 언어에서도 작동한다고 설명합니다."
        ]
      },
      "details": {
        "id": "free-and-unlimited",
        "title": "무료 버전과 Unlimited",
        "columns": [
          "기능",
          "무료",
          "Unlimited"
        ],
        "rows": [
          {
            "기능": "가격",
            "무료": "0달러",
            "Unlimited": "9.95달러 1회"
          },
          {
            "기능": "폴더",
            "무료": "1개",
            "Unlimited": "제한 없음"
          },
          {
            "기능": "질문",
            "무료": "하루 20개",
            "Unlimited": "일일 제한 없음"
          },
          {
            "기능": "메일 검색",
            "무료": "없음",
            "Unlimited": "있음"
          },
          {
            "기능": "스캔 OCR",
            "무료": "없음",
            "Unlimited": "있음"
          },
          {
            "기능": "답변 내보내기",
            "무료": "없음",
            "Unlimited": "있음"
          },
          {
            "기능": "Ollama 답변",
            "무료": "없음",
            "Unlimited": "있음"
          }
        ],
        "note": "횟수는 자정에 초기화되며 같은 날 같은 질문은 다시 세지 않습니다. 약관상 라이선스 하나로 PC 2대까지 사용하며 업데이트가 포함됩니다. 무료 버전은 개인용입니다. 가격은 2026년 12월 21일에 확인한 개발사의 미국 달러 표시가입니다."
      },
      "maintenance": {
        "id": "privacy",
        "title": "개인정보와 네트워크 사용",
        "content": [
          "**개발사는 문서가 PC를 벗어나지 않는다고 밝힙니다.** PromptQuorum은 앱의 네트워크 트래픽을 조사하지 않았습니다."
        ],
        "items": [
          "개인정보처리방침에 따르면 일일 한도 확인과 Unlimited 활성화를 위해 익명 PC 식별자로 [license.xto.au](https://license.xto.au)에 접속할 수 있습니다.",
          "Unlimited의 경우 라이선스 키, 이메일 주소, 활성화한 PC가 저장 항목으로 안내됩니다. 카드 결제는 Stripe를 거칩니다.",
          "문장형 답변은 직접 설치한 Ollama를 사용합니다. 개발사에 따르면 앱이 스스로 모델을 내려받지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vow Ask Your Files와 대안",
        "content": [
          "다음 문서 앱도 디렉터리에 있습니다."
        ],
        "columns": [
          "앱",
          "선택 기준",
          "가격"
        ],
        "rows": [
          {
            "앱": "Vow Ask Your Files",
            "선택 기준": "모델 설정 없이 Windows에서 인용 검색을 원할 때",
            "가격": "무료 버전; 9.95달러"
          },
          {
            "앱": "[AI Notebook](/ko/power-local-llm/ai-notebook-review)",
            "선택 기준": "무료 오픈소스 노트를 원하고 Ollama를 쓸 때",
            "가격": "무료"
          },
          {
            "앱": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "선택 기준": "설정 가능한 오픈소스 문서 채팅을 원할 때",
            "가격": "무료"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "개발자의 말",
        "content": [
          "Vow Apps의 Danny가 이 리뷰에 답신을 보내, 사실관계가 개발사가 공개한 내용과 일치한다고 알려 왔습니다. 그가 덧붙인 두 가지를 반영했습니다. Unlimited의 이메일 검색은 mbox뿐 아니라 .msg와 .eml 파일도 지원하며, Unlimited에서는 폴더 수에 제한이 없습니다. 아래는 개발자의 말이며 PromptQuorum의 독립적인 평가가 아닙니다. 앱이 네트워크로 전송할 수 있는 내용은 위의 개인정보 항목을 참고하십시오.",
          "“만든 이유: 일반 검색은 어떤 파일에 그 단어가 들어 있는지만 알려 주기 때문에, 필요한 한 문장을 찾으려면 결국 파일 스무 개를 열어 봐야 합니다. 클라우드 AI 채팅은 답해 주지만, 계약서와 보고서를 다른 회사의 서버에 올린 뒤에야 가능합니다. 저희는 아무것도 PC 밖으로 나가지 않고, 수 GB짜리 모델이나 그래픽 카드 없이도 답과 그 페이지를 얻을 수 있기를 바랐습니다.”",
          "“대상: 임대차 계약서, 매뉴얼, 규정, 보고서처럼 답을 찾아야 하는 문서 폴더가 있는 모든 분입니다. 파일을 올릴 수 없거나 올리고 싶지 않은 변호사, 컨설턴트, 연구자, 학생에게 알맞습니다.”",
          "“가장 잘하는 일: 모든 답변은 사용자 자신의 파일에 있는 실제 문장이며 파일과 페이지가 함께 표시되고, 확신이 없을 때는 지어내지 않고 모른다고 말합니다. 일반 PC의 프로세서에서 실행되며 변경된 파일만 다시 읽습니다.”"
        ],
        "note": "— Danny, Vow Ask Your Files 개발자"
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Vow Ask Your Files는 무료입니까?",
            "a": "폴더 1개, 하루 20개 질문의 무료 버전이 있습니다. Unlimited는 9.95달러를 한 번 결제합니다."
          },
          {
            "q": "Ollama가 필요합니까?",
            "a": "검색과 인용에는 필요 없습니다. Unlimited의 로컬 AI 문장형 답변에는 필요합니다."
          },
          {
            "q": "오픈소스입니까?",
            "a": "아닙니다. 개발사 약관에 따라 제공되며 소스 코드는 공개되지 않습니다."
          },
          {
            "q": "한국어 문서에서도 작동합니까?",
            "a": "개발사에 따르면 키워드 검색은 어떤 언어에서도 작동합니다. 의미 검색 모델은 영어로 학습되었고 화면은 영어입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Vow Ask Your Files는 용도가 분명한 도구입니다. 자신의 파일에서 구절을 찾아 출처를 확인하며 검색 모델은 설치 파일에 포함됩니다. 무료 한도로도 자신의 문서에 맞는지 확인할 수 있습니다.",
          "유의할 점은 비공개 소스, 아직 1.0.0인 신생 제품, 영어로 학습된 의미 검색, 개발사가 Windows만 안내한다는 점입니다. PromptQuorum은 앱을 테스트하지 않아 답변 품질과 속도는 확인되지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Vow Ask Your Files](https://vowapps.com/ask-your-files) — 제품 페이지: 기능, 형식, 가격, 버전과 날짜.",
          "[개인정보처리방침](https://vowapps.com/privacy) — 로컬 처리와 라이선스 서버.",
          "[이용 약관](https://vowapps.com/terms) — 라이선스 범위, PC 2대 제한, 업데이트.",
          "[다운로드 페이지](https://vowapps.com/download/ask-your-files) — 설치 파일과 SmartScreen 안내."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[AI Notebook 리뷰](/ko/power-local-llm/ai-notebook-review) — 출처를 인용해 답하는 무료 오픈소스 노트.",
          "[AnythingLLM 리뷰](/ko/power-local-llm/anythingllm-review) — 벡터 저장소를 내장한 문서 채팅.",
          "[지식·검색 앱 비교](/ko/power-local-llm/local-llm-knowledge-retrieval-compared) — 문서 채팅과 검색 도구 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
