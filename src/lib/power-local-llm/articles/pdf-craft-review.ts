// PDF Craft Review: scanned PDF to Markdown/EPUB; local OCR with NVIDIA CUDA, remote OCR by default
// Slug: pdf-craft-review
// Sources (all read 2026-12-25, no hands-on testing): pdfcraft.ai (home, about, recharge, download, self-hosted blog),
// github.com/oomol-lab/pdf-craft (MIT, README, docs/en, last commit 2026-12-18), PyPI 2.7.1 (2026-12-12), oomol.com/privacy (2026-07-16).
// HQ: Oomol Studio Limited, Hong Kong (privacy policy and about page). Vendor bills in USD. No pictures (owner rule 2026-12-25).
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
    "title": "PDF Craft Review: Local OCR Needs an NVIDIA CUDA GPU",
    "seoTitle": "PDF Craft Review: Local OCR Needs an NVIDIA CUDA GPU",
    "intro": "PDF Craft is an MIT-licensed Python library from OOMOL that turns scanned PDFs into Markdown or EPUB, with a paid hosted service on its [official website](https://pdfcraft.ai). This review is based on the website, the documentation, the pricing page and the source repository, read on 25 December 2026; PromptQuorum has not installed or tested PDF Craft.",
    "metaDescription": "PDF Craft review: scanned PDF to Markdown or EPUB. On-device OCR needs an NVIDIA GPU; the default install and the website send pages to a service.",
    "twitterDescription": "PDF Craft review: scanned PDFs to Markdown or EPUB. Local OCR needs an NVIDIA CUDA GPU.",
    "audience": "Python users with scanned books or papers who need to know whether their pages leave the computer.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "originalSource": "https://pdfcraft.ai",
    "nugget": {
      "angle": "Local versus remote OCR",
      "fact": "The standard pip install uses a remote OCR service; on-device OCR needs the pdf-craft[local] extra and a CUDA-capable NVIDIA GPU.",
      "sourceUrl": "https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md",
      "readDate": "2026-12-25"
    },
    "primaryTerm": "PDF Craft review",
    "targetKeywords": [
      "PDF Craft review",
      "pdf craft local ocr",
      "pdf-craft python",
      "scanned pdf to epub",
      "pdf craft pricing",
      "scanned pdf to markdown",
      "pdfcraft.ai"
    ],
    "current_models_mentioned": [
      "DeepSeek OCR",
      "DeepSeek OCR 2",
      "Unlimited OCR",
      "MiniCPM-OCR"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA GPU"
    ],
    "leadAnswerBlock": "**PDF Craft converts scanned PDFs to Markdown or EPUB and can run OCR on your own NVIDIA GPU.** **The default install and the hosted website instead send pages to a remote service.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does PDF Craft run locally?",
        "answer": "Yes, with the local extra of the Python library and a CUDA-capable NVIDIA GPU. The standard install uses remote OCR, and the website converts in the cloud.",
        "bullets": [
          "Python 3.11 to 3.13 and Poppler; NVIDIA CUDA for local OCR.",
          "MIT library; hosted service billed in credits.",
          "Version 2.7.1; latest repository change 18 December 2026."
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
        "label": "Before You Install PDF Craft",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is PDF Craft?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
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
            "text": "PDF Craft is an open-source Python library that converts scanned PDFs into Markdown or EPUB, using either local or remote OCR."
          },
          {
            "type": "plain-terms",
            "text": "You give it a scanned book and get editable text or an e-book. Keeping it all on your PC needs an NVIDIA graphics card and some setup."
          }
        ],
        "items": [
          "Maintenance: version 2.7.1 was published on 12 December 2026 and the repository changed again on 18 December 2026.",
          "Local OCR: DeepSeek OCR, DeepSeek OCR 2 or Unlimited OCR on a CUDA GPU.",
          "Remote: the standard install and [pdfcraft.ai](https://pdfcraft.ai) send pages to a service.",
          "Translation uses a separate language model, which may be remote even if OCR is local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, documentation, pricing page and repository, read on 25 December 2026. Conversion quality was not tested."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install PDF Craft",
        "content": "**Decide between local and remote OCR before you feed it private documents.**",
        "items": [
          "Not said up front: `pip install pdf-craft`, the quick-start command, uses remote OCR. On-device OCR needs the `[local]` extra, a matching CUDA PyTorch build and model files, per the [installation guide](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md).",
          "Hardware: the [maker's own comparison](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/) says Macs and computers without an NVIDIA GPU cannot use local mode. No minimum VRAM figure is published.",
          "Translation: the [README](https://github.com/oomol-lab/pdf-craft) notes that using a remote language model for translation or table-of-contents analysis still sends that content out.",
          "Cost of the website: the [pricing page](https://pdfcraft.ai/recharge/) sets 1 credit at 1 US dollar; the maker lists 0.90 dollars per 100 pages for standard conversion and offers optional subscriptions.",
          "Alternatives: [Marker](/power-local-llm/marker-review), [MinerU](/power-local-llm/mineru-review) or [Docling](/power-local-llm/docling-review), each with its own hardware needs and license terms."
        ],
        "note": "All points come from the maker's pages. A separate, unrelated PDF editor has a similar name, see the [maker's note](https://pdfcraft.ai/blog/pdfcraft-ai-vs-artcraft-pdfcraft/)."
      },
      "overview": {
        "id": "what-is",
        "title": "What Is PDF Craft?",
        "content": [
          "**PDF Craft is a library for scanned books, research papers and technical documents.** It recognizes body text, chapters, footnotes, tables, formulas and images and writes Markdown or EPUB.",
          "It can also translate a PDF or EPUB, produce a bilingual EPUB, or write the translation back onto the original pages."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The library is free from the Python Package Index; the hosted service and apps use account credits.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Standard install",
            "Details": "`pip install pdf-craft`, from [PyPI](https://pypi.org/project/pdf-craft/); remote OCR"
          },
          {
            "Item": "Local OCR install",
            "Details": "`pip install \"pdf-craft[local]\"`, NVIDIA CUDA GPU"
          },
          {
            "Item": "Hosted conversion",
            "Details": "Upload in a browser, paid by credits"
          },
          {
            "Item": "Website",
            "Details": "[pdfcraft.ai](https://pdfcraft.ai)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[oomol.com/privacy](https://oomol.com/privacy)"
          },
          {
            "Item": "Desktop and iOS apps",
            "Details": "[Readers for Windows, Mac and iOS](https://pdfcraft.ai/download/); conversion is hosted"
          },
          {
            "Item": "Source code",
            "Details": "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft)"
          }
        ],
        "note": "Version reviewed: 2.7.1. Translated PDF output also needs Ghostscript and suitable local fonts."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**Each feature below is described by the maker; none was tested.**"
        ],
        "items": [
          "**PDF to Markdown or EPUB.** With images, chapters and footnotes.",
          "**Offline use after setup.** `local_only=True` stops further model downloads once the models are cached.",
          "**Choice of OCR.** Local models, the DeepSeek or Baidu services, or MiniCPM-OCR through a service you can host yourself.",
          "**Translation.** Translated or bilingual EPUB, and translated PDF pages.",
          "**API and MCP.** The hosted service has a REST API and a remote MCP server."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Where pages go depends on the path you choose.** Local OCR processes pages on your GPU; remote OCR sends them to the configured provider; the website uploads the file to OOMOL.",
          "The [privacy policy](https://oomol.com/privacy) names Oomol Studio Limited in Hong Kong as data controller and says private content is not used to train AI models. Models download from Hugging Face on first use."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum did not inspect network traffic or the hosted service."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**OCR accuracy.** No scan was converted; the maker says results depend on scan quality, layout and model.",
          "**Memory need.** No VRAM minimum is published.",
          "**Hosted retention.** How long uploaded files are kept was not verified.",
          "**Speed.** No timing was measured."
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
            "App": "[Marker](/power-local-llm/marker-review)",
            "Runs on": "Mac, Windows, Linux",
            "Price / license": "Apache-2.0 code; model terms differ",
            "Key difference": "Model weights carry their own license limits"
          },
          {
            "App": "[MinerU](/power-local-llm/mineru-review)",
            "Runs on": "Mac, Windows, Linux",
            "Price / license": "MinerU Open Source License",
            "Key difference": "Has a desktop client; license adds terms"
          },
          {
            "App": "[Docling](/power-local-llm/docling-review)",
            "Runs on": "Mac, Windows, Linux",
            "Price / license": "MIT",
            "Key difference": "Also reads Office and web formats"
          }
        ],
        "note": "Check current terms on each review; none was tested against PDF Craft."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I use PDF Craft on a Mac?",
            "a": "The library and remote OCR can be installed on a Mac, but local OCR needs an NVIDIA CUDA GPU."
          },
          {
            "q": "Is PDF Craft free?",
            "a": "The library is MIT-licensed. Remote OCR providers and the hosted website charge for use."
          },
          {
            "q": "Does it need the internet?",
            "a": "Local OCR can work offline once models are cached; remote OCR and remote translation cannot."
          },
          {
            "q": "Which outputs does it create?",
            "a": "Markdown, EPUB, translated or bilingual EPUB and translated PDF."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "PDF Craft suits people who convert scanned books and have an NVIDIA GPU, or who are fine sending pages to a service. Without that GPU it relies on an OCR service, so choose another converter if documents must stay on your computer."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[PDF Craft website](https://pdfcraft.ai) — service and apps, checked 25 December 2026.",
          "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft) — license and README, checked 25 December 2026.",
          "[Installation guide](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md) and [OCR backends](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/OCR_BACKENDS.md) — checked 25 December 2026.",
          "[Pricing page](https://pdfcraft.ai/recharge/) and [cost comparison](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/) — checked 25 December 2026.",
          "[About page](https://pdfcraft.ai/about/) and [privacy policy](https://oomol.com/privacy) — checked 25 December 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local PDF parsers compared](/power-local-llm/local-pdf-parsers-compared) — converters side by side.",
          "[Marker Review](/power-local-llm/marker-review) — PDF to Markdown.",
          "[MinerU Review](/power-local-llm/mineru-review) — document parsing.",
          "[Docling Review](/power-local-llm/docling-review) — document conversion library.",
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
    "title": "PDF Craft Test: Lokale OCR nur mit NVIDIA-Grafikkarte",
    "seoTitle": "PDF Craft Test: Lokale OCR nur mit NVIDIA-Grafikkarte",
    "intro": "PDF Craft ist eine Python-Bibliothek von OOMOL unter MIT-Lizenz, die gescannte PDFs in Markdown oder EPUB umwandelt; auf der [offiziellen Website](https://pdfcraft.ai) gibt es zusätzlich einen kostenpflichtigen Online-Dienst. Grundlage sind Website, Dokumentation, Preisseite und Quellcode, gelesen am 25. Dezember 2026; PromptQuorum hat PDF Craft nicht installiert oder getestet.",
    "metaDescription": "PDF Craft im Check: Scans als Markdown oder EPUB. Lokale OCR braucht eine NVIDIA-Grafikkarte; Standardinstallation und Website senden Seiten aus.",
    "twitterDescription": "PDF Craft: gescannte PDFs in Markdown oder EPUB. Lokale OCR braucht eine NVIDIA-CUDA-Grafikkarte.",
    "audience": "Python-Nutzer mit gescannten Büchern oder Aufsätzen, die wissen wollen, ob ihre Seiten den Rechner verlassen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "PDF Craft Test",
    "targetKeywords": [
      "PDF Craft Test",
      "pdf craft lokale ocr",
      "pdf-craft python",
      "gescanntes pdf in epub umwandeln",
      "pdf craft preise",
      "pdf scan in markdown",
      "pdfcraft.ai"
    ],
    "current_models_mentioned": [
      "DeepSeek OCR",
      "DeepSeek OCR 2",
      "Unlimited OCR",
      "MiniCPM-OCR"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA GPU"
    ],
    "leadAnswerBlock": "**PDF Craft wandelt gescannte PDFs in Markdown oder EPUB um und kann die OCR auf der eigenen NVIDIA-Grafikkarte ausführen.** **Standardinstallation und Online-Dienst senden die Seiten dagegen an einen entfernten Server.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft PDF Craft lokal?",
        "answer": "Ja, mit dem lokalen Zusatz der Python-Bibliothek und einer CUDA-fähigen NVIDIA-Grafikkarte. Die Standardinstallation nutzt entfernte OCR, die Website wandelt in der Cloud um.",
        "bullets": [
          "Python 3.11 bis 3.13 und Poppler; NVIDIA CUDA für lokale OCR.",
          "Bibliothek unter MIT; Online-Dienst wird in Credits abgerechnet.",
          "Version 2.7.1; letzte Änderung im Repository am 18. Dezember 2026."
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
        "label": "Bevor Sie PDF Craft installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist PDF Craft?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut Quellen",
        "anchor": "key-features"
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
            "text": "PDF Craft ist eine quelloffene Python-Bibliothek, die gescannte PDFs mit lokaler oder entfernter OCR in Markdown oder EPUB umwandelt."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben ein gescanntes Buch hinein und erhalten bearbeitbaren Text oder ein E-Book. Komplett auf dem eigenen PC geht das nur mit NVIDIA-Grafikkarte und etwas Einrichtung."
          }
        ],
        "items": [
          "Pflege: Version 2.7.1 erschien am 12. Dezember 2026, das Repository wurde am 18. Dezember 2026 erneut geändert.",
          "Lokale OCR: DeepSeek OCR, DeepSeek OCR 2 oder Unlimited OCR auf einer CUDA-Grafikkarte.",
          "Entfernt: Standardinstallation und [pdfcraft.ai](https://pdfcraft.ai) senden Seiten an einen Dienst.",
          "Die Übersetzung nutzt ein eigenes Sprachmodell, das auch bei lokaler OCR entfernt laufen kann."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Dokumentation, Preisseite und Repository, gelesen am 25. Dezember 2026. Die Umwandlungsqualität wurde nicht getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie PDF Craft installieren",
        "content": "**Entscheiden Sie zwischen lokaler und entfernter OCR, bevor Sie private Dokumente verarbeiten.**",
        "items": [
          "Nicht gleich sichtbar: `pip install pdf-craft`, der Befehl aus dem Schnellstart, nutzt entfernte OCR. OCR auf dem Gerät braucht den Zusatz `[local]`, ein passendes PyTorch mit CUDA und Modelldateien, siehe [Installationsanleitung](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md).",
          "Hardware: Laut dem [Vergleich des Entwicklers](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/) können Macs und Rechner ohne NVIDIA-Grafikkarte den lokalen Modus nicht nutzen. Ein Mindestwert für den Grafikspeicher ist nicht veröffentlicht.",
          "Übersetzung: Laut [README](https://github.com/oomol-lab/pdf-craft) werden Inhalte auch dann nach außen gesendet, wenn für Übersetzung oder Inhaltsverzeichnis ein entferntes Sprachmodell dient.",
          "Kosten der Website: Auf der [Preisseite](https://pdfcraft.ai/recharge/) entspricht 1 Credit 1 US-Dollar; der Entwickler nennt 0,90 US-Dollar je 100 Seiten für die Standardumwandlung und bietet optionale Abos.",
          "Alternativen: [Marker](/de/power-local-llm/marker-review), [MinerU](/de/power-local-llm/mineru-review) oder [Docling](/de/power-local-llm/docling-review), jeweils mit eigenen Hardwareanforderungen und Lizenzbedingungen."
        ],
        "note": "Alle Punkte stammen von den Seiten des Entwicklers. Ein anderer, unabhängiger PDF-Editor hat einen ähnlichen Namen, siehe den [Hinweis des Entwicklers](https://pdfcraft.ai/blog/pdfcraft-ai-vs-artcraft-pdfcraft/). Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist PDF Craft?",
        "content": [
          "**PDF Craft ist eine Bibliothek für gescannte Bücher, Forschungsartikel und technische Dokumente.** Sie erkennt Fließtext, Kapitel, Fußnoten, Tabellen, Formeln und Bilder und schreibt Markdown oder EPUB.",
          "Außerdem übersetzt sie PDF oder EPUB, erzeugt zweisprachige EPUBs oder schreibt die Übersetzung auf die Originalseiten zurück."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Die Bibliothek gibt es kostenlos im Python Package Index; Online-Dienst und Apps nutzen Konto-Credits.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Standardinstallation",
            "Angaben": "`pip install pdf-craft` von [PyPI](https://pypi.org/project/pdf-craft/); entfernte OCR"
          },
          {
            "Punkt": "Installation lokale OCR",
            "Angaben": "`pip install \"pdf-craft[local]\"`, NVIDIA-CUDA-Grafikkarte"
          },
          {
            "Punkt": "Online-Umwandlung",
            "Angaben": "Upload im Browser, Abrechnung in Credits"
          },
          {
            "Punkt": "Website",
            "Angaben": "[pdfcraft.ai](https://pdfcraft.ai)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[oomol.com/privacy](https://oomol.com/privacy)"
          },
          {
            "Punkt": "Desktop- und iOS-Apps",
            "Angaben": "[Leser für Windows, Mac und iOS](https://pdfcraft.ai/download/); Umwandlung online"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft)"
          }
        ],
        "note": "Geprüfte Version: 2.7.1. Für übersetzte PDFs braucht es zusätzlich Ghostscript und passende lokale Schriften."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Quellen",
        "content": [
          "**Jede Funktion unten beschreibt der Entwickler; keine wurde getestet.**"
        ],
        "items": [
          "**PDF zu Markdown oder EPUB.** Mit Bildern, Kapiteln und Fußnoten.",
          "**Offline nach der Einrichtung.** `local_only=True` verhindert weitere Downloads, sobald die Modelle gespeichert sind.",
          "**OCR nach Wahl.** Lokale Modelle, Dienste von DeepSeek oder Baidu oder MiniCPM-OCR über einen auch selbst betreibbaren Dienst.",
          "**Übersetzung.** Übersetzte oder zweisprachige EPUBs und übersetzte PDF-Seiten.",
          "**API und MCP.** Der Online-Dienst bietet eine REST-API und einen entfernten MCP-Server."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Wohin die Seiten gehen, hängt vom gewählten Weg ab.** Lokale OCR verarbeitet sie auf Ihrer Grafikkarte; entfernte OCR sendet sie an den eingestellten Anbieter; die Website lädt die Datei zu OOMOL hoch.",
          "Die [Datenschutzerklärung](https://oomol.com/privacy) nennt Oomol Studio Limited in Hongkong als Verantwortlichen und gibt an, private Inhalte nicht zum Training von KI-Modellen zu nutzen. Modelle werden beim ersten Gebrauch von Hugging Face geladen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat weder den Netzwerkverkehr noch den Online-Dienst untersucht."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**OCR-Genauigkeit.** Kein Scan wurde umgewandelt; laut Entwickler hängt das Ergebnis von Scanqualität, Layout und Modell ab.",
          "**Speicherbedarf.** Ein Mindestwert für den Grafikspeicher ist nicht veröffentlicht.",
          "**Speicherdauer online.** Wie lange hochgeladene Dateien bleiben, wurde nicht geprüft.",
          "**Geschwindigkeit.** Es wurde keine Zeit gemessen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "itemHeadings": true,
        "columns": [
          "App",
          "Läuft auf",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        "rows": [
          {
            "App": "[Marker](/de/power-local-llm/marker-review)",
            "Läuft auf": "Mac, Windows, Linux",
            "Preis / Lizenz": "Code Apache-2.0; Modelle anders",
            "Wesentlicher Unterschied": "Modellgewichte mit eigenen Lizenzgrenzen"
          },
          {
            "App": "[MinerU](/de/power-local-llm/mineru-review)",
            "Läuft auf": "Mac, Windows, Linux",
            "Preis / Lizenz": "MinerU Open Source License",
            "Wesentlicher Unterschied": "Hat Desktop-Client; Lizenz mit Zusätzen"
          },
          {
            "App": "[Docling](/de/power-local-llm/docling-review)",
            "Läuft auf": "Mac, Windows, Linux",
            "Preis / Lizenz": "MIT",
            "Wesentlicher Unterschied": "Liest auch Office- und Webformate"
          }
        ],
        "note": "Prüfen Sie die aktuellen Bedingungen im jeweiligen Testbericht; keine wurde gegen PDF Craft getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann ich PDF Craft auf dem Mac nutzen?",
            "a": "Bibliothek und entfernte OCR lassen sich auf dem Mac installieren, lokale OCR braucht aber eine NVIDIA-CUDA-Grafikkarte."
          },
          {
            "q": "Ist PDF Craft kostenlos?",
            "a": "Die Bibliothek steht unter MIT-Lizenz. Entfernte OCR-Anbieter und die Website berechnen die Nutzung."
          },
          {
            "q": "Braucht es Internet?",
            "a": "Lokale OCR kann offline arbeiten, sobald die Modelle gespeichert sind; entfernte OCR und Übersetzung nicht."
          },
          {
            "q": "Welche Ausgaben entstehen?",
            "a": "Markdown, EPUB, übersetzte oder zweisprachige EPUBs und übersetzte PDFs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "PDF Craft passt zu allen, die gescannte Bücher umwandeln und eine NVIDIA-Grafikkarte haben oder das Senden der Seiten an einen Dienst akzeptieren. Ohne diese Karte ist es auf einen OCR-Dienst angewiesen; wählen Sie einen anderen Konverter, wenn Dokumente auf dem Rechner bleiben müssen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[PDF-Craft-Website](https://pdfcraft.ai) — Dienst und Apps, geprüft am 25. Dezember 2026.",
          "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft) — Lizenz und README, geprüft am 25. Dezember 2026.",
          "[Installationsanleitung](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md) und [OCR-Backends](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/OCR_BACKENDS.md) — geprüft am 25. Dezember 2026.",
          "[Preisseite](https://pdfcraft.ai/recharge/) und [Kostenvergleich](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/) — geprüft am 25. Dezember 2026.",
          "[Über-uns-Seite](https://pdfcraft.ai/about/) und [Datenschutzerklärung](https://oomol.com/privacy) — geprüft am 25. Dezember 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale PDF-Parser im Vergleich](/de/power-local-llm/local-pdf-parsers-compared) — Konverter nebeneinander.",
          "[Marker im Check](/de/power-local-llm/marker-review) — PDF zu Markdown.",
          "[MinerU im Check](/de/power-local-llm/mineru-review) — Dokumente auslesen.",
          "[Docling im Check](/de/power-local-llm/docling-review) — Bibliothek zur Dokumentumwandlung.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge."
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
    "title": "Avis PDF Craft : OCR local avec une carte NVIDIA CUDA",
    "seoTitle": "Avis PDF Craft : OCR local avec une carte NVIDIA CUDA",
    "intro": "PDF Craft est une bibliothèque Python d'OOMOL sous licence MIT qui transforme des PDF numérisés en Markdown ou EPUB, avec un service hébergé payant sur son [site officiel](https://pdfcraft.ai). Cet avis repose sur le site, la documentation, la page des tarifs et le code source, lus le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé PDF Craft.",
    "metaDescription": "Avis PDF Craft : PDF numérisés en Markdown ou EPUB. L'OCR local exige une carte NVIDIA ; l'installation standard et le site envoient les pages.",
    "twitterDescription": "PDF Craft : des PDF numérisés vers Markdown ou EPUB. L'OCR local exige une carte NVIDIA CUDA.",
    "audience": "Utilisateurs de Python avec des livres ou articles numérisés qui veulent savoir si leurs pages quittent l'ordinateur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis PDF Craft",
    "targetKeywords": [
      "avis PDF Craft",
      "pdf craft ocr local",
      "pdf-craft python",
      "convertir pdf scanné en epub",
      "pdf craft tarifs",
      "pdf scanné en markdown",
      "pdfcraft.ai"
    ],
    "current_models_mentioned": [
      "DeepSeek OCR",
      "DeepSeek OCR 2",
      "Unlimited OCR",
      "MiniCPM-OCR"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA GPU"
    ],
    "leadAnswerBlock": "**PDF Craft convertit des PDF numérisés en Markdown ou EPUB et peut exécuter l'OCR sur votre propre carte NVIDIA.** **L'installation standard et le service en ligne envoient au contraire les pages à un serveur distant.**",
    "quickAnswerTop": {
      "fr": {
        "question": "PDF Craft fonctionne-t-il en local ?",
        "answer": "Oui, avec le module local de la bibliothèque Python et une carte NVIDIA compatible CUDA. L'installation standard utilise un OCR distant et le site convertit dans le cloud.",
        "bullets": [
          "Python 3.11 à 3.13 et Poppler ; NVIDIA CUDA pour l’OCR local.",
          "Bibliothèque MIT ; service hébergé facturé en crédits.",
          "Version 2.7.1 ; dernière modification du dépôt le 18 décembre 2026."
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
        "label": "Avant d'installer PDF Craft",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que PDF Craft ?",
        "anchor": "what-is"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Ce que nous n'avons pas pu vérifier",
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
            "text": "PDF Craft est une bibliothèque Python open source qui convertit des PDF numérisés en Markdown ou EPUB avec un OCR local ou distant."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui donnez un livre numérisé et obtenez un texte modifiable ou un livre numérique. Tout garder sur le PC demande une carte NVIDIA et une installation."
          }
        ],
        "items": [
          "Maintenance : la version 2.7.1 date du 12 décembre 2026 et le dépôt a encore changé le 18 décembre 2026.",
          "OCR local : DeepSeek OCR, DeepSeek OCR 2 ou Unlimited OCR sur carte CUDA.",
          "À distance : l'installation standard et [pdfcraft.ai](https://pdfcraft.ai) envoient les pages à un service.",
          "La traduction utilise un modèle de langue distinct, parfois distant même si l’OCR est local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le site, la documentation, les tarifs et le dépôt, lus le 25 décembre 2026. La qualité de conversion n’a pas été testée."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer PDF Craft",
        "content": "**Choisissez entre OCR local et distant avant d'y confier des documents privés.**",
        "items": [
          "Non annoncé d'emblée : `pip install pdf-craft`, la commande du démarrage rapide, utilise un OCR distant. L'OCR sur l'appareil exige le module `[local]`, une version de PyTorch avec CUDA et des fichiers de modèles, voir le [guide d'installation](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md).",
          "Matériel : d'après le [comparatif de l'éditeur](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/), les Mac et les ordinateurs sans carte NVIDIA ne peuvent pas utiliser le mode local. Aucune VRAM minimale n'est publiée.",
          "Traduction : le [README](https://github.com/oomol-lab/pdf-craft) précise qu'un modèle distant pour la traduction ou l'analyse de la table des matières envoie ce contenu à l'extérieur.",
          "Coût du site : sur la [page des tarifs](https://pdfcraft.ai/recharge/), 1 crédit vaut 1 dollar américain ; l'éditeur indique 0,90 dollar pour 100 pages en conversion standard et propose des abonnements facultatifs.",
          "Alternatives : [Marker](/fr/power-local-llm/marker-review), [MinerU](/fr/power-local-llm/mineru-review) ou [Docling](/fr/power-local-llm/docling-review), chacun avec ses exigences matérielles et sa licence."
        ],
        "note": "Tous ces points viennent des pages de l'éditeur. Un autre éditeur PDF, sans lien, porte un nom proche, voir la [note de l'éditeur](https://pdfcraft.ai/blog/pdfcraft-ai-vs-artcraft-pdfcraft/). Prix en dollars US ; les prix en France peuvent varier."
      },
      "overview": {
        "id": "what-is",
        "title": "Qu'est-ce que PDF Craft ?",
        "content": [
          "**PDF Craft est une bibliothèque pour les livres numérisés, articles de recherche et documents techniques.** Elle reconnaît texte, chapitres, notes, tableaux, formules et images et écrit du Markdown ou de l’EPUB.",
          "Elle peut aussi traduire un PDF ou un EPUB, produire un EPUB bilingue ou réécrire la traduction sur les pages d'origine."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**La bibliothèque est gratuite sur Python Package Index ; le service hébergé et les applications utilisent des crédits.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Installation standard",
            "Détails": "`pip install pdf-craft`, depuis [PyPI](https://pypi.org/project/pdf-craft/) ; OCR distant"
          },
          {
            "Élément": "Installation OCR local",
            "Détails": "`pip install \"pdf-craft[local]\"`, carte NVIDIA CUDA"
          },
          {
            "Élément": "Conversion hébergée",
            "Détails": "Envoi dans le navigateur, payé en crédits"
          },
          {
            "Élément": "Site web",
            "Détails": "[pdfcraft.ai](https://pdfcraft.ai)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[oomol.com/privacy](https://oomol.com/privacy)"
          },
          {
            "Élément": "Applications bureau et iOS",
            "Détails": "[Lecteurs pour Windows, Mac et iOS](https://pdfcraft.ai/download/) ; conversion en ligne"
          },
          {
            "Élément": "Code source",
            "Détails": "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft)"
          }
        ],
        "note": "Version examinée : 2.7.1. La sortie en PDF traduit demande aussi Ghostscript et des polices locales adaptées."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Chaque fonction est décrite par l'éditeur ; aucune n'a été testée.**"
        ],
        "items": [
          "**PDF vers Markdown ou EPUB.** Avec images, chapitres et notes.",
          "**Hors ligne après installation.** `local_only=True` bloque tout nouveau téléchargement une fois les modèles en cache.",
          "**Choix de l’OCR.** Modèles locaux, services DeepSeek ou Baidu, ou MiniCPM-OCR via un service que l’on peut héberger.",
          "**Traduction.** EPUB traduit ou bilingue et pages PDF traduites.",
          "**API et MCP.** Le service hébergé propose une API REST et un serveur MCP distant."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La destination des pages dépend du chemin choisi.** L’OCR local les traite sur votre carte graphique ; l’OCR distant les envoie au fournisseur configuré ; le site transfère le fichier à OOMOL.",
          "La [politique de confidentialité](https://oomol.com/privacy) désigne Oomol Studio Limited à Hong Kong comme responsable et indique que les contenus privés ne servent pas à entraîner des modèles d’IA. Les modèles se téléchargent depuis Hugging Face à la première utilisation."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a examiné ni le trafic réseau ni le service hébergé."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n'avons pas pu vérifier",
        "items": [
          "**Précision de l’OCR.** Aucun scan n’a été converti ; selon l’éditeur, le résultat dépend du scan, de la mise en page et du modèle.",
          "**Mémoire.** Aucune VRAM minimale n’est publiée.",
          "**Conservation en ligne.** La durée de conservation des fichiers envoyés n’a pas été vérifiée.",
          "**Vitesse.** Aucun temps n’a été mesuré."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Fonctionne sur",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Marker](/fr/power-local-llm/marker-review)",
            "Fonctionne sur": "Mac, Windows, Linux",
            "Prix / licence": "Code Apache-2.0 ; modèles à part",
            "Différence principale": "Les poids des modèles ont leurs limites"
          },
          {
            "Application": "[MinerU](/fr/power-local-llm/mineru-review)",
            "Fonctionne sur": "Mac, Windows, Linux",
            "Prix / licence": "MinerU Open Source License",
            "Différence principale": "Client de bureau ; licence avec conditions"
          },
          {
            "Application": "[Docling](/fr/power-local-llm/docling-review)",
            "Fonctionne sur": "Mac, Windows, Linux",
            "Prix / licence": "MIT",
            "Différence principale": "Lit aussi les formats Office et web"
          }
        ],
        "note": "Vérifiez les conditions actuelles dans chaque avis ; aucun n’a été comparé par un test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je utiliser PDF Craft sur un Mac ?",
            "a": "La bibliothèque et l'OCR distant s'installent sur Mac, mais l'OCR local exige une carte NVIDIA CUDA."
          },
          {
            "q": "PDF Craft est-il gratuit ?",
            "a": "La bibliothèque est sous licence MIT. Les fournisseurs d'OCR distant et le site facturent l'usage."
          },
          {
            "q": "Faut-il Internet ?",
            "a": "L'OCR local peut fonctionner hors ligne une fois les modèles en cache ; l'OCR et la traduction à distance, non."
          },
          {
            "q": "Quelles sorties produit-il ?",
            "a": "Markdown, EPUB, EPUB traduit ou bilingue et PDF traduit."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "PDF Craft convient à qui convertit des livres numérisés avec une carte NVIDIA, ou accepte d'envoyer les pages à un service. Sans cette carte, il dépend d'un service d'OCR : choisissez un autre convertisseur si les documents doivent rester sur l'ordinateur."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site PDF Craft](https://pdfcraft.ai) — service et applications, consulté le 25 décembre 2026.",
          "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft) — licence et README, consultés le 25 décembre 2026.",
          "[Guide d'installation](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md) et [moteurs OCR](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/OCR_BACKENDS.md) — consultés le 25 décembre 2026.",
          "[Page des tarifs](https://pdfcraft.ai/recharge/) et [comparatif des coûts](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/) — consultés le 25 décembre 2026.",
          "[Page À propos](https://pdfcraft.ai/about/) et [politique de confidentialité](https://oomol.com/privacy) — consultées le 25 décembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Analyseurs PDF locaux comparés](/fr/power-local-llm/local-pdf-parsers-compared) — les convertisseurs côte à côte.",
          "[Avis Marker](/fr/power-local-llm/marker-review) — PDF vers Markdown.",
          "[Avis MinerU](/fr/power-local-llm/mineru-review) — analyse de documents.",
          "[Avis Docling](/fr/power-local-llm/docling-review) — bibliothèque de conversion.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "PDF Craft: OCR local solo con una GPU NVIDIA CUDA",
    "seoTitle": "PDF Craft: OCR local solo con una GPU NVIDIA CUDA",
    "intro": "PDF Craft es una biblioteca de Python de OOMOL con licencia MIT que convierte PDF escaneados en Markdown o EPUB, con un servicio alojado de pago en su [sitio web oficial](https://pdfcraft.ai). Este análisis se basa en el sitio, la documentación, la página de precios y el código fuente, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado PDF Craft.",
    "metaDescription": "Análisis de PDF Craft: PDF escaneados a Markdown o EPUB. El OCR local exige GPU NVIDIA; la instalación estándar y la web envían las páginas fuera.",
    "twitterDescription": "PDF Craft: de PDF escaneados a Markdown o EPUB. El OCR local necesita una GPU NVIDIA CUDA.",
    "audience": "Usuarios de Python con libros o artículos escaneados que quieren saber si sus páginas salen del equipo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis PDF Craft",
    "targetKeywords": [
      "análisis PDF Craft",
      "pdf craft ocr local",
      "pdf-craft python",
      "convertir pdf escaneado a epub",
      "pdf craft precios",
      "pdf escaneado a markdown",
      "pdfcraft.ai"
    ],
    "current_models_mentioned": [
      "DeepSeek OCR",
      "DeepSeek OCR 2",
      "Unlimited OCR",
      "MiniCPM-OCR"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA GPU"
    ],
    "leadAnswerBlock": "**PDF Craft convierte PDF escaneados en Markdown o EPUB y puede ejecutar el OCR en tu propia GPU NVIDIA.** **En cambio, la instalación estándar y el servicio web envían las páginas a un servidor remoto.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿PDF Craft funciona en local?",
        "answer": "Sí, con el extra local de la biblioteca de Python y una GPU NVIDIA con CUDA. La instalación estándar usa OCR remoto y la web convierte en la nube.",
        "bullets": [
          "Python 3.11 a 3.13 y Poppler; NVIDIA CUDA para OCR local.",
          "Biblioteca MIT; servicio alojado cobrado en créditos.",
          "Versión 2.7.1; último cambio en el repositorio el 18 de diciembre de 2026."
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
        "label": "Antes de instalar PDF Craft",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es PDF Craft?",
        "anchor": "what-is"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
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
            "text": "PDF Craft es una biblioteca de Python de código abierto que convierte PDF escaneados en Markdown o EPUB con OCR local o remoto."
          },
          {
            "type": "plain-terms",
            "text": "Le das un libro escaneado y obtienes texto editable o un libro electrónico. Mantenerlo todo en tu PC requiere una GPU NVIDIA y algo de configuración."
          }
        ],
        "items": [
          "Mantenimiento: la versión 2.7.1 se publicó el 12 de diciembre de 2026 y el repositorio cambió de nuevo el 18 de diciembre de 2026.",
          "OCR local: DeepSeek OCR, DeepSeek OCR 2 o Unlimited OCR en una GPU CUDA.",
          "Remoto: la instalación estándar y [pdfcraft.ai](https://pdfcraft.ai) envían las páginas a un servicio.",
          "La traducción usa un modelo de lenguaje aparte, que puede ser remoto aunque el OCR sea local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio, la documentación, los precios y el repositorio, leídos el 25 de diciembre de 2026. No se probó la calidad de conversión."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar PDF Craft",
        "content": "**Decide entre OCR local o remoto antes de darle documentos privados.**",
        "items": [
          "Lo que no se dice de entrada: `pip install pdf-craft`, el comando del inicio rápido, usa OCR remoto. El OCR en el equipo requiere el extra `[local]`, un PyTorch compatible con CUDA y archivos de modelo, según la [guía de instalación](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md).",
          "Hardware: según la [comparativa del autor](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/), los Mac y los equipos sin GPU NVIDIA no pueden usar el modo local. No se publica un mínimo de VRAM.",
          "Traducción: el [README](https://github.com/oomol-lab/pdf-craft) advierte que usar un modelo remoto para traducir o analizar el índice sigue enviando ese contenido fuera.",
          "Coste de la web: en la [página de precios](https://pdfcraft.ai/recharge/) 1 crédito equivale a 1 dólar estadounidense; el autor indica 0,90 dólares por 100 páginas en la conversión estándar y ofrece suscripciones opcionales.",
          "Alternativas: [Marker](/es/power-local-llm/marker-review), [MinerU](/es/power-local-llm/mineru-review) o [Docling](/es/power-local-llm/docling-review), cada uno con sus requisitos y licencia."
        ],
        "note": "Todos los puntos salen de las páginas del autor. Otro editor de PDF sin relación tiene un nombre parecido, véase la [nota del autor](https://pdfcraft.ai/blog/pdfcraft-ai-vs-artcraft-pdfcraft/). Los precios en tu país pueden variar según impuestos locales."
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es PDF Craft?",
        "content": [
          "**PDF Craft es una biblioteca para libros escaneados, artículos de investigación y documentos técnicos.** Reconoce texto, capítulos, notas al pie, tablas, fórmulas e imágenes y escribe Markdown o EPUB.",
          "También puede traducir un PDF o EPUB, crear un EPUB bilingüe o escribir la traducción sobre las páginas originales."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**La biblioteca es gratuita en Python Package Index; el servicio alojado y las apps usan créditos.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Instalación estándar",
            "Detalles": "`pip install pdf-craft`, desde [PyPI](https://pypi.org/project/pdf-craft/); OCR remoto"
          },
          {
            "Elemento": "Instalación OCR local",
            "Detalles": "`pip install \"pdf-craft[local]\"`, GPU NVIDIA CUDA"
          },
          {
            "Elemento": "Conversión alojada",
            "Detalles": "Subida en el navegador, pago con créditos"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[pdfcraft.ai](https://pdfcraft.ai)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "[oomol.com/privacy](https://oomol.com/privacy)"
          },
          {
            "Elemento": "Apps de escritorio e iOS",
            "Detalles": "[Lectores para Windows, Mac e iOS](https://pdfcraft.ai/download/); conversión en la nube"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft)"
          }
        ],
        "note": "Versión analizada: 2.7.1. Para generar un PDF traducido también hacen falta Ghostscript y fuentes locales adecuadas."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Cada función la describe el autor; ninguna se ha probado.**"
        ],
        "items": [
          "**De PDF a Markdown o EPUB.** Con imágenes, capítulos y notas.",
          "**Sin conexión tras la configuración.** `local_only=True` impide más descargas cuando los modelos ya están guardados.",
          "**OCR a elegir.** Modelos locales, los servicios de DeepSeek o Baidu, o MiniCPM-OCR mediante un servicio que puedes alojar.",
          "**Traducción.** EPUB traducido o bilingüe y páginas PDF traducidas.",
          "**API y MCP.** El servicio alojado tiene una API REST y un servidor MCP remoto."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El destino de las páginas depende de la vía elegida.** El OCR local las procesa en tu GPU; el remoto las envía al proveedor configurado; la web sube el archivo a OOMOL.",
          "La [política de privacidad](https://oomol.com/privacy) nombra a Oomol Studio Limited, en Hong Kong, como responsable y dice que el contenido privado no se usa para entrenar modelos de IA. Los modelos se descargan de Hugging Face al primer uso."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no inspeccionó el tráfico de red ni el servicio alojado."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Precisión del OCR.** No se convirtió ningún escaneo; según el autor, el resultado depende del escaneo, la maquetación y el modelo.",
          "**Memoria.** No se publica un mínimo de VRAM.",
          "**Conservación en línea.** No se verificó cuánto se guardan los archivos subidos.",
          "**Velocidad.** No se midieron tiempos."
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
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Marker](/es/power-local-llm/marker-review)",
            "Funciona en": "Mac, Windows, Linux",
            "Precio / licencia": "Código Apache-2.0; modelos aparte",
            "Diferencia principal": "Los pesos tienen sus propios límites"
          },
          {
            "Aplicación": "[MinerU](/es/power-local-llm/mineru-review)",
            "Funciona en": "Mac, Windows, Linux",
            "Precio / licencia": "MinerU Open Source License",
            "Diferencia principal": "Cliente de escritorio; licencia con condiciones"
          },
          {
            "Aplicación": "[Docling](/es/power-local-llm/docling-review)",
            "Funciona en": "Mac, Windows, Linux",
            "Precio / licencia": "MIT",
            "Diferencia principal": "También lee formatos Office y web"
          }
        ],
        "note": "Comprueba las condiciones actuales en cada análisis; ninguno se probó frente a PDF Craft."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar PDF Craft en un Mac?",
            "a": "La biblioteca y el OCR remoto se instalan en Mac, pero el OCR local necesita una GPU NVIDIA CUDA."
          },
          {
            "q": "¿PDF Craft es gratis?",
            "a": "La biblioteca tiene licencia MIT. Los proveedores de OCR remoto y la web cobran por el uso."
          },
          {
            "q": "¿Necesita internet?",
            "a": "El OCR local puede funcionar sin conexión con los modelos guardados; el OCR y la traducción remotos, no."
          },
          {
            "q": "¿Qué salidas genera?",
            "a": "Markdown, EPUB, EPUB traducido o bilingüe y PDF traducido."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "PDF Craft encaja con quien convierte libros escaneados y tiene una GPU NVIDIA, o no le importa enviar las páginas a un servicio. Sin esa GPU depende de un servicio de OCR: elige otro conversor si los documentos deben quedarse en tu equipo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de PDF Craft](https://pdfcraft.ai) — servicio y apps, consultado el 25 de diciembre de 2026.",
          "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft) — licencia y README, consultados el 25 de diciembre de 2026.",
          "[Guía de instalación](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md) y [motores OCR](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/OCR_BACKENDS.md) — consultados el 25 de diciembre de 2026.",
          "[Página de precios](https://pdfcraft.ai/recharge/) y [comparativa de costes](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/) — consultadas el 25 de diciembre de 2026.",
          "[Página Acerca de](https://pdfcraft.ai/about/) y [política de privacidad](https://oomol.com/privacy) — consultadas el 25 de diciembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Analizadores de PDF locales comparados](/es/power-local-llm/local-pdf-parsers-compared) — conversores lado a lado.",
          "[Análisis de Marker](/es/power-local-llm/marker-review) — de PDF a Markdown.",
          "[Análisis de MinerU](/es/power-local-llm/mineru-review) — análisis de documentos.",
          "[Análisis de Docling](/es/power-local-llm/docling-review) — biblioteca de conversión.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "PDF Craft: o OCR local só roda com GPU NVIDIA CUDA",
    "seoTitle": "PDF Craft: o OCR local só roda com GPU NVIDIA CUDA",
    "intro": "O PDF Craft é uma biblioteca Python da OOMOL, sob licença MIT, que transforma PDFs digitalizados em Markdown ou EPUB, com um serviço hospedado pago no [site oficial](https://pdfcraft.ai). Esta análise se baseia no site, na documentação, na página de preços e no código-fonte, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o PDF Craft.",
    "metaDescription": "Análise do PDF Craft: PDF digitalizado em Markdown ou EPUB. O OCR local exige GPU NVIDIA; a instalação padrão e o site enviam as páginas para fora.",
    "twitterDescription": "PDF Craft: de PDFs digitalizados para Markdown ou EPUB. O OCR local precisa de GPU NVIDIA CUDA.",
    "audience": "Usuários de Python com livros ou artigos digitalizados que querem saber se as páginas saem do computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise PDF Craft",
    "targetKeywords": [
      "análise PDF Craft",
      "pdf craft ocr local",
      "pdf-craft python",
      "converter pdf digitalizado em epub",
      "pdf craft preço",
      "pdf escaneado em markdown",
      "pdfcraft.ai"
    ],
    "current_models_mentioned": [
      "DeepSeek OCR",
      "DeepSeek OCR 2",
      "Unlimited OCR",
      "MiniCPM-OCR"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA GPU"
    ],
    "leadAnswerBlock": "**O PDF Craft converte PDFs digitalizados em Markdown ou EPUB e pode rodar o OCR na sua própria GPU NVIDIA.** **Já a instalação padrão e o serviço on-line enviam as páginas a um servidor remoto.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O PDF Craft roda localmente?",
        "answer": "Sim, com o extra local da biblioteca Python e uma GPU NVIDIA com CUDA. A instalação padrão usa OCR remoto e o site converte na nuvem.",
        "bullets": [
          "Python 3.11 a 3.13 e Poppler; NVIDIA CUDA para OCR local.",
          "Biblioteca MIT; serviço hospedado cobrado em créditos.",
          "Versão 2.7.1; última alteração no repositório em 18 de dezembro de 2026."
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
        "label": "Antes de instalar o PDF Craft",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o PDF Craft?",
        "anchor": "what-is"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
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
        "label": "Veredicto",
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
            "text": "O PDF Craft é uma biblioteca Python de código aberto que converte PDFs digitalizados em Markdown ou EPUB com OCR local ou remoto."
          },
          {
            "type": "plain-terms",
            "text": "Você entrega um livro digitalizado e recebe texto editável ou um e-book. Manter tudo no seu PC exige GPU NVIDIA e alguma configuração."
          }
        ],
        "items": [
          "Manutenção: a versão 2.7.1 saiu em 12 de dezembro de 2026 e o repositório mudou de novo em 18 de dezembro de 2026.",
          "OCR local: DeepSeek OCR, DeepSeek OCR 2 ou Unlimited OCR em GPU CUDA.",
          "Remoto: a instalação padrão e o [pdfcraft.ai](https://pdfcraft.ai) enviam as páginas a um serviço.",
          "A tradução usa um modelo de linguagem separado, que pode ser remoto mesmo com OCR local."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, na documentação, nos preços e no repositório, lidos em 25 de dezembro de 2026. A qualidade da conversão não foi testada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o PDF Craft",
        "content": "**Escolha entre OCR local e remoto antes de entregar documentos privados.**",
        "items": [
          "O que não aparece de cara: `pip install pdf-craft`, o comando do início rápido, usa OCR remoto. O OCR no aparelho exige o extra `[local]`, um PyTorch compatível com CUDA e arquivos de modelo, conforme o [guia de instalação](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md).",
          "Hardware: segundo o [comparativo do autor](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/), Macs e computadores sem GPU NVIDIA não podem usar o modo local. Não há VRAM mínima publicada.",
          "Tradução: o [README](https://github.com/oomol-lab/pdf-craft) avisa que usar um modelo remoto para traduzir ou analisar o sumário ainda envia esse conteúdo para fora.",
          "Custo do site: na [página de preços](https://pdfcraft.ai/recharge/), 1 crédito vale 1 dólar americano; o autor informa 0,90 dólar por 100 páginas na conversão padrão e oferece assinaturas opcionais.",
          "Alternativas: [Marker](/pt/power-local-llm/marker-review), [MinerU](/pt/power-local-llm/mineru-review) ou [Docling](/pt/power-local-llm/docling-review), cada um com suas exigências e licença."
        ],
        "note": "Todos os pontos vêm das páginas do autor. Outro editor de PDF, sem relação, tem nome parecido; veja a [nota do autor](https://pdfcraft.ai/blog/pdfcraft-ai-vs-artcraft-pdfcraft/). Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o PDF Craft?",
        "content": [
          "**O PDF Craft é uma biblioteca para livros digitalizados, artigos científicos e documentos técnicos.** Reconhece texto, capítulos, notas de rodapé, tabelas, fórmulas e imagens e grava Markdown ou EPUB.",
          "Também traduz um PDF ou EPUB, gera EPUB bilíngue ou escreve a tradução sobre as páginas originais."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**A biblioteca é gratuita no Python Package Index; o serviço hospedado e os apps usam créditos.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Instalação padrão",
            "Detalhes": "`pip install pdf-craft`, do [PyPI](https://pypi.org/project/pdf-craft/); OCR remoto"
          },
          {
            "Item": "Instalação do OCR local",
            "Detalhes": "`pip install \"pdf-craft[local]\"`, GPU NVIDIA CUDA"
          },
          {
            "Item": "Conversão hospedada",
            "Detalhes": "Envio no navegador, pago com créditos"
          },
          {
            "Item": "Site",
            "Detalhes": "[pdfcraft.ai](https://pdfcraft.ai)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[oomol.com/privacy](https://oomol.com/privacy)"
          },
          {
            "Item": "Apps desktop e iOS",
            "Detalhes": "[Leitores para Windows, Mac e iOS](https://pdfcraft.ai/download/); conversão on-line"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft)"
          }
        ],
        "note": "Versão analisada: 2.7.1. Para gerar PDF traduzido também são necessários o Ghostscript e fontes locais adequadas."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Cada recurso é descrito pelo autor; nenhum foi testado.**"
        ],
        "items": [
          "**De PDF para Markdown ou EPUB.** Com imagens, capítulos e notas.",
          "**Offline depois da configuração.** `local_only=True` impede novos downloads quando os modelos já estão salvos.",
          "**OCR à escolha.** Modelos locais, serviços da DeepSeek ou Baidu, ou MiniCPM-OCR por um serviço que você pode hospedar.",
          "**Tradução.** EPUB traduzido ou bilíngue e páginas de PDF traduzidas.",
          "**API e MCP.** O serviço hospedado tem API REST e um servidor MCP remoto."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O destino das páginas depende do caminho escolhido.** O OCR local as processa na sua GPU; o remoto as envia ao provedor configurado; o site sobe o arquivo para a OOMOL.",
          "A [política de privacidade](https://oomol.com/privacy) indica a Oomol Studio Limited, em Hong Kong, como controladora e diz que o conteúdo privado não é usado para treinar modelos de IA. Os modelos são baixados do Hugging Face no primeiro uso."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não inspecionou o tráfego de rede nem o serviço hospedado."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Precisão do OCR.** Nenhum documento foi convertido; segundo o autor, o resultado depende da digitalização, do layout e do modelo.",
          "**Memória.** Não há VRAM mínima publicada.",
          "**Retenção on-line.** Não se verificou por quanto tempo os arquivos enviados são guardados.",
          "**Velocidade.** Nenhum tempo foi medido."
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
            "Aplicativo": "[Marker](/pt/power-local-llm/marker-review)",
            "Roda em": "Mac, Windows, Linux",
            "Preço / licença": "Código Apache-2.0; modelos à parte",
            "Principal diferença": "Os pesos têm limites próprios de licença"
          },
          {
            "Aplicativo": "[MinerU](/pt/power-local-llm/mineru-review)",
            "Roda em": "Mac, Windows, Linux",
            "Preço / licença": "MinerU Open Source License",
            "Principal diferença": "Cliente desktop; licença com condições"
          },
          {
            "Aplicativo": "[Docling](/pt/power-local-llm/docling-review)",
            "Roda em": "Mac, Windows, Linux",
            "Preço / licença": "MIT",
            "Principal diferença": "Também lê formatos Office e web"
          }
        ],
        "note": "Confira os termos atuais em cada análise; nenhum foi testado contra o PDF Craft."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar o PDF Craft no Mac?",
            "a": "A biblioteca e o OCR remoto se instalam no Mac, mas o OCR local precisa de GPU NVIDIA CUDA."
          },
          {
            "q": "O PDF Craft é gratuito?",
            "a": "A biblioteca tem licença MIT. Provedores de OCR remoto e o site cobram pelo uso."
          },
          {
            "q": "Precisa de internet?",
            "a": "O OCR local pode funcionar offline com os modelos salvos; OCR e tradução remotos, não."
          },
          {
            "q": "Quais saídas ele gera?",
            "a": "Markdown, EPUB, EPUB traduzido ou bilíngue e PDF traduzido."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O PDF Craft serve a quem converte livros digitalizados e tem GPU NVIDIA, ou não se importa em enviar as páginas a um serviço. Sem essa GPU, ele depende de um serviço de OCR: escolha outro conversor se os documentos precisam ficar no seu computador."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do PDF Craft](https://pdfcraft.ai) — serviço e apps, consultado em 25 de dezembro de 2026.",
          "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft) — licença e README, consultados em 25 de dezembro de 2026.",
          "[Guia de instalação](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md) e [motores de OCR](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/OCR_BACKENDS.md) — consultados em 25 de dezembro de 2026.",
          "[Página de preços](https://pdfcraft.ai/recharge/) e [comparativo de custos](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/) — consultados em 25 de dezembro de 2026.",
          "[Página Sobre](https://pdfcraft.ai/about/) e [política de privacidade](https://oomol.com/privacy) — consultadas em 25 de dezembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Leitores de PDF locais comparados](/pt/power-local-llm/local-pdf-parsers-compared) — conversores lado a lado.",
          "[Análise do Marker](/pt/power-local-llm/marker-review) — de PDF para Markdown.",
          "[Análise do MinerU](/pt/power-local-llm/mineru-review) — análise de documentos.",
          "[Análise do Docling](/pt/power-local-llm/docling-review) — biblioteca de conversão.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "PDF Craftレビュー：端末内OCRはNVIDIA GPU必須",
    "seoTitle": "PDF Craftレビュー：端末内OCRはNVIDIA GPU必須",
    "intro": "PDF Craftは、スキャンしたPDFをMarkdownやEPUBに変換する、OOMOL製のMITライセンスのPythonライブラリで、[公式サイト](https://pdfcraft.ai)には有料のオンラインサービスもあります。この記事は2026年12月25日に読んだ公式サイト、ドキュメント、料金ページ、ソースコードに基づきます。PromptQuorumはPDF Craftをインストールもテストもしていません。",
    "metaDescription": "PDF Craftレビュー：スキャンPDFをMarkdownやEPUBに変換。端末内OCRにはNVIDIA GPUが必要で、標準インストールと公式サイトはページを外部に送ります。",
    "twitterDescription": "PDF CraftはスキャンPDFをMarkdownやEPUBに変換。端末内OCRはNVIDIA CUDA GPUが必要です。",
    "audience": "スキャンした書籍や論文があり、ページがPCの外に出るか知りたいPythonユーザー。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "PDF Craft レビュー",
    "targetKeywords": [
      "PDF Craft レビュー",
      "pdf craft ローカル ocr",
      "pdf-craft python",
      "スキャンpdf epub 変換",
      "pdf craft 料金",
      "スキャンpdf markdown",
      "pdfcraft.ai"
    ],
    "current_models_mentioned": [
      "DeepSeek OCR",
      "DeepSeek OCR 2",
      "Unlimited OCR",
      "MiniCPM-OCR"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA GPU"
    ],
    "leadAnswerBlock": "**PDF CraftはスキャンPDFをMarkdownやEPUBに変換し、OCRを自分のNVIDIA GPUで実行できます。** **一方、標準インストールとオンラインサービスはページを外部のサーバーに送ります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "PDF Craftはローカルで動きますか？",
        "answer": "はい。Pythonライブラリのlocal追加機能と、CUDA対応のNVIDIA GPUがあれば動きます。標準インストールは外部OCRを使い、公式サイトはクラウドで変換します。",
        "bullets": [
          "Python 3.11〜3.13とPoppler。端末内OCRにはNVIDIA CUDA。",
          "ライブラリはMIT。オンラインサービスはクレジット制。",
          "バージョン2.7.1、リポジトリの最新変更は2026年12月18日。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "PDF Craftを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "PDF Craftとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できる機能",
        "anchor": "key-features"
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
            "text": "PDF Craftは、端末内または外部のOCRでスキャンPDFをMarkdownやEPUBに変換するオープンソースのPythonライブラリです。"
          },
          {
            "type": "plain-terms",
            "text": "スキャンした本を渡すと、編集できる文章や電子書籍になります。すべてをPC内で行うにはNVIDIAのGPUと設定が必要です。"
          }
        ],
        "items": [
          "更新状況：バージョン2.7.1は2026年12月12日公開で、12月18日にもリポジトリが更新されています。",
          "端末内OCR：CUDA GPUでDeepSeek OCR、DeepSeek OCR 2、Unlimited OCR。",
          "外部処理：標準インストールと[pdfcraft.ai](https://pdfcraft.ai)はページをサービスに送ります。",
          "翻訳は別の言語モデルを使い、OCRが端末内でも外部になる場合があります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、ドキュメント、料金ページ、リポジトリを2026年12月25日に確認した内容です。変換品質は試していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "PDF Craftを入れる前に",
        "content": "**個人の文書を扱う前に、端末内OCRか外部OCRかを決めてください。**",
        "items": [
          "最初は目立たない点：クイックスタートの`pip install pdf-craft`は外部OCRを使います。端末内OCRには`[local]`、CUDA対応のPyTorch、モデルファイルが必要です（[インストール案内](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md)）。",
          "ハードウェア：[開発者の比較記事](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/)によると、MacやNVIDIA GPUのないPCはローカルモードを使えません。必要なVRAMの最小値は公表されていません。",
          "翻訳：[README](https://github.com/oomol-lab/pdf-craft)によると、翻訳や目次解析に外部の言語モデルを使えば、その内容は外部に送られます。",
          "サイトの費用：[料金ページ](https://pdfcraft.ai/recharge/)では1クレジットが1米ドルで、標準変換は100ページあたり0.90ドルと開発者は示しています。任意の定期プランもあります。",
          "代替：[Marker](/ja/power-local-llm/marker-review)、[MinerU](/ja/power-local-llm/mineru-review)、[Docling](/ja/power-local-llm/docling-review)。必要な環境とライセンスはそれぞれ異なります。"
        ],
        "note": "いずれも開発者のページに基づきます。名前の似た無関係のPDF編集ソフトがあります（[開発者の説明](https://pdfcraft.ai/blog/pdfcraft-ai-vs-artcraft-pdfcraft/)）。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "overview": {
        "id": "what-is",
        "title": "PDF Craftとは",
        "content": [
          "**PDF Craftはスキャンした書籍、研究論文、技術文書向けのライブラリです。** 本文、章、脚注、表、数式、画像を認識し、MarkdownやEPUBを出力します。",
          "PDFやEPUBの翻訳、対訳EPUBの作成、訳文の元ページへの書き戻しにも対応します。[日本語のREADME](https://github.com/oomol-lab/pdf-craft/blob/main/docs/readmes/README-ja.md)もあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**ライブラリはPython Package Indexから無料で入手でき、オンラインサービスとアプリはクレジットを使います。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "標準インストール",
            "内容": "`pip install pdf-craft`（[PyPI](https://pypi.org/project/pdf-craft/)）、外部OCR"
          },
          {
            "項目": "端末内OCRの導入",
            "内容": "`pip install \"pdf-craft[local]\"`、NVIDIA CUDA GPU"
          },
          {
            "項目": "オンライン変換",
            "内容": "ブラウザーでアップロード、クレジット払い"
          },
          {
            "項目": "公式サイト",
            "内容": "[pdfcraft.ai](https://pdfcraft.ai)"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[oomol.com/privacy](https://oomol.com/privacy)"
          },
          {
            "項目": "デスクトップ・iOSアプリ",
            "内容": "[Windows・Mac・iOS向けリーダー](https://pdfcraft.ai/download/)、変換はオンライン"
          },
          {
            "項目": "ソースコード",
            "内容": "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft)"
          }
        ],
        "note": "確認した版は2.7.1です。翻訳PDFの出力にはGhostscriptと適したフォントも必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "content": [
          "**以下は開発者の説明にある機能で、いずれも試していません。**"
        ],
        "items": [
          "**PDFからMarkdownやEPUBへ。** 画像、章、脚注を含みます。",
          "**設定後はオフライン。** モデルを保存した後は`local_only=True`で追加ダウンロードを止められます。",
          "**OCRを選択。** 端末内モデル、DeepSeekやBaiduのサービス、自分で運用もできるMiniCPM-OCRサービス。",
          "**翻訳。** 翻訳版や対訳のEPUB、翻訳したPDFページ。",
          "**APIとMCP。** オンラインサービスにはREST APIとリモートMCPサーバーがあります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ページの送り先は選んだ方法で決まります。** 端末内OCRはGPUで処理し、外部OCRは設定した事業者に送り、公式サイトはファイルをOOMOLにアップロードします。",
          "[プライバシーポリシー](https://oomol.com/privacy)は、香港のOomol Studio Limitedを管理者とし、非公開の内容をAIモデルの学習に使わないとしています。モデルは初回にHugging Faceから取得します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumは通信内容もオンラインサービスも調べていません。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**OCR精度。** 変換は行っていません。開発者は、結果はスキャン品質、レイアウト、モデルに左右されるとしています。",
          "**必要メモリ。** VRAMの最小値は公表されていません。",
          "**保存期間。** アップロードしたファイルの保存期間は確認していません。",
          "**速度。** 時間は測っていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Marker](/ja/power-local-llm/marker-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "コードはApache-2.0、モデルは別条件",
            "主な違い": "モデルの重みに独自の制限"
          },
          {
            "アプリ": "[MinerU](/ja/power-local-llm/mineru-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "MinerU Open Source License",
            "主な違い": "デスクトップ版あり、追加条件"
          },
          {
            "アプリ": "[Docling](/ja/power-local-llm/docling-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "MIT",
            "主な違い": "OfficeやWeb形式も読める"
          }
        ],
        "note": "最新の条件は各レビューで確認してください。比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Macで使えますか？",
            "a": "ライブラリと外部OCRはMacに入れられますが、端末内OCRにはNVIDIA CUDA GPUが必要です。"
          },
          {
            "q": "PDF Craftは無料ですか？",
            "a": "ライブラリはMITライセンスです。外部OCR事業者と公式サイトは利用料がかかります。"
          },
          {
            "q": "インターネットは必要ですか？",
            "a": "モデルを保存すれば端末内OCRはオフラインで動きます。外部OCRや外部翻訳は接続が必要です。"
          },
          {
            "q": "出力形式は？",
            "a": "Markdown、EPUB、翻訳版や対訳のEPUB、翻訳PDFです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "PDF Craftは、スキャン本を変換し、NVIDIA GPUがあるか、ページをサービスに送ってもよい人に向きます。そのGPUがなければOCRサービスに頼ることになるため、文書をPC内に留めたい場合は別の変換ツールを選んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[PDF Craft公式サイト](https://pdfcraft.ai) — サービスとアプリ。2026年12月25日確認。",
          "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft) — ライセンスとREADME。2026年12月25日確認。",
          "[インストール案内](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md)と[OCRバックエンド](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/OCR_BACKENDS.md) — 2026年12月25日確認。",
          "[料金ページ](https://pdfcraft.ai/recharge/)と[費用の比較](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/) — 2026年12月25日確認。",
          "[会社情報](https://pdfcraft.ai/about/)と[プライバシーポリシー](https://oomol.com/privacy) — 2026年12月25日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルPDF解析ツールの比較](/ja/power-local-llm/local-pdf-parsers-compared) — 変換ツールを並べて比較。",
          "[Markerレビュー](/ja/power-local-llm/marker-review) — PDFをMarkdownに。",
          "[MinerUレビュー](/ja/power-local-llm/mineru-review) — 文書解析。",
          "[Doclingレビュー](/ja/power-local-llm/docling-review) — 文書変換ライブラリ。",
          "[ローカルLLMソフト一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "PDF Craft评测：本地OCR需NVIDIA显卡",
    "seoTitle": "PDF Craft评测：本地OCR需NVIDIA显卡",
    "intro": "PDF Craft是OOMOL推出的MIT许可Python库，可将扫描版PDF转换为Markdown或EPUB，其[官方网站](https://pdfcraft.ai)另有付费托管服务。本文依据2026年12月25日阅读的官网、文档、价格页和源代码撰写；PromptQuorum未安装也未测试PDF Craft。",
    "metaDescription": "PDF Craft评测：扫描PDF转Markdown或EPUB。本地OCR需要NVIDIA显卡；标准安装和官网服务会把页面发送到远程服务器处理，处理敏感文档前请先确认。",
    "twitterDescription": "PDF Craft：扫描PDF转Markdown或EPUB，本地OCR需要NVIDIA CUDA显卡。",
    "audience": "手头有扫描书籍或论文、想知道页面是否会离开电脑的Python用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "PDF Craft评测",
    "targetKeywords": [
      "PDF Craft评测",
      "pdf craft本地ocr",
      "pdf-craft python",
      "扫描pdf转epub",
      "pdf craft价格",
      "扫描pdf转markdown",
      "pdfcraft.ai"
    ],
    "current_models_mentioned": [
      "DeepSeek OCR",
      "DeepSeek OCR 2",
      "Unlimited OCR",
      "MiniCPM-OCR"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA GPU"
    ],
    "leadAnswerBlock": "**PDF Craft把扫描版PDF转换为Markdown或EPUB，并可在您自己的NVIDIA显卡上运行OCR。** **而标准安装和在线服务会把页面发送到远程服务器。**",
    "quickAnswerTop": {
      "zh": {
        "question": "PDF Craft能在本地运行吗？",
        "answer": "可以，需要Python库的local扩展和支持CUDA的NVIDIA显卡。标准安装使用远程OCR，官网则在云端转换。",
        "bullets": [
          "需要Python 3.11至3.13和Poppler；本地OCR需NVIDIA CUDA。",
          "库采用MIT许可证；托管服务按点数计费。",
          "版本2.7.1；仓库最近改动为2026年12月18日。"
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
        "label": "安装 PDF Craft 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "PDF Craft 是什么？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源可证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "我们未能核实的内容",
        "anchor": "who-should-not-use"
      },
      {
        "label": "同类工具与替代方案",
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
            "text": "PDF Craft是开源Python库，可用本地或远程OCR把扫描PDF转换为Markdown或EPUB。"
          },
          {
            "type": "plain-terms",
            "text": "把扫描书交给它，得到可编辑文本或电子书。想全部留在电脑上，需要NVIDIA显卡和一些配置。"
          }
        ],
        "items": [
          "维护情况：2.7.1版于2026年12月12日发布，仓库在12月18日又有改动。",
          "本地OCR：在CUDA显卡上运行DeepSeek OCR、DeepSeek OCR 2或Unlimited OCR。",
          "远程处理：标准安装和[pdfcraft.ai](https://pdfcraft.ai)会把页面发给服务。",
          "翻译使用单独的语言模型，即使OCR在本地，翻译也可能在远程。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官网、文档、价格页和仓库，阅读日期2026年12月25日。转换质量未经测试。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 PDF Craft 之前",
        "content": "**交给它私密文档前，先决定用本地还是远程OCR。**",
        "items": [
          "容易忽略：快速上手里的`pip install pdf-craft`使用远程OCR。本机OCR需要`[local]`扩展、匹配CUDA的PyTorch和模型文件，见[安装指南](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md)。",
          "硬件：[开发者的对比文章](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/)称，Mac和没有NVIDIA显卡的电脑无法使用本地模式。未公布最低显存要求。",
          "翻译：[README](https://github.com/oomol-lab/pdf-craft)指出，翻译或目录分析若使用远程语言模型，相应内容仍会发送出去。",
          "官网费用：[价格页](https://pdfcraft.ai/recharge/)规定1点数等于1美元；开发者标注标准转换每100页0.90美元，并提供可选订阅。",
          "替代方案：[Marker](/zh/power-local-llm/marker-review)、[MinerU](/zh/power-local-llm/mineru-review)或[Docling](/zh/power-local-llm/docling-review)，硬件要求和许可条款各不相同。"
        ],
        "note": "以上均来自开发者页面。另有一款无关的PDF编辑器名称相近，见[开发者说明](https://pdfcraft.ai/blog/pdfcraft-ai-vs-artcraft-pdfcraft/)。"
      },
      "overview": {
        "id": "what-is",
        "title": "PDF Craft 是什么？",
        "content": [
          "**PDF Craft是面向扫描书籍、研究论文和技术文档的库。** 它识别正文、章节、脚注、表格、公式和图片，并输出Markdown或EPUB。",
          "它还能翻译PDF或EPUB、生成双语EPUB，或把译文写回原页面。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**库可从Python Package Index免费获取；托管服务和应用使用账户点数。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "标准安装",
            "说明": "`pip install pdf-craft`（[PyPI](https://pypi.org/project/pdf-craft/)），远程OCR"
          },
          {
            "项目": "本地OCR安装",
            "说明": "`pip install \"pdf-craft[local]\"`，NVIDIA CUDA显卡"
          },
          {
            "项目": "在线转换",
            "说明": "浏览器上传，按点数付费"
          },
          {
            "项目": "官网",
            "说明": "[pdfcraft.ai](https://pdfcraft.ai)"
          },
          {
            "项目": "隐私政策",
            "说明": "[oomol.com/privacy](https://oomol.com/privacy)"
          },
          {
            "项目": "桌面与iOS应用",
            "说明": "[Windows、Mac、iOS阅读器](https://pdfcraft.ai/download/)；转换在线完成"
          },
          {
            "项目": "源代码",
            "说明": "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft)"
          }
        ],
        "note": "本文对应版本2.7.1。输出翻译版PDF还需要Ghostscript和合适的本地字体。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可证实的功能",
        "content": [
          "**以下功能来自开发者说明，均未测试。**"
        ],
        "items": [
          "**PDF转Markdown或EPUB。** 包含图片、章节和脚注。",
          "**配置后可离线。** 模型缓存后，`local_only=True`可阻止继续下载。",
          "**多种OCR。** 本地模型、DeepSeek或百度服务，或可自行部署的MiniCPM-OCR服务。",
          "**翻译。** 译文或双语EPUB，以及翻译后的PDF页面。",
          "**API与MCP。** 托管服务提供REST API和远程MCP服务器。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**页面去向取决于所选方式。** 本地OCR在显卡上处理；远程OCR发给所配置的服务商；官网会把文件上传至OOMOL。",
          "[隐私政策](https://oomol.com/privacy)称数据控制者为香港的Oomol Studio Limited，并表示不使用私人内容训练AI模型。模型在首次使用时从Hugging Face下载。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum未检查网络流量，也未检查托管服务。"
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们未能核实的内容",
        "items": [
          "**OCR准确度。** 未转换任何扫描件；开发者称结果取决于扫描质量、版式和模型。",
          "**显存需求。** 未公布最低显存。",
          "**在线保存期限。** 上传文件保存多久未经核实。",
          "**速度。** 未做计时。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类工具与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "运行平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Marker](/zh/power-local-llm/marker-review)",
            "运行平台": "Mac、Windows、Linux",
            "价格 / 许可证": "代码Apache-2.0；模型另有条款",
            "主要区别": "模型权重有自身许可限制"
          },
          {
            "应用": "[MinerU](/zh/power-local-llm/mineru-review)",
            "运行平台": "Mac、Windows、Linux",
            "价格 / 许可证": "MinerU Open Source License",
            "主要区别": "有桌面客户端；许可附加条款"
          },
          {
            "应用": "[Docling](/zh/power-local-llm/docling-review)",
            "运行平台": "Mac、Windows、Linux",
            "价格 / 许可证": "MIT",
            "主要区别": "还能读取Office和网页格式"
          }
        ],
        "note": "现行条款请查看各评测；未与PDF Craft做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Mac上能用吗？",
            "a": "库和远程OCR可在Mac安装，但本地OCR需要NVIDIA CUDA显卡。"
          },
          {
            "q": "PDF Craft免费吗？",
            "a": "库为MIT许可。远程OCR服务商和官网按使用收费。"
          },
          {
            "q": "需要联网吗？",
            "a": "模型缓存后本地OCR可离线；远程OCR和远程翻译需要联网。"
          },
          {
            "q": "能输出什么？",
            "a": "Markdown、EPUB、译文或双语EPUB以及翻译版PDF。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "PDF Craft适合要转换扫描书、并且有NVIDIA显卡或不介意把页面交给服务的人。没有这样的显卡时就需要依赖OCR服务；若文档必须留在电脑上，请选择其他转换工具。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[PDF Craft官网](https://pdfcraft.ai) — 服务与应用，2026年12月25日查阅。",
          "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft) — 许可证与README，2026年12月25日查阅。",
          "[安装指南](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md)和[OCR后端说明](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/OCR_BACKENDS.md) — 2026年12月25日查阅。",
          "[价格页](https://pdfcraft.ai/recharge/)和[费用对比](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/) — 2026年12月25日查阅。",
          "[关于页面](https://pdfcraft.ai/about/)和[隐私政策](https://oomol.com/privacy) — 2026年12月25日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[本地PDF解析工具对比](/zh/power-local-llm/local-pdf-parsers-compared) — 并排比较转换工具。",
          "[Marker评测](/zh/power-local-llm/marker-review) — PDF转Markdown。",
          "[MinerU评测](/zh/power-local-llm/mineru-review) — 文档解析。",
          "[Docling评测](/zh/power-local-llm/docling-review) — 文档转换库。",
          "[本地LLM软件目录](/zh/directory) — 完整的本地AI工具目录。"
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
    "title": "مراجعة PDF Craft: التعرف المحلي يتطلب بطاقة NVIDIA",
    "seoTitle": "مراجعة PDF Craft: التعرف المحلي يتطلب بطاقة NVIDIA",
    "intro": "PDF Craft مكتبة Python برخصة MIT من OOMOL تحوّل ملفات PDF الممسوحة إلى Markdown أو EPUB، ويقدم [الموقع الرسمي](https://pdfcraft.ai) خدمة مستضافة مدفوعة. تستند هذه المراجعة إلى الموقع والتوثيق وصفحة الأسعار والشيفرة المصدرية، وقُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum أداة PDF Craft ولم يختبرها.",
    "metaDescription": "مراجعة PDF Craft: تحويل PDF الممسوح إلى Markdown أو EPUB. التعرف المحلي يحتاج بطاقة NVIDIA، أما التثبيت القياسي والموقع فيرسلان الصفحات.",
    "twitterDescription": "PDF Craft: من PDF ممسوح إلى Markdown أو EPUB. التعرف المحلي يحتاج بطاقة NVIDIA CUDA.",
    "audience": "مستخدمو Python الذين لديهم كتب أو أبحاث ممسوحة ويريدون معرفة إن كانت صفحاتهم تغادر الحاسوب.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة PDF Craft",
    "targetKeywords": [
      "مراجعة PDF Craft",
      "pdf craft تعرف محلي",
      "pdf-craft python",
      "تحويل pdf ممسوح إلى epub",
      "أسعار pdf craft",
      "pdf ممسوح إلى markdown",
      "pdfcraft.ai"
    ],
    "current_models_mentioned": [
      "DeepSeek OCR",
      "DeepSeek OCR 2",
      "Unlimited OCR",
      "MiniCPM-OCR"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA GPU"
    ],
    "leadAnswerBlock": "**يحوّل PDF Craft ملفات PDF الممسوحة إلى Markdown أو EPUB ويمكنه تشغيل التعرف على النص على بطاقة NVIDIA لديك.** **أما التثبيت القياسي والخدمة عبر الإنترنت فيرسلان الصفحات إلى خادم بعيد.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل PDF Craft محليًا؟",
        "answer": "نعم، مع إضافة local في مكتبة Python وبطاقة NVIDIA تدعم CUDA. يستخدم التثبيت القياسي تعرفًا بعيدًا، ويحوّل الموقع في السحابة.",
        "bullets": [
          "Python من 3.11 إلى 3.13 وPoppler؛ وNVIDIA CUDA للتعرف المحلي.",
          "المكتبة برخصة MIT؛ والخدمة المستضافة بنظام رصيد.",
          "الإصدار 2.7.1، وآخر تغيير في المستودع في 18 ديسمبر 2026."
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
        "label": "قبل تثبيت PDF Craft",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو PDF Craft؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات تؤكدها المصادر",
        "anchor": "key-features"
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
        "label": "أسئلة شائعة",
        "anchor": "faq"
      },
      {
        "label": "الحكم",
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
            "text": "PDF Craft مكتبة Python مفتوحة المصدر تحوّل PDF الممسوح إلى Markdown أو EPUB بتعرف محلي أو بعيد."
          },
          {
            "type": "plain-terms",
            "text": "تعطيها كتابًا ممسوحًا فتحصل على نص قابل للتعديل أو كتاب إلكتروني. إبقاء كل شيء على جهازك يتطلب بطاقة NVIDIA وبعض الإعداد."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 2.7.1 في 12 ديسمبر 2026 وتغير المستودع مجددًا في 18 ديسمبر 2026.",
          "التعرف المحلي: DeepSeek OCR أو DeepSeek OCR 2 أو Unlimited OCR على بطاقة CUDA.",
          "المعالجة البعيدة: التثبيت القياسي و[pdfcraft.ai](https://pdfcraft.ai) يرسلان الصفحات إلى خدمة.",
          "تستخدم الترجمة نموذج لغة منفصلًا قد يكون بعيدًا حتى لو كان التعرف محليًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند هذا إلى الموقع والتوثيق وصفحة الأسعار والمستودع، وقُرئت في 25 ديسمبر 2026. لم تُختبر جودة التحويل."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت PDF Craft",
        "content": "**اختر بين التعرف المحلي والبعيد قبل أن تعطيها مستندات خاصة.**",
        "items": [
          "ما لا يظهر أولًا: الأمر `pip install pdf-craft` في البدء السريع يستخدم تعرفًا بعيدًا. التعرف على الجهاز يحتاج إضافة `[local]` وPyTorch متوافقًا مع CUDA وملفات النماذج، وفق [دليل التثبيت](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md).",
          "العتاد: تقول [مقارنة المطور](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/) إن أجهزة Mac والحواسيب بلا بطاقة NVIDIA لا تستطيع استخدام الوضع المحلي. ولا يُنشر حد أدنى لذاكرة الفيديو.",
          "الترجمة: يشير [README](https://github.com/oomol-lab/pdf-craft) إلى أن استخدام نموذج بعيد للترجمة أو تحليل الفهرس يرسل ذلك المحتوى للخارج.",
          "تكلفة الموقع: في [صفحة الأسعار](https://pdfcraft.ai/recharge/) يساوي الرصيد الواحد دولارًا أمريكيًا؛ ويذكر المطور 0.90 دولار لكل 100 صفحة في التحويل القياسي مع اشتراكات اختيارية.",
          "البدائل: [Marker](/ar/power-local-llm/marker-review) أو [MinerU](/ar/power-local-llm/mineru-review) أو [Docling](/ar/power-local-llm/docling-review)، ولكل منها متطلبات عتاد ورخصة خاصة."
        ],
        "note": "كل النقاط من صفحات المطور. ويوجد محرر PDF آخر لا علاقة له باسم مشابه، انظر [توضيح المطور](https://pdfcraft.ai/blog/pdfcraft-ai-vs-artcraft-pdfcraft/)."
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو PDF Craft؟",
        "content": [
          "**PDF Craft مكتبة للكتب الممسوحة والأبحاث والمستندات التقنية.** تتعرف على النص والفصول والحواشي والجداول والمعادلات والصور وتكتب Markdown أو EPUB.",
          "وتستطيع ترجمة PDF أو EPUB، وإنتاج EPUB ثنائي اللغة، أو كتابة الترجمة على الصفحات الأصلية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**المكتبة مجانية من Python Package Index؛ والخدمة المستضافة والتطبيقات تستخدم الرصيد.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "التثبيت القياسي",
            "التفاصيل": "`pip install pdf-craft` من [PyPI](https://pypi.org/project/pdf-craft/)، تعرف بعيد"
          },
          {
            "البند": "تثبيت التعرف المحلي",
            "التفاصيل": "`pip install \"pdf-craft[local]\"`، بطاقة NVIDIA CUDA"
          },
          {
            "البند": "التحويل المستضاف",
            "التفاصيل": "رفع من المتصفح والدفع بالرصيد"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[pdfcraft.ai](https://pdfcraft.ai)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[oomol.com/privacy](https://oomol.com/privacy)"
          },
          {
            "البند": "تطبيقات سطح المكتب وiOS",
            "التفاصيل": "[قارئ لـ Windows وMac وiOS](https://pdfcraft.ai/download/)؛ التحويل عبر الإنترنت"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft)"
          }
        ],
        "note": "الإصدار المراجَع 2.7.1. يحتاج إخراج PDF مترجم أيضًا إلى Ghostscript وخطوط محلية مناسبة."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**كل ميزة أدناه يصفها المطور، ولم تُختبر أي منها.**"
        ],
        "items": [
          "**من PDF إلى Markdown أو EPUB.** مع الصور والفصول والحواشي.",
          "**دون اتصال بعد الإعداد.** يمنع `local_only=True` أي تنزيل جديد بعد حفظ النماذج.",
          "**اختيار محرك التعرف.** نماذج محلية، أو خدمات DeepSeek وBaidu، أو MiniCPM-OCR عبر خدمة يمكنك استضافتها.",
          "**الترجمة.** كتب EPUB مترجمة أو ثنائية اللغة وصفحات PDF مترجمة.",
          "**API وMCP.** للخدمة المستضافة واجهة REST وخادم MCP بعيد."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**وجهة الصفحات تعتمد على المسار المختار.** التعرف المحلي يعالجها على بطاقتك، والبعيد يرسلها إلى المزود المضبوط، والموقع يرفع الملف إلى OOMOL.",
          "تسمي [سياسة الخصوصية](https://oomol.com/privacy) شركة Oomol Studio Limited في هونغ كونغ مسؤولة عن البيانات، وتقول إن المحتوى الخاص لا يُستخدم لتدريب نماذج الذكاء الاصطناعي. وتُنزّل النماذج من Hugging Face عند أول استخدام."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يفحص PromptQuorum حركة الشبكة ولا الخدمة المستضافة."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**دقة التعرف.** لم يُحوَّل أي مسح؛ ويقول المطور إن النتيجة تعتمد على جودة المسح والتخطيط والنموذج.",
          "**الذاكرة.** لا يُنشر حد أدنى لذاكرة الفيديو.",
          "**مدة الحفظ.** لم يُتحقق من مدة حفظ الملفات المرفوعة.",
          "**السرعة.** لم يُقس أي زمن."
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
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Marker](/ar/power-local-llm/marker-review)",
            "يعمل على": "Mac، Windows، Linux",
            "السعر / الترخيص": "الشيفرة Apache-2.0 والنماذج بشروط",
            "الفرق الرئيسي": "لأوزان النموذج قيود ترخيص خاصة"
          },
          {
            "التطبيق": "[MinerU](/ar/power-local-llm/mineru-review)",
            "يعمل على": "Mac، Windows، Linux",
            "السعر / الترخيص": "MinerU Open Source License",
            "الفرق الرئيسي": "له تطبيق مكتبي ورخصة بشروط"
          },
          {
            "التطبيق": "[Docling](/ar/power-local-llm/docling-review)",
            "يعمل على": "Mac، Windows، Linux",
            "السعر / الترخيص": "MIT",
            "الفرق الرئيسي": "يقرأ أيضًا صيغ Office والويب"
          }
        ],
        "note": "تحقق من الشروط الحالية في كل مراجعة؛ ولم تُختبر أي منها مقابل PDF Craft."
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "هل أستخدم PDF Craft على Mac؟",
            "a": "يمكن تثبيت المكتبة والتعرف البعيد على Mac، لكن التعرف المحلي يحتاج بطاقة NVIDIA CUDA."
          },
          {
            "q": "هل PDF Craft مجاني؟",
            "a": "المكتبة برخصة MIT. أما مزودو التعرف البعيد والموقع فيتقاضون رسوم الاستخدام."
          },
          {
            "q": "هل يحتاج إلى الإنترنت؟",
            "a": "يعمل التعرف المحلي دون اتصال بعد حفظ النماذج؛ أما البعيد والترجمة البعيدة فلا."
          },
          {
            "q": "ما المخرجات؟",
            "a": "Markdown وEPUB وEPUB مترجم أو ثنائي اللغة وPDF مترجم."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": "يناسب PDF Craft من يحوّل كتبًا ممسوحة ولديه بطاقة NVIDIA أو لا يمانع إرسال الصفحات إلى خدمة. دون هذه البطاقة يعتمد على خدمة للتعرف على النص؛ فاختر محوّلًا آخر إذا وجب بقاء المستندات على حاسوبك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع PDF Craft](https://pdfcraft.ai) — الخدمة والتطبيقات، روجع في 25 ديسمبر 2026.",
          "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft) — الرخصة وREADME، روجعا في 25 ديسمبر 2026.",
          "[دليل التثبيت](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md) و[محركات التعرف](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/OCR_BACKENDS.md) — روجعا في 25 ديسمبر 2026.",
          "[صفحة الأسعار](https://pdfcraft.ai/recharge/) و[مقارنة التكلفة](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/) — روجعتا في 25 ديسمبر 2026.",
          "[صفحة التعريف](https://pdfcraft.ai/about/) و[سياسة الخصوصية](https://oomol.com/privacy) — روجعتا في 25 ديسمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة محللات PDF المحلية](/ar/power-local-llm/local-pdf-parsers-compared) — المحولات جنبًا إلى جنب.",
          "[مراجعة Marker](/ar/power-local-llm/marker-review) — من PDF إلى Markdown.",
          "[مراجعة MinerU](/ar/power-local-llm/mineru-review) — تحليل المستندات.",
          "[مراجعة Docling](/ar/power-local-llm/docling-review) — مكتبة لتحويل المستندات.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "PDF Craft 리뷰: 로컬 OCR에는 NVIDIA GPU 필요",
    "seoTitle": "PDF Craft 리뷰: 로컬 OCR에는 NVIDIA GPU 필요",
    "intro": "PDF Craft는 스캔 PDF를 Markdown이나 EPUB로 바꾸는 OOMOL의 MIT 라이선스 Python 라이브러리이며, [공식 웹사이트](https://pdfcraft.ai)에는 유료 호스팅 서비스도 있습니다. 이 글은 2026년 12월 25일에 읽은 웹사이트, 문서, 요금 페이지, 소스 코드를 바탕으로 합니다. PromptQuorum은 PDF Craft를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "PDF Craft 리뷰: 스캔 PDF를 Markdown·EPUB로 변환합니다. 로컬 OCR은 NVIDIA GPU가 필요하고, 기본 설치와 웹사이트는 페이지를 외부로 보냅니다.",
    "twitterDescription": "PDF Craft는 스캔 PDF를 Markdown·EPUB로 변환하며, 로컬 OCR에는 NVIDIA CUDA GPU가 필요합니다.",
    "audience": "스캔한 책이나 논문이 있고 페이지가 컴퓨터 밖으로 나가는지 알고 싶은 Python 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "PDF Craft 리뷰",
    "targetKeywords": [
      "PDF Craft 리뷰",
      "pdf craft 로컬 ocr",
      "pdf-craft python",
      "스캔 pdf epub 변환",
      "pdf craft 요금",
      "스캔 pdf 마크다운",
      "pdfcraft.ai"
    ],
    "current_models_mentioned": [
      "DeepSeek OCR",
      "DeepSeek OCR 2",
      "Unlimited OCR",
      "MiniCPM-OCR"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA GPU"
    ],
    "leadAnswerBlock": "**PDF Craft는 스캔 PDF를 Markdown이나 EPUB로 바꾸며 OCR을 자신의 NVIDIA GPU에서 실행할 수 있습니다.** **반면 기본 설치와 온라인 서비스는 페이지를 원격 서버로 보냅니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "PDF Craft는 로컬에서 실행됩니까?",
        "answer": "예. Python 라이브러리의 local 추가 구성과 CUDA를 지원하는 NVIDIA GPU가 있으면 됩니다. 기본 설치는 원격 OCR을 쓰고 웹사이트는 클라우드에서 변환합니다.",
        "bullets": [
          "Python 3.11~3.13과 Poppler, 로컬 OCR에는 NVIDIA CUDA.",
          "라이브러리는 MIT, 호스팅 서비스는 크레딧 과금.",
          "버전 2.7.1, 저장소의 최근 변경은 2026년 12월 18일."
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
        "label": "PDF Craft 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "PDF Craft란?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처에서 확인되는 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "확인하지 못한 것",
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
            "text": "PDF Craft는 로컬 또는 원격 OCR로 스캔 PDF를 Markdown이나 EPUB로 바꾸는 오픈소스 Python 라이브러리입니다."
          },
          {
            "type": "plain-terms",
            "text": "스캔한 책을 넣으면 편집 가능한 글이나 전자책이 됩니다. 모두 PC 안에서 처리하려면 NVIDIA 그래픽 카드와 설정이 필요합니다."
          }
        ],
        "items": [
          "유지 관리: 2.7.1 버전은 2026년 12월 12일에 공개되었고 18일에도 저장소가 변경되었습니다.",
          "로컬 OCR: CUDA GPU에서 DeepSeek OCR, DeepSeek OCR 2, Unlimited OCR.",
          "원격: 기본 설치와 [pdfcraft.ai](https://pdfcraft.ai)는 페이지를 서비스로 보냅니다.",
          "번역은 별도의 언어 모델을 써서 OCR이 로컬이어도 원격일 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "웹사이트, 문서, 요금 페이지, 저장소를 2026년 12월 25일에 확인했습니다. 변환 품질은 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "PDF Craft 설치 전에",
        "content": "**사적인 문서를 넣기 전에 로컬 OCR과 원격 OCR 중에서 정하십시오.**",
        "items": [
          "처음에는 드러나지 않는 점: 빠른 시작의 `pip install pdf-craft`는 원격 OCR을 씁니다. 기기 내 OCR에는 `[local]` 구성, CUDA 호환 PyTorch, 모델 파일이 필요합니다([설치 안내](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md)).",
          "하드웨어: [개발자의 비교 글](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/)에 따르면 Mac과 NVIDIA GPU가 없는 PC는 로컬 모드를 쓸 수 없습니다. 최소 VRAM은 공개되어 있지 않습니다.",
          "번역: [README](https://github.com/oomol-lab/pdf-craft)에 따르면 번역이나 목차 분석에 원격 언어 모델을 쓰면 해당 내용이 외부로 전송됩니다.",
          "웹사이트 비용: [요금 페이지](https://pdfcraft.ai/recharge/)에서 1크레딧은 1미국달러이며, 개발자는 표준 변환을 100쪽당 0.90달러로 안내하고 선택형 구독도 제공합니다.",
          "대안: [Marker](/ko/power-local-llm/marker-review), [MinerU](/ko/power-local-llm/mineru-review), [Docling](/ko/power-local-llm/docling-review). 하드웨어 요구와 라이선스가 각각 다릅니다."
        ],
        "note": "모든 항목은 개발자 페이지에서 가져왔습니다. 이름이 비슷한 무관한 PDF 편집기가 있습니다([개발자 설명](https://pdfcraft.ai/blog/pdfcraft-ai-vs-artcraft-pdfcraft/)). 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "overview": {
        "id": "what-is",
        "title": "PDF Craft란?",
        "content": [
          "**PDF Craft는 스캔한 책, 연구 논문, 기술 문서를 위한 라이브러리입니다.** 본문, 장, 각주, 표, 수식, 이미지를 인식해 Markdown이나 EPUB로 만듭니다.",
          "PDF나 EPUB 번역, 대역 EPUB 생성, 원본 페이지에 번역문 덧쓰기도 지원합니다. [한국어 README](https://github.com/oomol-lab/pdf-craft/blob/main/docs/readmes/README-ko.md)도 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**라이브러리는 Python Package Index에서 무료이며, 호스팅 서비스와 앱은 크레딧을 사용합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "기본 설치",
            "내용": "`pip install pdf-craft` ([PyPI](https://pypi.org/project/pdf-craft/)), 원격 OCR"
          },
          {
            "항목": "로컬 OCR 설치",
            "내용": "`pip install \"pdf-craft[local]\"`, NVIDIA CUDA GPU"
          },
          {
            "항목": "호스팅 변환",
            "내용": "브라우저 업로드, 크레딧 결제"
          },
          {
            "항목": "웹사이트",
            "내용": "[pdfcraft.ai](https://pdfcraft.ai)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[oomol.com/privacy](https://oomol.com/privacy)"
          },
          {
            "항목": "데스크톱·iOS 앱",
            "내용": "[Windows·Mac·iOS용 리더](https://pdfcraft.ai/download/), 변환은 온라인"
          },
          {
            "항목": "소스 코드",
            "내용": "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft)"
          }
        ],
        "note": "확인한 버전은 2.7.1입니다. 번역 PDF를 만들려면 Ghostscript와 적절한 로컬 글꼴도 필요합니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처에서 확인되는 기능",
        "content": [
          "**아래 기능은 개발자의 설명이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**PDF를 Markdown·EPUB로.** 이미지, 장, 각주 포함.",
          "**설정 후 오프라인.** 모델을 저장한 뒤 `local_only=True`로 추가 다운로드를 막습니다.",
          "**OCR 선택.** 로컬 모델, DeepSeek나 Baidu 서비스, 직접 운영할 수 있는 MiniCPM-OCR 서비스.",
          "**번역.** 번역 또는 대역 EPUB, 번역된 PDF 페이지.",
          "**API와 MCP.** 호스팅 서비스에는 REST API와 원격 MCP 서버가 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**페이지의 행선지는 선택한 방식에 따라 다릅니다.** 로컬 OCR은 GPU에서 처리하고, 원격 OCR은 설정한 사업자에게 보내며, 웹사이트는 파일을 OOMOL에 업로드합니다.",
          "[개인정보 처리방침](https://oomol.com/privacy)은 홍콩의 Oomol Studio Limited를 처리자로 밝히며, 비공개 콘텐츠는 AI 모델 학습에 쓰지 않는다고 합니다. 모델은 처음 사용할 때 Hugging Face에서 내려받습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 네트워크 통신과 호스팅 서비스를 점검하지 않았습니다."
          }
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 것",
        "items": [
          "**OCR 정확도.** 변환한 스캔이 없습니다. 개발자는 결과가 스캔 품질, 레이아웃, 모델에 달려 있다고 합니다.",
          "**메모리.** 최소 VRAM이 공개되어 있지 않습니다.",
          "**온라인 보관 기간.** 업로드 파일의 보관 기간은 확인하지 않았습니다.",
          "**속도.** 시간을 재지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "실행 환경",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Marker](/ko/power-local-llm/marker-review)",
            "실행 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "코드 Apache-2.0, 모델은 별도",
            "주요 차이": "모델 가중치에 자체 제한"
          },
          {
            "앱": "[MinerU](/ko/power-local-llm/mineru-review)",
            "실행 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "MinerU Open Source License",
            "주요 차이": "데스크톱 앱 있음, 추가 조건"
          },
          {
            "앱": "[Docling](/ko/power-local-llm/docling-review)",
            "실행 환경": "Mac, Windows, Linux",
            "가격 / 라이선스": "MIT",
            "주요 차이": "Office·웹 형식도 읽음"
          }
        ],
        "note": "최신 조건은 각 리뷰에서 확인하십시오. PDF Craft와 비교 테스트는 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Mac에서 쓸 수 있습니까?",
            "a": "라이브러리와 원격 OCR은 Mac에 설치할 수 있지만 로컬 OCR에는 NVIDIA CUDA GPU가 필요합니다."
          },
          {
            "q": "PDF Craft는 무료입니까?",
            "a": "라이브러리는 MIT 라이선스입니다. 원격 OCR 사업자와 웹사이트는 이용료를 받습니다."
          },
          {
            "q": "인터넷이 필요합니까?",
            "a": "모델을 저장하면 로컬 OCR은 오프라인으로 작동하지만 원격 OCR과 번역은 그렇지 않습니다."
          },
          {
            "q": "어떤 결과물이 나옵니까?",
            "a": "Markdown, EPUB, 번역 또는 대역 EPUB, 번역 PDF입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "PDF Craft는 스캔한 책을 변환하며 NVIDIA GPU가 있거나 페이지를 서비스에 보내도 괜찮은 사용자에게 맞습니다. 그런 GPU가 없으면 OCR 서비스에 의존하므로 문서가 PC에 남아야 한다면 다른 변환 도구를 고르십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[PDF Craft 웹사이트](https://pdfcraft.ai) — 서비스와 앱. 2026년 12월 25일 확인.",
          "[oomol-lab/pdf-craft](https://github.com/oomol-lab/pdf-craft) — 라이선스와 README. 2026년 12월 25일 확인.",
          "[설치 안내](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/INSTALLATION.md)와 [OCR 백엔드](https://github.com/oomol-lab/pdf-craft/blob/main/docs/en/OCR_BACKENDS.md) — 2026년 12월 25일 확인.",
          "[요금 페이지](https://pdfcraft.ai/recharge/)와 [비용 비교](https://pdfcraft.ai/blog/self-hosted-vs-cloud-pdf-craft/) — 2026년 12월 25일 확인.",
          "[소개 페이지](https://pdfcraft.ai/about/)와 [개인정보 처리방침](https://oomol.com/privacy) — 2026년 12월 25일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 PDF 파서 비교](/ko/power-local-llm/local-pdf-parsers-compared) — 변환 도구를 나란히 비교합니다.",
          "[Marker 리뷰](/ko/power-local-llm/marker-review) — PDF를 Markdown으로.",
          "[MinerU 리뷰](/ko/power-local-llm/mineru-review) — 문서 분석.",
          "[Docling 리뷰](/ko/power-local-llm/docling-review) — 문서 변환 라이브러리.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
