// PaddleOCR Review: open-source OCR and document parsing toolkit from the PaddlePaddle project
// Slug: paddleocr-review
// Sources (all read 2026-12-25, no hands-on testing): paddleocr.com (redirects to aistudio.baidu.com/paddleocr), github.com/PaddlePaddle/PaddleOCR (README, v3.8.0
// release notes, docs: installation, PaddleOCR-VL usage, MCP server), paddleocr.ai documentation. Toolkit is Apache-2.0: no prices. No founder badge. HQ unset.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "originalSource": "https://www.paddleocr.com",
    "nugget": {
      "angle": "local 0.9B model for PDF to Markdown",
      "fact": "PaddleOCR-VL-1.8, a 0.9B vision-language model, converts PDFs and images into Markdown or JSON (maker README).",
      "sourceUrl": "https://github.com/PaddlePaddle/PaddleOCR",
      "readDate": "2027-01-01"
    },
    "title": "PaddleOCR Review: PDFs to Markdown With a Local 0.9B Model",
    "seoTitle": "PaddleOCR Review: Local 0.9B Model for PDF to Markdown",
    "intro": "PaddleOCR is an open-source toolkit that turns images and PDF files into text, Markdown or JSON. Visitors to [paddleocr.com](https://www.paddleocr.com) are sent to an online service on Baidu AI Studio; to keep documents on your own machine you install the [Python package](https://www.paddleocr.ai/latest/en/version3.x/installation.html) instead.",
    "metaDescription": "PaddleOCR turns PDFs and images into Markdown or JSON with a 0.9B model you run locally. Setup steps, hardware, common mistakes and alternatives.",
    "twitterDescription": "PaddleOCR review: local PDF to Markdown or JSON with a 0.9B vision-language model. Apache-2.0, setup and hardware.",
    "audience": "Developers and technical users who need to read scans and PDFs without uploading them and want to know what a local PaddleOCR setup involves.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "PaddleOCR review",
    "targetKeywords": [
      "paddleocr",
      "paddleocr review",
      "paddleocr local",
      "paddleocr offline",
      "paddleocr vl",
      "paddleocr install"
    ],
    "current_models_mentioned": [
      "PaddleOCR-VL-1.8",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "x64 CPU"
    ],
    "leadAnswerBlock": "**PaddleOCR turns PDFs and images into Markdown or JSON on your own computer, using PaddleOCR-VL-1.8, a 0.9B vision-language model, for whole documents.** It is an Apache-2.0 toolkit used as a Python library and command line; paddleocr.com itself leads to a hosted service, so local use is its own install.",
    "quickAnswerTop": {
      "en": {
        "question": "Why try PaddleOCR?",
        "answer": "Its document model, PaddleOCR-VL-1.8, has 0.9B parameters and writes Markdown or JSON, per the README. Inference runs locally on a CPU or supported GPU after the model files download.",
        "bullets": [
          "Free and open source under Apache-2.0.",
          "Developer tool, used from Python or the command line.",
          "Python 3.9 or newer plus an inference engine."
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
        "label": "Before You Install PaddleOCR",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is PaddleOCR?",
        "anchor": "what-is-paddleocr"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up PaddleOCR Locally",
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
        "label": "What It Does",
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
            "text": "PaddleOCR is a toolkit that reads text, tables and page layout from images and documents and returns structured output."
          },
          {
            "type": "plain-terms",
            "text": "You give it a scan or a PDF and it returns the text, optionally arranged as Markdown or JSON that a program or language model can use."
          }
        ],
        "items": [
          "Maintenance: version 3.8.0 was [released](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0) on 3 December 2026, so no stale-project warning applies.",
          "Main models: PP-OCR for text recognition and PaddleOCR-VL-1.8, a 0.9B vision-language model, for whole documents.",
          "Languages: the project says more than 100.",
          "Agents: an official MCP server is included."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested PaddleOCR. This review rests on the repository and documentation."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install PaddleOCR",
        "content": [
          "**Decide between the hosted service and a local install, because they treat your files differently.**"
        ],
        "items": [
          "Website: paddleocr.com [redirects](https://www.paddleocr.com) to Baidu AI Studio. Documents sent there leave your machine.",
          "Setup: the base package covers plain OCR; document parsing needs the `doc-parser` extra, and you also [install an inference engine](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
          "Hardware: the [support matrix](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html) shows that vLLM serving is not available on x64 CPUs or Apple Silicon, and that vLLM, SGLang and FastDeploy do not run natively on Windows.",
          "MCP: besides local inference, the [MCP server](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html) can call the official online API or Baidu Qianfan, so check which mode you set."
        ]
      },
      "overview": {
        "id": "what-is-paddleocr",
        "title": "What Is PaddleOCR?",
        "content": [
          "**PaddleOCR converts PDF documents and images into text and structured data.** It contains several pipelines: PP-OCR for reading text, PP-StructureV3 for layout, tables and coordinates, and PaddleOCR-VL, which uses a small vision-language model to produce Markdown or JSON.",
          "The project also lists conversion of Word, Excel and PowerPoint files to Markdown, DOCX export of parsed results and a browser SDK. It says other projects such as Dify, RAGFlow and Cherry Studio build on it."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install from PyPI, then add the inference engine that fits your hardware, as the [installation guide](https://www.paddleocr.ai/latest/en/version3.x/installation.html) describes.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Python package",
            "How to get it": "`python -m pip install paddleocr`"
          },
          {
            "Option": "All features",
            "How to get it": "`python -m pip install \"paddleocr[all]\"`"
          },
          {
            "Option": "NVIDIA Docker",
            "How to get it": "Images documented for [PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)"
          },
          {
            "Option": "Website",
            "How to get it": "[paddleocr.com](https://www.paddleocr.com)"
          },
          {
            "Option": "Documentation",
            "How to get it": "[paddleocr.ai](https://www.paddleocr.ai/latest/en/version3.x/installation.html)"
          },
          {
            "Option": "Source code",
            "How to get it": "[PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR), Apache-2.0"
          },
          {
            "Option": "Price",
            "How to get it": "Free toolkit"
          }
        ],
        "note": "This is a developer setup in a terminal; a virtual environment is strongly recommended for PaddleOCR-VL."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up PaddleOCR Locally",
        "content": [
          "**The order follows the official installation and PaddleOCR-VL guides.**"
        ],
        "numberedItems": [
          "Create a Python virtual environment with Python 3.9 or later.",
          "Install an inference engine such as PaddlePaddle or Transformers, following the [installation guide](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
          "Install the package; for whole documents use `python -m pip install \"paddleocr[doc-parser]\"`.",
          "Run plain text recognition: `paddleocr ocr -i page.png`.",
          "Parse a document: `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**What you need depends on the pipeline and backend.**"
        ],
        "items": [
          "**CPU:** x64 processors and Apple Silicon are documented; the Apple Silicon example uses `--device cpu`.",
          "**GPU:** NVIDIA and several other accelerators are listed in the [support matrix](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html).",
          "**Docker images:** about 8 GB for the NVIDIA image and about 10 GB for the offline version.",
          "**vLLM serving:** not available on x64 CPUs or Apple Silicon, per the matrix."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Model or backend",
          "Use",
          "Where it runs"
        ],
        "rows": [
          {
            "Model or backend": "PP-OCRv6",
            "Use": "Reading text",
            "Where it runs": "Your computer"
          },
          {
            "Model or backend": "PaddleOCR-VL-1.8 (0.9B)",
            "Use": "Whole documents to Markdown / JSON",
            "Where it runs": "Your computer"
          },
          {
            "Model or backend": "MLX-VLM server",
            "Use": "Faster VL inference on a Mac",
            "Where it runs": "Apple Silicon"
          },
          {
            "Model or backend": "llama.cpp",
            "Use": "Listed VL inference backend",
            "Where it runs": "Your computer"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "What It Does",
        "content": [
          "**The documented capabilities go well beyond reading lines of text.**"
        ],
        "items": [
          "**Text recognition:** PP-OCRv6 covers 50 languages with one model, per the README.",
          "**Document parsing:** tables, formulas, charts, seals and reading order into Markdown or JSON.",
          "**Coordinates:** PP-StructureV3 returns text and table cell positions.",
          "**Accuracy figures:** the maker reports 97.44% on OmniDocBench v1.6 for PaddleOCR-VL-1.8.",
          "**Integrations:** an MCP server for assistants and serving options for your own API."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Read one image:** `paddleocr ocr -i page.png`.",
          "**Save Markdown from a document:** `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`.",
          "**From Python:** create `PaddleOCRVL(pipeline_version=\"v1.8\")`, then call `save_to_markdown` or `save_to_json` on each result.",
          "**For assistants:** use the MCP server in local mode to keep files on your machine."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Running only the VLM file.** The [PaddleOCR-VL guide](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html) says the 0.9B model alone is not the full pipeline, which also does layout analysis.",
          "**Installing into a crowded environment.** Use a clean virtual environment to avoid dependency conflicts ([FAQ](https://www.paddleocr.ai/latest/en/FAQ.html)).",
          "**Slow or failed model download.** The FAQ suggests setting `PADDLE_PDX_MODEL_SOURCE` to `BOS` or downloading the files by hand.",
          "**Running out of GPU memory.** Reduce the batch size or image size, as the [FAQ](https://www.paddleocr.ai/latest/en/FAQ.html) describes."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With local inference, the documents are processed on your hardware.** The MCP documentation describes that mode as suited to offline use and strict privacy needs. The first run downloads model files, and an offline Docker image is documented for machines without internet.",
          "The hosted website and the official API are different: files go to those services. Read their terms before sending anything confidential."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers** who build document pipelines or retrieval systems and can work with Python.",
          "**Teams with an NVIDIA GPU** that need fast batch parsing on their own servers.",
          "**Not for you** if you want to drag a PDF into an app and press one button."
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
            "What it is": "Document converter from a project started at IBM Research",
            "Choose it when": "you want a single library with JSON and bounding boxes"
          },
          {
            "Tool": "[MinerU](/power-local-llm/mineru-review)",
            "What it is": "Parser that turns PDFs into Markdown",
            "Choose it when": "academic PDFs with formulas are your main input"
          },
          {
            "Tool": "[Marker](/power-local-llm/marker-review)",
            "What it is": "PDF to Markdown converter",
            "Choose it when": "you want a compact Python command for conversion"
          }
        ],
        "note": "Run your own sample pages through two of them and check each project's licence."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does PaddleOCR need a GPU?",
            "a": "Not necessarily: x64 CPU inference is documented. vLLM serving is listed for NVIDIA and some other accelerators, not CPUs."
          },
          {
            "q": "Does it run on a Mac?",
            "a": "The project lists macOS, and there is a separate PaddleOCR-VL guide for Apple Silicon."
          },
          {
            "q": "Which Python version is required?",
            "a": "Python 3.9 or newer; the PaddleOCR-VL guide documents 3.9 to 3.13 as verified."
          },
          {
            "q": "Can I use it for commercial work?",
            "a": "The repository is licensed under Apache-2.0. Check the licence of each model you download as well."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "PaddleOCR is a strong candidate when you write code and want OCR and layout parsing on your own hardware, especially with an NVIDIA GPU. It is less suitable for someone who only wants a finished application. Plan the engine and hardware first, and do not confuse the online service at paddleocr.com with the local toolkit."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[paddleocr.com](https://www.paddleocr.com), official address (redirects to Baidu AI Studio).",
          "[README](https://github.com/PaddlePaddle/PaddleOCR), features and news.",
          "[Installation](https://www.paddleocr.ai/latest/en/version3.x/installation.html), official documentation.",
          "[PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html), usage and hardware matrix.",
          "[MCP server](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html) documentation.",
          "[v3.8.0](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0) release, 3 December 2026.",
          "[FAQ](https://www.paddleocr.ai/latest/en/FAQ.html), installation, download and memory problems.",
          "[Apple Silicon guide](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL-Apple-Silicon.html), MLX-VLM backend."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Docling Review](/power-local-llm/docling-review), another local document converter.",
          "[MinerU Review](/power-local-llm/mineru-review), PDF to Markdown.",
          "[OpenDataLoader PDF Review](/power-local-llm/opendataloader-pdf-review), PDF extraction for AI pipelines.",
          "[Local AI Software Directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "PaddleOCR Review: PDFs to Markdown With a Local 0.9B Model",
      "description": "PaddleOCR turns PDFs and images into Markdown or JSON with a 0.9B model you run locally. Setup steps, hardware, common mistakes and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/paddleocr-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers evaluating a local OCR and document parsing toolkit"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "PaddleOCR"
        },
        {
          "@type": "Thing",
          "name": "OCR"
        },
        {
          "@type": "Thing",
          "name": "Document parsing"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/paddleocr-review"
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
          "name": "PaddleOCR Review",
          "item": "https://www.promptquorum.com/power-local-llm/paddleocr-review"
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
    "title": "PaddleOCR Review: PDF zu Markdown mit lokalem 0,9B-Modell",
    "seoTitle": "PaddleOCR Review: PDF zu Markdown mit 0,9B-Modell",
    "intro": "PaddleOCR ist ein Open-Source-Toolkit, das Bilder und PDF-Dateien in Text, Markdown oder JSON umwandelt. Wer [paddleocr.com](https://www.paddleocr.com) aufruft, landet bei einem Online-Dienst auf Baidu AI Studio; damit Dokumente auf dem eigenen Rechner bleiben, installiert man stattdessen das [Python-Paket](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
    "metaDescription": "PaddleOCR macht aus PDFs und Bildern Markdown oder JSON, mit einem lokal laufenden 0,9B-Modell. Einrichtung, Hardware, Fehler und Alternativen.",
    "twitterDescription": "PaddleOCR Review: PDF lokal zu Markdown oder JSON mit einem 0,9B-Modell. Apache-2.0, Einrichtung und Hardware.",
    "audience": "Entwickler und technisch versierte Nutzer, die Scans und PDFs ohne Upload auslesen wollen und wissen möchten, was ein lokales PaddleOCR erfordert.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "PaddleOCR Rezension",
    "targetKeywords": [
      "paddleocr",
      "paddleocr erfahrungen",
      "paddleocr lokal",
      "paddleocr offline",
      "paddleocr vl",
      "paddleocr installieren"
    ],
    "current_models_mentioned": [
      "PaddleOCR-VL-1.8",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "x64 CPU"
    ],
    "leadAnswerBlock": "**PaddleOCR wandelt PDFs und Bilder auf Ihrem eigenen Rechner in Markdown oder JSON um und nutzt für ganze Dokumente PaddleOCR-VL-1.8, ein Vision-Language-Modell mit 0,9B.** Das Toolkit steht unter Apache-2.0 und läuft als Python-Bibliothek und Kommandozeile; paddleocr.com selbst führt zu einem gehosteten Dienst, der lokale Betrieb ist eine eigene Installation.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum PaddleOCR ausprobieren?",
        "answer": "Das Dokumentenmodell PaddleOCR-VL-1.8 hat laut README 0,9B Parameter und schreibt Markdown oder JSON. Nach dem Download der Modelldateien läuft die Berechnung lokal auf CPU oder unterstützter GPU.",
        "bullets": [
          "Kostenlos und quelloffen unter Apache-2.0.",
          "Entwicklerwerkzeug, bedient über Python oder die Kommandozeile.",
          "Python 3.9 oder neuer plus eine Inferenz-Engine."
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
        "label": "Bevor Sie PaddleOCR installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist PaddleOCR?",
        "anchor": "what-is-paddleocr"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "PaddleOCR lokal einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardwareanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Was die Software kann",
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
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich die Software eignet",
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
            "text": "PaddleOCR ist ein Toolkit, das Text, Tabellen und Seitenlayout aus Bildern und Dokumenten liest und strukturiert ausgibt."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben einen Scan oder ein PDF hinein und erhalten den Text, auf Wunsch als Markdown oder JSON für Programme oder Sprachmodelle."
          }
        ],
        "items": [
          "Pflege: Version 3.8.0 [erschien](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0) am 3. Dezember 2026, ein Warnhinweis für veraltete Projekte entfällt.",
          "Hauptmodelle: PP-OCR für die Texterkennung und PaddleOCR-VL-1.8, ein 0,9B-Vision-Language-Modell, für ganze Dokumente.",
          "Sprachen: laut Projekt mehr als 100.",
          "Agenten: Ein offizieller MCP-Server ist dabei."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat PaddleOCR nicht selbst getestet. Diese Rezension stützt sich auf Repository und Dokumentation."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie PaddleOCR installieren",
        "content": [
          "**Entscheiden Sie zwischen Online-Dienst und lokaler Installation, denn beide behandeln Ihre Dateien verschieden.**"
        ],
        "items": [
          "Website: paddleocr.com [leitet](https://www.paddleocr.com) zu Baidu AI Studio weiter. Dort hochgeladene Dokumente verlassen Ihren Rechner.",
          "Einrichtung: Das Basispaket deckt reines OCR ab; Dokumentenanalyse braucht das Extra `doc-parser`, dazu [installieren Sie eine Inferenz-Engine](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
          "Hardware: Laut [Support-Matrix](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html) gibt es vLLM-Serving nicht auf x64-CPUs und Apple Silicon; vLLM, SGLang und FastDeploy laufen nicht nativ unter Windows.",
          "MCP: Neben lokaler Inferenz kann der [MCP-Server](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html) die offizielle Online-API oder Baidu Qianfan aufrufen; prüfen Sie den eingestellten Modus."
        ]
      },
      "overview": {
        "id": "what-is-paddleocr",
        "title": "Was ist PaddleOCR?",
        "content": [
          "**PaddleOCR wandelt PDF-Dokumente und Bilder in Text und strukturierte Daten um.** Es enthält mehrere Pipelines: PP-OCR zum Lesen von Text, PP-StructureV3 für Layout, Tabellen und Koordinaten sowie PaddleOCR-VL, das mit einem kleinen Vision-Language-Modell Markdown oder JSON erzeugt.",
          "Das Projekt nennt außerdem die Umwandlung von Word, Excel und PowerPoint in Markdown, DOCX-Export der Ergebnisse und ein Browser-SDK. Laut Projekt bauen Dify, RAGFlow und Cherry Studio darauf auf."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Installieren Sie das Paket aus PyPI und danach die zur Hardware passende Inferenz-Engine, wie in der [Installationsanleitung](https://www.paddleocr.ai/latest/en/version3.x/installation.html) beschrieben.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Python-Paket",
            "Bezug": "`python -m pip install paddleocr`"
          },
          {
            "Option": "Alle Funktionen",
            "Bezug": "`python -m pip install \"paddleocr[all]\"`"
          },
          {
            "Option": "NVIDIA-Docker",
            "Bezug": "Images für [PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html) dokumentiert"
          },
          {
            "Option": "Website",
            "Bezug": "[paddleocr.com](https://www.paddleocr.com)"
          },
          {
            "Option": "Dokumentation",
            "Bezug": "[paddleocr.ai](https://www.paddleocr.ai/latest/en/version3.x/installation.html)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR), Apache-2.0"
          },
          {
            "Option": "Preis",
            "Bezug": "Kostenloses Toolkit"
          }
        ],
        "note": "Das ist eine Entwickler-Einrichtung im Terminal; für PaddleOCR-VL wird eine virtuelle Umgebung dringend empfohlen."
      },
      "setup": {
        "id": "setup",
        "title": "PaddleOCR lokal einrichten",
        "content": [
          "**Die Reihenfolge folgt der offiziellen Installations- und der PaddleOCR-VL-Anleitung.**"
        ],
        "numberedItems": [
          "Legen Sie eine virtuelle Python-Umgebung mit Python 3.9 oder neuer an.",
          "Installieren Sie eine Inferenz-Engine wie PaddlePaddle oder Transformers nach der [Installationsanleitung](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
          "Installieren Sie das Paket; für ganze Dokumente mit `python -m pip install \"paddleocr[doc-parser]\"`.",
          "Reine Texterkennung starten: `paddleocr ocr -i page.png`.",
          "Ein Dokument parsen: `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardwareanforderungen",
        "content": [
          "**Was Sie brauchen, hängt von Pipeline und Backend ab.**"
        ],
        "items": [
          "**CPU:** x64-Prozessoren und Apple Silicon sind dokumentiert; das Apple-Silicon-Beispiel nutzt `--device cpu`.",
          "**GPU:** NVIDIA und weitere Beschleuniger stehen in der [Support-Matrix](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html).",
          "**Docker-Images:** etwa 8 GB für das NVIDIA-Image und etwa 10 GB für die Offline-Version.",
          "**vLLM-Serving:** laut Matrix nicht auf x64-CPUs oder Apple Silicon verfügbar."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Modell oder Backend",
          "Zweck",
          "Läuft auf"
        ],
        "rows": [
          {
            "Modell oder Backend": "PP-OCRv6",
            "Zweck": "Text lesen",
            "Läuft auf": "Ihrem Rechner"
          },
          {
            "Modell oder Backend": "PaddleOCR-VL-1.8 (0,9B)",
            "Zweck": "Dokumente zu Markdown / JSON",
            "Läuft auf": "Ihrem Rechner"
          },
          {
            "Modell oder Backend": "MLX-VLM-Server",
            "Zweck": "Schnellere VL-Inferenz am Mac",
            "Läuft auf": "Apple Silicon"
          },
          {
            "Modell oder Backend": "llama.cpp",
            "Zweck": "Gelistetes VL-Backend",
            "Läuft auf": "Ihrem Rechner"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Was die Software kann",
        "content": [
          "**Die dokumentierten Fähigkeiten gehen weit über das Lesen einzelner Zeilen hinaus.**"
        ],
        "items": [
          "**Texterkennung:** PP-OCRv6 deckt laut README 50 Sprachen mit einem Modell ab.",
          "**Dokumentenanalyse:** Tabellen, Formeln, Diagramme, Stempel und Lesereihenfolge als Markdown oder JSON.",
          "**Koordinaten:** PP-StructureV3 liefert Positionen von Text und Tabellenzellen.",
          "**Genauigkeit:** Der Hersteller nennt 97,44 % auf OmniDocBench v1.6 für PaddleOCR-VL-1.8.",
          "**Anbindung:** ein MCP-Server für Assistenten und Serving-Optionen für eine eigene API."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Ein Bild lesen:** `paddleocr ocr -i page.png`.",
          "**Markdown aus einem Dokument speichern:** `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`.",
          "**Aus Python:** `PaddleOCRVL(pipeline_version=\"v1.8\")` erzeugen und pro Ergebnis `save_to_markdown` oder `save_to_json` aufrufen.",
          "**Für Assistenten:** Den MCP-Server im lokalen Modus nutzen, damit Dateien auf Ihrem Rechner bleiben."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Nur das VLM ausführen.** Laut [PaddleOCR-VL-Anleitung](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html) ist das 0,9B-Modell allein nicht die vollständige Pipeline, die auch das Layout analysiert.",
          "**In eine volle Umgebung installieren.** Eine frische virtuelle Umgebung vermeidet Abhängigkeitskonflikte ([FAQ](https://www.paddleocr.ai/latest/en/FAQ.html)).",
          "**Modelldownload langsam oder fehlgeschlagen.** Das FAQ rät, `PADDLE_PDX_MODEL_SOURCE` auf `BOS` zu setzen oder die Dateien manuell zu laden.",
          "**GPU-Speicher läuft voll.** Batchgröße oder Bildgröße verringern, wie im [FAQ](https://www.paddleocr.ai/latest/en/FAQ.html) beschrieben."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Bei lokaler Inferenz werden die Dokumente auf Ihrer Hardware verarbeitet.** Die MCP-Dokumentation beschreibt diesen Modus als geeignet für Offline-Nutzung und strenge Datenschutzanforderungen. Beim ersten Lauf werden Modelle geladen; für Rechner ohne Internet ist ein Offline-Docker-Image dokumentiert.",
          "Die Website und die offizielle API sind etwas anderes: Dateien gehen an diese Dienste. Lesen Sie deren Bedingungen, bevor Sie Vertrauliches senden."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die Software eignet",
        "items": [
          "**Entwickler**, die Dokumenten-Pipelines oder Retrieval-Systeme bauen und mit Python arbeiten.",
          "**Teams mit NVIDIA-GPU**, die auf eigenen Servern viele Dokumente schnell auslesen wollen.",
          "**Nicht passend**, wenn Sie ein PDF in eine App ziehen und nur einen Knopf drücken möchten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Tool",
          "Was es ist",
          "Wählen Sie es, wenn"
        ],
        "rows": [
          {
            "Tool": "[Docling](/de/power-local-llm/docling-review)",
            "Was es ist": "Dokumentenkonverter aus einem bei IBM Research begonnenen Projekt",
            "Wählen Sie es, wenn": "Sie eine Bibliothek mit JSON und Begrenzungsrahmen wollen"
          },
          {
            "Tool": "[MinerU](/de/power-local-llm/mineru-review)",
            "Was es ist": "Parser, der PDFs in Markdown wandelt",
            "Wählen Sie es, wenn": "wissenschaftliche PDFs mit Formeln Ihr Hauptmaterial sind"
          },
          {
            "Tool": "[Marker](/de/power-local-llm/marker-review)",
            "Was es ist": "Konverter von PDF zu Markdown",
            "Wählen Sie es, wenn": "Sie einen schlanken Python-Befehl zur Umwandlung möchten"
          }
        ],
        "note": "Testen Sie zwei davon mit eigenen Seiten und prüfen Sie die Lizenz jedes Projekts."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Braucht PaddleOCR eine GPU?",
            "a": "Nicht zwingend: Inferenz auf x64-CPUs ist dokumentiert. vLLM-Serving ist für NVIDIA und einige andere Beschleuniger gelistet, nicht für CPUs."
          },
          {
            "q": "Läuft es auf dem Mac?",
            "a": "Das Projekt nennt macOS, und für Apple Silicon gibt es eine eigene PaddleOCR-VL-Anleitung."
          },
          {
            "q": "Welche Python-Version wird benötigt?",
            "a": "Python 3.9 oder neuer; die PaddleOCR-VL-Anleitung nennt 3.9 bis 3.13 als geprüft."
          },
          {
            "q": "Darf ich es gewerblich nutzen?",
            "a": "Das Repository steht unter Apache-2.0. Prüfen Sie zusätzlich die Lizenz jedes heruntergeladenen Modells."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "PaddleOCR ist ein guter Kandidat, wenn Sie programmieren und OCR samt Layoutanalyse auf eigener Hardware wollen, besonders mit NVIDIA-GPU. Für alle, die nur eine fertige Anwendung suchen, passt es weniger. Planen Sie zuerst Engine und Hardware und verwechseln Sie den Online-Dienst unter paddleocr.com nicht mit dem lokalen Toolkit."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[paddleocr.com](https://www.paddleocr.com), offizielle Adresse (Weiterleitung zu Baidu AI Studio).",
          "[README](https://github.com/PaddlePaddle/PaddleOCR), Funktionen und Neuigkeiten.",
          "[Installation](https://www.paddleocr.ai/latest/en/version3.x/installation.html), offizielle Dokumentation.",
          "[PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html), Nutzung und Hardware-Matrix.",
          "[MCP server](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html), Dokumentation.",
          "[v3.8.0](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0), Version vom 3. Dezember 2026.",
          "[FAQ](https://www.paddleocr.ai/latest/en/FAQ.html), Probleme bei Installation, Download und Speicher.",
          "[Apple-Silicon-Anleitung](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL-Apple-Silicon.html), MLX-VLM-Backend."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Docling-Rezension](/de/power-local-llm/docling-review), ein weiterer lokaler Konverter.",
          "[MinerU-Rezension](/de/power-local-llm/mineru-review), PDF zu Markdown.",
          "[OpenDataLoader-PDF-Rezension](/de/power-local-llm/opendataloader-pdf-review), PDF-Extraktion für KI-Pipelines.",
          "[Verzeichnis für lokale KI-Software](/de/directory)"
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
    "title": "Avis sur PaddleOCR : PDF en Markdown avec un modèle 0,9B",
    "seoTitle": "Avis PaddleOCR : PDF en Markdown, modèle local 0,9B",
    "intro": "PaddleOCR est une boîte à outils open source qui transforme images et PDF en texte, Markdown ou JSON. Les visiteurs de [paddleocr.com](https://www.paddleocr.com) sont envoyés vers un service en ligne sur Baidu AI Studio ; pour garder vos documents chez vous, installez plutôt le [paquet Python](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
    "metaDescription": "PaddleOCR convertit PDF et images en Markdown ou JSON avec un modèle 0,9B exécuté en local. Installation, matériel, erreurs et alternatives.",
    "twitterDescription": "Avis sur PaddleOCR : PDF vers Markdown ou JSON en local avec un modèle 0,9B. Apache-2.0, installation et matériel.",
    "audience": "Développeurs et utilisateurs techniques qui veulent lire scans et PDF sans les envoyer et savoir ce qu’implique une installation locale de PaddleOCR.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis PaddleOCR",
    "targetKeywords": [
      "paddleocr",
      "paddleocr avis",
      "paddleocr local",
      "paddleocr hors ligne",
      "paddleocr vl",
      "installer paddleocr"
    ],
    "current_models_mentioned": [
      "PaddleOCR-VL-1.8",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "x64 CPU"
    ],
    "leadAnswerBlock": "**PaddleOCR convertit PDF et images en Markdown ou JSON sur votre propre ordinateur, avec PaddleOCR-VL-1.8, un modèle vision-langage de 0,9B, pour les documents entiers.** La boîte à outils est sous Apache-2.0 et s’utilise en Python ou en ligne de commande ; paddleocr.com mène à un service hébergé, l’usage local est une installation distincte.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer PaddleOCR ?",
        "answer": "Son modèle de documents, PaddleOCR-VL-1.8, compte 0,9B paramètres et produit du Markdown ou du JSON, selon le README. Après le téléchargement des modèles, le calcul se fait en local sur CPU ou GPU pris en charge.",
        "bullets": [
          "Gratuit et open source sous Apache-2.0.",
          "Outil de développeur, utilisé en Python ou en ligne de commande.",
          "Python 3.9 ou plus récent et un moteur d’inférence."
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
        "label": "Avant d’installer PaddleOCR",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que PaddleOCR ?",
        "anchor": "what-is-paddleocr"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer PaddleOCR en local",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-models"
      },
      {
        "label": "Ce que fait le logiciel",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs courantes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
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
            "text": "PaddleOCR est une boîte à outils qui lit texte, tableaux et mise en page dans des images et documents et renvoie un résultat structuré."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui donnez un scan ou un PDF et il rend le texte, au besoin en Markdown ou JSON exploitable par un programme ou un modèle de langage."
          }
        ],
        "items": [
          "Maintenance : la version 3.8.0 est [sortie](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0) le 3 décembre 2026 ; pas d’avertissement de projet délaissé.",
          "Modèles principaux : PP-OCR pour la reconnaissance de texte et PaddleOCR-VL-1.8, un modèle vision-langage de 0,9B, pour les documents entiers.",
          "Langues : plus de 100 selon le projet.",
          "Agents : un serveur MCP officiel est fourni."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé PaddleOCR en pratique. Cet avis s’appuie sur le dépôt et la documentation."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer PaddleOCR",
        "content": [
          "**Choisissez entre le service en ligne et l’installation locale, car vos fichiers n’y sont pas traités de la même façon.**"
        ],
        "items": [
          "Site : paddleocr.com [redirige](https://www.paddleocr.com) vers Baidu AI Studio. Les documents qui y sont envoyés quittent votre machine.",
          "Installation : le paquet de base couvre l’OCR simple ; l’analyse de documents demande l’option `doc-parser`, et il faut aussi [installer un moteur d’inférence](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
          "Matériel : la [matrice de compatibilité](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html) montre que le service via vLLM n’existe ni sur CPU x64 ni sur Apple Silicon, et que vLLM, SGLang et FastDeploy ne tournent pas nativement sous Windows.",
          "MCP : outre l’inférence locale, le [serveur MCP](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html) peut appeler l’API en ligne officielle ou Baidu Qianfan ; vérifiez le mode choisi."
        ]
      },
      "overview": {
        "id": "what-is-paddleocr",
        "title": "Qu’est-ce que PaddleOCR ?",
        "content": [
          "**PaddleOCR convertit documents PDF et images en texte et en données structurées.** Il réunit plusieurs chaînes : PP-OCR pour lire le texte, PP-StructureV3 pour la mise en page, les tableaux et les coordonnées, et PaddleOCR-VL, qui produit Markdown ou JSON avec un petit modèle vision-langage.",
          "Le projet cite aussi la conversion de Word, Excel et PowerPoint en Markdown, l’export DOCX des résultats et un SDK pour navigateur. Selon lui, Dify, RAGFlow et Cherry Studio s’appuient dessus."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Installez depuis PyPI puis ajoutez le moteur d’inférence adapté à votre matériel, comme l’explique le [guide d’installation](https://www.paddleocr.ai/latest/en/version3.x/installation.html).**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Paquet Python",
            "Comment l’obtenir": "`python -m pip install paddleocr`"
          },
          {
            "Option": "Toutes les fonctions",
            "Comment l’obtenir": "`python -m pip install \"paddleocr[all]\"`"
          },
          {
            "Option": "Docker NVIDIA",
            "Comment l’obtenir": "Images documentées pour [PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[paddleocr.com](https://www.paddleocr.com)"
          },
          {
            "Option": "Documentation",
            "Comment l’obtenir": "[paddleocr.ai](https://www.paddleocr.ai/latest/en/version3.x/installation.html)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR), Apache-2.0"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Outil gratuit"
          }
        ],
        "note": "C’est une installation de développeur en terminal ; un environnement virtuel est vivement recommandé pour PaddleOCR-VL."
      },
      "setup": {
        "id": "setup",
        "title": "Installer PaddleOCR en local",
        "content": [
          "**L’ordre suit le guide d’installation officiel et le guide PaddleOCR-VL.**"
        ],
        "numberedItems": [
          "Créez un environnement virtuel avec Python 3.9 ou plus récent.",
          "Installez un moteur d’inférence comme PaddlePaddle ou Transformers selon le [guide d’installation](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
          "Installez le paquet ; pour les documents entiers, `python -m pip install \"paddleocr[doc-parser]\"`.",
          "Lancez la reconnaissance de texte : `paddleocr ocr -i page.png`.",
          "Analysez un document : `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Les besoins dépendent du pipeline et du backend.**"
        ],
        "items": [
          "**CPU :** les processeurs x64 et Apple Silicon sont documentés ; l’exemple Apple Silicon utilise `--device cpu`.",
          "**GPU :** NVIDIA et d’autres accélérateurs figurent dans la [matrice de compatibilité](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html).",
          "**Images Docker :** environ 8 Go pour l’image NVIDIA et 10 Go pour la version hors ligne.",
          "**Service vLLM :** non disponible sur CPU x64 ni Apple Silicon, selon la matrice."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "columns": [
          "Modèle ou backend",
          "Usage",
          "Où il tourne"
        ],
        "rows": [
          {
            "Modèle ou backend": "PP-OCRv6",
            "Usage": "Lire le texte",
            "Où il tourne": "Votre ordinateur"
          },
          {
            "Modèle ou backend": "PaddleOCR-VL-1.8 (0,9B)",
            "Usage": "Documents vers Markdown / JSON",
            "Où il tourne": "Votre ordinateur"
          },
          {
            "Modèle ou backend": "Serveur MLX-VLM",
            "Usage": "Inférence VL plus rapide sur Mac",
            "Où il tourne": "Apple Silicon"
          },
          {
            "Modèle ou backend": "llama.cpp",
            "Usage": "Backend VL répertorié",
            "Où il tourne": "Votre ordinateur"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Ce que fait le logiciel",
        "content": [
          "**Les fonctions documentées vont bien au-delà de la lecture de lignes.**"
        ],
        "items": [
          "**Reconnaissance de texte :** PP-OCRv6 couvre 50 langues avec un seul modèle, selon le README.",
          "**Analyse de documents :** tableaux, formules, graphiques, tampons et ordre de lecture en Markdown ou JSON.",
          "**Coordonnées :** PP-StructureV3 renvoie la position du texte et des cellules.",
          "**Précision :** l’éditeur annonce 97,44 % sur OmniDocBench v1.6 pour PaddleOCR-VL-1.8.",
          "**Intégrations :** un serveur MCP pour assistants et des options de service pour votre propre API."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Lire une image :** `paddleocr ocr -i page.png`.",
          "**Enregistrer le Markdown d’un document :** `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`.",
          "**En Python :** créez `PaddleOCRVL(pipeline_version=\"v1.8\")`, puis appelez `save_to_markdown` ou `save_to_json` sur chaque résultat.",
          "**Pour les assistants :** utilisez le serveur MCP en mode local pour garder les fichiers sur votre machine."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs courantes",
        "items": [
          "**Lancer seulement le VLM.** Le [guide PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html) précise que le modèle 0,9B seul n’est pas le pipeline complet, qui analyse aussi la mise en page.",
          "**Installer dans un environnement encombré.** Un environnement virtuel propre évite les conflits de dépendances ([FAQ](https://www.paddleocr.ai/latest/en/FAQ.html)).",
          "**Téléchargement de modèle lent ou en échec.** La FAQ propose de régler `PADDLE_PDX_MODEL_SOURCE` sur `BOS` ou de télécharger les fichiers à la main.",
          "**Mémoire GPU saturée.** Réduisez la taille des lots ou des images, comme l’explique la [FAQ](https://www.paddleocr.ai/latest/en/FAQ.html)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**En inférence locale, les documents sont traités sur votre matériel.** La documentation MCP présente ce mode comme adapté à l’usage hors ligne et aux exigences strictes de confidentialité. Le premier lancement télécharge les modèles ; une image Docker hors ligne est documentée pour les machines sans internet.",
          "Le site et l’API officielle, c’est autre chose : les fichiers partent vers ces services. Lisez leurs conditions avant d’envoyer des données confidentielles."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les développeurs** qui construisent des chaînes documentaires ou de recherche et maîtrisent Python.",
          "**Les équipes avec un GPU NVIDIA** qui veulent analyser de gros volumes sur leurs serveurs.",
          "**Pas pour vous** si vous voulez glisser un PDF dans une application et appuyer sur un bouton."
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
            "Ce que c’est": "Convertisseur issu d’un projet lancé chez IBM Research",
            "À choisir si": "vous voulez une bibliothèque avec JSON et cadres de délimitation"
          },
          {
            "Outil": "[MinerU](/fr/power-local-llm/mineru-review)",
            "Ce que c’est": "Analyseur qui transforme les PDF en Markdown",
            "À choisir si": "vos fichiers sont surtout des PDF scientifiques à formules"
          },
          {
            "Outil": "[Marker](/fr/power-local-llm/marker-review)",
            "Ce que c’est": "Convertisseur PDF vers Markdown",
            "À choisir si": "vous voulez une commande Python compacte"
          }
        ],
        "note": "Essayez-en deux sur vos propres pages et vérifiez la licence de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "PaddleOCR exige-t-il un GPU ?",
            "a": "Pas forcément : l’inférence sur CPU x64 est documentée. Le service via vLLM est listé pour NVIDIA et quelques accélérateurs, pas pour les CPU."
          },
          {
            "q": "Fonctionne-t-il sur Mac ?",
            "a": "Le projet cite macOS, et un guide PaddleOCR-VL distinct existe pour Apple Silicon."
          },
          {
            "q": "Quelle version de Python faut-il ?",
            "a": "Python 3.9 ou plus récent ; le guide PaddleOCR-VL indique 3.9 à 3.13 comme vérifiées."
          },
          {
            "q": "Puis-je l’utiliser à titre commercial ?",
            "a": "Le dépôt est sous Apache-2.0. Vérifiez aussi la licence de chaque modèle téléchargé."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "PaddleOCR est un bon candidat si vous programmez et voulez OCR et analyse de mise en page sur votre matériel, surtout avec un GPU NVIDIA. Il convient moins à qui cherche une application toute faite. Prévoyez d’abord le moteur et le matériel, et ne confondez pas le service en ligne de paddleocr.com avec la boîte à outils locale."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[paddleocr.com](https://www.paddleocr.com), adresse officielle (redirection vers Baidu AI Studio).",
          "[README](https://github.com/PaddlePaddle/PaddleOCR), fonctions et actualités.",
          "[Installation](https://www.paddleocr.ai/latest/en/version3.x/installation.html), documentation officielle.",
          "[PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html), utilisation et matrice matérielle.",
          "[MCP server](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html), documentation.",
          "[v3.8.0](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0), version du 3 décembre 2026.",
          "[FAQ](https://www.paddleocr.ai/latest/en/FAQ.html), problèmes d’installation, de téléchargement et de mémoire.",
          "[Guide Apple Silicon](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL-Apple-Silicon.html), backend MLX-VLM."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis Docling](/fr/power-local-llm/docling-review), un autre convertisseur local.",
          "[Avis MinerU](/fr/power-local-llm/mineru-review), du PDF au Markdown.",
          "[Avis OpenDataLoader PDF](/fr/power-local-llm/opendataloader-pdf-review), extraction PDF pour chaînes d’IA.",
          "[Annuaire des logiciels d’IA locale](/fr/directory)"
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
    "title": "PaddleOCR, reseña: PDF a Markdown con un modelo local 0,9B",
    "seoTitle": "Reseña de PaddleOCR: PDF a Markdown en local",
    "intro": "PaddleOCR es un conjunto de herramientas de código abierto que convierte imágenes y PDF en texto, Markdown o JSON. Quien entra en [paddleocr.com](https://www.paddleocr.com) acaba en un servicio en línea de Baidu AI Studio; para que los documentos no salgan de tu equipo, instala el [paquete de Python](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
    "metaDescription": "PaddleOCR convierte PDF e imágenes en Markdown o JSON con un modelo 0,9B que ejecutas en local. Instalación, hardware, errores y alternativas.",
    "twitterDescription": "Reseña de PaddleOCR: PDF a Markdown o JSON en local con un modelo 0,9B. Apache-2.0, instalación y hardware.",
    "audience": "Desarrolladores y usuarios técnicos que quieren leer escaneos y PDF sin subirlos y saber qué implica instalar PaddleOCR en local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de PaddleOCR",
    "targetKeywords": [
      "paddleocr",
      "paddleocr opiniones",
      "paddleocr local",
      "paddleocr sin conexión",
      "paddleocr vl",
      "instalar paddleocr"
    ],
    "current_models_mentioned": [
      "PaddleOCR-VL-1.8",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "x64 CPU"
    ],
    "leadAnswerBlock": "**PaddleOCR convierte PDF e imágenes en Markdown o JSON en tu propio ordenador y usa para documentos completos PaddleOCR-VL-1.8, un modelo de visión y lenguaje de 0,9B.** Es un kit con licencia Apache-2.0 que se usa desde Python o la línea de comandos; paddleocr.com lleva a un servicio alojado, así que el uso local es otra instalación.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué probar PaddleOCR?",
        "answer": "Su modelo de documentos, PaddleOCR-VL-1.8, tiene 0,9B parámetros y genera Markdown o JSON, según el README. Tras descargar los modelos, el cálculo es local en CPU o GPU compatible.",
        "bullets": [
          "Gratuito y de código abierto bajo Apache-2.0.",
          "Herramienta para desarrolladores, usada desde Python o la línea de comandos.",
          "Python 3.9 o posterior y un motor de inferencia."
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
        "label": "Antes de instalar PaddleOCR",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es PaddleOCR?",
        "anchor": "what-is-paddleocr"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar PaddleOCR en local",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Soporte de modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Qué hace",
        "anchor": "key-features"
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
            "text": "PaddleOCR es un kit que lee texto, tablas y maquetación de imágenes y documentos y devuelve un resultado estructurado."
          },
          {
            "type": "plain-terms",
            "text": "Le das un escaneo o un PDF y devuelve el texto, si quieres en Markdown o JSON para un programa o un modelo de lenguaje."
          }
        ],
        "items": [
          "Mantenimiento: la versión 3.8.0 se [publicó](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0) el 3 de diciembre de 2026, así que no hay aviso de proyecto parado.",
          "Modelos principales: PP-OCR para reconocer texto y PaddleOCR-VL-1.8, un modelo de visión y lenguaje de 0,9B, para documentos completos.",
          "Idiomas: más de 100 según el proyecto.",
          "Agentes: incluye un servidor MCP oficial."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado PaddleOCR en la práctica. Esta reseña se basa en el repositorio y la documentación."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar PaddleOCR",
        "content": [
          "**Decide entre el servicio en línea y la instalación local, porque tratan tus archivos de forma distinta.**"
        ],
        "items": [
          "Web: paddleocr.com [redirige](https://www.paddleocr.com) a Baidu AI Studio. Los documentos que envíes allí salen de tu equipo.",
          "Instalación: el paquete base cubre el OCR simple; el análisis de documentos requiere el extra `doc-parser` y además hay que [instalar un motor de inferencia](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
          "Hardware: según la [matriz de compatibilidad](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html), no hay servicio con vLLM en CPU x64 ni en Apple Silicon, y vLLM, SGLang y FastDeploy no funcionan de forma nativa en Windows.",
          "MCP: además de la inferencia local, el [servidor MCP](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html) puede llamar a la API en línea oficial o a Baidu Qianfan; comprueba el modo elegido."
        ]
      },
      "overview": {
        "id": "what-is-paddleocr",
        "title": "¿Qué es PaddleOCR?",
        "content": [
          "**PaddleOCR convierte documentos PDF e imágenes en texto y datos estructurados.** Reúne varias canalizaciones: PP-OCR para leer texto, PP-StructureV3 para maquetación, tablas y coordenadas, y PaddleOCR-VL, que genera Markdown o JSON con un pequeño modelo de visión y lenguaje.",
          "El proyecto cita además la conversión de Word, Excel y PowerPoint a Markdown, la exportación a DOCX y un SDK para navegador. Según dice, Dify, RAGFlow y Cherry Studio se apoyan en él."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Instálalo desde PyPI y añade el motor de inferencia que corresponda a tu hardware, como indica la [guía de instalación](https://www.paddleocr.ai/latest/en/version3.x/installation.html).**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Paquete de Python",
            "Cómo obtenerlo": "`python -m pip install paddleocr`"
          },
          {
            "Opción": "Todas las funciones",
            "Cómo obtenerlo": "`python -m pip install \"paddleocr[all]\"`"
          },
          {
            "Opción": "Docker para NVIDIA",
            "Cómo obtenerlo": "Imágenes documentadas para [PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[paddleocr.com](https://www.paddleocr.com)"
          },
          {
            "Opción": "Documentación",
            "Cómo obtenerlo": "[paddleocr.ai](https://www.paddleocr.ai/latest/en/version3.x/installation.html)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR), Apache-2.0"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Kit gratuito"
          }
        ],
        "note": "Es una instalación de desarrollador en terminal; para PaddleOCR-VL se recomienda encarecidamente un entorno virtual."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar PaddleOCR en local",
        "content": [
          "**El orden sigue la guía oficial de instalación y la de PaddleOCR-VL.**"
        ],
        "numberedItems": [
          "Crea un entorno virtual con Python 3.9 o posterior.",
          "Instala un motor de inferencia como PaddlePaddle o Transformers según la [guía de instalación](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
          "Instala el paquete; para documentos completos usa `python -m pip install \"paddleocr[doc-parser]\"`.",
          "Reconoce texto: `paddleocr ocr -i page.png`.",
          "Analiza un documento: `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Lo que necesitas depende del pipeline y del backend.**"
        ],
        "items": [
          "**CPU:** los procesadores x64 y Apple Silicon están documentados; el ejemplo de Apple Silicon usa `--device cpu`.",
          "**GPU:** NVIDIA y otros aceleradores aparecen en la [matriz de compatibilidad](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html).",
          "**Imágenes Docker:** unos 8 GB la de NVIDIA y unos 10 GB la versión sin conexión.",
          "**Servicio vLLM:** no disponible en CPU x64 ni Apple Silicon, según la matriz."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Soporte de modelos locales",
        "columns": [
          "Modelo o backend",
          "Uso",
          "Dónde funciona"
        ],
        "rows": [
          {
            "Modelo o backend": "PP-OCRv6",
            "Uso": "Leer texto",
            "Dónde funciona": "Tu ordenador"
          },
          {
            "Modelo o backend": "PaddleOCR-VL-1.8 (0,9B)",
            "Uso": "Documentos a Markdown / JSON",
            "Dónde funciona": "Tu ordenador"
          },
          {
            "Modelo o backend": "Servidor MLX-VLM",
            "Uso": "Inferencia VL más rápida en Mac",
            "Dónde funciona": "Apple Silicon"
          },
          {
            "Modelo o backend": "llama.cpp",
            "Uso": "Backend VL listado",
            "Dónde funciona": "Tu ordenador"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Qué hace",
        "content": [
          "**Las funciones documentadas van mucho más allá de leer líneas de texto.**"
        ],
        "items": [
          "**Reconocimiento de texto:** PP-OCRv6 cubre 50 idiomas con un solo modelo, según el README.",
          "**Análisis de documentos:** tablas, fórmulas, gráficos, sellos y orden de lectura en Markdown o JSON.",
          "**Coordenadas:** PP-StructureV3 devuelve la posición del texto y de las celdas.",
          "**Precisión:** el fabricante declara un 97,44 % en OmniDocBench v1.6 para PaddleOCR-VL-1.8.",
          "**Integraciones:** un servidor MCP para asistentes y opciones de servicio para tu propia API."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Leer una imagen:** `paddleocr ocr -i page.png`.",
          "**Guardar el Markdown de un documento:** `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`.",
          "**Desde Python:** crea `PaddleOCRVL(pipeline_version=\"v1.8\")` y llama a `save_to_markdown` o `save_to_json` en cada resultado.",
          "**Para asistentes:** usa el servidor MCP en modo local para que los archivos no salgan de tu equipo."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Ejecutar solo el VLM.** La [guía de PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html) indica que el modelo 0,9B por sí solo no es el pipeline completo, que también analiza la maquetación.",
          "**Instalar en un entorno cargado.** Un entorno virtual limpio evita conflictos de dependencias ([FAQ](https://www.paddleocr.ai/latest/en/FAQ.html)).",
          "**Descarga de modelos lenta o fallida.** La FAQ sugiere poner `PADDLE_PDX_MODEL_SOURCE` en `BOS` o descargar los archivos a mano.",
          "**Falta de memoria en la GPU.** Reduce el tamaño de lote o de imagen, como describe la [FAQ](https://www.paddleocr.ai/latest/en/FAQ.html)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con inferencia local, los documentos se procesan en tu hardware.** La documentación de MCP describe ese modo como adecuado para uso sin conexión y requisitos estrictos de privacidad. La primera ejecución descarga los modelos; hay una imagen Docker sin conexión documentada para equipos sin internet.",
          "La web y la API oficial son otra cosa: los archivos van a esos servicios. Lee sus condiciones antes de enviar nada confidencial."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores** que crean flujos de documentos o sistemas de recuperación y trabajan con Python.",
          "**Equipos con GPU NVIDIA** que necesitan analizar muchos documentos en sus servidores.",
          "**No es para ti** si quieres arrastrar un PDF a una app y pulsar un botón."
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
            "Qué es": "Conversor de un proyecto iniciado en IBM Research",
            "Elígelo si": "quieres una biblioteca con JSON y cuadros delimitadores"
          },
          {
            "Herramienta": "[MinerU](/es/power-local-llm/mineru-review)",
            "Qué es": "Analizador que convierte PDF en Markdown",
            "Elígelo si": "trabajas sobre todo con PDF académicos con fórmulas"
          },
          {
            "Herramienta": "[Marker](/es/power-local-llm/marker-review)",
            "Qué es": "Conversor de PDF a Markdown",
            "Elígelo si": "quieres un comando de Python compacto"
          }
        ],
        "note": "Prueba dos de ellos con tus propias páginas y revisa la licencia de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿PaddleOCR necesita GPU?",
            "a": "No necesariamente: la inferencia en CPU x64 está documentada. El servicio con vLLM figura para NVIDIA y algunos aceleradores, no para CPU."
          },
          {
            "q": "¿Funciona en Mac?",
            "a": "El proyecto menciona macOS y hay una guía aparte de PaddleOCR-VL para Apple Silicon."
          },
          {
            "q": "¿Qué versión de Python pide?",
            "a": "Python 3.9 o posterior; la guía de PaddleOCR-VL indica de 3.9 a 3.13 como versiones verificadas."
          },
          {
            "q": "¿Puedo usarlo con fines comerciales?",
            "a": "El repositorio tiene licencia Apache-2.0. Revisa también la licencia de cada modelo que descargues."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "PaddleOCR es buen candidato si programas y quieres OCR y análisis de maquetación en tu hardware, sobre todo con GPU NVIDIA. Encaja menos con quien solo busca una aplicación terminada. Planifica primero el motor y el hardware, y no confundas el servicio en línea de paddleocr.com con el kit local."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[paddleocr.com](https://www.paddleocr.com), dirección oficial (redirige a Baidu AI Studio).",
          "[README](https://github.com/PaddlePaddle/PaddleOCR), funciones y novedades.",
          "[Installation](https://www.paddleocr.ai/latest/en/version3.x/installation.html), documentación oficial.",
          "[PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html), uso y matriz de hardware.",
          "[MCP server](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html), documentación.",
          "[v3.8.0](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0), versión del 3 de diciembre de 2026.",
          "[FAQ](https://www.paddleocr.ai/latest/en/FAQ.html), problemas de instalación, descarga y memoria.",
          "[Guía de Apple Silicon](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL-Apple-Silicon.html), backend MLX-VLM."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Docling](/es/power-local-llm/docling-review), otro conversor local.",
          "[Reseña de MinerU](/es/power-local-llm/mineru-review), de PDF a Markdown.",
          "[Reseña de OpenDataLoader PDF](/es/power-local-llm/opendataloader-pdf-review), extracción de PDF para flujos de IA.",
          "[Directorio de software de IA local](/es/directory)"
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
    "title": "PaddleOCR, análise: PDF em Markdown com modelo local 0,9B",
    "seoTitle": "Análise do PaddleOCR: PDF em Markdown no seu PC",
    "intro": "O PaddleOCR é um kit de código aberto que transforma imagens e PDFs em texto, Markdown ou JSON. Quem acessa [paddleocr.com](https://www.paddleocr.com) é enviado a um serviço online no Baidu AI Studio; para manter os documentos no seu computador, instale o [pacote Python](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
    "metaDescription": "O PaddleOCR converte PDFs e imagens em Markdown ou JSON com um modelo 0,9B que você roda localmente. Instalação, hardware, erros e alternativas.",
    "twitterDescription": "Análise do PaddleOCR: PDF em Markdown ou JSON localmente com um modelo 0,9B. Apache-2.0, instalação e hardware.",
    "audience": "Desenvolvedores e usuários técnicos que querem ler digitalizações e PDFs sem enviá-los e saber o que uma instalação local do PaddleOCR envolve.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do PaddleOCR",
    "targetKeywords": [
      "paddleocr",
      "paddleocr vale a pena",
      "paddleocr local",
      "paddleocr offline",
      "paddleocr vl",
      "instalar paddleocr"
    ],
    "current_models_mentioned": [
      "PaddleOCR-VL-1.8",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "x64 CPU"
    ],
    "leadAnswerBlock": "**O PaddleOCR converte PDFs e imagens em Markdown ou JSON no seu próprio computador e usa, para documentos inteiros, o PaddleOCR-VL-1.8, um modelo de visão e linguagem de 0,9B.** É um kit sob Apache-2.0 usado por Python ou linha de comando; o paddleocr.com leva a um serviço hospedado, então o uso local é outra instalação.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que experimentar o PaddleOCR?",
        "answer": "O modelo de documentos PaddleOCR-VL-1.8 tem 0,9B de parâmetros e gera Markdown ou JSON, segundo o README. Depois de baixar os modelos, o processamento é local em CPU ou GPU compatível.",
        "bullets": [
          "Gratuito e de código aberto sob Apache-2.0.",
          "Ferramenta para desenvolvedores, usada por Python ou linha de comando.",
          "Python 3.9 ou mais recente e um motor de inferência."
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
        "label": "Antes de instalar o PaddleOCR",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o PaddleOCR?",
        "anchor": "what-is-paddleocr"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o PaddleOCR localmente",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "O que ele faz",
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
            "text": "O PaddleOCR é um kit que lê texto, tabelas e layout de imagens e documentos e devolve um resultado estruturado."
          },
          {
            "type": "plain-terms",
            "text": "Você entrega uma digitalização ou um PDF e recebe o texto, se quiser em Markdown ou JSON para um programa ou modelo de linguagem."
          }
        ],
        "items": [
          "Manutenção: a versão 3.8.0 foi [lançada](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0) em 3 de dezembro de 2026, então não há aviso de projeto parado.",
          "Modelos principais: PP-OCR para reconhecer texto e PaddleOCR-VL-1.8, um modelo de visão e linguagem de 0,9B, para documentos inteiros.",
          "Idiomas: mais de 100, segundo o projeto.",
          "Agentes: há um servidor MCP oficial."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o PaddleOCR na prática. Esta análise se baseia no repositório e na documentação."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o PaddleOCR",
        "content": [
          "**Escolha entre o serviço online e a instalação local, porque seus arquivos são tratados de formas diferentes.**"
        ],
        "items": [
          "Site: paddleocr.com [redireciona](https://www.paddleocr.com) para o Baidu AI Studio. Os documentos enviados ali saem da sua máquina.",
          "Instalação: o pacote base cobre o OCR simples; a análise de documentos pede o extra `doc-parser`, e ainda é preciso [instalar um motor de inferência](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
          "Hardware: a [matriz de suporte](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html) mostra que não há serviço com vLLM em CPU x64 nem em Apple Silicon, e que vLLM, SGLang e FastDeploy não rodam nativamente no Windows.",
          "MCP: além da inferência local, o [servidor MCP](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html) pode chamar a API online oficial ou o Baidu Qianfan; confira o modo escolhido."
        ]
      },
      "overview": {
        "id": "what-is-paddleocr",
        "title": "O que é o PaddleOCR?",
        "content": [
          "**O PaddleOCR converte documentos PDF e imagens em texto e dados estruturados.** Ele reúne vários pipelines: PP-OCR para ler texto, PP-StructureV3 para layout, tabelas e coordenadas, e PaddleOCR-VL, que gera Markdown ou JSON com um pequeno modelo de visão e linguagem.",
          "O projeto também cita a conversão de Word, Excel e PowerPoint em Markdown, a exportação para DOCX e um SDK para navegador. Segundo ele, Dify, RAGFlow e Cherry Studio se apoiam no kit."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instale pelo PyPI e depois o motor de inferência adequado ao seu hardware, como descreve o [guia de instalação](https://www.paddleocr.ai/latest/en/version3.x/installation.html).**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Pacote Python",
            "Como obter": "`python -m pip install paddleocr`"
          },
          {
            "Opção": "Todos os recursos",
            "Como obter": "`python -m pip install \"paddleocr[all]\"`"
          },
          {
            "Opção": "Docker para NVIDIA",
            "Como obter": "Imagens documentadas para o [PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)"
          },
          {
            "Opção": "Site",
            "Como obter": "[paddleocr.com](https://www.paddleocr.com)"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[paddleocr.ai](https://www.paddleocr.ai/latest/en/version3.x/installation.html)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR), Apache-2.0"
          },
          {
            "Opção": "Preço",
            "Como obter": "Kit gratuito"
          }
        ],
        "note": "É uma instalação de desenvolvedor no terminal; para o PaddleOCR-VL recomenda-se fortemente um ambiente virtual."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o PaddleOCR localmente",
        "content": [
          "**A ordem segue o guia oficial de instalação e o do PaddleOCR-VL.**"
        ],
        "numberedItems": [
          "Crie um ambiente virtual com Python 3.9 ou mais recente.",
          "Instale um motor de inferência como PaddlePaddle ou Transformers conforme o [guia de instalação](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
          "Instale o pacote; para documentos inteiros use `python -m pip install \"paddleocr[doc-parser]\"`.",
          "Reconheça texto: `paddleocr ocr -i page.png`.",
          "Analise um documento: `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**O necessário depende do pipeline e do backend.**"
        ],
        "items": [
          "**CPU:** processadores x64 e Apple Silicon estão documentados; o exemplo de Apple Silicon usa `--device cpu`.",
          "**GPU:** NVIDIA e outros aceleradores aparecem na [matriz de suporte](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html).",
          "**Imagens Docker:** cerca de 8 GB a da NVIDIA e cerca de 10 GB a versão offline.",
          "**Serviço vLLM:** indisponível em CPUs x64 e Apple Silicon, segundo a matriz."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Modelo ou backend",
          "Uso",
          "Onde roda"
        ],
        "rows": [
          {
            "Modelo ou backend": "PP-OCRv6",
            "Uso": "Ler texto",
            "Onde roda": "Seu computador"
          },
          {
            "Modelo ou backend": "PaddleOCR-VL-1.8 (0,9B)",
            "Uso": "Documentos em Markdown / JSON",
            "Onde roda": "Seu computador"
          },
          {
            "Modelo ou backend": "Servidor MLX-VLM",
            "Uso": "Inferência VL mais rápida no Mac",
            "Onde roda": "Apple Silicon"
          },
          {
            "Modelo ou backend": "llama.cpp",
            "Uso": "Backend VL listado",
            "Onde roda": "Seu computador"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "O que ele faz",
        "content": [
          "**Os recursos documentados vão muito além de ler linhas de texto.**"
        ],
        "items": [
          "**Reconhecimento de texto:** o PP-OCRv6 cobre 50 idiomas com um único modelo, segundo o README.",
          "**Análise de documentos:** tabelas, fórmulas, gráficos, carimbos e ordem de leitura em Markdown ou JSON.",
          "**Coordenadas:** o PP-StructureV3 devolve a posição do texto e das células.",
          "**Precisão:** o fabricante informa 97,44 % no OmniDocBench v1.6 para o PaddleOCR-VL-1.8.",
          "**Integrações:** um servidor MCP para assistentes e opções de serviço para sua própria API."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Ler uma imagem:** `paddleocr ocr -i page.png`.",
          "**Salvar o Markdown de um documento:** `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`.",
          "**Em Python:** crie `PaddleOCRVL(pipeline_version=\"v1.8\")` e chame `save_to_markdown` ou `save_to_json` em cada resultado.",
          "**Para assistentes:** use o servidor MCP em modo local para manter os arquivos na sua máquina."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Executar só o VLM.** O [guia do PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html) informa que o modelo 0,9B sozinho não é o pipeline completo, que também analisa o layout.",
          "**Instalar em um ambiente cheio.** Um ambiente virtual limpo evita conflitos de dependências ([FAQ](https://www.paddleocr.ai/latest/en/FAQ.html)).",
          "**Download de modelos lento ou com falha.** A FAQ sugere definir `PADDLE_PDX_MODEL_SOURCE` como `BOS` ou baixar os arquivos manualmente.",
          "**Falta de memória na GPU.** Reduza o tamanho do lote ou da imagem, como descreve a [FAQ](https://www.paddleocr.ai/latest/en/FAQ.html)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com inferência local, os documentos são processados no seu hardware.** A documentação do MCP descreve esse modo como adequado a uso offline e a exigências rígidas de privacidade. A primeira execução baixa os modelos; há imagem Docker offline documentada para máquinas sem internet.",
          "O site e a API oficial são outra coisa: os arquivos vão para esses serviços. Leia os termos antes de enviar algo confidencial."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores** que montam fluxos de documentos ou sistemas de busca e trabalham com Python.",
          "**Equipes com GPU NVIDIA** que precisam analisar muitos documentos em servidores próprios.",
          "**Não é para você** se quiser arrastar um PDF para um app e apertar um botão."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "O que é",
          "Escolha quando"
        ],
        "rows": [
          {
            "Ferramenta": "[Docling](/pt/power-local-llm/docling-review)",
            "O que é": "Conversor de um projeto iniciado na IBM Research",
            "Escolha quando": "você quer uma biblioteca com JSON e caixas delimitadoras"
          },
          {
            "Ferramenta": "[MinerU](/pt/power-local-llm/mineru-review)",
            "O que é": "Analisador que transforma PDFs em Markdown",
            "Escolha quando": "seus arquivos são principalmente PDFs acadêmicos com fórmulas"
          },
          {
            "Ferramenta": "[Marker](/pt/power-local-llm/marker-review)",
            "O que é": "Conversor de PDF para Markdown",
            "Escolha quando": "você quer um comando Python enxuto"
          }
        ],
        "note": "Teste dois deles com suas próprias páginas e confira a licença de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O PaddleOCR precisa de GPU?",
            "a": "Não necessariamente: a inferência em CPU x64 está documentada. O serviço com vLLM aparece para NVIDIA e alguns aceleradores, não para CPU."
          },
          {
            "q": "Roda em Mac?",
            "a": "O projeto lista macOS, e há um guia separado do PaddleOCR-VL para Apple Silicon."
          },
          {
            "q": "Qual versão do Python é exigida?",
            "a": "Python 3.9 ou mais recente; o guia do PaddleOCR-VL indica de 3.9 a 3.13 como verificadas."
          },
          {
            "q": "Posso usar comercialmente?",
            "a": "O repositório é Apache-2.0. Confira também a licença de cada modelo baixado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O PaddleOCR é uma boa opção para quem programa e quer OCR e análise de layout no próprio hardware, sobretudo com GPU NVIDIA. Serve menos a quem procura um aplicativo pronto. Planeje primeiro o motor e o hardware e não confunda o serviço online de paddleocr.com com o kit local."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[paddleocr.com](https://www.paddleocr.com), endereço oficial (redireciona ao Baidu AI Studio).",
          "[README](https://github.com/PaddlePaddle/PaddleOCR), recursos e novidades.",
          "[Installation](https://www.paddleocr.ai/latest/en/version3.x/installation.html), documentação oficial.",
          "[PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html), uso e matriz de hardware.",
          "[MCP server](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html), documentação.",
          "[v3.8.0](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0), versão de 3 de dezembro de 2026.",
          "[FAQ](https://www.paddleocr.ai/latest/en/FAQ.html), problemas de instalação, download e memória.",
          "[Guia para Apple Silicon](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL-Apple-Silicon.html), backend MLX-VLM."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Docling](/pt/power-local-llm/docling-review), outro conversor local.",
          "[Análise do MinerU](/pt/power-local-llm/mineru-review), de PDF para Markdown.",
          "[Análise do OpenDataLoader PDF](/pt/power-local-llm/opendataloader-pdf-review), extração de PDF para fluxos de IA.",
          "[Diretório de software de IA local](/pt/directory)"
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
    "title": "PaddleOCRレビュー：0.9Bのローカルモデルで PDFをMarkdownに",
    "seoTitle": "PaddleOCRレビュー：PDFをローカルでMarkdownに",
    "intro": "PaddleOCRは画像やPDFをテキスト、Markdown、JSONに変換するオープンソースのツールキットです。[paddleocr.com](https://www.paddleocr.com)を開くとBaidu AI Studioのオンラインサービスに転送されるため、文書を手元に置きたい場合は[Pythonパッケージ](https://www.paddleocr.ai/latest/en/version3.x/installation.html)を導入します。",
    "metaDescription": "PaddleOCRは0.9Bのローカルモデルで PDFや画像をMarkdownやJSONに変換します。導入手順、ハードウェア、つまずき、代替候補を解説。",
    "twitterDescription": "PaddleOCRレビュー：0.9BモデルでPDFをローカルでMarkdownやJSONに。Apache-2.0、導入とハードウェア。",
    "audience": "スキャンやPDFをアップロードせずに読み取りたく、PaddleOCRをローカル導入する条件を知りたい開発者や技術に慣れた方。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "PaddleOCR レビュー",
    "targetKeywords": [
      "paddleocr",
      "paddleocr 使い方",
      "paddleocr ローカル",
      "paddleocr オフライン",
      "paddleocr vl",
      "paddleocr インストール"
    ],
    "current_models_mentioned": [
      "PaddleOCR-VL-1.8",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "x64 CPU"
    ],
    "leadAnswerBlock": "**PaddleOCRは自分のPC上でPDFや画像をMarkdownやJSONに変換でき、文書全体には0.9Bの視覚言語モデルPaddleOCR-VL-1.8を使います。** Apache-2.0のツールキットで、Pythonライブラリやコマンドとして利用します。paddleocr.comはホスト型サービスに繋がるため、ローカル利用は別の導入作業です。",
    "quickAnswerTop": {
      "ja": {
        "question": "PaddleOCRを試す理由は？",
        "answer": "READMEによると、文書用モデルのPaddleOCR-VL-1.8は0.9Bの大きさで、MarkdownやJSONを出力します。モデルをダウンロードした後は、CPUや対応GPUでローカルに推論します。",
        "bullets": [
          "Apache-2.0の無料オープンソースです。",
          "開発者向けツールで、Pythonかコマンドラインから使います。",
          "Python 3.9以降と推論エンジンが必要です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "PaddleOCRを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "PaddleOCRとは",
        "anchor": "what-is-paddleocr"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "PaddleOCRをローカルに導入する手順",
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
        "label": "主な機能",
        "anchor": "key-features"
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PaddleOCRは画像や文書から文字、表、レイアウトを読み取り、構造化して出力するツールキットです。"
          },
          {
            "type": "plain-terms",
            "text": "スキャンやPDFを渡すとテキストが返り、必要に応じてプログラムや言語モデルで使えるMarkdownやJSONにできます。"
          }
        ],
        "items": [
          "保守状況:バージョン3.8.0が2026年12月3日に[公開](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0)されたため、放置の警告は不要です。",
          "主なモデル:文字認識のPP-OCRと、文書全体を扱う0.9Bの視覚言語モデルPaddleOCR-VL-1.8。",
          "言語:公式は100以上に対応するとしています。",
          "エージェント:公式のMCPサーバーがあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはPaddleOCRを実際にテストしていません。このレビューはリポジトリとドキュメントに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "PaddleOCRを導入する前に",
        "content": [
          "**オンラインサービスとローカル導入ではファイルの扱いが違うので、先に選んでください。**"
        ],
        "items": [
          "サイト:paddleocr.comはBaidu AI Studioに[転送](https://www.paddleocr.com)されます。そこへ送った文書は手元のPCから外に出ます。",
          "導入:基本パッケージは単純なOCRのみで、文書解析には追加の`doc-parser`が必要です。さらに[推論エンジンを入れます](https://www.paddleocr.ai/latest/en/version3.x/installation.html)。",
          "ハードウェア:[対応表](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)ではvLLMによる提供はx64 CPUとApple Siliconで利用できず、vLLM、SGLang、FastDeployはWindowsでネイティブ動作しません。",
          "MCP:[MCPサーバー](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html)はローカル推論のほか公式のオンラインAPIやBaidu Qianfanも呼び出せるので、設定モードを確認してください。"
        ]
      },
      "overview": {
        "id": "what-is-paddleocr",
        "title": "PaddleOCRとは",
        "content": [
          "**PaddleOCRはPDFと画像をテキストや構造化データに変換します。** 文字読み取りのPP-OCR、レイアウトや表、座標のPP-StructureV3、小型の視覚言語モデルでMarkdownやJSONを作るPaddleOCR-VLなど複数のパイプラインがあります。",
          "Word、Excel、PowerPointのMarkdown変換、結果のDOCX出力、ブラウザ用SDKも挙げられています。公式によるとDify、RAGFlow、Cherry Studioが利用しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**PyPIから入れた後、[インストールガイド](https://www.paddleocr.ai/latest/en/version3.x/installation.html)に従いハードウェアに合う推論エンジンを追加します。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "Pythonパッケージ",
            "入手先": "`python -m pip install paddleocr`"
          },
          {
            "項目": "全機能",
            "入手先": "`python -m pip install \"paddleocr[all]\"`"
          },
          {
            "項目": "NVIDIA向けDocker",
            "入手先": "[PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)用イメージが公開"
          },
          {
            "項目": "公式サイト",
            "入手先": "[paddleocr.com](https://www.paddleocr.com)"
          },
          {
            "項目": "ドキュメント",
            "入手先": "[paddleocr.ai](https://www.paddleocr.ai/latest/en/version3.x/installation.html)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR), Apache-2.0"
          },
          {
            "項目": "料金",
            "入手先": "無料のツールキット"
          }
        ],
        "note": "ターミナルで行う開発者向けの導入で、PaddleOCR-VLには仮想環境が強く推奨されています。"
      },
      "setup": {
        "id": "setup",
        "title": "PaddleOCRをローカルに導入する手順",
        "content": [
          "**順序は公式のインストールガイドとPaddleOCR-VLガイドに沿っています。**"
        ],
        "numberedItems": [
          "Python 3.9以降で仮想環境を作ります。",
          "[インストールガイド](https://www.paddleocr.ai/latest/en/version3.x/installation.html)に従い、PaddlePaddleやTransformersなどの推論エンジンを入れます。",
          "パッケージを導入します。文書全体を扱う場合は`python -m pip install \"paddleocr[doc-parser]\"`を実行します。",
          "文字認識を実行します：`paddleocr ocr -i page.png`。",
          "文書を解析します：`paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**必要な環境はパイプラインとバックエンドで変わります。**"
        ],
        "items": [
          "**CPU：** x64とApple Siliconが文書化されています。Apple Siliconの例では`--device cpu`を使います。",
          "**GPU：** NVIDIAなどのアクセラレーターは[対応表](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)に掲載されています。",
          "**Dockerイメージ：** NVIDIA用は約8GB、オフライン版は約10GBです。",
          "**vLLMサービング：** 対応表ではx64 CPUとApple Siliconは非対応です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "モデル・バックエンド",
          "用途",
          "実行場所"
        ],
        "rows": [
          {
            "モデル・バックエンド": "PP-OCRv6",
            "用途": "文字の読み取り",
            "実行場所": "自分のPC"
          },
          {
            "モデル・バックエンド": "PaddleOCR-VL-1.8 (0.9B)",
            "用途": "文書をMarkdown / JSONに",
            "実行場所": "自分のPC"
          },
          {
            "モデル・バックエンド": "MLX-VLMサーバー",
            "用途": "MacでのVL推論を高速化",
            "実行場所": "Apple Silicon"
          },
          {
            "モデル・バックエンド": "llama.cpp",
            "用途": "対応するVLバックエンド",
            "実行場所": "自分のPC"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**公開されている機能は行の読み取りにとどまりません。**"
        ],
        "items": [
          "**文字認識:** READMEによるとPP-OCRv6は1モデルで50言語に対応します。",
          "**文書解析:** 表、数式、グラフ、印影、読み順をMarkdownやJSONに。",
          "**座標:** PP-StructureV3は文字と表セルの位置を返します。",
          "**精度:** 開発元はPaddleOCR-VL-1.8がOmniDocBench v1.6で97.44%と公表しています。",
          "**連携:** アシスタント向けMCPサーバーと自前APIの提供手段があります。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**画像を読み取る：** `paddleocr ocr -i page.png`。",
          "**文書からMarkdownを保存する：** `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`。",
          "**Pythonから使う：** `PaddleOCRVL(pipeline_version=\"v1.8\")`を作成し、結果ごとに`save_to_markdown`か`save_to_json`を呼びます。",
          "**アシスタント連携：** MCPサーバーをローカルモードにすると、ファイルを手元に置けます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**VLMだけを実行する。** [PaddleOCR-VLガイド](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)によると、0.9Bモデル単体はレイアウト解析を含む完全なパイプラインではありません。",
          "**雑多な環境に入れる。** 新しい仮想環境を使うと依存関係の衝突を避けられます（[FAQ](https://www.paddleocr.ai/latest/en/FAQ.html)）。",
          "**モデルのダウンロードが遅い・失敗する。** FAQは`PADDLE_PDX_MODEL_SOURCE`を`BOS`にするか、手動でダウンロードする方法を挙げています。",
          "**GPUメモリ不足。** [FAQ](https://www.paddleocr.ai/latest/en/FAQ.html)にあるとおり、バッチサイズや画像サイズを下げます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**ローカル推論なら文書は自分のハードウェアで処理されます。** MCPの説明では、この方式はオフライン利用や厳しいプライバシー要件に向くとされています。初回にモデルを取得し、ネットのない機器向けにはオフラインのDockerイメージが案内されています。",
          "公式サイトと公式APIは別で、ファイルは各サービスに送られます。機密情報を送る前に規約を確認してください。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**Pythonを使う開発者**で、文書処理や検索の仕組みを作る人。",
          "**NVIDIA GPUを持つチーム**で、自社サーバーで大量の文書を解析したい場合。",
          "**向かない人**は、PDFをアプリに入れてボタン一つで済ませたい人です。"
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
            "概要": "IBM Researchで始まったプロジェクトの文書変換ツール",
            "選ぶ場面": "JSONと境界ボックスを1つのライブラリで扱いたい場合"
          },
          {
            "ツール": "[MinerU](/ja/power-local-llm/mineru-review)",
            "概要": "PDFをMarkdownにする解析ツール",
            "選ぶ場面": "数式を含む論文PDFが中心の場合"
          },
          {
            "ツール": "[Marker](/ja/power-local-llm/marker-review)",
            "概要": "PDFからMarkdownへの変換ツール",
            "選ぶ場面": "簡潔なPythonコマンドが欲しい場合"
          }
        ],
        "note": "手元のページで2つ試し、各プロジェクトのライセンスも確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "GPUは必須ですか？",
            "a": "必須ではありません。x64 CPUでの推論が文書化されています。vLLMによる提供はNVIDIAなど一部の加速器向けで、CPUは対象外です。"
          },
          {
            "q": "Macで動きますか？",
            "a": "公式はmacOSを挙げており、Apple Silicon向けのPaddleOCR-VLガイドが別にあります。"
          },
          {
            "q": "Pythonのバージョンは？",
            "a": "3.9以降です。PaddleOCR-VLのガイドは3.9から3.13を検証済みとしています。"
          },
          {
            "q": "商用利用できますか？",
            "a": "リポジトリはApache-2.0です。取得する各モデルのライセンスも確認してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "プログラミングができ、OCRとレイアウト解析を自分のハードウェアで行いたいなら、特にNVIDIA GPUがある場合に有力です。完成したアプリを求める人にはあまり向きません。まずエンジンとハードウェアを決め、paddleocr.comのオンラインサービスとローカルのツールキットを混同しないでください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[paddleocr.com](https://www.paddleocr.com)(公式アドレス。Baidu AI Studioへ転送)",
          "[README](https://github.com/PaddlePaddle/PaddleOCR)(機能とお知らせ)",
          "[Installation](https://www.paddleocr.ai/latest/en/version3.x/installation.html)(公式ドキュメント)",
          "[PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)(使い方とハードウェア対応表)",
          "[MCP server](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html)のドキュメント",
          "[v3.8.0](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0)(2026年12月3日公開)",
          "[FAQ](https://www.paddleocr.ai/latest/en/FAQ.html) — インストール、ダウンロード、メモリの問題。",
          "[Apple Siliconガイド](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL-Apple-Silicon.html) — MLX-VLMバックエンド。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Doclingレビュー](/ja/power-local-llm/docling-review):別のローカル変換ツール。",
          "[MinerUレビュー](/ja/power-local-llm/mineru-review):PDFからMarkdownへ。",
          "[OpenDataLoader PDFレビュー](/ja/power-local-llm/opendataloader-pdf-review):AI向けのPDF抽出。",
          "[ローカルAIソフトウェア一覧](/ja/directory)"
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
    "title": "PaddleOCR 评测：用本地 0.9B 模型把 PDF 转成 Markdown",
    "seoTitle": "PaddleOCR 评测：本地把 PDF 转成 Markdown",
    "intro": "PaddleOCR 是一套开源工具，把图片和 PDF 转成文本、Markdown 或 JSON。打开 [paddleocr.com](https://www.paddleocr.com) 会跳转到百度 AI Studio 的在线服务；若要让文档留在自己电脑上，应安装 [Python 包](https://www.paddleocr.ai/latest/en/version3.x/installation.html)。",
    "metaDescription": "PaddleOCR 用可本地运行的 0.9B 模型把 PDF 和图片转成 Markdown 或 JSON。附安装步骤、硬件要求、常见错误和替代方案。",
    "twitterDescription": "PaddleOCR 评测：用 0.9B 模型在本地把 PDF 转成 Markdown 或 JSON。Apache-2.0，含安装与硬件说明。",
    "audience": "想在不上传的情况下识别扫描件和 PDF、需要了解本地部署 PaddleOCR 要求的开发者和技术用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "PaddleOCR 评测",
    "targetKeywords": [
      "paddleocr",
      "paddleocr 教程",
      "paddleocr 本地部署",
      "paddleocr 离线",
      "paddleocr vl",
      "paddleocr 安装"
    ],
    "current_models_mentioned": [
      "PaddleOCR-VL-1.8",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "x64 CPU"
    ],
    "leadAnswerBlock": "**PaddleOCR 可以在你自己的电脑上把 PDF 和图片转成 Markdown 或 JSON，处理整页文档时使用 0.9B 的视觉语言模型 PaddleOCR-VL-1.8。** 它是采用 Apache-2.0 许可的工具包，通过 Python 库和命令行使用；paddleocr.com 指向托管服务，本地使用需要另行安装。",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么值得试试 PaddleOCR？",
        "answer": "据 README，其文档模型 PaddleOCR-VL-1.8 仅 0.9B，可输出 Markdown 或 JSON。模型文件下载后，可在 CPU 或受支持的 GPU 上本地推理。",
        "bullets": [
          "Apache-2.0 许可，免费开源。",
          "面向开发者，通过 Python 或命令行使用。",
          "需要 Python 3.9 及以上和推理引擎。"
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
        "label": "安装 PaddleOCR 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "PaddleOCR 是什么？",
        "anchor": "what-is-paddleocr"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何在本地安装 PaddleOCR",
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
        "label": "主要功能",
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
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合哪些人",
        "anchor": "who-should-use"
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
        "label": "资料来源",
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
            "text": "PaddleOCR 从图片和文档中读取文字、表格和版面，并输出结构化结果。"
          },
          {
            "type": "plain-terms",
            "text": "给它扫描件或 PDF，它返回文字，也可整理成程序或语言模型可用的 Markdown 或 JSON。"
          }
        ],
        "items": [
          "维护情况：3.8.0 版本于 2026年12月3日[发布](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0)，无需停更警告。",
          "主要模型：文字识别用 PP-OCR，整页文档用 0.9B 视觉语言模型 PaddleOCR-VL-1.8。",
          "语言：项目称支持 100 多种。",
          "智能体：提供官方 MCP 服务器。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未实际测试过 PaddleOCR。本文基于代码仓库和文档。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 PaddleOCR 之前",
        "content": [
          "**在线服务和本地安装对文件的处理不同，请先做选择。**"
        ],
        "items": [
          "网站：paddleocr.com 会[跳转](https://www.paddleocr.com)到百度 AI Studio，上传到那里的文档会离开你的电脑。",
          "安装：基础包只含通用 OCR；文档解析需要 `doc-parser` 附加组件，还要[安装推理引擎](https://www.paddleocr.ai/latest/en/version3.x/installation.html)。",
          "硬件：[支持矩阵](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)显示 vLLM 服务不支持 x64 CPU 和 Apple Silicon，且 vLLM、SGLang、FastDeploy 无法在 Windows 上原生运行。",
          "MCP：除本地推理外，[MCP 服务器](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html)也可调用官方在线 API 或百度千帆，请确认所选模式。"
        ]
      },
      "overview": {
        "id": "what-is-paddleocr",
        "title": "PaddleOCR 是什么？",
        "content": [
          "**PaddleOCR 将 PDF 和图片转换为文本和结构化数据。** 它包含多条产线：读取文字的 PP-OCR，处理版面、表格和坐标的 PP-StructureV3，以及用小型视觉语言模型生成 Markdown 或 JSON 的 PaddleOCR-VL。",
          "项目还列出 Word、Excel、PowerPoint 转 Markdown、结果导出 DOCX 和浏览器 SDK，并称 Dify、RAGFlow、Cherry Studio 等基于它构建。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从 PyPI 安装后，按[安装指南](https://www.paddleocr.ai/latest/en/version3.x/installation.html)添加适合硬件的推理引擎。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Python 包",
            "获取方式": "`python -m pip install paddleocr`"
          },
          {
            "项目": "全部功能",
            "获取方式": "`python -m pip install \"paddleocr[all]\"`"
          },
          {
            "项目": "NVIDIA Docker",
            "获取方式": "提供 [PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html) 镜像"
          },
          {
            "项目": "官方网站",
            "获取方式": "[paddleocr.com](https://www.paddleocr.com)"
          },
          {
            "项目": "文档",
            "获取方式": "[paddleocr.ai](https://www.paddleocr.ai/latest/en/version3.x/installation.html)"
          },
          {
            "项目": "源代码",
            "获取方式": "[PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR), Apache-2.0"
          },
          {
            "项目": "价格",
            "获取方式": "工具包免费"
          }
        ],
        "note": "这是需要终端的开发者安装方式，PaddleOCR-VL 强烈建议使用虚拟环境。"
      },
      "setup": {
        "id": "setup",
        "title": "如何在本地安装 PaddleOCR",
        "content": [
          "**步骤顺序依据官方安装指南和 PaddleOCR-VL 指南。**"
        ],
        "numberedItems": [
          "用 Python 3.9 或更高版本创建虚拟环境。",
          "按照[安装指南](https://www.paddleocr.ai/latest/en/version3.x/installation.html)安装 PaddlePaddle 或 Transformers 等推理引擎。",
          "安装软件包；处理整页文档时执行 `python -m pip install \"paddleocr[doc-parser]\"`。",
          "运行文字识别：`paddleocr ocr -i page.png`。",
          "解析文档：`paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**所需环境取决于产线和后端。**"
        ],
        "items": [
          "**CPU：** 文档列出 x64 处理器和 Apple 芯片；Apple 芯片示例使用 `--device cpu`。",
          "**GPU：** NVIDIA 及其他加速器见[支持矩阵](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)。",
          "**Docker 镜像：** NVIDIA 镜像约 8 GB，离线版约 10 GB。",
          "**vLLM 服务：** 按矩阵，x64 CPU 和 Apple 芯片不支持。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "模型或后端",
          "用途",
          "运行位置"
        ],
        "rows": [
          {
            "模型或后端": "PP-OCRv6",
            "用途": "识别文字",
            "运行位置": "你的电脑"
          },
          {
            "模型或后端": "PaddleOCR-VL-1.8 (0.9B)",
            "用途": "文档转 Markdown / JSON",
            "运行位置": "你的电脑"
          },
          {
            "模型或后端": "MLX-VLM 服务",
            "用途": "在 Mac 上加快 VL 推理",
            "运行位置": "Apple 芯片"
          },
          {
            "模型或后端": "llama.cpp",
            "用途": "支持的 VL 后端",
            "运行位置": "你的电脑"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**文档列出的能力远不止识别文字行。**"
        ],
        "items": [
          "**文字识别：** README 称 PP-OCRv6 单模型支持 50 种语言。",
          "**文档解析：** 表格、公式、图表、印章和阅读顺序输出为 Markdown 或 JSON。",
          "**坐标：** PP-StructureV3 返回文字和表格单元格位置。",
          "**精度：** 开发方公布 PaddleOCR-VL-1.8 在 OmniDocBench v1.6 上为 97.44%。",
          "**集成：** 供智能助手使用的 MCP 服务器，以及自建 API 的服务化方案。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**识别一张图片：** `paddleocr ocr -i page.png`。",
          "**把文档保存为 Markdown：** `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`。",
          "**在 Python 中：** 创建 `PaddleOCRVL(pipeline_version=\"v1.8\")`，对每个结果调用 `save_to_markdown` 或 `save_to_json`。",
          "**接入助手：** 让 MCP 服务器使用本地模式，文件就留在你的电脑上。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**只运行 VLM 模型。** [PaddleOCR-VL 指南](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)指出，单独的 0.9B 模型并非完整产线，完整产线还包含版面分析。",
          "**装进杂乱的环境。** 使用干净的虚拟环境可避免依赖冲突（[FAQ](https://www.paddleocr.ai/latest/en/FAQ.html)）。",
          "**模型下载慢或失败。** FAQ 建议把 `PADDLE_PDX_MODEL_SOURCE` 设为 `BOS`，或手动下载文件。",
          "**GPU 显存不足。** 按 [FAQ](https://www.paddleocr.ai/latest/en/FAQ.html) 减小批量或图片尺寸。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**本地推理时，文档在你自己的硬件上处理。** MCP 文档称该模式适合离线和隐私要求严格的场景。首次运行需下载模型，无网机器有离线 Docker 镜像可用。",
          "官网和官方 API 则不同：文件会发送到这些服务。发送机密内容前请阅读其条款。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**会用 Python 的开发者**，搭建文档处理或检索系统。",
          "**有 NVIDIA GPU 的团队**，需要在自有服务器批量解析。",
          "**不适合**只想把 PDF 拖进软件按一个按钮的人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具与替代方案",
        "columns": [
          "工具",
          "定位",
          "适合选它的情况"
        ],
        "rows": [
          {
            "工具": "[Docling](/zh/power-local-llm/docling-review)",
            "定位": "源自 IBM Research 项目的文档转换库",
            "适合选它的情况": "想用一个库获得 JSON 和边界框"
          },
          {
            "工具": "[MinerU](/zh/power-local-llm/mineru-review)",
            "定位": "把 PDF 转为 Markdown 的解析器",
            "适合选它的情况": "主要处理带公式的学术 PDF"
          },
          {
            "工具": "[Marker](/zh/power-local-llm/marker-review)",
            "定位": "PDF 转 Markdown 工具",
            "适合选它的情况": "想要简洁的 Python 命令"
          }
        ],
        "note": "请用自己的页面试用其中两款，并查看各项目的许可。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "必须有 GPU 吗？",
            "a": "不一定，文档支持 x64 CPU 推理。vLLM 服务面向 NVIDIA 等部分加速器，不含 CPU。"
          },
          {
            "q": "能在 Mac 上运行吗？",
            "a": "项目列出 macOS，Apple Silicon 有单独的 PaddleOCR-VL 指南。"
          },
          {
            "q": "需要哪个 Python 版本？",
            "a": "3.9 及以上；PaddleOCR-VL 指南称 3.9 到 3.13 经过验证。"
          },
          {
            "q": "可以商用吗？",
            "a": "仓库采用 Apache-2.0 许可，下载的各模型许可也请一并确认。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你会写代码，想在自己硬件上做 OCR 和版面解析，尤其有 NVIDIA GPU，PaddleOCR 是有力选择；只想要成品软件的人不太适合。先规划引擎和硬件，并分清 paddleocr.com 的在线服务与本地工具包。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[paddleocr.com](https://www.paddleocr.com)，官方地址（跳转到百度 AI Studio）。",
          "[README](https://github.com/PaddlePaddle/PaddleOCR)，功能与动态。",
          "[Installation](https://www.paddleocr.ai/latest/en/version3.x/installation.html)，官方文档。",
          "[PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)，用法与硬件矩阵。",
          "[MCP server](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html)文档。",
          "[v3.8.0](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0)版本，2026年12月3日。",
          "[FAQ](https://www.paddleocr.ai/latest/en/FAQ.html) — 安装、下载与显存问题。",
          "[Apple 芯片指南](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL-Apple-Silicon.html) — MLX-VLM 后端。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Docling 评测](/zh/power-local-llm/docling-review)：另一款本地转换工具。",
          "[MinerU 评测](/zh/power-local-llm/mineru-review)：PDF 转 Markdown。",
          "[OpenDataLoader PDF 评测](/zh/power-local-llm/opendataloader-pdf-review)：面向 AI 流程的 PDF 提取。",
          "[本地 AI 软件目录](/zh/directory)"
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
    "title": "مراجعة PaddleOCR: من PDF إلى Markdown بنموذج محلي 0.9B",
    "seoTitle": "مراجعة PaddleOCR: حوّل PDF إلى Markdown محليًا",
    "intro": "PaddleOCR مجموعة أدوات مفتوحة المصدر تحوّل الصور وملفات PDF إلى نص أو Markdown أو JSON. من يزور [paddleocr.com](https://www.paddleocr.com) يُحوَّل إلى خدمة عبر الإنترنت على Baidu AI Studio؛ ولإبقاء المستندات على جهازك ثبّت بدلًا من ذلك [حزمة Python](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
    "metaDescription": "يحوّل PaddleOCR ملفات PDF والصور إلى Markdown أو JSON بنموذج 0.9B تشغّله محليًا. خطوات الإعداد والعتاد والأخطاء الشائعة والبدائل.",
    "twitterDescription": "مراجعة PaddleOCR: من PDF إلى Markdown أو JSON محليًا بنموذج 0.9B. رخصة Apache-2.0 مع الإعداد والعتاد.",
    "audience": "المطورون والمستخدمون التقنيون الذين يريدون قراءة الممسوحات وملفات PDF دون رفعها ومعرفة متطلبات تشغيل PaddleOCR محليًا.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة PaddleOCR",
    "targetKeywords": [
      "paddleocr",
      "مراجعة paddleocr",
      "paddleocr محلي",
      "paddleocr دون اتصال",
      "paddleocr vl",
      "تثبيت paddleocr"
    ],
    "current_models_mentioned": [
      "PaddleOCR-VL-1.8",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "x64 CPU"
    ],
    "leadAnswerBlock": "**يحوّل PaddleOCR ملفات PDF والصور إلى Markdown أو JSON على حاسوبك، ويستخدم للمستندات الكاملة PaddleOCR-VL-1.8، وهو نموذج رؤية ولغة بحجم 0.9B.** وهو مجموعة أدوات برخصة Apache-2.0 تُستخدم من Python أو سطر الأوامر؛ أما paddleocr.com فيقود إلى خدمة مستضافة، لذا فالاستخدام المحلي تثبيت مستقل.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تجرّب PaddleOCR؟",
        "answer": "حجم نموذج المستندات PaddleOCR-VL-1.8 هو 0.9B ويُخرج Markdown أو JSON وفق ملف README. وبعد تنزيل ملفات النموذج يجري الاستدلال محليًا على المعالج أو على معالج رسومي مدعوم.",
        "bullets": [
          "مجاني ومفتوح المصدر برخصة Apache-2.0.",
          "أداة للمطورين تُستخدم من Python أو سطر الأوامر.",
          "يتطلب Python 3.9 أو أحدث ومحرك استدلال."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت PaddleOCR",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو PaddleOCR؟",
        "anchor": "what-is-paddleocr"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "طريقة تثبيت PaddleOCR محليًا",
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
        "label": "ماذا يفعل",
        "anchor": "key-features"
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
            "text": "PaddleOCR مجموعة أدوات تقرأ النص والجداول وتخطيط الصفحة من الصور والمستندات وتعيد ناتجًا منظمًا."
          },
          {
            "type": "plain-terms",
            "text": "تعطيه صورة ممسوحة أو ملف PDF فيعيد النص، ويمكن ترتيبه بصيغة Markdown أو JSON لبرنامج أو نموذج لغوي."
          }
        ],
        "items": [
          "الصيانة: [صدر](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0) الإصدار 3.8.0 في 3 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.",
          "النماذج الرئيسية: PP-OCR للتعرف على النص، وPaddleOCR-VL-1.8 وهو نموذج رؤية ولغة بحجم 0.9B للمستندات الكاملة.",
          "اللغات: أكثر من 100 وفق المشروع.",
          "الوكلاء: يتوفر خادم MCP رسمي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum أداة PaddleOCR عمليًا. تستند هذه المراجعة إلى المستودع والوثائق."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت PaddleOCR",
        "content": [
          "**اختر بين الخدمة السحابية والتثبيت المحلي، فكل منهما يعامل ملفاتك بطريقة مختلفة.**"
        ],
        "items": [
          "الموقع: يقوم paddleocr.com [بالتحويل](https://www.paddleocr.com) إلى Baidu AI Studio. المستندات المرسلة إليه تغادر جهازك.",
          "الإعداد: الحزمة الأساسية تغطي OCR البسيط، ويحتاج تحليل المستندات إلى الإضافة `doc-parser` إلى جانب [تثبيت محرك استدلال](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
          "العتاد: تبيّن [مصفوفة الدعم](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html) أن خدمة vLLM غير متاحة على معالجات x64 ولا Apple Silicon، وأن vLLM وSGLang وFastDeploy لا تعمل أصلًا على Windows.",
          "MCP: إلى جانب الاستدلال المحلي، يمكن [لخادم MCP](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html) استدعاء الواجهة الرسمية أو Baidu Qianfan، فتحقق من الوضع المختار."
        ]
      },
      "overview": {
        "id": "what-is-paddleocr",
        "title": "ما هو PaddleOCR؟",
        "content": [
          "**يحوّل PaddleOCR مستندات PDF والصور إلى نص وبيانات منظمة.** ويضم عدة مسارات: PP-OCR لقراءة النص، وPP-StructureV3 للتخطيط والجداول والإحداثيات، وPaddleOCR-VL الذي ينتج Markdown أو JSON بنموذج رؤية ولغة صغير.",
          "ويذكر المشروع أيضًا تحويل ملفات Word وExcel وPowerPoint إلى Markdown، وتصدير النتائج إلى DOCX، وحزمة تطوير للمتصفح، ويقول إن Dify وRAGFlow وCherry Studio تعتمد عليه."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**ثبّت الحزمة من PyPI ثم أضف محرك الاستدلال المناسب لعتادك كما يصف [دليل التثبيت](https://www.paddleocr.ai/latest/en/version3.x/installation.html).**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "حزمة Python",
            "كيفية الحصول عليه": "`python -m pip install paddleocr`"
          },
          {
            "الخيار": "كل الميزات",
            "كيفية الحصول عليه": "`python -m pip install \"paddleocr[all]\"`"
          },
          {
            "الخيار": "Docker لـ NVIDIA",
            "كيفية الحصول عليه": "صور موثقة لـ [PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)"
          },
          {
            "الخيار": "الموقع الرسمي",
            "كيفية الحصول عليه": "[paddleocr.com](https://www.paddleocr.com)"
          },
          {
            "الخيار": "الوثائق",
            "كيفية الحصول عليه": "[paddleocr.ai](https://www.paddleocr.ai/latest/en/version3.x/installation.html)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR), Apache-2.0"
          },
          {
            "الخيار": "السعر",
            "كيفية الحصول عليه": "أداة مجانية"
          }
        ],
        "note": "هذا إعداد للمطورين عبر الطرفية، ويوصى بشدة ببيئة افتراضية لـ PaddleOCR-VL."
      },
      "setup": {
        "id": "setup",
        "title": "طريقة تثبيت PaddleOCR محليًا",
        "content": [
          "**الترتيب وفق دليل التثبيت الرسمي ودليل PaddleOCR-VL.**"
        ],
        "numberedItems": [
          "أنشئ بيئة افتراضية بإصدار Python 3.9 أو أحدث.",
          "ثبّت محرك استدلال مثل PaddlePaddle أو Transformers وفق [دليل التثبيت](https://www.paddleocr.ai/latest/en/version3.x/installation.html).",
          "ثبّت الحزمة؛ وللمستندات الكاملة استخدم `python -m pip install \"paddleocr[doc-parser]\"`.",
          "شغّل التعرف على النص: `paddleocr ocr -i page.png`.",
          "حلّل مستندًا: `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**تتوقف المتطلبات على خط المعالجة والواجهة الخلفية.**"
        ],
        "items": [
          "**المعالج:** معالجات x64 وApple Silicon موثقة؛ ويستخدم مثال Apple Silicon الخيار `--device cpu`.",
          "**المعالج الرسومي:** ترد NVIDIA ومسرّعات أخرى في [جدول الدعم](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html).",
          "**صور Docker:** نحو 8 GB لصورة NVIDIA ونحو 10 GB للنسخة غير المتصلة.",
          "**خدمة vLLM:** غير متاحة على معالجات x64 ولا على Apple Silicon وفق الجدول."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "النموذج أو الواجهة",
          "الاستخدام",
          "مكان التشغيل"
        ],
        "rows": [
          {
            "النموذج أو الواجهة": "PP-OCRv6",
            "الاستخدام": "قراءة النص",
            "مكان التشغيل": "حاسوبك"
          },
          {
            "النموذج أو الواجهة": "PaddleOCR-VL-1.8 (0.9B)",
            "الاستخدام": "المستندات إلى Markdown / JSON",
            "مكان التشغيل": "حاسوبك"
          },
          {
            "النموذج أو الواجهة": "خادم MLX-VLM",
            "الاستخدام": "استدلال VL أسرع على Mac",
            "مكان التشغيل": "Apple Silicon"
          },
          {
            "النموذج أو الواجهة": "llama.cpp",
            "الاستخدام": "واجهة VL مدرجة",
            "مكان التشغيل": "حاسوبك"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ماذا يفعل",
        "content": [
          "**الإمكانات الموثقة تتجاوز بكثير قراءة أسطر النص.**"
        ],
        "items": [
          "**التعرف على النص:** يغطي PP-OCRv6 خمسين لغة بنموذج واحد وفق README.",
          "**تحليل المستندات:** الجداول والمعادلات والرسوم والأختام وترتيب القراءة بصيغة Markdown أو JSON.",
          "**الإحداثيات:** يعيد PP-StructureV3 مواضع النص وخلايا الجداول.",
          "**الدقة:** يعلن المطوّر 97.44% على OmniDocBench v1.6 لنموذج PaddleOCR-VL-1.8.",
          "**التكامل:** خادم MCP للمساعدات وخيارات لتقديم واجهة API خاصة بك."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**قراءة صورة:** `paddleocr ocr -i page.png`.",
          "**حفظ Markdown من مستند:** `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`.",
          "**من Python:** أنشئ `PaddleOCRVL(pipeline_version=\"v1.8\")` ثم استدعِ `save_to_markdown` أو `save_to_json` لكل نتيجة.",
          "**للمساعدات:** استخدم خادم MCP في الوضع المحلي لتبقى الملفات على جهازك."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**تشغيل نموذج VLM وحده.** يذكر [دليل PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html) أن نموذج 0.9B وحده ليس خط المعالجة الكامل الذي يحلل تخطيط الصفحة أيضًا.",
          "**التثبيت في بيئة مزدحمة.** تمنع البيئة الافتراضية النظيفة تعارض التبعيات ([الأسئلة الشائعة](https://www.paddleocr.ai/latest/en/FAQ.html)).",
          "**تنزيل بطيء أو فاشل للنماذج.** تقترح الأسئلة الشائعة ضبط `PADDLE_PDX_MODEL_SOURCE` على `BOS` أو تنزيل الملفات يدويًا.",
          "**نفاد ذاكرة المعالج الرسومي.** صغّر حجم الدفعة أو الصورة كما تشرح [الأسئلة الشائعة](https://www.paddleocr.ai/latest/en/FAQ.html)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**في الاستدلال المحلي تُعالَج المستندات على عتادك.** وتصف وثائق MCP هذا الوضع بأنه مناسب للعمل دون اتصال ولمتطلبات الخصوصية الصارمة. يُنزّل التشغيل الأول النماذج، وتتوفر صورة Docker للعمل دون إنترنت.",
          "أما الموقع والواجهة الرسمية فأمر مختلف: تذهب الملفات إلى تلك الخدمات. اقرأ شروطها قبل إرسال أي شيء سري."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**المطورون** الذين يبنون مسارات معالجة المستندات أو أنظمة الاسترجاع ويعملون بلغة Python.",
          "**الفرق التي تملك GPU من NVIDIA** وتحتاج تحليلًا كثيفًا على خوادمها.",
          "**لا يناسبك** إن أردت سحب ملف PDF إلى تطبيق والضغط على زر واحد."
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
            "ما هي": "محوّل مستندات من مشروع بدأ في IBM Research",
            "اختره عندما": "تريد مكتبة واحدة تعطي JSON ومربعات إحاطة"
          },
          {
            "الأداة": "[MinerU](/ar/power-local-llm/mineru-review)",
            "ما هي": "محلل يحوّل PDF إلى Markdown",
            "اختره عندما": "كانت ملفاتك غالبًا أبحاثًا بمعادلات"
          },
          {
            "الأداة": "[Marker](/ar/power-local-llm/marker-review)",
            "ما هي": "محوّل PDF إلى Markdown",
            "اختره عندما": "تريد أمر Python بسيطًا"
          }
        ],
        "note": "جرّب اثنين منها على صفحاتك وتحقق من رخصة كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يحتاج PaddleOCR إلى GPU؟",
            "a": "ليس بالضرورة: الاستدلال على معالج x64 موثق. أما خدمة vLLM فمدرجة لـ NVIDIA وبعض المسرّعات لا للمعالجات."
          },
          {
            "q": "هل يعمل على Mac؟",
            "a": "يذكر المشروع macOS، ويوجد دليل منفصل لـ PaddleOCR-VL على Apple Silicon."
          },
          {
            "q": "ما إصدار Python المطلوب؟",
            "a": "3.9 أو أحدث، ويوثق دليل PaddleOCR-VL الإصدارات 3.9 إلى 3.13 بوصفها متحققًا منها."
          },
          {
            "q": "هل يجوز استخدامه تجاريًا؟",
            "a": "المستودع برخصة Apache-2.0. تحقق أيضًا من رخصة كل نموذج تنزّله."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "PaddleOCR خيار قوي إن كنت تبرمج وتريد OCR وتحليل التخطيط على عتادك، خصوصًا مع GPU من NVIDIA. وهو أقل ملاءمة لمن يريد تطبيقًا جاهزًا. خطّط للمحرك والعتاد أولًا، ولا تخلط بين الخدمة السحابية على paddleocr.com والأداة المحلية."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[paddleocr.com](https://www.paddleocr.com)، العنوان الرسمي (يحوّل إلى Baidu AI Studio).",
          "[README](https://github.com/PaddlePaddle/PaddleOCR)، الميزات والأخبار.",
          "[Installation](https://www.paddleocr.ai/latest/en/version3.x/installation.html)، الوثائق الرسمية.",
          "[PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)، الاستخدام ومصفوفة العتاد.",
          "[MCP server](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html)، الوثائق.",
          "[v3.8.0](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0)، إصدار 3 ديسمبر 2026.",
          "[الأسئلة الشائعة](https://www.paddleocr.ai/latest/en/FAQ.html): مشكلات التثبيت والتنزيل والذاكرة.",
          "[دليل Apple Silicon](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL-Apple-Silicon.html): واجهة MLX-VLM."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Docling](/ar/power-local-llm/docling-review)، محوّل محلي آخر.",
          "[مراجعة MinerU](/ar/power-local-llm/mineru-review)، من PDF إلى Markdown.",
          "[مراجعة OpenDataLoader PDF](/ar/power-local-llm/opendataloader-pdf-review)، استخراج PDF لمسارات الذكاء الاصطناعي.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)"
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
    "title": "PaddleOCR 리뷰: 로컬 0.9B 모델로 PDF를 Markdown으로",
    "seoTitle": "PaddleOCR 리뷰: PDF를 로컬에서 Markdown으로",
    "intro": "PaddleOCR는 이미지와 PDF를 텍스트, Markdown, JSON으로 바꾸는 오픈소스 도구 모음입니다. [paddleocr.com](https://www.paddleocr.com)에 접속하면 Baidu AI Studio의 온라인 서비스로 연결되므로, 문서를 내 컴퓨터에 두려면 [Python 패키지](https://www.paddleocr.ai/latest/en/version3.x/installation.html)를 설치해야 합니다.",
    "metaDescription": "PaddleOCR는 로컬에서 돌리는 0.9B 모델로 PDF와 이미지를 Markdown이나 JSON으로 바꿉니다. 설치, 하드웨어, 흔한 실수, 대안을 정리했습니다.",
    "twitterDescription": "PaddleOCR 리뷰: 0.9B 모델로 PDF를 로컬에서 Markdown·JSON으로. Apache-2.0, 설치와 하드웨어.",
    "audience": "스캔과 PDF를 업로드하지 않고 읽고 싶고, PaddleOCR 로컬 설치에 무엇이 필요한지 알아야 하는 개발자와 기술 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "PaddleOCR 리뷰",
    "targetKeywords": [
      "paddleocr",
      "paddleocr 사용법",
      "paddleocr 로컬",
      "paddleocr 오프라인",
      "paddleocr vl",
      "paddleocr 설치"
    ],
    "current_models_mentioned": [
      "PaddleOCR-VL-1.8",
      "PP-OCRv6"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "Apple Silicon",
      "x64 CPU"
    ],
    "leadAnswerBlock": "**PaddleOCR는 내 컴퓨터에서 PDF와 이미지를 Markdown이나 JSON으로 바꾸며, 문서 전체에는 0.9B 비전 언어 모델인 PaddleOCR-VL-1.8을 씁니다.** Apache-2.0 도구 모음으로 Python과 명령줄에서 사용합니다. paddleocr.com은 호스팅 서비스로 연결되므로 로컬 사용은 별도의 설치입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "PaddleOCR를 써볼 이유는?",
        "answer": "README에 따르면 문서 모델 PaddleOCR-VL-1.8은 0.9B 크기이며 Markdown이나 JSON을 출력합니다. 모델 파일을 받은 뒤에는 CPU나 지원 GPU에서 로컬로 추론합니다.",
        "bullets": [
          "Apache-2.0 무료 오픈소스입니다.",
          "개발자용 도구로 Python이나 명령줄에서 사용합니다.",
          "Python 3.9 이상과 추론 엔진이 필요합니다."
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
        "label": "PaddleOCR 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "PaddleOCR란 무엇인가",
        "anchor": "what-is-paddleocr"
      },
      {
        "label": "다운로드 및 설치",
        "anchor": "get-it"
      },
      {
        "label": "PaddleOCR 로컬 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "주요 기능",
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
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "누구에게 맞는가",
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
        "label": "함께 읽기",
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
            "text": "PaddleOCR는 이미지와 문서에서 글자, 표, 레이아웃을 읽어 구조화된 결과를 냅니다."
          },
          {
            "type": "plain-terms",
            "text": "스캔이나 PDF를 넣으면 텍스트를 돌려주고, 프로그램이나 언어 모델이 쓸 Markdown·JSON으로도 정리합니다."
          }
        ],
        "items": [
          "유지보수: 3.8.0 버전이 2026년 12월 3일 [출시](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0)되어 방치 경고는 해당하지 않습니다.",
          "주요 모델: 문자 인식용 PP-OCR와 문서 전체를 다루는 0.9B 비전 언어 모델 PaddleOCR-VL-1.8.",
          "언어: 프로젝트는 100개 이상이라고 설명합니다.",
          "에이전트: 공식 MCP 서버가 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 PaddleOCR를 직접 테스트하지 않았습니다. 이 리뷰는 저장소와 문서를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "PaddleOCR 설치 전에 확인할 점",
        "content": [
          "**온라인 서비스와 로컬 설치는 파일 처리 방식이 다르므로 먼저 선택하십시오.**"
        ],
        "items": [
          "웹사이트: paddleocr.com은 Baidu AI Studio로 [연결](https://www.paddleocr.com)됩니다. 그곳에 보낸 문서는 내 컴퓨터를 벗어납니다.",
          "설치: 기본 패키지는 일반 OCR만 다루며, 문서 분석에는 `doc-parser` 추가 항목과 [추론 엔진 설치](https://www.paddleocr.ai/latest/en/version3.x/installation.html)가 필요합니다.",
          "하드웨어: [지원 표](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)에 따르면 vLLM 서빙은 x64 CPU와 Apple Silicon에서 지원되지 않고, vLLM·SGLang·FastDeploy는 Windows에서 기본 실행되지 않습니다.",
          "MCP: [MCP 서버](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html)는 로컬 추론 외에 공식 온라인 API나 Baidu Qianfan도 호출할 수 있으니 설정 모드를 확인하십시오."
        ]
      },
      "overview": {
        "id": "what-is-paddleocr",
        "title": "PaddleOCR란 무엇인가",
        "content": [
          "**PaddleOCR는 PDF 문서와 이미지를 텍스트와 구조화 데이터로 변환합니다.** 글자를 읽는 PP-OCR, 레이아웃·표·좌표를 다루는 PP-StructureV3, 소형 비전 언어 모델로 Markdown이나 JSON을 만드는 PaddleOCR-VL 등 여러 파이프라인이 있습니다.",
          "프로젝트는 Word·Excel·PowerPoint의 Markdown 변환, 결과의 DOCX 내보내기, 브라우저 SDK도 안내하며 Dify, RAGFlow, Cherry Studio가 이를 활용한다고 밝힙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드 및 설치",
        "content": [
          "**PyPI에서 설치한 뒤 [설치 안내](https://www.paddleocr.ai/latest/en/version3.x/installation.html)에 따라 하드웨어에 맞는 추론 엔진을 추가합니다.**"
        ],
        "columns": [
          "항목",
          "얻는 방법"
        ],
        "rows": [
          {
            "항목": "Python 패키지",
            "얻는 방법": "`python -m pip install paddleocr`"
          },
          {
            "항목": "전체 기능",
            "얻는 방법": "`python -m pip install \"paddleocr[all]\"`"
          },
          {
            "항목": "NVIDIA Docker",
            "얻는 방법": "[PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html) 이미지 제공"
          },
          {
            "항목": "웹사이트",
            "얻는 방법": "[paddleocr.com](https://www.paddleocr.com)"
          },
          {
            "항목": "문서",
            "얻는 방법": "[paddleocr.ai](https://www.paddleocr.ai/latest/en/version3.x/installation.html)"
          },
          {
            "항목": "소스 코드",
            "얻는 방법": "[PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR), Apache-2.0"
          },
          {
            "항목": "가격",
            "얻는 방법": "무료 도구"
          }
        ],
        "note": "터미널에서 하는 개발자용 설치이며 PaddleOCR-VL에는 가상 환경이 강력히 권장됩니다."
      },
      "setup": {
        "id": "setup",
        "title": "PaddleOCR 로컬 설치 방법",
        "content": [
          "**순서는 공식 설치 안내서와 PaddleOCR-VL 안내서를 따릅니다.**"
        ],
        "numberedItems": [
          "Python 3.9 이상으로 가상 환경을 만듭니다.",
          "[설치 안내서](https://www.paddleocr.ai/latest/en/version3.x/installation.html)에 따라 PaddlePaddle이나 Transformers 같은 추론 엔진을 설치합니다.",
          "패키지를 설치합니다. 문서 전체를 다루려면 `python -m pip install \"paddleocr[doc-parser]\"`를 실행합니다.",
          "글자 인식을 실행합니다: `paddleocr ocr -i page.png`.",
          "문서를 분석합니다: `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구사항",
        "content": [
          "**필요한 환경은 파이프라인과 백엔드에 따라 다릅니다.**"
        ],
        "items": [
          "**CPU:** x64 프로세서와 Apple Silicon이 문서에 나옵니다. Apple Silicon 예시는 `--device cpu`를 사용합니다.",
          "**GPU:** NVIDIA와 다른 가속기는 [지원표](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)에 있습니다.",
          "**Docker 이미지:** NVIDIA용 약 8GB, 오프라인 버전 약 10GB.",
          "**vLLM 서빙:** 지원표상 x64 CPU와 Apple Silicon에서는 쓸 수 없습니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "모델 또는 백엔드",
          "용도",
          "실행 위치"
        ],
        "rows": [
          {
            "모델 또는 백엔드": "PP-OCRv6",
            "용도": "글자 읽기",
            "실행 위치": "내 컴퓨터"
          },
          {
            "모델 또는 백엔드": "PaddleOCR-VL-1.8 (0.9B)",
            "용도": "문서를 Markdown / JSON으로",
            "실행 위치": "내 컴퓨터"
          },
          {
            "모델 또는 백엔드": "MLX-VLM 서버",
            "용도": "Mac에서 VL 추론 가속",
            "실행 위치": "Apple Silicon"
          },
          {
            "모델 또는 백엔드": "llama.cpp",
            "용도": "지원 목록의 VL 백엔드",
            "실행 위치": "내 컴퓨터"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**문서화된 기능은 글줄 인식을 훨씬 넘어섭니다.**"
        ],
        "items": [
          "**문자 인식:** README에 따르면 PP-OCRv6는 한 모델로 50개 언어를 지원합니다.",
          "**문서 분석:** 표, 수식, 차트, 도장, 읽기 순서를 Markdown이나 JSON으로 출력.",
          "**좌표:** PP-StructureV3는 글자와 표 셀 위치를 돌려줍니다.",
          "**정확도:** 개발사는 PaddleOCR-VL-1.8이 OmniDocBench v1.6에서 97.44%라고 밝힙니다.",
          "**연동:** 어시스턴트용 MCP 서버와 자체 API 서빙 방법."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**이미지 한 장 읽기:** `paddleocr ocr -i page.png`.",
          "**문서의 Markdown 저장:** `paddleocr doc_parser -i page.png --pipeline_version v1.8 --save_path ./output`.",
          "**Python에서:** `PaddleOCRVL(pipeline_version=\"v1.8\")`을 만들고 결과마다 `save_to_markdown`이나 `save_to_json`을 호출합니다.",
          "**어시스턴트 연동:** MCP 서버를 로컬 모드로 쓰면 파일이 내 컴퓨터에 남습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**VLM만 실행하기.** [PaddleOCR-VL 안내서](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html)에 따르면 0.9B 모델만으로는 레이아웃 분석까지 하는 전체 파이프라인이 아닙니다.",
          "**복잡한 환경에 설치하기.** 깨끗한 가상 환경을 쓰면 의존성 충돌을 피할 수 있습니다([FAQ](https://www.paddleocr.ai/latest/en/FAQ.html)).",
          "**모델 다운로드가 느리거나 실패.** FAQ는 `PADDLE_PDX_MODEL_SOURCE`를 `BOS`로 설정하거나 직접 내려받으라고 안내합니다.",
          "**GPU 메모리 부족.** [FAQ](https://www.paddleocr.ai/latest/en/FAQ.html)처럼 배치 크기나 이미지 크기를 줄입니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**로컬 추론에서는 문서가 내 하드웨어에서 처리됩니다.** MCP 문서는 이 방식이 오프라인 사용과 엄격한 개인정보 요건에 적합하다고 설명합니다. 첫 실행에서 모델을 내려받으며, 인터넷이 없는 장비용 오프라인 Docker 이미지가 안내되어 있습니다.",
          "웹사이트와 공식 API는 다릅니다. 파일이 해당 서비스로 전송되니 기밀 자료를 보내기 전에 약관을 확인하십시오."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 맞는가",
        "items": [
          "**Python을 다루는 개발자**로 문서 처리나 검색 시스템을 만드는 분.",
          "**NVIDIA GPU가 있는 팀**으로 자체 서버에서 대량 분석이 필요한 경우.",
          "**맞지 않는 경우:** PDF를 앱에 끌어놓고 버튼 하나만 누르고 싶은 분."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "어떤 도구인가",
          "이럴 때 선택"
        ],
        "rows": [
          {
            "도구": "[Docling](/ko/power-local-llm/docling-review)",
            "어떤 도구인가": "IBM Research에서 시작된 프로젝트의 문서 변환 도구",
            "이럴 때 선택": "JSON과 경계 상자를 한 라이브러리로 원할 때"
          },
          {
            "도구": "[MinerU](/ko/power-local-llm/mineru-review)",
            "어떤 도구인가": "PDF를 Markdown으로 바꾸는 분석기",
            "이럴 때 선택": "수식이 있는 학술 PDF가 주 대상일 때"
          },
          {
            "도구": "[Marker](/ko/power-local-llm/marker-review)",
            "어떤 도구인가": "PDF를 Markdown으로 변환하는 도구",
            "이럴 때 선택": "간단한 Python 명령을 원할 때"
          }
        ],
        "note": "직접 문서로 두 가지를 시험하고 각 프로젝트의 라이선스를 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "GPU가 꼭 필요합니까?",
            "a": "아닙니다. x64 CPU 추론이 문서화되어 있습니다. vLLM 서빙은 NVIDIA 등 일부 가속기용이며 CPU는 제외됩니다."
          },
          {
            "q": "Mac에서 실행됩니까?",
            "a": "프로젝트는 macOS를 명시하며 Apple Silicon용 PaddleOCR-VL 안내가 따로 있습니다."
          },
          {
            "q": "어떤 Python 버전이 필요합니까?",
            "a": "3.9 이상이며, PaddleOCR-VL 안내는 3.9에서 3.13까지를 검증 범위로 적고 있습니다."
          },
          {
            "q": "상업적으로 사용할 수 있습니까?",
            "a": "저장소는 Apache-2.0입니다. 내려받는 각 모델의 라이선스도 확인하십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "코드를 작성할 수 있고 OCR과 레이아웃 분석을 자체 하드웨어에서 하려는 분, 특히 NVIDIA GPU가 있다면 유력한 선택입니다. 완성된 앱을 찾는 분에게는 덜 맞습니다. 먼저 엔진과 하드웨어를 정하고, paddleocr.com의 온라인 서비스와 로컬 도구를 혼동하지 마십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[paddleocr.com](https://www.paddleocr.com), 공식 주소(Baidu AI Studio로 연결).",
          "[README](https://github.com/PaddlePaddle/PaddleOCR), 기능과 소식.",
          "[Installation](https://www.paddleocr.ai/latest/en/version3.x/installation.html), 공식 문서.",
          "[PaddleOCR-VL](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL.html), 사용법과 하드웨어 표.",
          "[MCP server](https://www.paddleocr.ai/latest/en/version3.x/integrations/mcp_server.html) 문서.",
          "[v3.8.0](https://github.com/PaddlePaddle/PaddleOCR/releases/tag/v3.8.0), 2026년 12월 3일 릴리스.",
          "[FAQ](https://www.paddleocr.ai/latest/en/FAQ.html): 설치, 다운로드, 메모리 문제.",
          "[Apple Silicon 안내서](https://www.paddleocr.ai/latest/en/version3.x/pipeline_usage/PaddleOCR-VL-Apple-Silicon.html): MLX-VLM 백엔드."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Docling 리뷰](/ko/power-local-llm/docling-review), 또 다른 로컬 변환 도구.",
          "[MinerU 리뷰](/ko/power-local-llm/mineru-review), PDF를 Markdown으로.",
          "[OpenDataLoader PDF 리뷰](/ko/power-local-llm/opendataloader-pdf-review), AI 파이프라인용 PDF 추출.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory)"
        ]
      }
    }
  }
}
