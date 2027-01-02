// eScriptorium Review (scripta/escriptorium on GitLab)
// Slug: escriptorium-review.
// Sources (read 2027-01-02, no hands-on testing): README, releases, LICENSE and Docker install wiki on GitLab, and escriptorium.eu including the about page. See docs/name-search-facts/escriptorium.md.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://escriptorium.eu",
    "nugget": {
      "angle": "trains its own Kraken recognition models on your transcriptions of historical manuscripts",
      "fact": "eScriptorium is a web platform built on Kraken where users segment, transcribe, correct and train models for historical documents.",
      "sourceUrl": "https://escriptorium.eu/about/",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/escriptorium-review-hero-en.webp",
    "title": "eScriptorium Review: Train Models on Historical Manuscripts",
    "seoTitle": "eScriptorium Review: Transcribe Historical Manuscripts",
    "intro": "eScriptorium is an MIT-licensed web platform for handwritten and printed text recognition, started in 2018 at Université PSL. The latest release is [26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10) from 12 November 2026, and commits continued through 28 December 2026. This review rests on the [repository](https://gitlab.com/scripta/escriptorium) and the project website, read on 2 January 2027; PromptQuorum has not installed or tested it.",
    "metaDescription": "eScriptorium is an open-source web platform built on Kraken for segmenting, transcribing and training your own models on historical manuscripts.",
    "twitterDescription": "eScriptorium: open-source manuscript transcription and model training on your own server.",
    "audience": "Historians, archivists and libraries.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "eScriptorium Review",
    "targetKeywords": [
      "eScriptorium Review",
      "escriptorium",
      "escriptorium install",
      "handwritten text recognition open source",
      "escriptorium kraken",
      "transcribe manuscripts locally",
      "escriptorium docker",
      "htr historical documents"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**eScriptorium turns page images of old documents into editable, exportable text.** **You correct the output and train models on your own corrections.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does eScriptorium run on my own machine?",
        "answer": "Yes, it is installed with Docker on Linux, macOS or Windows with WSL and used in the browser.",
        "bullets": [
          "Recognition and training are handled by the Kraken engine.",
          "Imports images, documents and IIIF manifests.",
          "The maker lists Latin, Hebrew, Arabic, Syriac, Greek and Coptic among supported scripts."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install eScriptorium",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is eScriptorium?",
        "anchor": "what-is-escriptorium"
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
            "text": "eScriptorium is a transcription platform for historical documents."
          },
          {
            "type": "plain-terms",
            "text": "Upload scans of old pages, let it read them, fix the mistakes and teach it the handwriting."
          }
        ],
        "items": [
          "Workflow: find lines, transcribe, correct, train, export.",
          "Output: ALTO XML or PAGE XML for other scholarly tools.",
          "Setup: a server stack, suited to projects more than one-off scans."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on official sources read on 2 January 2027. Nothing was installed or measured."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install eScriptorium",
        "content": "**Change the example secret key and admin password before anyone else can reach it.**",
        "items": [
          "Defaults: the [Docker guide](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install) starts from a variables file with a placeholder secret and an admin/admin account.",
          "Footprint: web server, application, workers, database and cache run as separate containers; full-text search is off by default. The guide also warns that the monitoring UI on port 5555 has no login, so do not expose it.",
          "Quality: results depend on the model that matches your script and hand; expect correction work.",
          "Interface languages: English, German and French."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-escriptorium",
        "title": "What Is eScriptorium?",
        "content": [
          "**eScriptorium is the graphical front end for a recognition workflow that Kraken performs underneath.** It adds projects, users, sharing and a transcription editor.",
          "Development is led primarily by EPHE and Inria (ALMAnaCH), according to the [about page](https://escriptorium.eu/about/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Clone the repository and start it with Docker Compose.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Docker",
            "Details": "[Install guide](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
          },
          {
            "Item": "Address",
            "Details": "http://localhost:8080 after start"
          },
          {
            "Item": "Releases",
            "Details": "[GitLab releases](https://gitlab.com/scripta/escriptorium/-/releases)"
          },
          {
            "Item": "Website",
            "Details": "[escriptorium.eu](https://escriptorium.eu)"
          },
          {
            "Item": "Source code",
            "Details": "[scripta/escriptorium](https://gitlab.com/scripta/escriptorium), MIT"
          }
        ],
        "note": "Docker Compose v2 and git are required."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**From the project’s own descriptions; not tested here.**",
        "items": [
          "**Segmentation:** automatic line and region detection, editable by hand.",
          "**Training:** train or fine-tune segmentation and recognition models.",
          "**Release 26.10:** adds D-FINE segmentation training and copying of a transcription layer.",
          "**Exchange:** IIIF import, ALTO and PAGE export."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**A self-installed instance keeps scans and transcriptions on your server.** Who can see them depends on the accounts and sharing you set up.",
          "Importing IIIF manifests fetches images from the host named in the manifest."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are statements by the maker. PromptQuorum has not inspected network traffic or audited the code."
          }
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
            "App": "[Kraken](/power-local-llm/kraken-review)",
            "Platforms": "macOS, Linux",
            "Price / license": "Free, Apache-2.0",
            "Key difference": "The underlying engine, run from the command line"
          },
          {
            "App": "[PaddleOCR](/power-local-llm/paddleocr-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free, Apache-2.0",
            "Key difference": "OCR toolkit aimed at modern documents and layouts"
          },
          {
            "App": "[OCRmyPDF](/power-local-llm/ocrmypdf-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free, MPL-2.0",
            "Key difference": "Adds a searchable text layer to scanned PDFs"
          }
        ],
        "note": "Pick by the job you need done. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is eScriptorium free?",
            "a": "Yes, the code is published under the MIT licence."
          },
          {
            "q": "Can it read handwriting?",
            "a": "It is built for handwritten and printed historical text, given a suitable model."
          },
          {
            "q": "Do I need a GPU?",
            "a": "A GPU is optional: the install guide shows how to add an NVIDIA card for training."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "eScriptorium is a strong choice for projects transcribing many pages of one hand or script. For a few modern scans, a simpler OCR tool is less work."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Project site](https://escriptorium.eu)",
          "[About](https://escriptorium.eu/about/)",
          "[Repository](https://gitlab.com/scripta/escriptorium)",
          "[Release 26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10)",
          "[Docker install](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Kraken](/power-local-llm/kraken-review): The underlying engine, run from the command line",
          "[PaddleOCR](/power-local-llm/paddleocr-review): OCR toolkit aimed at modern documents and layouts",
          "[OCRmyPDF](/power-local-llm/ocrmypdf-review): Adds a searchable text layer to scanned PDFs",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "eScriptorium Review: Train Models on Historical Manuscripts",
      "description": "eScriptorium is an open-source web platform built on Kraken for segmenting, transcribing and training your own models on historical manuscripts.",
      "url": "https://www.promptquorum.com/power-local-llm/escriptorium-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Historians, archivists and libraries."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "eScriptorium"
        },
        {
          "@type": "Thing",
          "name": "Handwritten text recognition"
        },
        {
          "@type": "Thing",
          "name": "OCR"
        },
        {
          "@type": "Thing",
          "name": "Digital humanities"
        },
        {
          "@type": "Thing",
          "name": "Manuscripts"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/escriptorium-review"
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
          "name": "eScriptorium Review",
          "item": "https://www.promptquorum.com/power-local-llm/escriptorium-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://escriptorium.eu",
    "nugget": {
      "angle": "trains its own Kraken recognition models on your transcriptions of historical manuscripts",
      "fact": "eScriptorium is a web platform built on Kraken where users segment, transcribe, correct and train models for historical documents.",
      "sourceUrl": "https://escriptorium.eu/about/",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/escriptorium-review-hero-de.webp",
    "title": "eScriptorium im Überblick: Modelle für alte Handschriften",
    "seoTitle": "eScriptorium: Alte Handschriften selbst transkribieren",
    "intro": "eScriptorium ist eine Webplattform unter MIT-Lizenz zur Erkennung handschriftlicher und gedruckter Texte, 2018 an der Université PSL begonnen. Die neueste Version ist [26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10) vom 12. November 2026, Commits gab es bis 28. Dezember 2026. Grundlage: das [Repository](https://gitlab.com/scripta/escriptorium) und die Projektwebsite, gelesen am 2. Januar 2027; PromptQuorum hat nichts installiert oder getestet.",
    "metaDescription": "eScriptorium ist eine Open-Source-Webplattform auf Kraken-Basis zum Segmentieren, Transkribieren und Trainieren von Modellen für alte Handschriften.",
    "twitterDescription": "eScriptorium: Handschriften transkribieren und Modelle auf eigenem Server trainieren.",
    "audience": "Für Geschichtsforschung, Archive und Bibliotheken.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "eScriptorium im Überblick",
    "targetKeywords": [
      "eScriptorium im Überblick",
      "escriptorium deutsch",
      "escriptorium installieren",
      "handschriftenerkennung open source",
      "escriptorium kraken",
      "handschriften lokal transkribieren",
      "escriptorium docker",
      "htr historische dokumente"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**eScriptorium macht aus Seitenbildern alter Dokumente bearbeitbaren, exportierbaren Text.** **Sie korrigieren die Ausgabe und trainieren Modelle mit Ihren Korrekturen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft eScriptorium auf eigener Hardware?",
        "answer": "Ja, die Installation erfolgt mit Docker unter Linux, macOS oder Windows mit WSL; bedient wird es im Browser.",
        "bullets": [
          "Erkennung und Training übernimmt die Engine Kraken.",
          "Importiert Bilder, Dokumente und IIIF-Manifeste.",
          "Als Schriften nennt das Projekt unter anderem Latein, Hebräisch, Arabisch, Syrisch, Griechisch und Koptisch."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von eScriptorium",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist eScriptorium?",
        "anchor": "what-is-escriptorium"
      },
      {
        "label": "Download und Installation",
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
            "text": "eScriptorium ist eine Transkriptionsplattform für historische Dokumente."
          },
          {
            "type": "plain-terms",
            "text": "Scans alter Seiten hochladen, lesen lassen, Fehler korrigieren und die Handschrift antrainieren."
          }
        ],
        "items": [
          "Ablauf: Zeilen finden, transkribieren, korrigieren, trainieren, exportieren.",
          "Ausgabe: ALTO XML oder PAGE XML für andere Fachwerkzeuge.",
          "Einrichtung: ein Serververbund, eher für Projekte als für Einzelscans."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Beruht auf offiziellen Quellen, gelesen am 2. Januar 2027. Nichts wurde installiert oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von eScriptorium",
        "content": "**Ändern Sie den Beispiel-Schlüssel und das Admin-Passwort, bevor andere darauf zugreifen können.**",
        "items": [
          "Voreinstellungen: Die [Docker-Anleitung](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install) startet mit einer Variablendatei mit Platzhalter-Schlüssel und Konto admin/admin.",
          "Umfang: Webserver, Anwendung, Worker, Datenbank und Cache laufen als eigene Container; die Volltextsuche ist standardmäßig aus. Laut Anleitung hat die Überwachungsoberfläche auf Port 5555 keine Anmeldung, geben Sie sie also nicht frei.",
          "Qualität: Ergebnisse hängen vom passenden Modell für Schrift und Hand ab; rechnen Sie mit Korrekturarbeit.",
          "Oberflächensprachen: Englisch, Deutsch und Französisch."
        ],
        "note": "Stand: 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-escriptorium",
        "title": "Was ist eScriptorium?",
        "content": [
          "**eScriptorium ist die grafische Oberfläche für einen Erkennungsablauf, den Kraken im Hintergrund ausführt.** Es ergänzt Projekte, Benutzer, Freigaben und einen Transkriptionseditor.",
          "Die Entwicklung leiten laut [Über-uns-Seite](https://escriptorium.eu/about/) vor allem EPHE und Inria (ALMAnaCH)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": "**Repository klonen und mit Docker Compose starten.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Docker",
            "Details": "[Installationsanleitung](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
          },
          {
            "Punkt": "Adresse",
            "Details": "http://localhost:8080 nach dem Start"
          },
          {
            "Punkt": "Versionen",
            "Details": "[GitLab-Releases](https://gitlab.com/scripta/escriptorium/-/releases)"
          },
          {
            "Punkt": "Website",
            "Details": "[escriptorium.eu](https://escriptorium.eu)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[scripta/escriptorium](https://gitlab.com/scripta/escriptorium), MIT"
          }
        ],
        "note": "Docker Compose v2 und git werden benötigt."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Angaben des Projekts; hier nicht getestet.**",
        "items": [
          "**Segmentierung:** automatische Zeilen- und Bereichserkennung, von Hand korrigierbar.",
          "**Training:** Segmentierungs- und Erkennungsmodelle trainieren oder nachtrainieren.",
          "**Version 26.10:** neu sind D-FINE-Segmentierungstraining und das Kopieren einer Transkriptionsebene.",
          "**Austausch:** IIIF-Import, ALTO- und PAGE-Export."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Eine selbst installierte Instanz hält Scans und Transkriptionen auf Ihrem Server.** Wer sie sieht, hängt von Ihren Konten und Freigaben ab.",
          "Beim Import von IIIF-Manifesten werden Bilder vom dort genannten Server geladen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Anbieters. PromptQuorum hat weder Netzwerkverkehr geprüft noch den Code auditiert."
          }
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
          "Unterschied"
        ],
        "rows": [
          {
            "App": "[Kraken](/de/power-local-llm/kraken-review)",
            "Plattformen": "macOS, Linux",
            "Preis / Lizenz": "Kostenlos, Apache-2.0",
            "Unterschied": "Die zugrunde liegende Engine auf der Kommandozeile"
          },
          {
            "App": "[PaddleOCR](/de/power-local-llm/paddleocr-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos, Apache-2.0",
            "Unterschied": "OCR-Toolkit für moderne Dokumente und Layouts"
          },
          {
            "App": "[OCRmyPDF](/de/power-local-llm/ocrmypdf-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos, MPL-2.0",
            "Unterschied": "Fügt gescannten PDFs eine durchsuchbare Textebene hinzu"
          }
        ],
        "note": "Wählen Sie nach Ihrer Aufgabe. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist eScriptorium kostenlos?",
            "a": "Ja, der Code steht unter der MIT-Lizenz."
          },
          {
            "q": "Liest es Handschrift?",
            "a": "Es ist für handschriftliche und gedruckte historische Texte gebaut, sofern ein passendes Modell vorliegt."
          },
          {
            "q": "Brauche ich eine GPU?",
            "a": "Sie ist optional: Die Anleitung zeigt, wie man eine NVIDIA-Karte für das Training einbindet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "eScriptorium lohnt sich für Projekte mit vielen Seiten einer Hand oder Schrift. Für ein paar moderne Scans ist ein einfacheres OCR-Werkzeug weniger Aufwand."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Project site](https://escriptorium.eu)",
          "[About](https://escriptorium.eu/about/)",
          "[Repository](https://gitlab.com/scripta/escriptorium)",
          "[Release 26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10)",
          "[Docker install](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Kraken](/de/power-local-llm/kraken-review): Die zugrunde liegende Engine auf der Kommandozeile",
          "[PaddleOCR](/de/power-local-llm/paddleocr-review): OCR-Toolkit für moderne Dokumente und Layouts",
          "[OCRmyPDF](/de/power-local-llm/ocrmypdf-review): Fügt gescannten PDFs eine durchsuchbare Textebene hinzu",
          "[Verzeichnis lokaler KI-Software](/de/directory): der vollständige Katalog."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://escriptorium.eu",
    "nugget": {
      "angle": "trains its own Kraken recognition models on your transcriptions of historical manuscripts",
      "fact": "eScriptorium is a web platform built on Kraken where users segment, transcribe, correct and train models for historical documents.",
      "sourceUrl": "https://escriptorium.eu/about/",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/escriptorium-review-hero-fr.webp",
    "title": "Avis eScriptorium : entraîner des modèles sur manuscrits",
    "seoTitle": "Avis eScriptorium : transcrire des manuscrits anciens",
    "intro": "eScriptorium est une plateforme web sous licence MIT pour la reconnaissance de textes manuscrits et imprimés, lancée en 2018 à l’Université PSL. La dernière version est la [26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10) du 12 novembre 2026, avec des commits jusqu’au 28 décembre 2026. Cet avis repose sur le [dépôt](https://gitlab.com/scripta/escriptorium) et le site du projet, lus le 2 janvier 2027 ; PromptQuorum n’a rien installé ni testé.",
    "metaDescription": "eScriptorium est une plateforme web open source fondée sur Kraken pour segmenter, transcrire et entraîner des modèles sur des manuscrits anciens.",
    "twitterDescription": "eScriptorium : transcription de manuscrits et entraînement de modèles sur votre serveur.",
    "audience": "Historiens, archivistes et bibliothèques.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Avis eScriptorium",
    "targetKeywords": [
      "Avis eScriptorium",
      "escriptorium français",
      "installer escriptorium",
      "reconnaissance écriture manuscrite open source",
      "escriptorium kraken",
      "transcrire manuscrits en local",
      "escriptorium docker",
      "htr documents anciens"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**eScriptorium transforme des images de documents anciens en texte modifiable et exportable.** **Vous corrigez le résultat et entraînez des modèles sur vos corrections.**",
    "quickAnswerTop": {
      "fr": {
        "question": "eScriptorium tourne-t-il sur ma machine ?",
        "answer": "Oui, il s’installe avec Docker sous Linux, macOS ou Windows avec WSL et s’utilise dans le navigateur.",
        "bullets": [
          "La reconnaissance et l’entraînement reposent sur le moteur Kraken.",
          "Importe images, documents et manifestes IIIF.",
          "Le projet cite entre autres les écritures latine, hébraïque, arabe, syriaque, grecque et copte."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer eScriptorium",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que eScriptorium ?",
        "anchor": "what-is-escriptorium"
      },
      {
        "label": "Obtenir l’application",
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
            "text": "eScriptorium est une plateforme de transcription de documents historiques."
          },
          {
            "type": "plain-terms",
            "text": "Envoyez des scans de pages anciennes, laissez-le lire, corrigez et apprenez-lui cette écriture."
          }
        ],
        "items": [
          "Déroulement : repérer les lignes, transcrire, corriger, entraîner, exporter.",
          "Sortie : ALTO XML ou PAGE XML pour d’autres outils savants.",
          "Mise en place : plusieurs services, plutôt pour des projets que pour un scan isolé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après des sources officielles lues le 2 janvier 2027. Rien n’a été installé ni mesuré."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer eScriptorium",
        "content": "**Changez la clé secrète et le mot de passe administrateur d’exemple avant d’ouvrir l’accès.**",
        "items": [
          "Valeurs par défaut : le [guide Docker](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install) part d’un fichier de variables avec une clé fictive et un compte admin/admin.",
          "Empreinte : serveur web, application, tâches, base de données et cache sont des conteneurs séparés ; la recherche plein texte est désactivée par défaut. Le guide signale que l’interface de supervision sur le port 5555 n’a pas d’authentification : ne l’exposez pas.",
          "Qualité : tout dépend d’un modèle adapté à l’écriture et à la main ; prévoyez des corrections.",
          "Langues de l’interface : anglais, allemand et français."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-escriptorium",
        "title": "Qu’est-ce que eScriptorium ?",
        "content": [
          "**eScriptorium est l’interface graphique d’une chaîne de reconnaissance exécutée par Kraken.** Il ajoute projets, utilisateurs, partage et éditeur de transcription.",
          "Le développement est mené principalement par l’EPHE et Inria (ALMAnaCH), selon la [page de présentation](https://escriptorium.eu/about/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l’application",
        "content": "**Clonez le dépôt et lancez-le avec Docker Compose.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Docker",
            "Détails": "[Guide d’installation](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
          },
          {
            "Élément": "Adresse",
            "Détails": "http://localhost:8080 après démarrage"
          },
          {
            "Élément": "Versions",
            "Détails": "[Publications GitLab](https://gitlab.com/scripta/escriptorium/-/releases)"
          },
          {
            "Élément": "Site web",
            "Détails": "[escriptorium.eu](https://escriptorium.eu)"
          },
          {
            "Élément": "Code source",
            "Détails": "[scripta/escriptorium](https://gitlab.com/scripta/escriptorium), MIT"
          }
        ],
        "note": "Docker Compose v2 et git sont nécessaires."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**D’après les descriptions du projet ; non testé ici.**",
        "items": [
          "**Segmentation :** détection automatique des lignes et zones, modifiable à la main.",
          "**Entraînement :** modèles de segmentation et de reconnaissance, y compris par affinage.",
          "**Version 26.10 :** ajoute l’entraînement de segmentation D-FINE et la copie d’une couche de transcription.",
          "**Échanges :** import IIIF, export ALTO et PAGE."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Une instance installée chez vous garde scans et transcriptions sur votre serveur.** Leur visibilité dépend des comptes et partages définis.",
          "L’import d’un manifeste IIIF télécharge les images depuis le serveur qu’il indique."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations de l’éditeur. PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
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
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[Kraken](/fr/power-local-llm/kraken-review)",
            "Plateformes": "macOS, Linux",
            "Prix / licence": "Gratuit, Apache-2.0",
            "Différence clé": "Le moteur sous-jacent, en ligne de commande"
          },
          {
            "Application": "[PaddleOCR](/fr/power-local-llm/paddleocr-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit, Apache-2.0",
            "Différence clé": "Boîte à outils OCR pour documents et mises en page modernes"
          },
          {
            "Application": "[OCRmyPDF](/fr/power-local-llm/ocrmypdf-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit, MPL-2.0",
            "Différence clé": "Ajoute une couche de texte cherchable aux PDF numérisés"
          }
        ],
        "note": "Choisissez selon votre besoin. Ces outils n’ont pas été testés entre eux."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "eScriptorium est-il gratuit ?",
            "a": "Oui, le code est publié sous licence MIT."
          },
          {
            "q": "Lit-il l’écriture manuscrite ?",
            "a": "Il est conçu pour les textes anciens manuscrits et imprimés, avec un modèle adapté."
          },
          {
            "q": "Faut-il un GPU ?",
            "a": "Il est facultatif : le guide explique comment ajouter une carte NVIDIA pour l’entraînement."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "eScriptorium convient aux projets qui transcrivent beaucoup de pages d’une même main ou écriture. Pour quelques scans modernes, un OCR plus simple demande moins de travail."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Project site](https://escriptorium.eu)",
          "[About](https://escriptorium.eu/about/)",
          "[Repository](https://gitlab.com/scripta/escriptorium)",
          "[Release 26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10)",
          "[Docker install](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Kraken](/fr/power-local-llm/kraken-review): Le moteur sous-jacent, en ligne de commande",
          "[PaddleOCR](/fr/power-local-llm/paddleocr-review): Boîte à outils OCR pour documents et mises en page modernes",
          "[OCRmyPDF](/fr/power-local-llm/ocrmypdf-review): Ajoute une couche de texte cherchable aux PDF numérisés",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://escriptorium.eu",
    "nugget": {
      "angle": "trains its own Kraken recognition models on your transcriptions of historical manuscripts",
      "fact": "eScriptorium is a web platform built on Kraken where users segment, transcribe, correct and train models for historical documents.",
      "sourceUrl": "https://escriptorium.eu/about/",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/escriptorium-review-hero-es.webp",
    "title": "Reseña de eScriptorium: entrena modelos con manuscritos",
    "seoTitle": "Reseña de eScriptorium: transcribe manuscritos antiguos",
    "intro": "eScriptorium es una plataforma web con licencia MIT para reconocer texto manuscrito e impreso, iniciada en 2018 en la Université PSL. La última versión es la [26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10), del 12 de noviembre de 2026, con commits hasta el 28 de diciembre de 2026. Esta reseña se basa en el [repositorio](https://gitlab.com/scripta/escriptorium) y la web del proyecto, leídos el 2 de enero de 2027; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "eScriptorium es una plataforma web de código abierto basada en Kraken para segmentar, transcribir y entrenar modelos con manuscritos históricos.",
    "twitterDescription": "eScriptorium: transcripción de manuscritos y entrenamiento de modelos en tu servidor.",
    "audience": "Historiadores, archiveros y bibliotecas.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Reseña de eScriptorium",
    "targetKeywords": [
      "Reseña de eScriptorium",
      "escriptorium español",
      "instalar escriptorium",
      "reconocimiento de escritura manuscrita open source",
      "escriptorium kraken",
      "transcribir manuscritos en local",
      "escriptorium docker",
      "htr documentos históricos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**eScriptorium convierte imágenes de documentos antiguos en texto editable y exportable.** **Corriges el resultado y entrenas modelos con tus correcciones.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿eScriptorium funciona en mi equipo?",
        "answer": "Sí, se instala con Docker en Linux, macOS o Windows con WSL y se usa en el navegador.",
        "bullets": [
          "El reconocimiento y el entrenamiento los realiza el motor Kraken.",
          "Importa imágenes, documentos y manifiestos IIIF.",
          "El proyecto menciona, entre otras, las escrituras latina, hebrea, árabe, siríaca, griega y copta."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar eScriptorium",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es eScriptorium?",
        "anchor": "what-is-escriptorium"
      },
      {
        "label": "Cómo conseguirlo",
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
            "text": "eScriptorium es una plataforma de transcripción de documentos históricos."
          },
          {
            "type": "plain-terms",
            "text": "Subes escaneos de páginas antiguas, las lee, corriges los errores y le enseñas esa letra."
          }
        ],
        "items": [
          "Flujo: detectar líneas, transcribir, corregir, entrenar y exportar.",
          "Salida: ALTO XML o PAGE XML para otras herramientas académicas.",
          "Puesta en marcha: varios servicios, pensado para proyectos más que para un escaneo suelto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en fuentes oficiales leídas el 2 de enero de 2027. No se instaló ni midió nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar eScriptorium",
        "content": "**Cambia la clave secreta y la contraseña de administrador de ejemplo antes de abrir el acceso.**",
        "items": [
          "Valores por defecto: la [guía de Docker](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install) parte de un archivo de variables con una clave de relleno y la cuenta admin/admin.",
          "Tamaño: servidor web, aplicación, procesos, base de datos y caché van en contenedores separados; la búsqueda de texto completo viene desactivada. La guía advierte que la interfaz de supervisión del puerto 5555 no tiene inicio de sesión: no la expongas.",
          "Calidad: depende de un modelo adecuado a la escritura y la mano; cuenta con correcciones.",
          "Idiomas de la interfaz: inglés, alemán y francés."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-escriptorium",
        "title": "¿Qué es eScriptorium?",
        "content": [
          "**eScriptorium es la interfaz gráfica de un proceso de reconocimiento que ejecuta Kraken.** Añade proyectos, usuarios, uso compartido y un editor de transcripción.",
          "El desarrollo lo lideran principalmente EPHE e Inria (ALMAnaCH), según la [página del proyecto](https://escriptorium.eu/about/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**Clona el repositorio y arráncalo con Docker Compose.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Docker",
            "Detalles": "[Guía de instalación](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
          },
          {
            "Elemento": "Dirección",
            "Detalles": "http://localhost:8080 tras arrancar"
          },
          {
            "Elemento": "Versiones",
            "Detalles": "[Publicaciones en GitLab](https://gitlab.com/scripta/escriptorium/-/releases)"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[escriptorium.eu](https://escriptorium.eu)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[scripta/escriptorium](https://gitlab.com/scripta/escriptorium), MIT"
          }
        ],
        "note": "Se necesitan Docker Compose v2 y git."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Según las descripciones del proyecto; no probado aquí.**",
        "items": [
          "**Segmentación:** detección automática de líneas y zonas, editable a mano.",
          "**Entrenamiento:** entrena o ajusta modelos de segmentación y reconocimiento.",
          "**Versión 26.10:** añade entrenamiento de segmentación D-FINE y copia de capas de transcripción.",
          "**Intercambio:** importación IIIF y exportación ALTO y PAGE."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Una instancia propia guarda escaneos y transcripciones en tu servidor.** Quién los ve depende de las cuentas y permisos que configures.",
          "Al importar manifiestos IIIF se descargan imágenes del servidor indicado en ellos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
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
            "App": "[Kraken](/es/power-local-llm/kraken-review)",
            "Plataformas": "macOS, Linux",
            "Precio / licencia": "Gratis, Apache-2.0",
            "Diferencia clave": "El motor subyacente, desde la línea de comandos"
          },
          {
            "App": "[PaddleOCR](/es/power-local-llm/paddleocr-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis, Apache-2.0",
            "Diferencia clave": "Kit de OCR orientado a documentos y diseños modernos"
          },
          {
            "App": "[OCRmyPDF](/es/power-local-llm/ocrmypdf-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis, MPL-2.0",
            "Diferencia clave": "Añade texto buscable a PDF escaneados"
          }
        ],
        "note": "Elige según la tarea. Estas herramientas no se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿eScriptorium es gratis?",
            "a": "Sí, el código se publica con licencia MIT."
          },
          {
            "q": "¿Lee escritura a mano?",
            "a": "Está hecho para textos históricos manuscritos e impresos, con un modelo adecuado."
          },
          {
            "q": "¿Necesito GPU?",
            "a": "Es opcional: la guía explica cómo añadir una tarjeta NVIDIA para el entrenamiento."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "eScriptorium es muy adecuado para proyectos con muchas páginas de una misma mano o escritura. Para unos pocos escaneos modernos, un OCR más simple da menos trabajo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Project site](https://escriptorium.eu)",
          "[About](https://escriptorium.eu/about/)",
          "[Repository](https://gitlab.com/scripta/escriptorium)",
          "[Release 26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10)",
          "[Docker install](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Kraken](/es/power-local-llm/kraken-review): El motor subyacente, desde la línea de comandos",
          "[PaddleOCR](/es/power-local-llm/paddleocr-review): Kit de OCR orientado a documentos y diseños modernos",
          "[OCRmyPDF](/es/power-local-llm/ocrmypdf-review): Añade texto buscable a PDF escaneados",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://escriptorium.eu",
    "nugget": {
      "angle": "trains its own Kraken recognition models on your transcriptions of historical manuscripts",
      "fact": "eScriptorium is a web platform built on Kraken where users segment, transcribe, correct and train models for historical documents.",
      "sourceUrl": "https://escriptorium.eu/about/",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/escriptorium-review-hero-pt.webp",
    "title": "Análise do eScriptorium: treine modelos com manuscritos",
    "seoTitle": "Análise do eScriptorium: transcreva manuscritos antigos",
    "intro": "O eScriptorium é uma plataforma web com licença MIT para reconhecer texto manuscrito e impresso, iniciada em 2018 na Université PSL. A versão mais recente é a [26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10), de 12 de novembro de 2026, com commits até 28 de dezembro de 2026. Esta análise se baseia em o [repositório](https://gitlab.com/scripta/escriptorium) e o site do projeto, lidos em 2 de janeiro de 2027; a PromptQuorum não instalou nem testou.",
    "metaDescription": "O eScriptorium é uma plataforma web de código aberto baseada no Kraken para segmentar, transcrever e treinar modelos com manuscritos históricos.",
    "twitterDescription": "eScriptorium: transcrição de manuscritos e treino de modelos no seu servidor.",
    "audience": "Historiadores, arquivistas e bibliotecas.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do eScriptorium",
    "targetKeywords": [
      "Análise do eScriptorium",
      "escriptorium português",
      "instalar escriptorium",
      "reconhecimento de manuscritos open source",
      "escriptorium kraken",
      "transcrever manuscritos localmente",
      "escriptorium docker",
      "htr documentos históricos"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O eScriptorium transforma imagens de documentos antigos em texto editável e exportável.** **Você corrige o resultado e treina modelos com suas correções.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O eScriptorium roda no meu computador?",
        "answer": "Sim, é instalado com Docker no Linux, macOS ou Windows com WSL e usado no navegador.",
        "bullets": [
          "Reconhecimento e treino ficam por conta do motor Kraken.",
          "Importa imagens, documentos e manifestos IIIF.",
          "O projeto cita, entre outras, as escritas latina, hebraica, árabe, siríaca, grega e copta."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o eScriptorium",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o eScriptorium?",
        "anchor": "what-is-escriptorium"
      },
      {
        "label": "Como obter",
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
            "text": "O eScriptorium é uma plataforma de transcrição de documentos históricos."
          },
          {
            "type": "plain-terms",
            "text": "Envie digitalizações de páginas antigas, deixe-o ler, corrija os erros e ensine a caligrafia."
          }
        ],
        "items": [
          "Fluxo: achar linhas, transcrever, corrigir, treinar e exportar.",
          "Saída: ALTO XML ou PAGE XML para outras ferramentas acadêmicas.",
          "Instalação: vários serviços, mais para projetos do que para um escaneamento avulso."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base em fontes oficiais lidas em 2 de janeiro de 2027. Nada foi instalado nem medido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o eScriptorium",
        "content": "**Troque a chave secreta e a senha de administrador de exemplo antes de liberar o acesso.**",
        "items": [
          "Padrões: o [guia Docker](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install) parte de um arquivo de variáveis com chave provisória e conta admin/admin.",
          "Porte: servidor web, aplicação, processos, banco de dados e cache rodam em contêineres separados; a busca em texto completo vem desativada. O guia avisa que a interface de monitoramento na porta 5555 não tem login: não a exponha.",
          "Qualidade: depende de um modelo adequado à escrita e à mão; conte com correções.",
          "Idiomas da interface: inglês, alemão e francês."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-escriptorium",
        "title": "O que é o eScriptorium?",
        "content": [
          "**O eScriptorium é a interface gráfica de um fluxo de reconhecimento executado pelo Kraken.** Ele acrescenta projetos, usuários, compartilhamento e um editor de transcrição.",
          "O desenvolvimento é liderado principalmente por EPHE e Inria (ALMAnaCH), segundo a [página sobre o projeto](https://escriptorium.eu/about/)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**Clone o repositório e inicie com Docker Compose.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Docker",
            "Detalhes": "[Guia de instalação](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
          },
          {
            "Item": "Endereço",
            "Detalhes": "http://localhost:8080 após iniciar"
          },
          {
            "Item": "Versões",
            "Detalhes": "[Releases no GitLab](https://gitlab.com/scripta/escriptorium/-/releases)"
          },
          {
            "Item": "Site",
            "Detalhes": "[escriptorium.eu](https://escriptorium.eu)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[scripta/escriptorium](https://gitlab.com/scripta/escriptorium), MIT"
          }
        ],
        "note": "São necessários Docker Compose v2 e git."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Segundo as descrições do projeto; não testado aqui.**",
        "items": [
          "**Segmentação:** detecção automática de linhas e regiões, editável à mão.",
          "**Treino:** treine ou ajuste modelos de segmentação e reconhecimento.",
          "**Versão 26.10:** acrescenta treino de segmentação D-FINE e cópia de camada de transcrição.",
          "**Intercâmbio:** importação IIIF e exportação ALTO e PAGE."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Uma instância própria mantém digitalizações e transcrições no seu servidor.** Quem as vê depende das contas e permissões criadas.",
          "Ao importar manifestos IIIF, as imagens são baixadas do servidor indicado neles."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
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
          "Diferença principal"
        ],
        "rows": [
          {
            "App": "[Kraken](/pt/power-local-llm/kraken-review)",
            "Plataformas": "macOS, Linux",
            "Preço / licença": "Grátis, Apache-2.0",
            "Diferença principal": "O motor por trás, pela linha de comando"
          },
          {
            "App": "[PaddleOCR](/pt/power-local-llm/paddleocr-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis, Apache-2.0",
            "Diferença principal": "Kit de OCR voltado a documentos e layouts modernos"
          },
          {
            "App": "[OCRmyPDF](/pt/power-local-llm/ocrmypdf-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis, MPL-2.0",
            "Diferença principal": "Adiciona texto pesquisável a PDFs digitalizados"
          }
        ],
        "note": "Escolha pela tarefa. Essas ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O eScriptorium é grátis?",
            "a": "Sim, o código é publicado sob a licença MIT."
          },
          {
            "q": "Ele lê letra manuscrita?",
            "a": "Foi feito para textos históricos manuscritos e impressos, com um modelo adequado."
          },
          {
            "q": "Preciso de GPU?",
            "a": "Ela é opcional: o guia mostra como adicionar uma placa NVIDIA para o treino."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O eScriptorium é ótimo para projetos com muitas páginas de uma mesma mão ou escrita. Para poucos escaneamentos modernos, um OCR mais simples dá menos trabalho."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Project site](https://escriptorium.eu)",
          "[About](https://escriptorium.eu/about/)",
          "[Repository](https://gitlab.com/scripta/escriptorium)",
          "[Release 26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10)",
          "[Docker install](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Kraken](/pt/power-local-llm/kraken-review): O motor por trás, pela linha de comando",
          "[PaddleOCR](/pt/power-local-llm/paddleocr-review): Kit de OCR voltado a documentos e layouts modernos",
          "[OCRmyPDF](/pt/power-local-llm/ocrmypdf-review): Adiciona texto pesquisável a PDFs digitalizados",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://escriptorium.eu",
    "nugget": {
      "angle": "trains its own Kraken recognition models on your transcriptions of historical manuscripts",
      "fact": "eScriptorium is a web platform built on Kraken where users segment, transcribe, correct and train models for historical documents.",
      "sourceUrl": "https://escriptorium.eu/about/",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/escriptorium-review-hero-ja.webp",
    "title": "eScriptoriumレビュー：古文書の認識モデルを育てる",
    "seoTitle": "eScriptoriumレビュー：古い手稿を翻刻する",
    "intro": "eScriptoriumは、手書きと印刷の文字認識を行うMITライセンスのWebプラットフォームで、2018年にUniversité PSLで始まりました。最新版は2026年11月12日の[26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10)で、コミットは2026年12月28日まで続いています。本記事は[リポジトリ](https://gitlab.com/scripta/escriptorium)と公式サイト（2027年1月2日確認）に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "eScriptoriumはKrakenを基盤とするオープンソースのWebツール。歴史的な手稿の行分割、翻刻、認識モデルの学習までを自分のサーバーで行えます。",
    "twitterDescription": "eScriptorium：手稿の翻刻とモデル学習を自分のサーバーで。",
    "audience": "歴史研究者、アーキビスト、図書館。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "eScriptoriumレビュー",
    "targetKeywords": [
      "eScriptoriumレビュー",
      "eScriptorium",
      "eScriptorium インストール",
      "手書き文字認識 オープンソース",
      "eScriptorium Kraken",
      "古文書 翻刻 ローカル",
      "eScriptorium Docker",
      "HTR 歴史資料"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**eScriptoriumは古い資料の画像を、編集して書き出せるテキストにします。****結果を直し、その修正でモデルを学習させます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "自分のパソコンで動きますか。",
        "answer": "動きます。Linux、macOS、WSLを使うWindowsにDockerで導入し、ブラウザーで操作します。",
        "bullets": [
          "認識と学習はKrakenエンジンが担います。",
          "画像、文書、IIIFマニフェストを取り込めます。",
          "対応文字としてラテン、ヘブライ、アラビア、シリア、ギリシャ、コプトなどを挙げています。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "eScriptoriumを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "eScriptoriumとは",
        "anchor": "what-is-escriptorium"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "主な機能",
        "anchor": "key-features"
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
            "text": "eScriptoriumは歴史資料のための翻刻プラットフォームです。"
          },
          {
            "type": "plain-terms",
            "text": "古いページのスキャンを読み込ませ、誤りを直して、その筆跡を覚えさせます。"
          }
        ],
        "items": [
          "流れ：行の検出、翻刻、修正、学習、書き出し。",
          "出力：研究ツールで使えるALTO XMLまたはPAGE XML。",
          "導入：複数サービス構成で、単発のスキャンより継続的な事業向き。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月2日に読んだ公式情報に基づきます。インストールも計測もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "eScriptoriumを入れる前に",
        "content": "**他の人がアクセスできるようにする前に、例示の秘密鍵と管理者パスワードを変更してください。**",
        "items": [
          "初期値：[Docker手順](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)の設定ファイルには仮の秘密鍵とadmin/adminの管理者が含まれます。",
          "構成：Webサーバー、アプリ、ワーカー、データベース、キャッシュが別々のコンテナで動き、全文検索は標準では無効です。手順書によると、ポート5555の監視画面には認証がないため、外部に公開しないでください。",
          "精度：文字体系と筆跡に合うモデル次第です。修正作業を見込んでください。",
          "画面の言語：英語、ドイツ語、フランス語。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-escriptorium",
        "title": "eScriptoriumとは",
        "content": [
          "**eScriptoriumは、裏側でKrakenが行う認識処理のグラフィカルな操作画面です。**プロジェクト、ユーザー、共有、翻刻エディターを加えています。",
          "[紹介ページ](https://escriptorium.eu/about/)によると、開発は主にEPHEとInria（ALMAnaCH）が主導しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**リポジトリを複製し、Docker Composeで起動します。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Docker",
            "内容": "[導入手順](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
          },
          {
            "項目": "アドレス",
            "内容": "起動後 http://localhost:8080"
          },
          {
            "項目": "リリース",
            "内容": "[GitLabのリリース](https://gitlab.com/scripta/escriptorium/-/releases)"
          },
          {
            "項目": "公式サイト",
            "内容": "[escriptorium.eu](https://escriptorium.eu)"
          },
          {
            "項目": "ソースコード",
            "内容": "[scripta/escriptorium](https://gitlab.com/scripta/escriptorium), MIT"
          }
        ],
        "note": "Docker Compose v2とgitが必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**プロジェクトの説明に基づきます。当サイトでは試していません。**",
        "items": [
          "**領域分割：**行と領域を自動検出し、手で直せます。",
          "**学習：**分割と認識のモデルを学習・追加学習します。",
          "**26.10：**D-FINEによる分割学習と翻刻レイヤーの複製が加わりました。",
          "**データ交換：**IIIFの取り込み、ALTOとPAGEの書き出し。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**自分で導入した環境では、画像と翻刻は自分のサーバーに残ります。**閲覧できる人は、設定したアカウントと共有によります。",
          "IIIFマニフェストを取り込むと、そこに指定されたサーバーから画像を取得します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発元の説明です。PromptQuorumは通信内容の確認もコード監査もしていません。"
          }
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
            "アプリ": "[Kraken](/ja/power-local-llm/kraken-review)",
            "対応環境": "macOS, Linux",
            "価格 / ライセンス": "無料、Apache-2.0",
            "主な違い": "土台のエンジンをコマンドラインで使う"
          },
          {
            "アプリ": "[PaddleOCR](/ja/power-local-llm/paddleocr-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格 / ライセンス": "無料、Apache-2.0",
            "主な違い": "現代の文書やレイアウト向けOCRツールキット"
          },
          {
            "アプリ": "[OCRmyPDF](/ja/power-local-llm/ocrmypdf-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格 / ライセンス": "無料、MPL-2.0",
            "主な違い": "スキャンPDFに検索できる文字層を追加"
          }
        ],
        "note": "用途に合わせて選んでください。これらを比較テストしたわけではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "無料ですか。",
            "a": "コードはMITライセンスで公開されています。"
          },
          {
            "q": "手書きを読めますか。",
            "a": "適切なモデルがあれば、歴史的な手書きと印刷の文字を対象にしています。"
          },
          {
            "q": "GPUは必要ですか。",
            "a": "任意です。手順書には、学習用にNVIDIAのGPUを追加する方法があります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "同じ筆跡や文字体系の大量のページを翻刻する事業に向いています。現代の資料を数枚読むだけなら、簡単なOCRの方が手間が少なくて済みます。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Project site](https://escriptorium.eu)",
          "[About](https://escriptorium.eu/about/)",
          "[Repository](https://gitlab.com/scripta/escriptorium)",
          "[Release 26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10)",
          "[Docker install](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Kraken](/ja/power-local-llm/kraken-review)：土台のエンジンをコマンドラインで使う",
          "[PaddleOCR](/ja/power-local-llm/paddleocr-review)：現代の文書やレイアウト向けOCRツールキット",
          "[OCRmyPDF](/ja/power-local-llm/ocrmypdf-review)：スキャンPDFに検索できる文字層を追加",
          "[ローカルAIソフト一覧](/ja/directory)：全カタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://escriptorium.eu",
    "nugget": {
      "angle": "trains its own Kraken recognition models on your transcriptions of historical manuscripts",
      "fact": "eScriptorium is a web platform built on Kraken where users segment, transcribe, correct and train models for historical documents.",
      "sourceUrl": "https://escriptorium.eu/about/",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/escriptorium-review-hero-zh.webp",
    "title": "eScriptorium 解读：为历史手稿训练识别模型",
    "seoTitle": "eScriptorium 解读：在自己的服务器上转写古代手稿",
    "intro": "eScriptorium 是采用 MIT 许可证的手写与印刷文字识别网页平台，2018年起源于 Université PSL。最新版本是 2026年11月12日的 [26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10)，代码提交持续到 2026年12月28日。本文依据[代码仓库](https://gitlab.com/scripta/escriptorium)与项目官网（2027年1月2日查阅）；PromptQuorum 未安装或测试过。",
    "metaDescription": "eScriptorium 是基于 Kraken 的开源网页平台，可对历史手稿做版面分割、人工转写校对，并用自己的数据训练识别模型，结果可导出 ALTO 与 PAGE。",
    "twitterDescription": "eScriptorium：在自己的服务器上转写手稿并训练模型。",
    "audience": "历史研究者、档案馆和图书馆。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "eScriptorium 评测解读",
    "targetKeywords": [
      "eScriptorium 评测解读",
      "eScriptorium",
      "eScriptorium 安装",
      "手写文字识别 开源",
      "eScriptorium Kraken",
      "手稿本地转写",
      "eScriptorium Docker",
      "历史文献 HTR"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**eScriptorium 把古旧文献的图像变成可编辑、可导出的文本。****校正结果后，可用这些校正来训练模型。**",
    "quickAnswerTop": {
      "zh": {
        "question": "能在自己的电脑上运行吗？",
        "answer": "可以，在 Linux、macOS 或带 WSL 的 Windows 上用 Docker 安装，通过浏览器使用。",
        "bullets": [
          "识别与训练由 Kraken 引擎完成。",
          "可导入图片、文档和 IIIF 清单。",
          "项目列出的文字包括拉丁、希伯来、阿拉伯、叙利亚、希腊和科普特文等。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 eScriptorium 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "eScriptorium 是什么？",
        "anchor": "what-is-escriptorium"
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
        "label": "同类与替代方案",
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
            "text": "eScriptorium 是面向历史文献的转写平台。"
          },
          {
            "type": "plain-terms",
            "text": "上传旧书页扫描件，让它识别，改错后再让它学会这种笔迹。"
          }
        ],
        "items": [
          "流程：找行、转写、校对、训练、导出。",
          "输出：ALTO XML 或 PAGE XML，便于其他学术工具使用。",
          "部署：多服务架构，更适合长期项目而非一次性扫描。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027年1月2日查阅的官方资料。未做安装或实测。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 eScriptorium 之前",
        "content": "**在他人能访问之前，务必修改示例密钥和管理员密码。**",
        "items": [
          "默认值：[Docker 指南](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)的变量文件含占位密钥和 admin/admin 账号。",
          "规模：网页服务器、应用、任务进程、数据库和缓存分别运行在容器中，全文搜索默认关闭。安装指南提醒，5555 端口的监控界面没有登录验证，请勿对外开放。",
          "效果：取决于是否有匹配文字与笔迹的模型，需预留校对时间。",
          "界面语言：英语、德语和法语。"
        ],
        "note": "查阅于 2027年1月2日。"
      },
      "overview": {
        "id": "what-is-escriptorium",
        "title": "eScriptorium 是什么？",
        "content": [
          "**它是识别流程的图形界面，底层由 Kraken 执行。**在此之上提供项目、用户、共享和转写编辑器。",
          "据[项目介绍页](https://escriptorium.eu/about/)，开发主要由 EPHE 和 Inria（ALMAnaCH）主导。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**克隆仓库后用 Docker Compose 启动。**",
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "Docker",
            "详情": "[安装指南](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
          },
          {
            "项目": "地址",
            "详情": "启动后访问 http://localhost:8080"
          },
          {
            "项目": "版本",
            "详情": "[GitLab 发布页](https://gitlab.com/scripta/escriptorium/-/releases)"
          },
          {
            "项目": "官网",
            "详情": "[escriptorium.eu](https://escriptorium.eu)"
          },
          {
            "项目": "源代码",
            "详情": "[scripta/escriptorium](https://gitlab.com/scripta/escriptorium), MIT"
          }
        ],
        "note": "需要 Docker Compose v2 和 git。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**来自项目说明，本站未测试。**",
        "items": [
          "**版面分割：**自动检测行和区域，可手动修改。",
          "**训练：**训练或微调分割与识别模型。",
          "**26.10 版：**新增 D-FINE 分割训练和复制转写图层。",
          "**数据交换：**IIIF 导入，ALTO 与 PAGE 导出。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**自行部署时，扫描件和转写稿留在你的服务器上。**谁能看到取决于你设置的账号和共享。",
          "导入 IIIF 清单时，会从清单指定的服务器下载图片。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发方的说明。PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Kraken](/zh/power-local-llm/kraken-review)",
            "平台": "macOS, Linux",
            "价格 / 许可证": "免费、Apache-2.0",
            "主要区别": "底层引擎，命令行使用"
          },
          {
            "应用": "[PaddleOCR](/zh/power-local-llm/paddleocr-review)",
            "平台": "Windows, macOS, Linux",
            "价格 / 许可证": "免费、Apache-2.0",
            "主要区别": "面向现代文档版面的 OCR 工具包"
          },
          {
            "应用": "[OCRmyPDF](/zh/power-local-llm/ocrmypdf-review)",
            "平台": "Windows, macOS, Linux",
            "价格 / 许可证": "免费、MPL-2.0",
            "主要区别": "为扫描 PDF 添加可搜索文字层"
          }
        ],
        "note": "请按实际任务选择。这些工具未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "免费吗？",
            "a": "代码以 MIT 许可证发布。"
          },
          {
            "q": "能识别手写吗？",
            "a": "面向历史手写和印刷文本，前提是有合适的模型。"
          },
          {
            "q": "需要显卡吗？",
            "a": "显卡是可选项，安装指南说明了如何为训练添加 NVIDIA 显卡。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "适合需要转写大量同一笔迹或文字资料的项目。只有几页现代扫描件时，简单的 OCR 工具更省事。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Project site](https://escriptorium.eu)",
          "[About](https://escriptorium.eu/about/)",
          "[Repository](https://gitlab.com/scripta/escriptorium)",
          "[Release 26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10)",
          "[Docker install](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Kraken](/zh/power-local-llm/kraken-review)：底层引擎，命令行使用",
          "[PaddleOCR](/zh/power-local-llm/paddleocr-review)：面向现代文档版面的 OCR 工具包",
          "[OCRmyPDF](/zh/power-local-llm/ocrmypdf-review)：为扫描 PDF 添加可搜索文字层",
          "[本地 AI 软件目录](/zh/directory)：完整清单。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://escriptorium.eu",
    "nugget": {
      "angle": "trains its own Kraken recognition models on your transcriptions of historical manuscripts",
      "fact": "eScriptorium is a web platform built on Kraken where users segment, transcribe, correct and train models for historical documents.",
      "sourceUrl": "https://escriptorium.eu/about/",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/escriptorium-review-hero-ar.webp",
    "title": "مراجعة eScriptorium: درّب نماذج على المخطوطات التاريخية",
    "seoTitle": "مراجعة eScriptorium: انسخ المخطوطات القديمة على خادمك",
    "intro": "eScriptorium منصة ويب برخصة MIT للتعرف على النصوص المخطوطة والمطبوعة، بدأت عام 2018 في Université PSL. أحدث إصدار هو [26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10) بتاريخ 12 نوفمبر 2026، واستمرت التعديلات حتى 28 ديسمبر 2026. يستند هذا العرض إلى [المستودع](https://gitlab.com/scripta/escriptorium) وموقع المشروع، وقد قُرئت في 2 يناير 2027؛ ولم تثبّته PromptQuorum أو تختبره.",
    "metaDescription": "eScriptorium منصة ويب مفتوحة المصدر مبنية على Kraken لتقسيم المخطوطات التاريخية ونسخها وتدريب نماذج التعرف عليها على خادمك.",
    "twitterDescription": "eScriptorium: نسخ المخطوطات وتدريب النماذج على خادمك.",
    "audience": "المؤرخون وأمناء الأرشيف والمكتبات.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة eScriptorium",
    "targetKeywords": [
      "مراجعة eScriptorium",
      "eScriptorium",
      "تثبيت eScriptorium",
      "التعرف على الخط اليدوي مفتوح المصدر",
      "eScriptorium Kraken",
      "نسخ المخطوطات محليًا",
      "eScriptorium Docker",
      "HTR الوثائق التاريخية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يحوّل eScriptorium صور الوثائق القديمة إلى نص قابل للتحرير والتصدير.** **تصحّح الناتج ثم تدرّب النماذج على تصحيحاتك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل eScriptorium على جهازي؟",
        "answer": "نعم، يُثبَّت عبر Docker على Linux أو macOS أو Windows مع WSL ويُستخدم من المتصفح.",
        "bullets": [
          "يتولى محرك Kraken التعرف والتدريب.",
          "يستورد الصور والمستندات وملفات IIIF.",
          "يذكر المشروع من الخطوط المدعومة اللاتيني والعبري والعربي والسرياني واليوناني والقبطي وغيرها."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت eScriptorium",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو eScriptorium؟",
        "anchor": "what-is-escriptorium"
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
            "text": "eScriptorium منصة لنسخ الوثائق التاريخية."
          },
          {
            "type": "plain-terms",
            "text": "ارفع صور الصفحات القديمة، ودعه يقرأها، وصحّح الأخطاء وعلّمه هذا الخط."
          }
        ],
        "items": [
          "المسار: إيجاد الأسطر ثم النسخ فالتصحيح فالتدريب فالتصدير.",
          "الناتج: ALTO XML أو PAGE XML لأدوات بحثية أخرى.",
          "الإعداد: عدة خدمات، ويناسب المشاريع أكثر من مسح منفرد."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى مصادر رسمية قُرئت في 2 يناير 2027. لم يُثبَّت أو يُقَس أي شيء."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت eScriptorium",
        "content": "**غيّر المفتاح السري وكلمة مرور المدير التجريبيين قبل إتاحة الوصول للآخرين.**",
        "items": [
          "القيم الافتراضية: يبدأ [دليل Docker](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install) بملف متغيرات فيه مفتاح مؤقت وحساب admin/admin.",
          "الحجم: خادم الويب والتطبيق والعمال وقاعدة البيانات والذاكرة المؤقتة في حاويات منفصلة، والبحث النصي الكامل معطّل افتراضيًا. وينبّه الدليل إلى أن واجهة المراقبة على المنفذ 5555 بلا تسجيل دخول، فلا تعرّضها للشبكة.",
          "الجودة: تتوقف على نموذج يناسب الخط وصاحبه، فتوقّع عملًا تصحيحيًا.",
          "لغات الواجهة: الإنجليزية والألمانية والفرنسية."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-escriptorium",
        "title": "ما هو eScriptorium؟",
        "content": [
          "**هو الواجهة الرسومية لمسار تعرف ينفذه Kraken في الخلفية.** ويضيف المشاريع والمستخدمين والمشاركة ومحرر النسخ.",
          "ووفق [صفحة التعريف](https://escriptorium.eu/about/) تقود تطويره أساسًا EPHE وInria (ALMAnaCH)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**انسخ المستودع وشغّله عبر Docker Compose.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "Docker",
            "التفاصيل": "[دليل التثبيت](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
          },
          {
            "البند": "العنوان",
            "التفاصيل": "http://localhost:8080 بعد التشغيل"
          },
          {
            "البند": "الإصدارات",
            "التفاصيل": "[إصدارات GitLab](https://gitlab.com/scripta/escriptorium/-/releases)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[escriptorium.eu](https://escriptorium.eu)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[scripta/escriptorium](https://gitlab.com/scripta/escriptorium), MIT"
          }
        ],
        "note": "يلزم Docker Compose v2 وgit."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**من أوصاف المشروع، ولم نختبرها.**",
        "items": [
          "**التقسيم:** كشف تلقائي للأسطر والمناطق مع تعديل يدوي.",
          "**التدريب:** تدريب نماذج التقسيم والتعرف أو ضبطها.",
          "**الإصدار 26.10:** يضيف تدريب التقسيم D-FINE ونسخ طبقة النص.",
          "**التبادل:** استيراد IIIF وتصدير ALTO وPAGE."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**في النسخة التي تثبّتها تبقى الصور والنصوص على خادمك.** ومن يراها تحدده الحسابات والمشاركة التي تضبطها.",
          "عند استيراد ملفات IIIF تُنزَّل الصور من الخادم المذكور فيها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الجهة المطوِّرة. لم تفحص PromptQuorum حركة الشبكة ولم تدقق الشيفرة."
          }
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
            "التطبيق": "[Kraken](/ar/power-local-llm/kraken-review)",
            "المنصات": "macOS, Linux",
            "السعر / الترخيص": "مجاني, Apache-2.0",
            "الفرق الأساسي": "المحرك الأساسي من سطر الأوامر"
          },
          {
            "التطبيق": "[PaddleOCR](/ar/power-local-llm/paddleocr-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني, Apache-2.0",
            "الفرق الأساسي": "مجموعة OCR للمستندات والتخطيطات الحديثة"
          },
          {
            "التطبيق": "[OCRmyPDF](/ar/power-local-llm/ocrmypdf-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني, MPL-2.0",
            "الفرق الأساسي": "يضيف طبقة نص قابلة للبحث إلى ملفات PDF الممسوحة"
          }
        ],
        "note": "اختر حسب المهمة المطلوبة. لم تُختبر هذه الأدوات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل eScriptorium مجاني؟",
            "a": "نعم، الشيفرة منشورة برخصة MIT."
          },
          {
            "q": "هل يقرأ الخط اليدوي؟",
            "a": "صُمم للنصوص التاريخية المخطوطة والمطبوعة مع نموذج مناسب."
          },
          {
            "q": "هل أحتاج إلى GPU؟",
            "a": "اختياري، ويشرح الدليل كيفية إضافة بطاقة NVIDIA للتدريب."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب eScriptorium المشاريع التي تنسخ صفحات كثيرة بخط واحد. ولبضع صور حديثة تكفي أداة OCR أبسط بجهد أقل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Project site](https://escriptorium.eu)",
          "[About](https://escriptorium.eu/about/)",
          "[Repository](https://gitlab.com/scripta/escriptorium)",
          "[Release 26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10)",
          "[Docker install](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[Kraken](/ar/power-local-llm/kraken-review): المحرك الأساسي من سطر الأوامر",
          "[PaddleOCR](/ar/power-local-llm/paddleocr-review): مجموعة OCR للمستندات والتخطيطات الحديثة",
          "[OCRmyPDF](/ar/power-local-llm/ocrmypdf-review): يضيف طبقة نص قابلة للبحث إلى ملفات PDF الممسوحة",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): القائمة الكاملة."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://escriptorium.eu",
    "nugget": {
      "angle": "trains its own Kraken recognition models on your transcriptions of historical manuscripts",
      "fact": "eScriptorium is a web platform built on Kraken where users segment, transcribe, correct and train models for historical documents.",
      "sourceUrl": "https://escriptorium.eu/about/",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/escriptorium-review-hero-ko.webp",
    "title": "eScriptorium 리뷰: 역사 필사본 인식 모델 학습",
    "seoTitle": "eScriptorium 리뷰: 내 서버에서 고문서 전사하기",
    "intro": "eScriptorium은 필기와 인쇄 글자를 인식하는 MIT 라이선스 웹 플랫폼으로 2018년 Université PSL에서 시작했습니다. 최신 버전은 2026년 11월 12일의 [26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10)이며 커밋은 2026년 12월 28일까지 이어졌습니다. 이 글은 [저장소](https://gitlab.com/scripta/escriptorium)와 프로젝트 웹사이트(2027년 1월 2일 확인)을 바탕으로 하며, PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "eScriptorium은 Kraken 기반의 오픈소스 웹 플랫폼입니다. 역사 필사본의 행 분할, 전사, 인식 모델 학습을 직접 운영하는 서버에서 합니다.",
    "twitterDescription": "eScriptorium: 내 서버에서 필사본을 전사하고 모델을 학습합니다.",
    "audience": "역사 연구자, 기록 관리자, 도서관.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "eScriptorium 리뷰",
    "targetKeywords": [
      "eScriptorium 리뷰",
      "eScriptorium",
      "eScriptorium 설치",
      "필기 인식 오픈소스",
      "eScriptorium Kraken",
      "필사본 로컬 전사",
      "eScriptorium Docker",
      "역사 문서 HTR"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**eScriptorium은 옛 문서 이미지를 편집하고 내보낼 수 있는 텍스트로 바꿉니다.** **결과를 고치고 그 수정본으로 모델을 학습시킵니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "내 컴퓨터에서 실행됩니까?",
        "answer": "실행됩니다. Linux, macOS, WSL을 쓰는 Windows에 Docker로 설치해 브라우저에서 사용합니다.",
        "bullets": [
          "인식과 학습은 Kraken 엔진이 맡습니다.",
          "이미지, 문서, IIIF 매니페스트를 가져옵니다.",
          "프로젝트는 라틴, 히브리, 아랍, 시리아, 그리스, 콥트 문자 등을 예로 듭니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "eScriptorium 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "eScriptorium란?",
        "anchor": "what-is-escriptorium"
      },
      {
        "label": "다운로드와 설치",
        "anchor": "get-it"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 제품과 대안",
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
            "text": "eScriptorium은 역사 문서용 전사 플랫폼입니다."
          },
          {
            "type": "plain-terms",
            "text": "옛 페이지 스캔을 올려 읽게 한 뒤 틀린 곳을 고치고 그 필체를 가르칩니다."
          }
        ],
        "items": [
          "흐름: 행 찾기, 전사, 교정, 학습, 내보내기.",
          "출력: 다른 연구 도구에서 쓰는 ALTO XML 또는 PAGE XML.",
          "설치: 여러 서비스로 구성되어 일회성 스캔보다 프로젝트에 맞습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 확인한 공식 자료를 바탕으로 합니다. 설치하거나 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "eScriptorium 설치 전에",
        "content": "**다른 사람이 접속할 수 있게 하기 전에 예시 비밀 키와 관리자 비밀번호를 바꾸십시오.**",
        "items": [
          "기본값: [Docker 안내](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)의 변수 파일에는 임시 비밀 키와 admin/admin 계정이 들어 있습니다.",
          "구성: 웹 서버, 애플리케이션, 작업자, 데이터베이스, 캐시가 각각의 컨테이너로 돌며 전문 검색은 기본적으로 꺼져 있습니다. 안내에 따르면 5555 포트의 모니터링 화면에는 로그인이 없으므로 외부에 열지 마십시오.",
          "품질: 문자와 필체에 맞는 모델에 달려 있으며 교정 작업을 예상해야 합니다.",
          "화면 언어: 영어, 독일어, 프랑스어."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-escriptorium",
        "title": "eScriptorium란?",
        "content": [
          "**Kraken이 뒤에서 수행하는 인식 작업의 그래픽 화면입니다.** 프로젝트, 사용자, 공유, 전사 편집기를 더합니다.",
          "[소개 페이지](https://escriptorium.eu/about/)에 따르면 개발은 주로 EPHE와 Inria(ALMAnaCH)가 이끕니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드와 설치",
        "content": "**저장소를 복제해 Docker Compose로 시작합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Docker",
            "내용": "[설치 안내](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
          },
          {
            "항목": "주소",
            "내용": "시작 후 http://localhost:8080"
          },
          {
            "항목": "릴리스",
            "내용": "[GitLab 릴리스](https://gitlab.com/scripta/escriptorium/-/releases)"
          },
          {
            "항목": "웹사이트",
            "내용": "[escriptorium.eu](https://escriptorium.eu)"
          },
          {
            "항목": "소스 코드",
            "내용": "[scripta/escriptorium](https://gitlab.com/scripta/escriptorium), MIT"
          }
        ],
        "note": "Docker Compose v2와 git이 필요합니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": "**프로젝트의 설명이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**분할:** 행과 영역을 자동 검출하고 손으로 고칠 수 있습니다.",
          "**학습:** 분할·인식 모델을 학습하거나 추가 학습합니다.",
          "**26.10:** D-FINE 분할 학습과 전사 레이어 복사가 추가되었습니다.",
          "**교환:** IIIF 가져오기, ALTO·PAGE 내보내기."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**직접 설치한 경우 스캔과 전사본은 내 서버에 남습니다.** 누가 볼 수 있는지는 설정한 계정과 공유에 달려 있습니다.",
          "IIIF 매니페스트를 가져오면 거기에 적힌 서버에서 이미지를 받습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발사가 밝힌 내용입니다. PromptQuorum은 네트워크 트래픽을 확인하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Kraken](/ko/power-local-llm/kraken-review)",
            "플랫폼": "macOS, Linux",
            "가격 / 라이선스": "무료, Apache-2.0",
            "핵심 차이": "바탕 엔진을 명령줄에서 사용"
          },
          {
            "앱": "[PaddleOCR](/ko/power-local-llm/paddleocr-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료, Apache-2.0",
            "핵심 차이": "현대 문서 레이아웃용 OCR 도구 모음"
          },
          {
            "앱": "[OCRmyPDF](/ko/power-local-llm/ocrmypdf-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료, MPL-2.0",
            "핵심 차이": "스캔 PDF에 검색 가능한 텍스트 층 추가"
          }
        ],
        "note": "필요한 작업에 맞춰 고르십시오. 이 도구들은 서로 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "무료입니까?",
            "a": "코드는 MIT 라이선스로 공개되어 있습니다."
          },
          {
            "q": "손글씨를 읽습니까?",
            "a": "맞는 모델이 있으면 역사 필기와 인쇄 문자를 대상으로 합니다."
          },
          {
            "q": "GPU가 필요합니까?",
            "a": "선택 사항입니다. 설치 안내에 학습용 NVIDIA GPU를 추가하는 방법이 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "한 필체나 문자로 된 많은 페이지를 전사하는 프로젝트에 잘 맞습니다. 현대 스캔 몇 장이라면 간단한 OCR 도구가 수고가 덜합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Project site](https://escriptorium.eu)",
          "[About](https://escriptorium.eu/about/)",
          "[Repository](https://gitlab.com/scripta/escriptorium)",
          "[Release 26.10](https://gitlab.com/scripta/escriptorium/-/releases/v26.10)",
          "[Docker install](https://gitlab.com/scripta/escriptorium/-/wikis/docker-install)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Kraken](/ko/power-local-llm/kraken-review): 바탕 엔진을 명령줄에서 사용",
          "[PaddleOCR](/ko/power-local-llm/paddleocr-review): 현대 문서 레이아웃용 OCR 도구 모음",
          "[OCRmyPDF](/ko/power-local-llm/ocrmypdf-review): 스캔 PDF에 검색 가능한 텍스트 층 추가",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
