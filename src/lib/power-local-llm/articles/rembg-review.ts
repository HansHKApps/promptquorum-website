// Rembg Review: MIT background-removal tool (CLI, Python library, HTTP server, Docker); default model bria-rmbg is non-commercial
// Slug: rembg-review
// Sources (read 2026-12-25, no hands-on testing): github.com/danielgatis/rembg (README, pyproject.toml, releases v2.0.80 and v2.0.98, commits),
// huggingface.co/briaai/RMBG-2.0 (model card metadata + gate text), pypi.org/project/rembg. No website of its own. Free: no prices, no currency rows.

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
    "theme": "Image & Video Generation",
    "originalSource": "https://github.com/danielgatis/rembg",
    "nugget": {
      "angle": "The default model is non-commercial",
      "fact": "Since v2.0.80 the default model is bria-rmbg, whose BRIA licence requires a paid agreement for commercial use, although rembg itself is MIT.",
      "sourceUrl": "https://github.com/danielgatis/rembg#models",
      "readDate": "2026-12-25"
    },
    "title": "Rembg Review: The Default Model Is Non-Commercial",
    "seoTitle": "Rembg Review: The Default Model Is Non-Commercial",
    "intro": "[Rembg](https://github.com/danielgatis/rembg) is a free tool by Daniel Gatis that removes the background from images. You can use it from the command line, as a Python library, as an HTTP server or in Docker. This review is based on the project's README, releases and model pages; PromptQuorum has not installed or tested Rembg.",
    "metaDescription": "Rembg removes image backgrounds on your own computer. The code is MIT, but the default BRIA model needs a paid agreement for commercial use.",
    "twitterDescription": "Rembg review: free local background removal, with a licence catch in the default model.",
    "audience": "Developers, shop owners and designers who want background removal on their own machine and need to know which model they may use commercially.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Rembg review",
    "targetKeywords": [
      "rembg review",
      "rembg commercial use",
      "rembg bria license",
      "rembg local background removal",
      "rembg docker server",
      "rembg windows installer",
      "rembg python library"
    ],
    "current_models_mentioned": [
      "BRIA RMBG-2.0",
      "BiRefNet",
      "U2-Net"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Rembg removes image backgrounds locally and its code is MIT-licensed.** **Its default model, bria-rmbg, is not: the README says [BRIA's licence](https://huggingface.co/briaai/RMBG-2.0) requires a paid agreement for commercial use.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can I use Rembg for product photos I sell with?",
        "answer": "Only if the model you pick allows it. The default does not without a BRIA agreement; switch models with `-m` and read that model's licence first.",
        "bullets": [
          "Local models download automatically on first use.",
          "The README lists more than a dozen local models, including BiRefNet and U2-Net.",
          "Two cloud back ends exist but must be chosen explicitly."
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
        "label": "What Is Rembg?",
        "anchor": "what-is-rembg"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What the Sources Confirm",
        "anchor": "features"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Licences and Data Flow",
        "anchor": "data-and-licences"
      },
      {
        "label": "Who It Fits and Who Should Skip It",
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
            "text": "Rembg is an MIT-licensed background remover that runs models on your own computer from a terminal, Python or a local web server."
          },
          {
            "type": "plain-terms",
            "text": "You give it a picture and get a cut-out back; the model doing the work has its own licence."
          }
        ],
        "items": [
          "Latest release 2.0.98, published 24 December 2026.",
          "Runs on Windows, macOS and Linux; the Python package needs Python 3.12 or newer.",
          "The default changed to bria-rmbg with release 2.0.80, a file of about 1.02 GB.",
          "There is no dedicated website; the project lives on GitHub and PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the README, release notes and model card read on 25 December 2026. PromptQuorum has not run Rembg, so cut-out quality and speed are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Licence:** check the model, not only the tool. The BEN3 model adds further use restrictions through its DINOv3 licence.",
          "**Requirements:** Python and a terminal, or Docker; the Windows installers are command-line builds.",
          "**Data:** the withoutbg and atlascloud back ends send your images to those companies.",
          "**Alternative:** if you want a graphical app, see the comparison below."
        ]
      },
      "overview": {
        "id": "what-is-rembg",
        "title": "What Is Rembg?",
        "content": [
          "**Rembg is a background-removal tool that runs ONNX models through onnxruntime.** It can process single files, whole folders, a watched folder or a video frame stream.",
          "The maintainer is Daniel Gatis. The README shows a sponsor and says model sample pages hosted by withoutBG help fund the project through sign-ups."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install Rembg from [PyPI](https://pypi.org/project/rembg/) or take a Windows installer from the [releases page](https://github.com/danielgatis/rembg/releases).**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "pip (CPU)",
            "How to get it": "`pip install \"rembg[cpu,cli]\"`"
          },
          {
            "Option": "pip (NVIDIA)",
            "How to get it": "`pip install \"rembg[gpu,cli]\"`, needs onnxruntime-gpu and CUDA"
          },
          {
            "Option": "Windows",
            "How to get it": "[CPU, ARM64 and GPU command-line installers](https://github.com/danielgatis/rembg/releases)"
          },
          {
            "Option": "Docker",
            "How to get it": "`docker run danielgatis/rembg` (CPU image)"
          },
          {
            "Option": "Website",
            "How to get it": "No dedicated website; use the repository"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/danielgatis/rembg](https://github.com/danielgatis/rembg)"
          }
        ],
        "note": "Free under the MIT licence. The CPU Docker image needs about 1.6 GB of disk, a self-built CUDA image about 11 GB, both without models."
      },
      "features": {
        "id": "features",
        "title": "What the Sources Confirm",
        "content": [
          "**These functions are documented in the README.**"
        ],
        "items": [
          "**Commands** for single files, batch folders with watch mode, an HTTP server with a web interface, raw RGB streams and model downloads.",
          "**Edge handling:** colour decontamination, alpha matting or ViTMatte refinement for hair and soft edges.",
          "**Python API** that accepts bytes, PIL images and NumPy arrays and can reuse one model session.",
          "**Hardware:** NVIDIA CUDA, AMD ROCm on Linux and optional CoreML on Apple devices."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "itemHeadings": true,
        "content": [
          "**What you need depends on the model and the back end.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Python",
            "What the sources say": "3.12 to 3.14 per README"
          },
          {
            "Item": "Default model",
            "What the sources say": "About 1.02 GB download"
          },
          {
            "Item": "Smaller model",
            "What the sources say": "`-m u2net`, coarser edges per README"
          },
          {
            "Item": "macOS",
            "What the sources say": "CPU by default; CoreML optional"
          },
          {
            "Item": "Model folder",
            "What the sources say": "`~/.rembg/models/`"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Licences and Data Flow",
        "content": [
          "**Local models run on your machine; the first use downloads the chosen model.** The withoutbg and atlascloud back ends upload images to their servers and need an API key, and the built-in server refuses them unless started with `--allow-remote-models`.",
          "The BRIA model card describes its weights as open for non-commercial use only and asks you to register for access on Hugging Face; rembg downloads its own copy from the project releases. The licence still applies."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not inspected network traffic. This is not legal advice; read the licence of the model you ship with."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who It Fits and Who Should Skip It",
        "items": [
          "**Fits:** people who script background removal for many images and keep them on their own computer.",
          "**Check first:** businesses, because the default model needs a paid BRIA agreement for commercial work.",
          "**Skip:** if you never use a terminal and want a desktop app."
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
            "App": "[unbagrnd](/power-local-llm/unbagrnd-review)",
            "Platforms": "Windows, macOS, Linux, Android",
            "Price / license": "Free / MIT",
            "Key difference": "Desktop and Android app for background removal"
          },
          {
            "App": "[LocalSR](/power-local-llm/localsr-review)",
            "Platforms": "Windows, macOS, Linux, iOS, Android",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Upscaler for images and video, not a background remover"
          },
          {
            "App": "[Upscayl](/power-local-llm/upscayl-review)",
            "Platforms": "Windows, macOS, Linux",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Desktop upscaler, useful after the cut-out"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Rembg have a graphical interface?",
            "a": "`rembg s` starts a local web server with a browser interface; `--no-ui` turns it off."
          },
          {
            "q": "What happened to my old model folder?",
            "a": "The earlier `~/.u2net/` folder is still read, and `rembg m` copies models to the new layout."
          },
          {
            "q": "Which model does the maintainer suggest for portraits?",
            "a": "The README names birefnet-portrait with `-dc` as a good starting point."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Rembg is a flexible, scriptable background remover for people comfortable with a terminal. The decision that matters is the model: the default is the large bria-rmbg, which the project itself says needs a paid agreement for commercial use. PromptQuorum has not measured quality or speed."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Rembg README](https://github.com/danielgatis/rembg) — install, commands, models and licence notes.",
          "[Rembg releases](https://github.com/danielgatis/rembg/releases) — version 2.0.98 and the default-model change in 2.0.80.",
          "[BRIA RMBG-2.0 model card](https://huggingface.co/briaai/RMBG-2.0) — model licence.",
          "[Rembg on PyPI](https://pypi.org/project/rembg/) — Python requirement."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[unbagrnd Review](/power-local-llm/unbagrnd-review) — a graphical background remover for desktop and Android.",
          "[LocalSR Review](/power-local-llm/localsr-review) — upscaling photos on your own device.",
          "[Upscayl Review](/power-local-llm/upscayl-review) — enlarging images after editing.",
          "[Photo editing and upscaling apps compared](/power-local-llm/local-ai-photo-editing-upscaling-compared) — how photo tools differ, including background removal.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Rembg Review: The Default Model Is Non-Commercial",
      "description": "Rembg removes image backgrounds on your own computer. The code is MIT, but the default BRIA model needs a paid agreement for commercial use.",
      "url": "https://www.promptquorum.com/power-local-llm/rembg-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Rembg"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/rembg-review"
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
          "name": "Rembg Review",
          "item": "https://www.promptquorum.com/power-local-llm/rembg-review"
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
    "theme": "Image & Video Generation",
    "title": "Rembg-Rezension: Das Standardmodell ist nicht kommerziell",
    "seoTitle": "Rembg-Rezension: Standardmodell nicht kommerziell",
    "intro": "[Rembg](https://github.com/danielgatis/rembg) ist ein kostenloses Werkzeug von Daniel Gatis, das den Hintergrund von Bildern entfernt. Es läuft in der Kommandozeile, als Python-Bibliothek, als HTTP-Server oder in Docker. Diese Rezension beruht auf README, Releases und Modellseiten; PromptQuorum hat Rembg weder installiert noch getestet.",
    "metaDescription": "Rembg entfernt Bildhintergründe auf dem eigenen Rechner. Der Code steht unter MIT, doch das Standardmodell von BRIA braucht für Kommerz einen Vertrag.",
    "twitterDescription": "Rembg: kostenlose lokale Hintergrundentfernung, mit Lizenzhaken beim Standardmodell.",
    "audience": "Entwickler, Händler und Designer, die Hintergründe auf eigener Hardware entfernen wollen und wissen müssen, welches Modell sie gewerblich nutzen dürfen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Rembg Rezension",
    "targetKeywords": [
      "rembg rezension",
      "rembg kommerzielle nutzung",
      "rembg bria lizenz",
      "hintergrund entfernen lokal",
      "rembg docker server",
      "rembg windows installer",
      "rembg python bibliothek"
    ],
    "current_models_mentioned": [
      "BRIA RMBG-2.0",
      "BiRefNet",
      "U2-Net"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Rembg entfernt Bildhintergründe lokal, der Code steht unter der MIT-Lizenz.** **Das Standardmodell bria-rmbg nicht: Laut README verlangt [BRIAs Lizenz](https://huggingface.co/briaai/RMBG-2.0) für gewerbliche Nutzung eine kostenpflichtige Vereinbarung.**",
    "quickAnswerTop": {
      "de": {
        "question": "Darf ich Rembg für Produktfotos nutzen, mit denen ich verkaufe?",
        "answer": "Nur wenn das gewählte Modell das erlaubt. Das Standardmodell ohne BRIA-Vertrag nicht; wählen Sie mit `-m` ein anderes und lesen Sie vorher dessen Lizenz.",
        "bullets": [
          "Lokale Modelle werden beim ersten Gebrauch automatisch geladen.",
          "Die README nennt mehr als ein Dutzend lokale Modelle, darunter BiRefNet und U2-Net.",
          "Zwei Cloud-Backends gibt es, sie müssen aber ausdrücklich gewählt werden."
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
        "label": "Was ist Rembg?",
        "anchor": "what-is-rembg"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Was die Quellen bestätigen",
        "anchor": "features"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Lizenzen und Datenfluss",
        "anchor": "data-and-licences"
      },
      {
        "label": "Für wen es passt und für wen nicht",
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
            "text": "Rembg ist ein MIT-lizenzierter Hintergrundentferner, der Modelle auf dem eigenen Rechner per Terminal, Python oder lokalem Webserver ausführt."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben ein Bild hinein und erhalten den Freisteller; das arbeitende Modell hat eine eigene Lizenz."
          }
        ],
        "items": [
          "Neueste Version 2.0.98, veröffentlicht am 24. Dezember 2026.",
          "Läuft unter Windows, macOS und Linux; das Python-Paket braucht Python 3.12 oder neuer.",
          "Seit Version 2.0.80 ist bria-rmbg Standard, eine Datei von etwa 1,02 GB.",
          "Eine eigene Website gibt es nicht; das Projekt liegt auf GitHub und PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind README, Versionshinweise und Modellkarte, gelesen am 25. Dezember 2026. PromptQuorum hat Rembg nicht ausgeführt, Qualität und Tempo sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Lizenz:** Prüfen Sie das Modell, nicht nur das Werkzeug. Das Modell BEN3 bringt durch die DINOv3-Lizenz weitere Nutzungsverbote mit.",
          "**Voraussetzungen:** Python und Terminal oder Docker; die Windows-Installer sind Kommandozeilenversionen.",
          "**Daten:** Die Backends withoutbg und atlascloud senden Ihre Bilder an diese Firmen.",
          "**Alternative:** Für eine grafische App siehe den Vergleich unten."
        ]
      },
      "overview": {
        "id": "what-is-rembg",
        "title": "Was ist Rembg?",
        "content": [
          "**Rembg ist ein Freistell-Werkzeug, das ONNX-Modelle über onnxruntime ausführt.** Es verarbeitet Einzeldateien, Ordner, überwachte Ordner oder einen Videobild-Strom.",
          "Betreuer ist Daniel Gatis. Die README zeigt einen Sponsor und sagt, dass Anmeldungen über die Beispielseiten von withoutBG das Projekt mitfinanzieren."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Installieren Sie Rembg über [PyPI](https://pypi.org/project/rembg/) oder holen Sie einen Windows-Installer von der [Release-Seite](https://github.com/danielgatis/rembg/releases).**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "pip (CPU)",
            "So bekommen Sie es": "`pip install \"rembg[cpu,cli]\"`"
          },
          {
            "Option": "pip (NVIDIA)",
            "So bekommen Sie es": "`pip install \"rembg[gpu,cli]\"`, braucht onnxruntime-gpu und CUDA"
          },
          {
            "Option": "Windows",
            "So bekommen Sie es": "[Kommandozeilen-Installer für CPU, ARM64, GPU](https://github.com/danielgatis/rembg/releases)"
          },
          {
            "Option": "Docker",
            "So bekommen Sie es": "`docker run danielgatis/rembg` (CPU-Image)"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "Keine eigene Website; Repository nutzen"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[github.com/danielgatis/rembg](https://github.com/danielgatis/rembg)"
          }
        ],
        "note": "Kostenlos unter MIT-Lizenz. Das CPU-Docker-Image braucht etwa 1,6 GB, ein selbst gebautes CUDA-Image etwa 11 GB, jeweils ohne Modelle."
      },
      "features": {
        "id": "features",
        "title": "Was die Quellen bestätigen",
        "content": [
          "**Diese Funktionen sind in der README dokumentiert.**"
        ],
        "items": [
          "**Befehle** für Einzeldateien, Ordner mit Überwachungsmodus, HTTP-Server mit Weboberfläche, rohe RGB-Ströme und Modell-Downloads.",
          "**Kanten:** Farbsaum-Entfernung, Alpha-Matting oder ViTMatte für Haare und weiche Ränder.",
          "**Python-API** für Bytes, PIL-Bilder und NumPy-Arrays mit wiederverwendbarer Modell-Session.",
          "**Hardware:** NVIDIA CUDA, AMD ROCm unter Linux und optional CoreML auf Apple-Geräten."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Anforderungen",
        "itemHeadings": true,
        "content": [
          "**Der Bedarf hängt von Modell und Backend ab.**"
        ],
        "columns": [
          "Punkt",
          "Angabe der Quellen"
        ],
        "rows": [
          {
            "Punkt": "Python",
            "Angabe der Quellen": "3.12 bis 3.14 laut README"
          },
          {
            "Punkt": "Standardmodell",
            "Angabe der Quellen": "Etwa 1,02 GB Download"
          },
          {
            "Punkt": "Kleineres Modell",
            "Angabe der Quellen": "`-m u2net`, gröbere Kanten laut README"
          },
          {
            "Punkt": "macOS",
            "Angabe der Quellen": "Standardmäßig CPU; CoreML optional"
          },
          {
            "Punkt": "Modellordner",
            "Angabe der Quellen": "`~/.rembg/models/`"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Lizenzen und Datenfluss",
        "content": [
          "**Lokale Modelle laufen auf Ihrem Rechner; beim ersten Einsatz wird das gewählte Modell geladen.** Die Backends withoutbg und atlascloud laden Bilder auf deren Server und brauchen einen API-Schlüssel; der eingebaute Server lehnt sie ohne `--allow-remote-models` ab.",
          "Die BRIA-Modellkarte nennt die Gewichte nur für nicht kommerzielle Nutzung offen und verlangt eine Registrierung bei Hugging Face; Rembg lädt eine eigene Kopie aus den Projekt-Releases. Die Lizenz gilt trotzdem."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat den Netzwerkverkehr nicht geprüft. Dies ist keine Rechtsberatung; lesen Sie die Lizenz des Modells, das Sie einsetzen."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt und für wen nicht",
        "items": [
          "**Passt:** für alle, die viele Bilder per Skript freistellen und auf dem eigenen Rechner behalten.",
          "**Vorher prüfen:** Unternehmen, weil das Standardmodell gewerblich einen BRIA-Vertrag braucht.",
          "**Nicht passend:** wer nie ein Terminal nutzt und eine Desktop-App will."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Wettbewerber und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[unbagrnd](/de/power-local-llm/unbagrnd-review)",
            "Plattformen": "Windows, macOS, Linux, Android",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Hauptunterschied": "Desktop- und Android-App zum Freistellen"
          },
          {
            "App": "[LocalSR](/de/power-local-llm/localsr-review)",
            "Plattformen": "Windows, macOS, Linux, iOS, Android",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Hauptunterschied": "Upscaler für Bild und Video, kein Freisteller"
          },
          {
            "App": "[Upscayl](/de/power-local-llm/upscayl-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Hauptunterschied": "Desktop-Upscaler, nützlich nach dem Freistellen"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Hat Rembg eine grafische Oberfläche?",
            "a": "`rembg s` startet einen lokalen Webserver mit Browser-Oberfläche; `--no-ui` schaltet sie ab."
          },
          {
            "q": "Was ist mit meinem alten Modellordner?",
            "a": "Der frühere Ordner `~/.u2net/` wird weiter gelesen, `rembg m` kopiert Modelle ins neue Schema."
          },
          {
            "q": "Welches Modell empfiehlt der Betreuer für Porträts?",
            "a": "Die README nennt birefnet-portrait mit `-dc` als guten Start."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Rembg ist ein flexibler, skriptfähiger Freisteller für Menschen, die mit dem Terminal umgehen können. Entscheidend ist das Modell: Standard ist das große bria-rmbg, das laut Projekt für gewerbliche Nutzung einen kostenpflichtigen Vertrag braucht. Qualität und Tempo hat PromptQuorum nicht gemessen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Rembg-README](https://github.com/danielgatis/rembg) — Installation, Befehle, Modelle und Lizenzhinweise.",
          "[Rembg-Releases](https://github.com/danielgatis/rembg/releases) — Version 2.0.98 und der Wechsel des Standardmodells in 2.0.80.",
          "[Modellkarte BRIA RMBG-2.0](https://huggingface.co/briaai/RMBG-2.0) — Modelllizenz.",
          "[Rembg auf PyPI](https://pypi.org/project/rembg/) — Python-Anforderung."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[unbagrnd-Rezension](/de/power-local-llm/unbagrnd-review) — grafischer Freisteller für Desktop und Android.",
          "[LocalSR-Rezension](/de/power-local-llm/localsr-review) — Fotos auf dem eigenen Gerät hochskalieren.",
          "[Upscayl-Rezension](/de/power-local-llm/upscayl-review) — Bilder nach der Bearbeitung vergrößern.",
          "[Apps zur Fotobearbeitung und zum Upscaling im Vergleich](/de/power-local-llm/local-ai-photo-editing-upscaling-compared) — wie sich Fotowerkzeuge unterscheiden, auch beim Freistellen.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — alle Werkzeuge für lokale KI."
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
    "theme": "Image & Video Generation",
    "title": "Test de Rembg : le modèle par défaut est non commercial",
    "seoTitle": "Test de Rembg : modèle par défaut non commercial",
    "intro": "[Rembg](https://github.com/danielgatis/rembg) est un outil gratuit de Daniel Gatis qui supprime l’arrière-plan des images, en ligne de commande, en bibliothèque Python, en serveur HTTP ou dans Docker. Ce test repose sur le README, les versions et les fiches de modèles ; PromptQuorum n’a ni installé ni testé Rembg.",
    "metaDescription": "Rembg détoure des images sur votre ordinateur. Le code est sous licence MIT, mais le modèle BRIA par défaut exige un accord payant en usage commercial.",
    "twitterDescription": "Rembg : détourage local et gratuit, avec un piège de licence sur le modèle par défaut.",
    "audience": "Développeurs, commerçants et graphistes qui veulent détourer sur leur machine et savoir quel modèle ils peuvent utiliser commercialement.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test Rembg",
    "targetKeywords": [
      "rembg avis",
      "rembg usage commercial",
      "rembg licence bria",
      "détourage local ia",
      "rembg serveur docker",
      "rembg installateur windows",
      "rembg bibliothèque python"
    ],
    "current_models_mentioned": [
      "BRIA RMBG-2.0",
      "BiRefNet",
      "U2-Net"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Rembg détoure en local et son code est sous licence MIT.** **Pas son modèle par défaut, bria-rmbg : selon le README, la [licence de BRIA](https://huggingface.co/briaai/RMBG-2.0) exige un accord payant pour un usage commercial.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Puis-je utiliser Rembg pour des photos de produits que je vends ?",
        "answer": "Seulement si le modèle choisi le permet. Celui par défaut ne le permet pas sans accord BRIA ; changez avec `-m` et lisez d’abord sa licence.",
        "bullets": [
          "Les modèles locaux se téléchargent automatiquement au premier usage.",
          "Le README liste plus d’une douzaine de modèles locaux, dont BiRefNet et U2-Net.",
          "Deux services cloud existent mais doivent être choisis explicitement."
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
        "label": "Qu’est-ce que Rembg ?",
        "anchor": "what-is-rembg"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Ce que les sources confirment",
        "anchor": "features"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Licences et circulation des données",
        "anchor": "data-and-licences"
      },
      {
        "label": "Pour qui, et pour qui pas",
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
            "text": "Rembg est un détoureur sous licence MIT qui exécute des modèles sur votre ordinateur depuis un terminal, Python ou un serveur web local."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui donnez une image et recevez le détourage ; le modèle qui travaille a sa propre licence."
          }
        ],
        "items": [
          "Dernière version 2.0.98, publiée le 24 décembre 2026.",
          "Fonctionne sous Windows, macOS et Linux ; le paquet Python demande Python 3.12 ou plus.",
          "Depuis la version 2.0.80, le modèle par défaut est bria-rmbg, un fichier d’environ 1,02 Go.",
          "Pas de site dédié : le projet vit sur GitHub et PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le README, les notes de version et la fiche du modèle lus le 25 décembre 2026. PromptQuorum n’a pas exécuté Rembg : ni qualité ni vitesse ne sont évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Licence :** vérifiez le modèle, pas seulement l’outil. Le modèle BEN3 ajoute des restrictions via la licence DINOv3.",
          "**Prérequis :** Python et un terminal, ou Docker ; les installateurs Windows sont en ligne de commande.",
          "**Données :** les services withoutbg et atlascloud reçoivent vos images.",
          "**Alternative :** pour une application graphique, voyez le comparatif ci-dessous."
        ]
      },
      "overview": {
        "id": "what-is-rembg",
        "title": "Qu’est-ce que Rembg ?",
        "content": [
          "**Rembg est un outil de détourage qui exécute des modèles ONNX avec onnxruntime.** Il traite des fichiers, des dossiers, un dossier surveillé ou un flux d’images vidéo.",
          "Daniel Gatis en est le mainteneur. Le README affiche un sponsor et indique que les inscriptions via les pages d’exemples de withoutBG financent en partie le projet."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Installez Rembg depuis [PyPI](https://pypi.org/project/rembg/) ou prenez un installateur Windows sur la [page des versions](https://github.com/danielgatis/rembg/releases).**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "pip (CPU)",
            "Comment l’obtenir": "`pip install \"rembg[cpu,cli]\"`"
          },
          {
            "Option": "pip (NVIDIA)",
            "Comment l’obtenir": "`pip install \"rembg[gpu,cli]\"`, avec onnxruntime-gpu et CUDA"
          },
          {
            "Option": "Windows",
            "Comment l’obtenir": "[Installateurs CLI : CPU, ARM64, GPU](https://github.com/danielgatis/rembg/releases)"
          },
          {
            "Option": "Docker",
            "Comment l’obtenir": "`docker run danielgatis/rembg` (image CPU)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "Aucun site dédié ; voir le dépôt"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/danielgatis/rembg](https://github.com/danielgatis/rembg)"
          }
        ],
        "note": "Gratuit sous licence MIT. L’image Docker CPU occupe environ 1,6 Go, une image CUDA construite soi-même environ 11 Go, sans les modèles."
      },
      "features": {
        "id": "features",
        "title": "Ce que les sources confirment",
        "content": [
          "**Ces fonctions sont documentées dans le README.**"
        ],
        "items": [
          "**Commandes** pour un fichier, des dossiers avec surveillance, un serveur HTTP avec interface web, des flux RGB bruts et le téléchargement des modèles.",
          "**Contours :** décontamination des couleurs, alpha matting ou affinage ViTMatte pour les cheveux et bords doux.",
          "**API Python** pour octets, images PIL et tableaux NumPy, avec session réutilisable.",
          "**Matériel :** NVIDIA CUDA, AMD ROCm sous Linux et CoreML en option sur Apple."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "itemHeadings": true,
        "content": [
          "**Les besoins dépendent du modèle et du moteur.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Python",
            "Ce que disent les sources": "3.12 à 3.14 selon le README"
          },
          {
            "Élément": "Modèle par défaut",
            "Ce que disent les sources": "Environ 1,02 Go à télécharger"
          },
          {
            "Élément": "Modèle plus léger",
            "Ce que disent les sources": "`-m u2net`, contours plus grossiers"
          },
          {
            "Élément": "macOS",
            "Ce que disent les sources": "CPU par défaut ; CoreML en option"
          },
          {
            "Élément": "Dossier des modèles",
            "Ce que disent les sources": "`~/.rembg/models/`"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Licences et circulation des données",
        "content": [
          "**Les modèles locaux tournent sur votre machine ; le modèle choisi est téléchargé au premier usage.** Les services withoutbg et atlascloud envoient les images à leurs serveurs et exigent une clé API ; le serveur intégré les refuse sans `--allow-remote-models`.",
          "La fiche du modèle BRIA présente ses poids comme ouverts au seul usage non commercial et demande une inscription sur Hugging Face ; Rembg télécharge sa propre copie depuis les versions du projet. La licence s’applique quand même."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas inspecté le trafic réseau. Ceci n’est pas un conseil juridique ; lisez la licence du modèle que vous utilisez."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui, et pour qui pas",
        "items": [
          "**Convient :** à qui détoure de nombreuses images par script et les garde chez soi.",
          "**À vérifier :** les entreprises, car le modèle par défaut exige un accord BRIA pour un usage commercial.",
          "**Pas pour vous :** si vous n’ouvrez jamais un terminal et voulez une application de bureau."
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
            "Application": "[unbagrnd](/fr/power-local-llm/unbagrnd-review)",
            "Plateformes": "Windows, macOS, Linux, Android",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Application de détourage pour bureau et Android"
          },
          {
            "Application": "[LocalSR](/fr/power-local-llm/localsr-review)",
            "Plateformes": "Windows, macOS, Linux, iOS, Android",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Agrandit images et vidéos, ne détoure pas"
          },
          {
            "Application": "[Upscayl](/fr/power-local-llm/upscayl-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "Upscaler de bureau, utile après le détourage"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Rembg a-t-il une interface graphique ?",
            "a": "`rembg s` démarre un serveur web local avec interface navigateur ; `--no-ui` la désactive."
          },
          {
            "q": "Que devient mon ancien dossier de modèles ?",
            "a": "L’ancien dossier `~/.u2net/` reste lu, et `rembg m` copie les modèles vers la nouvelle organisation."
          },
          {
            "q": "Quel modèle conseille le mainteneur pour les portraits ?",
            "a": "Le README cite birefnet-portrait avec `-dc` comme bon point de départ."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Rembg est un détoureur souple et scriptable pour qui maîtrise le terminal. Le point décisif est le modèle : celui par défaut, le volumineux bria-rmbg, exige selon le projet un accord payant pour un usage commercial. PromptQuorum n’a mesuré ni la qualité ni la vitesse."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README de Rembg](https://github.com/danielgatis/rembg) — installation, commandes, modèles et licences.",
          "[Versions de Rembg](https://github.com/danielgatis/rembg/releases) — version 2.0.98 et changement de modèle dans la 2.0.80.",
          "[Fiche BRIA RMBG-2.0](https://huggingface.co/briaai/RMBG-2.0) — licence du modèle.",
          "[Rembg sur PyPI](https://pypi.org/project/rembg/) — version de Python requise."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de unbagrnd](/fr/power-local-llm/unbagrnd-review) — détourage graphique pour bureau et Android.",
          "[Test de LocalSR](/fr/power-local-llm/localsr-review) — agrandir des photos sur son appareil.",
          "[Test de Upscayl](/fr/power-local-llm/upscayl-review) — agrandir les images après retouche.",
          "[Comparatif des applis de retouche photo et d’upscaling](/fr/power-local-llm/local-ai-photo-editing-upscaling-compared) — les différences entre outils photo, détourage compris.",
          "[Annuaire des applications d’IA locale](/fr/directory) — tous les outils d’IA locale."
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
    "theme": "Image & Video Generation",
    "title": "Análisis de Rembg: el modelo por defecto no es comercial",
    "seoTitle": "Análisis de Rembg: modelo por defecto no comercial",
    "intro": "[Rembg](https://github.com/danielgatis/rembg) es una herramienta gratuita de Daniel Gatis que elimina el fondo de las imágenes, desde la terminal, como biblioteca Python, como servidor HTTP o en Docker. Este análisis se basa en el README, las versiones y las fichas de modelos; PromptQuorum no ha instalado ni probado Rembg.",
    "metaDescription": "Rembg quita el fondo de imágenes en tu equipo. El código es MIT, pero el modelo BRIA por defecto exige un acuerdo de pago para el uso comercial.",
    "twitterDescription": "Rembg: quitar fondos en local y gratis, con una trampa de licencia en el modelo por defecto.",
    "audience": "Desarrolladores, tiendas y diseñadores que quieren quitar fondos en su equipo y saber qué modelo pueden usar comercialmente.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de Rembg",
    "targetKeywords": [
      "rembg análisis",
      "rembg uso comercial",
      "rembg licencia bria",
      "quitar fondo en local ia",
      "rembg servidor docker",
      "rembg instalador windows",
      "rembg biblioteca python"
    ],
    "current_models_mentioned": [
      "BRIA RMBG-2.0",
      "BiRefNet",
      "U2-Net"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Rembg quita fondos en local y su código tiene licencia MIT.** **Su modelo por defecto, bria-rmbg, no: según el README, la [licencia de BRIA](https://huggingface.co/briaai/RMBG-2.0) exige un acuerdo de pago para el uso comercial.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puedo usar Rembg para fotos de productos que vendo?",
        "answer": "Solo si el modelo elegido lo permite. El predeterminado no, sin un acuerdo con BRIA; cambia con `-m` y lee antes su licencia.",
        "bullets": [
          "Los modelos locales se descargan solos en el primer uso.",
          "El README enumera más de una docena de modelos locales, como BiRefNet y U2-Net.",
          "Hay dos servicios en la nube, pero hay que elegirlos expresamente."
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
        "label": "¿Qué es Rembg?",
        "anchor": "what-is-rembg"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Lo que confirman las fuentes",
        "anchor": "features"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Licencias y flujo de datos",
        "anchor": "data-and-licences"
      },
      {
        "label": "Para quién es y para quién no",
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
            "text": "Rembg es un quitafondos con licencia MIT que ejecuta modelos en tu equipo desde la terminal, Python o un servidor web local."
          },
          {
            "type": "plain-terms",
            "text": "Le das una imagen y devuelve el recorte; el modelo que trabaja tiene su propia licencia."
          }
        ],
        "items": [
          "Última versión 2.0.98, publicada el 24 de diciembre de 2026.",
          "Funciona en Windows, macOS y Linux; el paquete Python requiere Python 3.12 o superior.",
          "Desde la versión 2.0.80 el modelo por defecto es bria-rmbg, un archivo de unos 1,02 GB.",
          "No tiene web propia: el proyecto está en GitHub y PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el README, las notas de versión y la ficha del modelo leídos el 25 de diciembre de 2026. PromptQuorum no ha ejecutado Rembg: no evalúa calidad ni velocidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Licencia:** revisa el modelo, no solo la herramienta. El modelo BEN3 añade restricciones por la licencia DINOv3.",
          "**Requisitos:** Python y terminal, o Docker; los instaladores de Windows son de línea de comandos.",
          "**Datos:** los servicios withoutbg y atlascloud reciben tus imágenes.",
          "**Alternativa:** si quieres una app gráfica, mira la comparación de abajo."
        ]
      },
      "overview": {
        "id": "what-is-rembg",
        "title": "¿Qué es Rembg?",
        "content": [
          "**Rembg es una herramienta de recorte de fondos que ejecuta modelos ONNX con onnxruntime.** Procesa archivos, carpetas, una carpeta vigilada o un flujo de fotogramas.",
          "Lo mantiene Daniel Gatis. El README muestra un patrocinador y dice que los registros a través de las páginas de ejemplos de withoutBG ayudan a financiar el proyecto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Instala Rembg desde [PyPI](https://pypi.org/project/rembg/) o descarga un instalador de Windows en la [página de versiones](https://github.com/danielgatis/rembg/releases).**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "pip (CPU)",
            "Cómo obtenerlo": "`pip install \"rembg[cpu,cli]\"`"
          },
          {
            "Opción": "pip (NVIDIA)",
            "Cómo obtenerlo": "`pip install \"rembg[gpu,cli]\"`, con onnxruntime-gpu y CUDA"
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "[Instaladores de consola: CPU, ARM64, GPU](https://github.com/danielgatis/rembg/releases)"
          },
          {
            "Opción": "Docker",
            "Cómo obtenerlo": "`docker run danielgatis/rembg` (imagen CPU)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "Sin web propia; usa el repositorio"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/danielgatis/rembg](https://github.com/danielgatis/rembg)"
          }
        ],
        "note": "Gratis con licencia MIT. La imagen Docker de CPU ocupa unos 1,6 GB y una imagen CUDA propia unos 11 GB, sin modelos."
      },
      "features": {
        "id": "features",
        "title": "Lo que confirman las fuentes",
        "content": [
          "**Estas funciones están documentadas en el README.**"
        ],
        "items": [
          "**Comandos** para un archivo, carpetas con vigilancia, servidor HTTP con interfaz web, flujos RGB y descarga de modelos.",
          "**Bordes:** descontaminación de color, alpha matting o refinado ViTMatte para pelo y bordes suaves.",
          "**API de Python** para bytes, imágenes PIL y matrices NumPy, con sesión reutilizable.",
          "**Hardware:** NVIDIA CUDA, AMD ROCm en Linux y CoreML opcional en Apple."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**Lo que necesitas depende del modelo y del motor.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Python",
            "Qué dicen las fuentes": "3.12 a 3.14 según el README"
          },
          {
            "Elemento": "Modelo por defecto",
            "Qué dicen las fuentes": "Unos 1,02 GB de descarga"
          },
          {
            "Elemento": "Modelo más ligero",
            "Qué dicen las fuentes": "`-m u2net`, bordes más toscos"
          },
          {
            "Elemento": "macOS",
            "Qué dicen las fuentes": "CPU por defecto; CoreML opcional"
          },
          {
            "Elemento": "Carpeta de modelos",
            "Qué dicen las fuentes": "`~/.rembg/models/`"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Licencias y flujo de datos",
        "content": [
          "**Los modelos locales se ejecutan en tu equipo; el elegido se descarga en el primer uso.** Los servicios withoutbg y atlascloud suben las imágenes a sus servidores y piden una clave API; el servidor integrado los rechaza sin `--allow-remote-models`.",
          "La ficha del modelo BRIA describe sus pesos como abiertos solo para uso no comercial y pide registrarse en Hugging Face; Rembg descarga su propia copia desde las versiones del proyecto. La licencia se aplica igualmente."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha inspeccionado el tráfico de red. Esto no es asesoramiento legal; lee la licencia del modelo que uses."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es y para quién no",
        "items": [
          "**Encaja:** con quien recorta muchas imágenes con scripts y las conserva en su equipo.",
          "**Revísalo antes:** empresas, porque el modelo por defecto exige un acuerdo con BRIA para uso comercial.",
          "**No es para ti:** si nunca usas la terminal y quieres una app de escritorio."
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
            "App": "[unbagrnd](/es/power-local-llm/unbagrnd-review)",
            "Plataformas": "Windows, macOS, Linux, Android",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "App de escritorio y Android para quitar fondos"
          },
          {
            "App": "[LocalSR](/es/power-local-llm/localsr-review)",
            "Plataformas": "Windows, macOS, Linux, iOS, Android",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Amplía imágenes y vídeo, no quita fondos"
          },
          {
            "App": "[Upscayl](/es/power-local-llm/upscayl-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia principal": "Ampliador de escritorio, útil tras el recorte"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Rembg tiene interfaz gráfica?",
            "a": "`rembg s` inicia un servidor web local con interfaz en el navegador; `--no-ui` la desactiva."
          },
          {
            "q": "¿Qué pasa con mi antigua carpeta de modelos?",
            "a": "La anterior `~/.u2net/` se sigue leyendo y `rembg m` copia los modelos a la nueva estructura."
          },
          {
            "q": "¿Qué modelo sugiere el responsable para retratos?",
            "a": "El README menciona birefnet-portrait con `-dc` como buen punto de partida."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Rembg es un quitafondos flexible y programable para quien se maneja con la terminal. Lo decisivo es el modelo: el predeterminado, el pesado bria-rmbg, exige según el propio proyecto un acuerdo de pago para uso comercial. PromptQuorum no ha medido calidad ni velocidad."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de Rembg](https://github.com/danielgatis/rembg) — instalación, comandos, modelos y licencias.",
          "[Versiones de Rembg](https://github.com/danielgatis/rembg/releases) — versión 2.0.98 y el cambio de modelo en la 2.0.80.",
          "[Ficha BRIA RMBG-2.0](https://huggingface.co/briaai/RMBG-2.0) — licencia del modelo.",
          "[Rembg en PyPI](https://pypi.org/project/rembg/) — requisito de Python."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de unbagrnd](/es/power-local-llm/unbagrnd-review) — quitafondos gráfico para escritorio y Android.",
          "[Análisis de LocalSR](/es/power-local-llm/localsr-review) — ampliar fotos en tu dispositivo.",
          "[Análisis de Upscayl](/es/power-local-llm/upscayl-review) — agrandar imágenes después de editar.",
          "[Comparativa de apps de edición de fotos y escalado](/es/power-local-llm/local-ai-photo-editing-upscaling-compared) — en qué se diferencian las herramientas de foto, incluido el recorte.",
          "[Directorio de apps de IA local](/es/directory) — el catálogo de herramientas de IA local."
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
    "theme": "Image & Video Generation",
    "title": "Análise do Rembg: o modelo padrão não é comercial",
    "seoTitle": "Análise do Rembg: o modelo padrão não é comercial",
    "intro": "O [Rembg](https://github.com/danielgatis/rembg) é uma ferramenta gratuita de Daniel Gatis que remove o fundo de imagens, pela linha de comando, como biblioteca Python, como servidor HTTP ou no Docker. Esta análise se baseia no README, nas versões e nas fichas de modelos; a PromptQuorum não instalou nem testou o Rembg.",
    "metaDescription": "O Rembg remove o fundo de imagens no seu computador. O código é MIT, mas o modelo BRIA usado por padrão exige um acordo pago para uso comercial.",
    "twitterDescription": "Rembg: remoção de fundo local e gratuita, com uma armadilha de licença no modelo padrão.",
    "audience": "Desenvolvedores, lojistas e designers que querem remover fundos na própria máquina e saber qual modelo podem usar comercialmente.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Rembg",
    "targetKeywords": [
      "rembg análise",
      "rembg uso comercial",
      "rembg licença bria",
      "remover fundo local ia",
      "rembg servidor docker",
      "rembg instalador windows",
      "rembg biblioteca python"
    ],
    "current_models_mentioned": [
      "BRIA RMBG-2.0",
      "BiRefNet",
      "U2-Net"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O Rembg remove fundos localmente e o código tem licença MIT.** **O modelo padrão, bria-rmbg, não: segundo o README, a [licença da BRIA](https://huggingface.co/briaai/RMBG-2.0) exige um acordo pago para uso comercial.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Posso usar o Rembg em fotos de produtos que vendo?",
        "answer": "Só se o modelo escolhido permitir. O padrão não permite sem um acordo com a BRIA; troque com `-m` e leia antes a licença.",
        "bullets": [
          "Os modelos locais são baixados sozinhos no primeiro uso.",
          "O README lista mais de uma dúzia de modelos locais, como BiRefNet e U2-Net.",
          "Há dois serviços na nuvem, mas precisam ser escolhidos de propósito."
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
        "label": "O que é o Rembg?",
        "anchor": "what-is-rembg"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "O que as fontes confirmam",
        "anchor": "features"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Licenças e fluxo de dados",
        "anchor": "data-and-licences"
      },
      {
        "label": "Para quem serve e para quem não serve",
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
            "text": "O Rembg é um removedor de fundo com licença MIT que roda modelos no seu computador pelo terminal, Python ou um servidor web local."
          },
          {
            "type": "plain-terms",
            "text": "Você entrega uma imagem e recebe o recorte; o modelo que faz o trabalho tem licença própria."
          }
        ],
        "items": [
          "Versão mais recente 2.0.98, publicada em 24 de dezembro de 2026.",
          "Roda no Windows, macOS e Linux; o pacote Python exige Python 3.12 ou superior.",
          "Desde a versão 2.0.80 o padrão é o bria-rmbg, um arquivo de cerca de 1,02 GB.",
          "Não há site próprio: o projeto fica no GitHub e no PyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no README, nas notas de versão e na ficha do modelo lidos em 25 de dezembro de 2026. A PromptQuorum não executou o Rembg: não avalia qualidade nem velocidade."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Licença:** confira o modelo, não só a ferramenta. O modelo BEN3 acrescenta restrições pela licença DINOv3.",
          "**Requisitos:** Python e terminal, ou Docker; os instaladores de Windows são de linha de comando.",
          "**Dados:** os serviços withoutbg e atlascloud recebem suas imagens.",
          "**Alternativa:** se quiser um app gráfico, veja a comparação abaixo."
        ]
      },
      "overview": {
        "id": "what-is-rembg",
        "title": "O que é o Rembg?",
        "content": [
          "**O Rembg é uma ferramenta de remoção de fundo que executa modelos ONNX com o onnxruntime.** Processa arquivos, pastas, uma pasta monitorada ou um fluxo de quadros de vídeo.",
          "O mantenedor é Daniel Gatis. O README mostra um patrocinador e diz que cadastros feitos pelas páginas de exemplos da withoutBG ajudam a financiar o projeto."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instale o Rembg pelo [PyPI](https://pypi.org/project/rembg/) ou baixe um instalador de Windows na [página de versões](https://github.com/danielgatis/rembg/releases).**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "pip (CPU)",
            "Como obter": "`pip install \"rembg[cpu,cli]\"`"
          },
          {
            "Opção": "pip (NVIDIA)",
            "Como obter": "`pip install \"rembg[gpu,cli]\"`, com onnxruntime-gpu e CUDA"
          },
          {
            "Opção": "Windows",
            "Como obter": "[Instaladores de terminal: CPU, ARM64, GPU](https://github.com/danielgatis/rembg/releases)"
          },
          {
            "Opção": "Docker",
            "Como obter": "`docker run danielgatis/rembg` (imagem CPU)"
          },
          {
            "Opção": "Site",
            "Como obter": "Sem site próprio; use o repositório"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/danielgatis/rembg](https://github.com/danielgatis/rembg)"
          }
        ],
        "note": "Gratuito sob licença MIT. A imagem Docker de CPU ocupa cerca de 1,6 GB e uma imagem CUDA própria cerca de 11 GB, sem modelos."
      },
      "features": {
        "id": "features",
        "title": "O que as fontes confirmam",
        "content": [
          "**Estes recursos estão documentados no README.**"
        ],
        "items": [
          "**Comandos** para um arquivo, pastas com monitoramento, servidor HTTP com interface web, fluxos RGB e download de modelos.",
          "**Bordas:** descontaminação de cor, alpha matting ou refino ViTMatte para cabelo e bordas suaves.",
          "**API Python** para bytes, imagens PIL e matrizes NumPy, com sessão reutilizável.",
          "**Hardware:** NVIDIA CUDA, AMD ROCm no Linux e CoreML opcional na Apple."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**O que você precisa depende do modelo e do motor.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Python",
            "O que dizem as fontes": "3.12 a 3.14 segundo o README"
          },
          {
            "Item": "Modelo padrão",
            "O que dizem as fontes": "Cerca de 1,02 GB para baixar"
          },
          {
            "Item": "Modelo menor",
            "O que dizem as fontes": "`-m u2net`, bordas mais grosseiras"
          },
          {
            "Item": "macOS",
            "O que dizem as fontes": "CPU por padrão; CoreML opcional"
          },
          {
            "Item": "Pasta de modelos",
            "O que dizem as fontes": "`~/.rembg/models/`"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "Licenças e fluxo de dados",
        "content": [
          "**Os modelos locais rodam na sua máquina; o escolhido é baixado no primeiro uso.** Os serviços withoutbg e atlascloud enviam as imagens aos servidores deles e pedem uma chave de API; o servidor embutido os recusa sem `--allow-remote-models`.",
          "A ficha do modelo BRIA descreve os pesos como abertos apenas para uso não comercial e pede cadastro no Hugging Face; o Rembg baixa uma cópia própria das versões do projeto. A licença vale do mesmo jeito."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não inspecionou o tráfego de rede. Isto não é orientação jurídica; leia a licença do modelo que você usar."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve e para quem não serve",
        "items": [
          "**Serve:** para quem recorta muitas imagens com scripts e as mantém no próprio computador.",
          "**Confira antes:** empresas, porque o modelo padrão exige acordo com a BRIA para uso comercial.",
          "**Não é para você:** se nunca usa o terminal e quer um app de desktop."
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
            "App": "[unbagrnd](/pt/power-local-llm/unbagrnd-review)",
            "Plataformas": "Windows, macOS, Linux, Android",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "App de desktop e Android para remover fundo"
          },
          {
            "App": "[LocalSR](/pt/power-local-llm/localsr-review)",
            "Plataformas": "Windows, macOS, Linux, iOS, Android",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Amplia imagens e vídeo, não remove fundo"
          },
          {
            "App": "[Upscayl](/pt/power-local-llm/upscayl-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "Ampliador de desktop, útil depois do recorte"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Rembg tem interface gráfica?",
            "a": "`rembg s` inicia um servidor web local com interface no navegador; `--no-ui` a desliga."
          },
          {
            "q": "E a minha antiga pasta de modelos?",
            "a": "A antiga `~/.u2net/` continua sendo lida e `rembg m` copia os modelos para a nova estrutura."
          },
          {
            "q": "Qual modelo o mantenedor sugere para retratos?",
            "a": "O README cita birefnet-portrait com `-dc` como bom ponto de partida."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Rembg é um removedor de fundo flexível e programável para quem lida bem com o terminal. O que decide é o modelo: o padrão, o pesado bria-rmbg, exige segundo o próprio projeto um acordo pago para uso comercial. A PromptQuorum não mediu qualidade nem velocidade."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README do Rembg](https://github.com/danielgatis/rembg) — instalação, comandos, modelos e licenças.",
          "[Versões do Rembg](https://github.com/danielgatis/rembg/releases) — versão 2.0.98 e a troca de modelo na 2.0.80.",
          "[Ficha BRIA RMBG-2.0](https://huggingface.co/briaai/RMBG-2.0) — licença do modelo.",
          "[Rembg no PyPI](https://pypi.org/project/rembg/) — requisito de Python."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do unbagrnd](/pt/power-local-llm/unbagrnd-review) — removedor de fundo gráfico para desktop e Android.",
          "[Análise do LocalSR](/pt/power-local-llm/localsr-review) — ampliar fotos no seu aparelho.",
          "[Análise do Upscayl](/pt/power-local-llm/upscayl-review) — aumentar imagens depois de editar.",
          "[Comparativo de apps de edição de fotos e upscaling](/pt/power-local-llm/local-ai-photo-editing-upscaling-compared) — como as ferramentas de foto se diferenciam, inclusive no recorte.",
          "[Diretório de apps de IA local](/pt/directory) — o catálogo de ferramentas de IA local."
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
    "theme": "Image & Video Generation",
    "title": "Rembgレビュー：標準モデルは非商用ライセンスです",
    "seoTitle": "Rembgレビュー：標準モデルは非商用ライセンスです",
    "intro": "[Rembg](https://github.com/danielgatis/rembg)は、Daniel Gatis氏が公開する画像の背景除去ツールです。コマンドライン、Pythonライブラリ、HTTPサーバー、Dockerで使えます。本レビューはREADME、リリース、モデルページに基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Rembgは画像の背景を自分のパソコンで除去します。コードはMITですが、標準のBRIAモデルは商用利用に有料契約が必要なので、用途に合う確認が欠かせません。",
    "twitterDescription": "Rembgは無料で背景を端末内除去。ただし標準モデルのライセンスに注意。",
    "audience": "自分の環境で背景除去をしたく、どのモデルを商用利用できるか知りたい開発者、店舗運営者、デザイナー。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Rembg レビュー",
    "targetKeywords": [
      "rembg レビュー",
      "rembg 商用利用",
      "rembg bria ライセンス",
      "背景除去 ローカルAI",
      "rembg docker サーバー",
      "rembg windows インストーラー",
      "rembg python ライブラリ"
    ],
    "current_models_mentioned": [
      "BRIA RMBG-2.0",
      "BiRefNet",
      "U2-Net"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Rembgは背景を端末内で除去し、コードはMITライセンスです。** **ただし標準モデルのbria-rmbgは別で、READMEは[BRIAのライセンス](https://huggingface.co/briaai/RMBG-2.0)では商用利用に有料契約が必要としています。**",
    "quickAnswerTop": {
      "ja": {
        "question": "販売用の商品写真にRembgを使えますか？",
        "answer": "選んだモデルが許可する場合に限ります。標準モデルはBRIAとの契約がないと使えません。`-m`で切り替え、そのモデルのライセンスを先に確認してください。",
        "bullets": [
          "ローカルモデルは初回使用時に自動でダウンロードされます。",
          "READMEにはBiRefNetやU2-Netなど十数種類以上のローカルモデルがあります。",
          "クラウド型のバックエンドが2つありますが、明示的に選んだ場合だけ使われます。"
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
        "label": "インストール前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Rembgとは？",
        "anchor": "what-is-rembg"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できること",
        "anchor": "features"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "ライセンスとデータの流れ",
        "anchor": "data-and-licences"
      },
      {
        "label": "向いている人・向かない人",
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
            "text": "RembgはMITライセンスの背景除去ツールで、ターミナル、Python、ローカルのWebサーバーからモデルを端末内で実行します。"
          },
          {
            "type": "plain-terms",
            "text": "画像を渡すと切り抜きが返ります。処理するモデルには別のライセンスがあります。"
          }
        ],
        "items": [
          "最新版は2.0.98で、2026年12月24日に公開されました。",
          "Windows、macOS、Linuxで動作し、PythonパッケージはPython 3.12以降が必要です。",
          "2.0.80から標準はbria-rmbgで、ファイルは約1.02GBです。",
          "専用の公式サイトはなく、GitHubとPyPIで公開されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に読んだREADME、リリースノート、モデルカードに基づきます。PromptQuorumは実行していないため、品質と速度は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前に",
        "items": [
          "**ライセンス：**ツールだけでなくモデルを確認してください。BEN3はDINOv3ライセンスによる追加の利用制限があります。",
          "**要件：**Pythonとターミナル、またはDockerが必要です。Windowsインストーラーもコマンドライン版です。",
          "**データ：**withoutbgとatlascloudは画像を各社に送信します。",
          "**代替：**GUIアプリが欲しい場合は下の比較をご覧ください。"
        ]
      },
      "overview": {
        "id": "what-is-rembg",
        "title": "Rembgとは？",
        "content": [
          "**Rembgはonnxruntimeで ONNXモデルを実行する背景除去ツールです。**単一ファイル、フォルダー、監視フォルダー、動画フレームの流れを処理できます。",
          "メンテナーはDaniel Gatis氏です。READMEにはスポンサーがあり、withoutBGのサンプルページ経由の登録がプロジェクトの資金になると書かれています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**[PyPI](https://pypi.org/project/rembg/)から導入するか、[リリースページ](https://github.com/danielgatis/rembg/releases)でWindowsインストーラーを入手します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "pip（CPU）",
            "入手方法": "`pip install \"rembg[cpu,cli]\"`"
          },
          {
            "項目": "pip（NVIDIA）",
            "入手方法": "`pip install \"rembg[gpu,cli]\"`、onnxruntime-gpuとCUDAが必要"
          },
          {
            "項目": "Windows",
            "入手方法": "[CPU・ARM64・GPU版CLIインストーラー](https://github.com/danielgatis/rembg/releases)"
          },
          {
            "項目": "Docker",
            "入手方法": "`docker run danielgatis/rembg`（CPU版）"
          },
          {
            "項目": "公式サイト",
            "入手方法": "専用サイトなし。リポジトリを参照"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/danielgatis/rembg](https://github.com/danielgatis/rembg)"
          }
        ],
        "note": "MITライセンスで無料です。モデルを除き、CPU版Dockerイメージは約1.6GB、自分で作るCUDA版は約11GBです。"
      },
      "features": {
        "id": "features",
        "title": "情報源で確認できること",
        "content": [
          "**以下はREADMEに記載された機能です。**"
        ],
        "items": [
          "**コマンド：**単一ファイル、監視つきのフォルダー一括、Web画面つきHTTPサーバー、RGBストリーム、モデル取得。",
          "**境界処理：**色かぶり除去、アルファマッティング、ViTMatteで髪や柔らかい輪郭を調整。",
          "**Python API：**バイト列、PIL画像、NumPy配列に対応し、モデルのセッションを再利用できます。",
          "**ハードウェア：**NVIDIA CUDA、LinuxのAMD ROCm、Appleでは任意でCoreML。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "itemHeadings": true,
        "content": [
          "**必要な環境はモデルとバックエンドで変わります。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "Python",
            "情報源の記載": "READMEでは3.12〜3.14"
          },
          {
            "項目": "標準モデル",
            "情報源の記載": "約1.02GBをダウンロード"
          },
          {
            "項目": "軽量モデル",
            "情報源の記載": "`-m u2net`。輪郭は粗め"
          },
          {
            "項目": "macOS",
            "情報源の記載": "標準はCPU、CoreMLは任意"
          },
          {
            "項目": "モデル保存先",
            "情報源の記載": "`~/.rembg/models/`"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "ライセンスとデータの流れ",
        "content": [
          "**ローカルモデルは自分の端末で動き、選んだモデルは初回に取得されます。**withoutbgとatlascloudは画像を各社サーバーへ送り、APIキーが必要です。内蔵サーバーは`--allow-remote-models`なしでは受け付けません。",
          "BRIAのモデルカードは重みを非商用に限り公開とし、Hugging Faceでの登録を求めています。Rembgはプロジェクトのリリースから独自の複製を取得しますが、ライセンスは同じく適用されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumは通信内容を調べていません。法的助言ではないため、使うモデルのライセンスを確認してください。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人・向かない人",
        "items": [
          "**向いている：**大量の画像をスクリプトで切り抜き、手元に保管したい方。",
          "**要確認：**事業者。標準モデルの商用利用にはBRIAとの契約が必要です。",
          "**不向き：**ターミナルを使わずデスクトップアプリが欲しい方。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[unbagrnd](/ja/power-local-llm/unbagrnd-review)",
            "対応環境": "Windows, macOS, Linux, Android",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "デスクトップとAndroidの背景除去アプリ"
          },
          {
            "アプリ": "[LocalSR](/ja/power-local-llm/localsr-review)",
            "対応環境": "Windows, macOS, Linux, iOS, Android",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "画像・動画の高解像度化で、背景除去ではない"
          },
          {
            "アプリ": "[Upscayl](/ja/power-local-llm/upscayl-review)",
            "対応環境": "Windows, macOS, Linux",
            "価格／ライセンス": "無料／AGPL-3.0",
            "主な違い": "切り抜き後の拡大に使えるデスクトップ版"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "グラフィカルな画面はありますか？",
            "a": "`rembg s`でブラウザー画面つきのローカルサーバーが起動し、`--no-ui`で無効にできます。"
          },
          {
            "q": "以前のモデルフォルダーはどうなりますか？",
            "a": "従来の`~/.u2net/`も読み込まれ、`rembg m`で新しい配置にコピーできます。"
          },
          {
            "q": "人物写真におすすめのモデルは？",
            "a": "READMEはbirefnet-portraitと`-dc`の組み合わせを出発点に挙げています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Rembgは、ターミナルに慣れた人向けの柔軟でスクリプト化しやすい背景除去ツールです。重要なのはモデル選びで、標準の大きなbria-rmbgは商用利用に有料契約が必要だとプロジェクト自身が説明しています。品質と速度はPromptQuorumが計測していません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[RembgのREADME](https://github.com/danielgatis/rembg) — 導入、コマンド、モデル、ライセンス。",
          "[リリース](https://github.com/danielgatis/rembg/releases) — 2.0.98と、2.0.80での標準モデル変更。",
          "[BRIA RMBG-2.0モデルカード](https://huggingface.co/briaai/RMBG-2.0) — モデルのライセンス。",
          "[PyPIのRembg](https://pypi.org/project/rembg/) — Pythonの要件。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[unbagrndレビュー](/ja/power-local-llm/unbagrnd-review) — デスクトップとAndroid向けのGUI背景除去。",
          "[LocalSRレビュー](/ja/power-local-llm/localsr-review) — 手元の端末で写真を高解像度化。",
          "[Upscaylレビュー](/ja/power-local-llm/upscayl-review) — 編集後の画像を拡大。",
          "[写真編集・高解像度化アプリの比較](/ja/power-local-llm/local-ai-photo-editing-upscaling-compared) — 背景除去を含む写真ツールの違い。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ローカルAIツールの一覧。"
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
    "theme": "Image & Video Generation",
    "title": "Rembg 评测：默认抠图模型商用需另签付费协议",
    "seoTitle": "Rembg 评测：默认抠图模型商用需另签付费协议",
    "intro": "[Rembg](https://github.com/danielgatis/rembg) 是 Daniel Gatis 开发的免费图片背景去除工具，可用命令行、Python 库、HTTP 服务器或 Docker 使用。本评测依据 README、发行版和模型页面撰写，PromptQuorum 未安装也未测试过它。",
    "metaDescription": "Rembg 在本机去除图片背景。代码采用 MIT 许可，但默认的 BRIA 模型用于商业用途需要付费协议，还有两个需手动选择的云端后端可用。",
    "twitterDescription": "Rembg 免费在本机抠图，但默认模型的许可需要留意。",
    "audience": "想在自己的电脑上抠图，并需要知道哪个模型可以商用的开发者、商家和设计师。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Rembg 评测",
    "targetKeywords": [
      "rembg 评测",
      "rembg 商用",
      "rembg bria 许可",
      "本地 抠图 AI",
      "rembg docker 服务器",
      "rembg windows 安装包",
      "rembg python 库"
    ],
    "current_models_mentioned": [
      "BRIA RMBG-2.0",
      "BiRefNet",
      "U2-Net"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Rembg 在本机去除背景，代码采用 MIT 许可。** **但默认模型 bria-rmbg 不同：README 称 [BRIA 的许可](https://huggingface.co/briaai/RMBG-2.0)要求商业使用须签付费协议。**",
    "quickAnswerTop": {
      "zh": {
        "question": "可以用 Rembg 处理要销售的商品照片吗？",
        "answer": "取决于所选模型。默认模型在没有 BRIA 协议时不可商用；请用 `-m` 更换模型，并先阅读其许可。",
        "bullets": [
          "本地模型在首次使用时自动下载。",
          "README 列出十多个本地模型，包括 BiRefNet 和 U2-Net。",
          "有两个云端后端，只有明确选择时才会使用。"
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
        "label": "Rembg是什么？",
        "anchor": "what-is-rembg"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源可确认的功能",
        "anchor": "features"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "许可与数据流向",
        "anchor": "data-and-licences"
      },
      {
        "label": "适合与不适合的人",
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
            "text": "Rembg 是 MIT 许可的抠图工具，可通过终端、Python 或本地网页服务器在本机运行模型。"
          },
          {
            "type": "plain-terms",
            "text": "给它一张图片，返回抠好的图；执行任务的模型另有许可。"
          }
        ],
        "items": [
          "最新版本 2.0.98，发布于 2026年12月24日。",
          "支持 Windows、macOS、Linux，Python 包需要 3.12 及以上。",
          "自 2.0.80 版起默认模型改为 bria-rmbg，文件约 1.02 GB。",
          "没有独立官网，项目托管在 GitHub 和 PyPI。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026年12月25日读取的 README、更新说明和模型卡。PromptQuorum 未运行过它，因此不评价质量和速度。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**许可：**要看模型而不只是工具。BEN3 模型因 DINOv3 许可还有额外的使用限制。",
          "**环境要求：**需要 Python 和终端，或 Docker；Windows 安装包也是命令行版本。",
          "**数据：**withoutbg 和 atlascloud 后端会把图片发送给相应公司。",
          "**替代方案：**想要图形界面请看下面的对比。"
        ]
      },
      "overview": {
        "id": "what-is-rembg",
        "title": "Rembg是什么？",
        "content": [
          "**Rembg 是通过 onnxruntime 运行 ONNX 模型的抠图工具。**可处理单个文件、整个文件夹、监视文件夹或视频帧流。",
          "维护者是 Daniel Gatis。README 展示了赞助商，并说明通过 withoutBG 示例页面注册有助于资助该项目。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从 [PyPI](https://pypi.org/project/rembg/) 安装，或在[发行页面](https://github.com/danielgatis/rembg/releases)下载 Windows 安装包。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "pip（CPU）",
            "获取方式": "`pip install \"rembg[cpu,cli]\"`"
          },
          {
            "项目": "pip（NVIDIA）",
            "获取方式": "`pip install \"rembg[gpu,cli]\"`，需 onnxruntime-gpu 和 CUDA"
          },
          {
            "项目": "Windows",
            "获取方式": "[CPU、ARM64、GPU 命令行安装包](https://github.com/danielgatis/rembg/releases)"
          },
          {
            "项目": "Docker",
            "获取方式": "`docker run danielgatis/rembg`（CPU 镜像）"
          },
          {
            "项目": "官网",
            "获取方式": "无独立官网，请看仓库"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/danielgatis/rembg](https://github.com/danielgatis/rembg)"
          }
        ],
        "note": "MIT 许可，免费。不含模型时，CPU 版 Docker 镜像约 1.6 GB，自行构建的 CUDA 镜像约 11 GB。"
      },
      "features": {
        "id": "features",
        "title": "来源可确认的功能",
        "content": [
          "**以下功能见于 README。**"
        ],
        "items": [
          "**命令：**单文件、带监视的批量文件夹、带网页界面的 HTTP 服务器、RGB 像素流和模型预下载。",
          "**边缘处理：**颜色去污、Alpha 抠像或 ViTMatte 细化头发和柔边。",
          "**Python 接口：**支持字节、PIL 图像和 NumPy 数组，可复用模型会话。",
          "**硬件：**NVIDIA CUDA、Linux 上的 AMD ROCm，苹果设备可选 CoreML。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求",
        "itemHeadings": true,
        "content": [
          "**所需条件取决于模型和后端。**"
        ],
        "columns": [
          "项目",
          "来源说明"
        ],
        "rows": [
          {
            "项目": "Python",
            "来源说明": "README 标明 3.12 至 3.14"
          },
          {
            "项目": "默认模型",
            "来源说明": "约 1.02 GB 下载"
          },
          {
            "项目": "更小模型",
            "来源说明": "`-m u2net`，边缘较粗糙"
          },
          {
            "项目": "macOS",
            "来源说明": "默认用 CPU，CoreML 可选"
          },
          {
            "项目": "模型目录",
            "来源说明": "`~/.rembg/models/`"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "许可与数据流向",
        "content": [
          "**本地模型在你的电脑上运行，所选模型首次使用时下载。**withoutbg 和 atlascloud 后端会把图片上传到其服务器且需要 API 密钥，内置服务器默认拒绝，需用 `--allow-remote-models` 启动。",
          "BRIA 模型卡称其权重仅对非商业用途开放，并要求在 Hugging Face 登记；Rembg 从项目发行版下载自己的副本，但许可同样适用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未检查网络流量。本文不构成法律意见，请阅读你所用模型的许可。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合与不适合的人",
        "items": [
          "**适合：**用脚本批量抠图并把图片留在本机的人。",
          "**先核实：**企业用户，因为默认模型商用需要 BRIA 协议。",
          "**不适合：**从不用终端、想要桌面软件的人。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格／许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[unbagrnd](/zh/power-local-llm/unbagrnd-review)",
            "平台": "Windows, macOS, Linux, Android",
            "价格／许可": "免费／MIT",
            "主要区别": "桌面与安卓抠图应用"
          },
          {
            "应用": "[LocalSR](/zh/power-local-llm/localsr-review)",
            "平台": "Windows, macOS, Linux, iOS, Android",
            "价格／许可": "免费／AGPL-3.0",
            "主要区别": "图像和视频放大，不做抠图"
          },
          {
            "应用": "[Upscayl](/zh/power-local-llm/upscayl-review)",
            "平台": "Windows, macOS, Linux",
            "价格／许可": "免费／AGPL-3.0",
            "主要区别": "桌面放大工具，适合抠图后使用"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Rembg 有图形界面吗？",
            "a": "`rembg s` 启动带浏览器界面的本地服务器，`--no-ui` 可关闭。"
          },
          {
            "q": "原来的模型文件夹怎么办？",
            "a": "旧的 `~/.u2net/` 仍会读取，`rembg m` 可把模型复制到新结构。"
          },
          {
            "q": "人像照片推荐哪个模型？",
            "a": "README 建议从 birefnet-portrait 加 `-dc` 开始。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Rembg 是一款灵活、易于脚本化的抠图工具，适合熟悉终端的用户。关键在于模型：默认是体积较大的 bria-rmbg，项目自身说明其商业使用需要付费协议。PromptQuorum 未测试质量和速度。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Rembg README](https://github.com/danielgatis/rembg) — 安装、命令、模型与许可。",
          "[Rembg 发行版](https://github.com/danielgatis/rembg/releases) — 2.0.98 版及 2.0.80 版的默认模型变更。",
          "[BRIA RMBG-2.0 模型卡](https://huggingface.co/briaai/RMBG-2.0) — 模型许可。",
          "[PyPI 上的 Rembg](https://pypi.org/project/rembg/) — Python 要求。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[unbagrnd 评测](/zh/power-local-llm/unbagrnd-review) — 桌面与安卓上的图形抠图工具。",
          "[LocalSR 评测](/zh/power-local-llm/localsr-review) — 在本机放大照片。",
          "[Upscayl 评测](/zh/power-local-llm/upscayl-review) — 编辑后放大图像。",
          "[照片编辑与画质放大应用对比](/zh/power-local-llm/local-ai-photo-editing-upscaling-compared) — 各类照片工具的区别，含背景去除。",
          "[本地 AI 应用目录](/zh/directory) — 本地 AI 工具总览。"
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
    "theme": "Image & Video Generation",
    "title": "مراجعة Rembg: النموذج الافتراضي غير مخصص للتجارة",
    "seoTitle": "مراجعة Rembg: النموذج الافتراضي غير مخصص للتجارة",
    "intro": "[Rembg](https://github.com/danielgatis/rembg) أداة مجانية من Daniel Gatis لإزالة خلفية الصور من سطر الأوامر أو كمكتبة Python أو خادم HTTP أو عبر Docker. تستند هذه المراجعة إلى ملف README والإصدارات وصفحات النماذج، ولم تثبّتها PromptQuorum ولم تختبرها.",
    "metaDescription": "يزيل Rembg خلفية الصور على جهازك. الشفرة بترخيص MIT لكن نموذج BRIA الافتراضي يحتاج إلى اتفاقية مدفوعة للاستخدام التجاري.",
    "twitterDescription": "Rembg: إزالة خلفية محلية ومجانية، مع قيد ترخيص في النموذج الافتراضي.",
    "audience": "المطورون وأصحاب المتاجر والمصممون الذين يريدون إزالة الخلفية على أجهزتهم ومعرفة النموذج المسموح تجاريًا.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Rembg",
    "targetKeywords": [
      "مراجعة rembg",
      "rembg استخدام تجاري",
      "rembg ترخيص bria",
      "إزالة الخلفية محليًا",
      "rembg خادم docker",
      "rembg مثبت windows",
      "rembg مكتبة python"
    ],
    "current_models_mentioned": [
      "BRIA RMBG-2.0",
      "BiRefNet",
      "U2-Net"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**يزيل Rembg الخلفيات محليًا وشفرته بترخيص MIT.** **أما نموذجه الافتراضي bria-rmbg فلا: يقول README إن [ترخيص BRIA](https://huggingface.co/briaai/RMBG-2.0) يشترط اتفاقية مدفوعة للاستخدام التجاري.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل أستخدم Rembg لصور منتجات أبيعها؟",
        "answer": "فقط إذا سمح النموذج المختار بذلك. لا يسمح النموذج الافتراضي دون اتفاقية مع BRIA؛ غيّره بالخيار `-m` واقرأ ترخيصه أولًا.",
        "bullets": [
          "تُنزَّل النماذج المحلية تلقائيًا عند أول استخدام.",
          "يسرد README أكثر من اثني عشر نموذجًا محليًا، منها BiRefNet وU2-Net.",
          "توجد خدمتان سحابيتان ولا تُستخدمان إلا باختيار صريح."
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
        "label": "ما هو Rembg؟",
        "anchor": "what-is-rembg"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ما تؤكده المصادر",
        "anchor": "features"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "التراخيص ومسار البيانات",
        "anchor": "data-and-licences"
      },
      {
        "label": "لمن يناسب ولمن لا يناسب",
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
        "label": "مقالات ذات صلة",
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
            "text": "Rembg أداة لإزالة الخلفية بترخيص MIT تشغّل النماذج على جهازك عبر الطرفية أو Python أو خادم ويب محلي."
          },
          {
            "type": "plain-terms",
            "text": "تمنحها صورة فتعيد القص، وللنموذج الذي ينفذ العمل ترخيص مستقل."
          }
        ],
        "items": [
          "أحدث إصدار 2.0.98 نُشر في 24 ديسمبر 2026.",
          "تعمل على Windows وmacOS وLinux، وتتطلب حزمة Python الإصدار 3.12 أو أحدث.",
          "منذ الإصدار 2.0.80 صار الافتراضي bria-rmbg بملف حجمه نحو 1.02 GB.",
          "لا يوجد موقع مخصص؛ المشروع على GitHub وPyPI."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "بالاستناد إلى README وملاحظات الإصدار وبطاقة النموذج المقروءة في 25 ديسمبر 2026. لم تشغّلها PromptQuorum، لذا لا تقيّم الجودة ولا السرعة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**الترخيص:** تحقّق من النموذج لا من الأداة فقط. يضيف نموذج BEN3 قيود استخدام أخرى بسبب ترخيص DINOv3.",
          "**المتطلبات:** Python وطرفية أو Docker؛ ومثبّتات Windows نسخ لسطر الأوامر.",
          "**البيانات:** ترسل الخدمتان withoutbg وatlascloud صورك إلى شركتيهما.",
          "**بديل:** لتطبيق بواجهة رسومية انظر المقارنة أدناه."
        ]
      },
      "overview": {
        "id": "what-is-rembg",
        "title": "ما هو Rembg؟",
        "content": [
          "**Rembg أداة إزالة خلفية تشغّل نماذج ONNX عبر onnxruntime.** تعالج ملفًا أو مجلدًا أو مجلدًا مراقبًا أو تدفق إطارات فيديو.",
          "يتولى صيانتها Daniel Gatis. يعرض README راعيًا ويذكر أن التسجيل عبر صفحات أمثلة withoutBG يساهم في تمويل المشروع."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**ثبّت Rembg من [PyPI](https://pypi.org/project/rembg/) أو نزّل مثبّت Windows من [صفحة الإصدارات](https://github.com/danielgatis/rembg/releases).**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "pip (CPU)",
            "طريقة الحصول": "`pip install \"rembg[cpu,cli]\"`"
          },
          {
            "الخيار": "pip (NVIDIA)",
            "طريقة الحصول": "`pip install \"rembg[gpu,cli]\"` مع onnxruntime-gpu وCUDA"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[مثبّتات سطر أوامر: CPU وARM64 وGPU](https://github.com/danielgatis/rembg/releases)"
          },
          {
            "الخيار": "Docker",
            "طريقة الحصول": "`docker run danielgatis/rembg` (صورة CPU)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "لا يوجد موقع مخصص؛ استخدم المستودع"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "طريقة الحصول": "[github.com/danielgatis/rembg](https://github.com/danielgatis/rembg)"
          }
        ],
        "note": "مجاني بترخيص MIT. صورة Docker للمعالج العادي نحو 1.6 GB وصورة CUDA المبنية ذاتيًا نحو 11 GB دون النماذج."
      },
      "features": {
        "id": "features",
        "title": "ما تؤكده المصادر",
        "content": [
          "**هذه الوظائف موثقة في README.**"
        ],
        "items": [
          "**أوامر** لملف واحد ومجلدات مع مراقبة وخادم HTTP بواجهة ويب وتدفقات RGB وتنزيل النماذج.",
          "**الحواف:** إزالة تلوّن الحواف أو alpha matting أو تحسين ViTMatte للشعر والحواف الناعمة.",
          "**واجهة Python** تقبل البايتات وصور PIL ومصفوفات NumPy مع إعادة استخدام جلسة النموذج.",
          "**العتاد:** NVIDIA CUDA وAMD ROCm على Linux وCoreML اختياريًا على أجهزة Apple."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "itemHeadings": true,
        "content": [
          "**المتطلبات تعتمد على النموذج والمحرك.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "Python",
            "ما تقوله المصادر": "من 3.12 إلى 3.14 وفق README"
          },
          {
            "البند": "النموذج الافتراضي",
            "ما تقوله المصادر": "تنزيل نحو 1.02 GB"
          },
          {
            "البند": "نموذج أصغر",
            "ما تقوله المصادر": "`-m u2net` بحواف أخشن"
          },
          {
            "البند": "macOS",
            "ما تقوله المصادر": "المعالج افتراضيًا وCoreML اختياري"
          },
          {
            "البند": "مجلد النماذج",
            "ما تقوله المصادر": "`~/.rembg/models/`"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "التراخيص ومسار البيانات",
        "content": [
          "**تعمل النماذج المحلية على جهازك، ويُنزَّل النموذج المختار عند أول استخدام.** ترفع الخدمتان withoutbg وatlascloud الصور إلى خوادمهما وتحتاجان مفتاح API، ويرفضهما الخادم المدمج ما لم يُشغَّل بـ `--allow-remote-models`.",
          "تصف بطاقة نموذج BRIA أوزانه بأنها متاحة للاستخدام غير التجاري فقط وتطلب التسجيل في Hugging Face؛ وينزّل Rembg نسخته من إصدارات المشروع، ومع ذلك يسري الترخيص."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تفحص PromptQuorum حركة الشبكة. وهذا ليس مشورة قانونية؛ اقرأ ترخيص النموذج الذي تعتمد عليه."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب ولمن لا يناسب",
        "items": [
          "**يناسب:** من يقصّ صورًا كثيرة بالبرمجة ويبقيها على جهازه.",
          "**تحقّق أولًا:** الشركات، لأن النموذج الافتراضي يحتاج اتفاقية مع BRIA للتجارة.",
          "**لا يناسب:** من لا يستخدم الطرفية ويريد تطبيقًا مكتبيًا."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[unbagrnd](/ar/power-local-llm/unbagrnd-review)",
            "المنصات": "Windows, macOS, Linux, Android",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "تطبيق لإزالة الخلفية على المكتب وAndroid"
          },
          {
            "التطبيق": "[LocalSR](/ar/power-local-llm/localsr-review)",
            "المنصات": "Windows, macOS, Linux, iOS, Android",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "يكبّر الصور والفيديو ولا يزيل الخلفية"
          },
          {
            "التطبيق": "[Upscayl](/ar/power-local-llm/upscayl-review)",
            "المنصات": "Windows, macOS, Linux",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الرئيسي": "مكبّر مكتبي مفيد بعد القص"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل لدى Rembg واجهة رسومية؟",
            "a": "يشغّل `rembg s` خادمًا محليًا بواجهة في المتصفح، ويعطّلها `--no-ui`."
          },
          {
            "q": "ماذا عن مجلد النماذج القديم؟",
            "a": "لا يزال `~/.u2net/` يُقرأ، وينسخ `rembg m` النماذج إلى البنية الجديدة."
          },
          {
            "q": "أي نموذج ينصح به للصور الشخصية؟",
            "a": "يذكر README نموذج birefnet-portrait مع `-dc` نقطة بداية جيدة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Rembg أداة مرنة قابلة للبرمجة لإزالة الخلفية لمن يجيد الطرفية. العامل الحاسم هو النموذج: الافتراضي bria-rmbg كبير، ويقول المشروع نفسه إن استخدامه التجاري يحتاج اتفاقية مدفوعة. لم تقس PromptQuorum الجودة ولا السرعة."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README](https://github.com/danielgatis/rembg) — التثبيت والأوامر والنماذج والترخيص.",
          "[إصدارات Rembg](https://github.com/danielgatis/rembg/releases) — الإصدار 2.0.98 وتغيير النموذج في 2.0.80.",
          "[بطاقة BRIA RMBG-2.0](https://huggingface.co/briaai/RMBG-2.0) — ترخيص النموذج.",
          "[Rembg على PyPI](https://pypi.org/project/rembg/) — متطلب Python."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[مراجعة unbagrnd](/ar/power-local-llm/unbagrnd-review) — إزالة خلفية بواجهة رسومية للمكتب وAndroid.",
          "[مراجعة LocalSR](/ar/power-local-llm/localsr-review) — تكبير الصور على جهازك.",
          "[مراجعة Upscayl](/ar/power-local-llm/upscayl-review) — تكبير الصور بعد التحرير.",
          "[مقارنة تطبيقات تحرير الصور ورفع الدقة](/ar/power-local-llm/local-ai-photo-editing-upscaling-compared) — الفروق بين أدوات الصور، ومنها إزالة الخلفية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Image & Video Generation",
    "title": "Rembg 리뷰: 기본 모델은 비상업용 라이선스입니다",
    "seoTitle": "Rembg 리뷰: 기본 모델은 비상업용 라이선스입니다",
    "intro": "[Rembg](https://github.com/danielgatis/rembg)는 Daniel Gatis가 만든 무료 배경 제거 도구로 명령줄, Python 라이브러리, HTTP 서버, Docker로 사용할 수 있습니다. 이 리뷰는 README, 릴리스, 모델 페이지를 바탕으로 하며 PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Rembg는 이미지 배경을 내 컴퓨터에서 지웁니다. 코드는 MIT지만 기본 BRIA 모델은 상업적으로 쓰려면 유료 계약이 필요합니다.",
    "twitterDescription": "Rembg는 무료 로컬 배경 제거 도구지만, 기본 모델의 라이선스를 확인해야 합니다.",
    "audience": "내 컴퓨터에서 배경을 지우면서 어떤 모델을 상업적으로 쓸 수 있는지 알아야 하는 개발자, 판매자, 디자이너.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Rembg 리뷰",
    "targetKeywords": [
      "rembg 리뷰",
      "rembg 상업적 이용",
      "rembg bria 라이선스",
      "로컬 배경 제거 AI",
      "rembg docker 서버",
      "rembg windows 설치",
      "rembg python 라이브러리"
    ],
    "current_models_mentioned": [
      "BRIA RMBG-2.0",
      "BiRefNet",
      "U2-Net"
    ],
    "current_hardware_mentioned": [
      "NVIDIA CUDA",
      "AMD ROCm",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Rembg는 배경을 기기에서 지우며 코드는 MIT 라이선스입니다.** **기본 모델 bria-rmbg는 다릅니다. README는 [BRIA 라이선스](https://huggingface.co/briaai/RMBG-2.0)상 상업적 이용에는 유료 계약이 필요하다고 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "판매용 상품 사진에 Rembg를 써도 되나요?",
        "answer": "선택한 모델이 허용할 때만 됩니다. 기본 모델은 BRIA 계약 없이는 안 됩니다. `-m`으로 바꾸고 해당 라이선스를 먼저 읽으세요.",
        "bullets": [
          "로컬 모델은 처음 사용할 때 자동으로 내려받습니다.",
          "README에는 BiRefNet, U2-Net 등 열두 가지가 넘는 로컬 모델이 있습니다.",
          "클라우드 백엔드 두 가지는 직접 선택할 때만 사용됩니다."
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
        "label": "Rembg란?",
        "anchor": "what-is-rembg"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료로 확인되는 기능",
        "anchor": "features"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "라이선스와 데이터 흐름",
        "anchor": "data-and-licences"
      },
      {
        "label": "적합한 사용자와 그렇지 않은 사용자",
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
            "text": "Rembg는 MIT 라이선스 배경 제거 도구로 터미널, Python, 로컬 웹 서버에서 모델을 기기에서 실행합니다."
          },
          {
            "type": "plain-terms",
            "text": "이미지를 넣으면 잘라낸 결과가 나오며, 작업하는 모델에는 별도 라이선스가 있습니다."
          }
        ],
        "items": [
          "최신 버전 2.0.98은 2026년 12월 24일에 나왔습니다.",
          "Windows, macOS, Linux에서 동작하며 Python 패키지는 3.12 이상이 필요합니다.",
          "2.0.80부터 기본 모델은 bria-rmbg이며 약 1.02GB입니다.",
          "전용 웹사이트는 없고 GitHub와 PyPI에서 배포됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 읽은 README, 릴리스 노트, 모델 카드를 바탕으로 합니다. PromptQuorum은 실행하지 않아 품질과 속도는 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**라이선스:** 도구뿐 아니라 모델을 확인하세요. BEN3는 DINOv3 라이선스로 추가 사용 제한이 있습니다.",
          "**요구 사항:** Python과 터미널 또는 Docker가 필요하며 Windows 설치 파일도 명령줄용입니다.",
          "**데이터:** withoutbg와 atlascloud 백엔드는 이미지를 해당 회사로 보냅니다.",
          "**대안:** 그래픽 앱이 필요하면 아래 비교를 보세요."
        ]
      },
      "overview": {
        "id": "what-is-rembg",
        "title": "Rembg란?",
        "content": [
          "**Rembg는 onnxruntime으로 ONNX 모델을 실행하는 배경 제거 도구입니다.** 파일 하나, 폴더, 감시 폴더, 영상 프레임 스트림을 처리합니다.",
          "관리자는 Daniel Gatis입니다. README에는 후원사가 있고, withoutBG 예시 페이지를 통한 가입이 프로젝트 자금에 도움이 된다고 밝힙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**[PyPI](https://pypi.org/project/rembg/)에서 설치하거나 [릴리스 페이지](https://github.com/danielgatis/rembg/releases)에서 Windows 설치 파일을 받으세요.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "pip (CPU)",
            "받는 방법": "`pip install \"rembg[cpu,cli]\"`"
          },
          {
            "항목": "pip (NVIDIA)",
            "받는 방법": "`pip install \"rembg[gpu,cli]\"`, onnxruntime-gpu와 CUDA 필요"
          },
          {
            "항목": "Windows",
            "받는 방법": "[CPU·ARM64·GPU 명령줄 설치 파일](https://github.com/danielgatis/rembg/releases)"
          },
          {
            "항목": "Docker",
            "받는 방법": "`docker run danielgatis/rembg` (CPU 이미지)"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "전용 사이트 없음, 저장소 참고"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/danielgatis/rembg](https://github.com/danielgatis/rembg)"
          }
        ],
        "note": "MIT 라이선스로 무료입니다. 모델을 제외하고 CPU용 Docker 이미지는 약 1.6GB, 직접 빌드하는 CUDA 이미지는 약 11GB입니다."
      },
      "features": {
        "id": "features",
        "title": "자료로 확인되는 기능",
        "content": [
          "**아래 기능은 README에 문서화되어 있습니다.**"
        ],
        "items": [
          "**명령:** 단일 파일, 감시 모드가 있는 폴더 일괄 처리, 웹 화면이 있는 HTTP 서버, RGB 스트림, 모델 미리 받기.",
          "**가장자리:** 색 번짐 제거, 알파 매팅, ViTMatte로 머리카락과 부드러운 경계를 다듬습니다.",
          "**Python API:** 바이트, PIL 이미지, NumPy 배열을 받고 모델 세션을 재사용합니다.",
          "**하드웨어:** NVIDIA CUDA, Linux의 AMD ROCm, Apple 기기의 선택적 CoreML."
        ]
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "itemHeadings": true,
        "content": [
          "**필요 사양은 모델과 백엔드에 따라 다릅니다.**"
        ],
        "columns": [
          "항목",
          "자료의 설명"
        ],
        "rows": [
          {
            "항목": "Python",
            "자료의 설명": "README 기준 3.12~3.14"
          },
          {
            "항목": "기본 모델",
            "자료의 설명": "약 1.02GB 다운로드"
          },
          {
            "항목": "작은 모델",
            "자료의 설명": "`-m u2net`, 경계가 거친 편"
          },
          {
            "항목": "macOS",
            "자료의 설명": "기본은 CPU, CoreML 선택"
          },
          {
            "항목": "모델 폴더",
            "자료의 설명": "`~/.rembg/models/`"
          }
        ]
      },
      "privacy": {
        "id": "data-and-licences",
        "title": "라이선스와 데이터 흐름",
        "content": [
          "**로컬 모델은 내 컴퓨터에서 실행되며 선택한 모델은 처음 사용할 때 내려받습니다.** withoutbg와 atlascloud는 이미지를 서버로 업로드하고 API 키가 필요하며, 내장 서버는 `--allow-remote-models` 없이는 거부합니다.",
          "BRIA 모델 카드는 가중치를 비상업용으로만 공개한다고 하며 Hugging Face 등록을 요구합니다. Rembg는 프로젝트 릴리스에서 자체 사본을 받지만 라이선스는 그대로 적용됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다. 법률 자문이 아니므로 사용하는 모델의 라이선스를 확인하세요."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자와 그렇지 않은 사용자",
        "items": [
          "**적합:** 많은 이미지를 스크립트로 처리하고 내 컴퓨터에 보관하려는 분.",
          "**먼저 확인:** 기업. 기본 모델의 상업적 이용에는 BRIA 계약이 필요합니다.",
          "**부적합:** 터미널을 쓰지 않고 데스크톱 앱을 원하는 분."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[unbagrnd](/ko/power-local-llm/unbagrnd-review)",
            "플랫폼": "Windows, macOS, Linux, Android",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "데스크톱과 Android용 배경 제거 앱"
          },
          {
            "앱": "[LocalSR](/ko/power-local-llm/localsr-review)",
            "플랫폼": "Windows, macOS, Linux, iOS, Android",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "이미지·영상 업스케일러, 배경 제거 아님"
          },
          {
            "앱": "[Upscayl](/ko/power-local-llm/upscayl-review)",
            "플랫폼": "Windows, macOS, Linux",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "잘라낸 뒤 확대에 유용한 데스크톱 도구"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Rembg에 그래픽 화면이 있나요?",
            "a": "`rembg s`가 브라우저 화면이 있는 로컬 서버를 실행하며 `--no-ui`로 끌 수 있습니다."
          },
          {
            "q": "기존 모델 폴더는 어떻게 되나요?",
            "a": "이전 `~/.u2net/`도 계속 읽으며 `rembg m`으로 새 구조에 복사합니다."
          },
          {
            "q": "인물 사진에는 어떤 모델을 권하나요?",
            "a": "README는 birefnet-portrait와 `-dc` 조합을 좋은 시작점으로 꼽습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Rembg는 터미널에 익숙한 사용자를 위한 유연한 배경 제거 도구입니다. 핵심은 모델입니다. 기본 모델인 큰 bria-rmbg는 상업적 이용에 유료 계약이 필요하다고 프로젝트가 직접 밝힙니다. PromptQuorum은 품질과 속도를 측정하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Rembg README](https://github.com/danielgatis/rembg) — 설치, 명령, 모델, 라이선스.",
          "[Rembg 릴리스](https://github.com/danielgatis/rembg/releases) — 2.0.98과 2.0.80의 기본 모델 변경.",
          "[BRIA RMBG-2.0 모델 카드](https://huggingface.co/briaai/RMBG-2.0) — 모델 라이선스.",
          "[PyPI의 Rembg](https://pypi.org/project/rembg/) — Python 요구 사항."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[unbagrnd 리뷰](/ko/power-local-llm/unbagrnd-review) — 데스크톱·Android용 그래픽 배경 제거.",
          "[LocalSR 리뷰](/ko/power-local-llm/localsr-review) — 내 기기에서 사진 업스케일.",
          "[Upscayl 리뷰](/ko/power-local-llm/upscayl-review) — 편집 후 이미지 확대.",
          "[사진 편집·업스케일 앱 비교](/ko/power-local-llm/local-ai-photo-editing-upscaling-compared) — 배경 제거를 포함한 사진 도구의 차이.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
