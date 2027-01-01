// OCRmyPDF Review
// Slug: ocrmypdf-review
// Companion to: docling-review, mineru-review, unstructured-review, stirling-pdf-review
// Sources (all read 2026-12-25, no hands-on testing): ocrmypdf.readthedocs.io (introduction, installation, cookbook, docker, pdfsecurity, languages),
// GitHub repository, release v17.16.0 (2026-12-24). The repository homepage points to the documentation site; ocrmypdf.com is not linked by the project and is not used.
// No prices stated in any locale.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://github.com/ocrmypdf/OCRmyPDF",
    "nugget": {
      "angle": "searchable scans, often smaller files",
      "fact": "The README says OCRmyPDF keeps the exact resolution of embedded images and optimizes them, often producing files smaller than the input file.",
      "sourceUrl": "https://github.com/ocrmypdf/OCRmyPDF",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "OCRmyPDF Review: Searchable Scans, Often Smaller Files",
    "seoTitle": "OCRmyPDF Review: Searchable Scans, Often Smaller Files",
    "intro": "OCRmyPDF is a free, MPL-2.0 licensed command-line tool that adds a searchable text layer to scanned PDFs using the Tesseract OCR engine. This review covers setup, hardware, local OCR engines, common errors and alternatives.",
    "metaDescription": "OCRmyPDF review: free tool that makes scanned PDFs searchable on your computer, keeps image resolution and often shrinks files. Setup and limits.",
    "twitterDescription": "OCRmyPDF review: free tool that makes scanned PDFs searchable on your computer, keeps image resolution and often shrinks files. Setup and limits.",
    "audience": "People who archive scans, offices and developers who want searchable PDFs without uploading documents, and who need to know what the tool cannot do.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OCRmyPDF review",
    "targetKeywords": [
      "ocrmypdf review",
      "ocrmypdf download",
      "ocrmypdf mac",
      "ocr pdf offline open source",
      "is ocrmypdf safe"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OCRmyPDF makes scanned PDFs searchable on your own machine, keeps the exact resolution of the images and often produces files smaller than the input, according to its [README](https://github.com/ocrmypdf/OCRmyPDF).** It is free; the [security page](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) says to use it on PDFs you trust and shows how to isolate files from strangers in a container without network access.",
    "quickAnswerTop": {
      "en": {
        "question": "Does OCRmyPDF work offline?",
        "answer": "Yes. OCR runs locally with Tesseract. Installing it and some optional OCR plugins needs a network connection.",
        "bullets": [
          "Keeps the exact resolution of the original images and often produces smaller files.",
          "Latest release 17.16.1, dated 30 December 2026.",
          "Command line and Python library; no graphical app of its own.",
          "Supports more than 100 languages through Tesseract language packs."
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
        "label": "Before You Install OCRmyPDF",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is OCRmyPDF?",
        "anchor": "what-is-ocrmypdf"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Setup Steps",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "What It Does",
        "anchor": "key-features"
      },
      {
        "label": "Local Models and Data Flow",
        "anchor": "local-and-data"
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and Cautions",
        "anchor": "limits"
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
            "text": "OCRmyPDF is an open-source tool that adds a text layer to scanned PDF files so you can search and copy them."
          },
          {
            "type": "plain-terms",
            "text": "You give it a scan, it reads the words on each page and saves a new PDF that looks the same but can be searched."
          }
        ],
        "items": [
          "Keeps the exact resolution of the original images and often produces smaller files.",
          "PDF/A output by default, more than 100 languages through Tesseract.",
          "Maintenance: release 17.16.1 is dated 30 December 2026.",
          "Licence: MPL 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested OCRmyPDF. This review rests on the project’s repository, documentation and issue tracker."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install OCRmyPDF",
        "content": "**Settle these points before you run it on a whole archive.**",
        "items": [
          "The [security page](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) says to use it on PDFs you trust; it is not designed to protect against malware.",
          "Limits from the [introduction](https://ocrmypdf.readthedocs.io/en/latest/introduction.html): no handwriting, possible gibberish on poor scans, and no paragraph or heading structure.",
          "Signed documents: keep the originals, since allowing changes breaks the signature.",
          "Alternatives: [Docling](/power-local-llm/docling-review) or [MinerU](/power-local-llm/mineru-review) when you need structured output, [Stirling PDF](/power-local-llm/stirling-pdf-review) for a web interface."
        ]
      },
      "overview": {
        "id": "what-is-ocrmypdf",
        "title": "What Is OCRmyPDF?",
        "content": [
          "**OCRmyPDF is a command-line program and Python library.** Code and releases are in the [ocrmypdf/OCRmyPDF repository](https://github.com/ocrmypdf/OCRmyPDF), documentation at [ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io).",
          "It keeps the original page images, places recognised text behind them and can rotate and straighten pages. The documentation also names plugins for other OCR engines."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Most systems have a package: Homebrew, apt, dnf, Snap or a Docker image.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Mac",
            "Details": "Homebrew: `brew install ocrmypdf`"
          },
          {
            "Option": "Linux",
            "Details": "`apt install ocrmypdf` or your distribution package ([guide](https://ocrmypdf.readthedocs.io/en/latest/installation.html))"
          },
          {
            "Option": "Windows",
            "Details": "Needs 64-bit Tesseract and uv; Ghostscript recommended ([guide](https://ocrmypdf.readthedocs.io/en/latest/installation.html))"
          },
          {
            "Option": "Docker",
            "Details": "`jbarlow83/ocrmypdf-alpine` ([Docker guide](https://ocrmypdf.readthedocs.io/en/latest/docker.html))"
          },
          {
            "Option": "Website",
            "Details": "[ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io)"
          },
          {
            "Option": "Source code",
            "Details": "[GitHub repository](https://github.com/ocrmypdf/OCRmyPDF) (MPL 2.0)"
          }
        ],
        "note": "A basic run is `ocrmypdf input.pdf output.pdf`; add `-l deu` or another language code after installing that [language pack](https://ocrmypdf.readthedocs.io/en/latest/languages.html)."
      },
      "setup": {
        "id": "setup",
        "title": "Setup Steps",
        "numberedItems": [
          "Install: `brew install ocrmypdf` (macOS, Linux), `apt install ocrmypdf` (Debian, Ubuntu) or `dnf install ocrmypdf` (Fedora). On Windows, install Tesseract and uv with winget, then `uv tool install ocrmypdf`.",
          "Add the Tesseract language packs you need; Homebrew ships English only, so run `brew install tesseract-lang` there.",
          "Run `ocrmypdf input.pdf output.pdf`.",
          "For another language add `-l`, for example `-l deu` or `-l eng+fra`.",
          "Open the output and search for a word to check the result."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Computer:** 64-bit; the docs state that 32-bit Windows is not supported.",
          "**Processor:** OCR runs on the CPU and uses all cores; `--jobs` limits them.",
          "**OCR engine:** Tesseract 4.1.1 or newer.",
          "**With the RapidOCR engine:** about 1.2 GB of memory per worker, per the cookbook."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "What It Does",
        "content": [
          "**The functions below come from the documentation.**"
        ],
        "items": [
          "**Searchable PDFs.** A text layer is added while the page image stays.",
          "**Page clean-up.** `--rotate-pages` and `--deskew` fix orientation and tilt.",
          "**Parallel processing.** It uses several CPU cores.",
          "**Text export.** `--sidecar` writes the recognised text to a file.",
          "**Quality estimate.** Version 17.16.0 reports an estimated accuracy and names doubtful pages."
        ]
      },
      "privacy": {
        "id": "local-and-data",
        "title": "Local Models and Data Flow",
        "content": [
          "**Recognition happens on your computer.** The tool reads your input and writes the output; the security page shows a Docker run with no network and no access to your files.",
          "Some optional OCR plugins download model files on first use. Plugins are Python code, so only install ones you trust.",
          "**A second local engine:** since 17.14.0 you can choose `--ocr-engine rapidocr`, which runs PP-OCR models on the CPU; the project says it often reads numbers and short table cells better than Tesseract.",
          "We found no privacy policy page for the project."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Straighten and rotate while reading.** `ocrmypdf --deskew --rotate-pages input.pdf output.pdf`.",
          "**Get the text as a file too.** `ocrmypdf --sidecar output.txt input.pdf output.pdf`.",
          "**Turn a single image into a searchable PDF.** `ocrmypdf --image-dpi 300 image.png output.pdf`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**\"Page already has text\".** Use `--skip-text` to leave text pages alone, or `--redo-ocr` to replace an old OCR layer.",
          "**Missing language pack.** Install the pack and name it with `-l`, or results suffer.",
          "**Encrypted input.** OCRmyPDF does not read encrypted PDFs; remove the encryption first with a tool such as qpdf.",
          "**Hand-built tessdata folder.** Tesseract then cannot open its `hocr` or `txt` config file; use the packaged installation."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Home and office archivists** with stacks of scans.",
          "**Developers and admins** building a batch or folder workflow.",
          "**Privacy-minded users** who do not want documents uploaded."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and Cautions",
        "items": [
          "**No handwriting.** Typed and printed text only.",
          "**Not a layout converter.** It does not rebuild headings or paragraphs.",
          "**Command line.** There is no built-in graphical app.",
          "**Untrusted files need isolation.** Use a container or virtual machine."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "What it is",
          "Choose it when"
        ],
        "rows": [
          {
            "Tool": "[Docling](/power-local-llm/docling-review)",
            "What it is": "Converts documents into structured text for AI pipelines",
            "Choose it when": "you need tables and headings"
          },
          {
            "Tool": "[MinerU](/power-local-llm/mineru-review)",
            "What it is": "Turns complex PDFs into Markdown or JSON",
            "Choose it when": "you parse papers for retrieval"
          },
          {
            "Tool": "[Unstructured](/power-local-llm/unstructured-review)",
            "What it is": "Splits documents into elements for RAG",
            "Choose it when": "you feed a language model"
          },
          {
            "Tool": "[Stirling PDF](/power-local-llm/stirling-pdf-review)",
            "What it is": "Web-based PDF toolkit that includes OCR",
            "Choose it when": "you prefer a browser interface"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OCRmyPDF safe to use?",
            "a": "For your own scans, it runs on your machine and is open source. Its security page says to use it only on PDFs you trust; isolate other files in a container or virtual machine."
          },
          {
            "q": "Is OCRmyPDF free?",
            "a": "Yes, it is open source under the MPL 2.0 licence."
          },
          {
            "q": "Can it read handwriting?",
            "a": "No. The documentation says Tesseract cannot recognise handwriting."
          },
          {
            "q": "Does it change my original file?",
            "a": "It writes to the output path you give. Keep the original, especially for signed documents."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OCRmyPDF is an actively maintained, focused tool for making scans searchable without a cloud service. Its limits are clear: no handwriting, no document structure and no protection against hostile PDFs. Use it for your own scans, isolate files from unknown sources and check results on important pages."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Documentation](https://ocrmypdf.readthedocs.io) — official site, read 1 January 2027.",
          "[PDF security issues](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) — trust and isolation advice.",
          "[Introduction](https://ocrmypdf.readthedocs.io/en/latest/introduction.html) — features and limitations.",
          "[Release 17.16.1](https://github.com/ocrmypdf/OCRmyPDF/releases/tag/v17.16.1) — 30 December 2026.",
          "[Installation](https://ocrmypdf.readthedocs.io/en/latest/installation.html) — packages per system.",
          "[Cookbook](https://ocrmypdf.readthedocs.io/en/latest/cookbook.html)",
          "[Errors](https://ocrmypdf.readthedocs.io/en/latest/errors.html)",
          "[README](https://github.com/ocrmypdf/OCRmyPDF)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Docling](/power-local-llm/docling-review) — Converts documents into structured text for AI pipelines",
          "[MinerU](/power-local-llm/mineru-review) — Turns complex PDFs into Markdown or JSON",
          "[Unstructured](/power-local-llm/unstructured-review) — Splits documents into elements for RAG",
          "[Stirling PDF](/power-local-llm/stirling-pdf-review) — Web-based PDF toolkit that includes OCR",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "OCRmyPDF Review: Searchable Scans, Often Smaller Files",
      "description": "OCRmyPDF review: free tool that makes scanned PDFs searchable on your computer, keeps image resolution and often shrinks files. Setup and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/ocrmypdf-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "OCRmyPDF"
        },
        {
          "@type": "Thing",
          "name": "OCR"
        },
        {
          "@type": "Thing",
          "name": "Tesseract"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ocrmypdf-review"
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
          "name": "OCRmyPDF Review",
          "item": "https://www.promptquorum.com/power-local-llm/ocrmypdf-review"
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
    "theme": "RAG & Document Chat",
    "title": "OCRmyPDF Review: Scans durchsuchbar, Dateien oft kleiner",
    "seoTitle": "OCRmyPDF Review: Scans durchsuchbar, Dateien oft kleiner",
    "intro": "OCRmyPDF ist ein kostenloses Kommandozeilenwerkzeug unter MPL-2.0-Lizenz, das gescannten PDFs mit der OCR-Engine Tesseract eine durchsuchbare Textebene hinzufügt. Hier geht es um Einrichtung, Hardware, lokale OCR-Engines, typische Fehler und Alternativen.",
    "metaDescription": "OCRmyPDF Review: kostenloses Werkzeug, das Scans lokal durchsuchbar macht, die Bildauflösung behält und Dateien oft verkleinert. Einrichtung und Grenzen.",
    "twitterDescription": "OCRmyPDF Review: kostenloses Werkzeug, das Scans lokal durchsuchbar macht, die Bildauflösung behält und Dateien oft verkleinert. Einrichtung und Grenzen.",
    "audience": "Für alle, die Scans archivieren, sowie Büros und Entwickler, die durchsuchbare PDFs ohne Upload wollen und die Grenzen kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OCRmyPDF review",
    "targetKeywords": [
      "ocrmypdf deutsch",
      "ocrmypdf download",
      "ocrmypdf mac",
      "pdf ocr offline open source",
      "ist ocrmypdf sicher"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OCRmyPDF macht gescannte PDFs auf Ihrem Rechner durchsuchbar, behält laut [README](https://github.com/ocrmypdf/OCRmyPDF) die exakte Bildauflösung und erzeugt oft kleinere Dateien als die Vorlage.** Es ist kostenlos; laut [Sicherheitsseite](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) sollte man es für vertrauenswürdige PDFs nutzen und fremde Dateien in einem Container ohne Netzwerk isolieren.",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert OCRmyPDF offline?",
        "answer": "Ja. Die Erkennung läuft lokal mit Tesseract. Installation und manche optionalen OCR-Plugins brauchen eine Netzverbindung.",
        "bullets": [
          "Behält die exakte Auflösung der Originalbilder und erzeugt oft kleinere Dateien.",
          "Aktuelle Version 17.16.1 vom 30. Dezember 2026.",
          "Kommandozeile und Python-Bibliothek, keine eigene grafische App.",
          "Mehr als 100 Sprachen über Tesseract-Sprachpakete."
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
        "label": "Vor der Installation von OCRmyPDF",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist OCRmyPDF?",
        "anchor": "what-is-ocrmypdf"
      },
      {
        "label": "Herunterladen und installieren",
        "anchor": "get-it"
      },
      {
        "label": "Einrichtung Schritt für Schritt",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Was es kann",
        "anchor": "key-features"
      },
      {
        "label": "Lokale Modelle und Datenfluss",
        "anchor": "local-and-data"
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
        "label": "Für wen es sich eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und Vorsichtspunkte",
        "anchor": "limits"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "OCRmyPDF ist ein Open-Source-Werkzeug, das gescannten PDF-Dateien eine Textebene gibt, damit man suchen und kopieren kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie übergeben einen Scan, das Werkzeug liest die Wörter jeder Seite und speichert ein neues, gleich aussehendes, durchsuchbares PDF."
          }
        ],
        "items": [
          "Behält die exakte Auflösung der Originalbilder und erzeugt oft kleinere Dateien.",
          "Ausgabe standardmäßig als PDF/A, über 100 Sprachen mit Tesseract.",
          "Pflege: Version 17.16.1 ist vom 30. Dezember 2026.",
          "Lizenz: MPL 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat OCRmyPDF nicht selbst getestet. Diese Rezension stützt sich auf Repository, Dokumentation und Issue-Liste des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von OCRmyPDF",
        "content": "**Klären Sie diese Punkte, bevor Sie ein ganzes Archiv verarbeiten.**",
        "items": [
          "Laut [Sicherheitsseite](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) für vertrauenswürdige PDFs gedacht; vor Schadsoftware schützt es nicht.",
          "Grenzen laut [Einführung](https://ocrmypdf.readthedocs.io/en/latest/introduction.html): keine Handschrift, mögliches Kauderwelsch bei schlechten Scans und keine Absatz- oder Überschriftenstruktur.",
          "Signierte Dokumente: Originale behalten, denn jede erlaubte Änderung bricht die Signatur.",
          "Alternativen: [Docling](/de/power-local-llm/docling-review) oder [MinerU](/de/power-local-llm/mineru-review) für strukturierte Ausgabe, [Stirling PDF](/de/power-local-llm/stirling-pdf-review) für eine Weboberfläche."
        ]
      },
      "overview": {
        "id": "what-is-ocrmypdf",
        "title": "Was ist OCRmyPDF?",
        "content": [
          "**OCRmyPDF ist ein Kommandozeilenprogramm und eine Python-Bibliothek.** Code und Releases liegen im [Repository ocrmypdf/OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF), die Dokumentation auf [ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io).",
          "Die ursprünglichen Seitenbilder bleiben, der erkannte Text liegt dahinter; Seiten lassen sich drehen und begradigen. Die Dokumentation nennt auch Plugins für andere OCR-Engines."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Herunterladen und installieren",
        "content": [
          "**Für die meisten Systeme gibt es Pakete: Homebrew, apt, dnf, Snap oder ein Docker-Image.**"
        ],
        "columns": [
          "Option",
          "Angaben"
        ],
        "rows": [
          {
            "Option": "Mac",
            "Angaben": "Homebrew: `brew install ocrmypdf`"
          },
          {
            "Option": "Linux",
            "Angaben": "`apt install ocrmypdf` oder das Paket Ihrer Distribution ([Anleitung](https://ocrmypdf.readthedocs.io/en/latest/installation.html))"
          },
          {
            "Option": "Windows",
            "Angaben": "Braucht Tesseract (64 Bit) und uv; Ghostscript empfohlen ([Anleitung](https://ocrmypdf.readthedocs.io/en/latest/installation.html))"
          },
          {
            "Option": "Docker",
            "Angaben": "`jbarlow83/ocrmypdf-alpine` ([Docker-Anleitung](https://ocrmypdf.readthedocs.io/en/latest/docker.html))"
          },
          {
            "Option": "Website",
            "Angaben": "[ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io)"
          },
          {
            "Option": "Quellcode",
            "Angaben": "[GitHub-Repository](https://github.com/ocrmypdf/OCRmyPDF) (MPL 2.0)"
          }
        ],
        "note": "Ein einfacher Lauf: `ocrmypdf input.pdf output.pdf`; für Deutsch nach Installation des [Sprachpakets](https://ocrmypdf.readthedocs.io/en/latest/languages.html) `-l deu` ergänzen."
      },
      "setup": {
        "id": "setup",
        "title": "Einrichtung Schritt für Schritt",
        "numberedItems": [
          "Installieren: `brew install ocrmypdf` (macOS, Linux), `apt install ocrmypdf` (Debian, Ubuntu) oder `dnf install ocrmypdf` (Fedora). Unter Windows Tesseract und uv per winget installieren, dann `uv tool install ocrmypdf`.",
          "Benötigte Tesseract-Sprachpakete ergänzen; Homebrew liefert nur Englisch, dort `brew install tesseract-lang` ausführen.",
          "`ocrmypdf input.pdf output.pdf` starten.",
          "Für andere Sprachen `-l` angeben, etwa `-l deu` oder `-l eng+fra`.",
          "Ausgabe öffnen und zur Kontrolle nach einem Wort suchen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Rechner:** 64 Bit; laut Doku wird 32-Bit-Windows nicht unterstützt.",
          "**Prozessor:** OCR läuft auf der CPU und nutzt alle Kerne; `--jobs` begrenzt sie.",
          "**OCR-Engine:** Tesseract 4.1.1 oder neuer.",
          "**Mit RapidOCR:** laut Cookbook rund 1,2 GB Speicher pro Prozess."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Was es kann",
        "content": [
          "**Die folgenden Funktionen stammen aus der Dokumentation.**"
        ],
        "items": [
          "**Durchsuchbare PDFs.** Eine Textebene wird ergänzt, das Seitenbild bleibt.",
          "**Seiten aufbereiten.** `--rotate-pages` und `--deskew` korrigieren Ausrichtung und Neigung.",
          "**Parallelverarbeitung.** Mehrere CPU-Kerne werden genutzt.",
          "**Textexport.** `--sidecar` schreibt den erkannten Text in eine Datei.",
          "**Qualitätsschätzung.** Version 17.16.0 meldet eine geschätzte Genauigkeit und benennt zweifelhafte Seiten."
        ]
      },
      "privacy": {
        "id": "local-and-data",
        "title": "Lokale Modelle und Datenfluss",
        "content": [
          "**Die Erkennung findet auf Ihrem Rechner statt.** Das Werkzeug liest die Eingabe und schreibt die Ausgabe; die Sicherheitsseite zeigt einen Docker-Aufruf ohne Netzwerk und ohne Zugriff auf Ihre Dateien.",
          "Manche optionalen OCR-Plugins laden beim ersten Einsatz Modelle herunter. Plugins sind Python-Code; installieren Sie nur vertrauenswürdige.",
          "**Zweite lokale Engine:** seit 17.14.0 wählbar mit `--ocr-engine rapidocr`, das PP-OCR-Modelle auf der CPU ausführt; laut Projekt liest sie Zahlen und kurze Tabellenzellen oft besser als Tesseract.",
          "Eine Datenschutzerklärung des Projekts haben wir nicht gefunden."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Beim Lesen geraderücken und drehen.** `ocrmypdf --deskew --rotate-pages input.pdf output.pdf`.",
          "**Text zusätzlich als Datei.** `ocrmypdf --sidecar output.txt input.pdf output.pdf`.",
          "**Ein Bild in ein durchsuchbares PDF wandeln.** `ocrmypdf --image-dpi 300 image.png output.pdf`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**„Page already has text“.** Mit `--skip-text` bleiben Textseiten unberührt, `--redo-ocr` ersetzt eine alte OCR-Ebene.",
          "**Fehlendes Sprachpaket.** Paket installieren und mit `-l` angeben, sonst leidet das Ergebnis.",
          "**Verschlüsselte Eingabe.** OCRmyPDF liest keine verschlüsselten PDFs; Verschlüsselung vorher etwa mit qpdf entfernen.",
          "**Selbst zusammengestellter tessdata-Ordner.** Dann findet Tesseract die Konfigurationsdatei `hocr` oder `txt` nicht; die Paketinstallation nutzen."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Private und Büro-Archive** mit vielen Scans.",
          "**Entwickler und Admins**, die Stapel- oder Ordnerabläufe bauen.",
          "**Datenschutzbewusste**, die Dokumente nicht hochladen wollen."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und Vorsichtspunkte",
        "items": [
          "**Keine Handschrift.** Nur getippter oder gedruckter Text.",
          "**Kein Layout-Konverter.** Überschriften und Absätze werden nicht rekonstruiert.",
          "**Kommandozeile.** Keine eigene grafische App.",
          "**Fremde Dateien isolieren.** Container oder virtuelle Maschine verwenden."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Tool",
          "Was es ist",
          "Sinnvoll, wenn"
        ],
        "rows": [
          {
            "Tool": "[Docling](/de/power-local-llm/docling-review)",
            "Was es ist": "Wandelt Dokumente in strukturierten Text für KI-Pipelines",
            "Sinnvoll, wenn": "Sie Tabellen und Überschriften brauchen"
          },
          {
            "Tool": "[MinerU](/de/power-local-llm/mineru-review)",
            "Was es ist": "Macht aus komplexen PDFs Markdown oder JSON",
            "Sinnvoll, wenn": "Sie Papers für die Suche aufbereiten"
          },
          {
            "Tool": "[Unstructured](/de/power-local-llm/unstructured-review)",
            "Was es ist": "Zerlegt Dokumente in Elemente für RAG",
            "Sinnvoll, wenn": "Sie ein Sprachmodell füttern"
          },
          {
            "Tool": "[Stirling PDF](/de/power-local-llm/stirling-pdf-review)",
            "Was es ist": "Webbasiertes PDF-Werkzeug mit OCR",
            "Sinnvoll, wenn": "Sie eine Browseroberfläche wollen"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist OCRmyPDF sicher?",
            "a": "Für eigene Scans: Es läuft auf Ihrem Rechner und ist quelloffen. Laut Sicherheitsseite nur für vertrauenswürdige PDFs nutzen; andere Dateien im Container oder in einer virtuellen Maschine isolieren."
          },
          {
            "q": "Ist OCRmyPDF kostenlos?",
            "a": "Ja, es ist Open Source unter der MPL 2.0."
          },
          {
            "q": "Kann es Handschrift lesen?",
            "a": "Nein. Laut Dokumentation erkennt Tesseract keine Handschrift."
          },
          {
            "q": "Wird mein Original verändert?",
            "a": "Es schreibt in den angegebenen Ausgabepfad. Behalten Sie das Original, besonders bei signierten Dokumenten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "OCRmyPDF ist ein aktiv gepflegtes, gezieltes Werkzeug, um Scans ohne Cloud-Dienst durchsuchbar zu machen. Die Grenzen sind klar: keine Handschrift, keine Dokumentstruktur, kein Schutz vor bösartigen PDFs. Nutzen Sie es für eigene Scans, isolieren Sie Fremddateien und prüfen Sie wichtige Seiten."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Dokumentation](https://ocrmypdf.readthedocs.io) — offizielle Seite, gelesen am 1. Januar 2027.",
          "[PDF-Sicherheit](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) — Vertrauen und Isolation.",
          "[Einführung](https://ocrmypdf.readthedocs.io/en/latest/introduction.html) — Funktionen und Grenzen.",
          "[Release 17.16.1](https://github.com/ocrmypdf/OCRmyPDF/releases/tag/v17.16.1) — 30. Dezember 2026.",
          "[Installation](https://ocrmypdf.readthedocs.io/en/latest/installation.html) — Pakete je System.",
          "[Cookbook](https://ocrmypdf.readthedocs.io/en/latest/cookbook.html)",
          "[Errors](https://ocrmypdf.readthedocs.io/en/latest/errors.html)",
          "[README](https://github.com/ocrmypdf/OCRmyPDF)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Docling](/de/power-local-llm/docling-review) — Wandelt Dokumente in strukturierten Text für KI-Pipelines",
          "[MinerU](/de/power-local-llm/mineru-review) — Macht aus komplexen PDFs Markdown oder JSON",
          "[Unstructured](/de/power-local-llm/unstructured-review) — Zerlegt Dokumente in Elemente für RAG",
          "[Stirling PDF](/de/power-local-llm/stirling-pdf-review) — Webbasiertes PDF-Werkzeug mit OCR",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge."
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
    "theme": "RAG & Document Chat",
    "title": "OCRmyPDF Review : scans consultables, fichiers plus légers",
    "seoTitle": "OCRmyPDF Review : scans consultables, fichiers plus légers",
    "intro": "OCRmyPDF est un outil gratuit en ligne de commande, sous licence MPL-2.0, qui ajoute aux PDF scannés une couche de texte consultable avec le moteur Tesseract. Au programme : installation, matériel, moteurs OCR locaux, erreurs courantes et alternatives.",
    "metaDescription": "OCRmyPDF : outil gratuit qui rend vos scans consultables en local, garde la résolution des images et allège souvent les fichiers. Installation, limites.",
    "twitterDescription": "OCRmyPDF : outil gratuit qui rend vos scans consultables en local, garde la résolution des images et allège souvent les fichiers. Installation, limites.",
    "audience": "Pour qui archive des scans, pour les bureaux et les développeurs qui veulent des PDF interrogeables sans envoi en ligne et connaître les limites.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OCRmyPDF review",
    "targetKeywords": [
      "ocrmypdf avis",
      "ocrmypdf télécharger",
      "ocrmypdf mac",
      "ocr pdf hors ligne open source",
      "ocrmypdf est-il sûr"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OCRmyPDF rend les PDF scannés consultables sur votre machine, conserve la résolution exacte des images et produit souvent des fichiers plus petits que l’original, selon son [README](https://github.com/ocrmypdf/OCRmyPDF).** Il est gratuit ; la [page de sécurité](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) recommande de l’utiliser sur des PDF de confiance et montre comment isoler les fichiers d’inconnus dans un conteneur sans réseau.",
    "quickAnswerTop": {
      "fr": {
        "question": "OCRmyPDF fonctionne-t-il hors ligne ?",
        "answer": "Oui. La reconnaissance tourne en local avec Tesseract. L’installation et certains greffons OCR facultatifs demandent une connexion.",
        "bullets": [
          "Conserve la résolution exacte des images et produit souvent des fichiers plus petits.",
          "Dernière version : 17.16.1, du 30 décembre 2026.",
          "Ligne de commande et bibliothèque Python, sans application graphique propre.",
          "Plus de 100 langues via les paquets Tesseract."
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
        "label": "Avant d’installer OCRmyPDF",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que OCRmyPDF ?",
        "anchor": "what-is-ocrmypdf"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Étapes d’installation",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "key-features"
      },
      {
        "label": "Modèles locaux et flux de données",
        "anchor": "local-and-data"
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
        "label": "À qui il convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et précautions",
        "anchor": "limits"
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
            "text": "OCRmyPDF est un outil open source qui ajoute du texte aux PDF numérisés pour les rechercher et les copier."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui donnez un scan, il lit les mots de chaque page et enregistre un PDF identique à l’œil mais interrogeable."
          }
        ],
        "items": [
          "Conserve la résolution exacte des images et produit souvent des fichiers plus petits.",
          "Sortie en PDF/A par défaut, plus de 100 langues avec Tesseract.",
          "Suivi : la version 17.16.1 date du 30 décembre 2026.",
          "Licence : MPL 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé OCRmyPDF en pratique. Cet avis s’appuie sur le dépôt, la documentation et le suivi des tickets du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer OCRmyPDF",
        "content": "**Réglez ces points avant de traiter toute une archive.**",
        "items": [
          "La [page de sécurité](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) recommande des PDF de confiance : l’outil ne protège pas contre les logiciels malveillants.",
          "Limites selon l’[introduction](https://ocrmypdf.readthedocs.io/en/latest/introduction.html) : pas de manuscrit, charabia possible sur de mauvais scans, pas de structure de titres ni de paragraphes.",
          "Documents signés : gardez les originaux, toute modification autorisée casse la signature.",
          "Alternatives : [Docling](/fr/power-local-llm/docling-review) ou [MinerU](/fr/power-local-llm/mineru-review) pour une sortie structurée, [Stirling PDF](/fr/power-local-llm/stirling-pdf-review) pour une interface web."
        ]
      },
      "overview": {
        "id": "what-is-ocrmypdf",
        "title": "Qu’est-ce que OCRmyPDF ?",
        "content": [
          "**OCRmyPDF est un programme en ligne de commande et une bibliothèque Python.** Code et versions sont dans le [dépôt ocrmypdf/OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF), la documentation sur [ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io).",
          "Il conserve les images des pages, place le texte reconnu derrière et peut les faire pivoter ou redresser. La documentation cite aussi des greffons pour d’autres moteurs."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**La plupart des systèmes ont un paquet : Homebrew, apt, dnf, Snap ou image Docker.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Mac",
            "Détails": "Homebrew : `brew install ocrmypdf`"
          },
          {
            "Option": "Linux",
            "Détails": "`apt install ocrmypdf` ou le paquet de la distribution ([guide](https://ocrmypdf.readthedocs.io/en/latest/installation.html))"
          },
          {
            "Option": "Windows",
            "Détails": "Nécessite Tesseract 64 bits et uv ; Ghostscript recommandé ([guide](https://ocrmypdf.readthedocs.io/en/latest/installation.html))"
          },
          {
            "Option": "Docker",
            "Détails": "`jbarlow83/ocrmypdf-alpine` ([guide Docker](https://ocrmypdf.readthedocs.io/en/latest/docker.html))"
          },
          {
            "Option": "Site web",
            "Détails": "[ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io)"
          },
          {
            "Option": "Code source",
            "Détails": "[dépôt GitHub](https://github.com/ocrmypdf/OCRmyPDF) (MPL 2.0)"
          }
        ],
        "note": "Commande de base : `ocrmypdf input.pdf output.pdf` ; ajoutez `-l fra` après avoir installé le [paquet de langue](https://ocrmypdf.readthedocs.io/en/latest/languages.html)."
      },
      "setup": {
        "id": "setup",
        "title": "Étapes d’installation",
        "numberedItems": [
          "Installez : `brew install ocrmypdf` (macOS, Linux), `apt install ocrmypdf` (Debian, Ubuntu) ou `dnf install ocrmypdf` (Fedora). Sous Windows, installez Tesseract et uv avec winget puis `uv tool install ocrmypdf`.",
          "Ajoutez les packs de langues Tesseract ; Homebrew ne fournit que l’anglais, lancez alors `brew install tesseract-lang`.",
          "Lancez `ocrmypdf input.pdf output.pdf`.",
          "Pour une autre langue, ajoutez `-l`, par exemple `-l fra` ou `-l eng+fra`.",
          "Ouvrez le résultat et cherchez un mot pour vérifier."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "items": [
          "**Ordinateur :** 64 bits ; selon la documentation, Windows 32 bits n’est pas pris en charge.",
          "**Processeur :** l’OCR tourne sur le CPU avec tous les cœurs ; `--jobs` les limite.",
          "**Moteur OCR :** Tesseract 4.1.1 ou plus récent.",
          "**Avec RapidOCR :** environ 1,2 Go de mémoire par processus, selon le cookbook."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Ce qu’il fait",
        "content": [
          "**Les fonctions ci-dessous viennent de la documentation.**"
        ],
        "items": [
          "**PDF interrogeables.** Une couche de texte s’ajoute, l’image de page reste.",
          "**Nettoyage.** `--rotate-pages` et `--deskew` corrigent l’orientation et l’inclinaison.",
          "**Traitement parallèle.** Plusieurs cœurs sont utilisés.",
          "**Export du texte.** `--sidecar` écrit le texte reconnu dans un fichier.",
          "**Estimation de qualité.** La version 17.16.0 indique une précision estimée et les pages douteuses."
        ]
      },
      "privacy": {
        "id": "local-and-data",
        "title": "Modèles locaux et flux de données",
        "content": [
          "**La reconnaissance a lieu sur votre ordinateur.** L’outil lit l’entrée et écrit la sortie ; la page de sécurité montre une commande Docker sans réseau ni accès à vos fichiers.",
          "Certains greffons facultatifs téléchargent des modèles au premier usage. Les greffons sont du code Python : n’installez que des sources fiables.",
          "**Un second moteur local :** depuis la 17.14.0, `--ocr-engine rapidocr` exécute les modèles PP-OCR sur le CPU ; selon le projet, il lit souvent mieux les chiffres et les petites cellules de tableau que Tesseract.",
          "Nous n’avons trouvé aucune politique de confidentialité du projet."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Redresser et pivoter pendant la lecture.** `ocrmypdf --deskew --rotate-pages input.pdf output.pdf`.",
          "**Obtenir aussi le texte en fichier.** `ocrmypdf --sidecar output.txt input.pdf output.pdf`.",
          "**Transformer une image en PDF consultable.** `ocrmypdf --image-dpi 300 image.png output.pdf`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**« Page already has text ».** `--skip-text` laisse les pages de texte intactes, `--redo-ocr` remplace une ancienne couche OCR.",
          "**Pack de langue absent.** Installez-le et indiquez-le avec `-l`, sinon le résultat se dégrade.",
          "**PDF chiffré.** OCRmyPDF ne lit pas les PDF chiffrés ; retirez d’abord le chiffrement, par exemple avec qpdf.",
          "**Dossier tessdata assemblé à la main.** Tesseract ne trouve alors pas le fichier `hocr` ou `txt` ; utilisez l’installation par paquet."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Archivistes domestiques ou de bureau** avec beaucoup de scans.",
          "**Développeurs et administrateurs** qui automatisent des lots ou des dossiers.",
          "**Personnes soucieuses de confidentialité** qui ne veulent pas envoyer leurs documents."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et précautions",
        "items": [
          "**Pas de manuscrit.** Texte dactylographié ou imprimé seulement.",
          "**Pas un convertisseur de mise en page.** Titres et paragraphes ne sont pas reconstruits.",
          "**Ligne de commande.** Pas d’application graphique intégrée.",
          "**Fichiers inconnus à isoler.** Utilisez un conteneur ou une machine virtuelle."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Ce que c’est",
          "À choisir si"
        ],
        "rows": [
          {
            "Outil": "[Docling](/fr/power-local-llm/docling-review)",
            "Ce que c’est": "Convertit des documents en texte structuré pour l’IA",
            "À choisir si": "vous voulez tableaux et titres"
          },
          {
            "Outil": "[MinerU](/fr/power-local-llm/mineru-review)",
            "Ce que c’est": "Transforme des PDF complexes en Markdown ou JSON",
            "À choisir si": "vous préparez des articles pour la recherche"
          },
          {
            "Outil": "[Unstructured](/fr/power-local-llm/unstructured-review)",
            "Ce que c’est": "Découpe les documents en éléments pour le RAG",
            "À choisir si": "vous alimentez un modèle"
          },
          {
            "Outil": "[Stirling PDF](/fr/power-local-llm/stirling-pdf-review)",
            "Ce que c’est": "Boîte à outils PDF web avec OCR",
            "À choisir si": "vous préférez un navigateur"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OCRmyPDF est-il sûr ?",
            "a": "Pour vos propres scans : il tourne sur votre machine et son code est ouvert. Sa page de sécurité le réserve aux PDF de confiance ; isolez les autres fichiers dans un conteneur ou une machine virtuelle."
          },
          {
            "q": "OCRmyPDF est-il gratuit ?",
            "a": "Oui, il est open source sous licence MPL 2.0."
          },
          {
            "q": "Lit-il le manuscrit ?",
            "a": "Non. La documentation indique que Tesseract ne le reconnaît pas."
          },
          {
            "q": "Mon original est-il modifié ?",
            "a": "Il écrit dans le chemin de sortie indiqué. Gardez l’original, surtout pour les documents signés."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "OCRmyPDF est un outil ciblé et activement maintenu pour rendre des scans interrogeables sans service cloud. Ses limites sont nettes : pas de manuscrit, pas de structure, pas de protection contre les PDF hostiles. Utilisez-le pour vos scans, isolez les fichiers inconnus et vérifiez les pages importantes."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Documentation](https://ocrmypdf.readthedocs.io) — site officiel, lu le 1er janvier 2027.",
          "[Sécurité PDF](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) — confiance et isolation.",
          "[Introduction](https://ocrmypdf.readthedocs.io/en/latest/introduction.html) — fonctions et limites.",
          "[Version 17.16.1](https://github.com/ocrmypdf/OCRmyPDF/releases/tag/v17.16.1) — 30 décembre 2026.",
          "[Installation](https://ocrmypdf.readthedocs.io/en/latest/installation.html) — paquets par système.",
          "[Cookbook](https://ocrmypdf.readthedocs.io/en/latest/cookbook.html)",
          "[Errors](https://ocrmypdf.readthedocs.io/en/latest/errors.html)",
          "[README](https://github.com/ocrmypdf/OCRmyPDF)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Docling](/fr/power-local-llm/docling-review) — Convertit des documents en texte structuré pour l’IA",
          "[MinerU](/fr/power-local-llm/mineru-review) — Transforme des PDF complexes en Markdown ou JSON",
          "[Unstructured](/fr/power-local-llm/unstructured-review) — Découpe les documents en éléments pour le RAG",
          "[Stirling PDF](/fr/power-local-llm/stirling-pdf-review) — Boîte à outils PDF web avec OCR",
          "[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "RAG & Document Chat",
    "title": "OCRmyPDF Review: escaneos con búsqueda y menos peso",
    "seoTitle": "OCRmyPDF Review: escaneos con búsqueda y menos peso",
    "intro": "OCRmyPDF es una herramienta gratuita de línea de comandos, con licencia MPL-2.0, que añade a los PDF escaneados una capa de texto buscable con el motor Tesseract. Aquí verás instalación, hardware, motores OCR locales, errores habituales y alternativas.",
    "metaDescription": "OCRmyPDF: herramienta gratuita que hace buscables tus escaneos en local, mantiene la resolución y a menudo reduce el tamaño. Instalación y límites.",
    "twitterDescription": "OCRmyPDF: herramienta gratuita que hace buscables tus escaneos en local, mantiene la resolución y a menudo reduce el tamaño. Instalación y límites.",
    "audience": "Para quienes archivan escaneos, oficinas y desarrolladores que quieren PDF buscables sin subirlos y conocer los límites.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OCRmyPDF review",
    "targetKeywords": [
      "ocrmypdf español",
      "ocrmypdf descargar",
      "ocrmypdf mac",
      "ocr pdf sin conexión código abierto",
      "es seguro ocrmypdf"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OCRmyPDF hace buscables los PDF escaneados en tu propio equipo, mantiene la resolución exacta de las imágenes y a menudo genera archivos más pequeños que el original, según su [README](https://github.com/ocrmypdf/OCRmyPDF).** Es gratuito; la [página de seguridad](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) indica usarlo con PDF de confianza y muestra cómo aislar archivos ajenos en un contenedor sin red.",
    "quickAnswerTop": {
      "es": {
        "question": "¿OCRmyPDF funciona sin conexión?",
        "answer": "Sí. El reconocimiento corre en local con Tesseract. La instalación y algunos complementos OCR opcionales necesitan red.",
        "bullets": [
          "Mantiene la resolución exacta de las imágenes y a menudo genera archivos más pequeños.",
          "Última versión 17.16.1, del 30 de diciembre de 2026.",
          "Línea de comandos y biblioteca de Python, sin app gráfica propia.",
          "Más de 100 idiomas con paquetes de Tesseract."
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
        "label": "Antes de instalar OCRmyPDF",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es OCRmyPDF?",
        "anchor": "what-is-ocrmypdf"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Pasos de instalación",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Qué hace",
        "anchor": "key-features"
      },
      {
        "label": "Modelos locales y flujo de datos",
        "anchor": "local-and-data"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y precauciones",
        "anchor": "limits"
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
            "text": "OCRmyPDF es una herramienta de código abierto que añade texto a PDF escaneados para buscar y copiar."
          },
          {
            "type": "plain-terms",
            "text": "Le das un escaneo, lee las palabras de cada página y guarda un PDF que se ve igual pero se puede buscar."
          }
        ],
        "items": [
          "Mantiene la resolución exacta de las imágenes y a menudo genera archivos más pequeños.",
          "Salida en PDF/A por defecto y más de 100 idiomas con Tesseract.",
          "Mantenimiento: la versión 17.16.1 es del 30 de diciembre de 2026.",
          "Licencia: MPL 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado OCRmyPDF en la práctica. Esta reseña se basa en el repositorio, la documentación y las incidencias del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar OCRmyPDF",
        "content": "**Aclara estos puntos antes de procesar un archivo entero.**",
        "items": [
          "La [página de seguridad](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) indica usarlo con PDF de confianza: no está pensado para proteger contra malware.",
          "Límites según la [introducción](https://ocrmypdf.readthedocs.io/en/latest/introduction.html): sin escritura a mano, posible texto sin sentido en escaneos malos y sin estructura de títulos ni párrafos.",
          "Documentos firmados: conserva los originales; cualquier cambio permitido rompe la firma.",
          "Alternativas: [Docling](/es/power-local-llm/docling-review) o [MinerU](/es/power-local-llm/mineru-review) si necesitas salida estructurada, [Stirling PDF](/es/power-local-llm/stirling-pdf-review) para interfaz web."
        ]
      },
      "overview": {
        "id": "what-is-ocrmypdf",
        "title": "¿Qué es OCRmyPDF?",
        "content": [
          "**OCRmyPDF es un programa de línea de comandos y una biblioteca de Python.** El código y las versiones están en el [repositorio ocrmypdf/OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF) y la documentación en [ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io).",
          "Conserva las imágenes de página, coloca detrás el texto reconocido y puede girarlas o enderezarlas. La documentación cita además complementos para otros motores."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**La mayoría de sistemas tiene paquete: Homebrew, apt, dnf, Snap o imagen Docker.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Mac",
            "Detalles": "Homebrew: `brew install ocrmypdf`"
          },
          {
            "Opción": "Linux",
            "Detalles": "`apt install ocrmypdf` o el paquete de tu distribución ([guía](https://ocrmypdf.readthedocs.io/en/latest/installation.html))"
          },
          {
            "Opción": "Windows",
            "Detalles": "Requiere Tesseract de 64 bits y uv; se recomienda Ghostscript ([guía](https://ocrmypdf.readthedocs.io/en/latest/installation.html))"
          },
          {
            "Opción": "Docker",
            "Detalles": "`jbarlow83/ocrmypdf-alpine` ([guía Docker](https://ocrmypdf.readthedocs.io/en/latest/docker.html))"
          },
          {
            "Opción": "Sitio web",
            "Detalles": "[ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io)"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "[repositorio en GitHub](https://github.com/ocrmypdf/OCRmyPDF) (MPL 2.0)"
          }
        ],
        "note": "Uso básico: `ocrmypdf input.pdf output.pdf`; añade `-l spa` tras instalar el [paquete de idioma](https://ocrmypdf.readthedocs.io/en/latest/languages.html)."
      },
      "setup": {
        "id": "setup",
        "title": "Pasos de instalación",
        "numberedItems": [
          "Instala: `brew install ocrmypdf` (macOS, Linux), `apt install ocrmypdf` (Debian, Ubuntu) o `dnf install ocrmypdf` (Fedora). En Windows, instala Tesseract y uv con winget y luego `uv tool install ocrmypdf`.",
          "Añade los paquetes de idioma de Tesseract; Homebrew solo trae inglés, así que ejecuta `brew install tesseract-lang`.",
          "Ejecuta `ocrmypdf input.pdf output.pdf`.",
          "Para otro idioma añade `-l`, por ejemplo `-l spa` o `-l eng+spa`.",
          "Abre el resultado y busca una palabra para comprobarlo."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Equipo:** 64 bits; la documentación indica que Windows de 32 bits no es compatible.",
          "**Procesador:** el OCR usa la CPU y todos sus núcleos; `--jobs` los limita.",
          "**Motor OCR:** Tesseract 4.1.1 o posterior.",
          "**Con RapidOCR:** unos 1,2 GB de memoria por proceso, según el cookbook."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Qué hace",
        "content": [
          "**Las funciones siguientes proceden de la documentación.**"
        ],
        "items": [
          "**PDF buscables.** Se añade una capa de texto y la imagen se mantiene.",
          "**Limpieza de páginas.** `--rotate-pages` y `--deskew` corrigen orientación e inclinación.",
          "**Procesamiento en paralelo.** Usa varios núcleos.",
          "**Exportar texto.** `--sidecar` escribe el texto reconocido en un archivo.",
          "**Estimación de calidad.** La versión 17.16.0 informa una precisión estimada y señala páginas dudosas."
        ]
      },
      "privacy": {
        "id": "local-and-data",
        "title": "Modelos locales y flujo de datos",
        "content": [
          "**El reconocimiento ocurre en tu equipo.** La herramienta lee la entrada y escribe la salida; la página de seguridad muestra una ejecución de Docker sin red ni acceso a tus archivos.",
          "Algunos complementos opcionales descargan modelos en el primer uso. Son código Python; instala solo los de confianza.",
          "**Un segundo motor local:** desde la 17.14.0 puedes usar `--ocr-engine rapidocr`, que ejecuta modelos PP-OCR en la CPU; según el proyecto, suele leer mejor que Tesseract los números y las celdas cortas.",
          "No hallamos una política de privacidad del proyecto."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Enderezar y girar al leer.** `ocrmypdf --deskew --rotate-pages input.pdf output.pdf`.",
          "**Obtener también el texto en un archivo.** `ocrmypdf --sidecar output.txt input.pdf output.pdf`.",
          "**Convertir una imagen en PDF buscable.** `ocrmypdf --image-dpi 300 image.png output.pdf`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**«Page already has text».** `--skip-text` deja intactas las páginas con texto y `--redo-ocr` sustituye una capa OCR antigua.",
          "**Falta el paquete de idioma.** Instálalo e indícalo con `-l`, o el resultado empeora.",
          "**PDF cifrado.** OCRmyPDF no lee PDF cifrados; quita antes el cifrado, por ejemplo con qpdf.",
          "**Carpeta tessdata montada a mano.** Tesseract no encuentra entonces el archivo `hocr` o `txt`; usa la instalación por paquete."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Archivos domésticos y de oficina** con muchos escaneos.",
          "**Desarrolladores y administradores** que automatizan lotes o carpetas.",
          "**Usuarios preocupados por la privacidad** que no quieren subir documentos."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y precauciones",
        "items": [
          "**Sin escritura a mano.** Solo texto mecanografiado o impreso.",
          "**No convierte diseños.** No reconstruye títulos ni párrafos.",
          "**Línea de comandos.** Sin app gráfica integrada.",
          "**Aísla los archivos desconocidos.** Usa un contenedor o máquina virtual."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Qué es",
          "Elígelo si"
        ],
        "rows": [
          {
            "Herramienta": "[Docling](/es/power-local-llm/docling-review)",
            "Qué es": "Convierte documentos en texto estructurado para IA",
            "Elígelo si": "necesitas tablas y títulos"
          },
          {
            "Herramienta": "[MinerU](/es/power-local-llm/mineru-review)",
            "Qué es": "Transforma PDF complejos en Markdown o JSON",
            "Elígelo si": "preparas artículos para búsqueda"
          },
          {
            "Herramienta": "[Unstructured](/es/power-local-llm/unstructured-review)",
            "Qué es": "Divide documentos en elementos para RAG",
            "Elígelo si": "alimentas un modelo"
          },
          {
            "Herramienta": "[Stirling PDF](/es/power-local-llm/stirling-pdf-review)",
            "Qué es": "Caja de herramientas PDF web con OCR",
            "Elígelo si": "prefieres el navegador"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es seguro usar OCRmyPDF?",
            "a": "Para tus propios escaneos: se ejecuta en tu equipo y es de código abierto. Su página de seguridad lo limita a PDF de confianza; aísla los demás en un contenedor o máquina virtual."
          },
          {
            "q": "¿OCRmyPDF es gratis?",
            "a": "Sí, es de código abierto bajo MPL 2.0."
          },
          {
            "q": "¿Lee escritura a mano?",
            "a": "No. La documentación indica que Tesseract no la reconoce."
          },
          {
            "q": "¿Cambia mi original?",
            "a": "Escribe en la ruta de salida indicada. Conserva el original, sobre todo si está firmado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "OCRmyPDF es una herramienta específica y mantenida para hacer buscables los escaneos sin nube. Sus límites son claros: sin escritura a mano, sin estructura y sin protección contra PDF hostiles. Úsalo con tus escaneos, aísla los archivos desconocidos y revisa las páginas importantes."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Documentación](https://ocrmypdf.readthedocs.io) — sitio oficial, leído el 1 de enero de 2027.",
          "[Seguridad PDF](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) — confianza y aislamiento.",
          "[Introducción](https://ocrmypdf.readthedocs.io/en/latest/introduction.html) — funciones y límites.",
          "[Versión 17.16.1](https://github.com/ocrmypdf/OCRmyPDF/releases/tag/v17.16.1) — 30 de diciembre de 2026.",
          "[Instalación](https://ocrmypdf.readthedocs.io/en/latest/installation.html) — paquetes por sistema.",
          "[Cookbook](https://ocrmypdf.readthedocs.io/en/latest/cookbook.html)",
          "[Errors](https://ocrmypdf.readthedocs.io/en/latest/errors.html)",
          "[README](https://github.com/ocrmypdf/OCRmyPDF)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Docling](/es/power-local-llm/docling-review) — Convierte documentos en texto estructurado para IA",
          "[MinerU](/es/power-local-llm/mineru-review) — Transforma PDF complejos en Markdown o JSON",
          "[Unstructured](/es/power-local-llm/unstructured-review) — Divide documentos en elementos para RAG",
          "[Stirling PDF](/es/power-local-llm/stirling-pdf-review) — Caja de herramientas PDF web con OCR",
          "[Directorio de apps de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "RAG & Document Chat",
    "title": "OCRmyPDF Review: PDFs pesquisáveis e muitas vezes menores",
    "seoTitle": "OCRmyPDF Review: PDFs pesquisáveis e muitas vezes menores",
    "intro": "O OCRmyPDF é uma ferramenta gratuita de linha de comando, sob licença MPL-2.0, que adiciona a PDFs digitalizados uma camada de texto pesquisável com o motor Tesseract. Aqui estão instalação, hardware, motores de OCR locais, erros comuns e alternativas.",
    "metaDescription": "OCRmyPDF: ferramenta gratuita que torna seus scans pesquisáveis no seu computador, mantém a resolução e muitas vezes reduz o arquivo. Instalação e limites.",
    "twitterDescription": "OCRmyPDF: ferramenta gratuita que torna seus scans pesquisáveis no seu computador, mantém a resolução e muitas vezes reduz o arquivo. Instalação e limites.",
    "audience": "Para quem arquiva digitalizações, escritórios e desenvolvedores que querem PDFs pesquisáveis sem envio online e conhecer os limites.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OCRmyPDF review",
    "targetKeywords": [
      "ocrmypdf português",
      "ocrmypdf baixar",
      "ocrmypdf mac",
      "ocr pdf offline código aberto",
      "ocrmypdf é seguro"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O OCRmyPDF torna PDFs digitalizados pesquisáveis na sua máquina, mantém a resolução exata das imagens e muitas vezes gera arquivos menores que o original, segundo o [README](https://github.com/ocrmypdf/OCRmyPDF).** É gratuito; a [página de segurança](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) orienta usá-lo em PDFs confiáveis e mostra como isolar arquivos de terceiros em um contêiner sem rede.",
    "quickAnswerTop": {
      "pt": {
        "question": "O OCRmyPDF funciona offline?",
        "answer": "Sim. O reconhecimento roda localmente com o Tesseract. A instalação e alguns plugins opcionais exigem conexão.",
        "bullets": [
          "Mantém a resolução exata das imagens e muitas vezes gera arquivos menores.",
          "Versão mais recente 17.16.1, de 30 de dezembro de 2026.",
          "Linha de comando e biblioteca Python, sem app gráfico próprio.",
          "Mais de 100 idiomas com pacotes do Tesseract."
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
        "label": "Antes de instalar o OCRmyPDF",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o OCRmyPDF?",
        "anchor": "what-is-ocrmypdf"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Passos de configuração",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "O que faz",
        "anchor": "key-features"
      },
      {
        "label": "Modelos locais e fluxo de dados",
        "anchor": "local-and-data"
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
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e cuidados",
        "anchor": "limits"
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
            "text": "O OCRmyPDF é uma ferramenta de código aberto que adiciona texto a PDFs digitalizados para buscar e copiar."
          },
          {
            "type": "plain-terms",
            "text": "Você entrega uma digitalização, ele lê as palavras de cada página e salva um PDF igual à vista, mas pesquisável."
          }
        ],
        "items": [
          "Mantém a resolução exata das imagens e muitas vezes gera arquivos menores.",
          "Saída em PDF/A por padrão e mais de 100 idiomas com o Tesseract.",
          "Manutenção: a versão 17.16.1 é de 30 de dezembro de 2026.",
          "Licença: MPL 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o OCRmyPDF na prática. Esta análise se baseia no repositório, na documentação e nas issues do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o OCRmyPDF",
        "content": "**Resolva estes pontos antes de processar um acervo inteiro.**",
        "items": [
          "A [página de segurança](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) orienta usá-lo em PDFs confiáveis: ele não foi feito para proteger contra malware.",
          "Limites segundo a [introdução](https://ocrmypdf.readthedocs.io/en/latest/introduction.html): sem manuscrito, possível texto sem sentido em digitalizações ruins e sem estrutura de títulos ou parágrafos.",
          "Documentos assinados: guarde os originais; qualquer mudança permitida quebra a assinatura.",
          "Alternativas: [Docling](/pt/power-local-llm/docling-review) ou [MinerU](/pt/power-local-llm/mineru-review) para saída estruturada, [Stirling PDF](/pt/power-local-llm/stirling-pdf-review) para interface web."
        ]
      },
      "overview": {
        "id": "what-is-ocrmypdf",
        "title": "O que é o OCRmyPDF?",
        "content": [
          "**O OCRmyPDF é um programa de linha de comando e uma biblioteca Python.** Código e versões estão no [repositório ocrmypdf/OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF) e a documentação em [ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io).",
          "Ele mantém as imagens das páginas, põe o texto reconhecido atrás e pode girar e alinhar. A documentação também cita plugins para outros motores."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**A maioria dos sistemas tem pacote: Homebrew, apt, dnf, Snap ou imagem Docker.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Mac",
            "Detalhes": "Homebrew: `brew install ocrmypdf`"
          },
          {
            "Opção": "Linux",
            "Detalhes": "`apt install ocrmypdf` ou o pacote da distribuição ([guia](https://ocrmypdf.readthedocs.io/en/latest/installation.html))"
          },
          {
            "Opção": "Windows",
            "Detalhes": "Exige Tesseract 64 bits e uv; Ghostscript recomendado ([guia](https://ocrmypdf.readthedocs.io/en/latest/installation.html))"
          },
          {
            "Opção": "Docker",
            "Detalhes": "`jbarlow83/ocrmypdf-alpine` ([guia Docker](https://ocrmypdf.readthedocs.io/en/latest/docker.html))"
          },
          {
            "Opção": "Site",
            "Detalhes": "[ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io)"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "[repositório no GitHub](https://github.com/ocrmypdf/OCRmyPDF) (MPL 2.0)"
          }
        ],
        "note": "Uso básico: `ocrmypdf input.pdf output.pdf`; acrescente `-l por` após instalar o [pacote de idioma](https://ocrmypdf.readthedocs.io/en/latest/languages.html)."
      },
      "setup": {
        "id": "setup",
        "title": "Passos de configuração",
        "numberedItems": [
          "Instale: `brew install ocrmypdf` (macOS, Linux), `apt install ocrmypdf` (Debian, Ubuntu) ou `dnf install ocrmypdf` (Fedora). No Windows, instale Tesseract e uv com o winget e depois `uv tool install ocrmypdf`.",
          "Adicione os pacotes de idioma do Tesseract; o Homebrew traz só inglês, então rode `brew install tesseract-lang`.",
          "Execute `ocrmypdf input.pdf output.pdf`.",
          "Para outro idioma, use `-l`, por exemplo `-l por` ou `-l eng+por`.",
          "Abra o resultado e procure uma palavra para conferir."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Computador:** 64 bits; a documentação informa que o Windows 32 bits não é suportado.",
          "**Processador:** o OCR roda na CPU e usa todos os núcleos; `--jobs` limita.",
          "**Motor de OCR:** Tesseract 4.1.1 ou mais recente.",
          "**Com o RapidOCR:** cerca de 1,2 GB de memória por processo, segundo o cookbook."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "O que faz",
        "content": [
          "**As funções abaixo vêm da documentação.**"
        ],
        "items": [
          "**PDFs pesquisáveis.** Uma camada de texto é adicionada e a imagem permanece.",
          "**Ajuste de páginas.** `--rotate-pages` e `--deskew` corrigem orientação e inclinação.",
          "**Processamento paralelo.** Usa vários núcleos.",
          "**Exportação de texto.** `--sidecar` grava o texto reconhecido num arquivo.",
          "**Estimativa de qualidade.** A versão 17.16.0 informa uma precisão estimada e aponta páginas duvidosas."
        ]
      },
      "privacy": {
        "id": "local-and-data",
        "title": "Modelos locais e fluxo de dados",
        "content": [
          "**O reconhecimento acontece no seu computador.** A ferramenta lê a entrada e grava a saída; a página de segurança mostra um comando Docker sem rede nem acesso aos seus arquivos.",
          "Alguns plugins opcionais baixam modelos no primeiro uso. São código Python; instale só os confiáveis.",
          "**Um segundo motor local:** desde a 17.14.0 há `--ocr-engine rapidocr`, que roda modelos PP-OCR na CPU; segundo o projeto, costuma ler números e células curtas melhor que o Tesseract.",
          "Não encontramos uma política de privacidade do projeto."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Endireitar e girar durante a leitura.** `ocrmypdf --deskew --rotate-pages input.pdf output.pdf`.",
          "**Obter também o texto em arquivo.** `ocrmypdf --sidecar output.txt input.pdf output.pdf`.",
          "**Transformar uma imagem em PDF pesquisável.** `ocrmypdf --image-dpi 300 image.png output.pdf`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**\"Page already has text\".** `--skip-text` mantém as páginas com texto e `--redo-ocr` substitui uma camada de OCR antiga.",
          "**Pacote de idioma ausente.** Instale-o e informe com `-l`, senão o resultado piora.",
          "**PDF criptografado.** O OCRmyPDF não lê PDFs criptografados; remova antes a criptografia, por exemplo com o qpdf.",
          "**Pasta tessdata montada à mão.** O Tesseract não acha o arquivo `hocr` ou `txt`; use a instalação por pacote."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Arquivos domésticos e de escritório** com muitas digitalizações.",
          "**Desenvolvedores e administradores** que automatizam lotes ou pastas.",
          "**Quem se preocupa com privacidade** e não quer enviar documentos."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e cuidados",
        "items": [
          "**Sem manuscrito.** Só texto digitado ou impresso.",
          "**Não converte layout.** Não reconstrói títulos nem parágrafos.",
          "**Linha de comando.** Sem app gráfico embutido.",
          "**Isole arquivos desconhecidos.** Use contêiner ou máquina virtual."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "O que é",
          "Escolha se"
        ],
        "rows": [
          {
            "Ferramenta": "[Docling](/pt/power-local-llm/docling-review)",
            "O que é": "Converte documentos em texto estruturado para IA",
            "Escolha se": "precisa de tabelas e títulos"
          },
          {
            "Ferramenta": "[MinerU](/pt/power-local-llm/mineru-review)",
            "O que é": "Transforma PDFs complexos em Markdown ou JSON",
            "Escolha se": "prepara artigos para busca"
          },
          {
            "Ferramenta": "[Unstructured](/pt/power-local-llm/unstructured-review)",
            "O que é": "Divide documentos em elementos para RAG",
            "Escolha se": "alimenta um modelo"
          },
          {
            "Ferramenta": "[Stirling PDF](/pt/power-local-llm/stirling-pdf-review)",
            "O que é": "Kit de ferramentas PDF na web com OCR",
            "Escolha se": "prefere o navegador"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "É seguro usar o OCRmyPDF?",
            "a": "Para os seus próprios scans: ele roda na sua máquina e tem código aberto. A página de segurança o limita a PDFs confiáveis; isole os demais em um contêiner ou máquina virtual."
          },
          {
            "q": "O OCRmyPDF é gratuito?",
            "a": "Sim, é de código aberto sob MPL 2.0."
          },
          {
            "q": "Ele lê manuscritos?",
            "a": "Não. A documentação diz que o Tesseract não os reconhece."
          },
          {
            "q": "Meu original é alterado?",
            "a": "Ele grava no caminho de saída indicado. Guarde o original, principalmente se assinado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O OCRmyPDF é uma ferramenta focada e mantida para tornar digitalizações pesquisáveis sem nuvem. Os limites são claros: sem manuscrito, sem estrutura e sem proteção contra PDFs hostis. Use com suas digitalizações, isole arquivos desconhecidos e confira páginas importantes."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Documentação](https://ocrmypdf.readthedocs.io) — site oficial, lido em 1º de janeiro de 2027.",
          "[Segurança de PDF](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) — confiança e isolamento.",
          "[Introdução](https://ocrmypdf.readthedocs.io/en/latest/introduction.html) — funções e limites.",
          "[Versão 17.16.1](https://github.com/ocrmypdf/OCRmyPDF/releases/tag/v17.16.1) — 30 de dezembro de 2026.",
          "[Instalação](https://ocrmypdf.readthedocs.io/en/latest/installation.html) — pacotes por sistema.",
          "[Cookbook](https://ocrmypdf.readthedocs.io/en/latest/cookbook.html)",
          "[Errors](https://ocrmypdf.readthedocs.io/en/latest/errors.html)",
          "[README](https://github.com/ocrmypdf/OCRmyPDF)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Docling](/pt/power-local-llm/docling-review) — Converte documentos em texto estruturado para IA",
          "[MinerU](/pt/power-local-llm/mineru-review) — Transforma PDFs complexos em Markdown ou JSON",
          "[Unstructured](/pt/power-local-llm/unstructured-review) — Divide documentos em elementos para RAG",
          "[Stirling PDF](/pt/power-local-llm/stirling-pdf-review) — Kit de ferramentas PDF na web com OCR",
          "[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "RAG & Document Chat",
    "title": "OCRmyPDFレビュー：検索可能で軽くなることも",
    "seoTitle": "OCRmyPDFレビュー：検索可能で軽くなることも",
    "intro": "OCRmyPDFはOCRエンジンTesseractを使い、スキャンしたPDFに検索できるテキスト層を加えるMPL 2.0の無料コマンドラインツールです。導入、ハードウェア、ローカルのOCRエンジン、よくあるエラー、代替ツールを紹介します。",
    "metaDescription": "OCRmyPDFはスキャンPDFを手元で検索可能にする無料ツール。画像の解像度を保ち、ファイルが小さくなることも多いです。導入手順、言語パック、よくあるエラーと制限を解説します。",
    "twitterDescription": "OCRmyPDFはスキャンPDFを手元で検索可能にする無料ツール。画像の解像度を保ち、ファイルが小さくなることも多いです。導入手順、言語パック、よくあるエラーと制限を解説します。",
    "audience": "スキャンを保管する方、アップロードせずに検索可能なPDFが欲しい事務所や開発者で、限界も知りたい方向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OCRmyPDF review",
    "targetKeywords": [
      "ocrmypdf 使い方",
      "ocrmypdf ダウンロード",
      "ocrmypdf mac",
      "pdf ocr オフライン",
      "ocrmypdf 安全"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**[README](https://github.com/ocrmypdf/OCRmyPDF)によると、OCRmyPDFはスキャンPDFを手元で検索可能にし、画像の解像度をそのまま保ち、元より小さいファイルになることもよくあります。** 無料です。[セキュリティのページ](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html)は信頼できるPDFに使うよう求め、出所の分からないファイルはネットワークを切ったコンテナで分離する方法を示しています。",
    "quickAnswerTop": {
      "ja": {
        "question": "オフラインで使えますか？",
        "answer": "使えます。認識はTesseractでローカル実行します。インストールと一部の任意OCRプラグインには通信が必要です。",
        "bullets": [
          "元画像の解像度を保ち、ファイルが小さくなることもよくあります。",
          "最新版は17.16.1（2026年12月30日）です。",
          "コマンドラインとPythonライブラリで、専用の画面アプリはありません。",
          "Tesseractの言語パックで100以上の言語に対応します。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "OCRmyPDFをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "OCRmyPDFとは",
        "anchor": "what-is-ocrmypdf"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "セットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "できること",
        "anchor": "key-features"
      },
      {
        "label": "ローカルモデルとデータの流れ",
        "anchor": "local-and-data"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "制限と注意点",
        "anchor": "limits"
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
            "text": "OCRmyPDFはスキャンPDFにテキスト層を加え、検索やコピーを可能にするオープンソースツールです。"
          },
          {
            "type": "plain-terms",
            "text": "スキャンを渡すと各ページの文字を読み取り、見た目が同じで検索できるPDFを保存します。"
          }
        ],
        "items": [
          "元画像の解像度を保ち、ファイルが小さくなることもよくあります。",
          "標準でPDF/Aを出力し、Tesseractで100以上の言語に対応します。",
          "保守状況：17.16.1は2026年12月30日公開です。",
          "ライセンス：MPL 2.0。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはOCRmyPDFを実機で試していません。本レビューはプロジェクトのリポジトリ、文書、Issueに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OCRmyPDFをインストールする前に",
        "content": "**アーカイブ全体を処理する前に次の点を確認してください。**",
        "items": [
          "[セキュリティのページ](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html)は信頼できるPDFに使うよう求めています。マルウェア対策の設計ではありません。",
          "[概要](https://ocrmypdf.readthedocs.io/en/latest/introduction.html)にある限界：手書き非対応、質の悪いスキャンでは意味不明な文字列、見出しや段落の構造は作りません。",
          "署名付き文書：原本を残してください。変更を許可すると署名は無効になります。",
          "代替：構造化出力なら[Docling](/ja/power-local-llm/docling-review)や[MinerU](/ja/power-local-llm/mineru-review)、Web画面なら[Stirling PDF](/ja/power-local-llm/stirling-pdf-review)。"
        ]
      },
      "overview": {
        "id": "what-is-ocrmypdf",
        "title": "OCRmyPDFとは",
        "content": [
          "**OCRmyPDFはコマンドラインプログラム兼Pythonライブラリです。** コードとリリースは[ocrmypdf/OCRmyPDFリポジトリ](https://github.com/ocrmypdf/OCRmyPDF)、文書は[ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io)にあります。",
          "ページ画像はそのまま、認識した文字を背面に置きます。回転と傾き補正もできます。他のOCRエンジン用プラグインも文書に記載されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**多くの環境にパッケージがあります：Homebrew、apt、dnf、Snap、Dockerイメージ。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Mac",
            "内容": "Homebrew：`brew install ocrmypdf`"
          },
          {
            "項目": "Linux",
            "内容": "`apt install ocrmypdf`か各ディストリのパッケージ（[手順](https://ocrmypdf.readthedocs.io/en/latest/installation.html)）"
          },
          {
            "項目": "Windows",
            "内容": "64ビット版Tesseractとuvが必要。Ghostscriptは推奨（[手順](https://ocrmypdf.readthedocs.io/en/latest/installation.html)）"
          },
          {
            "項目": "Docker",
            "内容": "`jbarlow83/ocrmypdf-alpine`（[Docker手順](https://ocrmypdf.readthedocs.io/en/latest/docker.html)）"
          },
          {
            "項目": "公式サイト",
            "内容": "[ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHubリポジトリ](https://github.com/ocrmypdf/OCRmyPDF)（MPL 2.0）"
          }
        ],
        "note": "基本は`ocrmypdf input.pdf output.pdf`です。日本語は[言語パック](https://ocrmypdf.readthedocs.io/en/latest/languages.html)を入れてから`-l jpn`を付けます。"
      },
      "setup": {
        "id": "setup",
        "title": "セットアップ手順",
        "numberedItems": [
          "インストールします：`brew install ocrmypdf`（macOS、Linux）、`apt install ocrmypdf`（Debian、Ubuntu）、`dnf install ocrmypdf`（Fedora）。Windowsはwingetで Tesseract と uv を入れてから `uv tool install ocrmypdf` を実行します。",
          "必要なTesseract言語パックを追加します。Homebrew版は英語のみなので `brew install tesseract-lang` を実行します。",
          "`ocrmypdf input.pdf output.pdf` を実行します。",
          "日本語なら `-l jpn`、併用は `-l jpn+eng` のように指定します。",
          "出力を開き、単語を検索して結果を確認します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "items": [
          "**パソコン：** 64ビット。文書によると32ビット版Windowsは非対応です。",
          "**プロセッサ：** OCRはCPUで動き全コアを使います。`--jobs` で制限できます。",
          "**OCRエンジン：** Tesseract 4.1.1以降。",
          "**RapidOCRを使う場合：** 公式クックブックによると、1プロセスあたり約1.2GBのメモリを使います。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "できること",
        "content": [
          "**次の機能は公式文書に記載されたものです。**"
        ],
        "items": [
          "**検索可能なPDF。** ページ画像を残したまま文字層を追加します。",
          "**ページ補正。** `--rotate-pages`と`--deskew`で向きと傾きを直します。",
          "**並列処理。** 複数のCPUコアを使います。",
          "**テキスト出力。** `--sidecar`で認識文字をファイルに書き出します。",
          "**品質の推定。** 17.16.0から推定精度と疑わしいページを表示します。"
        ]
      },
      "privacy": {
        "id": "local-and-data",
        "title": "ローカルモデルとデータの流れ",
        "content": [
          "**認識は手元の端末で行われます。** 入力を読み出力を書くツールで、ネットワークもファイルアクセスもないDocker実行例がセキュリティのページにあります。",
          "一部の任意プラグインは初回にモデルをダウンロードします。プラグインはPythonコードなので信頼できるものだけを使ってください。",
          "**第2のローカルエンジン：** 17.14.0以降は `--ocr-engine rapidocr` を選べ、PP-OCRモデルをCPUで実行します。プロジェクトによると、数字や短い表のセルはTesseractより正確なことが多いです。",
          "プロジェクトのプライバシーポリシーは見つかりませんでした。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**傾きと向きを直して読み取る。** `ocrmypdf --deskew --rotate-pages input.pdf output.pdf`。",
          "**テキストもファイルに保存。** `ocrmypdf --sidecar output.txt input.pdf output.pdf`。",
          "**画像1枚を検索可能なPDFに。** `ocrmypdf --image-dpi 300 image.png output.pdf`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**「Page already has text」。** `--skip-text` は文字のあるページをそのままにし、`--redo-ocr` は古いOCR層を置き換えます。",
          "**言語パックがない。** インストールして `-l` で指定しないと精度が落ちます。",
          "**暗号化されたPDF。** OCRmyPDFは読めません。先にqpdfなどで暗号化を解除します。",
          "**手作業で作ったtessdataフォルダ。** `hocr` や `txt` の設定ファイルが開けなくなります。パッケージ版を使ってください。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**大量のスキャンを持つ家庭や事務所。**",
          "**一括処理やフォルダ監視を作る開発者や管理者。**",
          "**書類をアップロードしたくない方。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制限と注意点",
        "items": [
          "**手書きは非対応です。** 印字や活字のみです。",
          "**レイアウト変換ではありません。** 見出しや段落は再構築しません。",
          "**コマンドライン操作です。** 画面アプリは内蔵されていません。",
          "**不明なファイルは分離してください。** コンテナや仮想マシンを使います。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "ツール",
          "概要",
          "選ぶ場面"
        ],
        "rows": [
          {
            "ツール": "[Docling](/ja/power-local-llm/docling-review)",
            "概要": "文書を構造化テキストに変換",
            "選ぶ場面": "表や見出しが必要"
          },
          {
            "ツール": "[MinerU](/ja/power-local-llm/mineru-review)",
            "概要": "複雑なPDFをMarkdownやJSONに変換",
            "選ぶ場面": "論文を検索用に整える"
          },
          {
            "ツール": "[Unstructured](/ja/power-local-llm/unstructured-review)",
            "概要": "文書を要素に分割してRAG向けに",
            "選ぶ場面": "言語モデルに読ませる"
          },
          {
            "ツール": "[Stirling PDF](/ja/power-local-llm/stirling-pdf-review)",
            "概要": "OCRも備えたWeb版PDFツール",
            "選ぶ場面": "ブラウザで操作したい"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OCRmyPDFは安全ですか？",
            "a": "自分のスキャンなら、手元で動くオープンソースです。公式のセキュリティページは信頼できるPDFだけに使うよう求めています。それ以外はコンテナや仮想マシンで分離してください。"
          },
          {
            "q": "無料ですか？",
            "a": "はい。MPL 2.0のオープンソースです。"
          },
          {
            "q": "手書きは読めますか？",
            "a": "読めません。Tesseractは手書き認識に対応していないと文書にあります。"
          },
          {
            "q": "原本は変わりますか？",
            "a": "指定した出力先に書き出します。署名付き文書は特に原本を残してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "OCRmyPDFはクラウドなしでスキャンを検索可能にする、保守が続く専門ツールです。手書き、文書構造、悪意あるPDFへの防御はできません。自分のスキャンに使い、出所不明のファイルは分離し、重要なページは確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[ドキュメント](https://ocrmypdf.readthedocs.io)：公式サイト。2027年1月1日確認。",
          "[PDFのセキュリティ](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html)：信頼と分離。",
          "[概要](https://ocrmypdf.readthedocs.io/en/latest/introduction.html)：機能と限界。",
          "[リリース17.16.1](https://github.com/ocrmypdf/OCRmyPDF/releases/tag/v17.16.1)：2026年12月30日。",
          "[インストール](https://ocrmypdf.readthedocs.io/en/latest/installation.html)：環境別パッケージ。",
          "[Cookbook](https://ocrmypdf.readthedocs.io/en/latest/cookbook.html)",
          "[Errors](https://ocrmypdf.readthedocs.io/en/latest/errors.html)",
          "[README](https://github.com/ocrmypdf/OCRmyPDF)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Docling](/ja/power-local-llm/docling-review) — 文書を構造化テキストに変換",
          "[MinerU](/ja/power-local-llm/mineru-review) — 複雑なPDFをMarkdownやJSONに変換",
          "[Unstructured](/ja/power-local-llm/unstructured-review) — 文書を要素に分割してRAG向けに",
          "[Stirling PDF](/ja/power-local-llm/stirling-pdf-review) — OCRも備えたWeb版PDFツール",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "theme": "RAG & Document Chat",
    "title": "OCRmyPDF 评测：扫描件可搜索，文件常更小",
    "seoTitle": "OCRmyPDF 评测：扫描件可搜索，文件常更小",
    "intro": "OCRmyPDF 是采用 MPL 2.0 许可的免费命令行工具，用 Tesseract OCR 引擎为扫描 PDF 添加可搜索文字层。本文介绍安装、硬件、本地 OCR 引擎、常见错误和替代工具。",
    "metaDescription": "OCRmyPDF 是免费工具，在本机让扫描 PDF 可搜索，保留图像分辨率，生成的文件常常比原文件更小。本文介绍各系统安装方法、语言包、常见错误、局限和替代工具。",
    "twitterDescription": "OCRmyPDF 是免费工具，在本机让扫描 PDF 可搜索，保留图像分辨率，生成的文件常常比原文件更小。本文介绍各系统安装方法、语言包、常见错误、局限和替代工具。",
    "audience": "归档扫描件的用户，以及希望不上传文件就得到可搜索 PDF、并想了解限制的办公室和开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OCRmyPDF review",
    "targetKeywords": [
      "ocrmypdf 教程",
      "ocrmypdf 下载",
      "ocrmypdf mac",
      "离线 pdf ocr 开源",
      "ocrmypdf 安全吗"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据其 [README](https://github.com/ocrmypdf/OCRmyPDF)，OCRmyPDF 在本机让扫描 PDF 可搜索，保留图像的原始分辨率，生成的文件常常比输入更小。** 它是免费软件；[安全页面](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html)要求只处理可信的 PDF，并演示如何用无网络的容器隔离来历不明的文件。",
    "quickAnswerTop": {
      "zh": {
        "question": "OCRmyPDF 能离线使用吗？",
        "answer": "可以。识别用 Tesseract 在本地完成；安装和部分可选 OCR 插件需要联网。",
        "bullets": [
          "保留原图分辨率，生成的文件常常更小。",
          "最新版本 17.16.1，发布于 2026年12月30日。",
          "提供命令行和 Python 库，没有自带图形界面。",
          "通过 Tesseract 语言包支持 100 多种语言。"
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
        "label": "安装 OCRmyPDF 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "OCRmyPDF 是什么？",
        "anchor": "what-is-ocrmypdf"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "设置步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "本地模型与数据流向",
        "anchor": "local-and-data"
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
        "label": "适合谁使用",
        "anchor": "who-should-use"
      },
      {
        "label": "限制与注意事项",
        "anchor": "limits"
      },
      {
        "label": "同类产品与替代方案",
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
        "label": "资料来源",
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
            "text": "OCRmyPDF 是为扫描版 PDF 添加文本层、便于搜索和复制的开源工具。"
          },
          {
            "type": "plain-terms",
            "text": "给它一个扫描件，它读取每页文字，保存外观相同但可搜索的新 PDF。"
          }
        ],
        "items": [
          "保留原图分辨率，生成的文件常常更小。",
          "默认输出 PDF/A，经 Tesseract 支持 100 多种语言。",
          "维护情况：17.16.1 版发布于 2026年12月30日。",
          "许可证：MPL 2.0。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 OCRmyPDF 进行实测。本评测依据该项目的代码仓库、文档和问题追踪。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 OCRmyPDF 之前",
        "content": "**处理整个归档之前，先确认以下几点。**",
        "items": [
          "[安全页面](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html)要求只处理可信的 PDF；它并非用于防范恶意软件。",
          "[简介](https://ocrmypdf.readthedocs.io/en/latest/introduction.html)列出的限制：不识别手写，扫描质量差时可能输出乱码，不生成标题和段落结构。",
          "签名文件：保留原件，允许修改就会使签名失效。",
          "替代选择：需要结构化输出可看 [Docling](/zh/power-local-llm/docling-review) 或 [MinerU](/zh/power-local-llm/mineru-review)，想要网页界面可看 [Stirling PDF](/zh/power-local-llm/stirling-pdf-review)。"
        ]
      },
      "overview": {
        "id": "what-is-ocrmypdf",
        "title": "OCRmyPDF 是什么？",
        "content": [
          "**OCRmyPDF 是命令行程序和 Python 库。** 代码与版本在[ocrmypdf/OCRmyPDF 仓库](https://github.com/ocrmypdf/OCRmyPDF)，文档在 [ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io)。",
          "保留页面图像，把识别出的文字放在其后，还能旋转和校正页面。文档还列出用于其他 OCR 引擎的插件。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**大多数系统都有安装包：Homebrew、apt、dnf、Snap 或 Docker 镜像。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Mac",
            "说明": "Homebrew：`brew install ocrmypdf`"
          },
          {
            "项目": "Linux",
            "说明": "`apt install ocrmypdf` 或发行版软件包（[指南](https://ocrmypdf.readthedocs.io/en/latest/installation.html)）"
          },
          {
            "项目": "Windows",
            "说明": "需要 64 位 Tesseract 和 uv；建议安装 Ghostscript（[指南](https://ocrmypdf.readthedocs.io/en/latest/installation.html)）"
          },
          {
            "项目": "Docker",
            "说明": "`jbarlow83/ocrmypdf-alpine`（[Docker 指南](https://ocrmypdf.readthedocs.io/en/latest/docker.html)）"
          },
          {
            "项目": "官网",
            "说明": "[ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io)"
          },
          {
            "项目": "源代码",
            "说明": "[GitHub 仓库](https://github.com/ocrmypdf/OCRmyPDF)（MPL 2.0）"
          }
        ],
        "note": "基本用法是 `ocrmypdf input.pdf output.pdf`；中文需安装[语言包](https://ocrmypdf.readthedocs.io/en/latest/languages.html)后加 `-l chi_sim`。"
      },
      "setup": {
        "id": "setup",
        "title": "设置步骤",
        "numberedItems": [
          "安装：`brew install ocrmypdf`（macOS、Linux）、`apt install ocrmypdf`（Debian、Ubuntu）或 `dnf install ocrmypdf`（Fedora）。Windows 上先用 winget 安装 Tesseract 和 uv，再运行 `uv tool install ocrmypdf`。",
          "添加所需的 Tesseract 语言包；Homebrew 版只含英语，请运行 `brew install tesseract-lang`。",
          "运行 `ocrmypdf input.pdf output.pdf`。",
          "其他语言用 `-l` 指定，例如 `-l chi_sim` 或 `-l chi_sim+eng`。",
          "打开输出文件搜索一个词，确认结果。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**电脑：** 64 位；文档说明不支持 32 位 Windows。",
          "**处理器：** OCR 在 CPU 上运行并使用全部核心，可用 `--jobs` 限制。",
          "**OCR 引擎：** Tesseract 4.1.1 或更高版本。",
          "**使用 RapidOCR 时：** 据 cookbook，每个进程约占 1.2 GB 内存。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下功能来自官方文档。**"
        ],
        "items": [
          "**可搜索 PDF。** 添加文本层并保留页面图像。",
          "**页面整理。** `--rotate-pages` 和 `--deskew` 校正方向与倾斜。",
          "**并行处理。** 使用多个 CPU 核心。",
          "**导出文本。** `--sidecar` 把识别文字写入文件。",
          "**质量估计。** 17.16.0 起给出估计准确率并指出可疑页面。"
        ]
      },
      "privacy": {
        "id": "local-and-data",
        "title": "本地模型与数据流向",
        "content": [
          "**识别在你的电脑上进行。** 工具读取输入、写出结果；安全说明给出了无网络且不访问你文件的 Docker 运行示例。",
          "部分可选插件首次使用时下载模型。插件是 Python 代码，只安装可信来源的。",
          "**第二个本地引擎：** 自 17.14.0 起可用 `--ocr-engine rapidocr`，在 CPU 上运行 PP-OCR 模型；项目称其对数字和表格短单元格常常比 Tesseract 读得更准。",
          "我们未找到该项目的隐私政策页面。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**识别时纠偏并旋转。** `ocrmypdf --deskew --rotate-pages input.pdf output.pdf`。",
          "**同时导出文本文件。** `ocrmypdf --sidecar output.txt input.pdf output.pdf`。",
          "**把单张图片转为可搜索 PDF。** `ocrmypdf --image-dpi 300 image.png output.pdf`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**“Page already has text”。** `--skip-text` 保留已有文字的页面，`--redo-ocr` 替换旧的 OCR 层。",
          "**缺少语言包。** 安装后用 `-l` 指定，否则识别效果变差。",
          "**加密的输入文件。** OCRmyPDF 不读取加密 PDF，请先用 qpdf 等工具解除加密。",
          "**手工拼装的 tessdata 文件夹。** Tesseract 会打不开 `hocr` 或 `txt` 配置文件，请使用软件包安装。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁使用",
        "items": [
          "**有大量扫描件的家庭和办公室。**",
          "**搭建批处理或文件夹流程的开发者和管理员。**",
          "**不愿上传文件的用户。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "限制与注意事项",
        "items": [
          "**不识别手写。** 仅限打印或印刷文字。",
          "**不是版面转换器。** 不重建标题和段落。",
          "**命令行操作。** 没有内置图形应用。",
          "**陌生文件要隔离。** 使用容器或虚拟机。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "工具",
          "定位",
          "适用场景"
        ],
        "rows": [
          {
            "工具": "[Docling](/zh/power-local-llm/docling-review)",
            "定位": "把文档转成结构化文本用于 AI 流程",
            "适用场景": "需要表格和标题"
          },
          {
            "工具": "[MinerU](/zh/power-local-llm/mineru-review)",
            "定位": "把复杂 PDF 转成 Markdown 或 JSON",
            "适用场景": "为检索处理论文"
          },
          {
            "工具": "[Unstructured](/zh/power-local-llm/unstructured-review)",
            "定位": "把文档切分为 RAG 元素",
            "适用场景": "给语言模型提供材料"
          },
          {
            "工具": "[Stirling PDF](/zh/power-local-llm/stirling-pdf-review)",
            "定位": "带 OCR 的网页版 PDF 工具箱",
            "适用场景": "偏好浏览器界面"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OCRmyPDF 安全吗？",
            "a": "处理自己的扫描件时，它在本机运行且开源。其安全页面要求只处理可信的 PDF；其他文件请在容器或虚拟机中隔离处理。"
          },
          {
            "q": "OCRmyPDF 免费吗？",
            "a": "是的，MPL 2.0 开源。"
          },
          {
            "q": "能识别手写吗？",
            "a": "不能。文档说明 Tesseract 无法识别手写。"
          },
          {
            "q": "会改动原件吗？",
            "a": "结果写到你指定的输出路径。签名文件务必保留原件。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "OCRmyPDF 是一款持续维护、专注让扫描件可搜索且无需云服务的工具。限制很明确：不识别手写、不还原结构、不防恶意 PDF。用于自己的扫描件，陌生文件请隔离，重要页面要核对。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[官方文档](https://ocrmypdf.readthedocs.io)：2027 年 1 月 1 日读取。",
          "[PDF 安全](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html)：信任与隔离。",
          "[简介](https://ocrmypdf.readthedocs.io/en/latest/introduction.html)：功能与限制。",
          "[17.16.1 版本](https://github.com/ocrmypdf/OCRmyPDF/releases/tag/v17.16.1)：2026 年 12 月 30 日。",
          "[安装](https://ocrmypdf.readthedocs.io/en/latest/installation.html)：各系统软件包。",
          "[Cookbook](https://ocrmypdf.readthedocs.io/en/latest/cookbook.html)",
          "[Errors](https://ocrmypdf.readthedocs.io/en/latest/errors.html)",
          "[README](https://github.com/ocrmypdf/OCRmyPDF)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Docling](/zh/power-local-llm/docling-review) — 把文档转成结构化文本用于 AI 流程",
          "[MinerU](/zh/power-local-llm/mineru-review) — 把复杂 PDF 转成 Markdown 或 JSON",
          "[Unstructured](/zh/power-local-llm/unstructured-review) — 把文档切分为 RAG 元素",
          "[Stirling PDF](/zh/power-local-llm/stirling-pdf-review) — 带 OCR 的网页版 PDF 工具箱",
          "[本地 AI 应用目录](/zh/directory)——本地 AI 工具完整清单。"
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
    "theme": "RAG & Document Chat",
    "title": "مراجعة OCRmyPDF: ملفات ممسوحة قابلة للبحث وأصغر غالبًا",
    "seoTitle": "مراجعة OCRmyPDF: ملفات ممسوحة قابلة للبحث وأصغر غالبًا",
    "intro": "OCRmyPDF أداة سطر أوامر مجانية برخصة MPL 2.0 تضيف إلى ملفات PDF الممسوحة طبقة نص قابلة للبحث عبر محرك Tesseract. تتناول المراجعة الإعداد والعتاد ومحركات OCR المحلية والأخطاء الشائعة والبدائل.",
    "metaDescription": "OCRmyPDF أداة مجانية تجعل ملفات PDF الممسوحة قابلة للبحث على جهازك، وتحافظ على دقة الصور وغالبًا تصغّر الملف. الإعداد والقيود.",
    "twitterDescription": "OCRmyPDF أداة مجانية تجعل ملفات PDF الممسوحة قابلة للبحث على جهازك، وتحافظ على دقة الصور وغالبًا تصغّر الملف. الإعداد والقيود.",
    "audience": "لمن يؤرشف المسح الضوئي وللمكاتب والمطورين الراغبين في ملفات قابلة للبحث دون رفعها ومعرفة حدود الأداة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OCRmyPDF review",
    "targetKeywords": [
      "مراجعة ocrmypdf",
      "تحميل ocrmypdf",
      "ocrmypdf mac",
      "ocr لملفات pdf دون إنترنت",
      "هل ocrmypdf آمن"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يجعل OCRmyPDF ملفات PDF الممسوحة قابلة للبحث على جهازك، ويحافظ على دقة الصور كما هي، وغالبًا ما ينتج ملفات أصغر من الأصل، بحسب ملف [README](https://github.com/ocrmypdf/OCRmyPDF).** وهو مجاني، وتوصي [صفحة الأمان](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) باستخدامه مع ملفات PDF موثوقة وتشرح عزل الملفات المجهولة في حاوية بلا شبكة.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل OCRmyPDF دون اتصال؟",
        "answer": "نعم. يجري التعرف محليا بـ Tesseract. ويحتاج التثبيت وبعض إضافات OCR الاختيارية إلى اتصال.",
        "bullets": [
          "يحافظ على دقة الصور الأصلية وغالبًا ينتج ملفات أصغر.",
          "أحدث إصدار 17.16.1 بتاريخ 30 ديسمبر 2026.",
          "سطر أوامر ومكتبة Python دون تطبيق رسومي خاص.",
          "أكثر من 100 لغة عبر حزم لغات Tesseract."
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
        "label": "قبل تثبيت OCRmyPDF",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو OCRmyPDF؟",
        "anchor": "what-is-ocrmypdf"
      },
      {
        "label": "الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "خطوات الإعداد",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "key-features"
      },
      {
        "label": "النماذج المحلية ومسار البيانات",
        "anchor": "local-and-data"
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
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "القيود والتنبيهات",
        "anchor": "limits"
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
            "text": "OCRmyPDF أداة مفتوحة المصدر تضيف نصا إلى ملفات PDF الممسوحة للبحث والنسخ."
          },
          {
            "type": "plain-terms",
            "text": "تعطيه مسحا ضوئيا فيقرأ كلمات كل صفحة ويحفظ ملفا بالمظهر نفسه لكنه قابل للبحث."
          }
        ],
        "items": [
          "يحافظ على دقة الصور الأصلية وغالبًا ينتج ملفات أصغر.",
          "الإخراج بصيغة PDF/A افتراضيًا، وأكثر من 100 لغة عبر Tesseract.",
          "الصيانة: الإصدار 17.16.1 بتاريخ 30 ديسمبر 2026.",
          "الرخصة: MPL 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum أداة OCRmyPDF عمليًا. تستند هذه المراجعة إلى مستودع المشروع ووثائقه ومتتبّع المشكلات."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت OCRmyPDF",
        "content": "**احسم هذه النقاط قبل معالجة أرشيف كامل.**",
        "items": [
          "توصي [صفحة الأمان](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) باستخدامه مع ملفات موثوقة، فهو غير مصمم للحماية من البرمجيات الخبيثة.",
          "حدود بحسب [المقدمة](https://ocrmypdf.readthedocs.io/en/latest/introduction.html): لا خط يدوي، وقد تنتج نصا غير مفهوم في المسح الرديء، ولا بنية عناوين أو فقرات.",
          "المستندات الموقعة: احتفظ بالأصل لأن أي تعديل تسمح به يبطل التوقيع.",
          "البدائل: [Docling](/ar/power-local-llm/docling-review) أو [MinerU](/ar/power-local-llm/mineru-review) للمخرجات المنظمة، و[Stirling PDF](/ar/power-local-llm/stirling-pdf-review) لواجهة ويب."
        ]
      },
      "overview": {
        "id": "what-is-ocrmypdf",
        "title": "ما هو OCRmyPDF؟",
        "content": [
          "**OCRmyPDF برنامج لسطر الأوامر ومكتبة Python.** الكود والإصدارات في [مستودع ocrmypdf/OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF) والتوثيق في [ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io).",
          "يحافظ على صور الصفحات ويضع النص المتعرف عليه خلفها ويمكنه تدويرها وتقويمها. ويذكر التوثيق إضافات لمحركات أخرى."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول عليه",
        "content": [
          "**لمعظم الأنظمة حزمة: Homebrew أو apt أو dnf أو Snap أو صورة Docker.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "Mac",
            "التفاصيل": "Homebrew: `brew install ocrmypdf`"
          },
          {
            "الخيار": "Linux",
            "التفاصيل": "`apt install ocrmypdf` أو حزمة توزيعتك ([الدليل](https://ocrmypdf.readthedocs.io/en/latest/installation.html))"
          },
          {
            "الخيار": "Windows",
            "التفاصيل": "يتطلب Tesseract بمعمارية 64 بت وuv، ويُنصح بـ Ghostscript ([الدليل](https://ocrmypdf.readthedocs.io/en/latest/installation.html))"
          },
          {
            "الخيار": "Docker",
            "التفاصيل": "`jbarlow83/ocrmypdf-alpine` ([دليل Docker](https://ocrmypdf.readthedocs.io/en/latest/docker.html))"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io)"
          },
          {
            "الخيار": "الكود المصدري",
            "التفاصيل": "[مستودع GitHub](https://github.com/ocrmypdf/OCRmyPDF) (MPL 2.0)"
          }
        ],
        "note": "الاستخدام الأساسي `ocrmypdf input.pdf output.pdf`، وللعربية ثبّت [حزمة اللغة](https://ocrmypdf.readthedocs.io/en/latest/languages.html) ثم أضف `-l ara`."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات الإعداد",
        "numberedItems": [
          "ثبّت: `brew install ocrmypdf` (على macOS وLinux) أو `apt install ocrmypdf` (على Debian وUbuntu) أو `dnf install ocrmypdf` (على Fedora). في Windows ثبّت Tesseract وuv عبر winget ثم `uv tool install ocrmypdf`.",
          "أضف حزم لغات Tesseract التي تحتاجها؛ نسخة Homebrew تتضمن الإنجليزية فقط، فنفّذ `brew install tesseract-lang`.",
          "نفّذ `ocrmypdf input.pdf output.pdf`.",
          "للغة أخرى أضف `-l`، مثل `-l ara` أو `-l ara+eng`.",
          "افتح الناتج وابحث عن كلمة للتحقق."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**الجهاز:** بمعمارية 64 بت؛ وتذكر الوثائق أن Windows بمعمارية 32 بت غير مدعوم.",
          "**المعالج:** يعمل OCR على CPU ويستخدم كل الأنوية، ويحدّها `--jobs`.",
          "**محرك OCR:** Tesseract 4.1.1 أو أحدث.",
          "**مع محرك RapidOCR:** نحو 1.2 GB من الذاكرة لكل عملية بحسب الوثائق."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ماذا يفعل",
        "content": [
          "**الوظائف التالية من التوثيق.**"
        ],
        "items": [
          "**ملفات قابلة للبحث.** تضاف طبقة نص وتبقى صورة الصفحة.",
          "**تحسين الصفحات.** `--rotate-pages` و`--deskew` يصلحان الاتجاه والميل.",
          "**معالجة متوازية.** يستخدم عدة أنوية.",
          "**تصدير النص.** `--sidecar` يكتب النص المتعرف عليه في ملف.",
          "**تقدير الجودة.** يعرض الإصدار 17.16.0 دقة مقدّرة ويحدد الصفحات المشكوك فيها."
        ]
      },
      "privacy": {
        "id": "local-and-data",
        "title": "النماذج المحلية ومسار البيانات",
        "content": [
          "**يجري التعرف على حاسوبك.** تقرأ الأداة المدخل وتكتب المخرج، وتعرض صفحة الأمان تشغيلا بـ Docker دون شبكة ودون وصول إلى ملفاتك.",
          "تنزّل بعض الإضافات الاختيارية نماذج عند أول استخدام. الإضافات شيفرة Python فلا تثبّت إلا الموثوق.",
          "**محرك محلي ثانٍ:** منذ الإصدار 17.14.0 يمكن اختيار `--ocr-engine rapidocr` الذي يشغّل نماذج PP-OCR على CPU، ويقول المشروع إنه غالبًا أدق من Tesseract في الأرقام وخلايا الجداول القصيرة.",
          "لم نعثر على سياسة خصوصية للمشروع."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**تقويم الصفحات وتدويرها أثناء القراءة.** `ocrmypdf --deskew --rotate-pages input.pdf output.pdf`.",
          "**حفظ النص في ملف أيضًا.** `ocrmypdf --sidecar output.txt input.pdf output.pdf`.",
          "**تحويل صورة واحدة إلى PDF قابل للبحث.** `ocrmypdf --image-dpi 300 image.png output.pdf`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**«Page already has text».** الخيار `--skip-text` يترك الصفحات النصية كما هي، و`--redo-ocr` يستبدل طبقة OCR قديمة.",
          "**غياب حزمة اللغة.** ثبّتها وحدّدها بـ `-l` وإلا ضعفت النتيجة.",
          "**ملف مشفّر.** لا يقرأ OCRmyPDF ملفات PDF المشفّرة؛ أزل التشفير أولًا بأداة مثل qpdf.",
          "**مجلد tessdata مُعدّ يدويًا.** حينها يتعذر على Tesseract فتح ملف `hocr` أو `txt`؛ استخدم التثبيت من الحزمة."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**أرشيفات المنزل والمكتب** ذات المسوح الكثيرة.",
          "**المطورون والمشرفون** الذين يبنون معالجة دفعية أو مجلدات مراقبة.",
          "**المهتمون بالخصوصية** الذين لا يريدون رفع مستنداتهم."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "القيود والتنبيهات",
        "items": [
          "**لا خط يدوي.** نص مطبوع فقط.",
          "**ليس محوّل تخطيط.** لا يعيد بناء العناوين والفقرات.",
          "**سطر أوامر.** لا تطبيق رسومي مدمج.",
          "**اعزل الملفات المجهولة.** استخدم حاوية أو آلة افتراضية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "ما هي",
          "اختره عندما"
        ],
        "rows": [
          {
            "الأداة": "[Docling](/ar/power-local-llm/docling-review)",
            "ما هي": "يحوّل المستندات إلى نص منظم لمسارات AI",
            "اختره عندما": "تحتاج جداول وعناوين"
          },
          {
            "الأداة": "[MinerU](/ar/power-local-llm/mineru-review)",
            "ما هي": "يحوّل ملفات PDF المعقدة إلى Markdown أو JSON",
            "اختره عندما": "تجهّز أبحاثا للاسترجاع"
          },
          {
            "الأداة": "[Unstructured](/ar/power-local-llm/unstructured-review)",
            "ما هي": "يقسم المستندات إلى عناصر لأنظمة RAG",
            "اختره عندما": "تغذي نموذجا لغويا"
          },
          {
            "الأداة": "[Stirling PDF](/ar/power-local-llm/stirling-pdf-review)",
            "ما هي": "حزمة أدوات PDF على الويب تتضمن OCR",
            "اختره عندما": "تفضل المتصفح"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل استخدام OCRmyPDF آمن؟",
            "a": "مع ملفاتك الممسوحة: يعمل على جهازك وهو مفتوح المصدر. وتقصر صفحة الأمان استخدامه على الملفات الموثوقة؛ اعزل غيرها في حاوية أو آلة افتراضية."
          },
          {
            "q": "هل OCRmyPDF مجاني؟",
            "a": "نعم، مفتوح المصدر برخصة MPL 2.0."
          },
          {
            "q": "هل يقرأ الخط اليدوي؟",
            "a": "لا. يقول التوثيق إن Tesseract لا يتعرف عليه."
          },
          {
            "q": "هل يغيّر ملفي الأصلي؟",
            "a": "يكتب في مسار المخرج الذي تحدده. احتفظ بالأصل خصوصا للموقّع."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "OCRmyPDF أداة مركزة تحت صيانة نشطة لجعل المسح قابلا للبحث دون خدمة سحابية. حدودها واضحة: لا خط يدوي ولا بنية ولا حماية من الملفات الخبيثة. استخدمها لمسوحك واعزل المجهول وراجع الصفحات المهمة."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[التوثيق](https://ocrmypdf.readthedocs.io) — الموقع الرسمي، قُرئ في 1 يناير 2027.",
          "[أمان PDF](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) — الثقة والعزل.",
          "[المقدمة](https://ocrmypdf.readthedocs.io/en/latest/introduction.html) — الوظائف والحدود.",
          "[الإصدار 17.16.1](https://github.com/ocrmypdf/OCRmyPDF/releases/tag/v17.16.1) — 30 ديسمبر 2026.",
          "[التثبيت](https://ocrmypdf.readthedocs.io/en/latest/installation.html) — حزم لكل نظام.",
          "[Cookbook](https://ocrmypdf.readthedocs.io/en/latest/cookbook.html)",
          "[Errors](https://ocrmypdf.readthedocs.io/en/latest/errors.html)",
          "[README](https://github.com/ocrmypdf/OCRmyPDF)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Docling](/ar/power-local-llm/docling-review) — يحوّل المستندات إلى نص منظم لمسارات AI",
          "[MinerU](/ar/power-local-llm/mineru-review) — يحوّل ملفات PDF المعقدة إلى Markdown أو JSON",
          "[Unstructured](/ar/power-local-llm/unstructured-review) — يقسم المستندات إلى عناصر لأنظمة RAG",
          "[Stirling PDF](/ar/power-local-llm/stirling-pdf-review) — حزمة أدوات PDF على الويب تتضمن OCR",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "RAG & Document Chat",
    "title": "OCRmyPDF 리뷰: 검색되는 스캔 PDF, 용량은 더 작게",
    "seoTitle": "OCRmyPDF 리뷰: 검색되는 스캔 PDF, 용량은 더 작게",
    "intro": "OCRmyPDF는 Tesseract OCR 엔진으로 스캔 PDF에 검색 가능한 텍스트 층을 넣는 MPL 2.0 무료 명령줄 도구입니다. 설치, 하드웨어, 로컬 OCR 엔진, 자주 나는 오류, 대안을 다룹니다.",
    "metaDescription": "OCRmyPDF는 스캔 PDF를 내 컴퓨터에서 검색 가능하게 만드는 무료 도구입니다. 이미지 해상도를 유지하고 파일이 작아지는 경우도 많습니다. 설치와 한계.",
    "twitterDescription": "OCRmyPDF는 스캔 PDF를 내 컴퓨터에서 검색 가능하게 만드는 무료 도구입니다. 이미지 해상도를 유지하고 파일이 작아지는 경우도 많습니다. 설치와 한계.",
    "audience": "스캔 문서를 보관하는 분, 업로드 없이 검색 가능한 PDF를 원하는 사무실과 개발자로 한계도 알고 싶은 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "OCRmyPDF review",
    "targetKeywords": [
      "ocrmypdf 사용법",
      "ocrmypdf 다운로드",
      "ocrmypdf mac",
      "오프라인 pdf ocr",
      "ocrmypdf 안전"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**[README](https://github.com/ocrmypdf/OCRmyPDF)에 따르면 OCRmyPDF는 스캔 PDF를 내 컴퓨터에서 검색 가능하게 만들고, 이미지 해상도를 그대로 유지하며, 원본보다 작은 파일을 만드는 경우가 많습니다.** 무료이며, [보안 페이지](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html)는 신뢰하는 PDF에 사용하라고 안내하고 출처를 모르는 파일은 네트워크 없는 컨테이너로 격리하는 방법을 보여 줍니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "오프라인에서 쓸 수 있습니까?",
        "answer": "가능합니다. 인식은 Tesseract로 로컬에서 실행됩니다. 설치와 일부 선택 OCR 플러그인은 인터넷이 필요합니다.",
        "bullets": [
          "원본 이미지 해상도를 유지하며 파일이 작아지는 경우가 많습니다.",
          "최신 버전은 2026년 12월 30일의 17.16.1입니다.",
          "명령줄과 Python 라이브러리이며 자체 그래픽 앱은 없습니다.",
          "Tesseract 언어 팩으로 100개 이상의 언어를 지원합니다."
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
        "label": "OCRmyPDF 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "OCRmyPDF란 무엇입니까",
        "anchor": "what-is-ocrmypdf"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "설정 단계",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "주요 기능",
        "anchor": "key-features"
      },
      {
        "label": "로컬 모델과 데이터 흐름",
        "anchor": "local-and-data"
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
        "label": "이런 분께 맞습니다",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 주의 사항",
        "anchor": "limits"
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
            "text": "OCRmyPDF는 스캔 PDF에 텍스트 층을 더해 검색과 복사가 되게 하는 오픈소스 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "스캔본을 넣으면 각 쪽의 글자를 읽어 모양은 같고 검색되는 새 PDF를 저장합니다."
          }
        ],
        "items": [
          "원본 이미지 해상도를 유지하며 파일이 작아지는 경우가 많습니다.",
          "기본 출력은 PDF/A이며 Tesseract로 100개 이상의 언어를 지원합니다.",
          "유지보수: 17.16.1 버전은 2026년 12월 30일에 나왔습니다.",
          "라이선스: MPL 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 OCRmyPDF를 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 저장소, 문서, 이슈 목록을 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "OCRmyPDF 설치 전 확인 사항",
        "content": "**보관함 전체를 처리하기 전에 다음을 확인하십시오.**",
        "items": [
          "[보안 페이지](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html)는 신뢰하는 PDF에 사용하라고 안내합니다. 악성코드를 막도록 설계되지 않았습니다.",
          "[소개 문서](https://ocrmypdf.readthedocs.io/en/latest/introduction.html)의 한계: 손글씨 미지원, 품질 낮은 스캔에서는 무의미한 글자, 제목과 문단 구조 미생성.",
          "서명 문서: 원본을 보관하십시오. 변경을 허용하면 서명이 깨집니다.",
          "대안: 구조화된 출력은 [Docling](/ko/power-local-llm/docling-review)이나 [MinerU](/ko/power-local-llm/mineru-review), 웹 화면은 [Stirling PDF](/ko/power-local-llm/stirling-pdf-review)입니다."
        ]
      },
      "overview": {
        "id": "what-is-ocrmypdf",
        "title": "OCRmyPDF란 무엇입니까",
        "content": [
          "**OCRmyPDF는 명령줄 프로그램이자 Python 라이브러리입니다.** 코드와 릴리스는 [ocrmypdf/OCRmyPDF 저장소](https://github.com/ocrmypdf/OCRmyPDF), 문서는 [ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io)에 있습니다.",
          "페이지 이미지는 그대로 두고 인식한 글자를 뒤에 배치하며 회전과 기울기 보정도 합니다. 다른 OCR 엔진용 플러그인도 문서에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**대부분의 시스템에 패키지가 있습니다: Homebrew, apt, dnf, Snap, Docker 이미지.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Mac",
            "내용": "Homebrew: `brew install ocrmypdf`"
          },
          {
            "항목": "Linux",
            "내용": "`apt install ocrmypdf` 또는 배포판 패키지([안내](https://ocrmypdf.readthedocs.io/en/latest/installation.html))"
          },
          {
            "항목": "Windows",
            "내용": "64비트 Tesseract와 uv 필요, Ghostscript 권장([안내](https://ocrmypdf.readthedocs.io/en/latest/installation.html))"
          },
          {
            "항목": "Docker",
            "내용": "`jbarlow83/ocrmypdf-alpine`([Docker 안내](https://ocrmypdf.readthedocs.io/en/latest/docker.html))"
          },
          {
            "항목": "웹사이트",
            "내용": "[ocrmypdf.readthedocs.io](https://ocrmypdf.readthedocs.io)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub 저장소](https://github.com/ocrmypdf/OCRmyPDF) (MPL 2.0)"
          }
        ],
        "note": "기본 실행은 `ocrmypdf input.pdf output.pdf`이며, 한국어는 [언어 팩](https://ocrmypdf.readthedocs.io/en/latest/languages.html)을 설치한 뒤 `-l kor`를 붙입니다."
      },
      "setup": {
        "id": "setup",
        "title": "설정 단계",
        "numberedItems": [
          "설치: `brew install ocrmypdf`(macOS, Linux), `apt install ocrmypdf`(Debian, Ubuntu) 또는 `dnf install ocrmypdf`(Fedora). Windows는 winget으로 Tesseract와 uv를 설치한 뒤 `uv tool install ocrmypdf`를 실행합니다.",
          "필요한 Tesseract 언어 팩을 추가합니다. Homebrew판은 영어만 포함하므로 `brew install tesseract-lang`을 실행합니다.",
          "`ocrmypdf input.pdf output.pdf`를 실행합니다.",
          "한국어는 `-l kor`, 영어와 함께라면 `-l kor+eng`를 붙입니다.",
          "결과 파일을 열어 단어를 검색해 확인합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**컴퓨터:** 64비트. 문서에 따르면 32비트 Windows는 지원하지 않습니다.",
          "**프로세서:** OCR은 CPU에서 모든 코어를 쓰며 `--jobs`로 제한합니다.",
          "**OCR 엔진:** Tesseract 4.1.1 이상.",
          "**RapidOCR 사용 시:** 공식 문서 기준 작업 프로세스당 약 1.2 GB 메모리."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**다음 기능은 공식 문서에 근거합니다.**"
        ],
        "items": [
          "**검색 가능한 PDF.** 페이지 이미지를 두고 텍스트 층을 더합니다.",
          "**페이지 보정.** `--rotate-pages`와 `--deskew`로 방향과 기울기를 고칩니다.",
          "**병렬 처리.** 여러 CPU 코어를 사용합니다.",
          "**텍스트 내보내기.** `--sidecar`로 인식 결과를 파일에 씁니다.",
          "**품질 추정.** 17.16.0부터 추정 정확도와 의심 페이지를 알려 줍니다."
        ]
      },
      "privacy": {
        "id": "local-and-data",
        "title": "로컬 모델과 데이터 흐름",
        "content": [
          "**인식은 내 컴퓨터에서 이뤄집니다.** 입력을 읽고 결과를 쓰는 도구이며, 보안 안내에는 네트워크와 파일 접근 없이 실행하는 Docker 예시가 있습니다.",
          "일부 선택 플러그인은 처음 사용할 때 모델을 내려받습니다. 플러그인은 Python 코드이므로 믿을 수 있는 것만 설치하십시오.",
          "**두 번째 로컬 엔진:** 17.14.0부터 `--ocr-engine rapidocr`로 PP-OCR 모델을 CPU에서 실행할 수 있으며, 프로젝트에 따르면 숫자와 짧은 표 셀은 Tesseract보다 잘 읽는 경우가 많습니다.",
          "프로젝트의 개인정보 처리방침은 찾지 못했습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**읽으면서 기울기와 방향 보정.** `ocrmypdf --deskew --rotate-pages input.pdf output.pdf`.",
          "**텍스트 파일도 함께 저장.** `ocrmypdf --sidecar output.txt input.pdf output.pdf`.",
          "**이미지 한 장을 검색 가능한 PDF로.** `ocrmypdf --image-dpi 300 image.png output.pdf`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**\"Page already has text\".** `--skip-text`는 텍스트 페이지를 그대로 두고, `--redo-ocr`는 이전 OCR 층을 교체합니다.",
          "**언어 팩 누락.** 설치한 뒤 `-l`로 지정하지 않으면 결과가 나빠집니다.",
          "**암호화된 PDF.** OCRmyPDF는 읽지 못합니다. qpdf 같은 도구로 먼저 암호화를 해제합니다.",
          "**직접 구성한 tessdata 폴더.** `hocr`나 `txt` 설정 파일을 열지 못합니다. 패키지 설치본을 사용하십시오."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 맞습니다",
        "items": [
          "**스캔 자료가 많은 가정과 사무실.**",
          "**일괄 처리나 폴더 자동화를 만드는 개발자와 관리자.**",
          "**문서를 올리고 싶지 않은 분.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 주의 사항",
        "items": [
          "**손글씨 불가.** 인쇄나 타이핑 글자만 됩니다.",
          "**레이아웃 변환기가 아닙니다.** 제목과 문단을 다시 만들지 않습니다.",
          "**명령줄 도구.** 내장 그래픽 앱이 없습니다.",
          "**모르는 파일은 격리하십시오.** 컨테이너나 가상 머신을 쓰십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "설명",
          "이럴 때 선택"
        ],
        "rows": [
          {
            "도구": "[Docling](/ko/power-local-llm/docling-review)",
            "설명": "문서를 AI용 구조화 텍스트로 변환",
            "이럴 때 선택": "표와 제목이 필요할 때"
          },
          {
            "도구": "[MinerU](/ko/power-local-llm/mineru-review)",
            "설명": "복잡한 PDF를 Markdown이나 JSON으로",
            "이럴 때 선택": "논문을 검색용으로 정리할 때"
          },
          {
            "도구": "[Unstructured](/ko/power-local-llm/unstructured-review)",
            "설명": "문서를 RAG용 요소로 분할",
            "이럴 때 선택": "언어 모델에 넣을 때"
          },
          {
            "도구": "[Stirling PDF](/ko/power-local-llm/stirling-pdf-review)",
            "설명": "OCR이 있는 웹 PDF 도구 모음",
            "이럴 때 선택": "브라우저를 선호할 때"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OCRmyPDF는 안전합니까?",
            "a": "직접 스캔한 문서라면 내 컴퓨터에서 실행되는 오픈소스 도구입니다. 보안 페이지는 신뢰하는 PDF에만 사용하라고 하며, 그 밖의 파일은 컨테이너나 가상 머신에서 격리하십시오."
          },
          {
            "q": "무료입니까?",
            "a": "예, MPL 2.0 오픈소스입니다."
          },
          {
            "q": "손글씨를 읽습니까?",
            "a": "아니요. 문서에 따르면 Tesseract는 손글씨를 인식하지 못합니다."
          },
          {
            "q": "원본이 바뀝니까?",
            "a": "지정한 출력 경로에 씁니다. 서명 문서는 특히 원본을 보관하십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "OCRmyPDF는 클라우드 없이 스캔본을 검색 가능하게 하는, 관리가 이어지는 전문 도구입니다. 손글씨, 문서 구조, 악성 PDF 방어는 되지 않습니다. 내 스캔본에 쓰고 모르는 파일은 격리하며 중요한 쪽은 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[문서](https://ocrmypdf.readthedocs.io) — 공식 사이트, 2027년 1월 1일 확인.",
          "[PDF 보안](https://ocrmypdf.readthedocs.io/en/latest/pdfsecurity.html) — 신뢰와 격리.",
          "[소개](https://ocrmypdf.readthedocs.io/en/latest/introduction.html) — 기능과 한계.",
          "[릴리스 17.16.1](https://github.com/ocrmypdf/OCRmyPDF/releases/tag/v17.16.1) — 2026년 12월 30일.",
          "[설치](https://ocrmypdf.readthedocs.io/en/latest/installation.html) — 시스템별 패키지.",
          "[Cookbook](https://ocrmypdf.readthedocs.io/en/latest/cookbook.html)",
          "[Errors](https://ocrmypdf.readthedocs.io/en/latest/errors.html)",
          "[README](https://github.com/ocrmypdf/OCRmyPDF)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Docling](/ko/power-local-llm/docling-review) — 문서를 AI용 구조화 텍스트로 변환",
          "[MinerU](/ko/power-local-llm/mineru-review) — 복잡한 PDF를 Markdown이나 JSON으로",
          "[Unstructured](/ko/power-local-llm/unstructured-review) — 문서를 RAG용 요소로 분할",
          "[Stirling PDF](/ko/power-local-llm/stirling-pdf-review) — OCR이 있는 웹 PDF 도구 모음",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
