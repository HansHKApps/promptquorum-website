// Docspell Review: self-hosted document management with OCR and a locally trained tagging model
// Slug: docspell-review
// Facts read 2026-12-23 from docspell.org (docs: features, install quick start, prerequisites, Docker, Raspberry Pi, file processing, registration, custom mappings, Android client, changelog) and github.com/eikek/docspell (README, GitHub API, Releases).
// Not hands-on tested, no network capture. Docspell is not an LLM app; the review says so plainly. Stale-project warning is OFF (release v0.44.0 on 2026-12-12). No HQ flag: single maintainer, no privacy policy, imprint or terms page found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/docspell-review-hero-en.webp",
    "title": "Docspell Review: Self-Hosted Document Management with OCR and Local Auto-Tagging",
    "seoTitle": "Docspell Review: Self-Hosted Document Manager with OCR",
    "intro": "Docspell is an open-source document management system that you run on your own server. It runs OCR on scans, makes them searchable and suggests tags, correspondents and dates with models trained on your own documents. This review covers installation, what its “AI” actually is, what stays on your server and what to compare.",
    "metaDescription": "Docspell is a self-hosted AGPL document manager with OCR, full-text search and tag suggestions from a model trained on your own files. Setup and limits.",
    "twitterDescription": "Docspell review: self-hosted document management with OCR, search and tag suggestions from a model trained on your own files.",
    "audience": "Households, families and small teams who want a searchable paper archive on their own server and can run Docker.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docspell review",
    "targetKeywords": [
      "docspell review",
      "docspell ocr",
      "docspell self hosted",
      "self-hosted document management",
      "open source dms"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docspell is a self-hosted document manager that runs OCR on scans and suggests tags, correspondents and dates with models trained on your own documents.** It is not a chat or LLM app: its documentation says the AI features rely on the Stanford NLP library and names no cloud model.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Docspell send my documents to a cloud AI?",
        "answer": "The documentation describes no cloud AI and no LLM. OCR uses Tesseract, and the tag and correspondent suggestions come from a classifier trained on your own documents plus named-entity recognition from the Stanford NLP library, all inside the part of Docspell that you host.",
        "bullets": [
          "AGPL-3.0 licence, free to self-host.",
          "Docker Compose, .deb or zip packages, Nix or Helm; without Docker you install Java 17 and the OCR tools yourself.",
          "The Raspberry Pi page advises 4 GB of RAM for processing, a database and search on one board."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Docspell",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-docspell"
      },
      {
        "label": "How It Runs",
        "anchor": "how-it-runs"
      },
      {
        "label": "How to Set Up Docspell",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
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
        "label": "Privacy and Limits",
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
            "text": "Docspell is an open-source, self-hosted document management system that runs OCR on scanned documents and suggests tags and correspondents."
          },
          {
            "type": "plain-terms",
            "text": "You scan or upload paperwork, Docspell reads the text, files it and learns from how you tag your own documents."
          }
        ],
        "items": [
          "Reads PDF, Office and OpenDocument files, RTF, images, HTML, text, zip and eml e-mail files and converts them to PDF.",
          "Searches full text through Apache Solr or PostgreSQL, with a query language, bookmarks and dashboards.",
          "Has a REST API, a command-line tool called dsc, an upload-only Android app and OpenID Connect sign-in.",
          "Version 0.44.0 was released on 12 December 2026.",
          "According to its documentation, your original files are never modified."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Docspell. This review rests on the project’s own published pages."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Docspell",
        "content": [
          "**Clone the `docspell/docker` repository, change the secrets in the compose file and run `docker-compose up -d`; the web interface opens at `http://localhost:7880`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[docspell.org](https://docspell.org)"
          },
          {
            "Item": "Source code",
            "Link": "[Docspell on GitHub](https://github.com/eikek/docspell)"
          },
          {
            "Item": "Documentation",
            "Link": "[Docspell documentation](https://docspell.org/docs/)"
          },
          {
            "Item": "Quick start",
            "Link": "[Install quick start](https://docspell.org/docs/install/quickstart/)"
          },
          {
            "Item": "Docker setup",
            "Link": "[docspell/docker on GitHub](https://github.com/docspell/docker)"
          },
          {
            "Item": "Android client",
            "Link": "[Upload-only Android app](https://docspell.org/docs/tools/android/)"
          }
        ],
        "note": "A terminal with Docker is required for the quick start. Without Docker, the Releases page offers .zip and .deb packages that need Java 17 plus Tesseract, Ghostscript and other tools. By default anyone who can reach the server can create an account, so restrict sign-ups before exposing it. No privacy policy or imprint page was found on docspell.org."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Docspell"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Docspell": "0.44.0"
          },
          {
            "Attribute": "Last updated",
            "Docspell": "30 December 2026"
          },
          {
            "Attribute": "Licence",
            "Docspell": "AGPL-3.0 or later"
          },
          {
            "Attribute": "Platform",
            "Docspell": "Self-hosted: Docker, .deb, zip, Nix, Helm"
          },
          {
            "Attribute": "OCR",
            "Docspell": "Tesseract, optional OCRmyPDF"
          },
          {
            "Attribute": "Text analysis",
            "Docspell": "Stanford NLP classifier, no LLM"
          },
          {
            "Attribute": "Price",
            "Docspell": "Free to self-host"
          },
          {
            "Attribute": "Maintainer",
            "Docspell": "Open-source project (eikek and contributors)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docspell",
        "title": "What Docspell Does",
        "content": [
          "**Docspell turns piles of scans, e-mails and files into a searchable archive with tags, correspondents and other metadata.** Uploaded files are converted to PDF, image-only PDFs become searchable PDF/A files and, according to the documentation, your original files are never modified.",
          "Text analysis suggests tags, correspondents and dates. A classifier is trained periodically from a collective’s own documents, and Stanford NLP finds organisation and person names; Docspell also derives rules from your address book. The documentation calls these its AI features.",
          "The language models for name recognition exist for German, English, French and Spanish. For other languages, Docspell relies on rules built from your address book.",
          "Documents arrive by upload, upload URL, IMAP mailbox, SMTP gateway or a watched folder, and are found again with full-text search, a query language and bookmarks.",
          "Several users can share one account, called a collective, and documents can be shared by public links, optionally password-protected, or sent by e-mail."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "How Docspell Runs and What Its AI Needs",
        "content": [
          "**Docspell has two parts: a REST server and joex, the component that processes documents.** They can run on different machines and be scaled independently."
        ],
        "columns": [
          "Setting",
          "Purpose"
        ],
        "rows": [
          {
            "Setting": "REST server",
            "Purpose": "Web interface and API; needs only Java"
          },
          {
            "Setting": "Joex",
            "Purpose": "Runs conversion, OCR and text analysis"
          },
          {
            "Setting": "Tesseract, OCRmyPDF",
            "Purpose": "OCR; OCRmyPDF adds a text layer to scanned PDFs"
          },
          {
            "Setting": "Classification",
            "Purpose": "Optional model trained periodically from your documents"
          },
          {
            "Setting": "`nlp.mode`",
            "Purpose": "`full` uses most memory; `basic` suits small boards"
          },
          {
            "Setting": "Database",
            "Purpose": "PostgreSQL, MariaDB or embedded H2"
          },
          {
            "Setting": "Full-text search",
            "Purpose": "Optional: Apache Solr or PostgreSQL"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Docspell",
        "numberedItems": [
          "Clone `https://github.com/docspell/docker` and change into its `docker-compose` folder.",
          "Change the secrets in the compose file.",
          "Start everything with `docker-compose up -d`.",
          "Open `http://localhost:7880`, sign up and log in; use the same name for collective and user at first.",
          "Before the server is reachable from outside, restrict who may create accounts."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "The docs advise 4 GB of RAM on a Raspberry Pi class board when the database and Solr run beside processing, and `nlp.mode=basic` with a pool size of 1.",
          "Their example: a 6-page German scan took 3 minutes 20 seconds on an Intel Atom x5 board with 4 GB.",
          "Without Docker you need Java 17; the processing component also needs Tesseract, Ghostscript and other tools."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "Scan with your phone and send the file through the upload-only Android app.",
          "Have Docspell read a mailbox over IMAP and import invoices that arrive by e-mail.",
          "Find a document with full-text search and save the query as a bookmark."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "Leaving sign-up open on a server reachable from the internet; by default everyone can create an account.",
          "Office files fail to convert because the separate `unoserver` daemon is not running.",
          "Poor OCR on skewed scans: `unpaper` is optional but the docs recommend it.",
          "Running too many jobs on a small machine; set the joex pool size to 1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Docspell runs on your own server, and its documentation names no cloud service for OCR or text analysis.**"
        ],
        "items": [
          "Optional integrations contact what you configure: IMAP mailboxes, e-mail sending, and notifications through Matrix or Gotify.",
          "Sign-up is open by default; the documentation recommends locking it down, or using invitation mode, before the server is reachable from outside.",
          "OpenID Connect sign-in and two-factor authentication with TOTP are built in.",
          "Training the classifier is resource-intensive; the documentation says the defaults might need a 1.4 GB heap with many large documents.",
          "Documents cannot be modified or versioned, and there is no fine-grained permission management.",
          "No privacy policy or imprint page was found on docspell.org.",
          "Check your obligations before storing other people’s personal data in the archive."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docspell vs. Alternatives",
        "content": [
          "These also organise or read your files with local tools."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Docspell",
            "Pick it when": "You want a server-side archive with OCR, tags and e-mail import",
            "Price": "Free, self-hosted"
          },
          {
            "Tool": "[StratoSort](/power-local-llm/stratosort-review)",
            "Pick it when": "You want a desktop app that sorts local files with local models",
            "Price": "Free for noncommercial use"
          },
          {
            "Tool": "[AI File Sorter](/power-local-llm/ai-file-sorter-review)",
            "Pick it when": "You want folder and file-name suggestions on your desktop",
            "Price": "Free core app"
          },
          {
            "Tool": "[Stirling PDF](/power-local-llm/stirling-pdf-review)",
            "Pick it when": "You need to edit, OCR or convert PDFs, not archive them",
            "Price": "Free tier, paid plans"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which languages work for OCR and text analysis?",
            "a": "OCR runs on Tesseract, configured per language. The default configuration ships custom OCR settings for Japanese and vertical Japanese, and the documentation names Chinese, Japanese and Korean as the languages that need such mappings. Name-recognition models exist for German, English, French and Spanish, and the web interface gained Japanese and Brazilian Portuguese in 0.44.0."
          },
          {
            "q": "Can I run it without Docker?",
            "a": "Yes. The Releases page has .zip and .deb packages for the REST server and joex. They need Java 17 and external tools such as Tesseract, Ghostscript and an unoserver for Office files. Nix and Helm are also documented."
          },
          {
            "q": "Is there a mobile app?",
            "a": "There is an Android app that only uploads files to your server, for example from a scanner app through the Share menu. The web interface itself is described as mobile-friendly."
          },
          {
            "q": "Can several people use it?",
            "a": "Several users can share one account. Two-factor authentication and OpenID Connect are built in, but the documentation lists no fine-grained permission management."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Docspell suits households and small teams that want a searchable, self-hosted paper archive with OCR, tagging help and e-mail import, and are comfortable running Docker.",
          "The reservations: it is not an LLM app and the documentation describes no chat or question-answering feature, processing depends on several external tools, documents cannot be edited and there is no fine-grained permission management."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Docspell](https://docspell.org) — project website.",
          "[Features](https://docspell.org/docs/features/) — feature list and limitations.",
          "[Install quick start](https://docspell.org/docs/install/quickstart/) — Docker, packages, Nix.",
          "[Prerequisites](https://docspell.org/docs/install/prereq/) — Java and external tools.",
          "[File processing](https://docspell.org/docs/joex/file-processing/) — OCR and text analysis.",
          "[Raspberry Pi](https://docspell.org/docs/install/rpi/) — memory notes and arm images.",
          "[Releases](https://github.com/eikek/docspell/releases) — version 0.44.0.",
          "[docspell/docker](https://github.com/docspell/docker)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Photonix Review](/power-local-llm/photonix-review) — a self-hosted photo library with on-server models.",
          "[StratoSort Review](/power-local-llm/stratosort-review) — a desktop file organizer with local models.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://docspell.org",
    "nugget": {
      "angle": "tag suggestions learned from your own documents",
      "fact": "Docspell suggests tags, correspondents and dates with a classifier trained on your own documents, using Stanford NLP on the server you host.",
      "sourceUrl": "https://github.com/eikek/docspell#readme",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/docspell-review-hero-de.webp",
    "title": "Docspell Rezension: Selbst gehostetes Dokumentenmanagement mit OCR und lokalem Auto-Tagging",
    "seoTitle": "Docspell Rezension: Dokumentenmanagement selbst hosten",
    "intro": "Docspell ist ein Open-Source-Dokumentenmanagementsystem, das Sie auf Ihrem eigenen Server betreiben. Es führt OCR auf Scans aus, macht sie durchsuchbar und schlägt Tags, Korrespondenten und Datumsangaben mit Modellen vor, die auf Ihren eigenen Dokumenten trainiert werden. Diese Rezension zeigt Installation, was die „KI“ tatsächlich ist, was auf Ihrem Server bleibt und was sich zum Vergleich anbietet.",
    "metaDescription": "Docspell ist ein selbst gehostetes AGPL-Dokumentenmanagement mit OCR, Volltextsuche und Tag-Vorschlägen aus einem auf Ihren Dateien trainierten Modell.",
    "twitterDescription": "Docspell Rezension: selbst gehostetes Dokumentenmanagement mit OCR, Suche und Tag-Vorschlägen aus einem auf Ihren Dateien trainierten Modell.",
    "audience": "Haushalte, Familien und kleine Teams, die ein durchsuchbares Papierarchiv auf dem eigenen Server wollen und Docker betreiben können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docspell review",
    "targetKeywords": [
      "docspell test",
      "docspell ocr",
      "docspell selbst hosten",
      "dokumentenmanagement selbst hosten",
      "open source dms"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docspell ist ein selbst gehosteter Dokumentenmanager, der OCR auf Scans ausführt und Tags, Korrespondenten und Datumsangaben mit Modellen vorschlägt, die auf Ihren eigenen Dokumenten trainiert werden.** Es ist keine Chat- oder LLM-App: Laut Dokumentation stützen sich die KI-Funktionen auf die Stanford-NLP-Bibliothek, ein Cloud-Modell wird nicht genannt.",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet Docspell meine Dokumente an eine Cloud-KI?",
        "answer": "Die Dokumentation beschreibt weder eine Cloud-KI noch ein LLM. Die OCR nutzt Tesseract, und die Vorschläge für Tags und Korrespondenten stammen aus einem auf Ihren Dokumenten trainierten Klassifikator sowie der Entitätserkennung der Stanford-NLP-Bibliothek, alles in dem Teil von Docspell, den Sie selbst hosten.",
        "bullets": [
          "AGPL-3.0-Lizenz, Selbsthosting kostenlos.",
          "Docker Compose, .deb- oder zip-Pakete, Nix oder Helm; ohne Docker installieren Sie Java 17 und die OCR-Werkzeuge selbst.",
          "Die Raspberry-Pi-Seite empfiehlt 4 GB RAM für Verarbeitung, Datenbank und Suche auf einer Platine."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Docspell holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-docspell"
      },
      {
        "label": "So läuft es",
        "anchor": "how-it-runs"
      },
      {
        "label": "Docspell einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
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
        "label": "Datenschutz und Grenzen",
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
            "text": "Docspell ist ein quelloffenes, selbst gehostetes Dokumentenmanagementsystem, das gescannte Dokumente per OCR liest und Tags sowie Korrespondenten vorschlägt."
          },
          {
            "type": "plain-terms",
            "text": "Sie scannen oder laden Unterlagen hoch, Docspell liest den Text, legt sie ab und lernt aus der Art, wie Sie Ihre eigenen Dokumente verschlagworten."
          }
        ],
        "items": [
          "Liest PDF, Office- und OpenDocument-Dateien, RTF, Bilder, HTML, Text, zip und eml-E-Mails und wandelt sie in PDF um.",
          "Volltextsuche über Apache Solr oder PostgreSQL, mit Abfragesprache, Lesezeichen und Dashboards.",
          "Bietet eine REST-API, das Kommandozeilenwerkzeug dsc, eine reine Upload-App für Android und Anmeldung über OpenID Connect.",
          "Version 0.44.0 erschien am 12. Dezember 2026.",
          "Laut Dokumentation bleiben Ihre Originaldateien unverändert."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Docspell nicht selbst praktisch getestet. Diese Rezension stützt sich auf die veröffentlichten Seiten des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Docspell holen",
        "content": [
          "**Klonen Sie das Repository `docspell/docker`, ändern Sie die Geheimnisse in der Compose-Datei und führen Sie `docker-compose up -d` aus; die Weboberfläche öffnet sich unter `http://localhost:7880`.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[docspell.org](https://docspell.org)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Docspell auf GitHub](https://github.com/eikek/docspell)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Docspell-Dokumentation](https://docspell.org/docs/)"
          },
          {
            "Angebot": "Schnellstart",
            "Link": "[Schnellstart zur Installation](https://docspell.org/docs/install/quickstart/)"
          },
          {
            "Angebot": "Docker-Setup",
            "Link": "[docspell/docker auf GitHub](https://github.com/docspell/docker)"
          },
          {
            "Angebot": "Android-Client",
            "Link": "[Reine Upload-App für Android](https://docspell.org/docs/tools/android/)"
          }
        ],
        "note": "Für den Schnellstart ist ein Terminal mit Docker nötig. Ohne Docker bietet die Releases-Seite .zip- und .deb-Pakete, die Java 17 sowie Tesseract, Ghostscript und weitere Werkzeuge voraussetzen. Standardmäßig kann sich jeder, der den Server erreicht, ein Konto anlegen; schränken Sie die Registrierung ein, bevor Sie ihn freigeben. Auf docspell.org wurde weder eine Datenschutzerklärung noch ein Impressum gefunden."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Docspell"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Docspell": "0.44.0"
          },
          {
            "Merkmal": "Letztes Update",
            "Docspell": "30. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Docspell": "AGPL-3.0 oder neuer"
          },
          {
            "Merkmal": "Plattform",
            "Docspell": "Selbst gehostet: Docker, .deb, zip, Nix, Helm"
          },
          {
            "Merkmal": "OCR",
            "Docspell": "Tesseract, optional OCRmyPDF"
          },
          {
            "Merkmal": "Textanalyse",
            "Docspell": "Stanford-NLP-Klassifikator, kein LLM"
          },
          {
            "Merkmal": "Preis",
            "Docspell": "Selbsthosting kostenlos"
          },
          {
            "Merkmal": "Betreiber",
            "Docspell": "Open-Source-Projekt (eikek und Mitwirkende)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docspell",
        "title": "Was Docspell macht",
        "content": [
          "**Docspell verwandelt Stapel von Scans, E-Mails und Dateien in ein durchsuchbares Archiv mit Tags, Korrespondenten und weiteren Metadaten.** Hochgeladene Dateien werden in PDF umgewandelt, reine Bild-PDFs werden zu durchsuchbaren PDF/A-Dateien, und laut Dokumentation bleiben Ihre Originale unverändert.",
          "Die Textanalyse schlägt Tags, Korrespondenten und Datumsangaben vor. Ein Klassifikator wird regelmäßig aus den eigenen Dokumenten eines Kollektivs trainiert, und Stanford NLP erkennt Organisations- und Personennamen; zusätzlich leitet Docspell Regeln aus Ihrem Adressbuch ab. Die Dokumentation nennt dies seine KI-Funktionen.",
          "Die Sprachmodelle für die Namenserkennung gibt es für Deutsch, Englisch, Französisch und Spanisch. Für andere Sprachen stützt sich Docspell auf Regeln aus Ihrem Adressbuch.",
          "Dokumente kommen per Upload, Upload-URL, IMAP-Postfach, SMTP-Gateway oder überwachtem Ordner an und werden über Volltextsuche, Abfragesprache und Lesezeichen wiedergefunden.",
          "Mehrere Benutzer können sich ein Konto teilen, ein sogenanntes Kollektiv, und Dokumente lassen sich über öffentliche, optional passwortgeschützte Links teilen oder per E-Mail versenden."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "So läuft Docspell und was die KI braucht",
        "content": [
          "**Docspell besteht aus zwei Teilen: einem REST-Server und Joex, der Komponente, die Dokumente verarbeitet.** Sie können auf verschiedenen Rechnern laufen und sich unabhängig skalieren lassen."
        ],
        "columns": [
          "Einstellung",
          "Zweck"
        ],
        "rows": [
          {
            "Einstellung": "REST-Server",
            "Zweck": "Weboberfläche und API; braucht nur Java"
          },
          {
            "Einstellung": "Joex",
            "Zweck": "Führt Umwandlung, OCR und Textanalyse aus"
          },
          {
            "Einstellung": "Tesseract, OCRmyPDF",
            "Zweck": "OCR; OCRmyPDF ergänzt gescannte PDFs um Text"
          },
          {
            "Einstellung": "Klassifikation",
            "Zweck": "Optionales, regelmäßig aus Ihren Dokumenten trainiertes Modell"
          },
          {
            "Einstellung": "`nlp.mode`",
            "Zweck": "`full` braucht am meisten Speicher; `basic` für kleine Boards"
          },
          {
            "Einstellung": "Datenbank",
            "Zweck": "PostgreSQL, MariaDB oder eingebettetes H2"
          },
          {
            "Einstellung": "Volltextsuche",
            "Zweck": "Optional: Apache Solr oder PostgreSQL"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Docspell einrichten",
        "numberedItems": [
          "`https://github.com/docspell/docker` klonen und in den Ordner `docker-compose` wechseln.",
          "Die Secrets in der Compose-Datei ändern.",
          "Alles mit `docker-compose up -d` starten.",
          "`http://localhost:7880` öffnen, registrieren und anmelden; anfangs denselben Namen für Collective und Benutzer verwenden.",
          "Bevor der Server von außen erreichbar ist, die Kontoerstellung einschränken."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "Die Dokumentation rät auf Raspberry-Pi-artigen Boards zu 4 GB RAM, wenn Datenbank und Solr mitlaufen, sowie zu `nlp.mode=basic` und Pool-Größe 1.",
          "Ihr Beispiel: Ein 6-seitiger deutscher Scan dauerte auf einem Intel-Atom-x5-Board mit 4 GB 3 Minuten 20 Sekunden.",
          "Ohne Docker braucht es Java 17; die Verarbeitung benötigt zudem Tesseract, Ghostscript und weitere Werkzeuge."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "Mit dem Handy scannen und die Datei über die reine Upload-App für Android senden.",
          "Docspell ein Postfach per IMAP lesen und per E-Mail eintreffende Rechnungen importieren lassen.",
          "Dokumente per Volltextsuche finden und die Abfrage als Lesezeichen speichern."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "Die Registrierung auf einem aus dem Internet erreichbaren Server offen lassen; standardmäßig kann jeder ein Konto anlegen.",
          "Office-Dateien werden nicht konvertiert, weil der separate Dienst `unoserver` nicht läuft.",
          "Schlechte OCR bei schiefen Scans: `unpaper` ist optional, die Dokumentation empfiehlt es.",
          "Zu viele Aufgaben auf schwacher Hardware; die Pool-Größe von joex auf 1 setzen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Docspell läuft auf Ihrem eigenen Server, und die Dokumentation nennt keinen Cloud-Dienst für OCR oder Textanalyse.**"
        ],
        "items": [
          "Optionale Integrationen kontaktieren, was Sie konfigurieren: IMAP-Postfächer, E-Mail-Versand und Benachrichtigungen über Matrix oder Gotify.",
          "Die Registrierung ist standardmäßig offen; die Dokumentation empfiehlt, sie zu sperren oder den Einladungsmodus zu nutzen, bevor der Server von außen erreichbar ist.",
          "Anmeldung über OpenID Connect und Zwei-Faktor-Authentifizierung per TOTP sind eingebaut.",
          "Das Training des Klassifikators ist ressourcenintensiv; laut Dokumentation können die Standardwerte bei vielen großen Dokumenten einen Heap von 1,4 GB brauchen.",
          "Dokumente lassen sich nicht ändern oder versionieren, und eine feingranulare Rechteverwaltung gibt es nicht.",
          "Auf docspell.org wurde weder eine Datenschutzerklärung noch ein Impressum gefunden.",
          "Prüfen Sie Ihre Pflichten, bevor Sie personenbezogene Daten anderer im Archiv ablegen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docspell im Vergleich mit Alternativen",
        "content": [
          "Auch diese ordnen oder lesen Ihre Dateien mit lokalen Werkzeugen."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Docspell",
            "Sinnvoll, wenn": "Sie wollen ein Server-Archiv mit OCR, Tags und E-Mail-Import",
            "Preis": "Kostenlos, selbst gehostet"
          },
          {
            "Werkzeug": "[StratoSort](/de/power-local-llm/stratosort-review)",
            "Sinnvoll, wenn": "Sie wollen eine Desktop-App, die Dateien mit lokalen Modellen sortiert",
            "Preis": "Kostenlos für nichtkommerzielle Nutzung"
          },
          {
            "Werkzeug": "[AI File Sorter](/de/power-local-llm/ai-file-sorter-review)",
            "Sinnvoll, wenn": "Sie wollen Ordner- und Dateinamen-Vorschläge auf dem Desktop",
            "Preis": "Kernapp kostenlos"
          },
          {
            "Werkzeug": "[Stirling PDF](/de/power-local-llm/stirling-pdf-review)",
            "Sinnvoll, wenn": "Sie wollen PDFs bearbeiten, per OCR lesen oder umwandeln, nicht archivieren",
            "Preis": "Gratis-Stufe, bezahlte Tarife"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Welche Sprachen funktionieren bei OCR und Textanalyse?",
            "a": "Die OCR läuft über Tesseract, pro Sprache konfiguriert. Die Standardkonfiguration bringt eigene OCR-Einstellungen für Japanisch und vertikales Japanisch mit, und die Dokumentation nennt Chinesisch, Japanisch und Koreanisch als Sprachen, die solche Zuordnungen brauchen. Modelle zur Namenserkennung gibt es für Deutsch, Englisch, Französisch und Spanisch, und die Weboberfläche erhielt in 0.44.0 Japanisch und brasilianisches Portugiesisch."
          },
          {
            "q": "Kann ich es ohne Docker betreiben?",
            "a": "Ja. Die Releases-Seite bietet .zip- und .deb-Pakete für den REST-Server und Joex. Sie brauchen Java 17 und externe Werkzeuge wie Tesseract, Ghostscript und einen unoserver für Office-Dateien. Nix und Helm sind ebenfalls dokumentiert."
          },
          {
            "q": "Gibt es eine mobile App?",
            "a": "Es gibt eine Android-App, die Dateien nur auf Ihren Server hochlädt, etwa aus einer Scanner-App über das Teilen-Menü. Die Weboberfläche selbst wird als mobilfreundlich beschrieben."
          },
          {
            "q": "Können mehrere Personen es nutzen?",
            "a": "Mehrere Benutzer können sich ein Konto teilen. Zwei-Faktor-Authentifizierung und OpenID Connect sind eingebaut, eine feingranulare Rechteverwaltung nennt die Dokumentation jedoch nicht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Docspell eignet sich für Haushalte und kleine Teams, die ein durchsuchbares, selbst gehostetes Papierarchiv mit OCR, Tagging-Hilfe und E-Mail-Import wollen und mit Docker zurechtkommen.",
          "Die Vorbehalte: Es ist keine LLM-App, die Dokumentation beschreibt keine Chat- oder Frage-Antwort-Funktion, die Verarbeitung hängt von mehreren externen Werkzeugen ab, Dokumente lassen sich nicht bearbeiten, und eine feingranulare Rechteverwaltung fehlt."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Docspell](https://docspell.org) — Projektwebsite.",
          "[Funktionen](https://docspell.org/docs/features/) — Funktionsliste und Einschränkungen.",
          "[Schnellstart zur Installation](https://docspell.org/docs/install/quickstart/) — Docker, Pakete, Nix.",
          "[Voraussetzungen](https://docspell.org/docs/install/prereq/) — Java und externe Werkzeuge.",
          "[Dateiverarbeitung](https://docspell.org/docs/joex/file-processing/) — OCR und Textanalyse.",
          "[Raspberry Pi](https://docspell.org/docs/install/rpi/) — Speicherhinweise und arm-Images.",
          "[Releases](https://github.com/eikek/docspell/releases) — Version 0.44.0.",
          "[docspell/docker](https://github.com/docspell/docker)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Photonix Rezension](/de/power-local-llm/photonix-review) — eine selbst gehostete Fotobibliothek mit Modellen auf dem Server.",
          "[StratoSort Rezension](/de/power-local-llm/stratosort-review) — ein Desktop-Dateiorganizer mit lokalen Modellen.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/docspell-review-hero-es.webp",
    "title": "Docspell: reseña del gestor de documentos autoalojado con OCR y etiquetado local",
    "seoTitle": "Docspell: gestor de documentos autoalojado con OCR",
    "intro": "Docspell es un sistema de gestión documental de código abierto que ejecutas en tu propio servidor. Aplica OCR a los escaneos, los hace buscables y sugiere etiquetas, corresponsales y fechas con modelos entrenados con tus propios documentos. Esta reseña cubre la instalación, qué es en realidad su «IA», qué permanece en tu servidor y con qué compararlo.",
    "metaDescription": "Docspell es un gestor de documentos autoalojado con licencia AGPL, con OCR, búsqueda de texto completo y sugerencias de etiquetas de un modelo propio.",
    "twitterDescription": "Reseña de Docspell: gestión documental autoalojada con OCR, búsqueda y sugerencias de etiquetas de un modelo entrenado con tus archivos.",
    "audience": "Hogares, familias y equipos pequeños que quieren un archivo de papeles con búsqueda en su propio servidor y pueden usar Docker.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docspell review",
    "targetKeywords": [
      "docspell reseña",
      "docspell ocr",
      "docspell autoalojado",
      "gestión documental autoalojada",
      "dms de código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docspell es un gestor de documentos autoalojado que aplica OCR a los escaneos y sugiere etiquetas, corresponsales y fechas con modelos entrenados con tus propios documentos.** No es una app de chat ni de LLM: según su documentación, las funciones de IA se apoyan en la biblioteca Stanford NLP y no menciona ningún modelo en la nube.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Docspell envía mis documentos a una IA en la nube?",
        "answer": "La documentación no describe ninguna IA en la nube ni un LLM. El OCR usa Tesseract, y las sugerencias de etiquetas y corresponsales provienen de un clasificador entrenado con tus documentos y del reconocimiento de entidades de la biblioteca Stanford NLP, todo dentro de la parte de Docspell que alojas tú.",
        "bullets": [
          "Licencia AGPL-3.0, gratis para autoalojar.",
          "Docker Compose, paquetes .deb o zip, Nix o Helm; sin Docker instalas Java 17 y las herramientas de OCR tú mismo.",
          "La página de Raspberry Pi aconseja 4 GB de RAM para el procesamiento, la base de datos y la búsqueda en una placa."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Docspell",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-docspell"
      },
      {
        "label": "Cómo funciona",
        "anchor": "how-it-runs"
      },
      {
        "label": "Cómo configurar Docspell",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
        "label": "Privacidad y límites",
        "anchor": "privacy"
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Docspell es un sistema de gestión documental de código abierto y autoalojado que aplica OCR a los documentos escaneados y sugiere etiquetas y corresponsales."
          },
          {
            "type": "plain-terms",
            "text": "Escaneas o subes tus papeles, Docspell lee el texto, los archiva y aprende de cómo etiquetas tus propios documentos."
          }
        ],
        "items": [
          "Lee PDF, archivos de Office y OpenDocument, RTF, imágenes, HTML, texto, zip y correos eml, y los convierte a PDF.",
          "Busca en texto completo con Apache Solr o PostgreSQL, con lenguaje de consulta, marcadores y paneles.",
          "Incluye una API REST, la herramienta de línea de comandos dsc, una app de Android solo para subir archivos e inicio de sesión con OpenID Connect.",
          "La versión 0.44.0 se publicó el 12 de diciembre de 2026.",
          "Según su documentación, tus archivos originales nunca se modifican."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Docspell en la práctica. Este análisis se basa en las páginas publicadas por el proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Docspell",
        "content": [
          "**Clona el repositorio `docspell/docker`, cambia los secretos del archivo compose y ejecuta `docker-compose up -d`; la interfaz web se abre en `http://localhost:7880`.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[docspell.org](https://docspell.org)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Docspell en GitHub](https://github.com/eikek/docspell)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de Docspell](https://docspell.org/docs/)"
          },
          {
            "Elemento": "Inicio rápido",
            "Enlace": "[Inicio rápido de instalación](https://docspell.org/docs/install/quickstart/)"
          },
          {
            "Elemento": "Configuración Docker",
            "Enlace": "[docspell/docker en GitHub](https://github.com/docspell/docker)"
          },
          {
            "Elemento": "Cliente Android",
            "Enlace": "[App de Android solo para subir](https://docspell.org/docs/tools/android/)"
          }
        ],
        "note": "El inicio rápido requiere un terminal con Docker. Sin Docker, la página de Releases ofrece paquetes .zip y .deb que necesitan Java 17 además de Tesseract, Ghostscript y otras herramientas. Por defecto cualquiera que llegue al servidor puede crear una cuenta, así que restringe los registros antes de exponerlo. En docspell.org no se encontró política de privacidad ni aviso legal."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Docspell"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Docspell": "0.44.0"
          },
          {
            "Atributo": "Última actualización",
            "Docspell": "30 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Docspell": "AGPL-3.0 o posterior"
          },
          {
            "Atributo": "Plataforma",
            "Docspell": "Autoalojado: Docker, .deb, zip, Nix, Helm"
          },
          {
            "Atributo": "OCR",
            "Docspell": "Tesseract, OCRmyPDF opcional"
          },
          {
            "Atributo": "Análisis de texto",
            "Docspell": "Clasificador Stanford NLP, sin LLM"
          },
          {
            "Atributo": "Precio",
            "Docspell": "Gratis para autoalojar"
          },
          {
            "Atributo": "Mantenedor",
            "Docspell": "Proyecto de código abierto (eikek y colaboradores)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docspell",
        "title": "Qué hace Docspell",
        "content": [
          "**Docspell convierte montones de escaneos, correos y archivos en un archivo con búsqueda, etiquetas, corresponsales y otros metadatos.** Los archivos subidos se convierten a PDF, los PDF que solo contienen imágenes pasan a ser PDF/A con texto buscable y según la documentación, tus originales nunca se modifican.",
          "El análisis de texto sugiere etiquetas, corresponsales y fechas. Un clasificador se entrena periódicamente con los propios documentos de un colectivo, y Stanford NLP encuentra nombres de organizaciones y personas; además, Docspell deriva reglas de tu libreta de direcciones. La documentación llama a esto sus funciones de IA.",
          "Los modelos de idioma para el reconocimiento de nombres existen para alemán, inglés, francés y español. Para otros idiomas, Docspell se apoya en reglas creadas a partir de tu libreta de direcciones.",
          "Los documentos llegan por subida, URL de subida, buzón IMAP, pasarela SMTP o una carpeta vigilada, y se vuelven a encontrar con búsqueda de texto completo, un lenguaje de consulta y marcadores.",
          "Varios usuarios pueden compartir una cuenta, llamada colectivo, y los documentos se pueden compartir con enlaces públicos, opcionalmente protegidos con contraseña, o enviar por correo."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Cómo funciona Docspell y qué necesita su IA",
        "content": [
          "**Docspell tiene dos partes: un servidor REST y joex, el componente que procesa los documentos.** Pueden ejecutarse en máquinas distintas y escalarse por separado."
        ],
        "columns": [
          "Ajuste",
          "Para qué sirve"
        ],
        "rows": [
          {
            "Ajuste": "Servidor REST",
            "Para qué sirve": "Interfaz web y API; solo necesita Java"
          },
          {
            "Ajuste": "Joex",
            "Para qué sirve": "Ejecuta conversión, OCR y análisis de texto"
          },
          {
            "Ajuste": "Tesseract, OCRmyPDF",
            "Para qué sirve": "OCR; OCRmyPDF añade capa de texto a PDF escaneados"
          },
          {
            "Ajuste": "Clasificación",
            "Para qué sirve": "Modelo opcional entrenado periódicamente con tus documentos"
          },
          {
            "Ajuste": "`nlp.mode`",
            "Para qué sirve": "`full` usa más memoria; `basic` sirve para placas pequeñas"
          },
          {
            "Ajuste": "Base de datos",
            "Para qué sirve": "PostgreSQL, MariaDB o H2 integrado"
          },
          {
            "Ajuste": "Búsqueda de texto completo",
            "Para qué sirve": "Opcional: Apache Solr o PostgreSQL"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Docspell",
        "numberedItems": [
          "Clona `https://github.com/docspell/docker` y entra en la carpeta `docker-compose`.",
          "Cambia los secretos del archivo compose.",
          "Arranca todo con `docker-compose up -d`.",
          "Abre `http://localhost:7880`, regístrate e inicia sesión; al principio usa el mismo nombre para el colectivo y el usuario.",
          "Antes de exponer el servidor, limita quién puede crear cuentas."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "La documentación aconseja 4 GB de RAM en una placa tipo Raspberry Pi cuando la base de datos y Solr se ejecutan al lado, con `nlp.mode=basic` y tamaño de pool 1.",
          "Su ejemplo: un escaneo alemán de 6 páginas tardó 3 minutos 20 segundos en una placa Intel Atom x5 con 4 GB.",
          "Sin Docker necesitas Java 17; el componente de procesamiento requiere además Tesseract, Ghostscript y otras herramientas."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "Escanea con el móvil y envía el archivo con la app de Android solo para subir.",
          "Deja que Docspell lea un buzón por IMAP e importe las facturas que llegan por correo.",
          "Encuentra un documento con la búsqueda de texto completo y guarda la consulta como marcador."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "Dejar el registro abierto en un servidor accesible desde internet: por defecto cualquiera puede crear una cuenta.",
          "Los archivos de oficina no se convierten porque el servicio aparte `unoserver` no está en marcha.",
          "OCR pobre en escaneos torcidos: `unpaper` es opcional, pero la documentación lo recomienda.",
          "Demasiadas tareas en un equipo modesto; fija el tamaño del pool de joex en 1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Docspell se ejecuta en tu propio servidor y su documentación no menciona ningún servicio en la nube para el OCR ni el análisis de texto.**"
        ],
        "items": [
          "Las integraciones opcionales contactan lo que configures: buzones IMAP, envío de correo y notificaciones por Matrix o Gotify.",
          "El registro está abierto por defecto; la documentación recomienda cerrarlo, o usar el modo por invitación, antes de que el servidor sea accesible desde fuera.",
          "El inicio de sesión con OpenID Connect y la autenticación en dos pasos con TOTP vienen integrados.",
          "Entrenar el clasificador consume muchos recursos; según la documentación, los valores por defecto pueden necesitar 1.4 GB de heap con muchos documentos grandes.",
          "Los documentos no se pueden modificar ni versionar, y no hay gestión de permisos detallada.",
          "En docspell.org no se encontró política de privacidad ni aviso legal.",
          "Revisa tus obligaciones antes de guardar datos personales de otras personas en el archivo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docspell frente a las alternativas",
        "content": [
          "Estas también organizan o leen tus archivos con herramientas locales."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Docspell",
            "Elígela si": "Quieres un archivo en servidor con OCR, etiquetas y correo",
            "Precio": "Gratis, autoalojado"
          },
          {
            "Herramienta": "[StratoSort](/es/power-local-llm/stratosort-review)",
            "Elígela si": "Quieres una app de escritorio que ordene archivos con modelos locales",
            "Precio": "Gratis para uso no comercial"
          },
          {
            "Herramienta": "[AI File Sorter](/es/power-local-llm/ai-file-sorter-review)",
            "Elígela si": "Quieres sugerencias de carpetas y nombres en el escritorio",
            "Precio": "App principal gratis"
          },
          {
            "Herramienta": "[Stirling PDF](/es/power-local-llm/stirling-pdf-review)",
            "Elígela si": "Necesitas editar, aplicar OCR o convertir PDF, no archivarlos",
            "Precio": "Nivel gratis, planes de pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué idiomas funcionan para el OCR y el análisis de texto?",
            "a": "El OCR usa Tesseract, configurado por idioma. La configuración por defecto incluye ajustes de OCR para japonés y japonés vertical, y la documentación cita el chino, el japonés y el coreano como idiomas que necesitan esas asignaciones. Los modelos de reconocimiento de nombres existen para alemán, inglés, francés y español, y la interfaz web incorporó japonés y portugués de Brasil en la versión 0.44.0."
          },
          {
            "q": "¿Puedo usarlo sin Docker?",
            "a": "Sí. La página de Releases ofrece paquetes .zip y .deb para el servidor REST y joex. Necesitan Java 17 y herramientas externas como Tesseract, Ghostscript y un unoserver para los archivos de Office. También se documentan Nix y Helm."
          },
          {
            "q": "¿Hay una app móvil?",
            "a": "Hay una app de Android que solo sube archivos a tu servidor, por ejemplo desde una app de escáner mediante el menú Compartir. La propia interfaz web se describe como adaptada a móviles."
          },
          {
            "q": "¿Pueden usarlo varias personas?",
            "a": "Varios usuarios pueden compartir una cuenta. La autenticación en dos pasos y OpenID Connect vienen integrados, pero la documentación no menciona una gestión de permisos detallada."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Docspell encaja en hogares y equipos pequeños que quieren un archivo de papeles autoalojado y con búsqueda, con OCR, ayuda de etiquetado e importación de correo, y que se manejan con Docker.",
          "Las reservas: no es una app de LLM y la documentación no describe ninguna función de chat o de preguntas y respuestas, el procesamiento depende de varias herramientas externas, los documentos no se pueden editar y no hay gestión de permisos detallada."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Docspell](https://docspell.org) — sitio web del proyecto.",
          "[Funciones](https://docspell.org/docs/features/) — lista de funciones y limitaciones.",
          "[Inicio rápido de instalación](https://docspell.org/docs/install/quickstart/) — Docker, paquetes, Nix.",
          "[Requisitos previos](https://docspell.org/docs/install/prereq/) — Java y herramientas externas.",
          "[Procesamiento de archivos](https://docspell.org/docs/joex/file-processing/) — OCR y análisis de texto.",
          "[Raspberry Pi](https://docspell.org/docs/install/rpi/) — notas de memoria e imágenes arm.",
          "[Releases](https://github.com/eikek/docspell/releases) — versión 0.44.0.",
          "[docspell/docker](https://github.com/docspell/docker)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Photonix](/es/power-local-llm/photonix-review) — una biblioteca de fotos autoalojada con modelos en el servidor.",
          "[Reseña de StratoSort](/es/power-local-llm/stratosort-review) — un organizador de archivos de escritorio con modelos locales.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/docspell-review-hero-fr.webp",
    "title": "Avis sur Docspell : gestion de documents auto-hébergée avec OCR et étiquetage local",
    "seoTitle": "Avis sur Docspell : gestion de documents auto-hébergée",
    "intro": "Docspell est un système de gestion de documents open source que vous exécutez sur votre propre serveur. Il applique l’OCR aux numérisations, les rend consultables et suggère étiquettes, correspondants et dates avec des modèles entraînés sur vos propres documents. Cet article couvre l’installation, ce qu’est réellement son « IA », ce qui reste sur votre serveur et à quoi le comparer.",
    "metaDescription": "Docspell est un gestionnaire de documents auto-hébergé sous AGPL, avec OCR, recherche plein texte et suggestions d’étiquettes d’un modèle local.",
    "twitterDescription": "Avis sur Docspell : gestion de documents auto-hébergée avec OCR, recherche et suggestions d’étiquettes d’un modèle entraîné sur vos fichiers.",
    "audience": "Foyers, familles et petites équipes qui veulent des archives papier consultables sur leur propre serveur et savent utiliser Docker.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docspell review",
    "targetKeywords": [
      "test docspell",
      "docspell ocr",
      "docspell auto-hébergé",
      "gestion de documents auto-hébergée",
      "ged open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docspell est un gestionnaire de documents auto-hébergé qui applique l’OCR aux numérisations et suggère étiquettes, correspondants et dates avec des modèles entraînés sur vos propres documents.** Ce n’est pas une application de chat ni de LLM : selon sa documentation, les fonctions d’IA reposent sur la bibliothèque Stanford NLP et aucun modèle cloud n’est cité.",
    "quickAnswerTop": {
      "fr": {
        "question": "Docspell envoie-t-il mes documents à une IA dans le cloud ?",
        "answer": "La documentation ne décrit ni IA cloud ni LLM. L’OCR utilise Tesseract, et les suggestions d’étiquettes et de correspondants viennent d’un classifieur entraîné sur vos documents et de la reconnaissance d’entités de la bibliothèque Stanford NLP, le tout dans la partie de Docspell que vous hébergez.",
        "bullets": [
          "Licence AGPL-3.0, gratuit à auto-héberger.",
          "Docker Compose, paquets .deb ou zip, Nix ou Helm ; sans Docker, vous installez vous-même Java 17 et les outils d’OCR.",
          "La page Raspberry Pi conseille 4 Go de RAM pour le traitement, la base de données et la recherche sur une même carte."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Docspell",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-docspell"
      },
      {
        "label": "Fonctionnement",
        "anchor": "how-it-runs"
      },
      {
        "label": "Installer et configurer Docspell",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Confidentialité et limites",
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
        "label": "À lire aussi",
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
            "text": "Docspell est un système de gestion de documents open source et auto-hébergé qui applique l’OCR aux documents numérisés et suggère étiquettes et correspondants."
          },
          {
            "type": "plain-terms",
            "text": "Vous numérisez ou téléversez vos papiers, Docspell lit le texte, les classe et apprend de la façon dont vous étiquetez vos propres documents."
          }
        ],
        "items": [
          "Lit les PDF, fichiers Office et OpenDocument, RTF, images, HTML, texte, zip et e-mails eml, et les convertit en PDF.",
          "Recherche en texte intégral via Apache Solr ou PostgreSQL, avec langage de requête, signets et tableaux de bord.",
          "Propose une API REST, l’outil en ligne de commande dsc, une application Android réservée au téléversement et la connexion OpenID Connect.",
          "La version 0.44.0 est sortie le 12 décembre 2026.",
          "Selon sa documentation, vos fichiers originaux ne sont jamais modifiés."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Docspell en pratique. Cet article s’appuie sur les pages publiées par le projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Docspell",
        "content": [
          "**Clonez le dépôt `docspell/docker`, changez les secrets dans le fichier compose et lancez `docker-compose up -d` ; l’interface web s’ouvre sur `http://localhost:7880`.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[docspell.org](https://docspell.org)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Docspell sur GitHub](https://github.com/eikek/docspell)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation de Docspell](https://docspell.org/docs/)"
          },
          {
            "Élément": "Démarrage rapide",
            "Lien": "[Démarrage rapide de l’installation](https://docspell.org/docs/install/quickstart/)"
          },
          {
            "Élément": "Configuration Docker",
            "Lien": "[docspell/docker sur GitHub](https://github.com/docspell/docker)"
          },
          {
            "Élément": "Client Android",
            "Lien": "[Application Android de téléversement](https://docspell.org/docs/tools/android/)"
          }
        ],
        "note": "Le démarrage rapide exige un terminal avec Docker. Sans Docker, la page Releases propose des paquets .zip et .deb qui demandent Java 17 ainsi que Tesseract, Ghostscript et d’autres outils. Par défaut, toute personne qui atteint le serveur peut créer un compte ; limitez les inscriptions avant de l’exposer. Aucune politique de confidentialité ni mention légale n’a été trouvée sur docspell.org."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Docspell"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Docspell": "0.44.0"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Docspell": "30 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "Docspell": "AGPL-3.0 ou ultérieure"
          },
          {
            "Attribut": "Plateforme",
            "Docspell": "Auto-hébergé : Docker, .deb, zip, Nix, Helm"
          },
          {
            "Attribut": "OCR",
            "Docspell": "Tesseract, OCRmyPDF en option"
          },
          {
            "Attribut": "Analyse de texte",
            "Docspell": "Classifieur Stanford NLP, pas de LLM"
          },
          {
            "Attribut": "Prix",
            "Docspell": "Gratuit à auto-héberger"
          },
          {
            "Attribut": "Mainteneur",
            "Docspell": "Projet open source (eikek et contributeurs)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docspell",
        "title": "Ce que fait Docspell",
        "content": [
          "**Docspell transforme des piles de numérisations, d’e-mails et de fichiers en archives consultables, avec étiquettes, correspondants et autres métadonnées.** Les fichiers téléversés sont convertis en PDF, les PDF composés uniquement d’images deviennent des PDF/A consultables et selon la documentation, vos fichiers d’origine ne sont jamais modifiés.",
          "L’analyse de texte suggère étiquettes, correspondants et dates. Un classifieur est entraîné périodiquement à partir des documents d’un collectif, et Stanford NLP repère les noms d’organisations et de personnes ; Docspell dérive aussi des règles de votre carnet d’adresses. La documentation parle de ses fonctions d’IA.",
          "Les modèles de langue pour la reconnaissance des noms existent pour l’allemand, l’anglais, le français et l’espagnol. Pour les autres langues, Docspell s’appuie sur des règles construites à partir de votre carnet d’adresses.",
          "Les documents arrivent par téléversement, URL de dépôt, boîte IMAP, passerelle SMTP ou dossier surveillé, et se retrouvent par recherche plein texte, langage de requête et signets.",
          "Plusieurs utilisateurs peuvent partager un compte, appelé collectif, et les documents peuvent être partagés par liens publics, éventuellement protégés par mot de passe, ou envoyés par e-mail."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Comment fonctionne Docspell et ce dont son IA a besoin",
        "content": [
          "**Docspell comprend deux parties : un serveur REST et joex, le composant qui traite les documents.** Ils peuvent tourner sur des machines différentes et évoluer séparément."
        ],
        "columns": [
          "Réglage",
          "Rôle"
        ],
        "rows": [
          {
            "Réglage": "Serveur REST",
            "Rôle": "Interface web et API ; ne demande que Java"
          },
          {
            "Réglage": "Joex",
            "Rôle": "Exécute conversion, OCR et analyse de texte"
          },
          {
            "Réglage": "Tesseract, OCRmyPDF",
            "Rôle": "OCR ; OCRmyPDF ajoute une couche texte aux PDF scannés"
          },
          {
            "Réglage": "Classification",
            "Rôle": "Modèle optionnel entraîné régulièrement sur vos documents"
          },
          {
            "Réglage": "`nlp.mode`",
            "Rôle": "`full` consomme le plus de mémoire ; `basic` pour petites cartes"
          },
          {
            "Réglage": "Base de données",
            "Rôle": "PostgreSQL, MariaDB ou H2 intégré"
          },
          {
            "Réglage": "Recherche plein texte",
            "Rôle": "En option : Apache Solr ou PostgreSQL"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer Docspell",
        "numberedItems": [
          "Clonez `https://github.com/docspell/docker` et entrez dans le dossier `docker-compose`.",
          "Changez les secrets du fichier compose.",
          "Démarrez l’ensemble avec `docker-compose up -d`.",
          "Ouvrez `http://localhost:7880`, inscrivez-vous et connectez-vous ; au début, utilisez le même nom pour le collectif et l’utilisateur.",
          "Avant d’exposer le serveur, limitez la création de comptes."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "items": [
          "La documentation conseille 4 Go de RAM sur une carte de type Raspberry Pi quand la base et Solr tournent à côté, avec `nlp.mode=basic` et une taille de pool de 1.",
          "Son exemple : un scan allemand de 6 pages a pris 3 minutes 20 sur une carte Intel Atom x5 avec 4 Go.",
          "Sans Docker, il faut Java 17 ; le composant de traitement requiert aussi Tesseract, Ghostscript et d’autres outils."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "Scannez avec votre téléphone et envoyez le fichier avec l’application Android dédiée à l’envoi.",
          "Faites lire une boîte mail en IMAP pour importer les factures reçues par e-mail.",
          "Retrouvez un document par recherche plein texte et enregistrez la requête comme signet."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "Laisser l’inscription ouverte sur un serveur accessible par internet : par défaut, chacun peut créer un compte.",
          "Les fichiers bureautiques ne sont pas convertis car le service `unoserver` séparé ne tourne pas.",
          "OCR médiocre sur des scans de travers : `unpaper` est optionnel mais recommandé par la documentation.",
          "Trop de tâches sur une petite machine ; réglez la taille du pool joex à 1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Docspell tourne sur votre propre serveur et sa documentation ne cite aucun service cloud pour l’OCR ni pour l’analyse de texte.**"
        ],
        "items": [
          "Les intégrations facultatives contactent ce que vous configurez : boîtes IMAP, envoi d’e-mails et notifications via Matrix ou Gotify.",
          "L’inscription est ouverte par défaut ; la documentation recommande de la verrouiller, ou d’utiliser le mode sur invitation, avant d’exposer le serveur à l’extérieur.",
          "La connexion OpenID Connect et l’authentification à deux facteurs par TOTP sont intégrées.",
          "L’entraînement du classifieur est gourmand en ressources ; selon la documentation, les valeurs par défaut peuvent demander 1.4 Go de mémoire (heap) avec beaucoup de gros documents.",
          "Les documents ne peuvent être ni modifiés ni versionnés, et il n’y a pas de gestion fine des droits.",
          "Aucune politique de confidentialité ni mention légale n’a été trouvée sur docspell.org.",
          "Vérifiez vos obligations avant de stocker dans l’archive des données personnelles d’autres personnes."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docspell face aux alternatives",
        "content": [
          "Ces outils organisent ou lisent aussi vos fichiers avec des outils locaux."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Docspell",
            "À choisir si": "Vous voulez des archives serveur avec OCR, étiquettes et e-mails",
            "Prix": "Gratuit, auto-hébergé"
          },
          {
            "Outil": "[StratoSort](/fr/power-local-llm/stratosort-review)",
            "À choisir si": "Vous voulez une appli de bureau qui trie les fichiers avec des modèles locaux",
            "Prix": "Gratuit hors usage commercial"
          },
          {
            "Outil": "[AI File Sorter](/fr/power-local-llm/ai-file-sorter-review)",
            "À choisir si": "Vous voulez des suggestions de dossiers et de noms sur le bureau",
            "Prix": "Appli de base gratuite"
          },
          {
            "Outil": "[Stirling PDF](/fr/power-local-llm/stirling-pdf-review)",
            "À choisir si": "Vous devez modifier, passer à l’OCR ou convertir des PDF",
            "Prix": "Offre gratuite, forfaits payants"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quelles langues fonctionnent pour l’OCR et l’analyse de texte ?",
            "a": "L’OCR repose sur Tesseract, configuré par langue. La configuration par défaut fournit des réglages d’OCR pour le japonais et le japonais vertical, et la documentation cite le chinois, le japonais et le coréen comme langues qui exigent de telles correspondances. Des modèles de reconnaissance des noms existent pour l’allemand, l’anglais, le français et l’espagnol, et l’interface web a gagné le japonais et le portugais du Brésil dans la version 0.44.0."
          },
          {
            "q": "Peut-on l’utiliser sans Docker ?",
            "a": "Oui. La page Releases propose des paquets .zip et .deb pour le serveur REST et joex. Ils demandent Java 17 et des outils externes comme Tesseract, Ghostscript et un unoserver pour les fichiers Office. Nix et Helm sont aussi documentés."
          },
          {
            "q": "Existe-t-il une application mobile ?",
            "a": "Il existe une application Android qui se contente de téléverser des fichiers vers votre serveur, par exemple depuis une application de numérisation via le menu Partager. L’interface web elle-même est décrite comme adaptée au mobile."
          },
          {
            "q": "Plusieurs personnes peuvent-elles l’utiliser ?",
            "a": "Plusieurs utilisateurs peuvent partager un compte. L’authentification à deux facteurs et OpenID Connect sont intégrés, mais la documentation ne mentionne pas de gestion fine des droits."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Docspell convient aux foyers et aux petites équipes qui veulent des archives papier consultables et auto-hébergées, avec OCR, aide à l’étiquetage et import d’e-mails, et qui sont à l’aise avec Docker.",
          "Les réserves : ce n’est pas une application de LLM et la documentation ne décrit aucune fonction de chat ou de questions-réponses, le traitement dépend de plusieurs outils externes, les documents ne peuvent pas être modifiés et il n’y a pas de gestion fine des droits."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Docspell](https://docspell.org) — site du projet.",
          "[Fonctionnalités](https://docspell.org/docs/features/) — liste des fonctions et limites.",
          "[Démarrage rapide](https://docspell.org/docs/install/quickstart/) — Docker, paquets, Nix.",
          "[Prérequis](https://docspell.org/docs/install/prereq/) — Java et outils externes.",
          "[Traitement des fichiers](https://docspell.org/docs/joex/file-processing/) — OCR et analyse de texte.",
          "[Raspberry Pi](https://docspell.org/docs/install/rpi/) — notes sur la mémoire et images arm.",
          "[Releases](https://github.com/eikek/docspell/releases) — version 0.44.0.",
          "[docspell/docker](https://github.com/docspell/docker)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Photonix](/fr/power-local-llm/photonix-review) — une photothèque auto-hébergée avec des modèles sur le serveur.",
          "[Avis sur StratoSort](/fr/power-local-llm/stratosort-review) — un organisateur de fichiers de bureau avec des modèles locaux.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/docspell-review-hero-ja.webp",
    "title": "Docspellレビュー：OCRとローカル自動タグ付けを備えたセルフホスト文書管理",
    "seoTitle": "Docspellレビュー：OCR付きセルフホスト文書管理",
    "intro": "Docspellは、自分のサーバーで動かすオープンソースの文書管理システムです。スキャン文書にOCRをかけて検索可能にし、自分の文書で学習したモデルでタグ・取引先・日付を提案します。このレビューでは、導入方法、「AI」の実体、サーバーに残るデータ、比較先を整理します。",
    "metaDescription": "DocspellはAGPLのセルフホスト型文書管理ツール。OCR、全文検索、自分の文書で学習したモデルによるタグ提案を備えます。導入方法と制約を解説します。",
    "twitterDescription": "Docspellレビュー：OCR・検索・自分の文書で学習したモデルによるタグ提案を備えたセルフホスト文書管理。",
    "audience": "自分のサーバーに検索できる紙書類のアーカイブを作りたく、Dockerを扱える家庭・家族・小規模チーム向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docspell review",
    "targetKeywords": [
      "docspell レビュー",
      "docspell ocr",
      "docspell セルフホスト",
      "文書管理 セルフホスト",
      "オープンソース dms"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docspellは、スキャン文書にOCRをかけ、自分の文書で学習したモデルでタグ・取引先・日付を提案するセルフホスト型の文書管理ツールです。**チャットやLLMのアプリではなく、ドキュメントによればAI機能はStanford NLPライブラリに基づき、クラウドモデルは挙げられていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Docspellは文書をクラウドのAIに送りますか。",
        "answer": "ドキュメントには、クラウドAIもLLMも記載がありません。OCRはTesseractを使い、タグや取引先の提案は、自分の文書で学習した分類器とStanford NLPライブラリの固有表現認識によるもので、すべて自分でホストするDocspell側で処理されます。",
        "bullets": [
          "ライセンスはAGPL-3.0、セルフホストは無料です。",
          "Docker Compose、.debやzipパッケージ、Nix、Helmに対応。Dockerなしの場合はJava 17とOCRツールを自分で導入します。",
          "Raspberry Piのページは、処理・データベース・検索を1枚のボードで動かす場合に4 GBのRAMを勧めています。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Docspellの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "主な機能",
        "anchor": "what-is-docspell"
      },
      {
        "label": "動作の仕組み",
        "anchor": "how-it-runs"
      },
      {
        "label": "Docspellのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "プライバシーと制約",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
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
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Docspellは、スキャン文書にOCRをかけ、タグや取引先を提案する、オープンソースのセルフホスト型文書管理システムです。"
          },
          {
            "type": "plain-terms",
            "text": "書類をスキャンまたはアップロードすると、Docspellが文字を読み取って整理し、自分で付けたタグの傾向から学習します。"
          }
        ],
        "items": [
          "PDF、Office・OpenDocument、RTF、画像、HTML、テキスト、zip、emlメールを読み込み、PDFに変換します。",
          "Apache SolrまたはPostgreSQLで全文検索でき、クエリ言語、ブックマーク、ダッシュボードも使えます。",
          "REST API、コマンドラインツールdsc、アップロード専用のAndroidアプリ、OpenID Connectでのログインがあります。",
          "バージョン0.44.0は2026年12月12日に公開されました。",
          "ドキュメントによれば、元のファイルは一切変更されません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはDocspellを実機で検証していません。本レビューはプロジェクトが公開している情報に基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Docspellの入手",
        "content": [
          "**リポジトリ`docspell/docker`をクローンし、composeファイルのシークレットを変更して`docker-compose up -d`を実行すると、Webインターフェースが`http://localhost:7880`で開きます。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[docspell.org](https://docspell.org)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのDocspell](https://github.com/eikek/docspell)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Docspellドキュメント](https://docspell.org/docs/)"
          },
          {
            "項目": "クイックスタート",
            "リンク": "[インストールのクイックスタート](https://docspell.org/docs/install/quickstart/)"
          },
          {
            "項目": "Docker構成",
            "リンク": "[GitHubのdocspell/docker](https://github.com/docspell/docker)"
          },
          {
            "項目": "Androidクライアント",
            "リンク": "[アップロード専用Androidアプリ](https://docspell.org/docs/tools/android/)"
          }
        ],
        "note": "クイックスタートにはDockerを使えるターミナルが必要です。Dockerを使わない場合、Releasesページの.zipや.debパッケージに加え、Java 17、Tesseract、Ghostscriptなどが必要です。既定ではサーバーに届く人なら誰でもアカウントを作れるため、公開前に登録を制限してください。docspell.orgにはプライバシーポリシーも運営者情報のページも見つかりませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Docspell"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Docspell": "0.44.0"
          },
          {
            "項目": "最終更新",
            "Docspell": "2026年12月30日"
          },
          {
            "項目": "ライセンス",
            "Docspell": "AGPL-3.0以降"
          },
          {
            "項目": "対応環境",
            "Docspell": "セルフホスト：Docker、.deb、zip、Nix、Helm"
          },
          {
            "項目": "OCR",
            "Docspell": "Tesseract、OCRmyPDFは任意"
          },
          {
            "項目": "テキスト解析",
            "Docspell": "Stanford NLP分類器、LLMなし"
          },
          {
            "項目": "価格",
            "Docspell": "セルフホストは無料"
          },
          {
            "項目": "開発元",
            "Docspell": "オープンソース（eikekと貢献者）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docspell",
        "title": "Docspellでできること",
        "content": [
          "**Docspellは、山積みのスキャン文書・メール・ファイルを、タグや取引先などのメタデータ付きで検索できるアーカイブに変えます。**アップロードしたファイルはPDFに変換され、画像だけのPDFは検索可能なPDF/Aになり、ドキュメントによると元のファイルは一切変更されません。",
          "テキスト解析がタグ、取引先、日付を提案します。分類器は、コレクティブ（共有アカウント）の文書から定期的に学習し、Stanford NLPが組織名や人名を見つけます。さらにアドレス帳から規則も作ります。ドキュメントはこれらを同ソフトのAI機能と呼んでいます。",
          "名前認識の言語モデルはドイツ語、英語、フランス語、スペイン語向けに用意されています。ほかの言語では、アドレス帳から作った規則に頼ります。",
          "文書は、アップロード、アップロードURL、IMAPメールボックス、SMTPゲートウェイ、監視フォルダで取り込まれ、全文検索、クエリ言語、ブックマークで探せます。",
          "複数のユーザーがコレクティブと呼ばれる1つのアカウントを共有でき、文書は、パスワード保護も選べる公開リンクで共有したり、メールで送ったりできます。"
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Docspellの動作の仕組みとAIに必要なもの",
        "content": [
          "**Docspellは、RESTサーバーと、文書を処理するjoexの2つで構成されます。**別々のマシンで動かし、独立して拡張できます。"
        ],
        "columns": [
          "設定",
          "目的"
        ],
        "rows": [
          {
            "設定": "RESTサーバー",
            "目的": "Web画面とAPI。必要なのはJavaのみ"
          },
          {
            "設定": "Joex",
            "目的": "変換・OCR・テキスト解析を実行"
          },
          {
            "設定": "Tesseract、OCRmyPDF",
            "目的": "OCR。OCRmyPDFはスキャンPDFに文字層を追加"
          },
          {
            "設定": "分類",
            "目的": "自分の文書から定期的に学習する任意のモデル"
          },
          {
            "設定": "`nlp.mode`",
            "目的": "`full`は最もメモリを使い、`basic`は小型ボード向け"
          },
          {
            "設定": "データベース",
            "目的": "PostgreSQL、MariaDB、組み込みH2"
          },
          {
            "設定": "全文検索",
            "目的": "任意：Apache SolrまたはPostgreSQL"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Docspellのセットアップ手順",
        "numberedItems": [
          "`https://github.com/docspell/docker`をクローンし、`docker-compose`フォルダーに移動します。",
          "composeファイルのシークレットを変更します。",
          "`docker-compose up -d`で全体を起動します。",
          "`http://localhost:7880`を開いて登録・ログインします。最初はコレクティブ名とユーザー名を同じにします。",
          "サーバーを外部公開する前に、アカウント作成を制限します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "動作要件",
        "items": [
          "ドキュメントは、Raspberry Pi級のボードでデータベースとSolrも動かす場合に4GBのRAMと、`nlp.mode=basic`、プールサイズ1を勧めています。",
          "掲載例では、4GBのIntel Atom x5ボードでドイツ語6ページのスキャンに3分20秒かかりました。",
          "Dockerを使わない場合はJava 17が必要で、処理コンポーネントにはTesseractやGhostscriptなども必要です。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "スマートフォンでスキャンし、アップロード専用のAndroidアプリで送ります。",
          "IMAPでメールボックスを読み込ませ、メールで届く請求書を取り込みます。",
          "全文検索で文書を探し、検索条件をブックマークに保存します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "インターネットから到達できるサーバーで登録を開放したままにする：初期設定では誰でもアカウントを作れます。",
          "別プロセスの`unoserver`が起動していないため、Office文書が変換されない。",
          "傾いたスキャンでOCR精度が低い：`unpaper`は任意ですが、ドキュメントは推奨しています。",
          "非力なマシンでジョブを増やしすぎる：joexのプールサイズは1にします。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**Docspellは自分のサーバーで動作し、ドキュメントにはOCRやテキスト解析のためのクラウドサービスは挙げられていません。**"
        ],
        "items": [
          "任意の連携は、設定した相手に接続します。IMAPメールボックス、メール送信、MatrixやGotifyでの通知などです。",
          "登録は既定で誰にでも開かれています。外部に公開する前に、登録を閉じるか招待モードにすることをドキュメントが勧めています。",
          "OpenID Connectでのログインと、TOTPによる二要素認証が組み込まれています。",
          "分類器の学習は負荷が高く、ドキュメントによれば、大きな文書が多い場合は既定値で1.4 GBのヒープが必要になることがあります。",
          "文書は編集もバージョン管理もできず、細かな権限管理もありません。",
          "docspell.orgにはプライバシーポリシーも運営者情報のページも見つかりませんでした。",
          "他人の個人データをアーカイブに保存する前に、ご自身の義務を確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docspellと代替ツールの比較",
        "content": [
          "次のツールも、ローカルのツールでファイルを整理したり読み取ったりします。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Docspell",
            "向いている場合": "OCR・タグ・メール取り込み付きのサーバー型アーカイブが欲しい",
            "価格": "無料・セルフホスト"
          },
          {
            "ツール": "[StratoSort](/ja/power-local-llm/stratosort-review)",
            "向いている場合": "ローカルモデルでファイルを仕分けするデスクトップアプリが欲しい",
            "価格": "非商用は無料"
          },
          {
            "ツール": "[AI File Sorter](/ja/power-local-llm/ai-file-sorter-review)",
            "向いている場合": "デスクトップでフォルダやファイル名の提案が欲しい",
            "価格": "基本アプリは無料"
          },
          {
            "ツール": "[Stirling PDF](/ja/power-local-llm/stirling-pdf-review)",
            "向いている場合": "PDFの編集・OCR・変換が目的で、保管は不要",
            "価格": "無料枠あり、有料プランあり"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OCRとテキスト解析はどの言語で使えますか。",
            "a": "OCRはTesseractで、言語ごとに設定します。既定の設定には日本語と縦書き日本語向けのOCR設定が含まれ、ドキュメントは中国語・日本語・韓国語がこうした個別設定を必要とする言語だと説明しています。名前認識モデルはドイツ語、英語、フランス語、スペイン語向けで、Web画面にはバージョン0.44.0で日本語とブラジルポルトガル語が加わりました。"
          },
          {
            "q": "Dockerなしでも動かせますか。",
            "a": "はい。ReleasesページにRESTサーバーとjoex用の.zipと.debパッケージがあります。Java 17と、Tesseract、Ghostscript、Office文書用のunoserverなどの外部ツールが必要です。NixとHelmも文書化されています。"
          },
          {
            "q": "モバイルアプリはありますか。",
            "a": "サーバーへファイルをアップロードするだけのAndroidアプリがあり、スキャナーアプリから共有メニュー経由で送れます。Web画面自体はモバイル対応と説明されています。"
          },
          {
            "q": "複数人で使えますか。",
            "a": "複数のユーザーが1つのアカウントを共有できます。二要素認証とOpenID Connectは組み込みですが、ドキュメントには細かな権限管理の記載がありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Docspellは、OCR、タグ付けの支援、メール取り込みを備えた検索できる紙書類のセルフホスト型アーカイブが欲しく、Dockerを扱える家庭や小規模チームに向いています。",
          "留意点は、LLMアプリではなくドキュメントにチャットや質問応答の機能の記載がないこと、処理が複数の外部ツールに依存すること、文書を編集できないこと、細かな権限管理がないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Docspell](https://docspell.org) — プロジェクトのWebサイト。",
          "[機能一覧](https://docspell.org/docs/features/) — 機能と制限事項。",
          "[インストールのクイックスタート](https://docspell.org/docs/install/quickstart/) — Docker、パッケージ、Nix。",
          "[前提条件](https://docspell.org/docs/install/prereq/) — Javaと外部ツール。",
          "[ファイル処理](https://docspell.org/docs/joex/file-processing/) — OCRとテキスト解析。",
          "[Raspberry Pi](https://docspell.org/docs/install/rpi/) — メモリの目安とarmイメージ。",
          "[Releases](https://github.com/eikek/docspell/releases) — バージョン0.44.0。",
          "[docspell/docker](https://github.com/docspell/docker)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Photonixレビュー](/ja/power-local-llm/photonix-review) — サーバー上のモデルで動くセルフホスト写真ライブラリ。",
          "[StratoSortレビュー](/ja/power-local-llm/stratosort-review) — ローカルモデルを使うデスクトップのファイル整理ツール。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/docspell-review-hero-zh.webp",
    "title": "Docspell 评测：带 OCR 和本地自动标签的自托管文档管理",
    "seoTitle": "Docspell 评测：带 OCR 的自托管文档管理系统详解",
    "intro": "Docspell 是一款开源文档管理系统，运行在你自己的服务器上。它对扫描件做 OCR 并使其可搜索，还用基于你自己文档训练的模型建议标签、往来对象和日期。本评测介绍安装方式、它的“AI”究竟是什么、哪些数据留在你的服务器上，以及可以拿来比较的工具。",
    "metaDescription": "Docspell 是采用 AGPL 许可的自托管文档管理工具，带 OCR、全文搜索和基于你自己文件训练的标签建议模型。介绍安装方式、数据流向与限制。",
    "twitterDescription": "Docspell 评测：自托管文档管理，带 OCR、搜索和基于你自己文件训练的标签建议。",
    "audience": "想在自己服务器上建立可搜索纸质文件档案、并能使用 Docker 的家庭和小型团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docspell review",
    "targetKeywords": [
      "docspell 评测",
      "docspell ocr",
      "docspell 自托管",
      "自托管文档管理",
      "开源 dms"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docspell 是一款自托管文档管理工具，对扫描件做 OCR，并用基于你自己文档训练的模型建议标签、往来对象和日期。**它不是聊天或 LLM 应用：文档称其 AI 功能基于 Stanford NLP 库，没有提到任何云端模型。",
    "quickAnswerTop": {
      "zh": {
        "question": "Docspell 会把我的文档发送给云端 AI 吗？",
        "answer": "文档没有描述云端 AI，也没有 LLM。OCR 使用 Tesseract，标签和往来对象的建议来自基于你自己文档训练的分类器，以及 Stanford NLP 库的命名实体识别，全部在由你托管的 Docspell 部分内完成。",
        "bullets": [
          "AGPL-3.0 许可证，自托管免费。",
          "支持 Docker Compose、.deb 或 zip 包、Nix、Helm；不用 Docker 时需自行安装 Java 17 和 OCR 工具。",
          "Raspberry Pi 页面建议在一块板子上同时运行处理、数据库和搜索时配备 4 GB 内存。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Docspell",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能介绍",
        "anchor": "what-is-docspell"
      },
      {
        "label": "运行方式",
        "anchor": "how-it-runs"
      },
      {
        "label": "Docspell 安装与设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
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
        "label": "隐私与限制",
        "anchor": "privacy"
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Docspell 是开源、自托管的文档管理系统，对扫描文档做 OCR，并建议标签和往来对象。"
          },
          {
            "type": "plain-terms",
            "text": "你扫描或上传文件，Docspell 读取文字、归档，并从你给自己文档打标签的方式中学习。"
          }
        ],
        "items": [
          "读取 PDF、Office 和 OpenDocument 文件、RTF、图片、HTML、文本、zip 和 eml 邮件，并转换为 PDF。",
          "通过 Apache Solr 或 PostgreSQL 全文搜索，带查询语言、书签和仪表盘。",
          "提供 REST API、命令行工具 dsc、仅用于上传的 Android 应用，以及 OpenID Connect 登录。",
          "0.44.0 版发布于 2026年12月12日。",
          "据其文档，原始文件永远不会被修改。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Docspell 做实机测试。本评测依据项目自己发布的页面。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Docspell",
        "content": [
          "**克隆 `docspell/docker` 仓库，修改 compose 文件中的密钥，然后运行 `docker-compose up -d`；网页界面在 `http://localhost:7880` 打开。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[docspell.org](https://docspell.org)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Docspell](https://github.com/eikek/docspell)"
          },
          {
            "项目": "文档",
            "链接": "[Docspell 文档](https://docspell.org/docs/)"
          },
          {
            "项目": "快速开始",
            "链接": "[安装快速开始](https://docspell.org/docs/install/quickstart/)"
          },
          {
            "项目": "Docker 部署",
            "链接": "[GitHub 上的 docspell/docker](https://github.com/docspell/docker)"
          },
          {
            "项目": "Android 客户端",
            "链接": "[仅上传的 Android 应用](https://docspell.org/docs/tools/android/)"
          }
        ],
        "note": "快速开始需要带 Docker 的终端。不用 Docker 时，Releases 页面提供 .zip 和 .deb 包，需要 Java 17 以及 Tesseract、Ghostscript 等工具。默认情况下，任何能访问服务器的人都可以注册账号，对外开放前请限制注册。docspell.org 上没有找到隐私政策或法律声明页面。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Docspell"
        ],
        "rows": [
          {
            "属性": "版本",
            "Docspell": "0.44.0"
          },
          {
            "属性": "最近更新",
            "Docspell": "2026年12月30日"
          },
          {
            "属性": "许可证",
            "Docspell": "AGPL-3.0 或更高版本"
          },
          {
            "属性": "平台",
            "Docspell": "自托管：Docker、.deb、zip、Nix、Helm"
          },
          {
            "属性": "OCR",
            "Docspell": "Tesseract，可选 OCRmyPDF"
          },
          {
            "属性": "文本分析",
            "Docspell": "Stanford NLP 分类器，无 LLM"
          },
          {
            "属性": "价格",
            "Docspell": "自托管免费"
          },
          {
            "属性": "维护方",
            "Docspell": "开源项目（eikek 及贡献者）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docspell",
        "title": "Docspell 能做什么",
        "content": [
          "**Docspell 把成堆的扫描件、邮件和文件变成带标签、往来对象和其他元数据的可搜索档案。**上传的文件会转换为 PDF，纯图片 PDF 会变成可搜索的 PDF/A，据文档所述，你的原始文件不会被修改。",
          "文本分析会建议标签、往来对象和日期。分类器定期用集体（共享账号）自己的文档训练，Stanford NLP 识别组织名和人名；Docspell 还会从你的通讯录派生规则。文档把这些称为它的 AI 功能。",
          "名称识别的语言模型目前有德语、英语、法语和西班牙语。其他语言则依靠由你的通讯录生成的规则。",
          "文档可通过上传、上传链接、IMAP 邮箱、SMTP 网关或监控文件夹导入，并用全文搜索、查询语言和书签找回。",
          "多个用户可以共用一个账号（称为集体），文档可以通过公开链接（可选密码保护）分享，也可以通过邮件发送。"
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Docspell 如何运行，AI 需要什么",
        "content": [
          "**Docspell 由两部分组成：REST 服务器和负责处理文档的 joex 组件。**它们可以运行在不同机器上，并独立扩展。"
        ],
        "columns": [
          "设置",
          "用途"
        ],
        "rows": [
          {
            "设置": "REST 服务器",
            "用途": "网页界面和 API；只需要 Java"
          },
          {
            "设置": "Joex",
            "用途": "执行转换、OCR 和文本分析"
          },
          {
            "设置": "Tesseract、OCRmyPDF",
            "用途": "OCR；OCRmyPDF 为扫描 PDF 添加文字层"
          },
          {
            "设置": "分类",
            "用途": "可选模型，定期用你的文档训练"
          },
          {
            "设置": "`nlp.mode`",
            "用途": "`full` 内存占用最高；`basic` 适合小型开发板"
          },
          {
            "设置": "数据库",
            "用途": "PostgreSQL、MariaDB 或内置 H2"
          },
          {
            "设置": "全文搜索",
            "用途": "可选：Apache Solr 或 PostgreSQL"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Docspell 安装与设置步骤",
        "numberedItems": [
          "克隆 `https://github.com/docspell/docker` 并进入 `docker-compose` 文件夹。",
          "修改 compose 文件中的密钥。",
          "用 `docker-compose up -d` 启动全部服务。",
          "打开 `http://localhost:7880`，注册并登录；起初集体名和用户名用同一个。",
          "在服务器对外开放前，限制谁可以注册账号。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "文档建议：在树莓派级别的开发板上，若同时运行数据库和 Solr，应有 4 GB 内存，并设 `nlp.mode=basic`、池大小为 1。",
          "文档示例：一份 6 页德语扫描件在 4 GB 的 Intel Atom x5 开发板上耗时 3 分 20 秒。",
          "不用 Docker 时需要 Java 17；处理组件还需要 Tesseract、Ghostscript 等工具。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "用手机扫描，通过仅用于上传的 Android 应用发送文件。",
          "让 Docspell 通过 IMAP 读取邮箱，导入邮件里的发票。",
          "用全文搜索查找文档，并把查询保存为书签。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "在可从互联网访问的服务器上保持开放注册：默认任何人都能创建账号。",
          "独立的 `unoserver` 服务未运行，导致 Office 文件无法转换。",
          "歪斜扫描件 OCR 效果差：`unpaper` 是可选项，但文档推荐安装。",
          "在低配机器上并发任务过多：把 joex 的池大小设为 1。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**Docspell 运行在你自己的服务器上，其文档没有提到用于 OCR 或文本分析的云服务。**"
        ],
        "items": [
          "可选集成会连接你配置的服务：IMAP 邮箱、邮件发送，以及通过 Matrix 或 Gotify 的通知。",
          "注册默认开放；文档建议在服务器可从外部访问之前关闭注册，或改用邀请模式。",
          "内置 OpenID Connect 登录和基于 TOTP 的双因素认证。",
          "训练分类器很耗资源；据文档，文档数量多且体量大时，默认设置可能需要 1.4 GB 堆内存。",
          "文档不能修改或做版本管理，也没有细粒度权限管理。",
          "docspell.org 上没有找到隐私政策或法律声明页面。",
          "在档案中存放他人的个人数据之前，请确认你自己的法律义务。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docspell 与替代方案对比",
        "content": [
          "以下工具同样用本地工具整理或读取你的文件。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Docspell",
            "适合场景": "想要带 OCR、标签和邮件导入的服务器端档案",
            "价格": "免费，自托管"
          },
          {
            "工具": "[StratoSort](/zh/power-local-llm/stratosort-review)",
            "适合场景": "想要用本地模型整理文件的桌面应用",
            "价格": "非商业用途免费"
          },
          {
            "工具": "[AI File Sorter](/zh/power-local-llm/ai-file-sorter-review)",
            "适合场景": "想在桌面获得文件夹和文件名建议",
            "价格": "核心应用免费"
          },
          {
            "工具": "[Stirling PDF](/zh/power-local-llm/stirling-pdf-review)",
            "适合场景": "要编辑、OCR 或转换 PDF，而非归档",
            "价格": "有免费档，另有付费方案"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OCR 和文本分析支持哪些语言？",
            "a": "OCR 基于 Tesseract，按语言配置。默认配置自带日语和竖排日语的 OCR 设置，文档把中文、日语和韩语列为需要这类单独设置的语言。名称识别模型有德语、英语、法语和西班牙语，网页界面在 0.44.0 中新增了日语和巴西葡萄牙语。"
          },
          {
            "q": "不用 Docker 能运行吗？",
            "a": "可以。Releases 页面提供 REST 服务器和 joex 的 .zip 与 .deb 包，需要 Java 17，以及 Tesseract、Ghostscript 和处理 Office 文件的 unoserver 等外部工具。文档也介绍了 Nix 和 Helm。"
          },
          {
            "q": "有手机应用吗？",
            "a": "有一款只负责把文件上传到你服务器的 Android 应用，例如从扫描应用通过分享菜单发送。网页界面本身被描述为适配移动端。"
          },
          {
            "q": "可以多人使用吗？",
            "a": "多个用户可以共用一个账号。内置双因素认证和 OpenID Connect，但文档没有提到细粒度权限管理。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Docspell 适合想要可搜索、自托管的纸质文件档案（带 OCR、标签辅助和邮件导入）并能使用 Docker 的家庭和小型团队。",
          "需要留意：它不是 LLM 应用，文档没有描述聊天或问答功能；处理依赖多个外部工具；文档不能编辑；也没有细粒度权限管理。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Docspell](https://docspell.org) — 项目官网。",
          "[功能](https://docspell.org/docs/features/) — 功能列表与限制。",
          "[安装快速开始](https://docspell.org/docs/install/quickstart/) — Docker、安装包、Nix。",
          "[前置条件](https://docspell.org/docs/install/prereq/) — Java 与外部工具。",
          "[文件处理](https://docspell.org/docs/joex/file-processing/) — OCR 与文本分析。",
          "[Raspberry Pi](https://docspell.org/docs/install/rpi/) — 内存说明与 arm 镜像。",
          "[Releases](https://github.com/eikek/docspell/releases) — 0.44.0 版。",
          "[docspell/docker](https://github.com/docspell/docker)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Photonix 评测](/zh/power-local-llm/photonix-review) — 模型运行在服务器上的自托管照片库。",
          "[StratoSort 评测](/zh/power-local-llm/stratosort-review) — 使用本地模型的桌面文件整理工具。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/docspell-review-hero-pt.webp",
    "title": "Docspell: análise do gerenciador de documentos auto-hospedado com OCR e etiquetas locais",
    "seoTitle": "Docspell: gerenciador de documentos auto-hospedado",
    "intro": "O Docspell é um sistema de gerenciamento de documentos de código aberto que você roda no seu próprio servidor. Ele aplica OCR aos digitalizados, torna tudo pesquisável e sugere tags, correspondentes e datas com modelos treinados nos seus próprios documentos. Esta análise cobre a instalação, o que é de fato a sua “IA”, o que fica no seu servidor e com o que compará-lo.",
    "metaDescription": "O Docspell é um gerenciador de documentos auto-hospedado sob AGPL, com OCR, busca em texto completo e sugestões de tags de um modelo treinado localmente.",
    "twitterDescription": "Análise do Docspell: gerenciamento de documentos auto-hospedado com OCR, busca e sugestões de tags de um modelo treinado nos seus arquivos.",
    "audience": "Famílias, residências e pequenas equipes que querem um arquivo de papéis pesquisável no próprio servidor e sabem usar Docker.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docspell review",
    "targetKeywords": [
      "docspell análise",
      "docspell ocr",
      "docspell auto-hospedado",
      "gerenciamento de documentos auto-hospedado",
      "dms de código aberto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Docspell é um gerenciador de documentos auto-hospedado que aplica OCR aos digitalizados e sugere tags, correspondentes e datas com modelos treinados nos seus próprios documentos.** Não é um app de chat nem de LLM: segundo a documentação, os recursos de IA se baseiam na biblioteca Stanford NLP e nenhum modelo em nuvem é citado.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Docspell envia meus documentos para uma IA na nuvem?",
        "answer": "A documentação não descreve IA em nuvem nem LLM. O OCR usa o Tesseract, e as sugestões de tags e correspondentes vêm de um classificador treinado nos seus documentos e do reconhecimento de entidades da biblioteca Stanford NLP, tudo dentro da parte do Docspell que você hospeda.",
        "bullets": [
          "Licença AGPL-3.0, grátis para auto-hospedar.",
          "Docker Compose, pacotes .deb ou zip, Nix ou Helm; sem Docker, você instala o Java 17 e as ferramentas de OCR por conta própria.",
          "A página do Raspberry Pi recomenda 4 GB de RAM para processamento, banco de dados e busca em uma única placa."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Docspell",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-docspell"
      },
      {
        "label": "Como funciona",
        "anchor": "how-it-runs"
      },
      {
        "label": "Como configurar o Docspell",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
        "label": "Privacidade e limites",
        "anchor": "privacy"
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
            "text": "O Docspell é um sistema de gerenciamento de documentos de código aberto e auto-hospedado que aplica OCR aos documentos digitalizados e sugere tags e correspondentes."
          },
          {
            "type": "plain-terms",
            "text": "Você digitaliza ou envia seus papéis, o Docspell lê o texto, arquiva e aprende com a forma como você marca seus próprios documentos."
          }
        ],
        "items": [
          "Lê PDF, arquivos do Office e OpenDocument, RTF, imagens, HTML, texto, zip e e-mails eml, e os converte em PDF.",
          "Busca em texto completo com Apache Solr ou PostgreSQL, com linguagem de consulta, favoritos e painéis.",
          "Tem API REST, a ferramenta de linha de comando dsc, um app Android só para envio e login com OpenID Connect.",
          "A versão 0.44.0 foi lançada em 12 de dezembro de 2026.",
          "Segundo a documentação, seus arquivos originais nunca são modificados."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Docspell na prática. Esta análise se baseia nas páginas publicadas pelo projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Docspell",
        "content": [
          "**Clone o repositório `docspell/docker`, altere os segredos no arquivo compose e execute `docker-compose up -d`; a interface web abre em `http://localhost:7880`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[docspell.org](https://docspell.org)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Docspell no GitHub](https://github.com/eikek/docspell)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do Docspell](https://docspell.org/docs/)"
          },
          {
            "Item": "Início rápido",
            "Link": "[Início rápido da instalação](https://docspell.org/docs/install/quickstart/)"
          },
          {
            "Item": "Configuração Docker",
            "Link": "[docspell/docker no GitHub](https://github.com/docspell/docker)"
          },
          {
            "Item": "Cliente Android",
            "Link": "[App Android só para envio](https://docspell.org/docs/tools/android/)"
          }
        ],
        "note": "O início rápido exige um terminal com Docker. Sem Docker, a página de Releases oferece pacotes .zip e .deb que precisam do Java 17 além de Tesseract, Ghostscript e outras ferramentas. Por padrão, qualquer pessoa que alcance o servidor pode criar uma conta, então restrinja os cadastros antes de expô-lo. Não foi encontrada política de privacidade nem aviso legal em docspell.org."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Docspell"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Docspell": "0.44.0"
          },
          {
            "Atributo": "Última atualização",
            "Docspell": "30 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Docspell": "AGPL-3.0 ou posterior"
          },
          {
            "Atributo": "Plataforma",
            "Docspell": "Auto-hospedado: Docker, .deb, zip, Nix, Helm"
          },
          {
            "Atributo": "OCR",
            "Docspell": "Tesseract, OCRmyPDF opcional"
          },
          {
            "Atributo": "Análise de texto",
            "Docspell": "Classificador Stanford NLP, sem LLM"
          },
          {
            "Atributo": "Preço",
            "Docspell": "Grátis para auto-hospedar"
          },
          {
            "Atributo": "Mantenedor",
            "Docspell": "Projeto de código aberto (eikek e colaboradores)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docspell",
        "title": "O que o Docspell faz",
        "content": [
          "**O Docspell transforma pilhas de digitalizados, e-mails e arquivos em um arquivo pesquisável, com tags, correspondentes e outros metadados.** Os arquivos enviados são convertidos em PDF, PDFs só de imagem viram PDF/A pesquisáveis e, segundo a documentação, os originais nunca são modificados.",
          "A análise de texto sugere tags, correspondentes e datas. Um classificador é treinado periodicamente com os documentos de um coletivo, e o Stanford NLP encontra nomes de organizações e pessoas; o Docspell também deriva regras da sua agenda de contatos. A documentação chama isso de recursos de IA.",
          "Os modelos de idioma para o reconhecimento de nomes existem para alemão, inglês, francês e espanhol. Para outros idiomas, o Docspell usa regras criadas a partir da sua agenda de contatos.",
          "Os documentos chegam por envio, URL de envio, caixa de e-mail IMAP, gateway SMTP ou pasta monitorada, e são encontrados de novo com busca em texto completo, linguagem de consulta e favoritos.",
          "Vários usuários podem compartilhar uma conta, chamada de coletivo, e os documentos podem ser compartilhados por links públicos, opcionalmente protegidos por senha, ou enviados por e-mail."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Como o Docspell funciona e o que a IA exige",
        "content": [
          "**O Docspell tem duas partes: um servidor REST e o joex, o componente que processa os documentos.** Elas podem rodar em máquinas diferentes e escalar de forma independente."
        ],
        "columns": [
          "Ajuste",
          "Finalidade"
        ],
        "rows": [
          {
            "Ajuste": "Servidor REST",
            "Finalidade": "Interface web e API; só precisa de Java"
          },
          {
            "Ajuste": "Joex",
            "Finalidade": "Executa conversão, OCR e análise de texto"
          },
          {
            "Ajuste": "Tesseract, OCRmyPDF",
            "Finalidade": "OCR; o OCRmyPDF adiciona camada de texto a PDFs"
          },
          {
            "Ajuste": "Classificação",
            "Finalidade": "Modelo opcional treinado periodicamente nos seus documentos"
          },
          {
            "Ajuste": "`nlp.mode`",
            "Finalidade": "`full` usa mais memória; `basic` serve para placas pequenas"
          },
          {
            "Ajuste": "Banco de dados",
            "Finalidade": "PostgreSQL, MariaDB ou H2 embutido"
          },
          {
            "Ajuste": "Busca em texto completo",
            "Finalidade": "Opcional: Apache Solr ou PostgreSQL"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Docspell",
        "numberedItems": [
          "Clone `https://github.com/docspell/docker` e entre na pasta `docker-compose`.",
          "Troque os segredos no arquivo compose.",
          "Suba tudo com `docker-compose up -d`.",
          "Abra `http://localhost:7880`, cadastre-se e entre; no começo use o mesmo nome para o coletivo e o usuário.",
          "Antes de expor o servidor, restrinja quem pode criar contas."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "A documentação recomenda 4 GB de RAM em placas do tipo Raspberry Pi quando o banco e o Solr rodam junto, com `nlp.mode=basic` e pool de tamanho 1.",
          "O exemplo dela: uma digitalização alemã de 6 páginas levou 3 minutos e 20 segundos em uma placa Intel Atom x5 com 4 GB.",
          "Sem Docker é preciso Java 17; o componente de processamento também exige Tesseract, Ghostscript e outras ferramentas."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "Digitalize com o celular e envie o arquivo pelo app Android feito só para upload.",
          "Deixe o Docspell ler uma caixa de e-mail por IMAP e importar as faturas recebidas.",
          "Encontre um documento pela busca de texto completo e salve a consulta como favorito."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "Deixar o cadastro aberto em um servidor acessível pela internet: por padrão qualquer pessoa pode criar conta.",
          "Arquivos de escritório não convertem porque o serviço separado `unoserver` não está rodando.",
          "OCR ruim em digitalizações tortas: `unpaper` é opcional, mas a documentação recomenda.",
          "Tarefas demais em máquina fraca; defina o tamanho do pool do joex como 1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O Docspell roda no seu próprio servidor e sua documentação não cita nenhum serviço em nuvem para OCR ou análise de texto.**"
        ],
        "items": [
          "Integrações opcionais contatam o que você configurar: caixas de e-mail IMAP, envio de e-mails e notificações por Matrix ou Gotify.",
          "O cadastro é aberto por padrão; a documentação recomenda fechá-lo, ou usar o modo por convite, antes de o servidor ficar acessível de fora.",
          "Login com OpenID Connect e autenticação em dois fatores por TOTP já vêm incluídos.",
          "Treinar o classificador consome muitos recursos; segundo a documentação, os valores padrão podem exigir 1.4 GB de heap com muitos documentos grandes.",
          "Os documentos não podem ser modificados nem versionados, e não há gerenciamento de permissões detalhado.",
          "Não foi encontrada política de privacidade nem aviso legal em docspell.org.",
          "Verifique suas obrigações antes de guardar dados pessoais de outras pessoas no arquivo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docspell e alternativas",
        "content": [
          "Estas também organizam ou leem seus arquivos com ferramentas locais."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Docspell",
            "Escolha se": "Você quer um arquivo em servidor com OCR, tags e e-mail",
            "Preço": "Grátis, auto-hospedado"
          },
          {
            "Ferramenta": "[StratoSort](/pt/power-local-llm/stratosort-review)",
            "Escolha se": "Você quer um app de desktop que organiza arquivos com modelos locais",
            "Preço": "Grátis para uso não comercial"
          },
          {
            "Ferramenta": "[AI File Sorter](/pt/power-local-llm/ai-file-sorter-review)",
            "Escolha se": "Você quer sugestões de pastas e nomes no desktop",
            "Preço": "App principal grátis"
          },
          {
            "Ferramenta": "[Stirling PDF](/pt/power-local-llm/stirling-pdf-review)",
            "Escolha se": "Você precisa editar, aplicar OCR ou converter PDFs, não arquivá-los",
            "Preço": "Plano grátis, planos pagos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quais idiomas funcionam no OCR e na análise de texto?",
            "a": "O OCR roda no Tesseract, configurado por idioma. A configuração padrão traz ajustes de OCR para japonês e japonês vertical, e a documentação cita chinês, japonês e coreano como idiomas que precisam desses mapeamentos. Os modelos de reconhecimento de nomes existem para alemão, inglês, francês e espanhol, e a interface web ganhou japonês e português do Brasil na versão 0.44.0."
          },
          {
            "q": "Posso usar sem Docker?",
            "a": "Sim. A página de Releases tem pacotes .zip e .deb para o servidor REST e o joex. Eles exigem Java 17 e ferramentas externas como Tesseract, Ghostscript e um unoserver para arquivos do Office. Nix e Helm também estão documentados."
          },
          {
            "q": "Existe app para celular?",
            "a": "Existe um app Android que apenas envia arquivos para o seu servidor, por exemplo a partir de um app de digitalização pelo menu Compartilhar. A própria interface web é descrita como adaptada para celular."
          },
          {
            "q": "Várias pessoas podem usar?",
            "a": "Vários usuários podem compartilhar uma conta. Autenticação em dois fatores e OpenID Connect já vêm incluídos, mas a documentação não cita gerenciamento de permissões detalhado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Docspell serve a famílias e pequenas equipes que querem um arquivo de papéis auto-hospedado e pesquisável, com OCR, ajuda para etiquetar e importação de e-mails, e que se viram bem com Docker.",
          "As ressalvas: não é um app de LLM e a documentação não descreve função de chat ou de perguntas e respostas, o processamento depende de várias ferramentas externas, os documentos não podem ser editados e não há gerenciamento de permissões detalhado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Docspell](https://docspell.org) — site do projeto.",
          "[Recursos](https://docspell.org/docs/features/) — lista de recursos e limitações.",
          "[Início rápido da instalação](https://docspell.org/docs/install/quickstart/) — Docker, pacotes, Nix.",
          "[Pré-requisitos](https://docspell.org/docs/install/prereq/) — Java e ferramentas externas.",
          "[Processamento de arquivos](https://docspell.org/docs/joex/file-processing/) — OCR e análise de texto.",
          "[Raspberry Pi](https://docspell.org/docs/install/rpi/) — notas de memória e imagens arm.",
          "[Releases](https://github.com/eikek/docspell/releases) — versão 0.44.0.",
          "[docspell/docker](https://github.com/docspell/docker)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Photonix](/pt/power-local-llm/photonix-review) — uma biblioteca de fotos auto-hospedada com modelos no servidor.",
          "[Análise do StratoSort](/pt/power-local-llm/stratosort-review) — um organizador de arquivos de desktop com modelos locais.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/docspell-review-hero-ar.webp",
    "title": "مراجعة Docspell: إدارة مستندات مستضافة ذاتيًا مع OCR ووسم محلي",
    "seoTitle": "مراجعة Docspell: إدارة مستندات ذاتية الاستضافة مع OCR",
    "intro": "Docspell نظام مفتوح المصدر لإدارة المستندات تشغّله على خادمك الخاص. يطبّق التعرف الضوئي على الحروف (OCR) على الممسوحات ويجعلها قابلة للبحث، ويقترح الوسوم والمراسلين والتواريخ بنماذج مُدرَّبة على مستنداتك أنت. تتناول هذه المراجعة التثبيت، وما هو «الذكاء الاصطناعي» فيه فعلًا، وما يبقى على خادمك، وما يمكن مقارنته به.",
    "metaDescription": "Docspell أداة لإدارة المستندات مستضافة ذاتيًا بترخيص AGPL، مع OCR وبحث نصي كامل واقتراحات وسوم من نموذج مُدرَّب على ملفاتك. التثبيت والحدود.",
    "twitterDescription": "مراجعة Docspell: إدارة مستندات مستضافة ذاتيًا مع OCR وبحث واقتراحات وسوم من نموذج مُدرَّب على ملفاتك.",
    "audience": "الأسر والفرق الصغيرة التي تريد أرشيفًا ورقيًا قابلًا للبحث على خادمها الخاص وتستطيع تشغيل Docker.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docspell review",
    "targetKeywords": [
      "مراجعة docspell",
      "docspell ocr",
      "docspell استضافة ذاتية",
      "إدارة المستندات استضافة ذاتية",
      "نظام إدارة مستندات مفتوح المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docspell أداة لإدارة المستندات مستضافة ذاتيًا تطبّق OCR على الممسوحات وتقترح الوسوم والمراسلين والتواريخ بنماذج مُدرَّبة على مستنداتك أنت.** ليس تطبيق دردشة ولا تطبيق LLM: تقول وثائقه إن ميزات الذكاء الاصطناعي تعتمد على مكتبة Stanford NLP ولا تذكر أي نموذج سحابي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Docspell مستنداتي إلى ذكاء اصطناعي سحابي؟",
        "answer": "لا تصف الوثائق ذكاءً اصطناعيًا سحابيًا ولا نموذج LLM. يستخدم OCR أداة Tesseract، وتأتي اقتراحات الوسوم والمراسلين من مصنِّف مُدرَّب على مستنداتك ومن التعرف على الكيانات في مكتبة Stanford NLP، وكل ذلك داخل الجزء من Docspell الذي تستضيفه أنت.",
        "bullets": [
          "رخصة AGPL-3.0 والاستضافة الذاتية مجانية.",
          "Docker Compose أو حزم .deb وzip أو Nix أو Helm؛ وبدون Docker تثبّت Java 17 وأدوات OCR بنفسك.",
          "تنصح صفحة Raspberry Pi بذاكرة 4 GB للمعالجة وقاعدة البيانات والبحث على لوحة واحدة."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Docspell",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-docspell"
      },
      {
        "label": "طريقة العمل",
        "anchor": "how-it-runs"
      },
      {
        "label": "خطوات إعداد Docspell",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "الخصوصية والقيود",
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
            "text": "Docspell نظام مفتوح المصدر ومستضاف ذاتيًا لإدارة المستندات يطبّق OCR على المستندات الممسوحة ويقترح الوسوم والمراسلين."
          },
          {
            "type": "plain-terms",
            "text": "تمسح الأوراق أو ترفعها، فيقرأ Docspell النص ويصنّفها ويتعلم من طريقة وسمك لمستنداتك أنت."
          }
        ],
        "items": [
          "يقرأ ملفات PDF وOffice وOpenDocument وRTF والصور وHTML والنصوص وzip ورسائل eml ويحوّلها إلى PDF.",
          "بحث نصي كامل عبر Apache Solr أو PostgreSQL، مع لغة استعلام وإشارات مرجعية ولوحات معلومات.",
          "يوفّر واجهة REST وأداة سطر الأوامر dsc وتطبيق Android للرفع فقط وتسجيل الدخول عبر OpenID Connect.",
          "صدر الإصدار 0.44.0 في 12 ديسمبر 2026.",
          "بحسب وثائقه، لا تُعدَّل ملفاتك الأصلية أبدًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum ‏Docspell اختبارًا عمليًا. تعتمد هذه المراجعة على الصفحات التي ينشرها المشروع."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Docspell",
        "content": [
          "**انسخ مستودع `docspell/docker` وغيّر الأسرار في ملف compose ثم شغّل `docker-compose up -d`؛ تُفتح واجهة الويب على `http://localhost:7880`.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[docspell.org](https://docspell.org)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[Docspell على GitHub](https://github.com/eikek/docspell)"
          },
          {
            "العنصر": "الوثائق",
            "الرابط": "[وثائق Docspell](https://docspell.org/docs/)"
          },
          {
            "العنصر": "البدء السريع",
            "الرابط": "[البدء السريع للتثبيت](https://docspell.org/docs/install/quickstart/)"
          },
          {
            "العنصر": "إعداد Docker",
            "الرابط": "[docspell/docker على GitHub](https://github.com/docspell/docker)"
          },
          {
            "العنصر": "عميل Android",
            "الرابط": "[تطبيق Android للرفع فقط](https://docspell.org/docs/tools/android/)"
          }
        ],
        "note": "يتطلب البدء السريع طرفية فيها Docker. وبدون Docker تقدّم صفحة Releases حزم .zip و.deb تحتاج إلى Java 17 إضافة إلى Tesseract وGhostscript وأدوات أخرى. افتراضيًا يستطيع أي شخص يصل إلى الخادم إنشاء حساب، لذا قيّد التسجيل قبل إتاحته للخارج. لم يُعثر على صفحة سياسة خصوصية أو إشعار قانوني في docspell.org."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "السمة",
          "Docspell"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Docspell": "0.44.0"
          },
          {
            "السمة": "آخر تحديث",
            "Docspell": "30 ديسمبر 2026"
          },
          {
            "السمة": "الرخصة",
            "Docspell": "AGPL-3.0 أو أحدث"
          },
          {
            "السمة": "المنصة",
            "Docspell": "استضافة ذاتية: Docker، .deb، zip، Nix، Helm"
          },
          {
            "السمة": "OCR",
            "Docspell": "Tesseract، وOCRmyPDF اختياري"
          },
          {
            "السمة": "تحليل النص",
            "Docspell": "مصنِّف Stanford NLP، بلا LLM"
          },
          {
            "السمة": "السعر",
            "Docspell": "مجاني للاستضافة الذاتية"
          },
          {
            "السمة": "الجهة المطوّرة",
            "Docspell": "مشروع مفتوح المصدر (eikek والمساهمون)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docspell",
        "title": "ما الذي يفعله Docspell",
        "content": [
          "**يحوّل Docspell أكوام الممسوحات والرسائل والملفات إلى أرشيف قابل للبحث مع وسوم ومراسلين وبيانات وصفية أخرى.** تُحوَّل الملفات المرفوعة إلى PDF، وتصير ملفات PDF المكوّنة من صور فقط ملفات PDF/A قابلة للبحث، ووفقًا للتوثيق لا تُعدَّل ملفاتك الأصلية أبدًا.",
          "يقترح تحليل النص الوسوم والمراسلين والتواريخ. يُدرَّب مصنِّف دوريًا على مستندات «المجموعة» (الحساب المشترك) نفسها، ويكتشف Stanford NLP أسماء المؤسسات والأشخاص؛ كما يشتق Docspell قواعد من دفتر عناوينك. وتسمي الوثائق ذلك ميزات الذكاء الاصطناعي فيه.",
          "تتوفر نماذج اللغة للتعرف على الأسماء للألمانية والإنجليزية والفرنسية والإسبانية. أما اللغات الأخرى فيعتمد فيها Docspell على قواعد مبنية من دفتر عناوينك.",
          "تصل المستندات عبر الرفع أو رابط رفع أو صندوق بريد IMAP أو بوابة SMTP أو مجلد مراقَب، ويُعثر عليها بالبحث النصي الكامل ولغة الاستعلام والإشارات المرجعية.",
          "يمكن لعدة مستخدمين مشاركة حساب واحد يُسمّى مجموعة، ويمكن مشاركة المستندات عبر روابط عامة بكلمة مرور اختيارية أو إرسالها بالبريد."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "كيف يعمل Docspell وما يحتاجه الذكاء الاصطناعي فيه",
        "content": [
          "**يتكوّن Docspell من جزأين: خادم REST و joex، المكوّن الذي يعالج المستندات.** يمكن تشغيلهما على جهازين مختلفين وتوسيعهما بشكل مستقل."
        ],
        "columns": [
          "الإعداد",
          "الغرض"
        ],
        "rows": [
          {
            "الإعداد": "خادم REST",
            "الغرض": "واجهة الويب وواجهة API؛ يحتاج Java فقط"
          },
          {
            "الإعداد": "Joex",
            "الغرض": "ينفّذ التحويل وOCR وتحليل النص"
          },
          {
            "الإعداد": "Tesseract وOCRmyPDF",
            "الغرض": "OCR؛ يضيف OCRmyPDF طبقة نص إلى ملفات PDF الممسوحة"
          },
          {
            "الإعداد": "التصنيف",
            "الغرض": "نموذج اختياري يُدرَّب دوريًا على مستنداتك"
          },
          {
            "الإعداد": "`nlp.mode`",
            "الغرض": "`full` أكثر استهلاكًا للذاكرة؛ و`basic` للوحات الصغيرة"
          },
          {
            "الإعداد": "قاعدة البيانات",
            "الغرض": "PostgreSQL أو MariaDB أو H2 المدمجة"
          },
          {
            "الإعداد": "البحث النصي الكامل",
            "الغرض": "اختياري: Apache Solr أو PostgreSQL"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد Docspell",
        "numberedItems": [
          "استنسخ `https://github.com/docspell/docker` وانتقل إلى مجلد `docker-compose`.",
          "غيّر المفاتيح السرية في ملف compose.",
          "شغّل كل شيء بالأمر `docker-compose up -d`.",
          "افتح `http://localhost:7880` وسجّل ثم ادخل؛ استخدم في البداية الاسم نفسه للمجموعة والمستخدم.",
          "قبل إتاحة الخادم من الخارج قيّد إنشاء الحسابات."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "تنصح الوثائق بذاكرة 4 GB على لوحة من فئة Raspberry Pi عند تشغيل قاعدة البيانات وSolr بجانبها، مع `nlp.mode=basic` وحجم مجمّع 1.",
          "مثالها: استغرقت معالجة مسح ألماني من 6 صفحات 3 دقائق و20 ثانية على لوحة Intel Atom x5 بذاكرة 4 GB.",
          "بدون Docker يلزم Java 17، ويحتاج مكوّن المعالجة أيضًا إلى Tesseract وGhostscript وأدوات أخرى."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "امسح بهاتفك وأرسل الملف عبر تطبيق Android المخصص للرفع فقط.",
          "دع Docspell يقرأ صندوق بريد عبر IMAP ويستورد الفواتير الواردة بالبريد.",
          "اعثر على مستند بالبحث في النص الكامل واحفظ الاستعلام كإشارة مرجعية."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "ترك التسجيل مفتوحًا على خادم متاح من الإنترنت: يمكن لأي شخص افتراضيًا إنشاء حساب.",
          "تعذّر تحويل ملفات المكتب لأن خدمة `unoserver` المنفصلة لا تعمل.",
          "ضعف OCR في المسوحات المائلة: `unpaper` اختياري لكن الوثائق توصي به.",
          "مهام كثيرة على جهاز ضعيف: اضبط حجم مجمّع joex على 1."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يعمل Docspell على خادمك الخاص، ولا تذكر وثائقه أي خدمة سحابية لـ OCR أو تحليل النص.**"
        ],
        "items": [
          "التكاملات الاختيارية تتصل بما تضبطه: صناديق بريد IMAP وإرسال البريد والإشعارات عبر Matrix أو Gotify.",
          "التسجيل مفتوح افتراضيًا؛ توصي الوثائق بإغلاقه أو استخدام وضع الدعوات قبل إتاحة الخادم من الخارج.",
          "تسجيل الدخول عبر OpenID Connect والمصادقة الثنائية بـ TOTP مدمجان.",
          "تدريب المصنِّف يستهلك موارد كثيرة؛ بحسب الوثائق قد تحتاج القيم الافتراضية إلى ذاكرة heap بحجم 1.4 GB عند وجود مستندات كثيرة وكبيرة.",
          "لا يمكن تعديل المستندات ولا إدارة إصداراتها، ولا توجد إدارة أذونات دقيقة.",
          "لم يُعثر على صفحة سياسة خصوصية أو إشعار قانوني في docspell.org.",
          "تحقق من التزاماتك قبل تخزين بيانات شخصية لآخرين في الأرشيف."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docspell مقابل البدائل",
        "content": [
          "هذه الأدوات تنظّم ملفاتك أو تقرأها أيضًا بأدوات محلية."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Docspell",
            "اخترها عندما": "تريد أرشيفًا على الخادم مع OCR ووسوم واستيراد بريد",
            "السعر": "مجاني، استضافة ذاتية"
          },
          {
            "الأداة": "[StratoSort](/ar/power-local-llm/stratosort-review)",
            "اخترها عندما": "تريد تطبيق سطح مكتب يرتّب الملفات بنماذج محلية",
            "السعر": "مجاني للاستخدام غير التجاري"
          },
          {
            "الأداة": "[AI File Sorter](/ar/power-local-llm/ai-file-sorter-review)",
            "اخترها عندما": "تريد اقتراحات للمجلدات وأسماء الملفات على سطح المكتب",
            "السعر": "التطبيق الأساسي مجاني"
          },
          {
            "الأداة": "[Stirling PDF](/ar/power-local-llm/stirling-pdf-review)",
            "اخترها عندما": "تريد تحرير PDF أو OCR أو تحويلها لا أرشفتها",
            "السعر": "باقة مجانية وخطط مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما اللغات التي تعمل مع OCR وتحليل النص؟",
            "a": "يعمل OCR عبر Tesseract ويُضبط لكل لغة. يتضمن الإعداد الافتراضي إعدادات OCR للغة اليابانية واليابانية العمودية، وتذكر الوثائق الصينية واليابانية والكورية بوصفها لغات تحتاج إلى مثل هذه التعيينات. وتتوفر نماذج التعرف على الأسماء للألمانية والإنجليزية والفرنسية والإسبانية، وأضافت واجهة الويب اليابانية والبرتغالية البرازيلية في الإصدار 0.44.0."
          },
          {
            "q": "هل يمكن تشغيله بدون Docker؟",
            "a": "نعم. تقدّم صفحة Releases حزم .zip و.deb لخادم REST و joex. وهي تحتاج إلى Java 17 وأدوات خارجية مثل Tesseract وGhostscript وunoserver لملفات Office. كما أن Nix وHelm موثّقان."
          },
          {
            "q": "هل يوجد تطبيق للجوال؟",
            "a": "يوجد تطبيق Android يرفع الملفات فقط إلى خادمك، مثلًا من تطبيق ماسح ضوئي عبر قائمة المشاركة. وتوصَف واجهة الويب نفسها بأنها ملائمة للجوال."
          },
          {
            "q": "هل يستطيع عدة أشخاص استخدامه؟",
            "a": "يمكن لعدة مستخدمين مشاركة حساب واحد. المصادقة الثنائية وOpenID Connect مدمجان، لكن الوثائق لا تذكر إدارة أذونات دقيقة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Docspell الأسر والفرق الصغيرة التي تريد أرشيفًا ورقيًا مستضافًا ذاتيًا وقابلًا للبحث مع OCR ومساعدة في الوسم واستيراد البريد، وتتعامل بارتياح مع Docker.",
          "التحفظات: ليس تطبيق LLM ولا تصف الوثائق ميزة دردشة أو سؤال وجواب، ويعتمد التحليل على عدة أدوات خارجية، ولا يمكن تحرير المستندات، ولا توجد إدارة أذونات دقيقة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Docspell](https://docspell.org) — موقع المشروع.",
          "[الميزات](https://docspell.org/docs/features/) — قائمة الميزات والقيود.",
          "[البدء السريع للتثبيت](https://docspell.org/docs/install/quickstart/) — Docker والحزم وNix.",
          "[المتطلبات](https://docspell.org/docs/install/prereq/) — Java والأدوات الخارجية.",
          "[معالجة الملفات](https://docspell.org/docs/joex/file-processing/) — OCR وتحليل النص.",
          "[Raspberry Pi](https://docspell.org/docs/install/rpi/) — ملاحظات الذاكرة وصور arm.",
          "[Releases](https://github.com/eikek/docspell/releases) — الإصدار 0.44.0.",
          "[docspell/docker](https://github.com/docspell/docker)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Photonix](/ar/power-local-llm/photonix-review) — مكتبة صور مستضافة ذاتيًا بنماذج تعمل على الخادم.",
          "[مراجعة StratoSort](/ar/power-local-llm/stratosort-review) — منظّم ملفات لسطح المكتب بنماذج محلية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/docspell-review-hero-ko.webp",
    "title": "Docspell 리뷰: OCR과 로컬 자동 태그를 갖춘 셀프 호스팅 문서 관리",
    "seoTitle": "Docspell 리뷰: OCR을 갖춘 셀프 호스팅 문서 관리 도구",
    "intro": "Docspell은 내 서버에서 직접 운영하는 오픈소스 문서 관리 시스템입니다. 스캔 문서에 OCR을 적용해 검색할 수 있게 만들고, 내 문서로 학습한 모델로 태그·거래처·날짜를 제안합니다. 이 리뷰는 설치 방법, \"AI\"의 실체, 서버에 남는 데이터, 비교할 도구를 다룹니다.",
    "metaDescription": "Docspell은 AGPL 라이선스의 셀프 호스팅 문서 관리 도구로 OCR, 전문 검색, 내 문서로 학습한 모델의 태그 제안을 제공합니다. 설치와 제약을 정리했습니다.",
    "twitterDescription": "Docspell 리뷰: OCR, 검색, 내 문서로 학습한 태그 제안을 갖춘 셀프 호스팅 문서 관리.",
    "audience": "자기 서버에 검색 가능한 종이 문서 보관함을 만들고 싶고 Docker를 다룰 수 있는 가정과 소규모 팀을 위한 도구입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "docspell review",
    "targetKeywords": [
      "docspell 리뷰",
      "docspell ocr",
      "docspell 셀프 호스팅",
      "문서 관리 셀프 호스팅",
      "오픈소스 dms"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Docspell은 스캔 문서에 OCR을 적용하고 내 문서로 학습한 모델로 태그·거래처·날짜를 제안하는 셀프 호스팅 문서 관리 도구입니다.** 채팅이나 LLM 앱이 아니며, 문서에 따르면 AI 기능은 Stanford NLP 라이브러리에 기반하고 클라우드 모델은 언급되지 않습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Docspell은 내 문서를 클라우드 AI로 보내나요?",
        "answer": "문서에는 클라우드 AI도 LLM도 나오지 않습니다. OCR은 Tesseract를 쓰고, 태그와 거래처 제안은 내 문서로 학습한 분류기와 Stanford NLP 라이브러리의 개체명 인식에서 나오며, 모두 내가 호스팅하는 Docspell 안에서 처리됩니다.",
        "bullets": [
          "AGPL-3.0 라이선스이며 셀프 호스팅은 무료입니다.",
          "Docker Compose, .deb 또는 zip 패키지, Nix, Helm을 지원하며, Docker 없이 쓰려면 Java 17과 OCR 도구를 직접 설치해야 합니다.",
          "Raspberry Pi 페이지는 처리·데이터베이스·검색을 한 보드에서 돌릴 때 RAM 4 GB를 권장합니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Docspell 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-docspell"
      },
      {
        "label": "동작 방식",
        "anchor": "how-it-runs"
      },
      {
        "label": "Docspell 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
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
        "label": "개인정보와 제약",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Docspell은 스캔 문서에 OCR을 적용하고 태그와 거래처를 제안하는 오픈소스 셀프 호스팅 문서 관리 시스템입니다."
          },
          {
            "type": "plain-terms",
            "text": "문서를 스캔하거나 업로드하면 Docspell이 텍스트를 읽어 정리하고, 내가 붙인 태그 방식을 학습합니다."
          }
        ],
        "items": [
          "PDF, Office·OpenDocument 파일, RTF, 이미지, HTML, 텍스트, zip, eml 메일을 읽어 PDF로 변환합니다.",
          "Apache Solr 또는 PostgreSQL로 전문 검색을 하며 쿼리 언어, 북마크, 대시보드를 제공합니다.",
          "REST API, 명령줄 도구 dsc, 업로드 전용 Android 앱, OpenID Connect 로그인을 갖췄습니다.",
          "버전 0.44.0은 2026년 12월 12일에 공개되었습니다.",
          "문서에 따르면 원본 파일은 절대 수정되지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Docspell를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트가 공개한 자료를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Docspell 받기",
        "content": [
          "**`docspell/docker` 저장소를 복제하고 compose 파일의 시크릿을 바꾼 뒤 `docker-compose up -d`를 실행하면 웹 인터페이스가 `http://localhost:7880`에서 열립니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[docspell.org](https://docspell.org)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Docspell](https://github.com/eikek/docspell)"
          },
          {
            "항목": "문서",
            "링크": "[Docspell 문서](https://docspell.org/docs/)"
          },
          {
            "항목": "빠른 시작",
            "링크": "[설치 빠른 시작](https://docspell.org/docs/install/quickstart/)"
          },
          {
            "항목": "Docker 구성",
            "링크": "[GitHub의 docspell/docker](https://github.com/docspell/docker)"
          },
          {
            "항목": "Android 클라이언트",
            "링크": "[업로드 전용 Android 앱](https://docspell.org/docs/tools/android/)"
          }
        ],
        "note": "빠른 시작에는 Docker를 쓸 수 있는 터미널이 필요합니다. Docker 없이 쓰려면 Releases 페이지의 .zip, .deb 패키지와 함께 Java 17, Tesseract, Ghostscript 등이 필요합니다. 기본 설정에서는 서버에 접속할 수 있는 누구나 계정을 만들 수 있으므로 외부에 공개하기 전에 가입을 제한하세요. docspell.org에서는 개인정보 처리방침이나 운영자 정보 페이지를 찾지 못했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Docspell"
        ],
        "rows": [
          {
            "항목": "버전",
            "Docspell": "0.44.0"
          },
          {
            "항목": "마지막 업데이트",
            "Docspell": "2026년 12월 30일"
          },
          {
            "항목": "라이선스",
            "Docspell": "AGPL-3.0 이상"
          },
          {
            "항목": "플랫폼",
            "Docspell": "셀프 호스팅: Docker, .deb, zip, Nix, Helm"
          },
          {
            "항목": "OCR",
            "Docspell": "Tesseract, OCRmyPDF 선택"
          },
          {
            "항목": "텍스트 분석",
            "Docspell": "Stanford NLP 분류기, LLM 없음"
          },
          {
            "항목": "가격",
            "Docspell": "셀프 호스팅 무료"
          },
          {
            "항목": "개발 주체",
            "Docspell": "오픈소스 프로젝트 (eikek 및 기여자)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-docspell",
        "title": "Docspell이 하는 일",
        "content": [
          "**Docspell은 쌓여 있는 스캔 문서, 메일, 파일을 태그·거래처 등 메타데이터가 달린 검색 가능한 보관함으로 바꿉니다.** 업로드한 파일은 PDF로 변환되고, 이미지로만 된 PDF는 검색 가능한 PDF/A가 되며, 문서에 따르면 원본 파일은 수정되지 않습니다.",
          "텍스트 분석이 태그, 거래처, 날짜를 제안합니다. 분류기는 컬렉티브(공유 계정)의 문서로 주기적으로 학습하고, Stanford NLP가 조직명과 인명을 찾으며, 주소록에서 규칙도 만들어 냅니다. 문서는 이를 AI 기능이라고 부릅니다.",
          "이름 인식용 언어 모델은 독일어, 영어, 프랑스어, 스페인어에 대해 제공됩니다. 그 밖의 언어에서는 주소록으로 만든 규칙에 의존합니다.",
          "문서는 업로드, 업로드 URL, IMAP 메일함, SMTP 게이트웨이, 감시 폴더로 들어오며 전문 검색, 쿼리 언어, 북마크로 다시 찾을 수 있습니다.",
          "여러 사용자가 컬렉티브라는 하나의 계정을 공유할 수 있고, 문서는 비밀번호 보호가 가능한 공개 링크로 공유하거나 메일로 보낼 수 있습니다."
        ]
      },
      "details": {
        "id": "how-it-runs",
        "title": "Docspell의 동작 방식과 AI에 필요한 것",
        "content": [
          "**Docspell은 REST 서버와 문서를 처리하는 joex, 두 부분으로 이루어집니다.** 서로 다른 머신에서 실행하고 독립적으로 확장할 수 있습니다."
        ],
        "columns": [
          "설정",
          "용도"
        ],
        "rows": [
          {
            "설정": "REST 서버",
            "용도": "웹 인터페이스와 API. 필요한 것은 Java뿐"
          },
          {
            "설정": "Joex",
            "용도": "변환, OCR, 텍스트 분석 실행"
          },
          {
            "설정": "Tesseract, OCRmyPDF",
            "용도": "OCR. OCRmyPDF는 스캔 PDF에 텍스트 층 추가"
          },
          {
            "설정": "분류",
            "용도": "내 문서로 주기적으로 학습하는 선택 모델"
          },
          {
            "설정": "`nlp.mode`",
            "용도": "`full`은 메모리 최다, `basic`은 소형 보드용"
          },
          {
            "설정": "데이터베이스",
            "용도": "PostgreSQL, MariaDB 또는 내장 H2"
          },
          {
            "설정": "전문 검색",
            "용도": "선택: Apache Solr 또는 PostgreSQL"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Docspell 설정 방법",
        "numberedItems": [
          "`https://github.com/docspell/docker`를 클론하고 `docker-compose` 폴더로 이동합니다.",
          "compose 파일의 비밀 값을 변경합니다.",
          "`docker-compose up -d`로 전체를 실행합니다.",
          "`http://localhost:7880`을 열어 가입하고 로그인합니다. 처음에는 컬렉티브와 사용자 이름을 같게 씁니다.",
          "서버를 외부에 공개하기 전에 계정 생성을 제한합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "문서는 Raspberry Pi급 보드에서 데이터베이스와 Solr를 함께 돌릴 때 RAM 4GB와 `nlp.mode=basic`, 풀 크기 1을 권합니다.",
          "문서의 예: 4GB Intel Atom x5 보드에서 독일어 6쪽 스캔 처리에 3분 20초가 걸렸습니다.",
          "Docker 없이 쓰려면 Java 17이 필요하고 처리 구성 요소에는 Tesseract, Ghostscript 등도 필요합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "휴대폰으로 스캔해 업로드 전용 Android 앱으로 파일을 보냅니다.",
          "IMAP으로 메일함을 읽게 해 메일로 온 청구서를 가져옵니다.",
          "전문 검색으로 문서를 찾고 검색 조건을 북마크로 저장합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "인터넷에서 접속 가능한 서버의 가입을 열어 두기: 기본값에서는 누구나 계정을 만들 수 있습니다.",
          "별도의 `unoserver` 데몬이 실행되지 않아 Office 파일이 변환되지 않음.",
          "기울어진 스캔의 OCR 품질 저하: `unpaper`는 선택 사항이지만 문서가 권장합니다.",
          "사양이 낮은 기기에 작업을 너무 많이 돌리기: joex 풀 크기를 1로 설정하세요."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 제약",
        "content": [
          "**Docspell은 내 서버에서 동작하며, 문서에는 OCR이나 텍스트 분석을 위한 클라우드 서비스가 언급되어 있지 않습니다.**"
        ],
        "items": [
          "선택 연동은 설정한 대상에 접속합니다. IMAP 메일함, 메일 발송, Matrix나 Gotify를 통한 알림 등입니다.",
          "가입은 기본적으로 열려 있습니다. 문서는 서버를 외부에 공개하기 전에 가입을 닫거나 초대 모드를 쓰라고 권합니다.",
          "OpenID Connect 로그인과 TOTP 기반 2단계 인증이 내장되어 있습니다.",
          "분류기 학습은 자원을 많이 쓰며, 문서에 따르면 크고 많은 문서가 있을 때 기본값으로 1.4 GB 힙이 필요할 수 있습니다.",
          "문서는 수정하거나 버전 관리를 할 수 없고, 세분화된 권한 관리도 없습니다.",
          "docspell.org에서는 개인정보 처리방침이나 운영자 정보 페이지를 찾지 못했습니다.",
          "다른 사람의 개인 정보를 보관함에 저장하기 전에 본인의 의무를 확인하세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Docspell과 대안 비교",
        "content": [
          "아래 도구들도 로컬 도구로 파일을 정리하거나 읽어 줍니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Docspell",
            "이럴 때 선택": "OCR·태그·메일 가져오기가 있는 서버형 보관함이 필요할 때",
            "가격": "무료, 셀프 호스팅"
          },
          {
            "도구": "[StratoSort](/ko/power-local-llm/stratosort-review)",
            "이럴 때 선택": "로컬 모델로 파일을 정리하는 데스크톱 앱이 필요할 때",
            "가격": "비상업용 무료"
          },
          {
            "도구": "[AI File Sorter](/ko/power-local-llm/ai-file-sorter-review)",
            "이럴 때 선택": "데스크톱에서 폴더와 파일명 제안이 필요할 때",
            "가격": "기본 앱 무료"
          },
          {
            "도구": "[Stirling PDF](/ko/power-local-llm/stirling-pdf-review)",
            "이럴 때 선택": "PDF를 보관이 아니라 편집·OCR·변환하려 할 때",
            "가격": "무료 플랜, 유료 플랜"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OCR과 텍스트 분석은 어떤 언어에서 동작하나요?",
            "a": "OCR은 Tesseract로 동작하며 언어별로 설정합니다. 문서는 중국어·일본어·한국어를 이런 별도 설정이 필요한 언어로 꼽으며, 기본 설정에 들어 있는 것은 일본어와 세로쓰기 일본어용 OCR 설정입니다. 이름 인식 모델은 독일어, 영어, 프랑스어, 스페인어용이며 웹 인터페이스에는 0.44.0에서 일본어와 브라질 포르투갈어가 추가되었습니다."
          },
          {
            "q": "Docker 없이 실행할 수 있나요?",
            "a": "예. Releases 페이지에 REST 서버와 joex용 .zip, .deb 패키지가 있습니다. Java 17과 Tesseract, Ghostscript, Office 파일용 unoserver 같은 외부 도구가 필요합니다. Nix와 Helm도 문서화되어 있습니다."
          },
          {
            "q": "모바일 앱이 있나요?",
            "a": "서버로 파일을 업로드하기만 하는 Android 앱이 있으며, 예를 들어 스캐너 앱에서 공유 메뉴로 보낼 수 있습니다. 웹 인터페이스 자체는 모바일 친화적이라고 설명됩니다."
          },
          {
            "q": "여러 사람이 사용할 수 있나요?",
            "a": "여러 사용자가 하나의 계정을 공유할 수 있습니다. 2단계 인증과 OpenID Connect는 내장되어 있지만, 문서에는 세분화된 권한 관리가 나오지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Docspell은 OCR, 태그 지정 지원, 메일 가져오기를 갖춘 검색 가능한 셀프 호스팅 종이 문서 보관함을 원하고 Docker를 다룰 수 있는 가정과 소규모 팀에 어울립니다.",
          "유의할 점은 LLM 앱이 아니고 문서에 채팅이나 질의응답 기능이 나오지 않는다는 것, 처리가 여러 외부 도구에 의존한다는 것, 문서를 편집할 수 없다는 것, 세분화된 권한 관리가 없다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Docspell](https://docspell.org) — 프로젝트 웹사이트.",
          "[기능](https://docspell.org/docs/features/) — 기능 목록과 제약.",
          "[설치 빠른 시작](https://docspell.org/docs/install/quickstart/) — Docker, 패키지, Nix.",
          "[사전 요구 사항](https://docspell.org/docs/install/prereq/) — Java와 외부 도구.",
          "[파일 처리](https://docspell.org/docs/joex/file-processing/) — OCR과 텍스트 분석.",
          "[Raspberry Pi](https://docspell.org/docs/install/rpi/) — 메모리 안내와 arm 이미지.",
          "[Releases](https://github.com/eikek/docspell/releases) — 버전 0.44.0.",
          "[docspell/docker](https://github.com/docspell/docker)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Photonix 리뷰](/ko/power-local-llm/photonix-review) — 서버에서 모델이 동작하는 셀프 호스팅 사진 라이브러리.",
          "[StratoSort 리뷰](/ko/power-local-llm/stratosort-review) — 로컬 모델을 쓰는 데스크톱 파일 정리 도구.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
