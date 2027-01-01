// Netron Review: free open-source viewer for neural network model files that runs in the browser, on desktop or from Python
// Slug: netron-review
// Facts read 2026-12-22 from github.com/lutzroeder/netron (README, LICENSE, package.json, source/app.js, source/browser.js, release v9.4.1 assets, API, commits) and netron.app. Not hands-on tested, no network capture.
// Stale-project warning is OFF (last commit 2026-12-22, release 9.4.1 on 2026-12-18). HQ flag unset (no privacy policy, terms or imprint exist; individual maintainer). Not a mobile app: no iPhone/Android roundup. Privacy wording is attributed to the source code (browser.js: cookie notice + Google Analytics; app.js: electron-updater).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-en.webp",
    "title": "Netron Review: Free ONNX Model Viewer, No Install Needed",
    "seoTitle": "Netron Review: Free ONNX Model Viewer, No Install Needed",
    "intro": "Netron is a free, open-source viewer for neural network and machine learning model files. This review covers setup, usage, supported formats, common problems and what the source code says about data.",
    "metaDescription": "Netron review: free MIT viewer that draws ONNX, PyTorch, Core ML and other model files as a graph, in the browser with nothing to install. Setup.",
    "twitterDescription": "Netron review: free MIT viewer that draws ONNX, PyTorch, Core ML and other model files as a graph, in the browser with nothing to install. Setup.",
    "audience": "People who want to look inside a model file before using it, such as developers and local AI users checking an ONNX or GGUF file, and who want to know what the app reports before they open it.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "netron review",
    "targetKeywords": [
      "netron review",
      "netron model viewer",
      "netron gguf",
      "netron onnx",
      "netron privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Netron lets you see inside a model file without installing anything: open [netron.app](https://netron.app), choose an ONNX, PyTorch, Core ML or other model and it draws the layers as a graph.** It is free and MIT-licensed, with desktop apps and a Python package too ([README](https://github.com/lutzroeder/netron)).",
    "quickAnswerTop": {
      "en": {
        "question": "Why use Netron to inspect a model?",
        "answer": "It draws the model graph in the browser with nothing to install, and you can click a layer to see its properties. It shows structure only and does not run the model. According to the source code, a file you choose is read by the browser with FileReader.",
        "bullets": [
          "Nothing to install for the browser version.",
          "Version 9.4.3, released on 31 December 2026.",
          "Formats: ONNX, TensorFlow Lite, PyTorch, Core ML, Keras, Safetensors and more; GGUF is experimental."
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
        "label": "Get Netron",
        "anchor": "get-it"
      },
      {
        "label": "Setup Steps",
        "anchor": "setup"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-netron"
      },
      {
        "label": "AI and Limits",
        "anchor": "ai-and-limits"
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
            "text": "Netron is a free, open-source viewer for model files that draws the graph of ONNX, TensorFlow Lite, PyTorch, Core ML and other formats, in the browser, on desktop or from Python; it does not run models."
          },
          {
            "type": "plain-terms",
            "text": "You open a model file and Netron shows its layers and connections as a graph. It reads many formats, with experimental support for GGUF, MLIR and JAX among others. The README mentions no AI model, account or API key."
          }
        ],
        "items": [
          "Nothing to install: the browser version at netron.app draws the model graph.",
          "Formats: ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors and NumPy; GGUF is experimental, according to the README.",
          "Install: browser version, macOS .dmg or Homebrew, Linux .deb or .rpm, Windows .exe or winget, and pip install netron.",
          "Licence: MIT, with the source code on GitHub.",
          "Version 9.4.3, released on 31 December 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested Netron. This review rests on the project’s repository, documentation and issue tracker."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Netron",
        "content": [
          "**Open Netron in the browser, or install it on macOS, Windows or Linux, or with pip.** The README lists a macOS .dmg or Homebrew cask, Linux .deb and .rpm packages, a Windows .exe or winget, and pip install netron; the 9.4.3 release carries the Windows, macOS and Linux files."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[netron.app](https://netron.app)"
          },
          {
            "Item": "Downloads",
            "Link": "[Netron releases](https://github.com/lutzroeder/netron/releases/latest)"
          },
          {
            "Item": "Source code",
            "Link": "[Netron on GitHub](https://github.com/lutzroeder/netron)"
          },
          {
            "Item": "Licence file",
            "Link": "[LICENSE](https://github.com/lutzroeder/netron/blob/main/LICENSE)"
          },
          {
            "Item": "Data and telemetry notes",
            "Link": "[browser.js](https://github.com/lutzroeder/netron/blob/main/source/browser.js)"
          }
        ],
        "note": "PromptQuorum read the README and the source files on 1 January 2027. No account or API key is mentioned."
      },
      "setup": {
        "id": "setup",
        "title": "Setup Steps",
        "numberedItems": [
          "Open [netron.app](https://netron.app) in your browser, or install: `brew install --cask netron` (macOS), `winget install -s winget netron` (Windows), the `.deb` or `.rpm` file (Linux), or `pip install netron` (Python).",
          "Open a model file in the app or drag it onto the window.",
          "Click a node or connection in the graph to read its properties.",
          "From Python, run `netron model.onnx` or `netron.start('model.onnx')`; it serves the model locally and opens it."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Netron"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Netron": "9.4.3"
          },
          {
            "Attribute": "Released",
            "Netron": "31 December 2026"
          },
          {
            "Attribute": "Last commit on main",
            "Netron": "1 January 2027"
          },
          {
            "Attribute": "Licence",
            "Netron": "MIT"
          },
          {
            "Attribute": "Platform",
            "Netron": "Browser, macOS, Windows, Linux, Python"
          },
          {
            "Attribute": "Price",
            "Netron": "Free"
          },
          {
            "Attribute": "Purpose",
            "Netron": "Viewing model files, not running them"
          },
          {
            "Attribute": "Built with",
            "Netron": "JavaScript"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-netron",
        "title": "What Netron Does",
        "content": [
          "**Netron is a viewer that draws the structure of a model file as a graph.** The README describes it as a viewer for neural network, deep learning and machine learning models.",
          "The README lists supported formats: ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors and NumPy.",
          "It also lists experimental support for MLIR, JAX, GGUF, RKNN, ncnn, MNN, PaddlePaddle and scikit-learn, and sample links that open a model in the browser version by web address."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI and Limits",
        "content": [
          "**Netron shows the structure of a model file; it does not run the model or measure speed.** The pages read describe the following pieces."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Formats",
            "What the project says": "ONNX, TensorFlow Lite, PyTorch, Core ML, Keras, Safetensors, NumPy and more",
            "Limit": "GGUF, MLIR and JAX are experimental"
          },
          {
            "Item": "Install",
            "What the project says": "Browser, .dmg, .deb, .rpm, .exe, pip, Homebrew, winget",
            "Limit": "The README lists Debian and RPM packages for Linux"
          },
          {
            "Item": "Model execution",
            "What the project says": "Viewer for the model graph",
            "Limit": "No inference or benchmarking"
          },
          {
            "Item": "Updates",
            "What the project says": "Packaged desktop builds call an update check",
            "Limit": "Per the source code"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Try a sample.** [Open SqueezeNet (ONNX) in the browser](https://netron.app?url=https://github.com/onnx/models/raw/main/validated/vision/classification/squeezenet/model/squeezenet1.0-3.onnx); the link comes from the README.",
          "**Share a view by link.** Add `?url=` and the address of a public model file to netron.app.",
          "**Find a layer.** Use Find in the menu to jump to a node by name.",
          "**Save the picture.** Export the graph as PNG or SVG."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Expecting it to run the model.** Netron shows structure; use a runtime such as llama.cpp or Ollama to run it.",
          "**A damaged download.** For \"File format is not onnx.ModelProto\", one user [reported](https://github.com/lutzroeder/netron/issues/549) that the file was corrupted; download it again.",
          "**Missing external data.** Some ONNX models keep weights in separate files; keep them with the `.onnx` file.",
          "**Very large files.** An open [user report](https://github.com/lutzroeder/netron/issues/1596) describes heavy disk reads when opening large models."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**PromptQuorum found no privacy policy for Netron, so the statements here come from the README and the source code, read on 1 January 2027.**"
        ],
        "items": [
          "According to the source code (browser.js), the packaged browser build shows the notice \"This app uses cookies to report errors and anonymous usage information\" and sends page-view and error events through Google Analytics.",
          "The same code contacts ipinfo.io to look up the visitor's country before it decides whether to show that notice, according to the source code.",
          "According to the source code (app.js), packaged desktop builds call an update check through electron-updater.",
          "According to the source code, a file you choose is read by the browser with FileReader; the README sample links also load a model from a web address."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Netron vs. Alternatives",
        "content": [
          "Netron views model files; these tools run them. They are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Netron",
            "Pick it when": "You want to inspect a model file's structure",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[llama.cpp](/power-local-llm/llama-cpp-explained)",
            "Pick it when": "You want to run GGUF models, not just view them",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[Ollama](/power-local-llm/ollama-review)",
            "Pick it when": "You want to pull and run local models from a command line",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[LM Studio](/power-local-llm/lm-studio-review)",
            "Pick it when": "You want a desktop app to download and chat with models",
            "Price": "Free; proprietary"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Netron free?",
            "a": "Yes. It is MIT-licensed, and the README and repository mention no paid tier or account."
          },
          {
            "q": "Does Netron support GGUF?",
            "a": "GGUF is one of the experimental formats in the README, next to MLIR, JAX, RKNN, ncnn, MNN, PaddlePaddle and scikit-learn."
          },
          {
            "q": "How do I install Netron?",
            "a": "The README offers the browser version at netron.app, a macOS .dmg or Homebrew cask, Linux .deb and .rpm packages, a Windows .exe or winget, and pip install netron."
          },
          {
            "q": "Does Netron send usage data?",
            "a": "According to the source code, the packaged browser build shows a cookie notice and reports errors and anonymous usage information through Google Analytics."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Netron suits developers and local AI users who want to look inside an ONNX, PyTorch, Core ML or other model file, and who like that it is free, MIT-licensed and available in the browser, on desktop and from Python.",
          "Keep in mind that it views models and does not run them, that GGUF support is experimental, and that the browser build reports anonymous usage according to its source code."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README and licence files.",
          "[Releases](https://github.com/lutzroeder/netron/releases) — Release history and assets.",
          "[Website](https://netron.app) — Features, platforms and providers.",
          "[Browser source](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — Cookie notice and usage reporting.",
          "[Issue 549](https://github.com/lutzroeder/netron/issues/549)",
          "[Issue 1596](https://github.com/lutzroeder/netron/issues/1596)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "model graph in the browser, nothing to install",
      "fact": "The README offers a browser version at netron.app that opens model files in ONNX, PyTorch, Core ML and other formats and draws them as a graph, with nothing to install.",
      "sourceUrl": "https://github.com/lutzroeder/netron",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-de.webp",
    "title": "Netron Review: ONNX-Modelle kostenlos im Browser ansehen",
    "seoTitle": "Netron Review: ONNX-Modelle kostenlos im Browser ansehen",
    "intro": "Netron ist ein kostenloser, quelloffener Viewer für Modelldateien neuronaler Netze und des maschinellen Lernens. Hier geht es um Einrichtung, Nutzung, Formate, typische Probleme und die Datenverarbeitung laut Quellcode.",
    "metaDescription": "Netron Review: kostenloser MIT-Viewer, der ONNX-, PyTorch- und Core-ML-Modelle als Graph zeigt, im Browser ohne Installation. Einrichtung und Tipps.",
    "twitterDescription": "Netron Review: kostenloser MIT-Viewer, der ONNX-, PyTorch- und Core-ML-Modelle als Graph zeigt, im Browser ohne Installation. Einrichtung und Tipps.",
    "audience": "Menschen, die vor der Nutzung in eine Modelldatei hineinsehen wollen, etwa Entwickler und lokale KI-Nutzer, die eine ONNX- oder GGUF-Datei prüfen, und die wissen möchten, was die App meldet, bevor sie sie öffnen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "netron review",
    "targetKeywords": [
      "netron test",
      "netron modell viewer",
      "netron gguf",
      "netron onnx",
      "netron datenschutz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mit Netron sehen Sie in eine Modelldatei, ohne etwas zu installieren: [netron.app](https://netron.app) öffnen, ein ONNX-, PyTorch-, Core-ML- oder anderes Modell wählen, und die Schichten erscheinen als Graph.** Es ist kostenlos, MIT-lizenziert und auch als Desktop-App und Python-Paket verfügbar ([README](https://github.com/lutzroeder/netron)).",
    "quickAnswerTop": {
      "de": {
        "question": "Warum Netron zum Ansehen eines Modells?",
        "answer": "Es zeichnet den Modellgraphen im Browser ohne Installation; ein Klick auf eine Schicht zeigt ihre Eigenschaften. Es zeigt nur die Struktur und führt das Modell nicht aus. Laut Quellcode liest der Browser eine gewählte Datei mit FileReader.",
        "bullets": [
          "Die Browser-Version braucht keine Installation.",
          "Version 9.4.3, veröffentlicht am 31. Dezember 2026.",
          "Formate: ONNX, TensorFlow Lite, PyTorch, Core ML, Keras, Safetensors und mehr; GGUF ist experimentell."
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
        "label": "Netron holen",
        "anchor": "get-it"
      },
      {
        "label": "Einrichtung Schritt für Schritt",
        "anchor": "setup"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-netron"
      },
      {
        "label": "KI und Grenzen",
        "anchor": "ai-and-limits"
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
            "text": "Netron ist ein kostenloser, quelloffener Viewer für Modelldateien, der den Graphen von ONNX, TensorFlow Lite, PyTorch, Core ML und weiteren Formaten im Browser, auf dem Desktop oder aus Python zeichnet; er führt keine Modelle aus."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen eine Modelldatei, und Netron zeigt ihre Schichten und Verbindungen als Graph. Er liest viele Formate, mit experimenteller Unterstützung unter anderem für GGUF, MLIR und JAX. Die README erwähnt weder ein KI-Modell noch ein Konto oder einen API-Schlüssel."
          }
        ],
        "items": [
          "Ohne Installation: Die Browser-Version auf netron.app zeichnet den Modellgraphen.",
          "Formate: ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors und NumPy; GGUF ist laut README experimentell.",
          "Installation: Browser-Version, macOS-.dmg oder Homebrew, Linux-.deb oder -.rpm, Windows-.exe oder winget und pip install netron.",
          "Lizenz: MIT, Quellcode auf GitHub.",
          "Version 9.4.3, veröffentlicht am 31. Dezember 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Netron nicht selbst getestet. Diese Rezension stützt sich auf Repository, Dokumentation und Issue-Liste des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Netron bekommen",
        "content": [
          "**Öffnen Sie Netron im Browser oder installieren Sie es unter macOS, Windows oder Linux oder mit pip.** Die README nennt ein macOS-.dmg oder Homebrew-Cask, Linux-Pakete als .deb und .rpm, eine Windows-.exe oder winget sowie pip install netron; das Release 9.4.3 enthält die Dateien für Windows, macOS und Linux."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[netron.app](https://netron.app)"
          },
          {
            "Angebot": "Downloads",
            "Link": "[Netron releases](https://github.com/lutzroeder/netron/releases/latest)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Netron on GitHub](https://github.com/lutzroeder/netron)"
          },
          {
            "Angebot": "Lizenzdatei",
            "Link": "[LICENSE](https://github.com/lutzroeder/netron/blob/main/LICENSE)"
          },
          {
            "Angebot": "Hinweise zu Daten und Telemetrie",
            "Link": "[browser.js](https://github.com/lutzroeder/netron/blob/main/source/browser.js)"
          }
        ],
        "note": "PromptQuorum hat die README und die Quelldateien am 1. Januar 2027 gelesen. Ein Konto oder API-Schlüssel wird nicht erwähnt."
      },
      "setup": {
        "id": "setup",
        "title": "Einrichtung Schritt für Schritt",
        "numberedItems": [
          "[netron.app](https://netron.app) im Browser öffnen oder installieren: `brew install --cask netron` (macOS), `winget install -s winget netron` (Windows), die `.deb`- oder `.rpm`-Datei (Linux) oder `pip install netron` (Python).",
          "Eine Modelldatei öffnen oder ins Fenster ziehen.",
          "Im Graphen auf einen Knoten oder eine Verbindung klicken, um die Eigenschaften zu lesen.",
          "Aus Python `netron model.onnx` oder `netron.start('model.onnx')` ausführen; das Modell wird lokal bereitgestellt und geöffnet."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Netron"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Netron": "9.4.3"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Netron": "31. Dezember 2026"
          },
          {
            "Merkmal": "Letzter Commit auf main",
            "Netron": "1. Januar 2027"
          },
          {
            "Merkmal": "Lizenz",
            "Netron": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "Netron": "Browser, macOS, Windows, Linux, Python"
          },
          {
            "Merkmal": "Preis",
            "Netron": "Gratis"
          },
          {
            "Merkmal": "Zweck",
            "Netron": "Modelldateien ansehen, nicht ausführen"
          },
          {
            "Merkmal": "Gebaut mit",
            "Netron": "JavaScript"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-netron",
        "title": "Was Netron kann",
        "content": [
          "**Netron ist ein Viewer, der die Struktur einer Modelldatei als Graph zeichnet.** Die README beschreibt ihn als Viewer für Modelle neuronaler Netze, von Deep Learning und Machine Learning.",
          "Die README nennt unterstützte Formate: ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors und NumPy.",
          "Außerdem nennt sie experimentelle Unterstützung für MLIR, JAX, GGUF, RKNN, ncnn, MNN, PaddlePaddle und scikit-learn sowie Beispiel-Links, die ein Modell per Webadresse in der Browser-Version öffnen."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "KI und Grenzen",
        "content": [
          "**Netron zeigt die Struktur einer Modelldatei; es führt das Modell nicht aus und misst keine Geschwindigkeit.** Die gelesenen Seiten beschreiben die folgenden Bausteine."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Formate",
            "Laut Projekt": "ONNX, TensorFlow Lite, PyTorch, Core ML, Keras, Safetensors, NumPy und mehr",
            "Grenze": "GGUF, MLIR und JAX sind experimentell"
          },
          {
            "Punkt": "Installation",
            "Laut Projekt": "Browser, .dmg, .deb, .rpm, .exe, pip, Homebrew, winget",
            "Grenze": "Die README nennt für Linux Debian- und RPM-Pakete"
          },
          {
            "Punkt": "Modellausführung",
            "Laut Projekt": "Viewer für den Modellgraphen",
            "Grenze": "Keine Inferenz, kein Benchmarking"
          },
          {
            "Punkt": "Updates",
            "Laut Projekt": "Paketierte Desktop-Builds rufen eine Update-Prüfung auf",
            "Grenze": "Laut Quellcode"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Beispiel testen.** [SqueezeNet (ONNX) im Browser öffnen](https://netron.app?url=https://github.com/onnx/models/raw/main/validated/vision/classification/squeezenet/model/squeezenet1.0-3.onnx); der Link stammt aus der README.",
          "**Ansicht per Link teilen.** An netron.app `?url=` und die Adresse einer öffentlichen Modelldatei anhängen.",
          "**Schicht suchen.** Mit „Find“ im Menü direkt zu einem Knoten springen.",
          "**Bild speichern.** Den Graphen als PNG oder SVG exportieren."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Erwarten, dass es das Modell ausführt.** Netron zeigt die Struktur; zum Ausführen dient eine Laufzeit wie llama.cpp oder Ollama.",
          "**Beschädigter Download.** Bei „File format is not onnx.ModelProto“ [berichtete](https://github.com/lutzroeder/netron/issues/549) ein Nutzer von einer defekten Datei; neu herunterladen.",
          "**Fehlende externe Daten.** Manche ONNX-Modelle speichern Gewichte in eigenen Dateien; diese beim `.onnx` aufbewahren.",
          "**Sehr große Dateien.** Ein offener [Nutzerbericht](https://github.com/lutzroeder/netron/issues/1596) beschreibt starke Festplattenzugriffe beim Öffnen großer Modelle."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**PromptQuorum fand keine Datenschutzerklärung für Netron; die Angaben stammen aus README und Quellcode, gelesen am 1. Januar 2027.**"
        ],
        "items": [
          "Laut Quellcode (browser.js) zeigt die paketierte Browser-Version den Hinweis „This app uses cookies to report errors and anonymous usage information“ und sendet Seitenaufruf- und Fehlerereignisse über Google Analytics.",
          "Derselbe Code ruft ipinfo.io auf, um das Land des Besuchers zu ermitteln, bevor er entscheidet, ob der Hinweis angezeigt wird, laut Quellcode.",
          "Laut Quellcode (app.js) rufen paketierte Desktop-Builds über electron-updater eine Update-Prüfung auf.",
          "Laut Quellcode liest der Browser eine gewählte Datei mit FileReader; die Beispiel-Links der README laden ein Modell auch per Webadresse."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Netron im Vergleich",
        "content": [
          "Netron zeigt Modelldateien an; diese Werkzeuge führen sie aus. Sie stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Netron",
            "Wählen, wenn": "Sie wollen die Struktur einer Modelldatei ansehen",
            "Preis": "Gratis; MIT"
          },
          {
            "Tool": "[llama.cpp](/de/power-local-llm/llama-cpp-explained)",
            "Wählen, wenn": "Sie wollen GGUF-Modelle ausführen, nicht nur ansehen",
            "Preis": "Gratis; MIT"
          },
          {
            "Tool": "[Ollama](/de/power-local-llm/ollama-review)",
            "Wählen, wenn": "Sie wollen lokale Modelle per Kommandozeile laden und ausführen",
            "Preis": "Gratis; MIT"
          },
          {
            "Tool": "[LM Studio](/de/power-local-llm/lm-studio-review)",
            "Wählen, wenn": "Sie wollen eine Desktop-App zum Laden und Chatten mit Modellen",
            "Preis": "Gratis; proprietär"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Netron kostenlos?",
            "a": "Ja. Es steht unter der MIT-Lizenz, und README und Repository erwähnen weder eine Bezahlstufe noch ein Konto."
          },
          {
            "q": "Unterstützt Netron GGUF?",
            "a": "GGUF gehört laut README zu den experimentellen Formaten, neben MLIR, JAX, RKNN, ncnn, MNN, PaddlePaddle und scikit-learn."
          },
          {
            "q": "Wie installiere ich Netron?",
            "a": "Die README bietet die Browser-Version unter netron.app, ein macOS-.dmg oder Homebrew-Cask, Linux-Pakete als .deb und .rpm, eine Windows-.exe oder winget sowie pip install netron."
          },
          {
            "q": "Sendet Netron Nutzungsdaten?",
            "a": "Laut Quellcode zeigt die paketierte Browser-Version einen Cookie-Hinweis und meldet Fehler und anonyme Nutzungsinformationen über Google Analytics."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Netron eignet sich für Entwickler und lokale KI-Nutzer, die in eine ONNX-, PyTorch-, Core-ML- oder andere Modelldatei hineinsehen wollen und schätzen, dass es kostenlos, MIT-lizenziert und im Browser, auf dem Desktop und aus Python verfügbar ist.",
          "Beachten Sie: Es zeigt Modelle an und führt sie nicht aus, die GGUF-Unterstützung ist experimentell, und die Browser-Version meldet laut Quellcode anonyme Nutzung."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README und Lizenzdateien.",
          "[Releases](https://github.com/lutzroeder/netron/releases) — Release-Verlauf und Dateien.",
          "[Website](https://netron.app) — Funktionen, Plattformen und Anbieter.",
          "[Browser-Quellcode](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — Cookie-Hinweis und Nutzungsberichte.",
          "[Issue 549](https://github.com/lutzroeder/netron/issues/549)",
          "[Issue 1596](https://github.com/lutzroeder/netron/issues/1596)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-es.webp",
    "title": "Netron Review: ver modelos ONNX gratis en el navegador",
    "seoTitle": "Netron Review: ver modelos ONNX gratis en el navegador",
    "intro": "Netron es un visor gratuito y de código abierto para archivos de modelos de redes neuronales y machine learning. Aquí verás instalación, uso, formatos, problemas habituales y qué dice el código sobre los datos.",
    "metaDescription": "Netron: visor MIT gratuito que dibuja como grafo modelos ONNX, PyTorch y Core ML, en el navegador y sin instalar nada. Instalación y consejos de uso.",
    "twitterDescription": "Netron: visor MIT gratuito que dibuja como grafo modelos ONNX, PyTorch y Core ML, en el navegador y sin instalar nada. Instalación y consejos de uso.",
    "audience": "Personas que quieren mirar dentro de un archivo de modelo antes de usarlo, como desarrolladores y usuarios de IA local que revisan un archivo ONNX o GGUF, y que quieren saber qué informa la app antes de abrirla.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "netron review",
    "targetKeywords": [
      "reseña netron",
      "netron visor de modelos",
      "netron gguf",
      "netron onnx",
      "netron privacidad"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Netron permite ver el interior de un archivo de modelo sin instalar nada: abre [netron.app](https://netron.app), elige un modelo ONNX, PyTorch, Core ML u otro y dibuja las capas como un grafo.** Es gratuito, con licencia MIT, y también hay apps de escritorio y un paquete de Python ([README](https://github.com/lutzroeder/netron)).",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué usar Netron para inspeccionar un modelo?",
        "answer": "Dibuja el grafo del modelo en el navegador sin instalar nada, y al pulsar una capa ves sus propiedades. Solo muestra la estructura, no ejecuta el modelo. Según el código fuente, el navegador lee el archivo elegido con FileReader.",
        "bullets": [
          "La versión web no requiere instalación.",
          "Versión 9.4.3, publicada el 31 de diciembre de 2026.",
          "Formatos: ONNX, TensorFlow Lite, PyTorch, Core ML, Keras, Safetensors y más; GGUF es experimental."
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
        "label": "Obtener Netron",
        "anchor": "get-it"
      },
      {
        "label": "Pasos de instalación",
        "anchor": "setup"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-netron"
      },
      {
        "label": "IA y límites",
        "anchor": "ai-and-limits"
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
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
            "text": "Netron es un visor gratuito y de código abierto para archivos de modelos que dibuja el grafo de ONNX, TensorFlow Lite, PyTorch, Core ML y otros formatos, en el navegador, en escritorio o desde Python; no ejecuta modelos."
          },
          {
            "type": "plain-terms",
            "text": "Abres un archivo de modelo y Netron muestra sus capas y conexiones como un grafo. Lee muchos formatos, con soporte experimental para GGUF, MLIR y JAX entre otros. El README no menciona ningún modelo de IA, cuenta ni clave de API."
          }
        ],
        "items": [
          "Sin instalar nada: la versión web en netron.app dibuja el grafo del modelo.",
          "Formatos: ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors y NumPy; GGUF es experimental, según el README.",
          "Instalación: versión de navegador, .dmg de macOS o Homebrew, .deb o .rpm de Linux, .exe de Windows o winget, y pip install netron.",
          "Licencia: MIT, con el código fuente en GitHub.",
          "Versión 9.4.3, publicada el 31 de diciembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado Netron en la práctica. Esta reseña se basa en el repositorio, la documentación y las incidencias del proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Netron",
        "content": [
          "**Abre Netron en el navegador, o instálalo en macOS, Windows o Linux, o con pip.** El README cita un .dmg de macOS o cask de Homebrew, paquetes .deb y .rpm para Linux, un .exe de Windows o winget, y pip install netron; la versión 9.4.3 incluye los archivos de Windows, macOS y Linux."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Web",
            "Enlace": "[netron.app](https://netron.app)"
          },
          {
            "Elemento": "Descargas",
            "Enlace": "[Netron releases](https://github.com/lutzroeder/netron/releases/latest)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Netron on GitHub](https://github.com/lutzroeder/netron)"
          },
          {
            "Elemento": "Archivo de licencia",
            "Enlace": "[LICENSE](https://github.com/lutzroeder/netron/blob/main/LICENSE)"
          },
          {
            "Elemento": "Notas sobre datos y telemetría",
            "Enlace": "[browser.js](https://github.com/lutzroeder/netron/blob/main/source/browser.js)"
          }
        ],
        "note": "PromptQuorum leyó el README y los archivos de código el 1 de enero de 2027. No se menciona ninguna cuenta ni clave de API."
      },
      "setup": {
        "id": "setup",
        "title": "Pasos de instalación",
        "numberedItems": [
          "Abre [netron.app](https://netron.app) en el navegador o instala: `brew install --cask netron` (macOS), `winget install -s winget netron` (Windows), el archivo `.deb` o `.rpm` (Linux) o `pip install netron` (Python).",
          "Abre un archivo de modelo o arrástralo a la ventana.",
          "Pulsa un nodo o una conexión del grafo para leer sus propiedades.",
          "Desde Python, ejecuta `netron model.onnx` o `netron.start('model.onnx')`; sirve el modelo en local y lo abre."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Netron"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Netron": "9.4.3"
          },
          {
            "Atributo": "Publicada",
            "Netron": "31 de diciembre de 2026"
          },
          {
            "Atributo": "Último commit en main",
            "Netron": "1 de enero de 2027"
          },
          {
            "Atributo": "Licencia",
            "Netron": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Netron": "Navegador, macOS, Windows, Linux, Python"
          },
          {
            "Atributo": "Precio",
            "Netron": "Gratis"
          },
          {
            "Atributo": "Finalidad",
            "Netron": "Ver archivos de modelo, no ejecutarlos"
          },
          {
            "Atributo": "Creado con",
            "Netron": "JavaScript"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-netron",
        "title": "Qué hace Netron",
        "content": [
          "**Netron es un visor que dibuja la estructura de un archivo de modelo como un grafo.** El README lo describe como un visor para modelos de redes neuronales, deep learning y machine learning.",
          "El README enumera los formatos admitidos: ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors y NumPy.",
          "También cita soporte experimental para MLIR, JAX, GGUF, RKNN, ncnn, MNN, PaddlePaddle y scikit-learn, y enlaces de ejemplo que abren un modelo en la versión de navegador mediante una dirección web."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA y límites",
        "content": [
          "**Netron muestra la estructura de un archivo de modelo; no ejecuta el modelo ni mide su velocidad.** Las páginas leídas describen las siguientes piezas."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Formatos",
            "Según el proyecto": "ONNX, TensorFlow Lite, PyTorch, Core ML, Keras, Safetensors, NumPy y más",
            "Límite": "GGUF, MLIR y JAX son experimentales"
          },
          {
            "Elemento": "Instalación",
            "Según el proyecto": "Navegador, .dmg, .deb, .rpm, .exe, pip, Homebrew, winget",
            "Límite": "El README menciona paquetes Debian y RPM para Linux"
          },
          {
            "Elemento": "Ejecución del modelo",
            "Según el proyecto": "Visor del grafo del modelo",
            "Límite": "Sin inferencia ni benchmarks"
          },
          {
            "Elemento": "Actualizaciones",
            "Según el proyecto": "Las compilaciones de escritorio empaquetadas comprueban actualizaciones",
            "Límite": "Según el código fuente"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Prueba un ejemplo.** [Abrir SqueezeNet (ONNX) en el navegador](https://netron.app?url=https://github.com/onnx/models/raw/main/validated/vision/classification/squeezenet/model/squeezenet1.0-3.onnx); el enlace viene del README.",
          "**Compartir una vista.** Añade a netron.app `?url=` y la dirección de un modelo público.",
          "**Buscar una capa.** Con Find en el menú vas a un nodo por su nombre.",
          "**Guardar la imagen.** Exporta el grafo como PNG o SVG."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Esperar que ejecute el modelo.** Netron muestra la estructura; para ejecutarlo usa un motor como llama.cpp u Ollama.",
          "**Descarga dañada.** Ante «File format is not onnx.ModelProto», un usuario [contó](https://github.com/lutzroeder/netron/issues/549) que el archivo estaba corrupto; descárgalo otra vez.",
          "**Faltan datos externos.** Algunos modelos ONNX guardan los pesos aparte; conserva esos archivos junto al `.onnx`.",
          "**Archivos muy grandes.** Un [informe de usuario](https://github.com/lutzroeder/netron/issues/1596) abierto describe muchas lecturas de disco al abrir modelos grandes."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**PromptQuorum no encontró una política de privacidad de Netron; lo indicado procede del README y del código fuente, leídos el 1 de enero de 2027.**"
        ],
        "items": [
          "Según el código fuente (browser.js), la versión empaquetada para navegador muestra el aviso \"This app uses cookies to report errors and anonymous usage information\" y envía eventos de visita de página y de error mediante Google Analytics.",
          "El mismo código contacta con ipinfo.io para consultar el país del visitante antes de decidir si muestra ese aviso, según el código fuente.",
          "Según el código fuente (app.js), las compilaciones de escritorio empaquetadas comprueban actualizaciones mediante electron-updater.",
          "Según el código fuente, el navegador lee el archivo elegido con FileReader; los enlaces de ejemplo del README también cargan un modelo desde una dirección web."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Netron frente a alternativas",
        "content": [
          "Netron muestra archivos de modelos; estas herramientas los ejecutan. También están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Netron",
            "Elígela cuando": "Quieres inspeccionar la estructura de un archivo de modelo",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[llama.cpp](/es/power-local-llm/llama-cpp-explained)",
            "Elígela cuando": "Quieres ejecutar modelos GGUF, no solo verlos",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[Ollama](/es/power-local-llm/ollama-review)",
            "Elígela cuando": "Quieres descargar y ejecutar modelos locales desde la línea de comandos",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[LM Studio](/es/power-local-llm/lm-studio-review)",
            "Elígela cuando": "Quieres una app de escritorio para descargar modelos y chatear con ellos",
            "Precio": "Gratis; propietaria"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Netron es gratis?",
            "a": "Sí. Tiene licencia MIT, y el README y el repositorio no mencionan plan de pago ni cuenta."
          },
          {
            "q": "¿Netron admite GGUF?",
            "a": "GGUF es uno de los formatos experimentales del README, junto a MLIR, JAX, RKNN, ncnn, MNN, PaddlePaddle y scikit-learn."
          },
          {
            "q": "¿Cómo instalo Netron?",
            "a": "El README ofrece la versión de navegador en netron.app, un .dmg de macOS o cask de Homebrew, paquetes .deb y .rpm para Linux, un .exe de Windows o winget, y pip install netron."
          },
          {
            "q": "¿Netron envía datos de uso?",
            "a": "Según el código fuente, la versión web empaquetada muestra un aviso de cookies y envía errores e información de uso anónima mediante Google Analytics."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Netron es adecuado para desarrolladores y usuarios de IA local que quieren mirar dentro de un archivo ONNX, PyTorch, Core ML u otro modelo, y que valoran que sea gratuito, con licencia MIT y disponible en navegador, escritorio y Python.",
          "Ten presente que visualiza modelos y no los ejecuta, que el soporte de GGUF es experimental y que la versión web envía datos de uso anónimos según su código."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README y archivos de licencia.",
          "[Versiones](https://github.com/lutzroeder/netron/releases) — Historial de versiones y archivos.",
          "[Sitio web](https://netron.app) — Funciones, plataformas y proveedores.",
          "[Código del navegador](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — Aviso de cookies e informes de uso.",
          "[Issue 549](https://github.com/lutzroeder/netron/issues/549)",
          "[Issue 1596](https://github.com/lutzroeder/netron/issues/1596)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-fr.webp",
    "title": "Netron Review : voir vos modèles ONNX dans le navigateur",
    "seoTitle": "Netron Review : voir vos modèles ONNX dans le navigateur",
    "intro": "Netron est une visionneuse gratuite et open source pour les fichiers de modèles de réseaux de neurones et de machine learning. Au programme : installation, usage, formats, problèmes courants et données selon le code source.",
    "metaDescription": "Netron : visionneuse MIT gratuite qui dessine en graphe les modèles ONNX, PyTorch et Core ML, dans le navigateur sans installation. Guide et astuces.",
    "twitterDescription": "Netron : visionneuse MIT gratuite qui dessine en graphe les modèles ONNX, PyTorch et Core ML, dans le navigateur sans installation. Guide et astuces.",
    "audience": "Les personnes qui veulent regarder à l’intérieur d’un fichier de modèle avant de l’utiliser, par exemple des développeurs et des utilisateurs d’IA locale qui vérifient un fichier ONNX ou GGUF, et qui veulent savoir ce que l’appli rapporte avant de l’ouvrir.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "netron review",
    "targetKeywords": [
      "test netron",
      "netron visionneuse de modèles",
      "netron gguf",
      "netron onnx",
      "netron confidentialité"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Netron montre l’intérieur d’un fichier de modèle sans rien installer : ouvrez [netron.app](https://netron.app), choisissez un modèle ONNX, PyTorch, Core ML ou autre, et les couches s’affichent en graphe.** Il est gratuit, sous licence MIT, et existe aussi en appli de bureau et en paquet Python ([README](https://github.com/lutzroeder/netron)).",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi inspecter un modèle avec Netron ?",
        "answer": "Il dessine le graphe du modèle dans le navigateur sans installation, et un clic sur une couche affiche ses propriétés. Il montre la structure sans exécuter le modèle. Selon le code source, le navigateur lit le fichier choisi avec FileReader.",
        "bullets": [
          "La version navigateur ne demande aucune installation.",
          "Version 9.4.3, publiée le 31 décembre 2026.",
          "Formats : ONNX, TensorFlow Lite, PyTorch, Core ML, Keras, Safetensors et plus ; GGUF est expérimental."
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
        "label": "Obtenir Netron",
        "anchor": "get-it"
      },
      {
        "label": "Étapes d’installation",
        "anchor": "setup"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-netron"
      },
      {
        "label": "IA et limites",
        "anchor": "ai-and-limits"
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
        "label": "Lectures associées",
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
            "text": "Netron est une visionneuse gratuite et open source pour fichiers de modèles qui dessine le graphe d’ONNX, TensorFlow Lite, PyTorch, Core ML et d’autres formats, dans le navigateur, sur bureau ou depuis Python ; elle n’exécute pas de modèles."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez un fichier de modèle et Netron affiche ses couches et connexions sous forme de graphe. Elle lit de nombreux formats, avec une prise en charge expérimentale de GGUF, MLIR et JAX entre autres. Le README ne mentionne aucun modèle d’IA, compte ni clé API."
          }
        ],
        "items": [
          "Rien à installer : la version web sur netron.app dessine le graphe du modèle.",
          "Formats : ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors et NumPy ; GGUF est expérimental, selon le README.",
          "Installation : version navigateur, .dmg macOS ou Homebrew, .deb ou .rpm Linux, .exe Windows ou winget, et pip install netron.",
          "Licence : MIT, code source sur GitHub.",
          "Version 9.4.3, publiée le 31 décembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé Netron en pratique. Cet avis s’appuie sur le dépôt, la documentation et le suivi des tickets du projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Netron",
        "content": [
          "**Ouvrez Netron dans le navigateur, ou installez-le sur macOS, Windows ou Linux, ou avec pip.** Le README cite un .dmg macOS ou cask Homebrew, des paquets .deb et .rpm pour Linux, un .exe Windows ou winget, et pip install netron ; la version 9.4.3 contient les fichiers Windows, macOS et Linux."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[netron.app](https://netron.app)"
          },
          {
            "Élément": "Téléchargements",
            "Lien": "[Netron releases](https://github.com/lutzroeder/netron/releases/latest)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Netron on GitHub](https://github.com/lutzroeder/netron)"
          },
          {
            "Élément": "Fichier de licence",
            "Lien": "[LICENSE](https://github.com/lutzroeder/netron/blob/main/LICENSE)"
          },
          {
            "Élément": "Notes sur les données et la télémétrie",
            "Lien": "[browser.js](https://github.com/lutzroeder/netron/blob/main/source/browser.js)"
          }
        ],
        "note": "PromptQuorum a lu le README et les fichiers sources le 1er janvier 2027. Aucun compte ni clé API n’est mentionné."
      },
      "setup": {
        "id": "setup",
        "title": "Étapes d’installation",
        "numberedItems": [
          "Ouvrez [netron.app](https://netron.app) dans le navigateur ou installez : `brew install --cask netron` (macOS), `winget install -s winget netron` (Windows), le fichier `.deb` ou `.rpm` (Linux) ou `pip install netron` (Python).",
          "Ouvrez un fichier de modèle ou glissez-le dans la fenêtre.",
          "Cliquez sur un nœud ou une liaison du graphe pour lire ses propriétés.",
          "Depuis Python, lancez `netron model.onnx` ou `netron.start('model.onnx')` : le modèle est servi en local puis ouvert."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Netron"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Netron": "9.4.3"
          },
          {
            "Critère": "Publiée le",
            "Netron": "31 décembre 2026"
          },
          {
            "Critère": "Dernier commit sur main",
            "Netron": "1er janvier 2027"
          },
          {
            "Critère": "Licence",
            "Netron": "MIT"
          },
          {
            "Critère": "Plateforme",
            "Netron": "Navigateur, macOS, Windows, Linux, Python"
          },
          {
            "Critère": "Prix",
            "Netron": "Gratuit"
          },
          {
            "Critère": "Objectif",
            "Netron": "Afficher des fichiers de modèles, pas les exécuter"
          },
          {
            "Critère": "Développé avec",
            "Netron": "JavaScript"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-netron",
        "title": "Ce que fait Netron",
        "content": [
          "**Netron est une visionneuse qui dessine la structure d’un fichier de modèle sous forme de graphe.** Le README la décrit comme une visionneuse pour les modèles de réseaux de neurones, de deep learning et de machine learning.",
          "Le README liste les formats pris en charge : ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors et NumPy.",
          "Il cite aussi une prise en charge expérimentale de MLIR, JAX, GGUF, RKNN, ncnn, MNN, PaddlePaddle et scikit-learn, ainsi que des liens d’exemple qui ouvrent un modèle dans la version navigateur via une adresse web."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA et limites",
        "content": [
          "**Netron montre la structure d’un fichier de modèle ; elle n’exécute pas le modèle et ne mesure pas la vitesse.** Les pages lues décrivent les éléments suivants."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Formats",
            "Selon le projet": "ONNX, TensorFlow Lite, PyTorch, Core ML, Keras, Safetensors, NumPy et plus",
            "Limite": "GGUF, MLIR et JAX sont expérimentaux"
          },
          {
            "Élément": "Installation",
            "Selon le projet": "Navigateur, .dmg, .deb, .rpm, .exe, pip, Homebrew, winget",
            "Limite": "Le README cite des paquets Debian et RPM pour Linux"
          },
          {
            "Élément": "Exécution du modèle",
            "Selon le projet": "Visionneuse du graphe du modèle",
            "Limite": "Ni inférence ni benchmark"
          },
          {
            "Élément": "Mises à jour",
            "Selon le projet": "Les versions de bureau empaquetées vérifient les mises à jour",
            "Limite": "Selon le code source"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Essayez un exemple.** [Ouvrir SqueezeNet (ONNX) dans le navigateur](https://netron.app?url=https://github.com/onnx/models/raw/main/validated/vision/classification/squeezenet/model/squeezenet1.0-3.onnx) ; le lien vient du README.",
          "**Partager une vue.** Ajoutez à netron.app `?url=` et l’adresse d’un fichier de modèle public.",
          "**Trouver une couche.** La fonction Find du menu mène à un nœud par son nom.",
          "**Garder l’image.** Exportez le graphe en PNG ou SVG."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Attendre qu’il exécute le modèle.** Netron montre la structure ; pour l’exécuter, utilisez un moteur comme llama.cpp ou Ollama.",
          "**Téléchargement abîmé.** Pour « File format is not onnx.ModelProto », un utilisateur a [signalé](https://github.com/lutzroeder/netron/issues/549) un fichier corrompu ; retéléchargez-le.",
          "**Données externes absentes.** Certains modèles ONNX stockent les poids à part ; gardez ces fichiers avec le `.onnx`.",
          "**Fichiers très lourds.** Un [signalement ouvert](https://github.com/lutzroeder/netron/issues/1596) décrit de nombreuses lectures disque à l’ouverture de gros modèles."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**PromptQuorum n’a pas trouvé de politique de confidentialité pour Netron ; les informations viennent du README et du code source, lus le 1er janvier 2027.**"
        ],
        "items": [
          "Selon le code source (browser.js), la version navigateur empaquetée affiche l’avis « This app uses cookies to report errors and anonymous usage information » et envoie des événements de pages vues et d’erreurs via Google Analytics.",
          "Le même code contacte ipinfo.io pour déterminer le pays du visiteur avant de décider d’afficher cet avis, selon le code source.",
          "Selon le code source (app.js), les versions de bureau empaquetées lancent une vérification de mise à jour via electron-updater.",
          "Selon le code source, le navigateur lit le fichier choisi avec FileReader ; les liens d’exemple du README chargent aussi un modèle depuis une adresse web."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Netron face aux alternatives",
        "content": [
          "Netron affiche des fichiers de modèles ; ces outils les exécutent. Ils figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Netron",
            "À choisir si": "Vous voulez inspecter la structure d’un fichier de modèle",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[llama.cpp](/fr/power-local-llm/llama-cpp-explained)",
            "À choisir si": "Vous voulez exécuter des modèles GGUF, pas seulement les afficher",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[Ollama](/fr/power-local-llm/ollama-review)",
            "À choisir si": "Vous voulez télécharger et exécuter des modèles locaux en ligne de commande",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[LM Studio](/fr/power-local-llm/lm-studio-review)",
            "À choisir si": "Vous voulez une appli de bureau pour télécharger des modèles et discuter avec eux",
            "Prix": "Gratuit ; propriétaire"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Netron est-il gratuit ?",
            "a": "Oui. Il est sous licence MIT, et le README et le dépôt ne mentionnent ni offre payante ni compte."
          },
          {
            "q": "Netron prend-il en charge GGUF ?",
            "a": "GGUF fait partie des formats expérimentaux du README, avec MLIR, JAX, RKNN, ncnn, MNN, PaddlePaddle et scikit-learn."
          },
          {
            "q": "Comment installer Netron ?",
            "a": "Le README propose la version navigateur sur netron.app, un .dmg macOS ou cask Homebrew, des paquets .deb et .rpm pour Linux, un .exe Windows ou winget, et pip install netron."
          },
          {
            "q": "Netron envoie-t-il des données d’usage ?",
            "a": "Selon le code source, la version web distribuée affiche un avis sur les cookies et envoie erreurs et données d’usage anonymes via Google Analytics."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Netron convient aux développeurs et utilisateurs d’IA locale qui veulent regarder à l’intérieur d’un fichier ONNX, PyTorch, Core ML ou autre, et qui apprécient qu’il soit gratuit, sous licence MIT et disponible dans le navigateur, sur bureau et depuis Python.",
          "À garder en tête : il affiche les modèles sans les exécuter, la prise en charge de GGUF est expérimentale et la version web envoie des données d’usage anonymes selon son code."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README et fichiers de licence.",
          "[Versions](https://github.com/lutzroeder/netron/releases) — Historique des versions et fichiers.",
          "[Site web](https://netron.app) — Fonctionnalités, plateformes et fournisseurs.",
          "[Code du navigateur](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — Avis sur les cookies et rapports d’usage.",
          "[Issue 549](https://github.com/lutzroeder/netron/issues/549)",
          "[Issue 1596](https://github.com/lutzroeder/netron/issues/1596)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-ja.webp",
    "title": "Netronレビュー：ONNXを導入不要で無料表示",
    "seoTitle": "Netronレビュー：ONNXを導入不要で無料表示",
    "intro": "Netronはニューラルネットワークや機械学習のモデルファイルを表示する無料のオープンソースビューアです。導入、使い方、対応形式、よくある問題、ソースコードから分かるデータの扱いを紹介します。",
    "metaDescription": "Netronは無料のMITライセンスのビューア。ONNX、PyTorch、Core MLなどのモデルを、導入不要のブラウザ版でグラフ表示できます。導入方法、使い方、よくあるつまずきを解説します。",
    "twitterDescription": "Netronは無料のMITライセンスのビューア。ONNX、PyTorch、Core MLなどのモデルを、導入不要のブラウザ版でグラフ表示できます。導入方法、使い方、よくあるつまずきを解説します。",
    "audience": "使う前にモデルファイルの中身を確認したい人（ONNXやGGUFのファイルを調べる開発者やローカルAIの利用者など）で、開く前にアプリが何を送信するか知りたい人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "netron review",
    "targetKeywords": [
      "netron レビュー",
      "netron モデルビューア",
      "netron gguf",
      "netron onnx",
      "netron プライバシー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Netronなら何も導入せずにモデルファイルの中身を確認できます。[netron.app](https://netron.app)を開いてONNXやPyTorch、Core MLなどのモデルを選ぶと、層がグラフで描かれます。** 無料のMITライセンスで、デスクトップアプリとPythonパッケージもあります（[README](https://github.com/lutzroeder/netron)）。",
    "quickAnswerTop": {
      "ja": {
        "question": "モデルの確認にNetronを使う理由は？",
        "answer": "導入不要でブラウザにモデルのグラフを描き、層をクリックするとプロパティが見られます。表示するのは構造だけで、モデルは実行しません。ソースコードによると、選んだファイルはブラウザがFileReaderで読み込みます。",
        "bullets": [
          "ブラウザ版は導入不要です。",
          "バージョン9.4.3、2026年12月31日公開。",
          "形式：ONNX、TensorFlow Lite、PyTorch、Core ML、Keras、Safetensorsなど。GGUFは実験的対応。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Netronの入手",
        "anchor": "get-it"
      },
      {
        "label": "セットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-netron"
      },
      {
        "label": "AIと制約",
        "anchor": "ai-and-limits"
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
        "label": "プライバシーと制約",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Netronは、ONNX、TensorFlow Lite、PyTorch、Core MLなどのモデルファイルのグラフを、ブラウザ、デスクトップ、Pythonから表示する無料のオープンソースのビューアで、モデルは実行しません。"
          },
          {
            "type": "plain-terms",
            "text": "モデルファイルを開くと、Netronが層と接続をグラフで表示します。多くの形式を読み込め、GGUF、MLIR、JAXなどは実験的対応です。READMEはAIモデル、アカウント、APIキーに触れていません。"
          }
        ],
        "items": [
          "導入不要：netron.appのブラウザ版がモデルのグラフを描画します。",
          "形式：ONNX、TensorFlow Lite、PyTorch、torch.export、ExecuTorch、TorchScript、TensorFlow、Core ML、OpenVINO、Keras、Caffe、Darknet、Safetensors、NumPy。READMEによるとGGUFは実験的対応。",
          "インストール：ブラウザ版、macOSの.dmgまたはHomebrew、Linuxの.debまたは.rpm、Windowsの.exeまたはwinget、pip install netron。",
          "ライセンス：MIT。ソースコードはGitHubで公開。",
          "バージョン9.4.3、2026年12月31日公開。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはNetronを実機で試していません。本レビューはプロジェクトのリポジトリ、文書、Issueに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Netronを入手する",
        "content": [
          "**Netronはブラウザで開くか、macOS・Windows・Linuxにインストールするか、pipで入れて使えます。** READMEにはmacOSの.dmgまたはHomebrew cask、Linuxの.debと.rpm、Windowsの.exeまたはwinget、pip install netronが記載されており、9.4.3リリースにはWindows・macOS・Linux用のファイルがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[netron.app](https://netron.app)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[Netron releases](https://github.com/lutzroeder/netron/releases/latest)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[Netron on GitHub](https://github.com/lutzroeder/netron)"
          },
          {
            "項目": "ライセンスファイル",
            "リンク": "[LICENSE](https://github.com/lutzroeder/netron/blob/main/LICENSE)"
          },
          {
            "項目": "データとテレメトリの解説",
            "リンク": "[browser.js](https://github.com/lutzroeder/netron/blob/main/source/browser.js)"
          }
        ],
        "note": "PromptQuorumは2027年1月1日にREADMEとソースファイルを読みました。アカウントやAPIキーの記載はありません。"
      },
      "setup": {
        "id": "setup",
        "title": "セットアップ手順",
        "numberedItems": [
          "ブラウザで[netron.app](https://netron.app)を開くか、インストールします：`brew install --cask netron`（macOS）、`winget install -s winget netron`（Windows）、`.deb`か`.rpm`（Linux）、`pip install netron`（Python）。",
          "モデルファイルを開くか、ウィンドウにドラッグします。",
          "グラフのノードや接続をクリックしてプロパティを確認します。",
          "Pythonでは `netron model.onnx` か `netron.start('model.onnx')` を実行すると、ローカルで配信して開きます。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Netron"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Netron": "9.4.3"
          },
          {
            "項目": "公開日",
            "Netron": "2026年12月31日"
          },
          {
            "項目": "mainの最終コミット",
            "Netron": "2027年1月1日"
          },
          {
            "項目": "ライセンス",
            "Netron": "MIT"
          },
          {
            "項目": "対応環境",
            "Netron": "ブラウザ、macOS、Windows、Linux、Python"
          },
          {
            "項目": "料金",
            "Netron": "無料"
          },
          {
            "項目": "用途",
            "Netron": "モデルファイルの表示（実行はしない）"
          },
          {
            "項目": "開発言語",
            "Netron": "JavaScript"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-netron",
        "title": "Netronでできること",
        "content": [
          "**Netronは、モデルファイルの構造をグラフとして描画するビューアです。** READMEは、ニューラルネットワーク、ディープラーニング、機械学習のモデルのビューアと説明しています。",
          "READMEに挙げられている対応形式は、ONNX、TensorFlow Lite、PyTorch、torch.export、ExecuTorch、TorchScript、TensorFlow、Core ML、OpenVINO、Keras、Caffe、Darknet、Safetensors、NumPyです。",
          "MLIR、JAX、GGUF、RKNN、ncnn、MNN、PaddlePaddle、scikit-learnは実験的対応とされ、Webアドレスを指定してブラウザ版でモデルを開くサンプルリンクも載っています。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AIと制約",
        "content": [
          "**Netronはモデルファイルの構造を表示するだけで、モデルの実行や速度の計測は行いません。** 読んだページには次の要素が記載されています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        "rows": [
          {
            "項目": "形式",
            "プロジェクトの説明": "ONNX、TensorFlow Lite、PyTorch、Core ML、Keras、Safetensors、NumPyなど",
            "制約": "GGUF、MLIR、JAXは実験的"
          },
          {
            "項目": "インストール",
            "プロジェクトの説明": "ブラウザ、.dmg、.deb、.rpm、.exe、pip、Homebrew、winget",
            "制約": "READMEが挙げるLinux用はDebianとRPMパッケージ"
          },
          {
            "項目": "モデルの実行",
            "プロジェクトの説明": "モデルグラフのビューア",
            "制約": "推論やベンチマークはなし"
          },
          {
            "項目": "アップデート",
            "プロジェクトの説明": "パッケージ版デスクトップは更新確認を呼び出す",
            "制約": "ソースコードによる"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**サンプルを試す。** [SqueezeNet（ONNX）をブラウザで開く](https://netron.app?url=https://github.com/onnx/models/raw/main/validated/vision/classification/squeezenet/model/squeezenet1.0-3.onnx)。READMEに載っているリンクです。",
          "**リンクで共有。** netron.appに `?url=` と公開モデルのアドレスを付けます。",
          "**層を探す。** メニューのFindで名前からノードに移動します。",
          "**画像を保存。** グラフをPNGかSVGに書き出します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**モデルを実行できると期待する。** Netronは構造を表示します。実行にはllama.cppやOllamaなどを使います。",
          "**壊れたダウンロード。**「File format is not onnx.ModelProto」では、ファイル破損だったという[ユーザー報告](https://github.com/lutzroeder/netron/issues/549)があります。再ダウンロードしてください。",
          "**外部データの不足。** 重みを別ファイルに持つONNXモデルは、そのファイルを `.onnx` と一緒に置きます。",
          "**巨大なファイル。** 大きなモデルを開くとディスク読み込みが多いという[未解決のユーザー報告](https://github.com/lutzroeder/netron/issues/1596)があります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**PromptQuorumはNetronのプライバシーポリシーを見つけられなかったため、ここの記述は2027年1月1日に確認したREADMEとソースコードに基づきます。**"
        ],
        "items": [
          "ソースコード（browser.js）によると、パッケージ版のブラウザ版は「This app uses cookies to report errors and anonymous usage information」という通知を表示し、ページビューとエラーのイベントをGoogle Analytics経由で送信します。",
          "ソースコードによると、同じコードは、この通知を表示するか決める前に、ipinfo.ioに問い合わせて訪問者の国を調べます。",
          "ソースコード（app.js）によると、パッケージ版デスクトップはelectron-updaterで更新確認を呼び出します。",
          "ソースコードによると、選んだファイルはブラウザがFileReaderで読み込みます。READMEのサンプルリンクはWebアドレスからもモデルを読み込みます。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Netronと他のツールの比較",
        "content": [
          "Netronはモデルファイルを表示するツールで、以下は実行するツールです。ディレクトリにも掲載しています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Netron",
            "こんなときに": "モデルファイルの構造を確認したい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[llama.cpp](/ja/power-local-llm/llama-cpp-explained)",
            "こんなときに": "GGUFモデルを表示だけでなく実行したい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[Ollama](/ja/power-local-llm/ollama-review)",
            "こんなときに": "コマンドラインでローカルモデルを取得して実行したい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[LM Studio](/ja/power-local-llm/lm-studio-review)",
            "こんなときに": "モデルをダウンロードしてチャットできるデスクトップアプリが欲しい",
            "価格": "無料、プロプライエタリ"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Netronは無料ですか？",
            "a": "はい。MITライセンスで、READMEとリポジトリには有料プランもアカウントも記載がありません。"
          },
          {
            "q": "NetronはGGUFに対応していますか？",
            "a": "READMEでは、GGUFはMLIR、JAX、RKNN、ncnn、MNN、PaddlePaddle、scikit-learnと並ぶ実験的対応の形式です。"
          },
          {
            "q": "Netronはどうインストールしますか？",
            "a": "READMEは、netron.appのブラウザ版、macOSの.dmgまたはHomebrew cask、Linuxの.debと.rpm、Windowsの.exeまたはwinget、pip install netronを案内しています。"
          },
          {
            "q": "Netronは利用データを送信しますか？",
            "a": "ソースコードによると、パッケージ版のブラウザ版はCookieの通知を表示し、エラーと匿名の利用情報をGoogle Analytics経由で報告します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Netronは、ONNX、PyTorch、Core MLなどのモデルファイルの中身を確認したい開発者やローカルAIの利用者に向いています。無料でMITライセンスであり、ブラウザ、デスクトップ、Pythonで使える点が利点です。",
          "なお、モデルは表示するだけで実行はせず、GGUF対応は実験的で、ソースコードによるとブラウザ版は匿名の利用情報を送信します。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — READMEとライセンスファイル。",
          "[リリース](https://github.com/lutzroeder/netron/releases) — リリース履歴と配布ファイル。",
          "[公式サイト](https://netron.app) — 機能、対応環境、対応プロバイダー。",
          "[ブラウザ版のソース](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — Cookieの通知と利用状況の送信。",
          "[Issue 549](https://github.com/lutzroeder/netron/issues/549)",
          "[Issue 1596](https://github.com/lutzroeder/netron/issues/1596)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-zh.webp",
    "title": "Netron 评测：浏览器里免安装查看 ONNX",
    "seoTitle": "Netron 评测：浏览器里免安装查看 ONNX",
    "intro": "Netron 是免费开源的神经网络与机器学习模型文件查看器。本文介绍安装、用法、支持的格式、常见问题，以及源代码反映的数据处理方式。",
    "metaDescription": "Netron 是免费的 MIT 许可查看器，可把 ONNX、PyTorch、Core ML 等模型画成结构图，浏览器版无需安装。本文介绍安装方法、常用操作、常见问题和相关替代工具。",
    "twitterDescription": "Netron 是免费的 MIT 许可查看器，可把 ONNX、PyTorch、Core ML 等模型画成结构图，浏览器版无需安装。本文介绍安装方法、常用操作、常见问题和相关替代工具。",
    "audience": "想在使用前查看模型文件内部的人，例如检查 ONNX 或 GGUF 文件的开发者和本地 AI 用户，并且想在打开之前了解该应用会上报什么。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "netron review",
    "targetKeywords": [
      "netron 评测",
      "netron 模型查看器",
      "netron gguf",
      "netron onnx",
      "netron 隐私"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**用 Netron 无需安装任何软件就能查看模型文件内部：打开 [netron.app](https://netron.app)，选择 ONNX、PyTorch、Core ML 等模型，各层会画成结构图。** 它免费、采用 MIT 许可，另有桌面应用和 Python 包（[README](https://github.com/lutzroeder/netron)）。",
    "quickAnswerTop": {
      "zh": {
        "question": "为什么用 Netron 查看模型？",
        "answer": "它无需安装就能在浏览器里画出模型结构图，点击某一层即可查看属性。它只显示结构，不运行模型。据源代码，你选择的文件由浏览器用 FileReader 读取。",
        "bullets": [
          "浏览器版无需安装。",
          "版本 9.4.3，发布于 2026年12月31日。",
          "格式：ONNX、TensorFlow Lite、PyTorch、Core ML、Keras、Safetensors 等；GGUF 为实验性支持。"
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
        "label": "获取 Netron",
        "anchor": "get-it"
      },
      {
        "label": "设置步骤",
        "anchor": "setup"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-netron"
      },
      {
        "label": "AI 与限制",
        "anchor": "ai-and-limits"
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
        "label": "同类工具",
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
            "text": "Netron 是免费开源的模型文件查看器，可在浏览器、桌面或 Python 中绘制 ONNX、TensorFlow Lite、PyTorch、Core ML 等格式的结构图，不运行模型。"
          },
          {
            "type": "plain-terms",
            "text": "打开模型文件，Netron 就把各层及其连接显示为图。它能读取多种格式，对 GGUF、MLIR、JAX 等为实验性支持。README 未提及 AI 模型、账号或 API 密钥。"
          }
        ],
        "items": [
          "无需安装：netron.app 浏览器版即可画出模型结构图。",
          "格式：ONNX、TensorFlow Lite、PyTorch、torch.export、ExecuTorch、TorchScript、TensorFlow、Core ML、OpenVINO、Keras、Caffe、Darknet、Safetensors 和 NumPy；据 README，GGUF 为实验性支持。",
          "安装：浏览器版、macOS 的 .dmg 或 Homebrew、Linux 的 .deb 或 .rpm、Windows 的 .exe 或 winget，以及 pip install netron。",
          "许可证：MIT，源代码在 GitHub 上。",
          "版本 9.4.3，发布于 2026年12月31日。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 Netron 进行实测。本评测依据该项目的代码仓库、文档和问题追踪。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Netron",
        "content": [
          "**可在浏览器中打开 Netron，也可在 macOS、Windows 或 Linux 上安装，或用 pip 安装。** README 列出了 macOS 的 .dmg 或 Homebrew cask、Linux 的 .deb 和 .rpm、Windows 的 .exe 或 winget，以及 pip install netron；9.4.3 版本包含 Windows、macOS 和 Linux 的文件。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[netron.app](https://netron.app)"
          },
          {
            "项目": "下载",
            "链接": "[Netron releases](https://github.com/lutzroeder/netron/releases/latest)"
          },
          {
            "项目": "源代码",
            "链接": "[Netron on GitHub](https://github.com/lutzroeder/netron)"
          },
          {
            "项目": "许可证文件",
            "链接": "[LICENSE](https://github.com/lutzroeder/netron/blob/main/LICENSE)"
          },
          {
            "项目": "数据与遥测说明",
            "链接": "[browser.js](https://github.com/lutzroeder/netron/blob/main/source/browser.js)"
          }
        ],
        "note": "PromptQuorum 于 2027年1月1日 阅读了 README 和源文件。未提及账号或 API 密钥。"
      },
      "setup": {
        "id": "setup",
        "title": "设置步骤",
        "numberedItems": [
          "在浏览器打开 [netron.app](https://netron.app)，或安装：`brew install --cask netron`（macOS）、`winget install -s winget netron`（Windows）、`.deb` 或 `.rpm`（Linux）、`pip install netron`（Python）。",
          "打开模型文件，或把它拖进窗口。",
          "点击图中的节点或连线查看属性。",
          "在 Python 中运行 `netron model.onnx` 或 `netron.start('model.onnx')`，会在本地提供服务并打开。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Netron"
        ],
        "rows": [
          {
            "项目": "版本",
            "Netron": "9.4.3"
          },
          {
            "项目": "发布日期",
            "Netron": "2026年12月31日"
          },
          {
            "项目": "main 最近提交",
            "Netron": "2027年1月1日"
          },
          {
            "项目": "许可证",
            "Netron": "MIT"
          },
          {
            "项目": "平台",
            "Netron": "浏览器、macOS、Windows、Linux、Python"
          },
          {
            "项目": "价格",
            "Netron": "免费"
          },
          {
            "项目": "用途",
            "Netron": "查看模型文件，不运行"
          },
          {
            "项目": "开发语言",
            "Netron": "JavaScript"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-netron",
        "title": "Netron 能做什么",
        "content": [
          "**Netron 是把模型文件的结构绘制成图的查看器。** README 将其描述为神经网络、深度学习和机器学习模型的查看器。",
          "README 列出的受支持格式有：ONNX、TensorFlow Lite、PyTorch、torch.export、ExecuTorch、TorchScript、TensorFlow、Core ML、OpenVINO、Keras、Caffe、Darknet、Safetensors 和 NumPy。",
          "它还列出对 MLIR、JAX、GGUF、RKNN、ncnn、MNN、PaddlePaddle 和 scikit-learn 的实验性支持，以及通过网址在浏览器版中打开模型的示例链接。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 与限制",
        "content": [
          "**Netron 只显示模型文件的结构，不运行模型，也不测速。** 已读页面描述了以下部分。"
        ],
        "columns": [
          "项目",
          "项目方说明",
          "限制"
        ],
        "rows": [
          {
            "项目": "格式",
            "项目方说明": "ONNX、TensorFlow Lite、PyTorch、Core ML、Keras、Safetensors、NumPy 等",
            "限制": "GGUF、MLIR 和 JAX 为实验性"
          },
          {
            "项目": "安装",
            "项目方说明": "浏览器、.dmg、.deb、.rpm、.exe、pip、Homebrew、winget",
            "限制": "README 列出的 Linux 包为 Debian 和 RPM"
          },
          {
            "项目": "模型执行",
            "项目方说明": "模型结构图查看器",
            "限制": "不做推理或基准测试"
          },
          {
            "项目": "更新",
            "项目方说明": "打包的桌面版会调用更新检查",
            "限制": "据源代码"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**试一个示例。** [在浏览器打开 SqueezeNet（ONNX）](https://netron.app?url=https://github.com/onnx/models/raw/main/validated/vision/classification/squeezenet/model/squeezenet1.0-3.onnx)，链接来自 README。",
          "**用链接分享视图。** 在 netron.app 后加 `?url=` 和公开模型文件的地址。",
          "**查找某一层。** 用菜单中的 Find 按名称跳到节点。",
          "**保存图片。** 把结构图导出为 PNG 或 SVG。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**以为它能运行模型。** Netron 只显示结构；运行请用 llama.cpp 或 Ollama 等。",
          "**下载文件损坏。** 遇到“File format is not onnx.ModelProto”，有用户[报告](https://github.com/lutzroeder/netron/issues/549)原因是文件损坏，请重新下载。",
          "**缺少外部数据。** 有些 ONNX 模型把权重存在单独文件里，请与 `.onnx` 放在一起。",
          "**超大文件。** 有一条尚未关闭的[用户反馈](https://github.com/lutzroeder/netron/issues/1596)称，打开大模型时磁盘读取量很大。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**PromptQuorum 未找到 Netron 的隐私政策，以下内容依据 2027年1月1日阅读的 README 和源代码。**"
        ],
        "items": [
          "据源代码（browser.js），打包的浏览器版会显示“This app uses cookies to report errors and anonymous usage information”的提示，并通过 Google Analytics 发送页面浏览和错误事件。",
          "据源代码，同一段代码在决定是否显示该提示之前，会请求 ipinfo.io 查询访问者所在国家。",
          "据源代码（app.js），打包的桌面版通过 electron-updater 调用更新检查。",
          "据源代码，你选择的文件由浏览器用 FileReader 读取；README 的示例链接也能通过网址加载模型。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Netron 与其他工具对比",
        "content": [
          "Netron 用于查看模型文件；下面这些工具用于运行模型。它们也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Netron",
            "适合选它的情况": "想检查模型文件的结构",
            "价格": "免费；MIT"
          },
          {
            "工具": "[llama.cpp](/zh/power-local-llm/llama-cpp-explained)",
            "适合选它的情况": "想运行 GGUF 模型，而不只是查看",
            "价格": "免费；MIT"
          },
          {
            "工具": "[Ollama](/zh/power-local-llm/ollama-review)",
            "适合选它的情况": "想用命令行下载并运行本地模型",
            "价格": "免费；MIT"
          },
          {
            "工具": "[LM Studio](/zh/power-local-llm/lm-studio-review)",
            "适合选它的情况": "想要能下载模型并与之聊天的桌面应用",
            "价格": "免费；专有"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Netron 免费吗？",
            "a": "是。它采用 MIT 许可证，README 和代码仓库都没有提到付费档或账号。"
          },
          {
            "q": "Netron 支持 GGUF 吗？",
            "a": "README 将 GGUF 列为实验性格式，与 MLIR、JAX、RKNN、ncnn、MNN、PaddlePaddle 和 scikit-learn 并列。"
          },
          {
            "q": "如何安装 Netron？",
            "a": "README 提供 netron.app 上的浏览器版、macOS 的 .dmg 或 Homebrew cask、Linux 的 .deb 和 .rpm、Windows 的 .exe 或 winget，以及 pip install netron。"
          },
          {
            "q": "Netron 会发送使用数据吗？",
            "a": "据源代码，打包的浏览器版会显示 Cookie 提示，并通过 Google Analytics 上报错误和匿名使用信息。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Netron 适合想查看 ONNX、PyTorch、Core ML 等模型文件内部的开发者和本地 AI 用户，免费、采用 MIT 许可证，并可在浏览器、桌面和 Python 中使用。",
          "请注意：它只查看模型、不运行模型，GGUF 支持为实验性，且据源代码浏览器版会上报匿名使用信息。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README 与许可证文件。",
          "[发布版本](https://github.com/lutzroeder/netron/releases) — 发布历史与安装包。",
          "[官网](https://netron.app) — 功能、平台与服务商。",
          "[浏览器版源码](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — Cookie 提示与使用情况上报。",
          "[Issue 549](https://github.com/lutzroeder/netron/issues/549)",
          "[Issue 1596](https://github.com/lutzroeder/netron/issues/1596)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-pt.webp",
    "title": "Netron Review: ver modelos ONNX grátis no navegador",
    "seoTitle": "Netron Review: ver modelos ONNX grátis no navegador",
    "intro": "O Netron é um visualizador gratuito e de código aberto para arquivos de modelos de redes neurais e machine learning. Aqui estão instalação, uso, formatos, problemas comuns e o que o código diz sobre dados.",
    "metaDescription": "Netron: visualizador MIT gratuito que desenha em grafo modelos ONNX, PyTorch e Core ML, no navegador e sem instalar nada. Instalação e dicas de uso.",
    "twitterDescription": "Netron: visualizador MIT gratuito que desenha em grafo modelos ONNX, PyTorch e Core ML, no navegador e sem instalar nada. Instalação e dicas de uso.",
    "audience": "Pessoas que querem olhar dentro de um arquivo de modelo antes de usá-lo, como desenvolvedores e usuários de IA local que checam um arquivo ONNX ou GGUF, e que querem saber o que o app reporta antes de abri-lo.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "netron review",
    "targetKeywords": [
      "análise netron",
      "netron visualizador de modelos",
      "netron gguf",
      "netron onnx",
      "netron privacidade"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Netron mostra o interior de um arquivo de modelo sem instalar nada: abra [netron.app](https://netron.app), escolha um modelo ONNX, PyTorch, Core ML ou outro e ele desenha as camadas em grafo.** É gratuito, sob licença MIT, e também há apps de desktop e um pacote Python ([README](https://github.com/lutzroeder/netron)).",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que usar o Netron para inspecionar um modelo?",
        "answer": "Ele desenha o grafo do modelo no navegador sem instalar nada, e um clique numa camada mostra suas propriedades. Mostra só a estrutura, sem executar o modelo. Segundo o código-fonte, o navegador lê o arquivo escolhido com FileReader.",
        "bullets": [
          "A versão no navegador não exige instalação.",
          "Versão 9.4.3, publicada em 31 de dezembro de 2026.",
          "Formatos: ONNX, TensorFlow Lite, PyTorch, Core ML, Keras, Safetensors e mais; GGUF é experimental."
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
        "label": "Obter o Netron",
        "anchor": "get-it"
      },
      {
        "label": "Passos de configuração",
        "anchor": "setup"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-netron"
      },
      {
        "label": "IA e limites",
        "anchor": "ai-and-limits"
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
        "label": "FAQ",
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
            "text": "O Netron é um visualizador gratuito e de código aberto para arquivos de modelos que desenha o grafo de ONNX, TensorFlow Lite, PyTorch, Core ML e outros formatos, no navegador, no desktop ou a partir do Python; ele não executa modelos."
          },
          {
            "type": "plain-terms",
            "text": "Você abre um arquivo de modelo e o Netron mostra suas camadas e conexões como um grafo. Ele lê muitos formatos, com suporte experimental a GGUF, MLIR e JAX, entre outros. O README não menciona modelo de IA, conta nem chave de API."
          }
        ],
        "items": [
          "Sem instalar nada: a versão em netron.app desenha o grafo do modelo.",
          "Formatos: ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors e NumPy; GGUF é experimental, segundo o README.",
          "Instalação: versão para navegador, .dmg do macOS ou Homebrew, .deb ou .rpm do Linux, .exe do Windows ou winget, e pip install netron.",
          "Licença: MIT, com o código-fonte no GitHub.",
          "Versão 9.4.3, publicada em 31 de dezembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o Netron na prática. Esta análise se baseia no repositório, na documentação e nas issues do projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Netron",
        "content": [
          "**Abra o Netron no navegador, ou instale-o no macOS, Windows ou Linux, ou com pip.** O README cita um .dmg do macOS ou cask do Homebrew, pacotes .deb e .rpm para Linux, um .exe do Windows ou winget, e pip install netron; a versão 9.4.3 traz os arquivos para Windows, macOS e Linux."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[netron.app](https://netron.app)"
          },
          {
            "Item": "Downloads",
            "Link": "[Netron releases](https://github.com/lutzroeder/netron/releases/latest)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Netron on GitHub](https://github.com/lutzroeder/netron)"
          },
          {
            "Item": "Arquivo de licença",
            "Link": "[LICENSE](https://github.com/lutzroeder/netron/blob/main/LICENSE)"
          },
          {
            "Item": "Notas sobre dados e telemetria",
            "Link": "[browser.js](https://github.com/lutzroeder/netron/blob/main/source/browser.js)"
          }
        ],
        "note": "A PromptQuorum leu o README e os arquivos de código em 1º de janeiro de 2027. Nenhuma conta nem chave de API é mencionada."
      },
      "setup": {
        "id": "setup",
        "title": "Passos de configuração",
        "numberedItems": [
          "Abra [netron.app](https://netron.app) no navegador ou instale: `brew install --cask netron` (macOS), `winget install -s winget netron` (Windows), o arquivo `.deb` ou `.rpm` (Linux) ou `pip install netron` (Python).",
          "Abra um arquivo de modelo ou arraste-o para a janela.",
          "Clique em um nó ou conexão do grafo para ler as propriedades.",
          "No Python, execute `netron model.onnx` ou `netron.start('model.onnx')`; o modelo é servido localmente e aberto."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Netron"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Netron": "9.4.3"
          },
          {
            "Atributo": "Publicada em",
            "Netron": "31 de dezembro de 2026"
          },
          {
            "Atributo": "Último commit na main",
            "Netron": "1º de janeiro de 2027"
          },
          {
            "Atributo": "Licença",
            "Netron": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Netron": "Navegador, macOS, Windows, Linux, Python"
          },
          {
            "Atributo": "Preço",
            "Netron": "Grátis"
          },
          {
            "Atributo": "Finalidade",
            "Netron": "Ver arquivos de modelo, não executá-los"
          },
          {
            "Atributo": "Feito com",
            "Netron": "JavaScript"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-netron",
        "title": "O que o Netron faz",
        "content": [
          "**O Netron é um visualizador que desenha a estrutura de um arquivo de modelo como um grafo.** O README o descreve como um visualizador para modelos de redes neurais, deep learning e machine learning.",
          "O README lista os formatos aceitos: ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors e NumPy.",
          "Também cita suporte experimental a MLIR, JAX, GGUF, RKNN, ncnn, MNN, PaddlePaddle e scikit-learn, além de links de exemplo que abrem um modelo na versão para navegador por endereço web."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA e limites",
        "content": [
          "**O Netron mostra a estrutura de um arquivo de modelo; não executa o modelo nem mede velocidade.** As páginas lidas descrevem as seguintes peças."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Formatos",
            "Segundo o projeto": "ONNX, TensorFlow Lite, PyTorch, Core ML, Keras, Safetensors, NumPy e mais",
            "Limite": "GGUF, MLIR e JAX são experimentais"
          },
          {
            "Item": "Instalação",
            "Segundo o projeto": "Navegador, .dmg, .deb, .rpm, .exe, pip, Homebrew, winget",
            "Limite": "O README cita pacotes Debian e RPM para Linux"
          },
          {
            "Item": "Execução do modelo",
            "Segundo o projeto": "Visualizador do grafo do modelo",
            "Limite": "Sem inferência nem benchmarks"
          },
          {
            "Item": "Atualizações",
            "Segundo o projeto": "Builds de desktop empacotados chamam uma checagem de atualização",
            "Limite": "Segundo o código-fonte"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Teste um exemplo.** [Abrir SqueezeNet (ONNX) no navegador](https://netron.app?url=https://github.com/onnx/models/raw/main/validated/vision/classification/squeezenet/model/squeezenet1.0-3.onnx); o link vem do README.",
          "**Compartilhar uma visão.** Acrescente a netron.app `?url=` e o endereço de um modelo público.",
          "**Achar uma camada.** Use Find no menu para ir a um nó pelo nome.",
          "**Guardar a imagem.** Exporte o grafo em PNG ou SVG."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Esperar que ele execute o modelo.** O Netron mostra a estrutura; para executar, use um motor como llama.cpp ou Ollama.",
          "**Download corrompido.** Em \"File format is not onnx.ModelProto\", um usuário [relatou](https://github.com/lutzroeder/netron/issues/549) arquivo corrompido; baixe de novo.",
          "**Dados externos ausentes.** Alguns modelos ONNX guardam pesos à parte; mantenha esses arquivos junto do `.onnx`.",
          "**Arquivos muito grandes.** Um [relato de usuário](https://github.com/lutzroeder/netron/issues/1596) em aberto descreve muita leitura de disco ao abrir modelos grandes."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A PromptQuorum não encontrou política de privacidade do Netron; as informações vêm do README e do código-fonte, lidos em 1º de janeiro de 2027.**"
        ],
        "items": [
          "Segundo o código-fonte (browser.js), a versão empacotada para navegador exibe o aviso \"This app uses cookies to report errors and anonymous usage information\" e envia eventos de visualização de página e de erro pelo Google Analytics.",
          "O mesmo código consulta o ipinfo.io para descobrir o país do visitante antes de decidir se exibe esse aviso, segundo o código-fonte.",
          "Segundo o código-fonte (app.js), os builds de desktop empacotados chamam uma checagem de atualização pelo electron-updater.",
          "Segundo o código-fonte, o navegador lê o arquivo escolhido com FileReader; os links de exemplo do README também carregam um modelo de um endereço web."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Netron x alternativas",
        "content": [
          "O Netron exibe arquivos de modelo; estas ferramentas os executam. Elas também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Netron",
            "Escolha quando": "Você quer inspecionar a estrutura de um arquivo de modelo",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[llama.cpp](/pt/power-local-llm/llama-cpp-explained)",
            "Escolha quando": "Você quer executar modelos GGUF, não só vê-los",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[Ollama](/pt/power-local-llm/ollama-review)",
            "Escolha quando": "Você quer baixar e executar modelos locais pela linha de comando",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[LM Studio](/pt/power-local-llm/lm-studio-review)",
            "Escolha quando": "Você quer um app de desktop para baixar modelos e conversar com eles",
            "Preço": "Grátis; proprietário"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Netron é gratuito?",
            "a": "Sim. Ele tem licença MIT, e o README e o repositório não mencionam plano pago nem conta."
          },
          {
            "q": "O Netron aceita GGUF?",
            "a": "O GGUF é um dos formatos experimentais do README, ao lado de MLIR, JAX, RKNN, ncnn, MNN, PaddlePaddle e scikit-learn."
          },
          {
            "q": "Como instalo o Netron?",
            "a": "O README oferece a versão para navegador em netron.app, um .dmg do macOS ou cask do Homebrew, pacotes .deb e .rpm para Linux, um .exe do Windows ou winget, e pip install netron."
          },
          {
            "q": "O Netron envia dados de uso?",
            "a": "Segundo o código-fonte, a versão web empacotada mostra um aviso de cookies e envia erros e informações de uso anônimas pelo Google Analytics."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Netron serve a desenvolvedores e usuários de IA local que querem olhar dentro de um arquivo ONNX, PyTorch, Core ML ou outro modelo, e que valorizam que seja gratuito, com licença MIT e disponível no navegador, no desktop e no Python.",
          "Lembre que ele visualiza modelos e não os executa, que o suporte a GGUF é experimental e que a versão web envia dados de uso anônimos segundo o código."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README e arquivos de licença.",
          "[Versões](https://github.com/lutzroeder/netron/releases) — Histórico de versões e arquivos.",
          "[Site](https://netron.app) — Recursos, plataformas e provedores.",
          "[Código do navegador](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — Aviso de cookies e relatórios de uso.",
          "[Issue 549](https://github.com/lutzroeder/netron/issues/549)",
          "[Issue 1596](https://github.com/lutzroeder/netron/issues/1596)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-ar.webp",
    "title": "مراجعة Netron: عارض نماذج ONNX مجاني في المتصفح",
    "seoTitle": "مراجعة Netron: عارض نماذج ONNX مجاني في المتصفح",
    "intro": "Netron عارض مجاني ومفتوح المصدر لملفات نماذج الشبكات العصبية وتعلّم الآلة. تتناول المراجعة الإعداد والاستخدام والصيغ والمشكلات الشائعة وما يقوله الكود المصدري عن البيانات.",
    "metaDescription": "Netron عارض مجاني برخصة MIT يرسم نماذج ONNX وPyTorch وCore ML كمخطط، في المتصفح دون تثبيت. مع خطوات الإعداد وأمثلة الاستخدام والأخطاء الشائعة.",
    "twitterDescription": "Netron عارض مجاني برخصة MIT يرسم نماذج ONNX وPyTorch وCore ML كمخطط، في المتصفح دون تثبيت. مع خطوات الإعداد وأمثلة الاستخدام والأخطاء الشائعة.",
    "audience": "من يريدون النظر داخل ملف نموذج قبل استخدامه، مثل المطورين ومستخدمي الذكاء الاصطناعي المحلي الذين يفحصون ملف ONNX أو GGUF، ويريدون معرفة ما يرسله التطبيق قبل فتحه.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "netron review",
    "targetKeywords": [
      "مراجعة netron",
      "netron عارض النماذج",
      "netron gguf",
      "netron onnx",
      "netron الخصوصية"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يتيح Netron رؤية ما داخل ملف النموذج دون تثبيت أي شيء: افتح [netron.app](https://netron.app) واختر نموذج ONNX أو PyTorch أو Core ML أو غيرها، فتُرسم الطبقات كمخطط.** وهو مجاني برخصة MIT، ومتاح أيضًا كتطبيق لسطح المكتب وحزمة Python ([README](https://github.com/lutzroeder/netron)).",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا تستخدم Netron لفحص نموذج؟",
        "answer": "يرسم مخطط النموذج في المتصفح دون تثبيت، وبالنقر على طبقة ترى خصائصها. يعرض البنية فقط ولا يشغّل النموذج. وبحسب الكود المصدري، يقرأ المتصفح الملف الذي تختاره عبر FileReader.",
        "bullets": [
          "نسخة المتصفح لا تحتاج إلى تثبيت.",
          "الإصدار 9.4.3، نُشر في 31 ديسمبر 2026.",
          "الصيغ: ONNX وTensorFlow Lite وPyTorch وCore ML وKeras وSafetensors وغيرها؛ وGGUF تجريبي."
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
        "label": "الحصول على Netron",
        "anchor": "get-it"
      },
      {
        "label": "خطوات الإعداد",
        "anchor": "setup"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-netron"
      },
      {
        "label": "الذكاء الاصطناعي والحدود",
        "anchor": "ai-and-limits"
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
        "label": "الخصوصية والحدود",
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
            "text": "Netron عارض مجاني ومفتوح المصدر لملفات النماذج، يرسم مخطط ONNX وTensorFlow Lite وPyTorch وCore ML وصيغًا أخرى في المتصفح أو على سطح المكتب أو من Python؛ ولا يشغّل النماذج."
          },
          {
            "type": "plain-terms",
            "text": "تفتح ملف نموذج فيعرض Netron طبقاته وروابطه على شكل مخطط. يقرأ صيغًا كثيرة، مع دعم تجريبي لـ GGUF وMLIR وJAX وغيرها. ولا يذكر ملف README نموذج ذكاء اصطناعي ولا حسابًا ولا مفتاح API."
          }
        ],
        "items": [
          "دون تثبيت: نسخة المتصفح على netron.app ترسم مخطط النموذج.",
          "الصيغ: ONNX وTensorFlow Lite وPyTorch وtorch.export وExecuTorch وTorchScript وTensorFlow وCore ML وOpenVINO وKeras وCaffe وDarknet وSafetensors وNumPy؛ وGGUF تجريبي وفق README.",
          "التثبيت: نسخة المتصفح، وملف dmg لنظام macOS أو Homebrew، وحزم deb وrpm لنظام Linux، وملف exe لنظام Windows أو winget، وpip install netron.",
          "الترخيص: MIT، والشيفرة المصدرية على GitHub.",
          "الإصدار 9.4.3، نُشر في 31 ديسمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum أداة Netron عمليًا. تستند هذه المراجعة إلى مستودع المشروع ووثائقه ومتتبّع المشكلات."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Netron",
        "content": [
          "**افتح Netron في المتصفح، أو ثبّته على macOS أو Windows أو Linux، أو عبر pip.** يذكر README ملف dmg لنظام macOS أو Homebrew cask، وحزم deb وrpm لنظام Linux، وملف exe لنظام Windows أو winget، وpip install netron؛ ويضم إصدار 9.4.3 ملفات Windows وmacOS وLinux."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[netron.app](https://netron.app)"
          },
          {
            "البند": "التنزيلات",
            "الرابط": "[Netron releases](https://github.com/lutzroeder/netron/releases/latest)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Netron on GitHub](https://github.com/lutzroeder/netron)"
          },
          {
            "البند": "ملف الترخيص",
            "الرابط": "[LICENSE](https://github.com/lutzroeder/netron/blob/main/LICENSE)"
          },
          {
            "البند": "ملاحظات البيانات والقياس عن بُعد",
            "الرابط": "[browser.js](https://github.com/lutzroeder/netron/blob/main/source/browser.js)"
          }
        ],
        "note": "قرأت PromptQuorum ملف README والملفات المصدرية في 1 يناير 2027. لا يُذكر حساب ولا مفتاح API."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات الإعداد",
        "numberedItems": [
          "افتح [netron.app](https://netron.app) في المتصفح أو ثبّت: `brew install --cask netron` (على macOS) أو `winget install -s winget netron` (على Windows) أو ملف `.deb` أو `.rpm` (على Linux) أو `pip install netron` (لـ Python).",
          "افتح ملف نموذج أو اسحبه إلى النافذة.",
          "انقر على عقدة أو وصلة في المخطط لقراءة خصائصها.",
          "من Python نفّذ `netron model.onnx` أو `netron.start('model.onnx')`، فيُقدَّم النموذج محليًا ويُفتح."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Netron"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Netron": "9.4.3"
          },
          {
            "البند": "تاريخ النشر",
            "Netron": "31 ديسمبر 2026"
          },
          {
            "البند": "آخر التزام على main",
            "Netron": "1 يناير 2027"
          },
          {
            "البند": "الترخيص",
            "Netron": "MIT"
          },
          {
            "البند": "المنصة",
            "Netron": "المتصفح وmacOS وWindows وLinux وPython"
          },
          {
            "البند": "السعر",
            "Netron": "مجاني"
          },
          {
            "البند": "الغرض",
            "Netron": "عرض ملفات النماذج لا تشغيلها"
          },
          {
            "البند": "مبني بلغة",
            "Netron": "JavaScript"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-netron",
        "title": "ما الذي يفعله Netron",
        "content": [
          "**Netron عارض يرسم بنية ملف النموذج على شكل مخطط.** يصفه README بأنه عارض لنماذج الشبكات العصبية والتعلم العميق وتعلّم الآلة.",
          "يسرد README الصيغ المدعومة: ONNX وTensorFlow Lite وPyTorch وtorch.export وExecuTorch وTorchScript وTensorFlow وCore ML وOpenVINO وKeras وCaffe وDarknet وSafetensors وNumPy.",
          "ويذكر أيضًا دعمًا تجريبيًا لـ MLIR وJAX وGGUF وRKNN وncnn وMNN وPaddlePaddle وscikit-learn، وروابط أمثلة تفتح نموذجًا في نسخة المتصفح عبر عنوان ويب."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الذكاء الاصطناعي والحدود",
        "content": [
          "**يعرض Netron بنية ملف النموذج؛ ولا يشغّل النموذج ولا يقيس السرعة.** وتصف الصفحات المقروءة العناصر التالية."
        ],
        "columns": [
          "البند",
          "ما يذكره المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "الصيغ",
            "ما يذكره المشروع": "ONNX وTensorFlow Lite وPyTorch وCore ML وKeras وSafetensors وNumPy وغيرها",
            "الحد": "GGUF وMLIR وJAX تجريبية"
          },
          {
            "البند": "التثبيت",
            "ما يذكره المشروع": "المتصفح وdmg وdeb وrpm وexe وpip وHomebrew وwinget",
            "الحد": "يذكر README حزم Debian وRPM لنظام Linux"
          },
          {
            "البند": "تشغيل النموذج",
            "ما يذكره المشروع": "عارض لمخطط النموذج",
            "الحد": "لا استدلال ولا قياس أداء"
          },
          {
            "البند": "التحديثات",
            "ما يذكره المشروع": "تستدعي نسخ سطح المكتب المعبّأة فحص التحديثات",
            "الحد": "وفق الكود المصدري"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**جرّب مثالًا.** [افتح SqueezeNet (ONNX) في المتصفح](https://netron.app?url=https://github.com/onnx/models/raw/main/validated/vision/classification/squeezenet/model/squeezenet1.0-3.onnx)، والرابط من README.",
          "**شارك العرض برابط.** أضف إلى netron.app المعامل `?url=` مع عنوان ملف نموذج عام.",
          "**ابحث عن طبقة.** استخدم Find في القائمة للانتقال إلى عقدة باسمها.",
          "**احفظ الصورة.** صدّر المخطط بصيغة PNG أو SVG."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**توقّع أن يشغّل النموذج.** يعرض Netron البنية فقط، وللتشغيل استخدم llama.cpp أو Ollama.",
          "**تنزيل تالف.** عند ظهور «File format is not onnx.ModelProto» [أفاد](https://github.com/lutzroeder/netron/issues/549) أحد المستخدمين بأن الملف كان تالفًا، فأعد تنزيله.",
          "**بيانات خارجية مفقودة.** تحفظ بعض نماذج ONNX الأوزان في ملفات منفصلة، فأبقها مع ملف `.onnx`.",
          "**ملفات ضخمة.** يصف [بلاغ مستخدم](https://github.com/lutzroeder/netron/issues/1596) مفتوح قراءة كثيفة من القرص عند فتح نماذج كبيرة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**لم تجد PromptQuorum سياسة خصوصية لـ Netron، لذا تستند المعلومات إلى README والكود المصدري كما قُرئا في 1 يناير 2027.**"
        ],
        "items": [
          "وفق الكود المصدري (browser.js)، تعرض نسخة المتصفح المعبّأة إشعار \"This app uses cookies to report errors and anonymous usage information\" وترسل أحداث مشاهدة الصفحة والأخطاء عبر Google Analytics.",
          "وفق الكود المصدري، يتصل الكود نفسه بـ ipinfo.io لمعرفة بلد الزائر قبل أن يقرر هل يعرض هذا الإشعار.",
          "وفق الكود المصدري (app.js)، تستدعي نسخ سطح المكتب المعبّأة فحص التحديثات عبر electron-updater.",
          "بحسب الكود المصدري، يقرأ المتصفح الملف المختار عبر FileReader، كما تحمّل روابط الأمثلة في README نموذجًا من عنوان ويب."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Netron مقابل البدائل",
        "content": [
          "يعرض Netron ملفات النماذج؛ أما هذه الأدوات فتشغّلها. وهي موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Netron",
            "اختَرها عندما": "تريد فحص بنية ملف نموذج",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[llama.cpp](/ar/power-local-llm/llama-cpp-explained)",
            "اختَرها عندما": "تريد تشغيل نماذج GGUF لا عرضها فقط",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[Ollama](/ar/power-local-llm/ollama-review)",
            "اختَرها عندما": "تريد تنزيل نماذج محلية وتشغيلها من سطر الأوامر",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[LM Studio](/ar/power-local-llm/lm-studio-review)",
            "اختَرها عندما": "تريد تطبيق سطح مكتب لتنزيل النماذج والدردشة معها",
            "السعر": "مجاني؛ مغلق المصدر"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Netron مجاني؟",
            "a": "نعم. ترخيصه MIT، ولا يذكر README ولا المستودع خطة مدفوعة أو حسابًا."
          },
          {
            "q": "هل يدعم Netron صيغة GGUF؟",
            "a": "يُدرج README صيغة GGUF ضمن الصيغ التجريبية مع MLIR وJAX وRKNN وncnn وMNN وPaddlePaddle وscikit-learn."
          },
          {
            "q": "كيف أثبّت Netron؟",
            "a": "يقدّم README نسخة المتصفح على netron.app، وملف dmg لنظام macOS أو Homebrew cask، وحزم deb وrpm لنظام Linux، وملف exe لنظام Windows أو winget، وpip install netron."
          },
          {
            "q": "هل يرسل Netron بيانات استخدام؟",
            "a": "بحسب الكود المصدري، تعرض نسخة المتصفح المعبّأة إشعار ملفات تعريف الارتباط وتُبلغ عن الأخطاء ومعلومات الاستخدام المجهولة عبر Google Analytics."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Netron المطورين ومستخدمي الذكاء الاصطناعي المحلي الذين يريدون النظر داخل ملف ONNX أو PyTorch أو Core ML أو غيره، ويقدّرون أنه مجاني وبترخيص MIT ومتاح في المتصفح وعلى سطح المكتب ومن Python.",
          "تذكّر أنه يعرض النماذج ولا يشغّلها، وأن دعم GGUF تجريبي، وأن نسخة المتصفح تُبلغ عن استخدام مجهول بحسب الكود المصدري."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README وملفات الترخيص.",
          "[الإصدارات](https://github.com/lutzroeder/netron/releases) — سجل الإصدارات والملفات.",
          "[الموقع](https://netron.app) — الميزات والمنصات والمزودون.",
          "[شيفرة المتصفح](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — إشعار ملفات تعريف الارتباط وإرسال بيانات الاستخدام.",
          "[Issue 549](https://github.com/lutzroeder/netron/issues/549)",
          "[Issue 1596](https://github.com/lutzroeder/netron/issues/1596)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-ko.webp",
    "title": "Netron 리뷰: 설치 없이 ONNX 모델 열어 보기",
    "seoTitle": "Netron 리뷰: 설치 없이 ONNX 모델 열어 보기",
    "intro": "Netron은 신경망과 머신러닝 모델 파일을 보는 무료 오픈소스 뷰어입니다. 설치, 사용법, 지원 형식, 흔한 문제, 소스 코드로 본 데이터 처리를 다룹니다.",
    "metaDescription": "Netron은 ONNX, PyTorch, Core ML 모델을 그래프로 보여 주는 무료 MIT 뷰어입니다. 브라우저에서는 설치가 필요 없습니다. 설치와 사용법.",
    "twitterDescription": "Netron은 ONNX, PyTorch, Core ML 모델을 그래프로 보여 주는 무료 MIT 뷰어입니다. 브라우저에서는 설치가 필요 없습니다. 설치와 사용법.",
    "audience": "모델 파일을 쓰기 전에 내부를 들여다보고 싶은 사람(ONNX나 GGUF 파일을 확인하는 개발자와 로컬 AI 사용자 등)으로, 열기 전에 앱이 무엇을 보고하는지 알고 싶은 사람.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "netron review",
    "targetKeywords": [
      "netron 리뷰",
      "netron 모델 뷰어",
      "netron gguf",
      "netron onnx",
      "netron 개인정보"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Netron은 아무것도 설치하지 않고 모델 파일 내부를 보여 줍니다. [netron.app](https://netron.app)을 열고 ONNX, PyTorch, Core ML 등의 모델을 고르면 레이어가 그래프로 그려집니다.** 무료 MIT 라이선스이며 데스크톱 앱과 Python 패키지도 있습니다([README](https://github.com/lutzroeder/netron)).",
    "quickAnswerTop": {
      "ko": {
        "question": "모델 확인에 Netron을 쓰는 이유는?",
        "answer": "설치 없이 브라우저에 모델 그래프를 그리며, 레이어를 클릭하면 속성을 볼 수 있습니다. 구조만 보여 주고 모델은 실행하지 않습니다. 소스 코드에 따르면 선택한 파일은 브라우저가 FileReader로 읽습니다.",
        "bullets": [
          "브라우저 버전은 설치가 필요 없습니다.",
          "버전 9.4.3, 2026년 12월 31일 공개.",
          "형식: ONNX, TensorFlow Lite, PyTorch, Core ML, Keras, Safetensors 등. GGUF는 실험적 지원."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Netron 받기",
        "anchor": "get-it"
      },
      {
        "label": "설정 단계",
        "anchor": "setup"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-netron"
      },
      {
        "label": "AI와 한계",
        "anchor": "ai-and-limits"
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
        "label": "개인정보와 한계",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Netron은 ONNX, TensorFlow Lite, PyTorch, Core ML 등 모델 파일의 그래프를 브라우저, 데스크톱, Python에서 그려 주는 무료 오픈소스 뷰어이며, 모델을 실행하지는 않습니다."
          },
          {
            "type": "plain-terms",
            "text": "모델 파일을 열면 Netron이 레이어와 연결을 그래프로 보여 줍니다. 많은 형식을 읽을 수 있고 GGUF, MLIR, JAX 등은 실험적 지원입니다. README는 AI 모델, 계정, API 키를 언급하지 않습니다."
          }
        ],
        "items": [
          "설치 불필요: netron.app의 브라우저 버전이 모델 그래프를 그립니다.",
          "형식: ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors, NumPy. README에 따르면 GGUF는 실험적 지원.",
          "설치: 브라우저 버전, macOS용 .dmg 또는 Homebrew, Linux용 .deb 또는 .rpm, Windows용 .exe 또는 winget, pip install netron.",
          "라이선스: MIT. 소스 코드는 GitHub에 공개.",
          "버전 9.4.3, 2026년 12월 31일 공개."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Netron을 직접 테스트하지 않았습니다. 이 리뷰는 프로젝트의 저장소, 문서, 이슈 목록을 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Netron 받기",
        "content": [
          "**Netron은 브라우저에서 열거나, macOS·Windows·Linux에 설치하거나, pip로 설치해 쓸 수 있습니다.** README에는 macOS용 .dmg 또는 Homebrew cask, Linux용 .deb와 .rpm, Windows용 .exe 또는 winget, pip install netron이 나와 있고, 9.4.3 릴리스에는 Windows·macOS·Linux용 파일이 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[netron.app](https://netron.app)"
          },
          {
            "항목": "다운로드",
            "링크": "[Netron releases](https://github.com/lutzroeder/netron/releases/latest)"
          },
          {
            "항목": "소스 코드",
            "링크": "[Netron on GitHub](https://github.com/lutzroeder/netron)"
          },
          {
            "항목": "라이선스 파일",
            "링크": "[LICENSE](https://github.com/lutzroeder/netron/blob/main/LICENSE)"
          },
          {
            "항목": "데이터·텔레메트리 안내",
            "링크": "[browser.js](https://github.com/lutzroeder/netron/blob/main/source/browser.js)"
          }
        ],
        "note": "PromptQuorum은 2027년 1월 1일에 README와 소스 파일을 읽었습니다. 계정이나 API 키는 언급되지 않습니다."
      },
      "setup": {
        "id": "setup",
        "title": "설정 단계",
        "numberedItems": [
          "브라우저에서 [netron.app](https://netron.app)을 열거나 설치합니다: `brew install --cask netron`(macOS), `winget install -s winget netron`(Windows), `.deb` 또는 `.rpm`(Linux), `pip install netron`(Python).",
          "모델 파일을 열거나 창에 끌어다 놓습니다.",
          "그래프의 노드나 연결선을 클릭해 속성을 확인합니다.",
          "Python에서는 `netron model.onnx` 또는 `netron.start('model.onnx')`를 실행하면 로컬에서 제공해 열어 줍니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Netron"
        ],
        "rows": [
          {
            "항목": "버전",
            "Netron": "9.4.3"
          },
          {
            "항목": "공개일",
            "Netron": "2026년 12월 31일"
          },
          {
            "항목": "main 마지막 커밋",
            "Netron": "2027년 1월 1일"
          },
          {
            "항목": "라이선스",
            "Netron": "MIT"
          },
          {
            "항목": "플랫폼",
            "Netron": "브라우저, macOS, Windows, Linux, Python"
          },
          {
            "항목": "가격",
            "Netron": "무료"
          },
          {
            "항목": "용도",
            "Netron": "모델 파일 보기(실행 안 함)"
          },
          {
            "항목": "개발 언어",
            "Netron": "JavaScript"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-netron",
        "title": "Netron가 하는 일",
        "content": [
          "**Netron은 모델 파일의 구조를 그래프로 그려 주는 뷰어입니다.** README는 신경망, 딥러닝, 머신러닝 모델용 뷰어라고 설명합니다.",
          "README에 나열된 지원 형식은 ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors, NumPy입니다.",
          "MLIR, JAX, GGUF, RKNN, ncnn, MNN, PaddlePaddle, scikit-learn은 실험적 지원으로 나와 있고, 웹 주소로 브라우저 버전에서 모델을 여는 샘플 링크도 있습니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI와 한계",
        "content": [
          "**Netron은 모델 파일의 구조를 보여 줄 뿐, 모델을 실행하거나 속도를 측정하지 않습니다.** 읽은 페이지에는 다음 요소가 설명되어 있습니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "형식",
            "프로젝트 설명": "ONNX, TensorFlow Lite, PyTorch, Core ML, Keras, Safetensors, NumPy 등",
            "한계": "GGUF, MLIR, JAX는 실험적"
          },
          {
            "항목": "설치",
            "프로젝트 설명": "브라우저, .dmg, .deb, .rpm, .exe, pip, Homebrew, winget",
            "한계": "README는 Linux용으로 Debian과 RPM 패키지를 나열합니다"
          },
          {
            "항목": "모델 실행",
            "프로젝트 설명": "모델 그래프 뷰어",
            "한계": "추론이나 벤치마크 없음"
          },
          {
            "항목": "업데이트",
            "프로젝트 설명": "패키지된 데스크톱 빌드가 업데이트 확인을 호출",
            "한계": "소스 코드 기준"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**예제 열어 보기.** [브라우저에서 SqueezeNet(ONNX) 열기](https://netron.app?url=https://github.com/onnx/models/raw/main/validated/vision/classification/squeezenet/model/squeezenet1.0-3.onnx). README에 있는 링크입니다.",
          "**링크로 공유.** netron.app 뒤에 `?url=`과 공개 모델 파일 주소를 붙입니다.",
          "**레이어 찾기.** 메뉴의 Find로 이름을 검색해 노드로 이동합니다.",
          "**이미지 저장.** 그래프를 PNG나 SVG로 내보냅니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**모델을 실행해 줄 것으로 기대.** Netron은 구조를 보여 줍니다. 실행은 llama.cpp나 Ollama를 쓰십시오.",
          "**손상된 다운로드.** \"File format is not onnx.ModelProto\" 오류는 파일 손상이었다는 [사용자 보고](https://github.com/lutzroeder/netron/issues/549)가 있습니다. 다시 내려받으십시오.",
          "**외부 데이터 누락.** 일부 ONNX 모델은 가중치를 별도 파일에 저장하므로 `.onnx`와 함께 두십시오.",
          "**매우 큰 파일.** 대형 모델을 열 때 디스크 읽기가 많다는 [미해결 사용자 보고](https://github.com/lutzroeder/netron/issues/1596)가 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**PromptQuorum은 Netron의 개인정보 처리방침을 찾지 못했으며, 아래 내용은 2027년 1월 1일에 확인한 README와 소스 코드에 근거합니다.**"
        ],
        "items": [
          "소스 코드(browser.js)에 따르면 패키지된 브라우저 버전은 \"This app uses cookies to report errors and anonymous usage information\" 안내를 표시하고 페이지 조회와 오류 이벤트를 Google Analytics로 전송합니다.",
          "소스 코드에 따르면 같은 코드는 이 안내를 표시할지 정하기 전에 ipinfo.io에 접속해 방문자의 국가를 조회합니다.",
          "소스 코드(app.js)에 따르면 패키지된 데스크톱 빌드는 electron-updater로 업데이트 확인을 호출합니다.",
          "소스 코드에 따르면 선택한 파일은 브라우저가 FileReader로 읽으며, README의 샘플 링크는 웹 주소에서도 모델을 불러옵니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Netron과 대안 비교",
        "content": [
          "Netron은 모델 파일을 보여 주는 도구이고, 아래는 모델을 실행하는 도구입니다. 디렉터리에도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Netron",
            "이럴 때 선택": "모델 파일의 구조를 살펴보고 싶을 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[llama.cpp](/ko/power-local-llm/llama-cpp-explained)",
            "이럴 때 선택": "GGUF 모델을 보기만 하지 않고 실행하고 싶을 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[Ollama](/ko/power-local-llm/ollama-review)",
            "이럴 때 선택": "명령줄에서 로컬 모델을 받아 실행하고 싶을 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[LM Studio](/ko/power-local-llm/lm-studio-review)",
            "이럴 때 선택": "모델을 내려받아 채팅할 데스크톱 앱을 원할 때",
            "가격": "무료, 독점"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Netron은 무료인가요?",
            "a": "네. MIT 라이선스이며, README와 저장소에는 유료 요금제나 계정이 언급되어 있지 않습니다."
          },
          {
            "q": "Netron은 GGUF를 지원하나요?",
            "a": "README는 GGUF를 MLIR, JAX, RKNN, ncnn, MNN, PaddlePaddle, scikit-learn과 함께 실험적 형식으로 분류합니다."
          },
          {
            "q": "Netron은 어떻게 설치하나요?",
            "a": "README는 netron.app의 브라우저 버전, macOS용 .dmg 또는 Homebrew cask, Linux용 .deb와 .rpm, Windows용 .exe 또는 winget, pip install netron을 안내합니다."
          },
          {
            "q": "Netron은 사용 데이터를 보내나요?",
            "a": "소스 코드에 따르면 패키지된 브라우저 버전은 쿠키 안내를 표시하고 오류와 익명 사용 정보를 Google Analytics로 보고합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Netron은 ONNX, PyTorch, Core ML 등 모델 파일의 내부를 보고 싶은 개발자와 로컬 AI 사용자에게 맞으며, 무료이고 MIT 라이선스이며 브라우저, 데스크톱, Python에서 쓸 수 있다는 점이 장점입니다.",
          "모델을 보여 줄 뿐 실행하지 않고, GGUF 지원은 실험적이며, 소스 코드에 따르면 브라우저 버전은 익명 사용 정보를 보고한다는 점을 기억하십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README와 라이선스 파일.",
          "[릴리스](https://github.com/lutzroeder/netron/releases) — 릴리스 기록과 배포 파일.",
          "[웹사이트](https://netron.app) — 기능, 플랫폼, 제공업체.",
          "[브라우저 소스](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — 쿠키 안내와 사용 정보 전송.",
          "[Issue 549](https://github.com/lutzroeder/netron/issues/549)",
          "[Issue 1596](https://github.com/lutzroeder/netron/issues/1596)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
