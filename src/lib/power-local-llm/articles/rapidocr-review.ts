// RapidOCR Review: offline OCR library with converted PaddleOCR models
// Slug: rapidocr-review
// Sources (read 2026-12-25, no hands-on testing): github.com/RapidAI/RapidOCR (README, MODEL_LICENSES.md, default_models.yaml),
// the 3.10.1 wheel on PyPI (file list, metadata), rapidai.github.io/RapidOCRDocs (quick start, usage, model list).
// Free, Apache-2.0: no prices, so no currency localisation. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "originalSource": "https://rapidai.github.io/RapidOCRDocs",
    "nugget": {
      "angle": "default models included in the package",
      "fact": "The rapidocr 3.10.1 wheel pre-packages the PP-OCRv6 small detection and recognition models and one orientation classifier, so the default setup runs offline once installed.",
      "sourceUrl": "https://rapidai.github.io/RapidOCRDocs/main/model_list/",
      "readDate": "2027-01-01"
    },
    "title": "RapidOCR Review: Offline Python OCR, Models Included",
    "seoTitle": "RapidOCR Review: Offline Python OCR, Models Included",
    "intro": "RapidOCR is a free, Apache-2.0 library and command-line tool that reads text in images on your own machine. This review is based on the [GitHub repository](https://github.com/RapidAI/RapidOCR), the [documentation](https://rapidai.github.io/RapidOCRDocs) and the version 3.10.1 package on [PyPI](https://pypi.org/project/rapidocr/3.10.1/), read on 1 January 2027.",
    "metaDescription": "RapidOCR ships its default models inside the Python package, so text recognition works offline once installed. Setup, hardware, usage, options.",
    "twitterDescription": "Offline OCR for your own code: the default models come inside the Python package.",
    "audience": "Developers who need text recognition without sending images to a service and want to know what works offline.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "RapidOCR review",
    "targetKeywords": [
      "rapidocr review",
      "rapidocr offline",
      "rapidocr languages",
      "pip install rapidocr",
      "rapidocr vs paddleocr",
      "offline ocr python",
      "rapidocr onnxruntime"
    ],
    "current_models_mentioned": [
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "CPU"
    ],
    "leadAnswerBlock": "**RapidOCR puts its default OCR models inside the Python package, so a standard install reads Chinese and English text from images offline.** It runs PaddleOCR models converted to portable formats on your own computer, free under Apache-2.0.",
    "quickAnswerTop": {
      "en": {
        "question": "Can RapidOCR run without an internet connection?",
        "answer": "Yes. The 3.10.1 package contains the detection and recognition models, so the default setup works offline once installed. For other languages or model sizes, download them first with rapidocr download_models and your own config file.",
        "bullets": [
          "Install with pip, plus an inference runtime.",
          "Released as 3.10.1 on 8 December 2026.",
          "Results include text, line boxes and confidence scores."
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
        "label": "Before You Install RapidOCR",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is RapidOCR?",
        "anchor": "what-is-rapidocr"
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
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "What the Documentation Lists",
        "anchor": "key-features"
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
            "text": "RapidOCR takes a picture and returns the lines of text in it, together with where each line sits."
          },
          {
            "type": "plain-terms",
            "text": "It is a building block for programmers rather than an app you click through."
          }
        ],
        "items": [
          "The latest substantive code change we saw on the main branch is dated 20 December 2026.",
          "Code and listed models: Apache-2.0; upstream model weights belong to Baidu and PaddleOCR rights holders.",
          "Ports for Python, C++, Java and C# are named; the main repository holds the Python part.",
          "No price, account or paid plan is listed."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, documentation and package contents, read on 1 January 2027. RapidOCR is not hands-on tested by PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install RapidOCR",
        "content": "**Plan the models before you install on an offline machine: not every language is in the box.**",
        "items": [
          "Downloads: [default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) points to modelscope.cn for further models, and the [quick start](https://rapidai.github.io/RapidOCRDocs/main/quickstart/) says result.vis() downloads a font on first run.",
          "Languages: the [model list](https://rapidai.github.io/RapidOCRDocs/main/model_list/) says the small PP-OCRv6 model also covers Japanese and many Latin-script languages. Korean and Arabic use separate models, and right-to-left text needs the rtl extra.",
          "Documentation: the README calls the full documentation Chinese; an [English quick start](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/) is also online.",
          "Scope: the input is an image. For PDFs or table structure you need another tool alongside it.",
          "Licence: the [model notice](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) says word lists and fonts are not covered by its Apache-2.0 statement, so check them before redistributing.",
          "When an alternative fits better: for scanned PDF files you want to search, a PDF tool saves you the glue code."
        ],
        "note": "What this page adds to the project pages: what works offline straight after installing and what is fetched later."
      },
      "overview": {
        "id": "what-is-rapidocr",
        "title": "What Is RapidOCR?",
        "content": [
          "**RapidOCR detects text regions, corrects orientation and recognises the characters.** It converts PaddleOCR models into formats such as ONNX and runs them on engines including ONNX Runtime, OpenVINO, MNN, Paddle and PyTorch.",
          "The README lists projects that use it, among them Docling, LangChain and Umi-OCR."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install it with pip; there is no desktop installer.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Python",
            "How to get it": "`pip install rapidocr onnxruntime`"
          },
          {
            "Option": "Command line",
            "How to get it": "`rapidocr -img` followed by a file or address"
          },
          {
            "Option": "Offline prep",
            "How to get it": "`rapidocr download_models --config` followed by your config file, see [usage](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)"
          },
          {
            "Option": "Docker",
            "How to get it": "Development images described in the repository"
          },
          {
            "Option": "Documentation",
            "How to get it": "[rapidai.github.io/RapidOCRDocs](https://rapidai.github.io/RapidOCRDocs)"
          },
          {
            "Option": "Licence",
            "How to get it": "[Apache-2.0](https://github.com/RapidAI/RapidOCR/blob/main/LICENSE), free"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "We found none for the library"
          }
        ],
        "note": "Python 3.8 or later, according to the package metadata."
      },
      "setup": {
        "id": "setup",
        "title": "Setup Steps",
        "content": [
          "**Three steps get you from nothing to recognised text.**"
        ],
        "numberedItems": [
          "Install the package and a runtime: `pip install rapidocr onnxruntime` ([quick start](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)).",
          "Read an image: `rapidocr -img your-image.png --vis_res`, or call `RapidOCR()` from Python.",
          "Going offline with another language or model size: run `rapidocr config`, edit the file, then `rapidocr download_models --config default_rapidocr.yaml` ([usage](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)). Arabic and other right-to-left text also needs `pip install \"rapidocr[rtl]\"`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**A normal processor is enough; no graphics card is needed.**"
        ],
        "items": [
          "Python 3.8 or later on Windows, Linux or macOS.",
          "The 3.10.1 wheel is about 27 MB; its three model files take about 32 MB unpacked.",
          "The default configuration runs on the CPU with CUDA off. The [engine guide](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/how_to_use_infer_engine/) recommends CPU ONNX Runtime and advises against the GPU build with RapidOCR."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**The recognition models are files on your disk and run on your machine.**"
        ],
        "columns": [
          "File",
          "Task",
          "Size"
        ],
        "rows": [
          {
            "File": "`PP-OCRv6_det_small.onnx`",
            "Task": "Find text lines",
            "Size": "9.9 MB"
          },
          {
            "File": "`PP-OCRv6_rec_small.onnx`",
            "Task": "Read the characters",
            "Size": "21.2 MB"
          },
          {
            "File": "`ch_ppocr_mobile_v2.0_cls_mobile.onnx`",
            "Task": "Fix rotated lines",
            "Size": "0.6 MB"
          }
        ],
        "note": "Tiny and medium sizes, and Japanese, Korean or Arabic models, are selected by parameter and downloaded from ModelScope ([model list](https://rapidai.github.io/RapidOCRDocs/main/model_list/))."
      },
      "features": {
        "id": "key-features",
        "title": "What the Documentation Lists",
        "content": [
          "**According to the project documentation:**"
        ],
        "items": [
          "**Text, boxes and scores** for every recognised line.",
          "**Markdown and JSON output** from the result object.",
          "**Word boxes** on request with return_word_box.",
          "**Choice of runtime:** ONNX Runtime (default), OpenVINO, Paddle, PyTorch, MNN and TensorRT.",
          "**Model download command** with checksums in the model list."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "content": [
          "**The result object gives you text, positions and confidence.**"
        ],
        "items": [
          "**Python:** `result = RapidOCR()(\"scan.png\")`, then `result.txts`, `result.boxes` and `result.scores`.",
          "**Command line:** `rapidocr -img scan.png --vis_res` saves a picture with the found boxes.",
          "**Word positions:** set `return_word_box` when you need boxes per word.",
          "**Smaller models:** set `Det.model_type` and `Rec.model_type` to tiny ([usage](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": [
          "**Most problems come from first-run downloads and system libraries.**"
        ],
        "items": [
          "**Calling `result.vis()` offline:** it downloads a font on first use. Leave it out or set `font_path` ([quick start](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)).",
          "**Expecting the GPU to be faster:** image sizes vary, so ONNX Runtime on GPU can be slower than on CPU ([project FAQ](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/)).",
          "**Windows error 126 after install:** upgrade Shapely, per the [project FAQ](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/).",
          "**Slower CPU runs than expected:** an open [user report](https://github.com/RapidAI/RapidOCR/issues/743) links this to tiny values in some PP-OCRv6 weights."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[OCRmyPDF](/power-local-llm/ocrmypdf-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "MPL-2.0",
            "Key difference": "Adds a searchable text layer to scanned PDFs"
          },
          {
            "App": "[Docling](/power-local-llm/docling-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "MIT",
            "Key difference": "Converts whole documents, including tables"
          },
          {
            "App": "[Marker](/power-local-llm/marker-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Code Apache-2.0, own model licence",
            "Key difference": "Turns PDFs into Markdown"
          },
          {
            "App": "[MinerU](/power-local-llm/mineru-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Own licence",
            "Key difference": "Parses complex PDFs with layout"
          }
        ],
        "note": "Check each project’s own page for current terms."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is RapidOCR the same as PaddleOCR?",
            "a": "No. It reuses PaddleOCR’s models in converted form and adds its own inference code; custom models are trained with PaddleOCR."
          },
          {
            "q": "Do I need a GPU?",
            "a": "No. The default configuration has CUDA switched off and runs on the processor."
          },
          {
            "q": "Can it read PDFs?",
            "a": "The package takes images. Convert pages to pictures first, or use a document tool."
          },
          {
            "q": "Which languages work by default?",
            "a": "The README names Chinese and English; the model list adds Japanese and Latin-script languages for the small PP-OCRv6 model."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "RapidOCR is an active, permissively licensed choice for adding offline text recognition to software. Fetch any extra models before going offline and pair it with a document tool for PDFs and tables. If you want a ready-made app, look elsewhere."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[RapidOCR repository](https://github.com/RapidAI/RapidOCR) — README, licence and projects that use it.",
          "[Documentation](https://rapidai.github.io/RapidOCRDocs) — quick start and usage.",
          "[Model list](https://rapidai.github.io/RapidOCRDocs/main/model_list/) — languages per model.",
          "[PyPI 3.10.1](https://pypi.org/project/rapidocr/3.10.1/) — package contents and requirements.",
          "[default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) — model download addresses.",
          "[Model licence notice](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) — ownership and terms."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OCRmyPDF Review](/power-local-llm/ocrmypdf-review) — searchable scans.",
          "[Docling Review](/power-local-llm/docling-review) — document conversion.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "RapidOCR Review: Offline Python OCR, Models Included",
      "description": "RapidOCR ships its default models inside the Python package, so text recognition works offline once installed. Setup, hardware, usage, options.",
      "url": "https://www.promptquorum.com/power-local-llm/rapidocr-review",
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
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers who need offline text recognition in their own software"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "RapidOCR"
        },
        {
          "@type": "Thing",
          "name": "Optical character recognition"
        },
        {
          "@type": "Thing",
          "name": "PaddleOCR"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/rapidocr-review"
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
          "name": "RapidOCR Review",
          "item": "https://www.promptquorum.com/power-local-llm/rapidocr-review"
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
    "title": "RapidOCR Review: Offline-OCR für Python, Modelle dabei",
    "seoTitle": "RapidOCR Review: Offline-OCR für Python, Modelle dabei",
    "intro": "RapidOCR ist eine kostenlose Bibliothek mit Kommandozeilen-Werkzeug unter Apache-2.0, die Text in Bildern auf dem eigenen Rechner erkennt. Grundlage sind das [GitHub-Repository](https://github.com/RapidAI/RapidOCR), die [Dokumentation](https://rapidai.github.io/RapidOCRDocs) und das Paket 3.10.1 auf [PyPI](https://pypi.org/project/rapidocr/3.10.1/), gelesen am 1. Januar 2027.",
    "metaDescription": "RapidOCR liefert die Standardmodelle im Python-Paket mit: Texterkennung läuft nach der Installation offline. Einrichtung, Hardware und Beispiele.",
    "twitterDescription": "Offline-OCR für eigenen Code: Die Standardmodelle stecken im Python-Paket.",
    "audience": "Entwickler, die Texterkennung ohne Versand von Bildern an einen Dienst brauchen und wissen wollen, was offline geht.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "RapidOCR Test",
    "targetKeywords": [
      "rapidocr test",
      "rapidocr offline",
      "rapidocr sprachen",
      "pip install rapidocr",
      "rapidocr vs paddleocr",
      "offline ocr python",
      "rapidocr onnxruntime"
    ],
    "current_models_mentioned": [
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "CPU"
    ],
    "leadAnswerBlock": "**RapidOCR bringt seine Standardmodelle im Python-Paket mit: Eine normale Installation liest chinesischen und englischen Text aus Bildern ohne Internet.** Es führt in portable Formate umgewandelte PaddleOCR-Modelle auf Ihrem Rechner aus, kostenlos unter Apache-2.0.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft RapidOCR ohne Internetverbindung?",
        "answer": "Ja. Das Paket 3.10.1 enthält die Modelle für Erkennung und Lesen, die Standardeinrichtung arbeitet also nach der Installation offline. Andere Sprachen oder Modellgrößen laden Sie vorab mit rapidocr download_models und eigener Konfigurationsdatei.",
        "bullets": [
          "Installation mit pip plus Inferenz-Laufzeit.",
          "Version 3.10.1 erschien am 8. Dezember 2026.",
          "Ergebnis: Text, Zeilenrahmen und Konfidenzwerte."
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
        "label": "Bevor Sie RapidOCR installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist RapidOCR?",
        "anchor": "what-is-rapidocr"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Einrichtung",
        "anchor": "setup"
      },
      {
        "label": "Hardwareanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Was die Dokumentation nennt",
        "anchor": "key-features"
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
            "text": "RapidOCR nimmt ein Bild und liefert die darin stehenden Textzeilen samt ihrer Position."
          },
          {
            "type": "plain-terms",
            "text": "Es ist ein Baustein für Programmierer, keine App zum Durchklicken."
          }
        ],
        "items": [
          "Die jüngste wesentliche Codeänderung im Hauptzweig stammt vom 20. Dezember 2026.",
          "Code und gelistete Modelle: Apache-2.0; die Ursprungsgewichte gehören Baidu und den PaddleOCR-Rechteinhabern.",
          "Genannt werden Umsetzungen für Python, C++, Java und C#; das Haupt-Repository enthält den Python-Teil.",
          "Preise, Konto oder Bezahlplan werden nicht genannt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Dokumentation und Paketinhalt, gelesen am 1. Januar 2027. PromptQuorum hat RapidOCR nicht selbst getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie RapidOCR installieren",
        "content": "**Planen Sie die Modelle vor einer Offline-Installation: Nicht jede Sprache liegt bei.**",
        "items": [
          "Downloads: [default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) verweist für weitere Modelle auf modelscope.cn, und laut [Schnellstart](https://rapidai.github.io/RapidOCRDocs/main/quickstart/) lädt result.vis() beim ersten Lauf eine Schriftart.",
          "Sprachen: Laut [Modellliste](https://rapidai.github.io/RapidOCRDocs/main/model_list/) deckt das kleine PP-OCRv6-Modell auch Japanisch und viele Sprachen in lateinischer Schrift ab, darunter Deutsch. Koreanisch und Arabisch nutzen eigene Modelle; Rechts-nach-links-Text braucht das Extra rtl.",
          "Dokumentation: Laut README ist die vollständige Dokumentation chinesisch; ein [englischer Schnellstart](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/) ist ebenfalls online.",
          "Umfang: Eingabe ist ein Bild. Für PDFs oder Tabellenstruktur brauchen Sie ein weiteres Werkzeug.",
          "Lizenz: Laut [Modellhinweis](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) fallen Wortlisten und Schriften nicht unter dessen Apache-2.0-Aussage; prüfen Sie diese vor einer Weitergabe.",
          "Wann eine Alternative besser passt: Für durchsuchbare gescannte PDFs spart ein PDF-Werkzeug eigenen Verbindungscode."
        ],
        "note": "Was diese Seite über die Projektseiten hinaus bietet: was direkt nach der Installation offline geht und was nachgeladen wird."
      },
      "overview": {
        "id": "what-is-rapidocr",
        "title": "Was ist RapidOCR?",
        "content": [
          "**RapidOCR findet Textbereiche, korrigiert die Ausrichtung und erkennt die Zeichen.** Es wandelt PaddleOCR-Modelle in Formate wie ONNX um und führt sie mit ONNX Runtime, OpenVINO, MNN, Paddle oder PyTorch aus.",
          "Das README nennt Projekte, die es nutzen, darunter Docling, LangChain und Umi-OCR."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Die Installation läuft über pip; einen Desktop-Installer gibt es nicht.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Python",
            "So erhalten Sie es": "`pip install rapidocr onnxruntime`"
          },
          {
            "Option": "Kommandozeile",
            "So erhalten Sie es": "`rapidocr -img` mit Datei oder Adresse"
          },
          {
            "Option": "Offline-Vorbereitung",
            "So erhalten Sie es": "`rapidocr download_models --config` mit eigener Konfigurationsdatei, siehe [Nutzung](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)"
          },
          {
            "Option": "Docker",
            "So erhalten Sie es": "Entwicklungs-Images im Repository beschrieben"
          },
          {
            "Option": "Dokumentation",
            "So erhalten Sie es": "[rapidai.github.io/RapidOCRDocs](https://rapidai.github.io/RapidOCRDocs)"
          },
          {
            "Option": "Lizenz",
            "So erhalten Sie es": "[Apache-2.0](https://github.com/RapidAI/RapidOCR/blob/main/LICENSE), kostenlos"
          },
          {
            "Option": "Datenschutz",
            "So erhalten Sie es": "Für die Bibliothek haben wir keine Erklärung gefunden"
          }
        ],
        "note": "Laut Paketdaten ab Python 3.8."
      },
      "setup": {
        "id": "setup",
        "title": "Einrichtung",
        "content": [
          "**Drei Schritte führen bis zum erkannten Text.**"
        ],
        "numberedItems": [
          "Paket und Laufzeit installieren: `pip install rapidocr onnxruntime` ([Schnellstart](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)).",
          "Ein Bild lesen: `rapidocr -img ihr-bild.png --vis_res` oder `RapidOCR()` aus Python aufrufen.",
          "Für den Offline-Betrieb mit anderer Sprache oder Modellgröße: `rapidocr config` ausführen, Datei anpassen, dann `rapidocr download_models --config default_rapidocr.yaml` ([Nutzung](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)). Arabisch und andere Rechts-nach-links-Schriften brauchen zusätzlich `pip install \"rapidocr[rtl]\"`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardwareanforderungen",
        "content": [
          "**Ein normaler Prozessor genügt; eine Grafikkarte ist nicht nötig.**"
        ],
        "items": [
          "Python 3.8 oder neuer unter Windows, Linux oder macOS.",
          "Das Wheel 3.10.1 ist etwa 27 MB groß; die drei Modelldateien belegen entpackt rund 32 MB.",
          "Die Standardkonfiguration läuft auf der CPU, CUDA ist aus. Der [Engine-Leitfaden](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/how_to_use_infer_engine/) empfiehlt ONNX Runtime für die CPU und rät bei RapidOCR von der GPU-Variante ab."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle",
        "content": [
          "**Die Erkennungsmodelle liegen als Dateien auf Ihrer Festplatte und laufen auf Ihrem Rechner.**"
        ],
        "columns": [
          "Datei",
          "Aufgabe",
          "Größe"
        ],
        "rows": [
          {
            "Datei": "`PP-OCRv6_det_small.onnx`",
            "Aufgabe": "Textzeilen finden",
            "Größe": "9,9 MB"
          },
          {
            "Datei": "`PP-OCRv6_rec_small.onnx`",
            "Aufgabe": "Zeichen lesen",
            "Größe": "21,2 MB"
          },
          {
            "Datei": "`ch_ppocr_mobile_v2.0_cls_mobile.onnx`",
            "Aufgabe": "Gedrehte Zeilen korrigieren",
            "Größe": "0,6 MB"
          }
        ],
        "note": "Die Größen tiny und medium sowie japanische, koreanische oder arabische Modelle wählen Sie per Parameter; sie kommen von ModelScope ([Modellliste](https://rapidai.github.io/RapidOCRDocs/main/model_list/))."
      },
      "features": {
        "id": "key-features",
        "title": "Was die Dokumentation nennt",
        "content": [
          "**Laut Projektdokumentation:**"
        ],
        "items": [
          "**Text, Rahmen und Werte** zu jeder erkannten Zeile.",
          "**Markdown- und JSON-Ausgabe** aus dem Ergebnisobjekt.",
          "**Wortrahmen** auf Wunsch mit return_word_box.",
          "**Wahl der Laufzeit:** ONNX Runtime (Standard), OpenVINO, Paddle, PyTorch, MNN und TensorRT.",
          "**Befehl zum Modell-Download**, Prüfsummen in der Modellliste."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "content": [
          "**Das Ergebnisobjekt liefert Text, Positionen und Konfidenz.**"
        ],
        "items": [
          "**Python:** `result = RapidOCR()(\"scan.png\")`, danach `result.txts`, `result.boxes` und `result.scores`.",
          "**Kommandozeile:** `rapidocr -img scan.png --vis_res` speichert ein Bild mit den gefundenen Rahmen.",
          "**Wortpositionen:** `return_word_box` aktivieren, wenn Sie Rahmen je Wort brauchen.",
          "**Kleinere Modelle:** `Det.model_type` und `Rec.model_type` auf tiny setzen ([Nutzung](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": [
          "**Die meisten Probleme entstehen durch Downloads beim ersten Lauf und fehlende Systembibliotheken.**"
        ],
        "items": [
          "**`result.vis()` offline aufrufen:** Beim ersten Mal wird eine Schrift geladen. Weglassen oder `font_path` setzen ([Schnellstart](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)).",
          "**Von der GPU mehr Tempo erwarten:** Die Bildgrößen wechseln, daher kann ONNX Runtime auf der GPU langsamer sein als auf der CPU ([Projekt-FAQ](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/)).",
          "**Windows-Fehler 126 nach der Installation:** Shapely aktualisieren, laut [Projekt-FAQ](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/).",
          "**Langsamere CPU-Läufe als erwartet:** Ein offener [Nutzerbericht](https://github.com/RapidAI/RapidOCR/issues/743) führt das auf sehr kleine Werte in einigen PP-OCRv6-Gewichten zurück."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Konkurrenten und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[OCRmyPDF](/de/power-local-llm/ocrmypdf-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "MPL-2.0",
            "Wichtigster Unterschied": "Ergänzt gescannte PDFs um eine durchsuchbare Textebene"
          },
          {
            "App": "[Docling](/de/power-local-llm/docling-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "MIT",
            "Wichtigster Unterschied": "Wandelt ganze Dokumente samt Tabellen um"
          },
          {
            "App": "[Marker](/de/power-local-llm/marker-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Code Apache-2.0, eigene Modelllizenz",
            "Wichtigster Unterschied": "Macht aus PDFs Markdown"
          },
          {
            "App": "[MinerU](/de/power-local-llm/mineru-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Eigene Lizenz",
            "Wichtigster Unterschied": "Zerlegt komplexe PDFs mit Layout"
          }
        ],
        "note": "Aktuelle Bedingungen stehen auf den Seiten der jeweiligen Projekte."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist RapidOCR dasselbe wie PaddleOCR?",
            "a": "Nein. Es verwendet PaddleOCR-Modelle in umgewandelter Form mit eigenem Inferenzcode; eigene Modelle trainiert man mit PaddleOCR."
          },
          {
            "q": "Brauche ich eine GPU?",
            "a": "Nein. In der Standardkonfiguration ist CUDA abgeschaltet; es läuft auf dem Prozessor."
          },
          {
            "q": "Liest es PDFs?",
            "a": "Das Paket nimmt Bilder. Wandeln Sie Seiten vorher in Bilder um oder nutzen Sie ein Dokumentenwerkzeug."
          },
          {
            "q": "Welche Sprachen gehen standardmäßig?",
            "a": "Das README nennt Chinesisch und Englisch; laut Modellliste kommen beim kleinen PP-OCRv6-Modell Japanisch und lateinische Schriften hinzu."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "RapidOCR ist eine aktiv gepflegte, frei lizenzierte Wahl, um Software um Offline-Texterkennung zu erweitern. Laden Sie zusätzliche Modelle vor dem Offline-Betrieb und kombinieren Sie es für PDFs und Tabellen mit einem Dokumentenwerkzeug. Wer eine fertige App sucht, sollte anderswo schauen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[RapidOCR-Repository](https://github.com/RapidAI/RapidOCR) — README, Lizenz und Nutzer.",
          "[Dokumentation](https://rapidai.github.io/RapidOCRDocs) — Schnellstart und Nutzung.",
          "[Modellliste](https://rapidai.github.io/RapidOCRDocs/main/model_list/) — Sprachen je Modell.",
          "[PyPI 3.10.1](https://pypi.org/project/rapidocr/3.10.1/) — Paketinhalt und Voraussetzungen.",
          "[default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) — Download-Adressen.",
          "[Modell-Lizenzhinweis](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) — Rechte und Bedingungen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[OCRmyPDF im Test](/de/power-local-llm/ocrmypdf-review) — durchsuchbare Scans.",
          "[Docling im Test](/de/power-local-llm/docling-review) — Dokumentumwandlung.",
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
    "theme": "RAG & Document Chat",
    "title": "RapidOCR Review: OCR sin conexión en Python con modelos",
    "seoTitle": "RapidOCR Review: OCR sin conexión en Python con modelos",
    "intro": "RapidOCR es una biblioteca y herramienta de terminal gratuita con licencia Apache-2.0 que lee texto en imágenes en tu propio equipo. Esta reseña se basa en el [repositorio de GitHub](https://github.com/RapidAI/RapidOCR), la [documentación](https://rapidai.github.io/RapidOCRDocs) y el paquete 3.10.1 de [PyPI](https://pypi.org/project/rapidocr/3.10.1/), leídos el 1 de enero de 2027.",
    "metaDescription": "RapidOCR incluye sus modelos por defecto en el paquete de Python: reconoce texto sin conexión una vez instalado. Instalación, hardware y ejemplos.",
    "twitterDescription": "OCR sin conexión para tu código: los modelos por defecto vienen en el paquete.",
    "audience": "Desarrolladores que necesitan reconocer texto sin enviar imágenes a un servicio y saber qué funciona sin conexión.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de RapidOCR",
    "targetKeywords": [
      "rapidocr reseña",
      "rapidocr sin conexión",
      "rapidocr idiomas",
      "pip install rapidocr",
      "rapidocr vs paddleocr",
      "ocr offline python",
      "rapidocr onnxruntime"
    ],
    "current_models_mentioned": [
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "CPU"
    ],
    "leadAnswerBlock": "**RapidOCR incluye sus modelos por defecto dentro del paquete de Python: una instalación normal lee chino e inglés en imágenes sin internet.** Ejecuta en tu equipo modelos de PaddleOCR convertidos a formatos portables, gratis con licencia Apache-2.0.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona RapidOCR sin conexión a internet?",
        "answer": "Sí. El paquete 3.10.1 contiene los modelos de detección y lectura, así que la configuración por defecto funciona sin red una vez instalada. Para otros idiomas o tamaños, descárgalos antes con rapidocr download_models y tu propio archivo de configuración.",
        "bullets": [
          "Se instala con pip y un motor de inferencia.",
          "La versión 3.10.1 salió el 8 de diciembre de 2026.",
          "Devuelve texto, cajas por línea y confianza."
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
        "label": "Antes de instalar RapidOCR",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es RapidOCR?",
        "anchor": "what-is-rapidocr"
      },
      {
        "label": "Cómo obtenerlo",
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
        "label": "Modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Lo que recoge la documentación",
        "anchor": "key-features"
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
            "text": "RapidOCR recibe una imagen y devuelve las líneas de texto que contiene y dónde está cada una."
          },
          {
            "type": "plain-terms",
            "text": "Es una pieza para programadores, no una aplicación de clics."
          }
        ],
        "items": [
          "El último cambio de código relevante visto en la rama principal es del 20 de diciembre de 2026.",
          "Código y modelos listados: Apache-2.0; los pesos originales pertenecen a Baidu y a los titulares de PaddleOCR.",
          "Se citan versiones para Python, C++, Java y C#; el repositorio principal contiene la parte de Python.",
          "No se anuncian precios, cuentas ni planes de pago."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, la documentación y el contenido del paquete, leídos el 1 de enero de 2027. PromptQuorum no ha probado RapidOCR de forma práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar RapidOCR",
        "content": "**Planifica los modelos antes de instalarlo en un equipo sin red: no todos los idiomas vienen incluidos.**",
        "items": [
          "Descargas: [default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) apunta a modelscope.cn para otros modelos, y la [guía rápida](https://rapidai.github.io/RapidOCRDocs/main/quickstart/) indica que result.vis() descarga una fuente la primera vez.",
          "Idiomas: la [lista de modelos](https://rapidai.github.io/RapidOCRDocs/main/model_list/) dice que el modelo pequeño PP-OCRv6 también cubre japonés y muchas lenguas de alfabeto latino, incluido el español. Coreano y árabe usan modelos aparte, y el texto de derecha a izquierda necesita el extra rtl.",
          "Documentación: el README dice que la documentación completa está en chino; también hay una [guía rápida en inglés](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/).",
          "Alcance: la entrada es una imagen. Para PDF o estructura de tablas necesitas otra herramienta.",
          "Licencia: el [aviso de modelos](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) indica que las listas de palabras y las fuentes no entran en su declaración Apache-2.0; revísalas antes de redistribuir.",
          "Cuándo conviene otra opción: para PDF escaneados en los que quieres buscar, una herramienta de PDF ahorra código de enlace."
        ],
        "note": "Lo que añade esta página a las del proyecto: qué funciona sin conexión nada más instalar y qué se descarga después."
      },
      "overview": {
        "id": "what-is-rapidocr",
        "title": "¿Qué es RapidOCR?",
        "content": [
          "**RapidOCR detecta las zonas de texto, corrige la orientación y reconoce los caracteres.** Convierte modelos de PaddleOCR a formatos como ONNX y los ejecuta con ONNX Runtime, OpenVINO, MNN, Paddle o PyTorch.",
          "El README enumera proyectos que lo usan, entre ellos Docling, LangChain y Umi-OCR."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Se instala con pip; no hay instalador de escritorio.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Python",
            "Cómo obtenerlo": "`pip install rapidocr onnxruntime`"
          },
          {
            "Opción": "Terminal",
            "Cómo obtenerlo": "`rapidocr -img` con un archivo o dirección"
          },
          {
            "Opción": "Preparar sin red",
            "Cómo obtenerlo": "`rapidocr download_models --config` y tu archivo de configuración, ver [uso](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)"
          },
          {
            "Opción": "Docker",
            "Cómo obtenerlo": "Imágenes de desarrollo descritas en el repositorio"
          },
          {
            "Opción": "Documentación",
            "Cómo obtenerlo": "[rapidai.github.io/RapidOCRDocs](https://rapidai.github.io/RapidOCRDocs)"
          },
          {
            "Opción": "Licencia",
            "Cómo obtenerlo": "[Apache-2.0](https://github.com/RapidAI/RapidOCR/blob/main/LICENSE), gratis"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "No encontramos política de la biblioteca"
          }
        ],
        "note": "Python 3.8 o posterior, según los metadatos del paquete."
      },
      "setup": {
        "id": "setup",
        "title": "Pasos de instalación",
        "content": [
          "**Tres pasos bastan para obtener texto reconocido.**"
        ],
        "numberedItems": [
          "Instala el paquete y un motor: `pip install rapidocr onnxruntime` ([inicio rápido](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)).",
          "Lee una imagen: `rapidocr -img tu-imagen.png --vis_res`, o llama a `RapidOCR()` desde Python.",
          "Sin red con otro idioma o tamaño: ejecuta `rapidocr config`, edita el archivo y después `rapidocr download_models --config default_rapidocr.yaml` ([uso](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)). El árabe y otras escrituras de derecha a izquierda requieren además `pip install \"rapidocr[rtl]\"`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Basta un procesador normal; no hace falta tarjeta gráfica.**"
        ],
        "items": [
          "Python 3.8 o posterior en Windows, Linux o macOS.",
          "El wheel 3.10.1 ocupa unos 27 MB; sus tres archivos de modelo, unos 32 MB descomprimidos.",
          "La configuración por defecto usa la CPU, con CUDA desactivado. La [guía de motores](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/how_to_use_infer_engine/) recomienda ONNX Runtime para CPU y desaconseja la versión GPU con RapidOCR."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "content": [
          "**Los modelos de reconocimiento son archivos en tu disco y se ejecutan en tu equipo.**"
        ],
        "columns": [
          "Archivo",
          "Función",
          "Tamaño"
        ],
        "rows": [
          {
            "Archivo": "`PP-OCRv6_det_small.onnx`",
            "Función": "Localizar líneas",
            "Tamaño": "9,9 MB"
          },
          {
            "Archivo": "`PP-OCRv6_rec_small.onnx`",
            "Función": "Leer los caracteres",
            "Tamaño": "21,2 MB"
          },
          {
            "Archivo": "`ch_ppocr_mobile_v2.0_cls_mobile.onnx`",
            "Función": "Enderezar líneas",
            "Tamaño": "0,6 MB"
          }
        ],
        "note": "Los tamaños tiny y medium, y los modelos de japonés, coreano o árabe, se eligen por parámetro y se descargan de ModelScope ([lista de modelos](https://rapidai.github.io/RapidOCRDocs/main/model_list/))."
      },
      "features": {
        "id": "key-features",
        "title": "Lo que recoge la documentación",
        "content": [
          "**Según la documentación del proyecto:**"
        ],
        "items": [
          "**Texto, cajas y puntuación** de cada línea reconocida.",
          "**Salida en Markdown y JSON** desde el objeto de resultado.",
          "**Cajas por palabra** si se pide con return_word_box.",
          "**Motor a elegir:** ONNX Runtime (por defecto), OpenVINO, Paddle, PyTorch, MNN y TensorRT.",
          "**Comando de descarga de modelos** con sumas de verificación en la lista."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "content": [
          "**El objeto de resultado da texto, posiciones y confianza.**"
        ],
        "items": [
          "**Python:** `result = RapidOCR()(\"scan.png\")`, y después `result.txts`, `result.boxes` y `result.scores`.",
          "**Terminal:** `rapidocr -img scan.png --vis_res` guarda una imagen con las cajas encontradas.",
          "**Posición de palabras:** activa `return_word_box` si necesitas una caja por palabra.",
          "**Modelos más pequeños:** pon `Det.model_type` y `Rec.model_type` en tiny ([uso](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "content": [
          "**La mayoría de los problemas vienen de descargas en el primer uso y de bibliotecas del sistema.**"
        ],
        "items": [
          "**Llamar a `result.vis()` sin red:** descarga una fuente la primera vez. Quítalo o define `font_path` ([inicio rápido](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)).",
          "**Esperar más velocidad con GPU:** el tamaño de las imágenes varía y ONNX Runtime puede ir más lento en GPU que en CPU ([FAQ del proyecto](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/)).",
          "**Error 126 en Windows tras instalar:** actualiza Shapely, según la [FAQ del proyecto](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/).",
          "**CPU más lenta de lo esperado:** un [informe de un usuario](https://github.com/RapidAI/RapidOCR/issues/743) abierto lo atribuye a valores diminutos en algunos pesos PP-OCRv6."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[OCRmyPDF](/es/power-local-llm/ocrmypdf-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "MPL-2.0",
            "Diferencia principal": "Añade texto buscable a PDF escaneados"
          },
          {
            "App": "[Docling](/es/power-local-llm/docling-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "MIT",
            "Diferencia principal": "Convierte documentos enteros, con tablas"
          },
          {
            "App": "[Marker](/es/power-local-llm/marker-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Código Apache-2.0, licencia propia de modelos",
            "Diferencia principal": "Convierte PDF en Markdown"
          },
          {
            "App": "[MinerU](/es/power-local-llm/mineru-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Licencia propia",
            "Diferencia principal": "Analiza PDF complejos con su diseño"
          }
        ],
        "note": "Consulta las condiciones actuales en la página de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es RapidOCR lo mismo que PaddleOCR?",
            "a": "No. Reutiliza modelos de PaddleOCR convertidos con su propio código de inferencia; los modelos propios se entrenan con PaddleOCR."
          },
          {
            "q": "¿Necesito GPU?",
            "a": "No. La configuración por defecto trae CUDA desactivado y usa el procesador."
          },
          {
            "q": "¿Lee PDF?",
            "a": "El paquete recibe imágenes. Convierte antes las páginas en imágenes o usa una herramienta de documentos."
          },
          {
            "q": "¿Qué idiomas funcionan por defecto?",
            "a": "El README cita chino e inglés; la lista de modelos añade japonés y alfabeto latino para el modelo pequeño PP-OCRv6."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "RapidOCR es una opción activa y de licencia permisiva para añadir reconocimiento de texto sin conexión a un programa. Descarga los modelos extra antes de aislar el equipo y combínalo con una herramienta de documentos para PDF y tablas. Si buscas una aplicación lista, mira otra."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio de RapidOCR](https://github.com/RapidAI/RapidOCR) — README, licencia y usuarios.",
          "[Documentación](https://rapidai.github.io/RapidOCRDocs) — inicio y uso.",
          "[Lista de modelos](https://rapidai.github.io/RapidOCRDocs/main/model_list/) — idiomas por modelo.",
          "[PyPI 3.10.1](https://pypi.org/project/rapidocr/3.10.1/) — contenido y requisitos.",
          "[default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) — direcciones de descarga.",
          "[Aviso de licencia de modelos](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) — titularidad y términos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de OCRmyPDF](/es/power-local-llm/ocrmypdf-review) — escaneos con búsqueda.",
          "[Reseña de Docling](/es/power-local-llm/docling-review) — conversión de documentos.",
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
    "theme": "RAG & Document Chat",
    "title": "RapidOCR Review : OCR hors ligne en Python, modèles inclus",
    "seoTitle": "RapidOCR Review : OCR hors ligne en Python, modèles inclus",
    "intro": "RapidOCR est une bibliothèque et un outil en ligne de commande gratuits, sous Apache-2.0, qui lisent le texte des images sur votre machine. Cette fiche s’appuie sur le [dépôt GitHub](https://github.com/RapidAI/RapidOCR), la [documentation](https://rapidai.github.io/RapidOCRDocs) et le paquet 3.10.1 sur [PyPI](https://pypi.org/project/rapidocr/3.10.1/), lus le 1er janvier 2027.",
    "metaDescription": "RapidOCR embarque ses modèles par défaut dans le paquet Python : la reconnaissance de texte marche hors ligne après installation. Réglages et exemples.",
    "twitterDescription": "OCR hors ligne pour votre code : les modèles par défaut sont dans le paquet Python.",
    "audience": "Développeurs qui veulent reconnaître du texte sans envoyer d’images à un service et savoir ce qui marche hors ligne.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis RapidOCR",
    "targetKeywords": [
      "avis rapidocr",
      "rapidocr hors ligne",
      "rapidocr langues",
      "pip install rapidocr",
      "rapidocr vs paddleocr",
      "ocr hors ligne python",
      "rapidocr onnxruntime"
    ],
    "current_models_mentioned": [
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "CPU"
    ],
    "leadAnswerBlock": "**RapidOCR place ses modèles par défaut dans le paquet Python : une installation standard lit le chinois et l’anglais dans des images sans internet.** Il exécute sur votre ordinateur des modèles PaddleOCR convertis en formats portables, gratuitement sous Apache-2.0.",
    "quickAnswerTop": {
      "fr": {
        "question": "RapidOCR fonctionne-t-il sans connexion internet ?",
        "answer": "Oui. Le paquet 3.10.1 contient les modèles de détection et de lecture : la configuration par défaut fonctionne hors ligne une fois installée. Pour une autre langue ou taille de modèle, téléchargez-les d’abord avec rapidocr download_models et votre fichier de configuration.",
        "bullets": [
          "Installation par pip avec un moteur d’inférence.",
          "Version 3.10.1 publiée le 8 décembre 2026.",
          "Renvoie texte, cadres de ligne et scores."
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
        "label": "Avant d’installer RapidOCR",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que RapidOCR ?",
        "anchor": "what-is-rapidocr"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installation pas à pas",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Ce que cite la documentation",
        "anchor": "key-features"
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
            "text": "RapidOCR prend une image et renvoie les lignes de texte qu’elle contient, avec leur position."
          },
          {
            "type": "plain-terms",
            "text": "C’est une brique pour développeurs, pas une application à la souris."
          }
        ],
        "items": [
          "La dernière modification notable vue sur la branche principale date du 20 décembre 2026.",
          "Code et modèles listés : Apache-2.0 ; les poids d’origine appartiennent à Baidu et aux titulaires de PaddleOCR.",
          "Des portages Python, C++, Java et C# sont cités ; le dépôt principal contient la partie Python.",
          "Aucun prix, compte ni offre payante n’est annoncé."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, la documentation et le contenu du paquet, lus le 1er janvier 2027. PromptQuorum n’a pas pris RapidOCR en main."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer RapidOCR",
        "content": "**Prévoyez les modèles avant une installation hors ligne : toutes les langues ne sont pas fournies.**",
        "items": [
          "Téléchargements : [default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) renvoie à modelscope.cn pour les autres modèles, et le [démarrage rapide](https://rapidai.github.io/RapidOCRDocs/main/quickstart/) indique que result.vis() télécharge une police au premier lancement.",
          "Langues : la [liste des modèles](https://rapidai.github.io/RapidOCRDocs/main/model_list/) indique que le petit modèle PP-OCRv6 couvre aussi le japonais et de nombreuses langues en alphabet latin, dont le français. Le coréen et l’arabe utilisent des modèles distincts, et le texte de droite à gauche exige l’extra rtl.",
          "Documentation : selon le README, la documentation complète est en chinois ; un [démarrage rapide en anglais](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/) est aussi en ligne.",
          "Périmètre : l’entrée est une image. Pour les PDF ou la structure des tableaux, il faut un autre outil.",
          "Licence : la [notice des modèles](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) précise que les listes de mots et les polices ne relèvent pas de sa mention Apache-2.0 ; vérifiez-les avant de redistribuer.",
          "Quand une autre solution convient mieux : pour rendre des PDF scannés interrogeables, un outil PDF évite du code de liaison."
        ],
        "note": "Ce que cette page ajoute à celles du projet : ce qui marche hors ligne dès l’installation et ce qui est téléchargé ensuite."
      },
      "overview": {
        "id": "what-is-rapidocr",
        "title": "Qu’est-ce que RapidOCR ?",
        "content": [
          "**RapidOCR détecte les zones de texte, corrige l’orientation et reconnaît les caractères.** Il convertit les modèles PaddleOCR en formats comme ONNX et les exécute avec ONNX Runtime, OpenVINO, MNN, Paddle ou PyTorch.",
          "Le README cite des projets qui l’utilisent, dont Docling, LangChain et Umi-OCR."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**L’installation passe par pip ; il n’y a pas d’installateur de bureau.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Python",
            "Comment l’obtenir": "`pip install rapidocr onnxruntime`"
          },
          {
            "Option": "Ligne de commande",
            "Comment l’obtenir": "`rapidocr -img` avec un fichier ou une adresse"
          },
          {
            "Option": "Préparation hors ligne",
            "Comment l’obtenir": "`rapidocr download_models --config` suivi de votre fichier de configuration, voir [utilisation](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)"
          },
          {
            "Option": "Docker",
            "Comment l’obtenir": "Images de développement décrites dans le dépôt"
          },
          {
            "Option": "Documentation",
            "Comment l’obtenir": "[rapidai.github.io/RapidOCRDocs](https://rapidai.github.io/RapidOCRDocs)"
          },
          {
            "Option": "Licence",
            "Comment l’obtenir": "[Apache-2.0](https://github.com/RapidAI/RapidOCR/blob/main/LICENSE), gratuit"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "Aucune politique trouvée pour la bibliothèque"
          }
        ],
        "note": "Python 3.8 ou plus récent, selon les métadonnées du paquet."
      },
      "setup": {
        "id": "setup",
        "title": "Installation pas à pas",
        "content": [
          "**Trois étapes suffisent pour obtenir du texte reconnu.**"
        ],
        "numberedItems": [
          "Installez le paquet et un moteur : `pip install rapidocr onnxruntime` ([démarrage rapide](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)).",
          "Lisez une image : `rapidocr -img votre-image.png --vis_res`, ou appelez `RapidOCR()` en Python.",
          "Hors ligne avec une autre langue ou taille : lancez `rapidocr config`, modifiez le fichier, puis `rapidocr download_models --config default_rapidocr.yaml` ([utilisation](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)). L’arabe et les autres écritures de droite à gauche demandent aussi `pip install \"rapidocr[rtl]\"`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Un processeur ordinaire suffit ; aucune carte graphique n’est nécessaire.**"
        ],
        "items": [
          "Python 3.8 ou plus récent sous Windows, Linux ou macOS.",
          "Le wheel 3.10.1 pèse environ 27 MB ; les trois fichiers de modèles occupent environ 32 MB une fois décompressés.",
          "La configuration par défaut tourne sur le processeur, CUDA désactivé. Le [guide des moteurs](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/how_to_use_infer_engine/) recommande ONNX Runtime CPU et déconseille la version GPU avec RapidOCR."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Les modèles de reconnaissance sont des fichiers sur votre disque et s’exécutent sur votre machine.**"
        ],
        "columns": [
          "Fichier",
          "Rôle",
          "Taille"
        ],
        "rows": [
          {
            "Fichier": "`PP-OCRv6_det_small.onnx`",
            "Rôle": "Trouver les lignes",
            "Taille": "9,9 MB"
          },
          {
            "Fichier": "`PP-OCRv6_rec_small.onnx`",
            "Rôle": "Lire les caractères",
            "Taille": "21,2 MB"
          },
          {
            "Fichier": "`ch_ppocr_mobile_v2.0_cls_mobile.onnx`",
            "Rôle": "Redresser les lignes",
            "Taille": "0,6 MB"
          }
        ],
        "note": "Les tailles tiny et medium, et les modèles japonais, coréens ou arabes, se choisissent par paramètre et se téléchargent depuis ModelScope ([liste des modèles](https://rapidai.github.io/RapidOCRDocs/main/model_list/))."
      },
      "features": {
        "id": "key-features",
        "title": "Ce que cite la documentation",
        "content": [
          "**D’après la documentation du projet :**"
        ],
        "items": [
          "**Texte, cadres et scores** pour chaque ligne reconnue.",
          "**Sortie Markdown et JSON** depuis l’objet résultat.",
          "**Cadres par mot** sur demande avec return_word_box.",
          "**Choix du moteur :** ONNX Runtime (par défaut), OpenVINO, Paddle, PyTorch, MNN et TensorRT.",
          "**Commande de téléchargement des modèles**, avec empreintes dans la liste."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "content": [
          "**L’objet résultat donne le texte, les positions et la confiance.**"
        ],
        "items": [
          "**Python :** `result = RapidOCR()(\"scan.png\")`, puis `result.txts`, `result.boxes` et `result.scores`.",
          "**Ligne de commande :** `rapidocr -img scan.png --vis_res` enregistre une image avec les cadres trouvés.",
          "**Positions des mots :** activez `return_word_box` pour un cadre par mot.",
          "**Modèles plus petits :** réglez `Det.model_type` et `Rec.model_type` sur tiny ([utilisation](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": [
          "**La plupart des problèmes viennent des téléchargements au premier lancement et des bibliothèques système.**"
        ],
        "items": [
          "**Appeler `result.vis()` hors ligne :** une police est téléchargée à la première utilisation. Retirez l’appel ou définissez `font_path` ([démarrage rapide](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)).",
          "**Attendre un gain avec le GPU :** la taille des images varie, ONNX Runtime peut être plus lent sur GPU que sur CPU ([FAQ du projet](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/)).",
          "**Erreur Windows 126 après installation :** mettez Shapely à jour, selon la [FAQ du projet](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/).",
          "**Calcul CPU plus lent que prévu :** un [signalement d’utilisateur](https://github.com/RapidAI/RapidOCR/issues/743) ouvert l’attribue à des valeurs minuscules dans certains poids PP-OCRv6."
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
            "Application": "[OCRmyPDF](/fr/power-local-llm/ocrmypdf-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "MPL-2.0",
            "Différence principale": "Ajoute une couche de texte aux PDF scannés"
          },
          {
            "Application": "[Docling](/fr/power-local-llm/docling-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "MIT",
            "Différence principale": "Convertit des documents entiers, tableaux compris"
          },
          {
            "Application": "[Marker](/fr/power-local-llm/marker-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Code Apache-2.0, licence propre des modèles",
            "Différence principale": "Transforme les PDF en Markdown"
          },
          {
            "Application": "[MinerU](/fr/power-local-llm/mineru-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Licence propre",
            "Différence principale": "Analyse des PDF complexes avec leur mise en page"
          }
        ],
        "note": "Vérifiez les conditions actuelles sur la page de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "RapidOCR est-il identique à PaddleOCR ?",
            "a": "Non. Il réutilise les modèles PaddleOCR convertis avec son propre code d’inférence ; les modèles personnalisés s’entraînent avec PaddleOCR."
          },
          {
            "q": "Faut-il un GPU ?",
            "a": "Non. La configuration par défaut désactive CUDA et utilise le processeur."
          },
          {
            "q": "Lit-il les PDF ?",
            "a": "Le paquet prend des images. Convertissez d’abord les pages en images ou utilisez un outil documentaire."
          },
          {
            "q": "Quelles langues par défaut ?",
            "a": "Le README cite le chinois et l’anglais ; la liste des modèles ajoute le japonais et l’alphabet latin pour le petit modèle PP-OCRv6."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "RapidOCR est un choix actif, sous licence permissive, pour ajouter la reconnaissance de texte hors ligne à un logiciel. Téléchargez les modèles supplémentaires avant d’isoler la machine et associez-le à un outil documentaire pour les PDF et tableaux. Si vous voulez une application prête, cherchez ailleurs."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt RapidOCR](https://github.com/RapidAI/RapidOCR) — README, licence et utilisateurs.",
          "[Documentation](https://rapidai.github.io/RapidOCRDocs) — démarrage et usage.",
          "[Liste des modèles](https://rapidai.github.io/RapidOCRDocs/main/model_list/) — langues par modèle.",
          "[PyPI 3.10.1](https://pypi.org/project/rapidocr/3.10.1/) — contenu et prérequis.",
          "[default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) — adresses de téléchargement.",
          "[Notice de licence des modèles](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) — droits et conditions."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis OCRmyPDF](/fr/power-local-llm/ocrmypdf-review) — scans interrogeables.",
          "[Avis Docling](/fr/power-local-llm/docling-review) — conversion de documents.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "RapidOCRレビュー：モデル同梱のオフラインOCR",
    "seoTitle": "RapidOCRレビュー：モデル同梱のオフラインOCR",
    "intro": "RapidOCRは、画像内の文字を自分のPCで読み取る、Apache-2.0の無料ライブラリ兼コマンドラインツールです。この記事は[GitHubリポジトリ](https://github.com/RapidAI/RapidOCR)、[ドキュメント](https://rapidai.github.io/RapidOCRDocs)、[PyPI](https://pypi.org/project/rapidocr/3.10.1/)のバージョン3.10.1パッケージを2027年1月1日に確認してまとめました。",
    "metaDescription": "RapidOCRは標準モデルをPythonパッケージに同梱し、導入後はオフラインで画像の文字を認識できます。導入手順、必要な環境、使用例を解説。",
    "twitterDescription": "自分のコードでオフラインOCR。標準モデルはPythonパッケージに同梱されています。",
    "audience": "画像を外部サービスに送らず文字認識をしたい開発者で、オフラインで何が動くか知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "RapidOCR レビュー",
    "targetKeywords": [
      "rapidocr レビュー",
      "rapidocr オフライン",
      "rapidocr 日本語",
      "pip install rapidocr",
      "rapidocr paddleocr 違い",
      "オフライン OCR python",
      "rapidocr onnxruntime"
    ],
    "current_models_mentioned": [
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "CPU"
    ],
    "leadAnswerBlock": "**RapidOCRは標準モデルをPythonパッケージに同梱しているため、通常の導入だけで画像の中国語と英語をオフラインで読み取れます。** PaddleOCRのモデルを移植しやすい形式に変換して自分のPCで実行し、Apache-2.0で無料です。",
    "quickAnswerTop": {
      "ja": {
        "question": "RapidOCRはインターネットなしで使えますか？",
        "answer": "使えます。3.10.1のパッケージに検出と認識のモデルが入っているため、標準設定はインストール後オフラインで動きます。他の言語やモデルサイズは、設定ファイルを指定したrapidocr download_modelsで先に取得してください。",
        "bullets": [
          "pipで導入し、推論ランタイムも必要。",
          "3.10.1は2026年12月8日公開。",
          "出力は文字、行の枠、信頼度。"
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
        "label": "RapidOCRをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "RapidOCRとは",
        "anchor": "what-is-rapidocr"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "ドキュメントに記載の機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "RapidOCRは画像を受け取り、書かれた行の文字とその位置を返します。"
          },
          {
            "type": "plain-terms",
            "text": "クリックで使うアプリではなく、開発者向けの部品です。"
          }
        ],
        "items": [
          "mainブランチで確認した直近の実質的な変更は2026年12月20日です。",
          "コードと掲載モデルはApache-2.0で、元の重みはBaiduとPaddleOCRの権利者のものです。",
          "Python、C++、Java、C#版が挙げられ、本体リポジトリはPython部分です。",
          "料金、アカウント、有料プランの記載はありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、ドキュメント、パッケージ内容を2027年1月1日に確認した内容です。PromptQuorumはRapidOCRを実機で試していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "RapidOCRをインストールする前に",
        "content": "**オフライン環境に導入する前にモデルを確認してください。すべての言語が同梱されているわけではありません。**",
        "items": [
          "ダウンロード：[default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml)では追加モデルの取得先がmodelscope.cnで、[クイックスタート](https://rapidai.github.io/RapidOCRDocs/main/quickstart/)によるとresult.vis()は初回にフォントを取得します。",
          "言語：[モデル一覧](https://rapidai.github.io/RapidOCRDocs/main/model_list/)によると、小型のPP-OCRv6モデルは日本語や多くのラテン文字言語にも対応します。韓国語とアラビア語は別モデルで、右から左の文字にはrtl追加パッケージが必要です。",
          "ドキュメント：READMEでは詳しい文書は中国語とされていますが、[英語のクイックスタート](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)も公開されています。",
          "範囲：入力は画像です。PDFや表の構造には別のツールが必要です。",
          "ライセンス：[モデルの告知](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md)は、辞書とフォントはApache-2.0の宣言の対象外としています。再配布前に確認してください。",
          "別の手段が向く場合：スキャンPDFを検索可能にしたいだけなら、PDF専用ツールのほうが手間がかかりません。"
        ],
        "note": "このページは、導入直後にオフラインで動く範囲と、後から取得するものを示します。"
      },
      "overview": {
        "id": "what-is-rapidocr",
        "title": "RapidOCRとは",
        "content": [
          "**RapidOCRは文字の領域を検出し、向きを補正して文字を認識します。** PaddleOCRのモデルをONNXなどに変換し、ONNX Runtime、OpenVINO、MNN、Paddle、PyTorchで実行します。",
          "READMEには利用プロジェクトとしてDocling、LangChain、Umi-OCRなどが挙げられています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**pipで導入します。デスクトップ用インストーラーはありません。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Python",
            "入手方法": "`pip install rapidocr onnxruntime`"
          },
          {
            "項目": "コマンドライン",
            "入手方法": "`rapidocr -img` にファイルかURLを指定"
          },
          {
            "項目": "オフライン準備",
            "入手方法": "設定ファイルを指定して `rapidocr download_models --config`（[使い方](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)）"
          },
          {
            "項目": "Docker",
            "入手方法": "開発用イメージの説明がリポジトリにあります"
          },
          {
            "項目": "ドキュメント",
            "入手方法": "[rapidai.github.io/RapidOCRDocs](https://rapidai.github.io/RapidOCRDocs)"
          },
          {
            "項目": "ライセンス",
            "入手方法": "[Apache-2.0](https://github.com/RapidAI/RapidOCR/blob/main/LICENSE)、無料"
          },
          {
            "項目": "プライバシー",
            "入手方法": "ライブラリのポリシーは見つかりませんでした"
          }
        ],
        "note": "パッケージ情報によるとPython 3.8以降です。"
      },
      "setup": {
        "id": "setup",
        "title": "導入手順",
        "content": [
          "**3つの手順で文字認識まで進めます。**"
        ],
        "numberedItems": [
          "パッケージとランタイムを導入：`pip install rapidocr onnxruntime`（[クイックスタート](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)）。",
          "画像を読む：`rapidocr -img your-image.png --vis_res`、またはPythonで `RapidOCR()` を呼びます。",
          "別の言語やサイズをオフラインで使う：`rapidocr config` を実行してファイルを編集し、`rapidocr download_models --config default_rapidocr.yaml`（[使い方](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)）。アラビア語など右から左の文字は `pip install \"rapidocr[rtl]\"` も必要です。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**一般的なCPUで足り、GPUは不要です。**"
        ],
        "items": [
          "Windows、Linux、macOSのPython 3.8以降。",
          "3.10.1のwheelは約27 MB、3つのモデルファイルは展開後で約32 MBです。",
          "標準設定はCPUで動作しCUDAは無効です。[エンジンのガイド](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/how_to_use_infer_engine/)はCPU版ONNX Runtimeを推奨し、RapidOCRでのGPU版は勧めていません。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "content": [
          "**認識モデルはディスク上のファイルで、自分のPCで実行されます。**"
        ],
        "columns": [
          "ファイル",
          "役割",
          "サイズ"
        ],
        "rows": [
          {
            "ファイル": "`PP-OCRv6_det_small.onnx`",
            "役割": "文字の行を検出",
            "サイズ": "9.9 MB"
          },
          {
            "ファイル": "`PP-OCRv6_rec_small.onnx`",
            "役割": "文字を認識",
            "サイズ": "21.2 MB"
          },
          {
            "ファイル": "`ch_ppocr_mobile_v2.0_cls_mobile.onnx`",
            "役割": "回転した行を補正",
            "サイズ": "0.6 MB"
          }
        ],
        "note": "tinyやmediumのサイズ、日本語、韓国語、アラビア語のモデルはパラメータで選び、ModelScopeから取得します（[モデル一覧](https://rapidai.github.io/RapidOCRDocs/main/model_list/)）。日本語はPP-OCRv6のsmallモデルでも読めると一覧に記載があります。"
      },
      "features": {
        "id": "key-features",
        "title": "ドキュメントに記載の機能",
        "content": [
          "**プロジェクトのドキュメントによる記載：**"
        ],
        "items": [
          "**行ごとの文字、枠、信頼度**を返します。",
          "**MarkdownとJSONの出力**に対応。",
          "**単語の枠**はreturn_word_boxで取得。",
          "**実行エンジンを選択：** ONNX Runtime（標準）、OpenVINO、Paddle、PyTorch、MNN、TensorRT。",
          "**モデル取得コマンド**と一覧のチェックサム。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "content": [
          "**結果オブジェクトから文字、位置、信頼度が得られます。**"
        ],
        "items": [
          "**Python：** `result = RapidOCR()(\"scan.png\")` の後、`result.txts`、`result.boxes`、`result.scores`。",
          "**コマンドライン：** `rapidocr -img scan.png --vis_res` で検出枠を描いた画像を保存します。",
          "**単語の位置：** 単語ごとの枠が必要なら `return_word_box` を有効にします。",
          "**小さいモデル：** `Det.model_type` と `Rec.model_type` をtinyにします（[使い方](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)）。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "content": [
          "**多くの問題は初回実行時のダウンロードとシステムライブラリが原因です。**"
        ],
        "items": [
          "**オフラインで `result.vis()` を呼ぶ：** 初回にフォントをダウンロードします。呼ばないか `font_path` を指定します（[クイックスタート](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)）。",
          "**GPUで速くなると期待する：** 画像サイズが毎回変わるため、ONNX RuntimeはGPUの方が遅い場合があります（[公式FAQ](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/)）。",
          "**Windowsで導入後にエラー126：** [公式FAQ](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/)ではShapelyの更新が案内されています。",
          "**CPU処理が想定より遅い：** 未解決の[ユーザー報告](https://github.com/RapidAI/RapidOCR/issues/743)は、一部のPP-OCRv6重みに含まれる極小値が原因としています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "ツール",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[OCRmyPDF](/ja/power-local-llm/ocrmypdf-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "MPL-2.0",
            "主な違い": "スキャンPDFに検索可能な文字層を追加"
          },
          {
            "ツール": "[Docling](/ja/power-local-llm/docling-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "MIT",
            "主な違い": "表を含む文書全体を変換"
          },
          {
            "ツール": "[Marker](/ja/power-local-llm/marker-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "コードはApache-2.0、モデルは独自ライセンス",
            "主な違い": "PDFをMarkdownに変換"
          },
          {
            "ツール": "[MinerU](/ja/power-local-llm/mineru-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "独自ライセンス",
            "主な違い": "レイアウトを含む複雑なPDFを解析"
          }
        ],
        "note": "最新の条件は各プロジェクトのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "PaddleOCRと同じものですか？",
            "a": "いいえ。PaddleOCRのモデルを変換して独自の推論コードで使います。独自モデルの学習はPaddleOCRで行います。"
          },
          {
            "q": "日本語の縦書きや帳票に使えますか？",
            "a": "当サイトは確認していません。日本語は同梱の小型モデルが対応するとモデル一覧にあります。実際の帳票で試してから採用してください。"
          },
          {
            "q": "GPUは必要ですか？",
            "a": "いいえ。標準設定ではCUDAが無効で、CPUで動きます。"
          },
          {
            "q": "PDFは読めますか？",
            "a": "このパッケージは画像が対象です。ページを画像に変換するか、文書ツールを使ってください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "RapidOCRは、ソフトウェアにオフライン文字認識を加える、活発で使いやすいライセンスの選択肢です。追加モデルは事前に取得し、PDFや表には文書ツールを併用してください。完成したアプリが欲しい場合は別を選んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[RapidOCRリポジトリ](https://github.com/RapidAI/RapidOCR) — README、ライセンス、利用例。",
          "[ドキュメント](https://rapidai.github.io/RapidOCRDocs) — 導入と使い方。",
          "[モデル一覧](https://rapidai.github.io/RapidOCRDocs/main/model_list/) — モデルごとの言語。",
          "[PyPI 3.10.1](https://pypi.org/project/rapidocr/3.10.1/) — 同梱内容と要件。",
          "[default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) — 取得先アドレス。",
          "[モデルのライセンス告知](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) — 権利と条件。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OCRmyPDFレビュー](/ja/power-local-llm/ocrmypdf-review) — 検索できるスキャン。",
          "[Doclingレビュー](/ja/power-local-llm/docling-review) — 文書の変換。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "title": "RapidOCR Review: OCR offline em Python com modelos juntos",
    "seoTitle": "RapidOCR Review: OCR offline em Python com modelos juntos",
    "intro": "O RapidOCR é uma biblioteca e ferramenta de terminal gratuita, com licença Apache-2.0, que lê texto em imagens no seu computador. Esta análise se baseia no [repositório no GitHub](https://github.com/RapidAI/RapidOCR), na [documentação](https://rapidai.github.io/RapidOCRDocs) e no pacote 3.10.1 do [PyPI](https://pypi.org/project/rapidocr/3.10.1/), lidos em 1º de janeiro de 2027.",
    "metaDescription": "O RapidOCR traz os modelos padrão dentro do pacote Python: o reconhecimento de texto funciona offline depois de instalado. Instalação e exemplos.",
    "twitterDescription": "OCR offline para o seu código: os modelos padrão vêm no pacote Python.",
    "audience": "Desenvolvedores que precisam reconhecer texto sem enviar imagens a um serviço e saber o que funciona offline.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do RapidOCR",
    "targetKeywords": [
      "rapidocr análise",
      "rapidocr offline",
      "rapidocr idiomas",
      "pip install rapidocr",
      "rapidocr vs paddleocr",
      "ocr offline python",
      "rapidocr onnxruntime"
    ],
    "current_models_mentioned": [
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "CPU"
    ],
    "leadAnswerBlock": "**O RapidOCR traz os modelos padrão dentro do pacote Python: uma instalação comum lê chinês e inglês em imagens sem internet.** Ele roda no seu computador modelos do PaddleOCR convertidos para formatos portáveis, de graça sob Apache-2.0.",
    "quickAnswerTop": {
      "pt": {
        "question": "O RapidOCR funciona sem internet?",
        "answer": "Sim. O pacote 3.10.1 contém os modelos de detecção e leitura, então a configuração padrão funciona offline depois de instalada. Para outros idiomas ou tamanhos, baixe antes com rapidocr download_models e o seu arquivo de configuração.",
        "bullets": [
          "Instalação via pip com um motor de inferência.",
          "Versão 3.10.1 de 8 de dezembro de 2026.",
          "Retorna texto, caixas por linha e confiança."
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
        "label": "Antes de instalar o RapidOCR",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o RapidOCR?",
        "anchor": "what-is-rapidocr"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Passos de instalação",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "O que a documentação lista",
        "anchor": "key-features"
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
            "text": "O RapidOCR recebe uma imagem e devolve as linhas de texto e onde cada uma está."
          },
          {
            "type": "plain-terms",
            "text": "É um componente para programadores, não um aplicativo de cliques."
          }
        ],
        "items": [
          "A última mudança relevante de código vista no ramo principal é de 20 de dezembro de 2026.",
          "Código e modelos listados: Apache-2.0; os pesos originais pertencem à Baidu e aos titulares do PaddleOCR.",
          "São citadas versões em Python, C++, Java e C#; o repositório principal traz a parte Python.",
          "Nenhum preço, conta ou plano pago é informado."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório, na documentação e no conteúdo do pacote, lidos em 1º de janeiro de 2027. O PromptQuorum não testou o RapidOCR na prática."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o RapidOCR",
        "content": "**Planeje os modelos antes de instalar em uma máquina sem rede: nem todos os idiomas vêm incluídos.**",
        "items": [
          "Downloads: [default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) aponta para modelscope.cn para outros modelos, e o [guia rápido](https://rapidai.github.io/RapidOCRDocs/main/quickstart/) diz que result.vis() baixa uma fonte na primeira execução.",
          "Idiomas: a [lista de modelos](https://rapidai.github.io/RapidOCRDocs/main/model_list/) diz que o modelo pequeno PP-OCRv6 também cobre japonês e muitos idiomas de alfabeto latino, incluindo português. Coreano e árabe usam modelos próprios, e texto da direita para a esquerda exige o extra rtl.",
          "Documentação: o README diz que a documentação completa é em chinês; há também um [guia rápido em inglês](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/).",
          "Escopo: a entrada é uma imagem. Para PDF ou estrutura de tabelas você precisa de outra ferramenta.",
          "Licença: o [aviso dos modelos](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) diz que listas de palavras e fontes não entram na declaração Apache-2.0; verifique antes de redistribuir.",
          "Quando outra opção serve melhor: para tornar PDFs digitalizados pesquisáveis, uma ferramenta de PDF poupa código de ligação."
        ],
        "note": "O que esta página acrescenta às do projeto: o que funciona offline logo após instalar e o que é baixado depois."
      },
      "overview": {
        "id": "what-is-rapidocr",
        "title": "O que é o RapidOCR?",
        "content": [
          "**O RapidOCR detecta áreas de texto, corrige a orientação e reconhece os caracteres.** Ele converte modelos do PaddleOCR para formatos como ONNX e os executa com ONNX Runtime, OpenVINO, MNN, Paddle ou PyTorch.",
          "O README lista projetos que o usam, entre eles Docling, LangChain e Umi-OCR."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**A instalação é pelo pip; não há instalador de desktop.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Python",
            "Como obter": "`pip install rapidocr onnxruntime`"
          },
          {
            "Opção": "Terminal",
            "Como obter": "`rapidocr -img` com um arquivo ou endereço"
          },
          {
            "Opção": "Preparo offline",
            "Como obter": "`rapidocr download_models --config` com o seu arquivo de configuração, veja [uso](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)"
          },
          {
            "Opção": "Docker",
            "Como obter": "Imagens de desenvolvimento descritas no repositório"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[rapidai.github.io/RapidOCRDocs](https://rapidai.github.io/RapidOCRDocs)"
          },
          {
            "Opção": "Licença",
            "Como obter": "[Apache-2.0](https://github.com/RapidAI/RapidOCR/blob/main/LICENSE), grátis"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "Não encontramos política da biblioteca"
          }
        ],
        "note": "Python 3.8 ou superior, segundo os metadados do pacote."
      },
      "setup": {
        "id": "setup",
        "title": "Passos de instalação",
        "content": [
          "**Três passos levam ao texto reconhecido.**"
        ],
        "numberedItems": [
          "Instale o pacote e um motor: `pip install rapidocr onnxruntime` ([início rápido](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)).",
          "Leia uma imagem: `rapidocr -img sua-imagem.png --vis_res`, ou chame `RapidOCR()` em Python.",
          "Offline com outro idioma ou tamanho: rode `rapidocr config`, edite o arquivo e depois `rapidocr download_models --config default_rapidocr.yaml` ([uso](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)). Árabe e outras escritas da direita para a esquerda também precisam de `pip install \"rapidocr[rtl]\"`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Um processador comum basta; não é preciso placa de vídeo.**"
        ],
        "items": [
          "Python 3.8 ou mais novo no Windows, Linux ou macOS.",
          "O wheel 3.10.1 tem cerca de 27 MB; os três arquivos de modelo ocupam cerca de 32 MB descompactados.",
          "A configuração padrão roda na CPU, com CUDA desligado. O [guia de motores](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/how_to_use_infer_engine/) recomenda ONNX Runtime para CPU e desaconselha a versão GPU com o RapidOCR."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "content": [
          "**Os modelos de reconhecimento são arquivos no seu disco e rodam no seu computador.**"
        ],
        "columns": [
          "Arquivo",
          "Função",
          "Tamanho"
        ],
        "rows": [
          {
            "Arquivo": "`PP-OCRv6_det_small.onnx`",
            "Função": "Localizar linhas",
            "Tamanho": "9,9 MB"
          },
          {
            "Arquivo": "`PP-OCRv6_rec_small.onnx`",
            "Função": "Ler os caracteres",
            "Tamanho": "21,2 MB"
          },
          {
            "Arquivo": "`ch_ppocr_mobile_v2.0_cls_mobile.onnx`",
            "Função": "Corrigir linhas giradas",
            "Tamanho": "0,6 MB"
          }
        ],
        "note": "Os tamanhos tiny e medium e os modelos de japonês, coreano ou árabe são escolhidos por parâmetro e baixados do ModelScope ([lista de modelos](https://rapidai.github.io/RapidOCRDocs/main/model_list/))."
      },
      "features": {
        "id": "key-features",
        "title": "O que a documentação lista",
        "content": [
          "**Segundo a documentação do projeto:**"
        ],
        "items": [
          "**Texto, caixas e pontuação** de cada linha reconhecida.",
          "**Saída em Markdown e JSON** a partir do objeto de resultado.",
          "**Caixas por palavra** quando pedidas com return_word_box.",
          "**Motor à escolha:** ONNX Runtime (padrão), OpenVINO, Paddle, PyTorch, MNN e TensorRT.",
          "**Comando de download de modelos**, com somas de verificação na lista."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "content": [
          "**O objeto de resultado traz texto, posições e confiança.**"
        ],
        "items": [
          "**Python:** `result = RapidOCR()(\"scan.png\")`, depois `result.txts`, `result.boxes` e `result.scores`.",
          "**Terminal:** `rapidocr -img scan.png --vis_res` salva uma imagem com as caixas encontradas.",
          "**Posição das palavras:** ative `return_word_box` se precisar de uma caixa por palavra.",
          "**Modelos menores:** defina `Det.model_type` e `Rec.model_type` como tiny ([uso](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": [
          "**A maioria dos problemas vem de downloads no primeiro uso e de bibliotecas do sistema.**"
        ],
        "items": [
          "**Chamar `result.vis()` offline:** na primeira vez uma fonte é baixada. Remova a chamada ou defina `font_path` ([início rápido](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)).",
          "**Esperar mais velocidade com GPU:** o tamanho das imagens varia, e o ONNX Runtime pode ser mais lento na GPU que na CPU ([FAQ do projeto](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/)).",
          "**Erro 126 no Windows após instalar:** atualize o Shapely, segundo a [FAQ do projeto](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/).",
          "**CPU mais lenta que o esperado:** um [relato de usuário](https://github.com/RapidAI/RapidOCR/issues/743) aberto atribui isso a valores minúsculos em alguns pesos PP-OCRv6."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[OCRmyPDF](/pt/power-local-llm/ocrmypdf-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "MPL-2.0",
            "Principal diferença": "Adiciona texto pesquisável a PDFs digitalizados"
          },
          {
            "App": "[Docling](/pt/power-local-llm/docling-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "MIT",
            "Principal diferença": "Converte documentos inteiros, com tabelas"
          },
          {
            "App": "[Marker](/pt/power-local-llm/marker-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Código Apache-2.0, licença própria dos modelos",
            "Principal diferença": "Transforma PDF em Markdown"
          },
          {
            "App": "[MinerU](/pt/power-local-llm/mineru-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Licença própria",
            "Principal diferença": "Analisa PDFs complexos com layout"
          }
        ],
        "note": "Confira os termos atuais na página de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "RapidOCR é o mesmo que PaddleOCR?",
            "a": "Não. Ele reutiliza modelos do PaddleOCR convertidos, com código de inferência próprio; modelos personalizados são treinados no PaddleOCR."
          },
          {
            "q": "Preciso de GPU?",
            "a": "Não. A configuração padrão vem com CUDA desligado e usa o processador."
          },
          {
            "q": "Lê PDF?",
            "a": "O pacote recebe imagens. Converta as páginas em imagens antes ou use uma ferramenta de documentos."
          },
          {
            "q": "Quais idiomas funcionam por padrão?",
            "a": "O README cita chinês e inglês; a lista de modelos acrescenta japonês e alfabeto latino no modelo pequeno PP-OCRv6."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O RapidOCR é uma opção ativa e de licença permissiva para adicionar reconhecimento de texto offline a um software. Baixe os modelos extras antes de isolar a máquina e combine com uma ferramenta de documentos para PDFs e tabelas. Se quer um aplicativo pronto, procure outro."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório do RapidOCR](https://github.com/RapidAI/RapidOCR) — README, licença e usuários.",
          "[Documentação](https://rapidai.github.io/RapidOCRDocs) — início e uso.",
          "[Lista de modelos](https://rapidai.github.io/RapidOCRDocs/main/model_list/) — idiomas por modelo.",
          "[PyPI 3.10.1](https://pypi.org/project/rapidocr/3.10.1/) — conteúdo e requisitos.",
          "[default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) — endereços de download.",
          "[Aviso de licença dos modelos](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) — titularidade e termos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do OCRmyPDF](/pt/power-local-llm/ocrmypdf-review) — digitalizações pesquisáveis.",
          "[Análise do Docling](/pt/power-local-llm/docling-review) — conversão de documentos.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "مراجعة RapidOCR: تعرّف على النص دون إنترنت",
    "seoTitle": "مراجعة RapidOCR: تعرّف على النص دون إنترنت",
    "intro": "RapidOCR مكتبة وأداة سطر أوامر مجانية برخصة Apache-2.0 تقرأ النص في الصور على جهازك. تعتمد هذه المراجعة على [مستودع GitHub](https://github.com/RapidAI/RapidOCR) و[الوثائق](https://rapidai.github.io/RapidOCRDocs) وحزمة الإصدار 3.10.1 على [PyPI](https://pypi.org/project/rapidocr/3.10.1/)، وقد قُرئت في 1 يناير 2027.",
    "metaDescription": "تضم حزمة RapidOCR لبايثون نماذجها الافتراضية، فيعمل التعرف على النص دون اتصال بعد التثبيت. خطوات الإعداد ومتطلبات العتاد وأمثلة الاستخدام.",
    "twitterDescription": "تعرّف على النص دون اتصال داخل برنامجك: النماذج الافتراضية داخل حزمة Python.",
    "audience": "المطورون الذين يحتاجون إلى التعرف على النص دون إرسال الصور إلى خدمة ويريدون معرفة ما يعمل دون اتصال.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة RapidOCR",
    "targetKeywords": [
      "مراجعة rapidocr",
      "rapidocr دون اتصال",
      "rapidocr العربية",
      "pip install rapidocr",
      "rapidocr مقابل paddleocr",
      "التعرف على النص python",
      "rapidocr onnxruntime"
    ],
    "current_models_mentioned": [
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "CPU"
    ],
    "leadAnswerBlock": "**تضع RapidOCR نماذجها الافتراضية داخل حزمة Python، فيقرأ التثبيت العادي النص الصيني والإنجليزي في الصور دون إنترنت.** تشغّل على حاسوبك نماذج PaddleOCR محولة إلى صيغ قابلة للنقل، مجانا برخصة Apache-2.0.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تعمل RapidOCR دون إنترنت؟",
        "answer": "نعم. تحتوي حزمة 3.10.1 على نماذج الكشف والقراءة، فيعمل الإعداد الافتراضي دون اتصال بعد التثبيت. للغات أو أحجام نماذج أخرى نزّلها أولا بالأمر rapidocr download_models مع ملف إعداد خاص بك.",
        "bullets": [
          "تُثبَّت عبر pip مع محرك استدلال.",
          "صدر الإصدار 3.10.1 في 8 ديسمبر 2026.",
          "تعيد النص وإطار كل سطر ودرجة الثقة."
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
        "label": "قبل تثبيت RapidOCR",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو RapidOCR؟",
        "anchor": "what-is-rapidocr"
      },
      {
        "label": "طرق الحصول عليه",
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
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "ما تذكره الوثائق",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "تأخذ RapidOCR صورة وتعيد أسطر النص فيها وموضع كل سطر."
          },
          {
            "type": "plain-terms",
            "text": "هي لبنة للمبرمجين وليست تطبيقا بالنقر."
          }
        ],
        "items": [
          "آخر تغيير جوهري رأيناه في الفرع الرئيسي بتاريخ 20 ديسمبر 2026.",
          "الشيفرة والنماذج المدرجة برخصة Apache-2.0، وأوزان المصدر تعود إلى Baidu وأصحاب حقوق PaddleOCR.",
          "تُذكر نسخ لـ Python وC++ وJava وC#، والمستودع الرئيسي يضم جزء Python.",
          "لا يُعلن عن سعر أو حساب أو خطة مدفوعة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادا إلى المستودع والوثائق ومحتوى الحزمة، وقد قُرئت في 1 يناير 2027. لم يجرّب PromptQuorum أداة RapidOCR عمليا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت RapidOCR",
        "content": "**خطّط للنماذج قبل التثبيت على جهاز دون شبكة: ليست كل اللغات مرفقة.**",
        "items": [
          "التنزيلات: يشير [default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) إلى modelscope.cn للنماذج الأخرى، ويذكر [دليل البدء](https://rapidai.github.io/RapidOCRDocs/main/quickstart/) أن result.vis() ينزّل خطا عند أول تشغيل.",
          "اللغات: تقول [قائمة النماذج](https://rapidai.github.io/RapidOCRDocs/main/model_list/) إن نموذج PP-OCRv6 الصغير يغطي اليابانية ولغات كثيرة بالحرف اللاتيني أيضا. أما العربية والكورية فلهما نماذج منفصلة، ويحتاج النص من اليمين إلى اليسار إلى الإضافة rtl.",
          "الوثائق: يذكر ملف README أن الوثائق الكاملة بالصينية، ويتوفر أيضا [دليل بدء سريع بالإنجليزية](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/).",
          "النطاق: المدخل صورة. لملفات PDF أو بنية الجداول تحتاج أداة أخرى.",
          "الترخيص: ينص [إشعار النماذج](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) على أن قوائم الكلمات والخطوط لا يشملها تصريح Apache-2.0، فتحقّق منها قبل إعادة التوزيع.",
          "متى يكون البديل أنسب: لجعل ملفات PDF الممسوحة قابلة للبحث توفّر أداة PDF عليك كتابة شيفرة الربط."
        ],
        "note": "ما تضيفه هذه الصفحة إلى صفحات المشروع: ما يعمل دون اتصال بعد التثبيت مباشرة وما يُنزَّل لاحقا."
      },
      "overview": {
        "id": "what-is-rapidocr",
        "title": "ما هو RapidOCR؟",
        "content": [
          "**تكتشف RapidOCR مناطق النص وتصحح اتجاهها وتتعرف على الحروف.** وتحوّل نماذج PaddleOCR إلى صيغ مثل ONNX وتشغّلها عبر ONNX Runtime أو OpenVINO أو MNN أو Paddle أو PyTorch.",
          "يذكر ملف README مشاريع تستخدمها، منها Docling وLangChain وUmi-OCR."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**التثبيت عبر pip، ولا يوجد مثبّت لسطح المكتب.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Python",
            "كيفية الحصول عليه": "`pip install rapidocr onnxruntime`"
          },
          {
            "الخيار": "سطر الأوامر",
            "كيفية الحصول عليه": "`rapidocr -img` مع ملف أو عنوان"
          },
          {
            "الخيار": "تجهيز دون اتصال",
            "كيفية الحصول عليه": "`rapidocr download_models --config` مع ملف إعدادك، انظر [الاستخدام](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)"
          },
          {
            "الخيار": "Docker",
            "كيفية الحصول عليه": "صور تطوير موصوفة في المستودع"
          },
          {
            "الخيار": "الوثائق",
            "كيفية الحصول عليه": "[rapidai.github.io/RapidOCRDocs](https://rapidai.github.io/RapidOCRDocs)"
          },
          {
            "الخيار": "الترخيص",
            "كيفية الحصول عليه": "[Apache-2.0](https://github.com/RapidAI/RapidOCR/blob/main/LICENSE)، مجاني"
          },
          {
            "الخيار": "الخصوصية",
            "كيفية الحصول عليه": "لم نجد سياسة للمكتبة"
          }
        ],
        "note": "يتطلب Python 3.8 أو أحدث بحسب بيانات الحزمة."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات الإعداد",
        "content": [
          "**ثلاث خطوات توصلك إلى نص مقروء.**"
        ],
        "numberedItems": [
          "ثبّت الحزمة ومحرك التشغيل: `pip install rapidocr onnxruntime` ([البدء السريع](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)).",
          "اقرأ صورة: `rapidocr -img your-image.png --vis_res` أو استدعِ `RapidOCR()` من Python.",
          "للعمل دون اتصال بلغة أو حجم آخر: شغّل `rapidocr config` وعدّل الملف ثم `rapidocr download_models --config default_rapidocr.yaml` ([الاستخدام](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)). وتحتاج العربية وسائر الكتابات من اليمين إلى اليسار أيضا إلى `pip install \"rapidocr[rtl]\"`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**يكفي معالج عادي ولا حاجة إلى بطاقة رسوميات.**"
        ],
        "items": [
          "Python 3.8 أو أحدث على Windows أو Linux أو macOS.",
          "حجم حزمة wheel للإصدار 3.10.1 نحو 27 MB، وتشغل ملفات النماذج الثلاثة نحو 32 MB بعد فكها.",
          "يعمل الإعداد الافتراضي على المعالج مع تعطيل CUDA. يوصي [دليل المحركات](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/how_to_use_infer_engine/) بنسخة ONNX Runtime للمعالج ولا ينصح بنسخة GPU مع RapidOCR."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**نماذج التعرف ملفات على قرصك وتعمل على جهازك.**"
        ],
        "columns": [
          "الملف",
          "المهمة",
          "الحجم"
        ],
        "rows": [
          {
            "الملف": "`PP-OCRv6_det_small.onnx`",
            "المهمة": "تحديد أسطر النص",
            "الحجم": "9.9 MB"
          },
          {
            "الملف": "`PP-OCRv6_rec_small.onnx`",
            "المهمة": "قراءة الأحرف",
            "الحجم": "21.2 MB"
          },
          {
            "الملف": "`ch_ppocr_mobile_v2.0_cls_mobile.onnx`",
            "المهمة": "تصحيح الأسطر المقلوبة",
            "الحجم": "0.6 MB"
          }
        ],
        "note": "تُختار أحجام tiny وmedium ونماذج اليابانية أو الكورية أو العربية عبر المعاملات وتُنزَّل من ModelScope ([قائمة النماذج](https://rapidai.github.io/RapidOCRDocs/main/model_list/))."
      },
      "features": {
        "id": "key-features",
        "title": "ما تذكره الوثائق",
        "content": [
          "**بحسب وثائق المشروع:**"
        ],
        "items": [
          "**النص والأطر ودرجات الثقة** لكل سطر.",
          "**إخراج Markdown وJSON** من كائن النتيجة.",
          "**أطر الكلمات** عند طلبها عبر return_word_box.",
          "**اختيار محرك التشغيل:** ONNX Runtime (الافتراضي) وOpenVINO وPaddle وPyTorch وMNN وTensorRT.",
          "**أمر تنزيل النماذج** مع بصمات تحقق في القائمة."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "content": [
          "**يعطيك كائن النتيجة النص والمواقع ودرجة الثقة.**"
        ],
        "items": [
          "**Python:** `result = RapidOCR()(\"scan.png\")` ثم `result.txts` و`result.boxes` و`result.scores`.",
          "**سطر الأوامر:** يحفظ `rapidocr -img scan.png --vis_res` صورة عليها الأطر المكتشفة.",
          "**مواقع الكلمات:** فعّل `return_word_box` إذا احتجت إطارا لكل كلمة.",
          "**نماذج أصغر:** اضبط `Det.model_type` و`Rec.model_type` على tiny ([الاستخدام](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": [
          "**معظم المشكلات سببها تنزيلات التشغيل الأول ومكتبات النظام.**"
        ],
        "items": [
          "**استدعاء `result.vis()` دون اتصال:** ينزّل خطا عند أول استخدام. احذف السطر أو حدّد `font_path` ([البدء السريع](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)).",
          "**توقع سرعة أكبر على GPU:** تتغير أحجام الصور، فقد يكون ONNX Runtime على GPU أبطأ منه على المعالج ([الأسئلة الشائعة للمشروع](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/)).",
          "**خطأ 126 في Windows بعد التثبيت:** حدّث Shapely بحسب [الأسئلة الشائعة](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/).",
          "**أداء على المعالج أبطأ من المتوقع:** يعزو [بلاغ مستخدم](https://github.com/RapidAI/RapidOCR/issues/743) مفتوح ذلك إلى قيم ضئيلة جدا في بعض أوزان PP-OCRv6."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "الأداة",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأبرز"
        ],
        "rows": [
          {
            "الأداة": "[OCRmyPDF](/ar/power-local-llm/ocrmypdf-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "MPL-2.0",
            "الفرق الأبرز": "تضيف طبقة نص قابلة للبحث إلى ملفات PDF الممسوحة"
          },
          {
            "الأداة": "[Docling](/ar/power-local-llm/docling-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "MIT",
            "الفرق الأبرز": "تحوّل المستندات كاملة مع الجداول"
          },
          {
            "الأداة": "[Marker](/ar/power-local-llm/marker-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "الشيفرة Apache-2.0 وللنماذج ترخيص خاص",
            "الفرق الأبرز": "تحوّل PDF إلى Markdown"
          },
          {
            "الأداة": "[MinerU](/ar/power-local-llm/mineru-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "ترخيص خاص",
            "الفرق الأبرز": "تحلل ملفات PDF المعقدة مع تخطيطها"
          }
        ],
        "note": "راجع الشروط الحالية في صفحة كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل RapidOCR هي PaddleOCR نفسها؟",
            "a": "لا. تعيد استخدام نماذج PaddleOCR بعد تحويلها مع شيفرة استدلال خاصة، وتُدرَّب النماذج المخصصة بواسطة PaddleOCR."
          },
          {
            "q": "هل تقرأ العربية؟",
            "a": "تدرج قائمة النماذج نماذج للعربية تُنزَّل عند الطلب، ويلزم تثبيت الإضافة rtl. لم نتحقق من جودتها."
          },
          {
            "q": "هل أحتاج إلى بطاقة رسوميات؟",
            "a": "لا. الإعداد الافتراضي يعطّل CUDA ويعمل على المعالج."
          },
          {
            "q": "هل تقرأ ملفات PDF؟",
            "a": "تستقبل الحزمة الصور. حوّل الصفحات إلى صور أولا أو استخدم أداة مستندات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "RapidOCR خيار نشط برخصة متساهلة لإضافة التعرف على النص دون اتصال إلى برنامجك. نزّل النماذج الإضافية قبل عزل الجهاز، واقرنها بأداة مستندات لملفات PDF والجداول. وإن أردت تطبيقا جاهزا فابحث عن غيرها."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع RapidOCR](https://github.com/RapidAI/RapidOCR) — ملف README والترخيص والمستخدمون.",
          "[الوثائق](https://rapidai.github.io/RapidOCRDocs) — البدء والاستخدام.",
          "[قائمة النماذج](https://rapidai.github.io/RapidOCRDocs/main/model_list/) — لغات كل نموذج.",
          "[PyPI 3.10.1](https://pypi.org/project/rapidocr/3.10.1/) — المحتوى والمتطلبات.",
          "[default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) — عناوين التنزيل.",
          "[إشعار ترخيص النماذج](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) — الحقوق والشروط."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة OCRmyPDF](/ar/power-local-llm/ocrmypdf-review) — مسح ضوئي قابل للبحث.",
          "[مراجعة Docling](/ar/power-local-llm/docling-review) — تحويل المستندات.",
          "[دليل برمجيات النماذج المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "RapidOCR 评测：自带模型的离线 Python OCR",
    "seoTitle": "RapidOCR 评测：自带模型的离线 Python OCR",
    "intro": "RapidOCR 是采用 Apache-2.0 许可的免费库和命令行工具，在你的电脑上识别图片中的文字。本文依据 [GitHub 仓库](https://github.com/RapidAI/RapidOCR)、[文档](https://rapidai.github.io/RapidOCRDocs)和 [PyPI](https://pypi.org/project/rapidocr/3.10.1/) 上的 3.10.1 安装包撰写，阅读日期为 2027年1月1日。",
    "metaDescription": "RapidOCR 把默认模型打进 Python 包，安装完成后即可离线识别图片文字。本文介绍安装步骤、硬件要求、本地模型、使用示例、常见错误和替代方案。",
    "twitterDescription": "为自己的代码加上离线 OCR：默认模型随 Python 包提供。",
    "audience": "需要在不把图片发给外部服务的前提下做文字识别，并想知道哪些功能可离线使用的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "RapidOCR 评测",
    "targetKeywords": [
      "rapidocr 评测",
      "rapidocr 离线",
      "rapidocr 语言",
      "pip install rapidocr",
      "rapidocr 与 paddleocr 区别",
      "离线 OCR python",
      "rapidocr onnxruntime"
    ],
    "current_models_mentioned": [
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "CPU"
    ],
    "leadAnswerBlock": "**RapidOCR 把默认模型直接打进 Python 包，按默认方式安装后即可离线识别图片中的中英文。** 它在你的电脑上运行经过转换、便于移植的 PaddleOCR 模型，采用 Apache-2.0 许可，免费使用。",
    "quickAnswerTop": {
      "zh": {
        "question": "RapidOCR 能在没有网络的情况下运行吗？",
        "answer": "可以。3.10.1 安装包自带检测和识别模型，默认配置安装完成后即可离线使用。其他语言或模型尺寸，请先用自己的配置文件执行 rapidocr download_models 下载。",
        "bullets": [
          "用 pip 安装，并需要推理运行时。",
          "3.10.1 版本发布于 2026年12月8日。",
          "返回文字、行框和置信度。"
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
        "label": "安装 RapidOCR 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "RapidOCR 是什么？",
        "anchor": "what-is-rapidocr"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "安装步骤",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "文档列出的功能",
        "anchor": "key-features"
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
            "text": "RapidOCR 接收一张图片，返回其中的文字行及每行位置。"
          },
          {
            "type": "plain-terms",
            "text": "它是给程序员用的组件，不是点点鼠标就能用的应用。"
          }
        ],
        "items": [
          "主分支上看到的最近一次实质性改动为 2026年12月20日。",
          "代码与所列模型为 Apache-2.0；原始权重归百度和 PaddleOCR 权利人所有。",
          "提到 Python、C++、Java、C# 版本；主仓库是 Python 部分。",
          "未列出价格、账号或付费方案。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据仓库、文档和安装包内容，阅读日期为 2027年1月1日。PromptQuorum 未上手测试 RapidOCR。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 RapidOCR 之前",
        "content": "**在离线机器上安装前先规划模型：并非所有语言都已内置。**",
        "items": [
          "下载：[default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) 中其他模型指向 modelscope.cn；[快速开始](https://rapidai.github.io/RapidOCRDocs/main/quickstart/)称 result.vis() 首次运行会下载字体。",
          "语言：[模型列表](https://rapidai.github.io/RapidOCRDocs/main/model_list/)称小型 PP-OCRv6 模型还覆盖日语和多种拉丁字母语言。韩语和阿拉伯语使用单独模型，从右到左的文字需要 rtl 扩展。",
          "文档：README 称完整文档为中文；网上也有[英文快速开始](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)。",
          "范围：输入是图片。处理 PDF 或表格结构需要配合其他工具。",
          "许可：[模型声明](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md)指出词典和字体不在其 Apache-2.0 声明范围内，再分发前请核对。",
          "何时选别的方案：若只想让扫描版 PDF 可搜索，PDF 专用工具省去拼接代码。"
        ],
        "note": "本页在项目页面之外的价值：说明安装后哪些能离线用，哪些需要之后下载。"
      },
      "overview": {
        "id": "what-is-rapidocr",
        "title": "RapidOCR 是什么？",
        "content": [
          "**RapidOCR 检测文字区域、校正方向并识别字符。** 它将 PaddleOCR 模型转换为 ONNX 等格式，用 ONNX Runtime、OpenVINO、MNN、Paddle 或 PyTorch 运行。",
          "README 列出了使用它的项目，其中有 Docling、LangChain 和 Umi-OCR。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**通过 pip 安装，没有桌面安装程序。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Python",
            "获取方式": "`pip install rapidocr onnxruntime`"
          },
          {
            "项目": "命令行",
            "获取方式": "`rapidocr -img` 后接文件或网址"
          },
          {
            "项目": "离线准备",
            "获取方式": "用自己的配置文件执行 `rapidocr download_models --config`，见[使用说明](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)"
          },
          {
            "项目": "Docker",
            "获取方式": "仓库中说明了开发镜像"
          },
          {
            "项目": "文档",
            "获取方式": "[rapidai.github.io/RapidOCRDocs](https://rapidai.github.io/RapidOCRDocs)"
          },
          {
            "项目": "许可证",
            "获取方式": "[Apache-2.0](https://github.com/RapidAI/RapidOCR/blob/main/LICENSE)，免费"
          },
          {
            "项目": "隐私政策",
            "获取方式": "未找到该库的隐私政策"
          }
        ],
        "note": "安装包信息显示需要 Python 3.8 或更高版本。"
      },
      "setup": {
        "id": "setup",
        "title": "安装步骤",
        "content": [
          "**三步即可得到识别出的文字。**"
        ],
        "numberedItems": [
          "安装包和推理运行时：`pip install rapidocr onnxruntime`（[快速开始](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)）。",
          "识别图片：`rapidocr -img your-image.png --vis_res`，或在 Python 中调用 `RapidOCR()`。",
          "离线使用其他语言或尺寸：运行 `rapidocr config`，修改文件后执行 `rapidocr download_models --config default_rapidocr.yaml`（[使用说明](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)）。阿拉伯语等从右到左的文字还需要 `pip install \"rapidocr[rtl]\"`。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**普通处理器即可，不需要显卡。**"
        ],
        "items": [
          "Windows、Linux 或 macOS 上的 Python 3.8 及以上版本。",
          "3.10.1 的 wheel 约 27 MB，三个模型文件解压后约 32 MB。",
          "默认配置在 CPU 上运行，CUDA 关闭。[推理引擎指南](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/how_to_use_infer_engine/)推荐 CPU 版 ONNX Runtime，不建议在 RapidOCR 中使用 GPU 版。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**识别模型是磁盘上的文件，在你的电脑上运行。**"
        ],
        "columns": [
          "文件",
          "任务",
          "大小"
        ],
        "rows": [
          {
            "文件": "`PP-OCRv6_det_small.onnx`",
            "任务": "检测文本行",
            "大小": "9.9 MB"
          },
          {
            "文件": "`PP-OCRv6_rec_small.onnx`",
            "任务": "识别字符",
            "大小": "21.2 MB"
          },
          {
            "文件": "`ch_ppocr_mobile_v2.0_cls_mobile.onnx`",
            "任务": "校正旋转的行",
            "大小": "0.6 MB"
          }
        ],
        "note": "tiny 和 medium 尺寸以及日语、韩语、阿拉伯语模型通过参数选择，从 ModelScope 下载（[模型列表](https://rapidai.github.io/RapidOCRDocs/main/model_list/)）。"
      },
      "features": {
        "id": "key-features",
        "title": "文档列出的功能",
        "content": [
          "**据项目文档：**"
        ],
        "items": [
          "**每行返回文字、边框和置信度。**",
          "**结果对象可输出 Markdown 和 JSON。**",
          "**按需返回单词框**（return_word_box）。",
          "**可选推理引擎：** ONNX Runtime（默认）、OpenVINO、Paddle、PyTorch、MNN 和 TensorRT。",
          "**模型下载命令**，列表附校验值。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "content": [
          "**结果对象提供文字、位置和置信度。**"
        ],
        "items": [
          "**Python：** `result = RapidOCR()(\"scan.png\")`，然后读取 `result.txts`、`result.boxes` 和 `result.scores`。",
          "**命令行：** `rapidocr -img scan.png --vis_res` 保存带检测框的图片。",
          "**单词位置：** 需要逐词的框时开启 `return_word_box`。",
          "**更小的模型：** 把 `Det.model_type` 和 `Rec.model_type` 设为 tiny（[使用说明](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)）。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": [
          "**多数问题来自首次运行时的下载和系统库。**"
        ],
        "items": [
          "**离线时调用 `result.vis()`：** 首次使用会下载字体。去掉这行或指定 `font_path`（[快速开始](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)）。",
          "**以为 GPU 一定更快：** 图片尺寸不固定，ONNX Runtime 在 GPU 上可能比 CPU 慢（[官方 FAQ](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/)）。",
          "**Windows 安装后报错 126：** 按[官方 FAQ](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/)升级 Shapely。",
          "**CPU 速度低于预期：** 一个未关闭的[用户报告](https://github.com/RapidAI/RapidOCR/issues/743)认为与部分 PP-OCRv6 权重中的极小数值有关。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "工具",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[OCRmyPDF](/zh/power-local-llm/ocrmypdf-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "MPL-2.0",
            "主要区别": "给扫描版 PDF 添加可搜索文字层"
          },
          {
            "工具": "[Docling](/zh/power-local-llm/docling-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "MIT",
            "主要区别": "转换整篇文档，包括表格"
          },
          {
            "工具": "[Marker](/zh/power-local-llm/marker-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "代码 Apache-2.0，模型另有许可",
            "主要区别": "把 PDF 转为 Markdown"
          },
          {
            "工具": "[MinerU](/zh/power-local-llm/mineru-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "自有许可",
            "主要区别": "解析带版面的复杂 PDF"
          }
        ],
        "note": "最新条款请查阅各项目页面。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "RapidOCR 和 PaddleOCR 是一回事吗？",
            "a": "不是。它使用转换后的 PaddleOCR 模型和自己的推理代码；自定义模型需用 PaddleOCR 训练。"
          },
          {
            "q": "繁体中文能识别吗？",
            "a": "模型列表把 chinese_cht 列在小型 PP-OCRv6 模型支持的语言中。"
          },
          {
            "q": "需要 GPU 吗？",
            "a": "不需要。默认配置关闭了 CUDA，在 CPU 上运行。"
          },
          {
            "q": "能读 PDF 吗？",
            "a": "该包处理图片。请先把页面转成图片，或使用文档工具。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "RapidOCR 是为软件加入离线文字识别的活跃之选，许可宽松。离线前请先下载所需的额外模型，处理 PDF 和表格时搭配文档工具。如果需要现成应用，请另作选择。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[RapidOCR 仓库](https://github.com/RapidAI/RapidOCR) — README、许可和使用者。",
          "[文档](https://rapidai.github.io/RapidOCRDocs) — 快速开始与使用。",
          "[模型列表](https://rapidai.github.io/RapidOCRDocs/main/model_list/) — 各模型支持语言。",
          "[PyPI 3.10.1](https://pypi.org/project/rapidocr/3.10.1/) — 安装包内容与要求。",
          "[default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) — 模型下载地址。",
          "[模型许可声明](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) — 权利与条款。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[OCRmyPDF 评测](/zh/power-local-llm/ocrmypdf-review) — 可搜索的扫描件。",
          "[Docling 评测](/zh/power-local-llm/docling-review) — 文档转换。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "title": "RapidOCR 리뷰: 모델이 포함된 오프라인 Python OCR",
    "seoTitle": "RapidOCR 리뷰: 모델이 포함된 오프라인 Python OCR",
    "intro": "RapidOCR은 내 컴퓨터에서 이미지 속 글자를 읽는 Apache-2.0 라이선스의 무료 라이브러리 겸 명령줄 도구입니다. 이 리뷰는 [GitHub 저장소](https://github.com/RapidAI/RapidOCR), [문서](https://rapidai.github.io/RapidOCRDocs), [PyPI](https://pypi.org/project/rapidocr/3.10.1/)의 3.10.1 패키지를 2027년 1월 1일에 확인해 작성했습니다.",
    "metaDescription": "RapidOCR은 기본 모델을 Python 패키지에 담아 설치 후 오프라인에서 이미지 속 글자를 인식합니다. 설치 단계, 하드웨어 요구 사항, 사용 예시를 정리합니다.",
    "twitterDescription": "내 코드에 오프라인 OCR을 더합니다. 기본 모델이 Python 패키지에 들어 있습니다.",
    "audience": "이미지를 외부 서비스로 보내지 않고 글자를 인식하려는 개발자, 오프라인에서 무엇이 되는지 알고 싶은 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "RapidOCR 리뷰",
    "targetKeywords": [
      "rapidocr 리뷰",
      "rapidocr 오프라인",
      "rapidocr 한국어",
      "pip install rapidocr",
      "rapidocr paddleocr 차이",
      "오프라인 OCR python",
      "rapidocr onnxruntime"
    ],
    "current_models_mentioned": [
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "CPU"
    ],
    "leadAnswerBlock": "**RapidOCR은 기본 모델을 Python 패키지에 담고 있어, 일반 설치만으로 이미지 속 중국어와 영어를 오프라인에서 읽습니다.** PaddleOCR 모델을 이식하기 쉬운 형식으로 바꿔 내 컴퓨터에서 실행하며, Apache-2.0으로 무료입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "RapidOCR은 인터넷 없이 실행되나요?",
        "answer": "가능합니다. 3.10.1 패키지에 검출과 인식 모델이 들어 있어 기본 설정은 설치 후 오프라인에서 동작합니다. 한국어를 비롯한 다른 모델은 설정 파일을 지정한 rapidocr download_models로 미리 받아 두십시오.",
        "bullets": [
          "pip로 설치하고 추론 런타임이 필요합니다.",
          "3.10.1은 2026년 12월 8일에 나왔습니다.",
          "글자, 줄 상자, 신뢰도를 반환합니다."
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
        "label": "RapidOCR 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "RapidOCR란?",
        "anchor": "what-is-rapidocr"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "설치 단계",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "문서에 나온 기능",
        "anchor": "key-features"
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
            "text": "RapidOCR은 이미지를 받아 그 안의 글줄과 각 위치를 돌려줍니다."
          },
          {
            "type": "plain-terms",
            "text": "클릭해서 쓰는 앱이 아니라 개발자용 부품입니다."
          }
        ],
        "items": [
          "main 브랜치에서 확인한 최근 실질적 변경은 2026년 12월 20일입니다.",
          "코드와 목록의 모델은 Apache-2.0이며 원 가중치는 Baidu와 PaddleOCR 권리자의 것입니다.",
          "Python, C++, Java, C# 버전이 언급되며 주 저장소는 Python 부분입니다.",
          "가격, 계정, 유료 플랜은 안내되지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "저장소, 문서, 패키지 내용을 2027년 1월 1일에 확인한 것입니다. PromptQuorum은 RapidOCR을 직접 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "RapidOCR 설치 전 확인 사항",
        "content": "**오프라인 장비에 설치하기 전에 모델부터 정하세요. 모든 언어가 포함되어 있지는 않습니다.**",
        "items": [
          "다운로드: [default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml)은 추가 모델의 위치를 modelscope.cn으로 지정하며, [빠른 시작](https://rapidai.github.io/RapidOCRDocs/main/quickstart/)에 따르면 result.vis()는 처음 실행할 때 글꼴을 받습니다.",
          "언어: [모델 목록](https://rapidai.github.io/RapidOCRDocs/main/model_list/)에 따르면 소형 PP-OCRv6 모델은 일본어와 여러 라틴 문자 언어도 지원합니다. 한국어와 아랍어는 별도 모델을 쓰며, 오른쪽에서 왼쪽으로 쓰는 글자에는 rtl 추가 패키지가 필요합니다.",
          "문서: README에 따르면 전체 문서는 중국어이며, [영어 빠른 시작](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)도 공개되어 있습니다.",
          "범위: 입력은 이미지입니다. PDF나 표 구조에는 다른 도구가 필요합니다.",
          "라이선스: [모델 고지](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md)는 단어 목록과 글꼴이 Apache-2.0 선언에 포함되지 않는다고 밝힙니다. 재배포 전에 확인하세요.",
          "다른 도구가 나은 경우: 스캔한 PDF를 검색 가능하게만 하려면 PDF 전용 도구가 코드를 덜 요구합니다."
        ],
        "note": "이 페이지는 설치 직후 오프라인으로 되는 것과 나중에 받는 것을 구분해 보여 줍니다."
      },
      "overview": {
        "id": "what-is-rapidocr",
        "title": "RapidOCR란?",
        "content": [
          "**RapidOCR은 글자 영역을 찾고 방향을 바로잡은 뒤 문자를 인식합니다.** PaddleOCR 모델을 ONNX 등으로 변환해 ONNX Runtime, OpenVINO, MNN, Paddle, PyTorch에서 실행합니다.",
          "README는 이를 쓰는 프로젝트로 Docling, LangChain, Umi-OCR 등을 소개합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**pip로 설치하며 데스크톱 설치 파일은 없습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Python",
            "받는 방법": "`pip install rapidocr onnxruntime`"
          },
          {
            "항목": "명령줄",
            "받는 방법": "`rapidocr -img` 뒤에 파일 또는 주소"
          },
          {
            "항목": "오프라인 준비",
            "받는 방법": "설정 파일을 지정해 `rapidocr download_models --config` 실행, [사용법](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/) 참고"
          },
          {
            "항목": "Docker",
            "받는 방법": "저장소에 개발용 이미지 설명"
          },
          {
            "항목": "문서",
            "받는 방법": "[rapidai.github.io/RapidOCRDocs](https://rapidai.github.io/RapidOCRDocs)"
          },
          {
            "항목": "라이선스",
            "받는 방법": "[Apache-2.0](https://github.com/RapidAI/RapidOCR/blob/main/LICENSE), 무료"
          },
          {
            "항목": "개인정보",
            "받는 방법": "라이브러리의 처리방침은 찾지 못했습니다"
          }
        ],
        "note": "패키지 정보 기준 Python 3.8 이상입니다."
      },
      "setup": {
        "id": "setup",
        "title": "설치 단계",
        "content": [
          "**세 단계면 인식 결과를 얻습니다.**"
        ],
        "numberedItems": [
          "패키지와 런타임을 설치합니다: `pip install rapidocr onnxruntime` ([빠른 시작](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)).",
          "이미지를 읽습니다: `rapidocr -img your-image.png --vis_res` 또는 Python에서 `RapidOCR()`을 호출합니다.",
          "한국어 등 다른 모델을 오프라인에서 쓰려면 `rapidocr config`를 실행해 파일을 수정한 뒤 `rapidocr download_models --config default_rapidocr.yaml`을 실행합니다([사용법](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/)). 아랍어처럼 오른쪽에서 왼쪽으로 쓰는 문자는 `pip install \"rapidocr[rtl]\"`도 필요합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**일반 CPU로 충분하며 그래픽 카드는 필요 없습니다.**"
        ],
        "items": [
          "Windows, Linux, macOS의 Python 3.8 이상.",
          "3.10.1 wheel은 약 27 MB이고, 모델 파일 세 개는 압축 해제 시 약 32 MB입니다.",
          "기본 설정은 CPU에서 실행되며 CUDA는 꺼져 있습니다. [엔진 가이드](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/how_to_use_infer_engine/)는 CPU용 ONNX Runtime을 권장하고 RapidOCR에서 GPU 버전은 권하지 않습니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**인식 모델은 디스크의 파일이며 내 컴퓨터에서 실행됩니다.**"
        ],
        "columns": [
          "파일",
          "역할",
          "크기"
        ],
        "rows": [
          {
            "파일": "`PP-OCRv6_det_small.onnx`",
            "역할": "글자 줄 검출",
            "크기": "9.9 MB"
          },
          {
            "파일": "`PP-OCRv6_rec_small.onnx`",
            "역할": "글자 인식",
            "크기": "21.2 MB"
          },
          {
            "파일": "`ch_ppocr_mobile_v2.0_cls_mobile.onnx`",
            "역할": "회전된 줄 보정",
            "크기": "0.6 MB"
          }
        ],
        "note": "tiny와 medium 크기, 일본어·한국어·아랍어 모델은 파라미터로 고르며 ModelScope에서 내려받습니다([모델 목록](https://rapidai.github.io/RapidOCRDocs/main/model_list/)). 한국어는 `Rec.lang_type`에 \"korean\"을 지정합니다."
      },
      "features": {
        "id": "key-features",
        "title": "문서에 나온 기능",
        "content": [
          "**프로젝트 문서에 따르면 다음과 같습니다.**"
        ],
        "items": [
          "**줄마다 글자, 상자, 신뢰도** 제공.",
          "**결과 객체의 Markdown·JSON 출력.**",
          "**단어 상자**는 return_word_box로 요청.",
          "**실행 엔진 선택:** ONNX Runtime(기본), OpenVINO, Paddle, PyTorch, MNN, TensorRT.",
          "**모델 다운로드 명령**, 목록에 체크섬 제공."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "content": [
          "**결과 객체에서 글자, 위치, 신뢰도를 얻습니다.**"
        ],
        "items": [
          "**Python:** `result = RapidOCR()(\"scan.png\")` 실행 후 `result.txts`, `result.boxes`, `result.scores`.",
          "**명령줄:** `rapidocr -img scan.png --vis_res`는 검출 상자를 그린 이미지를 저장합니다.",
          "**단어 위치:** 단어별 상자가 필요하면 `return_word_box`를 켭니다.",
          "**더 작은 모델:** `Det.model_type`과 `Rec.model_type`을 tiny로 설정합니다([사용법](https://rapidai.github.io/RapidOCRDocs/main/install_usage/rapidocr/usage/))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "content": [
          "**대부분의 문제는 첫 실행 시의 다운로드와 시스템 라이브러리에서 생깁니다.**"
        ],
        "items": [
          "**오프라인에서 `result.vis()` 호출:** 처음 사용할 때 글꼴을 내려받습니다. 빼거나 `font_path`를 지정합니다([빠른 시작](https://rapidai.github.io/RapidOCRDocs/main/en/quickstart/)).",
          "**GPU가 더 빠를 것이라는 기대:** 이미지 크기가 달라서 ONNX Runtime은 GPU에서 CPU보다 느릴 수 있습니다([공식 FAQ](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/)).",
          "**설치 후 Windows 오류 126:** [공식 FAQ](https://rapidai.github.io/RapidOCRDocs/main/faq/faq/)에 따라 Shapely를 업데이트합니다.",
          "**예상보다 느린 CPU 처리:** 아직 열린 [사용자 보고](https://github.com/RapidAI/RapidOCR/issues/743)는 일부 PP-OCRv6 가중치의 아주 작은 값을 원인으로 봅니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "도구",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[OCRmyPDF](/ko/power-local-llm/ocrmypdf-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "MPL-2.0",
            "주요 차이": "스캔 PDF에 검색 가능한 글자 층 추가"
          },
          {
            "도구": "[Docling](/ko/power-local-llm/docling-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "MIT",
            "주요 차이": "표를 포함한 문서 전체 변환"
          },
          {
            "도구": "[Marker](/ko/power-local-llm/marker-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "코드는 Apache-2.0, 모델은 별도 라이선스",
            "주요 차이": "PDF를 Markdown으로 변환"
          },
          {
            "도구": "[MinerU](/ko/power-local-llm/mineru-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "자체 라이선스",
            "주요 차이": "레이아웃이 복잡한 PDF 분석"
          }
        ],
        "note": "최신 조건은 각 프로젝트 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "RapidOCR은 PaddleOCR과 같은가요?",
            "a": "아닙니다. PaddleOCR 모델을 변환해 자체 추론 코드로 씁니다. 맞춤 모델은 PaddleOCR로 학습합니다."
          },
          {
            "q": "한국어 문서를 읽을 수 있나요?",
            "a": "모델 목록에 한국어 전용 모델이 있어 처음 쓸 때 내려받습니다. 저희는 인식 품질을 확인하지 않았습니다."
          },
          {
            "q": "GPU가 필요한가요?",
            "a": "아니요. 기본 설정은 CUDA를 끄고 CPU에서 실행합니다."
          },
          {
            "q": "PDF를 읽나요?",
            "a": "이 패키지는 이미지를 받습니다. 페이지를 이미지로 바꾸거나 문서 도구를 사용하세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "RapidOCR은 소프트웨어에 오프라인 글자 인식을 더하는, 활발하고 허용적인 라이선스의 선택지입니다. 추가 모델은 미리 받아 두고 PDF와 표에는 문서 도구를 함께 쓰세요. 완성된 앱을 원한다면 다른 것을 찾으세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[RapidOCR 저장소](https://github.com/RapidAI/RapidOCR) — README, 라이선스, 사용 프로젝트.",
          "[문서](https://rapidai.github.io/RapidOCRDocs) — 시작과 사용법.",
          "[모델 목록](https://rapidai.github.io/RapidOCRDocs/main/model_list/) — 모델별 언어.",
          "[PyPI 3.10.1](https://pypi.org/project/rapidocr/3.10.1/) — 패키지 내용과 요구 사항.",
          "[default_models.yaml](https://github.com/RapidAI/RapidOCR/blob/v3.10.1/python/rapidocr/default_models.yaml) — 다운로드 주소.",
          "[모델 라이선스 고지](https://github.com/RapidAI/RapidOCR/blob/main/python/MODEL_LICENSES.md) — 권리와 조건."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OCRmyPDF 리뷰](/ko/power-local-llm/ocrmypdf-review) — 검색 가능한 스캔.",
          "[Docling 리뷰](/ko/power-local-llm/docling-review) — 문서 변환.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
