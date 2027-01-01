// Orange Data Mining Review: visual machine learning on your own computer
// Slug: orange-data-mining-review
// Sources (read 2026-12-25, no hands-on testing): orangedatamining.com (home, download, faq, license, privacy), orange3,
// orange3-text 1.18.x and orange3-imageanalytics 0.14.0 (release notes and source), issue #7371.
// Orange 3.41.0 (2026-11-08), last substantive commit 2026-12-14. No prices.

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
    "theme": "Overview & Reference",
    "originalSource": "https://orangedatamining.com",
    "nugget": {
      "angle": "machine learning without code",
      "fact": "Orange is open-source machine learning and data visualisation software where you place widgets on a canvas and connect them, no coding needed, developed at the University of Ljubljana.",
      "sourceUrl": "https://orangedatamining.com",
      "readDate": "2027-01-01"
    },
    "title": "Orange Data Mining Review: Machine Learning Without Code",
    "seoTitle": "Orange Data Mining Review: Machine Learning Without Code",
    "intro": "Orange Data Mining is a free desktop toolbox from the University of Ljubljana for machine learning and data visualisation: you connect widgets instead of writing code.",
    "metaDescription": "Orange Data Mining is worth it for learning machine learning: free, no code, from the University of Ljubljana, with many embeddings computed locally.",
    "twitterDescription": "Orange Data Mining is worth it for learning machine learning: free, no code, from the University of Ljubljana, with many embeddings computed locally.",
    "audience": "Students, teachers and researchers who want to know what Orange runs on their own computer and which features send data elsewhere.",
    "readTime": "6 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "orange data mining review",
    "targetKeywords": [
      "orange data mining review",
      "orange data mining offline",
      "orange3 privacy",
      "orange text mining local",
      "orange image embedding",
      "no code machine learning tool"
    ],
    "current_models_mentioned": [
      "Qwen3 Embedding",
      "Harrier",
      "MiniLM"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Orange lets you build machine learning workflows by connecting blocks, with no code, and it is free software from the University of Ljubljana.** Classic models train on your own computer, and recent Text and Image Analytics add-ons compute many embeddings there too.",
    "quickAnswerTop": {
      "en": {
        "question": "Is Orange Data Mining worth it?",
        "answer": "Yes if you want to learn or explore machine learning without programming: you place widgets on a canvas and see the results as tables and plots. It works mostly offline; some embedding and text widgets send data to a server.",
        "bullets": [
          "Installers for Windows and macOS; conda or pip for Linux.",
          "Extra features come as add-ons from Options, then Add-ons.",
          "Models for local embedding are downloaded the first time you use them."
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
        "label": "What Is Orange Data Mining?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Orange",
        "anchor": "setup"
      },
      {
        "label": "Running It With Local AI",
        "anchor": "local-ai-setup"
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
            "text": "Orange is a free visual tool for machine learning that mostly runs on your computer, with a few server-based widgets."
          },
          {
            "type": "plain-terms",
            "text": "You drag blocks onto a canvas and join them to load data, train models and draw charts. It is not a chatbot."
          }
        ],
        "items": [
          "Version 3.41.0 was released on 8 November 2026; the latest code change we checked is from 14 December 2026.",
          "Local AI: the Text and Image Analytics add-ons released on 22 December 2026 compute many embeddings on your machine.",
          "Care needed: some widgets and image embedders still send data to [api.garaza.io](https://github.com/biolab/orange3-imageanalytics/blob/master/orangecontrib/imageanalytics/image_embedder.py).",
          "Maker: Bioinformatics Laboratory, University of Ljubljana, Slovenia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Which widgets use a server comes from reading the add-on source code on 25 December 2026, not from running the software or watching its network traffic."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Image embedders that are not local.** In the source, VGG-16, VGG-19, Painters, DeepLoc, openface and the non-local Inception v3 entry send images to a server. SqueezeNet and the new \"local\" embedders run on your computer.",
          "**Text widgets.** Document Embedding now runs locally, but Semantic Viewer, mBERT keyword extraction and the SBERT similarity in Score Documents still call a server.",
          "**Windows Smart App Control** can block the program. The download page advises turning it off; that also lowers protection for other software, so decide with care ([issue #7371](https://github.com/biolab/orange3/issues/7371)).",
          "**Usage statistics** are sent only if you switch them on; the setting is off by default in the [source code](https://github.com/biolab/orange3/blob/master/Orange/canvas/__main__.py)."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "What Is Orange Data Mining?",
        "content": [
          "**Orange is a visual programming toolbox for data mining: you place widgets on a canvas, connect them and inspect the results as tables and plots.** It covers classic methods such as decision trees, clustering and projections, and can be scripted in Python.",
          "It is developed by the Bioinformatics Laboratory of the University of Ljubljana with an open-source community. The current version is [3.41.0](https://github.com/biolab/orange3/releases/tag/3.41.0) from 8 November 2026 and the latest substantive code change we found is dated 14 December 2026, so no stale-project warning applies."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Orange is free. Windows and macOS have installers; Linux users install with conda or pip.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "Installer or portable zip from [orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "Option": "macOS",
            "How to get it": ".dmg for Apple silicon or Intel: [orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "Option": "Linux",
            "How to get it": "conda install orange3, or pip"
          },
          {
            "Option": "Website",
            "How to get it": "[orangedatamining.com](https://orangedatamining.com)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[orangedatamining.com/privacy](https://orangedatamining.com/privacy/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/biolab/orange3](https://github.com/biolab/orange3) (GPL-3.0 or later)"
          }
        ],
        "note": "The privacy policy covers the website; we found no separate policy for the server used by some widgets."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Orange",
        "content": [
          "**Installers cover Windows and macOS; Linux uses conda or pip.**"
        ],
        "numberedItems": [
          "Download the installer or portable zip for Windows, or the `.dmg` for your Mac chip, from the [download page](https://orangedatamining.com/download/).",
          "Install and open Orange.",
          "Open Options, then Add-ons, and install what you need, such as Text or Image Analytics.",
          "Drag a File widget onto the canvas and load an Excel, CSV or tab-delimited file.",
          "Connect further widgets to explore, model and chart the data."
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "Running It With Local AI",
        "content": [
          "**Orange trains its machine learning models on your computer; it is not a client for chat models.** The local AI part is mainly embeddings, which turn texts or images into numbers you can cluster or classify.",
          "The Text add-on lists Harrier 270M as default, plus models such as MiniLM, E5 Small, BGE-M3 and Qwen3 0.6B, downloaded from Hugging Face on first use. Image Analytics uses ONNX Runtime with InceptionNeXt, ConvNeXt, ResNet and Inception embedders. The older FAQ sentence about embedding widgets sending data was written in general terms, so check the selected embedder rather than rely on it."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**First look at a table:** File, then Data Table and Box Plot.",
          "**Classification:** connect a decision tree learner to your data and evaluate it.",
          "**Grouping:** hierarchical clustering, MDS or t-SNE to see which rows are alike."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Orange does not start on Windows.** The [download page](https://orangedatamining.com/download/) names Smart App Control as a possible cause ([issue #7371](https://github.com/biolab/orange3/issues/7371)).",
          "**Add-on install fails.** The [FAQ](https://orangedatamining.com/faq/) suggests the latest version, or installing with conda or pip in a terminal.",
          "**Add-on manager shows no connection.** This is a [user report](https://github.com/biolab/orange3/issues/6744).",
          "**Loading confidential text into a server widget.** Check the list under Before You Install first."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Students and teachers** learning machine learning without code.",
          "**Researchers** who want quick exploration of tables, texts or images.",
          "**Privacy-minded users** who pick local embedders and leave server widgets out for sensitive data."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[ilastik](/power-local-llm/ilastik-review)",
            "Platforms": "Mac, Windows, Linux",
            "License": "GPL-2.0+",
            "Key difference": "Trains a classifier from your brush strokes on images"
          },
          {
            "App": "[FiftyOne](/power-local-llm/fiftyone-review)",
            "Platforms": "Mac, Windows, Linux",
            "License": "Apache-2.0",
            "Key difference": "Curates and evaluates computer vision datasets"
          },
          {
            "App": "[dux](/power-local-llm/dux-review)",
            "Platforms": "Mac, Windows",
            "License": "MIT",
            "Key difference": "Ask questions about data files with a local model"
          }
        ],
        "note": "These tools solve neighbouring problems rather than the same one."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Orange free?",
            "a": "Yes. It is free software under the GNU GPL, version 3 or later."
          },
          {
            "q": "Can I use it from Python?",
            "a": "Yes. The website links scripting documentation for the Orange data mining library."
          },
          {
            "q": "Can it read Excel and CSV files?",
            "a": "The FAQ says core Orange reads Excel, comma- and tab-delimited files."
          },
          {
            "q": "Is Orange an AI chatbot?",
            "a": "No. It is a data analysis toolbox; it has no chat window for a language model in the core program."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Orange suits people who want to learn or explore machine learning on their own computer by connecting blocks. Its recent add-ons moved a lot of embedding work onto your machine, which helps privacy, yet a few widgets still use a server, so check them before loading confidential data."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[orangedatamining.com](https://orangedatamining.com) — product description, read 25 December 2026.",
          "[Orange FAQ](https://orangedatamining.com/faq/) — offline use and the server exception.",
          "[Orange download page](https://orangedatamining.com/download/) — installers and Smart App Control advice.",
          "[Text add-on 1.18.0 release](https://github.com/biolab/orange3-text/releases/tag/1.18.0) — local embedding announcement.",
          "[Image Analytics 0.14.0 release](https://github.com/biolab/orange3-imageanalytics/releases/tag/0.14.0) — local embedding announcement.",
          "[Text add-on source](https://github.com/biolab/orange3-text) / [Image Analytics source](https://github.com/biolab/orange3-imageanalytics) — which widgets call a server, read 25 December 2026.",
          "[Issue #7371](https://github.com/biolab/orange3/issues/7371) — user report and maintainer replies on Smart App Control.",
          "[Orange license page](https://orangedatamining.com/license/) — GPL 3.0, University of Ljubljana."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[ilastik Review](/power-local-llm/ilastik-review) — interactive image analysis.",
          "[FiftyOne Review](/power-local-llm/fiftyone-review) — dataset curation for computer vision.",
          "[dux Review](/power-local-llm/dux-review) — local AI answers about data files.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "Orange Data Mining Review: Machine Learning Without Code",
      "description": "Orange Data Mining is worth it for learning machine learning: free, no code, from the University of Ljubljana, with many embeddings computed locally.",
      "url": "https://www.promptquorum.com/power-local-llm/orange-data-mining-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Students, teachers and researchers who want to know what Orange runs on their own computer and which features send data elsewhere."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Orange Data Mining"
        },
        {
          "@type": "Thing",
          "name": "machine learning"
        },
        {
          "@type": "Thing",
          "name": "data mining"
        },
        {
          "@type": "Thing",
          "name": "local AI"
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
        "@id": "https://www.promptquorum.com/power-local-llm/orange-data-mining-review"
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
          "name": "Orange Data Mining Review: Machine Learning Without Code",
          "item": "https://www.promptquorum.com/power-local-llm/orange-data-mining-review"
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
    "theme": "Overview & Reference",
    "title": "Orange Data Mining Review: Machine Learning ohne Code",
    "seoTitle": "Orange Data Mining Review: Machine Learning ohne Code",
    "intro": "Orange Data Mining ist ein kostenloser Desktop-Werkzeugkasten der Universität Ljubljana für maschinelles Lernen und Datenvisualisierung: Sie verbinden Widgets, statt Code zu schreiben.",
    "metaDescription": "Orange Data Mining lohnt sich zum Lernen von maschinellem Lernen: kostenlos, ohne Code, von der Universität Ljubljana, viele Embeddings lokal.",
    "twitterDescription": "Orange Data Mining lohnt sich zum Lernen von maschinellem Lernen: kostenlos, ohne Code, von der Universität Ljubljana, viele Embeddings lokal.",
    "audience": "Studierende, Lehrende und Forschende, die wissen wollen, was Orange auf dem eigenen Rechner ausführt und welche Funktionen Daten weitergeben.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "orange data mining test",
    "targetKeywords": [
      "orange data mining test",
      "orange data mining offline",
      "orange3 datenschutz",
      "orange text mining lokal",
      "orange bild embedding",
      "machine learning ohne code"
    ],
    "current_models_mentioned": [
      "Qwen3 Embedding",
      "Harrier",
      "MiniLM"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mit Orange bauen Sie Machine-Learning-Abläufe durch Verbinden von Bausteinen, ohne Code, und die Software der Universität Ljubljana ist frei und kostenlos.** Klassische Modelle werden auf Ihrem Rechner trainiert, und neuere Text- und Image-Analytics-Add-ons berechnen dort auch viele Embeddings.",
    "quickAnswerTop": {
      "de": {
        "question": "Lohnt sich Orange Data Mining?",
        "answer": "Ja, wenn Sie maschinelles Lernen ohne Programmieren lernen oder erkunden wollen: Sie setzen Widgets auf eine Fläche und sehen Ergebnisse als Tabellen und Diagramme. Es arbeitet überwiegend offline; einige Embedding- und Text-Widgets senden Daten an einen Server.",
        "bullets": [
          "Installationsprogramme für Windows und macOS; unter Linux conda oder pip.",
          "Zusatzfunktionen kommen als Add-ons über Options, dann Add-ons.",
          "Modelle für lokale Embeddings werden bei der ersten Nutzung heruntergeladen."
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
        "label": "Was ist Orange Data Mining?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Orange einrichten",
        "anchor": "setup"
      },
      {
        "label": "Betrieb mit lokaler KI",
        "anchor": "local-ai-setup"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Orange ist ein kostenloses visuelles Werkzeug für maschinelles Lernen, das meist auf Ihrem Rechner läuft, mit einigen serverbasierten Widgets."
          },
          {
            "type": "plain-terms",
            "text": "Sie ziehen Bausteine auf eine Fläche und verbinden sie, um Daten zu laden, Modelle zu trainieren und Diagramme zu zeichnen. Ein Chatbot ist es nicht."
          }
        ],
        "items": [
          "Version 3.41.0 erschien am 8. November 2026; die letzte geprüfte Codeänderung stammt vom 14. Dezember 2026.",
          "Lokale KI: Die am 22. Dezember 2026 veröffentlichten Add-ons für Text und Bilder berechnen viele Embeddings auf Ihrem Gerät.",
          "Vorsicht: Einige Widgets und Bild-Embedder senden weiterhin Daten an [api.garaza.io](https://github.com/biolab/orange3-imageanalytics/blob/master/orangecontrib/imageanalytics/image_embedder.py).",
          "Anbieter: Bioinformatics Laboratory der Universität Ljubljana, Slowenien."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Welche Widgets einen Server nutzen, stammt aus dem Lesen des Add-on-Quellcodes am 25. Dezember 2026, nicht aus einem Programmlauf oder einer Netzwerkanalyse."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Nicht lokale Bild-Embedder.** Im Quellcode senden VGG-16, VGG-19, Painters, DeepLoc, openface und der nicht lokale Eintrag Inception v3 Bilder an einen Server. SqueezeNet und die neuen „local“-Embedder laufen auf Ihrem Rechner.",
          "**Text-Widgets.** Document Embedding läuft inzwischen lokal, doch Semantic Viewer, die mBERT-Schlagwortextraktion und die SBERT-Ähnlichkeit in Score Documents rufen weiterhin einen Server auf.",
          "**Windows Smart App Control** kann das Programm blockieren. Die Downloadseite rät zum Abschalten; das schwächt auch den Schutz für andere Software, entscheiden Sie also mit Bedacht ([Issue #7371](https://github.com/biolab/orange3/issues/7371)).",
          "**Nutzungsstatistiken** werden nur gesendet, wenn Sie sie einschalten; laut [Quellcode](https://github.com/biolab/orange3/blob/master/Orange/canvas/__main__.py) ist die Einstellung standardmäßig aus."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist Orange Data Mining?",
        "content": [
          "**Orange ist ein Werkzeugkasten für visuelle Programmierung im Data Mining: Sie platzieren Widgets auf einer Fläche, verbinden sie und prüfen die Ergebnisse als Tabellen und Diagramme.** Es deckt klassische Verfahren wie Entscheidungsbäume, Clustering und Projektionen ab und lässt sich mit Python skripten.",
          "Entwickelt wird es vom Bioinformatics Laboratory der Universität Ljubljana mit einer Open-Source-Gemeinschaft. Aktuell ist Version [3.41.0](https://github.com/biolab/orange3/releases/tag/3.41.0) vom 8. November 2026; die jüngste inhaltliche Codeänderung, die wir fanden, datiert vom 14. Dezember 2026, ein Veraltungshinweis ist nicht nötig."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Orange ist kostenlos. Für Windows und macOS gibt es Installationsprogramme; unter Linux installieren Sie mit conda oder pip.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Windows",
            "So erhalten Sie es": "Installer oder portables ZIP: [orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "Option": "macOS",
            "So erhalten Sie es": ".dmg für Apple Silicon oder Intel: [orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "Option": "Linux",
            "So erhalten Sie es": "conda install orange3 oder pip"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[orangedatamining.com](https://orangedatamining.com)"
          },
          {
            "Option": "Datenschutz",
            "So erhalten Sie es": "[orangedatamining.com/privacy](https://orangedatamining.com/privacy/)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[github.com/biolab/orange3](https://github.com/biolab/orange3) (GPL-3.0 oder neuer)"
          }
        ],
        "note": "Die Datenschutzerklärung betrifft die Website; eine eigene für den Server einiger Widgets fanden wir nicht."
      },
      "setup": {
        "id": "setup",
        "title": "Orange einrichten",
        "content": [
          "**Für Windows und macOS gibt es Installer, unter Linux conda oder pip.**"
        ],
        "numberedItems": [
          "Installer oder portables ZIP für Windows bzw. das passende `.dmg` für Ihren Mac-Chip von der [Download-Seite](https://orangedatamining.com/download/) laden.",
          "Installieren und Orange öffnen.",
          "Unter Options, dann Add-ons, Benötigtes wie Text oder Image Analytics installieren.",
          "Das File-Widget auf die Fläche ziehen und eine Excel-, CSV- oder Tab-Datei laden.",
          "Weitere Widgets verbinden, um Daten zu erkunden, zu modellieren und darzustellen."
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "Betrieb mit lokaler KI",
        "content": [
          "**Orange trainiert seine Modelle für maschinelles Lernen auf Ihrem Rechner; es ist kein Client für Chat-Modelle.** Der Teil mit lokaler KI sind vor allem Embeddings, die Texte oder Bilder in Zahlen umwandeln, die Sie clustern oder klassifizieren können.",
          "Das Text-Add-on nennt Harrier 270M als Standard, dazu Modelle wie MiniLM, E5 Small, BGE-M3 und Qwen3 0.6B, die bei der ersten Nutzung von Hugging Face geladen werden. Image Analytics nutzt ONNX Runtime mit InceptionNeXt-, ConvNeXt-, ResNet- und Inception-Embeddern. Der ältere FAQ-Satz über sendende Embedding-Widgets ist allgemein formuliert; prüfen Sie daher den gewählten Embedder."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Erster Blick auf eine Tabelle:** File, dann Data Table und Box Plot.",
          "**Klassifikation:** einen Entscheidungsbaum-Lerner mit den Daten verbinden und bewerten.",
          "**Gruppieren:** hierarchisches Clustering, MDS oder t-SNE zeigen ähnliche Zeilen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Orange startet unter Windows nicht.** Die [Download-Seite](https://orangedatamining.com/download/) nennt Smart App Control als mögliche Ursache ([Issue #7371](https://github.com/biolab/orange3/issues/7371)).",
          "**Add-on lässt sich nicht installieren.** Die [FAQ](https://orangedatamining.com/faq/) rät zur neuesten Version oder zu conda bzw. pip im Terminal.",
          "**Add-on-Manager meldet keine Verbindung.** Das ist ein [Nutzerbericht](https://github.com/biolab/orange3/issues/6744).",
          "**Vertrauliche Texte in ein Server-Widget laden.** Prüfen Sie zuerst die Liste unter „Vor der Installation“."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Studierende und Lehrende**, die maschinelles Lernen ohne Code lernen.",
          "**Forschende**, die Tabellen, Texte oder Bilder schnell erkunden wollen.",
          "**Datenschutzbewusste**, die lokale Embedder wählen und Server-Widgets bei sensiblen Daten weglassen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[ilastik](/de/power-local-llm/ilastik-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz": "GPL-2.0+",
            "Wichtigster Unterschied": "Trainiert einen Klassifikator aus Ihren Markierungen in Bildern"
          },
          {
            "App": "[FiftyOne](/de/power-local-llm/fiftyone-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Pflegt und bewertet Datensätze für Computer Vision"
          },
          {
            "App": "[dux](/de/power-local-llm/dux-review)",
            "Plattformen": "Mac, Windows",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Fragen zu Datendateien mit lokalem Modell"
          }
        ],
        "note": "Diese Werkzeuge lösen verwandte, nicht dieselben Aufgaben."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Orange kostenlos?",
            "a": "Ja. Es ist freie Software unter der GNU GPL, Version 3 oder neuer."
          },
          {
            "q": "Kann ich es aus Python nutzen?",
            "a": "Ja. Die Website verlinkt die Skript-Dokumentation der Orange-Data-Mining-Bibliothek."
          },
          {
            "q": "Liest es Excel- und CSV-Dateien?",
            "a": "Laut FAQ liest das Kernprogramm Excel-, komma- und tabulatorgetrennte Dateien."
          },
          {
            "q": "Ist Orange ein KI-Chatbot?",
            "a": "Nein. Es ist ein Werkzeug zur Datenanalyse ohne Chatfenster für ein Sprachmodell im Kernprogramm."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Orange passt zu allen, die maschinelles Lernen auf dem eigenen Rechner durch Verbinden von Bausteinen lernen oder erkunden wollen. Die neuen Add-ons haben viel Embedding-Arbeit auf Ihr Gerät verlagert, was dem Datenschutz hilft, doch einige Widgets nutzen weiter einen Server: Prüfen Sie diese vor vertraulichen Daten."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[orangedatamining.com](https://orangedatamining.com) — Produktbeschreibung, gelesen am 25. Dezember 2026.",
          "[Orange FAQ](https://orangedatamining.com/faq/) — Offline-Nutzung und Server-Ausnahme.",
          "[Orange download page](https://orangedatamining.com/download/) — Installer und Hinweis zu Smart App Control.",
          "[Text add-on 1.18.0 release](https://github.com/biolab/orange3-text/releases/tag/1.18.0) — Ankündigung lokaler Embeddings.",
          "[Image Analytics 0.14.0 release](https://github.com/biolab/orange3-imageanalytics/releases/tag/0.14.0) — Ankündigung lokaler Embeddings.",
          "[Text add-on source](https://github.com/biolab/orange3-text) / [Image Analytics source](https://github.com/biolab/orange3-imageanalytics) — welche Widgets einen Server aufrufen, gelesen am 25. Dezember 2026.",
          "[Issue #7371](https://github.com/biolab/orange3/issues/7371) — Nutzerbericht und Antworten der Betreuer zu Smart App Control.",
          "[Orange license page](https://orangedatamining.com/license/) — GPL 3.0, University of Ljubljana."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[ilastik Review](/de/power-local-llm/ilastik-review) — interaktive Bildanalyse.",
          "[FiftyOne Review](/de/power-local-llm/fiftyone-review) — Datensatzpflege für Computer Vision.",
          "[dux Review](/de/power-local-llm/dux-review) — Antworten lokaler KI zu Datendateien.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "Orange Data Mining Review: Machine Learning ohne Code",
      "description": "Orange Data Mining lohnt sich zum Lernen von maschinellem Lernen: kostenlos, ohne Code, von der Universität Ljubljana, viele Embeddings lokal.",
      "url": "https://www.promptquorum.com/de/power-local-llm/orange-data-mining-review",
      "inLanguage": "de",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Studierende, Lehrende und Forschende, die wissen wollen, was Orange auf dem eigenen Rechner ausführt und welche Funktionen Daten weitergeben."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Orange Data Mining"
        },
        {
          "@type": "Thing",
          "name": "machine learning"
        },
        {
          "@type": "Thing",
          "name": "data mining"
        },
        {
          "@type": "Thing",
          "name": "local AI"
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
        "@id": "https://www.promptquorum.com/de/power-local-llm/orange-data-mining-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Startseite",
          "item": "https://www.promptquorum.com/de"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/de/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Orange Data Mining Review: Machine Learning ohne Code",
          "item": "https://www.promptquorum.com/de/power-local-llm/orange-data-mining-review"
        }
      ]
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Orange Data Mining Review : machine learning sans code",
    "seoTitle": "Orange Data Mining Review : machine learning sans code",
    "intro": "Orange Data Mining est une boîte à outils de bureau gratuite de l’université de Ljubljana pour l’apprentissage automatique et la visualisation : on relie des widgets au lieu d’écrire du code.",
    "metaDescription": "Orange Data Mining vaut le détour pour apprendre le machine learning : gratuit, sans code, de l’université de Ljubljana, avec beaucoup d’embeddings locaux.",
    "twitterDescription": "Orange Data Mining vaut le détour pour apprendre le machine learning : gratuit, sans code, de l’université de Ljubljana, avec beaucoup d’embeddings locaux.",
    "audience": "Étudiants, enseignants et chercheurs voulant savoir ce qu’Orange exécute sur leur ordinateur et quelles fonctions envoient des données ailleurs.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis orange data mining",
    "targetKeywords": [
      "avis orange data mining",
      "orange data mining hors ligne",
      "orange3 confidentialité",
      "orange text mining local",
      "orange embedding d’images",
      "machine learning sans code"
    ],
    "current_models_mentioned": [
      "Qwen3 Embedding",
      "Harrier",
      "MiniLM"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Orange permet de construire des chaînes de machine learning en reliant des blocs, sans code, et ce logiciel libre de l’université de Ljubljana est gratuit.** Les modèles classiques s’entraînent sur votre ordinateur, et les extensions Text et Image Analytics récentes y calculent aussi de nombreux embeddings.",
    "quickAnswerTop": {
      "fr": {
        "question": "Orange Data Mining vaut-il le coup ?",
        "answer": "Oui pour apprendre ou explorer le machine learning sans programmer : on place des widgets sur un plan et on voit les résultats en tableaux et graphiques. Il fonctionne surtout hors ligne ; certains widgets d’embedding et de texte envoient des données à un serveur.",
        "bullets": [
          "Installateurs pour Windows et macOS ; conda ou pip sous Linux.",
          "Les fonctions en plus sont des extensions, via Options puis Add-ons.",
          "Les modèles d’embedding locaux sont téléchargés à la première utilisation."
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
        "label": "Qu’est-ce qu’Orange Data Mining ?",
        "anchor": "what-is"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Orange",
        "anchor": "setup"
      },
      {
        "label": "Utilisation avec une IA locale",
        "anchor": "local-ai-setup"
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
        "label": "À qui cela convient",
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Orange est un outil visuel gratuit de machine learning qui tourne surtout chez vous, avec quelques widgets passant par un serveur."
          },
          {
            "type": "plain-terms",
            "text": "Vous posez des blocs sur un canevas et les reliez pour charger des données, entraîner des modèles et tracer des graphiques. Ce n’est pas un chatbot."
          }
        ],
        "items": [
          "La version 3.41.0 date du 8 novembre 2026 ; le dernier changement de code vérifié est du 14 décembre 2026.",
          "IA locale : les extensions Text et Image Analytics publiées le 22 décembre 2026 calculent de nombreux embeddings sur votre machine.",
          "Prudence : des widgets et des embedders d’images envoient encore des données à [api.garaza.io](https://github.com/biolab/orange3-imageanalytics/blob/master/orangecontrib/imageanalytics/image_embedder.py).",
          "Éditeur : Bioinformatics Laboratory, université de Ljubljana, Slovénie."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "La liste des widgets utilisant un serveur vient de la lecture du code des extensions le 25 décembre 2026, et non d’une exécution ou d’une analyse réseau."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Embedders d’images non locaux.** Dans le code, VGG-16, VGG-19, Painters, DeepLoc, openface et l’entrée non locale Inception v3 envoient les images à un serveur. SqueezeNet et les nouveaux embedders « local » tournent chez vous.",
          "**Widgets de texte.** Document Embedding est désormais local, mais Semantic Viewer, l’extraction de mots-clés mBERT et la similarité SBERT de Score Documents appellent encore un serveur.",
          "**Smart App Control de Windows** peut bloquer le programme. La page de téléchargement conseille de le désactiver ; cela réduit aussi la protection face à d’autres logiciels : décidez avec prudence ([issue #7371](https://github.com/biolab/orange3/issues/7371)).",
          "**Statistiques d’usage** envoyées seulement si vous les activez ; le réglage est désactivé par défaut dans le [code](https://github.com/biolab/orange3/blob/master/Orange/canvas/__main__.py)."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qu’est-ce qu’Orange Data Mining ?",
        "content": [
          "**Orange est une boîte à outils de programmation visuelle pour la fouille de données : on place des widgets sur un canevas, on les relie et on examine les résultats en tableaux et graphiques.** Il couvre des méthodes classiques (arbres de décision, clustering, projections) et se scripte en Python.",
          "Il est développé par le Bioinformatics Laboratory de l’université de Ljubljana avec une communauté open source. La version actuelle est la [3.41.0](https://github.com/biolab/orange3/releases/tag/3.41.0) du 8 novembre 2026 et le dernier changement de fond repéré date du 14 décembre 2026 : aucun avertissement de projet inactif."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Orange est gratuit. Windows et macOS disposent d’installateurs ; sous Linux, on passe par conda ou pip.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l’obtenir": "Installateur ou zip portable : [orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "Option": "macOS",
            "Comment l’obtenir": ".dmg Apple silicon ou Intel : [orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "conda install orange3, ou pip"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[orangedatamining.com](https://orangedatamining.com)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[orangedatamining.com/privacy](https://orangedatamining.com/privacy/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/biolab/orange3](https://github.com/biolab/orange3) (GPL-3.0 ou ultérieure)"
          }
        ],
        "note": "La politique de confidentialité vise le site ; nous n’en avons pas trouvé de distincte pour le serveur de certains widgets."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Orange",
        "content": [
          "**Installateurs pour Windows et macOS ; conda ou pip sous Linux.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur ou le zip portable Windows, ou le `.dmg` de votre puce Mac, sur la [page de téléchargement](https://orangedatamining.com/download/).",
          "Installez et ouvrez Orange.",
          "Dans Options puis Add-ons, installez ce qu’il faut, par exemple Text ou Image Analytics.",
          "Glissez le widget File sur le plan et chargez un fichier Excel, CSV ou tabulé.",
          "Reliez d’autres widgets pour explorer, modéliser et tracer."
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "Utilisation avec une IA locale",
        "content": [
          "**Orange entraîne ses modèles de machine learning sur votre ordinateur ; ce n’est pas un client de modèles de conversation.** La part d’IA locale concerne surtout les embeddings, qui transforment textes ou images en nombres à regrouper ou classer.",
          "L’extension Text indique Harrier 270M par défaut, avec aussi MiniLM, E5 Small, BGE-M3 et Qwen3 0.6B, téléchargés depuis Hugging Face à la première utilisation. Image Analytics utilise ONNX Runtime avec des embedders InceptionNeXt, ConvNeXt, ResNet et Inception. La phrase plus ancienne de la FAQ sur les widgets qui envoient des données est générale : vérifiez plutôt l’embedder choisi."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Premier regard sur un tableau :** File, puis Data Table et Box Plot.",
          "**Classification :** reliez un arbre de décision à vos données et évaluez-le.",
          "**Regroupement :** classification hiérarchique, MDS ou t-SNE pour voir les lignes proches."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Orange ne démarre pas sous Windows.** La [page de téléchargement](https://orangedatamining.com/download/) cite Smart App Control comme cause possible ([ticket n° 7371](https://github.com/biolab/orange3/issues/7371)).",
          "**L’installation d’une extension échoue.** La [FAQ](https://orangedatamining.com/faq/) conseille la dernière version, ou conda ou pip en terminal.",
          "**Le gestionnaire d’extensions ne se connecte pas.** C’est un [signalement d’utilisateur](https://github.com/biolab/orange3/issues/6744).",
          "**Charger des textes confidentiels dans un widget à serveur.** Vérifiez d’abord la liste avant installation."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela convient",
        "items": [
          "**Étudiants et enseignants** qui apprennent le machine learning sans coder.",
          "**Chercheurs** qui veulent explorer vite tableaux, textes ou images.",
          "**Utilisateurs soucieux de confidentialité** qui choisissent des embedders locaux et écartent les widgets à serveur pour les données sensibles."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[ilastik](/fr/power-local-llm/ilastik-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence": "GPL-2.0+",
            "Différence principale": "Entraîne un classifieur à partir de vos traits sur des images"
          },
          {
            "Application": "[FiftyOne](/fr/power-local-llm/fiftyone-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Organise et évalue des jeux de données de vision"
          },
          {
            "Application": "[dux](/fr/power-local-llm/dux-review)",
            "Plateformes": "Mac, Windows",
            "Licence": "MIT",
            "Différence principale": "Questions sur des fichiers de données avec un modèle local"
          }
        ],
        "note": "Ces outils résolvent des problèmes voisins, pas identiques."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Orange est-il gratuit ?",
            "a": "Oui. C’est un logiciel libre sous licence GNU GPL, version 3 ou ultérieure."
          },
          {
            "q": "Peut-on l’utiliser depuis Python ?",
            "a": "Oui. Le site renvoie à la documentation de script de la bibliothèque Orange."
          },
          {
            "q": "Lit-il les fichiers Excel et CSV ?",
            "a": "La FAQ indique que le cœur d’Orange lit Excel et les fichiers délimités par virgule ou tabulation."
          },
          {
            "q": "Orange est-il un chatbot IA ?",
            "a": "Non. C’est une boîte à outils d’analyse sans fenêtre de chat avec un modèle de langage dans le programme de base."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Orange convient à ceux qui veulent apprendre ou explorer le machine learning sur leur ordinateur en reliant des blocs. Ses extensions récentes ont rapatrié beaucoup d’embeddings chez vous, ce qui aide la confidentialité, mais quelques widgets utilisent encore un serveur : vérifiez-les avant des données confidentielles."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[orangedatamining.com](https://orangedatamining.com) — description du produit, consultée le 25 décembre 2026.",
          "[Orange FAQ](https://orangedatamining.com/faq/) — usage hors ligne et exception serveur.",
          "[Orange download page](https://orangedatamining.com/download/) — installateurs et conseil sur Smart App Control.",
          "[Text add-on 1.18.0 release](https://github.com/biolab/orange3-text/releases/tag/1.18.0) — annonce des embeddings locaux.",
          "[Image Analytics 0.14.0 release](https://github.com/biolab/orange3-imageanalytics/releases/tag/0.14.0) — annonce des embeddings locaux.",
          "[Text add-on source](https://github.com/biolab/orange3-text) / [Image Analytics source](https://github.com/biolab/orange3-imageanalytics) — widgets qui appellent un serveur, lecture du 25 décembre 2026.",
          "[Issue #7371](https://github.com/biolab/orange3/issues/7371) — signalement d’un utilisateur et réponses des mainteneurs sur Smart App Control.",
          "[Orange license page](https://orangedatamining.com/license/) — GPL 3.0, University of Ljubljana."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis ilastik](/fr/power-local-llm/ilastik-review) — l’analyse d’images interactive.",
          "[Avis FiftyOne](/fr/power-local-llm/fiftyone-review) — la gestion de jeux de données de vision.",
          "[Avis dux](/fr/power-local-llm/dux-review) — des réponses d’IA locale sur vos fichiers.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "Orange Data Mining Review : machine learning sans code",
      "description": "Orange Data Mining vaut le détour pour apprendre le machine learning : gratuit, sans code, de l’université de Ljubljana, avec beaucoup d’embeddings locaux.",
      "url": "https://www.promptquorum.com/fr/power-local-llm/orange-data-mining-review",
      "inLanguage": "fr",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Étudiants, enseignants et chercheurs voulant savoir ce qu’Orange exécute sur leur ordinateur et quelles fonctions envoient des données ailleurs."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Orange Data Mining"
        },
        {
          "@type": "Thing",
          "name": "machine learning"
        },
        {
          "@type": "Thing",
          "name": "data mining"
        },
        {
          "@type": "Thing",
          "name": "local AI"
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
        "@id": "https://www.promptquorum.com/fr/power-local-llm/orange-data-mining-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Accueil",
          "item": "https://www.promptquorum.com/fr"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/fr/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Orange Data Mining Review : machine learning sans code",
          "item": "https://www.promptquorum.com/fr/power-local-llm/orange-data-mining-review"
        }
      ]
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Orange Data Mining Review: machine learning sin código",
    "seoTitle": "Orange Data Mining Review: machine learning sin código",
    "intro": "Orange Data Mining es una herramienta de escritorio gratuita de la Universidad de Liubliana para aprendizaje automático y visualización: se conectan widgets en vez de escribir código.",
    "metaDescription": "Orange Data Mining merece la pena para aprender aprendizaje automático: gratis, sin código, de la Universidad de Liubliana y con muchos embeddings locales.",
    "twitterDescription": "Orange Data Mining merece la pena para aprender aprendizaje automático: gratis, sin código, de la Universidad de Liubliana y con muchos embeddings locales.",
    "audience": "Estudiantes, docentes e investigadores que quieren saber qué ejecuta Orange en su equipo y qué funciones envían datos fuera.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña orange data mining",
    "targetKeywords": [
      "reseña orange data mining",
      "orange data mining sin conexión",
      "orange3 privacidad",
      "orange minería de texto local",
      "orange embeddings de imágenes",
      "machine learning sin código"
    ],
    "current_models_mentioned": [
      "Qwen3 Embedding",
      "Harrier",
      "MiniLM"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Con Orange creas flujos de aprendizaje automático conectando bloques, sin código, y es software libre y gratuito de la Universidad de Liubliana.** Los modelos clásicos se entrenan en tu equipo, y los complementos recientes Text e Image Analytics calculan allí muchos embeddings.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Merece la pena Orange Data Mining?",
        "answer": "Sí, si quieres aprender o explorar aprendizaje automático sin programar: colocas widgets en un lienzo y ves los resultados en tablas y gráficos. Funciona sobre todo sin conexión; algunos widgets de embeddings y texto envían datos a un servidor.",
        "bullets": [
          "Instaladores para Windows y macOS; conda o pip en Linux.",
          "Las funciones extra son complementos, desde Options y luego Add-ons.",
          "Los modelos locales de embeddings se descargan la primera vez."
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
        "label": "¿Qué es Orange Data Mining?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Orange",
        "anchor": "setup"
      },
      {
        "label": "Uso con IA local",
        "anchor": "local-ai-setup"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Orange es una herramienta visual y gratuita de aprendizaje automático que se ejecuta sobre todo en tu equipo, con algunos widgets de servidor."
          },
          {
            "type": "plain-terms",
            "text": "Colocas bloques en un lienzo y los unes para cargar datos, entrenar modelos y dibujar gráficos. No es un chatbot."
          }
        ],
        "items": [
          "La versión 3.41.0 salió el 8 de noviembre de 2026; el último cambio de código revisado es del 14 de diciembre de 2026.",
          "IA local: los complementos Text e Image Analytics publicados el 22 de diciembre de 2026 calculan muchos embeddings en tu equipo.",
          "Cuidado: algunos widgets y embedders de imágenes aún envían datos a [api.garaza.io](https://github.com/biolab/orange3-imageanalytics/blob/master/orangecontrib/imageanalytics/image_embedder.py).",
          "Creador: Bioinformatics Laboratory de la Universidad de Liubliana, Eslovenia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Qué widgets usan servidor sale de leer el código de los complementos el 25 de diciembre de 2026, no de ejecutar el programa ni de observar la red."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Embedders de imagen no locales.** En el código, VGG-16, VGG-19, Painters, DeepLoc, openface y la entrada no local Inception v3 envían imágenes a un servidor. SqueezeNet y los nuevos «local» se ejecutan en tu equipo.",
          "**Widgets de texto.** Document Embedding ya es local, pero Semantic Viewer, la extracción de palabras clave mBERT y la similitud SBERT de Score Documents aún llaman a un servidor.",
          "**Smart App Control de Windows** puede bloquear el programa. La página de descarga aconseja desactivarlo; eso también reduce la protección frente a otro software, así que decídelo con cuidado ([issue #7371](https://github.com/biolab/orange3/issues/7371)).",
          "**Estadísticas de uso**: solo se envían si las activas; en el [código](https://github.com/biolab/orange3/blob/master/Orange/canvas/__main__.py) vienen desactivadas por defecto."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es Orange Data Mining?",
        "content": [
          "**Orange es una herramienta de programación visual para minería de datos: colocas widgets en un lienzo, los conectas y revisas tablas y gráficos.** Cubre métodos clásicos como árboles de decisión, agrupamiento y proyecciones, y se puede programar en Python.",
          "Lo desarrolla el Bioinformatics Laboratory de la Universidad de Liubliana con una comunidad de código abierto. La versión actual es la [3.41.0](https://github.com/biolab/orange3/releases/tag/3.41.0) del 8 de noviembre de 2026 y el último cambio sustancial hallado es del 14 de diciembre de 2026, así que no corresponde aviso de inactividad."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Orange es gratuito. Windows y macOS tienen instaladores; en Linux se instala con conda o pip.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "Instalador o zip portátil: [orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "Opción": "macOS",
            "Cómo obtenerlo": ".dmg para Apple silicon o Intel: [orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "conda install orange3, o pip"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[orangedatamining.com](https://orangedatamining.com)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[orangedatamining.com/privacy](https://orangedatamining.com/privacy/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/biolab/orange3](https://github.com/biolab/orange3) (GPL-3.0 o posterior)"
          }
        ],
        "note": "La política de privacidad cubre el sitio web; no hallamos una específica para el servidor de algunos widgets."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Orange",
        "content": [
          "**Hay instaladores para Windows y macOS; en Linux, conda o pip.**"
        ],
        "numberedItems": [
          "Descarga el instalador o el zip portátil para Windows, o el `.dmg` de tu chip Mac, en la [página de descarga](https://orangedatamining.com/download/).",
          "Instala y abre Orange.",
          "En Options y luego Add-ons, instala lo que necesites, como Text o Image Analytics.",
          "Arrastra el widget File al lienzo y carga un archivo Excel, CSV o tabulado.",
          "Conecta más widgets para explorar, modelar y graficar."
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "Uso con IA local",
        "content": [
          "**Orange entrena sus modelos de aprendizaje automático en tu equipo; no es un cliente para modelos de chat.** La parte de IA local son sobre todo los embeddings, que convierten textos o imágenes en números que puedes agrupar o clasificar.",
          "El complemento Text indica Harrier 270M por defecto, además de MiniLM, E5 Small, BGE-M3 y Qwen3 0.6B, descargados de Hugging Face al primer uso. Image Analytics usa ONNX Runtime con embedders InceptionNeXt, ConvNeXt, ResNet e Inception. La frase antigua de la FAQ sobre widgets que envían datos es general: comprueba el embedder elegido."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Primer vistazo a una tabla:** File, luego Data Table y Box Plot.",
          "**Clasificación:** conecta un árbol de decisión a tus datos y evalúalo.",
          "**Agrupación:** clustering jerárquico, MDS o t-SNE para ver filas parecidas."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Orange no arranca en Windows.** La [página de descarga](https://orangedatamining.com/download/) señala Smart App Control como posible causa ([incidencia #7371](https://github.com/biolab/orange3/issues/7371)).",
          "**Falla la instalación de un complemento.** Las [preguntas frecuentes](https://orangedatamining.com/faq/) sugieren la última versión o usar conda o pip en la terminal.",
          "**El gestor de complementos no conecta.** Es un [informe de usuario](https://github.com/biolab/orange3/issues/6744).",
          "**Cargar textos confidenciales en un widget con servidor.** Revisa antes la lista de «antes de instalar»."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Estudiantes y docentes** que aprenden aprendizaje automático sin programar.",
          "**Investigadores** que quieren explorar rápido tablas, textos o imágenes.",
          "**Usuarios cuidadosos con la privacidad** que eligen embedders locales y evitan los widgets de servidor con datos sensibles."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[ilastik](/es/power-local-llm/ilastik-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia": "GPL-2.0+",
            "Diferencia clave": "Entrena un clasificador a partir de tus trazos en imágenes"
          },
          {
            "App": "[FiftyOne](/es/power-local-llm/fiftyone-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licencia": "Apache-2.0",
            "Diferencia clave": "Organiza y evalúa conjuntos de datos de visión"
          },
          {
            "App": "[dux](/es/power-local-llm/dux-review)",
            "Plataformas": "Mac, Windows",
            "Licencia": "MIT",
            "Diferencia clave": "Preguntas sobre archivos de datos con un modelo local"
          }
        ],
        "note": "Son herramientas para problemas vecinos, no idénticos."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Orange es gratis?",
            "a": "Sí. Es software libre bajo GNU GPL, versión 3 o posterior."
          },
          {
            "q": "¿Se puede usar desde Python?",
            "a": "Sí. El sitio enlaza la documentación de programación de la biblioteca Orange."
          },
          {
            "q": "¿Lee archivos Excel y CSV?",
            "a": "La FAQ dice que el núcleo lee Excel y archivos separados por comas o tabuladores."
          },
          {
            "q": "¿Orange es un chatbot de IA?",
            "a": "No. Es una herramienta de análisis sin ventana de chat con un modelo de lenguaje en el programa base."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Orange conviene a quien quiere aprender o explorar el aprendizaje automático en su equipo conectando bloques. Sus complementos recientes trasladaron muchos embeddings a tu máquina, lo que ayuda a la privacidad, pero algunos widgets aún usan un servidor: revísalos antes de cargar datos confidenciales."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[orangedatamining.com](https://orangedatamining.com) — descripción del producto, leída el 25 de diciembre de 2026.",
          "[Orange FAQ](https://orangedatamining.com/faq/) — uso sin conexión y la excepción del servidor.",
          "[Orange download page](https://orangedatamining.com/download/) — instaladores y consejo sobre Smart App Control.",
          "[Text add-on 1.18.0 release](https://github.com/biolab/orange3-text/releases/tag/1.18.0) — anuncio de embeddings locales.",
          "[Image Analytics 0.14.0 release](https://github.com/biolab/orange3-imageanalytics/releases/tag/0.14.0) — anuncio de embeddings locales.",
          "[Text add-on source](https://github.com/biolab/orange3-text) / [Image Analytics source](https://github.com/biolab/orange3-imageanalytics) — qué widgets llaman a un servidor, leído el 25 de diciembre de 2026.",
          "[Issue #7371](https://github.com/biolab/orange3/issues/7371) — informe de un usuario y respuestas de los mantenedores sobre Smart App Control.",
          "[Orange license page](https://orangedatamining.com/license/) — GPL 3.0, University of Ljubljana."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de ilastik](/es/power-local-llm/ilastik-review) — análisis interactivo de imágenes.",
          "[Reseña de FiftyOne](/es/power-local-llm/fiftyone-review) — gestión de datos para visión artificial.",
          "[Reseña de dux](/es/power-local-llm/dux-review) — respuestas de IA local sobre archivos de datos.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "Orange Data Mining Review: machine learning sin código",
      "description": "Orange Data Mining merece la pena para aprender aprendizaje automático: gratis, sin código, de la Universidad de Liubliana y con muchos embeddings locales.",
      "url": "https://www.promptquorum.com/es/power-local-llm/orange-data-mining-review",
      "inLanguage": "es",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Estudiantes, docentes e investigadores que quieren saber qué ejecuta Orange en su equipo y qué funciones envían datos fuera."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Orange Data Mining"
        },
        {
          "@type": "Thing",
          "name": "machine learning"
        },
        {
          "@type": "Thing",
          "name": "data mining"
        },
        {
          "@type": "Thing",
          "name": "local AI"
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
        "@id": "https://www.promptquorum.com/es/power-local-llm/orange-data-mining-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Inicio",
          "item": "https://www.promptquorum.com/es"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/es/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Orange Data Mining Review: machine learning sin código",
          "item": "https://www.promptquorum.com/es/power-local-llm/orange-data-mining-review"
        }
      ]
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Orange Data Mining Review: machine learning sem código",
    "seoTitle": "Orange Data Mining Review: machine learning sem código",
    "intro": "Orange Data Mining é uma ferramenta de desktop gratuita da Universidade de Liubliana para aprendizado de máquina e visualização: você conecta widgets em vez de programar.",
    "metaDescription": "Orange Data Mining vale a pena para aprender machine learning: grátis, sem código, da Universidade de Liubliana, com muitos embeddings locais.",
    "twitterDescription": "Orange Data Mining vale a pena para aprender machine learning: grátis, sem código, da Universidade de Liubliana, com muitos embeddings locais.",
    "audience": "Estudantes, professores e pesquisadores que querem saber o que o Orange roda no próprio computador e o que envia para fora.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "orange data mining análise",
    "targetKeywords": [
      "orange data mining análise",
      "orange data mining offline",
      "orange3 privacidade",
      "orange mineração de texto local",
      "orange embeddings de imagem",
      "machine learning sem código"
    ],
    "current_models_mentioned": [
      "Qwen3 Embedding",
      "Harrier",
      "MiniLM"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Com o Orange você monta fluxos de machine learning conectando blocos, sem código, e o software livre da Universidade de Liubliana é gratuito.** Os modelos clássicos são treinados no seu computador, e os complementos recentes Text e Image Analytics também calculam muitos embeddings nele.",
    "quickAnswerTop": {
      "pt": {
        "question": "Vale a pena usar o Orange Data Mining?",
        "answer": "Sim, para aprender ou explorar machine learning sem programar: você coloca widgets em uma tela e vê os resultados em tabelas e gráficos. Funciona na maior parte offline; alguns widgets de embeddings e texto enviam dados a um servidor.",
        "bullets": [
          "Instaladores para Windows e macOS; conda ou pip no Linux.",
          "Recursos extras são complementos, em Options e depois Add-ons.",
          "Os modelos locais de embeddings são baixados no primeiro uso."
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
        "label": "O que é o Orange Data Mining?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Orange",
        "anchor": "setup"
      },
      {
        "label": "Uso com IA local",
        "anchor": "local-ai-setup"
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
        "label": "Para quem serve",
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
        "label": "Leituras relacionadas",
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
            "text": "Orange é uma ferramenta visual gratuita de aprendizado de máquina que roda principalmente no seu computador, com alguns widgets em servidor."
          },
          {
            "type": "plain-terms",
            "text": "Você coloca blocos numa tela e os liga para carregar dados, treinar modelos e desenhar gráficos. Não é um chatbot."
          }
        ],
        "items": [
          "A versão 3.41.0 saiu em 8 de novembro de 2026; a última alteração de código verificada é de 14 de dezembro de 2026.",
          "IA local: os complementos Text e Image Analytics lançados em 22 de dezembro de 2026 calculam muitos embeddings na sua máquina.",
          "Atenção: alguns widgets e embedders de imagem ainda enviam dados para [api.garaza.io](https://github.com/biolab/orange3-imageanalytics/blob/master/orangecontrib/imageanalytics/image_embedder.py).",
          "Criador: Bioinformatics Laboratory da Universidade de Liubliana, Eslovênia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Quais widgets usam servidor vem da leitura do código dos complementos em 25 de dezembro de 2026, não de execução nem de análise de rede."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Embedders de imagem não locais.** No código, VGG-16, VGG-19, Painters, DeepLoc, openface e a entrada não local Inception v3 enviam imagens a um servidor. SqueezeNet e os novos \"local\" rodam no seu computador.",
          "**Widgets de texto.** Document Embedding agora é local, mas Semantic Viewer, a extração de palavras-chave mBERT e a similaridade SBERT do Score Documents ainda chamam um servidor.",
          "**O Smart App Control do Windows** pode bloquear o programa. A página de download sugere desativá-lo; isso também reduz a proteção contra outros programas, então decida com cuidado ([issue #7371](https://github.com/biolab/orange3/issues/7371)).",
          "**Estatísticas de uso** só são enviadas se você ativar; no [código](https://github.com/biolab/orange3/blob/master/Orange/canvas/__main__.py) vêm desligadas por padrão."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o Orange Data Mining?",
        "content": [
          "**Orange é uma ferramenta de programação visual para mineração de dados: você posiciona widgets na tela, conecta e examina tabelas e gráficos.** Cobre métodos clássicos como árvores de decisão, agrupamento e projeções, e aceita scripts em Python.",
          "É desenvolvido pelo Bioinformatics Laboratory da Universidade de Liubliana com uma comunidade de código aberto. A versão atual é a [3.41.0](https://github.com/biolab/orange3/releases/tag/3.41.0), de 8 de novembro de 2026, e a mudança relevante mais recente é de 14 de dezembro de 2026; não há aviso de projeto parado."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Orange é gratuito. Windows e macOS têm instaladores; no Linux, instale com conda ou pip.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "Instalador ou zip portátil: [orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "Opção": "macOS",
            "Como obter": ".dmg para Apple silicon ou Intel: [orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "Opção": "Linux",
            "Como obter": "conda install orange3 ou pip"
          },
          {
            "Opção": "Site",
            "Como obter": "[orangedatamining.com](https://orangedatamining.com)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[orangedatamining.com/privacy](https://orangedatamining.com/privacy/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/biolab/orange3](https://github.com/biolab/orange3) (GPL-3.0 ou posterior)"
          }
        ],
        "note": "A política de privacidade trata do site; não achamos uma específica para o servidor de alguns widgets."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Orange",
        "content": [
          "**Há instaladores para Windows e macOS; no Linux, conda ou pip.**"
        ],
        "numberedItems": [
          "Baixe o instalador ou o zip portátil para Windows, ou o `.dmg` do chip do seu Mac, na [página de download](https://orangedatamining.com/download/).",
          "Instale e abra o Orange.",
          "Em Options e depois Add-ons, instale o que precisar, como Text ou Image Analytics.",
          "Arraste o widget File para a tela e carregue um arquivo Excel, CSV ou tabulado.",
          "Conecte outros widgets para explorar, modelar e plotar."
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "Uso com IA local",
        "content": [
          "**Orange treina seus modelos de aprendizado de máquina no seu computador; não é um cliente de modelos de chat.** A parte de IA local são principalmente embeddings, que transformam textos ou imagens em números para agrupar ou classificar.",
          "O complemento Text lista o Harrier 270M como padrão, além de MiniLM, E5 Small, BGE-M3 e Qwen3 0.6B, baixados do Hugging Face no primeiro uso. O Image Analytics usa ONNX Runtime com embedders InceptionNeXt, ConvNeXt, ResNet e Inception. A frase antiga do FAQ sobre widgets que enviam dados é genérica: confira o embedder escolhido."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Primeiro olhar numa tabela:** File, depois Data Table e Box Plot.",
          "**Classificação:** conecte uma árvore de decisão aos dados e avalie.",
          "**Agrupamento:** clustering hierárquico, MDS ou t-SNE para ver linhas parecidas."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Orange não abre no Windows.** A [página de download](https://orangedatamining.com/download/) aponta o Smart App Control como possível causa ([issue #7371](https://github.com/biolab/orange3/issues/7371)).",
          "**Falha ao instalar um complemento.** A [FAQ](https://orangedatamining.com/faq/) sugere a versão mais recente, ou conda ou pip no terminal.",
          "**Gerenciador de complementos sem conexão.** É um [relato de usuário](https://github.com/biolab/orange3/issues/6744).",
          "**Carregar textos confidenciais em um widget com servidor.** Confira antes a lista de antes de instalar."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Estudantes e professores** aprendendo aprendizado de máquina sem código.",
          "**Pesquisadores** que querem explorar rápido tabelas, textos ou imagens.",
          "**Quem se preocupa com privacidade**, escolhendo embedders locais e evitando widgets de servidor com dados sensíveis."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[ilastik](/pt/power-local-llm/ilastik-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença": "GPL-2.0+",
            "Principal diferença": "Treina um classificador a partir das suas marcações em imagens"
          },
          {
            "App": "[FiftyOne](/pt/power-local-llm/fiftyone-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Organiza e avalia conjuntos de dados de visão"
          },
          {
            "App": "[dux](/pt/power-local-llm/dux-review)",
            "Plataformas": "Mac, Windows",
            "Licença": "MIT",
            "Principal diferença": "Perguntas sobre arquivos de dados com modelo local"
          }
        ],
        "note": "São ferramentas para problemas vizinhos, não idênticos."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Orange é gratuito?",
            "a": "Sim. É software livre sob a GNU GPL, versão 3 ou posterior."
          },
          {
            "q": "Dá para usar no Python?",
            "a": "Sim. O site aponta a documentação de script da biblioteca Orange."
          },
          {
            "q": "Lê arquivos Excel e CSV?",
            "a": "O FAQ diz que o núcleo lê Excel e arquivos separados por vírgula ou tabulação."
          },
          {
            "q": "O Orange é um chatbot de IA?",
            "a": "Não. É uma ferramenta de análise sem janela de chat com modelo de linguagem no programa principal."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "Orange serve a quem quer aprender ou explorar aprendizado de máquina no próprio computador ligando blocos. Os complementos recentes trouxeram muitos embeddings para a sua máquina, o que ajuda a privacidade, mas alguns widgets ainda usam servidor: confira-os antes de dados confidenciais."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[orangedatamining.com](https://orangedatamining.com) — descrição do produto, lida em 25 de dezembro de 2026.",
          "[Orange FAQ](https://orangedatamining.com/faq/) — uso offline e a exceção do servidor.",
          "[Orange download page](https://orangedatamining.com/download/) — instaladores e orientação sobre Smart App Control.",
          "[Text add-on 1.18.0 release](https://github.com/biolab/orange3-text/releases/tag/1.18.0) — anúncio dos embeddings locais.",
          "[Image Analytics 0.14.0 release](https://github.com/biolab/orange3-imageanalytics/releases/tag/0.14.0) — anúncio dos embeddings locais.",
          "[Text add-on source](https://github.com/biolab/orange3-text) / [Image Analytics source](https://github.com/biolab/orange3-imageanalytics) — quais widgets chamam um servidor, lido em 25 de dezembro de 2026.",
          "[Issue #7371](https://github.com/biolab/orange3/issues/7371) — relato de usuário e respostas dos mantenedores sobre Smart App Control.",
          "[Orange license page](https://orangedatamining.com/license/) — GPL 3.0, University of Ljubljana."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise: ilastik](/pt/power-local-llm/ilastik-review) — análise interativa de imagens.",
          "[Análise: FiftyOne](/pt/power-local-llm/fiftyone-review) — organização de dados para visão computacional.",
          "[Análise: dux](/pt/power-local-llm/dux-review) — respostas de IA local sobre arquivos de dados.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "Orange Data Mining Review: machine learning sem código",
      "description": "Orange Data Mining vale a pena para aprender machine learning: grátis, sem código, da Universidade de Liubliana, com muitos embeddings locais.",
      "url": "https://www.promptquorum.com/pt/power-local-llm/orange-data-mining-review",
      "inLanguage": "pt-BR",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Estudantes, professores e pesquisadores que querem saber o que o Orange roda no próprio computador e o que envia para fora."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Orange Data Mining"
        },
        {
          "@type": "Thing",
          "name": "machine learning"
        },
        {
          "@type": "Thing",
          "name": "data mining"
        },
        {
          "@type": "Thing",
          "name": "local AI"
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
        "@id": "https://www.promptquorum.com/pt/power-local-llm/orange-data-mining-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Início",
          "item": "https://www.promptquorum.com/pt"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/pt/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Orange Data Mining Review: machine learning sem código",
          "item": "https://www.promptquorum.com/pt/power-local-llm/orange-data-mining-review"
        }
      ]
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Orangeレビュー：コード不要の機械学習ツール",
    "seoTitle": "Orangeレビュー：コード不要の機械学習ツール",
    "intro": "Orange Data Miningは、リュブリャナ大学の無料のデスクトップ向け機械学習・可視化ツールです。コードを書かずにウィジェットをつないで使います。",
    "metaDescription": "機械学習を学ぶならOrangeは使う価値あり。リュブリャナ大学の無料ツールで、コード不要、多くの埋め込みをローカルで計算します。",
    "twitterDescription": "機械学習を学ぶならOrangeは使う価値あり。リュブリャナ大学の無料ツールで、コード不要、多くの埋め込みをローカルで計算します。",
    "audience": "Orangeが手元のPCで何を処理し、どの機能が外部へデータを送るのかを知りたい学生、教員、研究者。",
    "readTime": "6分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "orange data mining レビュー",
    "targetKeywords": [
      "orange data mining レビュー",
      "orange データマイニング オフライン",
      "orange3 プライバシー",
      "orange テキストマイニング ローカル",
      "orange 画像埋め込み",
      "ノーコード 機械学習"
    ],
    "current_models_mentioned": [
      "Qwen3 Embedding",
      "Harrier",
      "MiniLM"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Orangeは部品をつなぐだけで、コードを書かずに機械学習の流れを作れる、リュブリャナ大学の無料オープンソースソフトです。** 従来型のモデルは手元のPCで学習し、最近のTextとImage Analyticsアドオンは多くの埋め込みもローカルで計算します。",
    "quickAnswerTop": {
      "ja": {
        "question": "Orange Data Miningは使う価値がありますか。",
        "answer": "プログラミングなしで機械学習を学んだり試したりしたいなら、あります。キャンバスにウィジェットを置くと、結果が表やグラフで確認できます。ほとんどはオフラインで動き、一部の埋め込み・テキスト系ウィジェットはサーバーにデータを送ります。",
        "bullets": [
          "WindowsとmacOSはインストーラー、Linuxはcondaかpipで導入します。",
          "追加機能はOptionsのAdd-onsから入れるアドオンです。",
          "ローカル埋め込み用モデルは初回利用時にダウンロードされます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前に確認すること",
        "anchor": "before-you-install"
      },
      {
        "label": "Orange Data Miningとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Orangeの導入手順",
        "anchor": "setup"
      },
      {
        "label": "ローカルAIで使う",
        "anchor": "local-ai-setup"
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
        "label": "まとめ",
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Orangeは、主に手元のPCで動く無料の視覚的な機械学習ツールで、一部にサーバー利用のウィジェットがあります。"
          },
          {
            "type": "plain-terms",
            "text": "部品をキャンバスに置いてつなぎ、データ読み込み、モデル学習、グラフ描画をします。チャットボットではありません。"
          }
        ],
        "items": [
          "バージョン3.41.0は2026年11月8日公開で、確認した直近のコード変更は2026年12月14日です。",
          "ローカルAI：2026年12月22日公開のTextとImage Analyticsのアドオンは、多くの埋め込みを手元で計算します。",
          "注意：一部のウィジェットと画像埋め込みは今も [api.garaza.io](https://github.com/biolab/orange3-imageanalytics/blob/master/orangecontrib/imageanalytics/image_embedder.py) へデータを送ります。",
          "開発元はスロベニアのリュブリャナ大学 Bioinformatics Laboratoryです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "どのウィジェットがサーバーを使うかは、2026年12月25日にアドオンのソースコードを読んだ結果で、実行や通信の観測に基づくものではありません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前に確認すること",
        "items": [
          "**ローカルでない画像埋め込み。** ソースでは、VGG-16、VGG-19、Painters、DeepLoc、openface、非ローカル版のInception v3が画像をサーバーへ送ります。SqueezeNetと新しい「local」版は手元で動きます。",
          "**テキスト系ウィジェット。** Document Embeddingはローカルになりましたが、Semantic Viewer、mBERTのキーワード抽出、Score DocumentsのSBERT類似度は今もサーバーを呼び出します。",
          "**WindowsのSmart App Control**が起動を妨げることがあります。ダウンロードページは無効化を案内していますが、他のソフトへの保護も下がるため慎重に判断してください（[issue #7371](https://github.com/biolab/orange3/issues/7371)）。",
          "**利用統計**は自分で有効にした場合のみ送信されます。[ソース](https://github.com/biolab/orange3/blob/master/Orange/canvas/__main__.py)上の既定値はオフです。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Orange Data Miningとは",
        "content": [
          "**Orangeはデータマイニング用のビジュアルプログラミングツールで、ウィジェットを置いてつなぎ、表やグラフで結果を確認します。** 決定木、クラスタリング、射影などの定番手法を備え、Pythonでスクリプトも書けます。",
          "開発はリュブリャナ大学のBioinformatics Laboratoryとオープンソースコミュニティです。現行版は2026年11月8日の[3.41.0](https://github.com/biolab/orange3/releases/tag/3.41.0)で、確認できた直近の実質的な変更は2026年12月14日のため、更新停止の警告は該当しません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Orangeは無料です。WindowsとmacOSにはインストーラーがあり、Linuxはcondaかpipで導入します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手方法": "インストーラーかポータブルzip：[orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "項目": "macOS",
            "入手方法": "Apple silicon／Intel用dmg：[orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "項目": "Linux",
            "入手方法": "conda install orange3 または pip"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[orangedatamining.com](https://orangedatamining.com)"
          },
          {
            "項目": "プライバシー",
            "入手方法": "[orangedatamining.com/privacy](https://orangedatamining.com/privacy/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/biolab/orange3](https://github.com/biolab/orange3)（GPL-3.0以降）"
          }
        ],
        "note": "プライバシーポリシーはウェブサイト向けで、一部ウィジェットのサーバー専用の方針は見当たりませんでした。"
      },
      "setup": {
        "id": "setup",
        "title": "Orangeの導入手順",
        "content": [
          "**WindowsとmacOSはインストーラー、Linuxはcondaかpipです。**"
        ],
        "numberedItems": [
          "[ダウンロードページ](https://orangedatamining.com/download/)からWindows用のインストーラーかzip版、またはMacのチップに合う`.dmg`を入手します。",
          "導入してOrangeを開きます。",
          "Options、Add-onsの順に開き、TextやImage Analyticsなど必要なものを追加します。",
          "Fileウィジェットをキャンバスに置き、Excel、CSV、タブ区切りのファイルを読み込みます。",
          "ウィジェットをつないで、確認、モデル化、可視化します。"
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "ローカルAIで使う",
        "content": [
          "**Orangeは機械学習モデルを手元のPCで学習します。チャットモデル用のクライアントではありません。** ローカルAIの中心は埋め込みで、文章や画像を数値に変えてクラスタリングや分類に使います。",
          "TextアドオンはHarrier 270Mを既定とし、MiniLM、E5 Small、BGE-M3、Qwen3 0.6Bなども選べます。モデルは初回にHugging Faceから取得します。Image AnalyticsはONNX RuntimeでInceptionNeXt、ConvNeXt、ResNet、Inceptionの埋め込みを使います。FAQにある送信の説明は一般的な書き方なので、選んでいる埋め込みを確認してください。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**表の確認：**FileからData TableとBox Plot。",
          "**分類：**決定木の学習器をデータにつないで評価。",
          "**グループ分け：**階層クラスタリング、MDS、t-SNEで似た行を確認。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**Windowsで起動しない。**[ダウンロードページ](https://orangedatamining.com/download/)はSmart App Controlを原因の一つに挙げています（[issue #7371](https://github.com/biolab/orange3/issues/7371)）。",
          "**アドオンが入らない。**[FAQ](https://orangedatamining.com/faq/)は最新版、またはターミナルでcondaかpipを使う方法を案内しています。",
          "**アドオン管理が接続できない。**[利用者の報告](https://github.com/biolab/orange3/issues/6744)があります。",
          "**機密テキストをサーバー利用のウィジェットに読み込む。**先に「インストール前」の一覧を確認してください。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**学生や教員**で、コードなしで機械学習を学びたい人。",
          "**研究者**で、表や文章、画像をすばやく調べたい人。",
          "**プライバシー重視の人**で、機密データではローカル埋め込みを選び、サーバー系を避ける人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応OS",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[ilastik](/ja/power-local-llm/ilastik-review)",
            "対応OS": "Mac, Windows, Linux",
            "ライセンス": "GPL-2.0+",
            "主な違い": "画像への描き込みから分類器を学習する"
          },
          {
            "アプリ": "[FiftyOne](/ja/power-local-llm/fiftyone-review)",
            "対応OS": "Mac, Windows, Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "コンピュータビジョンのデータセットを整理・評価する"
          },
          {
            "アプリ": "[dux](/ja/power-local-llm/dux-review)",
            "対応OS": "Mac, Windows",
            "ライセンス": "MIT",
            "主な違い": "ローカルモデルでデータファイルに質問する"
          }
        ],
        "note": "いずれも近い分野の別の課題向けです。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Orangeは無料ですか。",
            "a": "はい。GNU GPLバージョン3以降の自由ソフトウェアです。"
          },
          {
            "q": "日本語の文章も扱えますか。",
            "a": "Document EmbeddingのfastTextは言語に日本語を含み、既定のHarrierは多言語向けの埋め込みモデルです。"
          },
          {
            "q": "ExcelやCSVは読み込めますか。",
            "a": "FAQによれば、本体はExcel、カンマ区切り、タブ区切りのファイルを読み込みます。"
          },
          {
            "q": "OrangeはAIチャットボットですか。",
            "a": "いいえ。データ分析ツールで、本体に言語モデルと会話する画面はありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Orangeは、部品をつないで手元のPCで機械学習を学び、試したい人に向きます。最近のアドオンで多くの埋め込みがローカル化されプライバシー面で有利ですが、サーバーを使うウィジェットも残るため、機密データの前に確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[orangedatamining.com](https://orangedatamining.com) — 製品説明（2026年12月25日確認）。",
          "[Orange FAQ](https://orangedatamining.com/faq/) — オフライン利用とサーバーの例外。",
          "[Orange download page](https://orangedatamining.com/download/) — インストーラーとSmart App Controlの案内。",
          "[Text add-on 1.18.0 release](https://github.com/biolab/orange3-text/releases/tag/1.18.0) — ローカル埋め込みの告知。",
          "[Image Analytics 0.14.0 release](https://github.com/biolab/orange3-imageanalytics/releases/tag/0.14.0) — ローカル埋め込みの告知。",
          "[Text add-on source](https://github.com/biolab/orange3-text) / [Image Analytics source](https://github.com/biolab/orange3-imageanalytics) — サーバーを呼ぶウィジェット（2026年12月25日確認）。",
          "[Issue #7371](https://github.com/biolab/orange3/issues/7371) — Smart App Controlに関する利用者の報告と開発者の回答。",
          "[Orange license page](https://orangedatamining.com/license/) — GPL 3.0, University of Ljubljana."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ilastikレビュー](/ja/power-local-llm/ilastik-review) — 対話的な画像解析ツール。",
          "[FiftyOneレビュー](/ja/power-local-llm/fiftyone-review) — コンピュータビジョン用データの整理。",
          "[duxレビュー](/ja/power-local-llm/dux-review) — データファイルにローカルAIで質問。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "Orangeレビュー：コード不要の機械学習ツール",
      "description": "機械学習を学ぶならOrangeは使う価値あり。リュブリャナ大学の無料ツールで、コード不要、多くの埋め込みをローカルで計算します。",
      "url": "https://www.promptquorum.com/ja/power-local-llm/orange-data-mining-review",
      "inLanguage": "ja",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Orangeが手元のPCで何を処理し、どの機能が外部へデータを送るのかを知りたい学生、教員、研究者。"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Orange Data Mining"
        },
        {
          "@type": "Thing",
          "name": "machine learning"
        },
        {
          "@type": "Thing",
          "name": "data mining"
        },
        {
          "@type": "Thing",
          "name": "local AI"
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
        "@id": "https://www.promptquorum.com/ja/power-local-llm/orange-data-mining-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "ホーム",
          "item": "https://www.promptquorum.com/ja"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ja/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Orangeレビュー：コード不要の機械学習ツール",
          "item": "https://www.promptquorum.com/ja/power-local-llm/orange-data-mining-review"
        }
      ]
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Orange Data Mining 评测：无需代码做机器学习",
    "seoTitle": "Orange Data Mining 评测：无需代码做机器学习",
    "intro": "Orange Data Mining 是卢布尔雅那大学推出的免费桌面机器学习与数据可视化工具：连接控件即可，无需写代码。",
    "metaDescription": "想学机器学习，Orange 值得使用：卢布尔雅那大学的免费工具，无需代码，许多嵌入在本机计算。",
    "twitterDescription": "想学机器学习，Orange 值得使用：卢布尔雅那大学的免费工具，无需代码，许多嵌入在本机计算。",
    "audience": "想了解 Orange 在本机处理哪些内容、哪些功能会把数据发到外部的学生、教师和研究人员。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "orange data mining 评测",
    "targetKeywords": [
      "orange data mining 评测",
      "orange 数据挖掘 离线",
      "orange3 隐私",
      "orange 本地文本挖掘",
      "orange 图像嵌入",
      "无代码机器学习"
    ],
    "current_models_mentioned": [
      "Qwen3 Embedding",
      "Harrier",
      "MiniLM"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Orange 让你只靠连接控件就能搭建机器学习流程，无需代码，是卢布尔雅那大学的免费开源软件。** 传统模型在你的电脑上训练，近期的 Text 和 Image Analytics 插件也在本机计算许多嵌入。",
    "quickAnswerTop": {
      "zh": {
        "question": "Orange Data Mining 值得用吗？",
        "answer": "如果想不编程就学习或探索机器学习，值得：在画布上放置控件，结果以表格和图表呈现。它大部分可离线使用；部分嵌入和文本控件会把数据发给服务器。",
        "bullets": [
          "Windows 和 macOS 有安装包，Linux 用 conda 或 pip。",
          "额外功能以插件形式提供，在 Options 的 Add-ons 中安装。",
          "本地嵌入模型在首次使用时下载。"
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
        "label": "Orange Data Mining 是什么？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 Orange",
        "anchor": "setup"
      },
      {
        "label": "搭配本地 AI 使用",
        "anchor": "local-ai-setup"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Orange 是主要在本机运行的免费可视化机器学习工具，个别控件依赖服务器。"
          },
          {
            "type": "plain-terms",
            "text": "把模块拖到画布上并连接，就能载入数据、训练模型和画图。它不是聊天机器人。"
          }
        ],
        "items": [
          "3.41.0 版发布于2026年11月8日，查到的最新代码改动为2026年12月14日。",
          "本地 AI：2026年12月22日发布的 Text 和 Image Analytics 插件在本机计算许多嵌入。",
          "需注意：部分控件和图像嵌入器仍把数据发送到 [api.garaza.io](https://github.com/biolab/orange3-imageanalytics/blob/master/orangecontrib/imageanalytics/image_embedder.py)。",
          "开发方为斯洛文尼亚卢布尔雅那大学 Bioinformatics Laboratory。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "哪些控件使用服务器来自2026年12月25日对插件源代码的阅读，并非运行软件或监测网络所得。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**非本地的图像嵌入器。** 源代码中 VGG-16、VGG-19、Painters、DeepLoc、openface 及非本地版 Inception v3 会把图片发到服务器。SqueezeNet 和新的“local”版本在本机运行。",
          "**文本控件。** Document Embedding 现已本地运行，但 Semantic Viewer、mBERT 关键词提取以及 Score Documents 中的 SBERT 相似度仍调用服务器。",
          "**Windows 智能应用控制**可能拦截程序。下载页建议将其关闭，但这也会降低对其他软件的防护，请谨慎决定（[issue #7371](https://github.com/biolab/orange3/issues/7371)）。",
          "**使用统计**仅在你主动开启后发送，[源代码](https://github.com/biolab/orange3/blob/master/Orange/canvas/__main__.py)中默认关闭。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Orange Data Mining 是什么？",
        "content": [
          "**Orange 是用于数据挖掘的可视化编程工具：在画布上放置控件并连接，用表格和图表查看结果。** 它涵盖决策树、聚类、投影等经典方法，也可用 Python 编写脚本。",
          "由卢布尔雅那大学 Bioinformatics Laboratory 与开源社区开发。当前版本为2026年11月8日的 [3.41.0](https://github.com/biolab/orange3/releases/tag/3.41.0)，查到的最近实质性改动是2026年12月14日，因此不适用停更警告。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Orange 免费。Windows 和 macOS 提供安装包，Linux 用 conda 或 pip 安装。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取方式": "安装版或便携 zip：[orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "项目": "macOS",
            "获取方式": "Apple 芯片或 Intel 的 dmg：[orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "项目": "Linux",
            "获取方式": "conda install orange3 或 pip"
          },
          {
            "项目": "官网",
            "获取方式": "[orangedatamining.com](https://orangedatamining.com)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[orangedatamining.com/privacy](https://orangedatamining.com/privacy/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/biolab/orange3](https://github.com/biolab/orange3)（GPL-3.0 或更高）"
          }
        ],
        "note": "隐私政策针对网站；我们没有找到专门针对部分控件所用服务器的政策。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 Orange",
        "content": [
          "**Windows 和 macOS 有安装包，Linux 用 conda 或 pip。**"
        ],
        "numberedItems": [
          "从[下载页面](https://orangedatamining.com/download/)下载 Windows 安装程序或免安装压缩包，或对应 Mac 芯片的 `.dmg`。",
          "安装并打开 Orange。",
          "在 Options、Add-ons 中安装所需插件，如 Text 或 Image Analytics。",
          "把 File 控件拖到画布上，载入 Excel、CSV 或制表符分隔文件。",
          "连接更多控件进行探索、建模和作图。"
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "搭配本地 AI 使用",
        "content": [
          "**Orange 在你的电脑上训练机器学习模型，它不是聊天模型客户端。** 本地 AI 主要体现在嵌入：把文本或图片变成数字，用于聚类或分类。",
          "Text 插件以 Harrier 270M 为默认模型，另有 MiniLM、E5 Small、BGE-M3、Qwen3 0.6B 等，首次使用时从 Hugging Face 下载。Image Analytics 通过 ONNX Runtime 运行 InceptionNeXt、ConvNeXt、ResNet、Inception 嵌入器。常见问题中关于嵌入控件发送数据的说法较笼统，请以所选嵌入器为准。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**初看数据表：**File，接 Data Table 和 Box Plot。",
          "**分类：**把决策树学习器接到数据上并评估。",
          "**分组：**用层次聚类、MDS 或 t-SNE 查看相似的行。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**Windows 上无法启动。**[下载页面](https://orangedatamining.com/download/)指出 Smart App Control 可能是原因（[issue #7371](https://github.com/biolab/orange3/issues/7371)）。",
          "**插件安装失败。**[常见问题](https://orangedatamining.com/faq/)建议用最新版，或在终端用 conda 或 pip。",
          "**插件管理器无法联网。**这是[用户报告](https://github.com/biolab/orange3/issues/6744)。",
          "**把机密文本载入需要服务器的控件。**请先查看“安装前须知”中的清单。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**学生和教师**，想不写代码学习机器学习。",
          "**研究人员**，需要快速探索表格、文本或图片。",
          "**重视隐私的用户**，敏感数据只选本地嵌入器，避开服务器控件。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[ilastik](/zh/power-local-llm/ilastik-review)",
            "平台": "Mac, Windows, Linux",
            "许可证": "GPL-2.0+",
            "主要区别": "根据你在图片上的涂画训练分类器"
          },
          {
            "应用": "[FiftyOne](/zh/power-local-llm/fiftyone-review)",
            "平台": "Mac, Windows, Linux",
            "许可证": "Apache-2.0",
            "主要区别": "整理和评估计算机视觉数据集"
          },
          {
            "应用": "[dux](/zh/power-local-llm/dux-review)",
            "平台": "Mac, Windows",
            "许可证": "MIT",
            "主要区别": "用本地模型询问数据文件"
          }
        ],
        "note": "这些工具解决的是相近而非相同的问题。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Orange 免费吗？",
            "a": "免费。它是采用 GNU GPL 第 3 版或更高版本的自由软件。"
          },
          {
            "q": "能在 Python 中使用吗？",
            "a": "可以。官网链接了 Orange 数据挖掘库的脚本文档。"
          },
          {
            "q": "能读取 Excel 和 CSV 吗？",
            "a": "常见问题称核心程序可读取 Excel、逗号和制表符分隔的文件。"
          },
          {
            "q": "Orange 是 AI 聊天机器人吗？",
            "a": "不是。它是数据分析工具，核心程序没有与语言模型对话的窗口。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Orange 适合想在自己电脑上通过连接模块来学习或探索机器学习的人。近期插件把许多嵌入计算移到本机，有利于隐私，但仍有控件使用服务器，处理机密数据前请先确认。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[orangedatamining.com](https://orangedatamining.com) — 产品介绍，2026年12月25日查阅。",
          "[Orange FAQ](https://orangedatamining.com/faq/) — 离线使用与服务器例外。",
          "[Orange download page](https://orangedatamining.com/download/) — 安装包与智能应用控制建议。",
          "[Text add-on 1.18.0 release](https://github.com/biolab/orange3-text/releases/tag/1.18.0) — 本地嵌入公告。",
          "[Image Analytics 0.14.0 release](https://github.com/biolab/orange3-imageanalytics/releases/tag/0.14.0) — 本地嵌入公告。",
          "[Text add-on source](https://github.com/biolab/orange3-text) / [Image Analytics source](https://github.com/biolab/orange3-imageanalytics) — 哪些控件调用服务器，2026年12月25日查阅。",
          "[Issue #7371](https://github.com/biolab/orange3/issues/7371) — 关于智能应用控制的用户报告与维护者回复。",
          "[Orange license page](https://orangedatamining.com/license/) — GPL 3.0, University of Ljubljana."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[ilastik 评测](/zh/power-local-llm/ilastik-review) — 交互式图像分析。",
          "[FiftyOne 评测](/zh/power-local-llm/fiftyone-review) — 计算机视觉数据集整理。",
          "[dux 评测](/zh/power-local-llm/dux-review) — 用本地 AI 查询数据文件。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "Orange Data Mining 评测：无需代码做机器学习",
      "description": "想学机器学习，Orange 值得使用：卢布尔雅那大学的免费工具，无需代码，许多嵌入在本机计算。",
      "url": "https://www.promptquorum.com/zh/power-local-llm/orange-data-mining-review",
      "inLanguage": "zh",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "想了解 Orange 在本机处理哪些内容、哪些功能会把数据发到外部的学生、教师和研究人员。"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Orange Data Mining"
        },
        {
          "@type": "Thing",
          "name": "machine learning"
        },
        {
          "@type": "Thing",
          "name": "data mining"
        },
        {
          "@type": "Thing",
          "name": "local AI"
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
        "@id": "https://www.promptquorum.com/zh/power-local-llm/orange-data-mining-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "首页",
          "item": "https://www.promptquorum.com/zh"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/zh/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Orange Data Mining 评测：无需代码做机器学习",
          "item": "https://www.promptquorum.com/zh/power-local-llm/orange-data-mining-review"
        }
      ]
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "مراجعة Orange Data Mining: تعلّم آلي دون شيفرة",
    "seoTitle": "مراجعة Orange Data Mining: تعلّم آلي دون شيفرة",
    "intro": "Orange Data Mining صندوق أدوات مكتبي مجاني من جامعة ليوبليانا للتعلم الآلي وتصوير البيانات: تصل العناصر بدل كتابة الشيفرة.",
    "metaDescription": "يستحق Orange Data Mining التجربة لتعلم التعلم الآلي: مجاني دون شيفرة من جامعة ليوبليانا، ويحسب كثيراً من التضمينات محلياً.",
    "twitterDescription": "يستحق Orange Data Mining التجربة لتعلم التعلم الآلي: مجاني دون شيفرة من جامعة ليوبليانا، ويحسب كثيراً من التضمينات محلياً.",
    "audience": "الطلاب والمعلمون والباحثون الذين يريدون معرفة ما يشغّله Orange على أجهزتهم وما يرسل البيانات خارجها.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة orange data mining",
    "targetKeywords": [
      "مراجعة orange data mining",
      "orange بدون إنترنت",
      "خصوصية orange3",
      "التنقيب في النصوص محليًا orange",
      "تضمين الصور orange",
      "تعلم آلي بدون برمجة"
    ],
    "current_models_mentioned": [
      "Qwen3 Embedding",
      "Harrier",
      "MiniLM"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يتيح لك Orange بناء مسارات التعلم الآلي بوصل عناصر دون كتابة شيفرة، وهو برنامج حر مجاني من جامعة ليوبليانا.** تُدرَّب النماذج التقليدية على حاسوبك، وتحسب إضافتا Text وImage Analytics الأخيرتان كثيراً من التضمينات عليه أيضاً.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستحق Orange Data Mining الاستخدام؟",
        "answer": "نعم إن أردت تعلم التعلم الآلي أو استكشافه دون برمجة: تضع العناصر على لوحة وترى النتائج جداول ورسوماً. يعمل في معظمه دون اتصال، وترسل بعض عناصر التضمين والنص بيانات إلى خادم.",
        "bullets": [
          "مثبّتات لـ Windows وmacOS، وconda أو pip على Linux.",
          "الميزات الإضافية ملحقات من Options ثم Add-ons.",
          "تُنزَّل نماذج التضمين المحلية عند أول استخدام."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Orange Data Mining؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول",
        "anchor": "get-it"
      },
      {
        "label": "إعداد Orange",
        "anchor": "setup"
      },
      {
        "label": "التشغيل مع الذكاء الاصطناعي المحلي",
        "anchor": "local-ai-setup"
      },
      {
        "label": "أمثلة استخدام",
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Orange أداة مرئية مجانية للتعلم الآلي تعمل غالبًا على جهازك مع بعض العناصر المعتمدة على خادم."
          },
          {
            "type": "plain-terms",
            "text": "تضع كتلًا على لوحة وتصلها لتحميل البيانات وتدريب النماذج ورسم المخططات. وهو ليس روبوت محادثة."
          }
        ],
        "items": [
          "صدر الإصدار 3.41.0 في 8 نوفمبر 2026، وآخر تغيير برمجي تحققنا منه بتاريخ 14 ديسمبر 2026.",
          "الذكاء الاصطناعي المحلي: ملحقا Text وImage Analytics الصادران في 22 ديسمبر 2026 يحسبان كثيرًا من التضمينات على جهازك.",
          "انتبه: بعض العناصر ومضمّنات الصور ما تزال ترسل البيانات إلى [api.garaza.io](https://github.com/biolab/orange3-imageanalytics/blob/master/orangecontrib/imageanalytics/image_embedder.py).",
          "المطوّر: Bioinformatics Laboratory في جامعة ليوبليانا، سلوفينيا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تحديد العناصر التي تستخدم خادمًا ناتج عن قراءة شيفرة الملحقات في 25 ديسمبر 2026، لا عن تشغيل البرنامج أو مراقبة الشبكة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**مضمّنات صور غير محلية.** في الشيفرة ترسل VGG-16 وVGG-19 وPainters وDeepLoc وopenface ونسخة Inception v3 غير المحلية الصورَ إلى خادم، بينما يعمل SqueezeNet والمضمّنات الجديدة «local» على جهازك.",
          "**عناصر النص.** صار Document Embedding محليًا، لكن Semantic Viewer واستخراج الكلمات المفتاحية mBERT وتشابه SBERT في Score Documents ما تزال تستدعي خادمًا.",
          "**Smart App Control في Windows** قد يحجب البرنامج. تنصح صفحة التنزيل بإيقافه، وذلك يضعف الحماية من برامج أخرى أيضًا، فقرر بحذر ([issue #7371](https://github.com/biolab/orange3/issues/7371)).",
          "**إحصاءات الاستخدام** لا تُرسل إلا إذا فعّلتها، وهي معطلة افتراضيًا في [الشيفرة](https://github.com/biolab/orange3/blob/master/Orange/canvas/__main__.py)."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو Orange Data Mining؟",
        "content": [
          "**Orange صندوق أدوات للبرمجة المرئية في التنقيب بالبيانات: تضع العناصر على لوحة وتصلها وتفحص النتائج جداول ورسومًا.** يغطي طرقًا معروفة مثل أشجار القرار والتجميع والإسقاطات ويمكن برمجته بلغة Python.",
          "يطوره Bioinformatics Laboratory في جامعة ليوبليانا مع مجتمع مفتوح المصدر. الإصدار الحالي [3.41.0](https://github.com/biolab/orange3/releases/tag/3.41.0) بتاريخ 8 نوفمبر 2026، وأحدث تغيير جوهري وجدناه بتاريخ 14 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول",
        "content": [
          "**Orange مجاني. يتوفر مثبّت لـ Windows وmacOS، ويُثبَّت على Linux عبر conda أو pip.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Windows",
            "طريقة الحصول": "مثبّت أو zip محمول: [orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "الخيار": "macOS",
            "طريقة الحصول": "ملف dmg لـ Apple silicon أو Intel: [orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "conda install orange3 أو pip"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[orangedatamining.com](https://orangedatamining.com)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[orangedatamining.com/privacy](https://orangedatamining.com/privacy/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/biolab/orange3](https://github.com/biolab/orange3) (GPL-3.0 أو أحدث)"
          }
        ],
        "note": "سياسة الخصوصية تخص الموقع، ولم نجد سياسة مستقلة للخادم الذي تستخدمه بعض العناصر."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Orange",
        "content": [
          "**لنظامي Windows وmacOS مثبّتات، ولـ Linux أداة conda أو pip.**"
        ],
        "numberedItems": [
          "نزّل مثبّت Windows أو النسخة المحمولة، أو ملف `.dmg` المناسب لمعالج Mac، من [صفحة التنزيل](https://orangedatamining.com/download/).",
          "ثبّت Orange وافتحه.",
          "من Options ثم Add-ons ثبّت ما تحتاجه مثل Text أو Image Analytics.",
          "اسحب عنصر File إلى اللوحة وحمّل ملف Excel أو CSV أو ملفاً مفصولاً بعلامات جدولة.",
          "صِل عناصر أخرى للاستكشاف والنمذجة والرسم."
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "التشغيل مع الذكاء الاصطناعي المحلي",
        "content": [
          "**يدرّب Orange نماذج التعلم الآلي على جهازك، وليس عميلًا لنماذج المحادثة.** والجانب المحلي من الذكاء الاصطناعي هو التضمين أساسًا، أي تحويل النصوص أو الصور إلى أرقام للتجميع أو التصنيف.",
          "يجعل ملحق Text نموذج Harrier 270M افتراضيًا، إلى جانب MiniLM وE5 Small وBGE-M3 وQwen3 0.6B، وتُنزَّل من Hugging Face عند أول استخدام. ويستخدم Image Analytics محرك ONNX Runtime مع مضمّنات InceptionNeXt وConvNeXt وResNet وInception. وعبارة الأسئلة الشائعة الأقدم عامة، فتحقق من المضمّن المختار."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**نظرة أولى على جدول:** File ثم Data Table وBox Plot.",
          "**التصنيف:** صِل متعلم شجرة قرار ببياناتك وقيّمه.",
          "**التجميع:** التجميع الهرمي أو MDS أو t-SNE لرؤية الصفوف المتشابهة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**لا يعمل Orange على Windows.** تذكر [صفحة التنزيل](https://orangedatamining.com/download/) أن Smart App Control قد يكون السبب ([المشكلة #7371](https://github.com/biolab/orange3/issues/7371)).",
          "**فشل تثبيت إضافة.** تنصح [الأسئلة الشائعة](https://orangedatamining.com/faq/) بأحدث إصدار أو استخدام conda أو pip في الطرفية.",
          "**مدير الإضافات لا يتصل.** هذا [بلاغ من مستخدم](https://github.com/biolab/orange3/issues/6744).",
          "**تحميل نصوص سرية في عنصر يستخدم خادماً.** راجع القائمة قبل التثبيت أولاً."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**الطلاب والمعلمون** الذين يتعلمون التعلم الآلي دون برمجة.",
          "**الباحثون** الراغبون في استكشاف سريع للجداول والنصوص والصور.",
          "**المهتمون بالخصوصية** الذين يختارون المضمّنات المحلية ويتجنبون عناصر الخادم مع البيانات الحساسة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[ilastik](/ar/power-local-llm/ilastik-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص": "GPL-2.0+",
            "الفرق الأساسي": "يدرّب مصنّفًا من خطوطك على الصور"
          },
          {
            "التطبيق": "[FiftyOne](/ar/power-local-llm/fiftyone-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص": "Apache-2.0",
            "الفرق الأساسي": "ينظّم ويقيّم مجموعات بيانات الرؤية الحاسوبية"
          },
          {
            "التطبيق": "[dux](/ar/power-local-llm/dux-review)",
            "المنصات": "Mac, Windows",
            "الترخيص": "MIT",
            "الفرق الأساسي": "أسئلة عن ملفات البيانات بنموذج محلي"
          }
        ],
        "note": "تعالج هذه الأدوات مسائل متقاربة لا متطابقة."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Orange مجاني؟",
            "a": "نعم، فهو برنامج حر برخصة GNU GPL الإصدار 3 أو أحدث."
          },
          {
            "q": "هل يُستخدم من Python؟",
            "a": "نعم، ويربط الموقع بوثائق البرمجة لمكتبة Orange."
          },
          {
            "q": "هل يقرأ ملفات Excel وCSV؟",
            "a": "تقول الأسئلة الشائعة إن النواة تقرأ Excel والملفات المفصولة بفواصل أو علامات جدولة."
          },
          {
            "q": "هل Orange روبوت محادثة؟",
            "a": "لا، فهو أداة تحليل بلا نافذة محادثة مع نموذج لغوي في البرنامج الأساسي."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Orange من يريد تعلم التعلم الآلي أو استكشافه على جهازه بوصل الكتل. نقلت ملحقاته الأخيرة كثيرًا من التضمين إلى جهازك وهذا يفيد الخصوصية، لكن بعض العناصر ما تزال تستخدم خادمًا، فتحقق منها قبل البيانات السرية."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[orangedatamining.com](https://orangedatamining.com) — وصف المنتج، قُرئ في 25 ديسمبر 2026.",
          "[Orange FAQ](https://orangedatamining.com/faq/) — العمل دون اتصال واستثناء الخادم.",
          "[Orange download page](https://orangedatamining.com/download/) — المثبّتات ونصيحة Smart App Control.",
          "[Text add-on 1.18.0 release](https://github.com/biolab/orange3-text/releases/tag/1.18.0) — الإعلان عن التضمين المحلي.",
          "[Image Analytics 0.14.0 release](https://github.com/biolab/orange3-imageanalytics/releases/tag/0.14.0) — الإعلان عن التضمين المحلي.",
          "[Text add-on source](https://github.com/biolab/orange3-text) / [Image Analytics source](https://github.com/biolab/orange3-imageanalytics) — العناصر التي تستدعي خادمًا، قُرئت في 25 ديسمبر 2026.",
          "[Issue #7371](https://github.com/biolab/orange3/issues/7371) — بلاغ مستخدم وردود القائمين على المشروع بشأن Smart App Control.",
          "[Orange license page](https://orangedatamining.com/license/) — GPL 3.0, University of Ljubljana."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة ilastik](/ar/power-local-llm/ilastik-review) — تحليل تفاعلي للصور.",
          "[مراجعة FiftyOne](/ar/power-local-llm/fiftyone-review) — تنظيم بيانات الرؤية الحاسوبية.",
          "[مراجعة dux](/ar/power-local-llm/dux-review) — إجابات محلية عن ملفات البيانات.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "مراجعة Orange Data Mining: تعلّم آلي دون شيفرة",
      "description": "يستحق Orange Data Mining التجربة لتعلم التعلم الآلي: مجاني دون شيفرة من جامعة ليوبليانا، ويحسب كثيراً من التضمينات محلياً.",
      "url": "https://www.promptquorum.com/ar/power-local-llm/orange-data-mining-review",
      "inLanguage": "ar",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "الطلاب والمعلمون والباحثون الذين يريدون معرفة ما يشغّله Orange على أجهزتهم وما يرسل البيانات خارجها."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Orange Data Mining"
        },
        {
          "@type": "Thing",
          "name": "machine learning"
        },
        {
          "@type": "Thing",
          "name": "data mining"
        },
        {
          "@type": "Thing",
          "name": "local AI"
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
        "@id": "https://www.promptquorum.com/ar/power-local-llm/orange-data-mining-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "الرئيسية",
          "item": "https://www.promptquorum.com/ar"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ar/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "مراجعة Orange Data Mining: تعلّم آلي دون شيفرة",
          "item": "https://www.promptquorum.com/ar/power-local-llm/orange-data-mining-review"
        }
      ]
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Orange Data Mining 리뷰: 코드 없는 머신러닝",
    "seoTitle": "Orange Data Mining 리뷰: 코드 없는 머신러닝",
    "intro": "Orange Data Mining은 류블랴나 대학교가 만든 무료 데스크톱 머신러닝·시각화 도구로, 코드 대신 위젯을 연결해 씁니다.",
    "metaDescription": "머신러닝을 배우려면 Orange가 쓸 만합니다. 류블랴나 대학교의 무료 도구로 코드가 필요 없고 많은 임베딩을 로컬에서 계산합니다.",
    "twitterDescription": "머신러닝을 배우려면 Orange가 쓸 만합니다. 류블랴나 대학교의 무료 도구로 코드가 필요 없고 많은 임베딩을 로컬에서 계산합니다.",
    "audience": "Orange가 내 컴퓨터에서 무엇을 처리하고 어떤 기능이 데이터를 밖으로 보내는지 알고 싶은 학생, 교사, 연구자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "orange data mining 리뷰",
    "targetKeywords": [
      "orange data mining 리뷰",
      "orange 데이터 마이닝 오프라인",
      "orange3 개인정보",
      "orange 로컬 텍스트 마이닝",
      "orange 이미지 임베딩",
      "노코드 머신러닝"
    ],
    "current_models_mentioned": [
      "Qwen3 Embedding",
      "Harrier",
      "MiniLM"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Orange는 코드 없이 블록을 연결해 머신러닝 흐름을 만드는 류블랴나 대학교의 무료 오픈소스 소프트웨어입니다.** 전통적인 모델은 내 컴퓨터에서 학습하고, 최신 Text·Image Analytics 애드온은 많은 임베딩도 로컬에서 계산합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Orange Data Mining은 쓸 만합니까?",
        "answer": "프로그래밍 없이 머신러닝을 배우거나 탐색하려면 그렇습니다. 캔버스에 위젯을 놓고 결과를 표와 그래프로 봅니다. 대부분 오프라인으로 동작하며 일부 임베딩·텍스트 위젯은 서버로 데이터를 보냅니다.",
        "bullets": [
          "Windows와 macOS는 설치 파일, Linux는 conda 또는 pip을 씁니다.",
          "추가 기능은 Options의 Add-ons에서 설치하는 애드온입니다.",
          "로컬 임베딩 모델은 처음 사용할 때 내려받습니다."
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
        "label": "설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Orange Data Mining이란?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "Orange 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "로컬 AI로 사용하기",
        "anchor": "local-ai-setup"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "이런 분께 적합합니다",
        "anchor": "who-should-use"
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
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Orange는 주로 내 컴퓨터에서 실행되는 무료 시각적 머신러닝 도구이며 일부 위젯은 서버를 씁니다."
          },
          {
            "type": "plain-terms",
            "text": "캔버스에 블록을 놓고 연결해 데이터를 불러오고 모델을 학습하고 그래프를 그립니다. 챗봇은 아닙니다."
          }
        ],
        "items": [
          "3.41.0 버전은 2026년 11월 8일 출시되었고, 확인한 최신 코드 변경은 2026년 12월 14일입니다.",
          "로컬 AI: 2026년 12월 22일 출시된 Text와 Image Analytics 애드온은 많은 임베딩을 내 컴퓨터에서 계산합니다.",
          "주의: 일부 위젯과 이미지 임베더는 여전히 [api.garaza.io](https://github.com/biolab/orange3-imageanalytics/blob/master/orangecontrib/imageanalytics/image_embedder.py)로 데이터를 보냅니다.",
          "개발: 슬로베니아 류블랴나 대학교 Bioinformatics Laboratory."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "어떤 위젯이 서버를 쓰는지는 2026년 12월 25일에 애드온 소스 코드를 읽어 확인한 것이며, 실행이나 네트워크 관찰 결과가 아닙니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치하기 전에",
        "items": [
          "**로컬이 아닌 이미지 임베더.** 소스상 VGG-16, VGG-19, Painters, DeepLoc, openface, 비로컬 Inception v3는 이미지를 서버로 보냅니다. SqueezeNet과 새 \"local\" 임베더는 내 컴퓨터에서 실행됩니다.",
          "**텍스트 위젯.** Document Embedding은 이제 로컬이지만 Semantic Viewer, mBERT 키워드 추출, Score Documents의 SBERT 유사도는 여전히 서버를 호출합니다.",
          "**Windows 스마트 앱 컨트롤**이 프로그램을 차단할 수 있습니다. 다운로드 페이지는 끄라고 안내하지만 다른 소프트웨어에 대한 보호도 약해지니 신중히 결정하세요([issue #7371](https://github.com/biolab/orange3/issues/7371)).",
          "**사용 통계**는 직접 켠 경우에만 전송되며, [소스 코드](https://github.com/biolab/orange3/blob/master/Orange/canvas/__main__.py)상 기본값은 꺼짐입니다."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Orange Data Mining이란?",
        "content": [
          "**Orange는 데이터 마이닝용 시각적 프로그래밍 도구로, 위젯을 놓고 연결해 표와 그래프로 결과를 확인합니다.** 결정 트리, 군집화, 투영 같은 고전 기법을 제공하며 Python 스크립트도 가능합니다.",
          "류블랴나 대학교 Bioinformatics Laboratory와 오픈소스 커뮤니티가 개발합니다. 현재 버전은 2026년 11월 8일의 [3.41.0](https://github.com/biolab/orange3/releases/tag/3.41.0)이며, 확인한 최근 실질 변경이 2026년 12월 14일이어서 방치 경고 대상이 아닙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**Orange는 무료입니다. Windows와 macOS는 설치 파일이 있고 Linux는 conda나 pip으로 설치합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 방법": "설치 파일 또는 휴대용 zip: [orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "항목": "macOS",
            "받는 방법": "Apple silicon/Intel용 dmg: [orangedatamining.com/download](https://orangedatamining.com/download/)"
          },
          {
            "항목": "Linux",
            "받는 방법": "conda install orange3 또는 pip"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[orangedatamining.com](https://orangedatamining.com)"
          },
          {
            "항목": "개인정보",
            "받는 방법": "[orangedatamining.com/privacy](https://orangedatamining.com/privacy/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/biolab/orange3](https://github.com/biolab/orange3) (GPL-3.0 이상)"
          }
        ],
        "note": "개인정보 처리방침은 웹사이트에 관한 것이며, 일부 위젯이 쓰는 서버 전용 방침은 찾지 못했습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Orange 설정 방법",
        "content": [
          "**Windows와 macOS는 설치 파일, Linux는 conda나 pip을 씁니다.**"
        ],
        "numberedItems": [
          "[다운로드 페이지](https://orangedatamining.com/download/)에서 Windows 설치 파일이나 무설치 zip, 또는 Mac 칩에 맞는 `.dmg`를 받습니다.",
          "설치하고 Orange를 엽니다.",
          "Options에서 Add-ons를 열어 Text나 Image Analytics 등 필요한 것을 설치합니다.",
          "File 위젯을 캔버스에 놓고 Excel, CSV 또는 탭 구분 파일을 불러옵니다.",
          "다른 위젯을 연결해 탐색, 모델링, 시각화를 합니다."
        ]
      },
      "localAi": {
        "id": "local-ai-setup",
        "title": "로컬 AI로 사용하기",
        "content": [
          "**Orange는 머신러닝 모델을 내 컴퓨터에서 학습하며 채팅 모델용 클라이언트가 아닙니다.** 로컬 AI의 핵심은 임베딩으로, 글이나 이미지를 숫자로 바꿔 군집화하거나 분류합니다.",
          "Text 애드온은 Harrier 270M을 기본으로 하고 MiniLM, E5 Small, BGE-M3, Qwen3 0.6B 등도 제공하며 처음 사용할 때 Hugging Face에서 받습니다. Image Analytics는 ONNX Runtime으로 InceptionNeXt, ConvNeXt, ResNet, Inception 임베더를 씁니다. FAQ의 전송 설명은 일반적인 표현이므로 선택한 임베더를 확인하세요."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**표 먼저 보기:** File 다음에 Data Table과 Box Plot.",
          "**분류:** 의사결정나무 학습기를 데이터에 연결하고 평가합니다.",
          "**그룹 나누기:** 계층적 군집, MDS, t-SNE로 비슷한 행을 확인합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**Windows에서 실행되지 않음.** [다운로드 페이지](https://orangedatamining.com/download/)는 Smart App Control을 원인으로 언급합니다([이슈 #7371](https://github.com/biolab/orange3/issues/7371)).",
          "**애드온 설치 실패.** [FAQ](https://orangedatamining.com/faq/)는 최신 버전, 또는 터미널에서 conda나 pip 사용을 권합니다.",
          "**애드온 관리자가 연결되지 않음.** [사용자 보고](https://github.com/biolab/orange3/issues/6744)가 있습니다.",
          "**기밀 텍스트를 서버 위젯에 불러오기.** 먼저 설치 전 확인 목록을 보세요."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "이런 분께 적합합니다",
        "items": [
          "**학생·교사**로, 코드 없이 머신러닝을 배우려는 분.",
          "**연구자**로, 표·글·이미지를 빠르게 살펴보려는 분.",
          "**개인정보에 민감한 분**으로, 민감한 데이터에는 로컬 임베더를 고르고 서버 위젯을 피하는 분."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[ilastik](/ko/power-local-llm/ilastik-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "GPL-2.0+",
            "핵심 차이": "이미지에 칠한 표시로 분류기를 학습"
          },
          {
            "앱": "[FiftyOne](/ko/power-local-llm/fiftyone-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "Apache-2.0",
            "핵심 차이": "컴퓨터 비전 데이터셋을 정리·평가"
          },
          {
            "앱": "[dux](/ko/power-local-llm/dux-review)",
            "플랫폼": "Mac, Windows",
            "라이선스": "MIT",
            "핵심 차이": "로컬 모델로 데이터 파일에 질문"
          }
        ],
        "note": "비슷하지만 다른 문제를 푸는 도구입니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Orange는 무료인가요?",
            "a": "네. GNU GPL 버전 3 이상의 자유 소프트웨어입니다."
          },
          {
            "q": "한국어 글도 다룰 수 있나요?",
            "a": "Document Embedding의 fastText는 언어 목록에 한국어가 있고, 기본 모델 Harrier는 다국어 임베딩 모델입니다."
          },
          {
            "q": "Excel과 CSV를 읽나요?",
            "a": "FAQ에 따르면 본체는 Excel, 쉼표·탭 구분 파일을 읽습니다."
          },
          {
            "q": "Orange는 AI 챗봇인가요?",
            "a": "아닙니다. 데이터 분석 도구이며 본체에는 언어 모델과 대화하는 창이 없습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Orange는 블록을 연결해 내 컴퓨터에서 머신러닝을 배우거나 탐색하려는 사람에게 맞습니다. 최근 애드온이 많은 임베딩을 내 기기로 옮겨 개인정보에 유리하지만 일부 위젯은 여전히 서버를 쓰므로 기밀 데이터 전에 확인하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[orangedatamining.com](https://orangedatamining.com) — 제품 설명, 2026년 12월 25일 확인.",
          "[Orange FAQ](https://orangedatamining.com/faq/) — 오프라인 사용과 서버 예외.",
          "[Orange download page](https://orangedatamining.com/download/) — 설치 파일과 스마트 앱 컨트롤 안내.",
          "[Text add-on 1.18.0 release](https://github.com/biolab/orange3-text/releases/tag/1.18.0) — 로컬 임베딩 발표.",
          "[Image Analytics 0.14.0 release](https://github.com/biolab/orange3-imageanalytics/releases/tag/0.14.0) — 로컬 임베딩 발표.",
          "[Text add-on source](https://github.com/biolab/orange3-text) / [Image Analytics source](https://github.com/biolab/orange3-imageanalytics) — 서버를 호출하는 위젯, 2026년 12월 25일 확인.",
          "[Issue #7371](https://github.com/biolab/orange3/issues/7371) — 스마트 앱 컨트롤에 관한 사용자 보고와 관리자 답변.",
          "[Orange license page](https://orangedatamining.com/license/) — GPL 3.0, University of Ljubljana."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[ilastik 리뷰](/ko/power-local-llm/ilastik-review) — 대화형 이미지 분석.",
          "[FiftyOne 리뷰](/ko/power-local-llm/fiftyone-review) — 컴퓨터 비전 데이터 정리.",
          "[dux 리뷰](/ko/power-local-llm/dux-review) — 데이터 파일을 로컬 AI로 질문.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "Orange Data Mining 리뷰: 코드 없는 머신러닝",
      "description": "머신러닝을 배우려면 Orange가 쓸 만합니다. 류블랴나 대학교의 무료 도구로 코드가 필요 없고 많은 임베딩을 로컬에서 계산합니다.",
      "url": "https://www.promptquorum.com/ko/power-local-llm/orange-data-mining-review",
      "inLanguage": "ko",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "Orange가 내 컴퓨터에서 무엇을 처리하고 어떤 기능이 데이터를 밖으로 보내는지 알고 싶은 학생, 교사, 연구자."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Orange Data Mining"
        },
        {
          "@type": "Thing",
          "name": "machine learning"
        },
        {
          "@type": "Thing",
          "name": "data mining"
        },
        {
          "@type": "Thing",
          "name": "local AI"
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
        "@id": "https://www.promptquorum.com/ko/power-local-llm/orange-data-mining-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "홈",
          "item": "https://www.promptquorum.com/ko"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/ko/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Orange Data Mining 리뷰: 코드 없는 머신러닝",
          "item": "https://www.promptquorum.com/ko/power-local-llm/orange-data-mining-review"
        }
      ]
    }
  }
}
