// Netron Review: free open-source viewer for neural network model files that runs in the browser, on desktop or from Python
// Slug: netron-review
// Facts read 2026-12-22 from github.com/lutzroeder/netron (README, LICENSE, package.json, source/app.js, source/browser.js, release v9.4.1 assets, API, commits) and netron.app. Not hands-on tested, no network capture.
// Stale-project warning is OFF (last commit 2026-12-22, release 9.4.1 on 2026-12-18). HQ flag unset (no privacy policy, terms or imprint exist; individual maintainer). Not a mobile app: no iPhone/Android roundup. Privacy wording is attributed to the source code (browser.js: cookie notice + Google Analytics; app.js: electron-updater).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-en.webp",
    "title": "Netron Review: Free Neural Network Model Viewer for Browser and Desktop",
    "seoTitle": "Netron Review: Free Model Viewer for ONNX, GGUF and More, MIT",
    "intro": "Netron is a free, open-source viewer for neural network, deep learning and machine learning model files. It runs in the browser, as a desktop app or from Python, and it draws the model graph without running the model. This review covers the licence, what the source code says about data and which formats it reads.",
    "metaDescription": "Netron is a free MIT viewer for ONNX, TensorFlow Lite, PyTorch, Core ML and other model files, in the browser, on desktop or via pip. GGUF support is experimental. Sources checked.",
    "twitterDescription": "Netron review: free open-source viewer for ONNX, PyTorch, Core ML and more, with experimental GGUF support. Sources checked, not hands-on tested.",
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
    "leadAnswerBlock": "**Netron is a free, open-source (MIT) viewer for neural network, deep learning and machine learning model files.** It does not run models: you open a model file in the browser, in the desktop app for macOS, Windows or Linux, or through the Python package, and it draws the graph. This review is based on the repository, the README and the source code, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Netron run my model or send my file anywhere?",
        "answer": "According to the README, Netron is a viewer, so it shows a model's structure and does not run it. The README does not say where an opened file is processed. According to the source code, the packaged browser build shows a notice that it uses cookies to report errors and anonymous usage information; PromptQuorum did not inspect network traffic or test file handling.",
        "bullets": [
          "Free; MIT; no paid tier is mentioned.",
          "Version 9.4.1, released on 18 December 2026; last commit on 22 December 2026.",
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
          "Licence: MIT, with the source code on GitHub.",
          "Formats: ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors and NumPy; GGUF is experimental, according to the README.",
          "Install: browser version, macOS .dmg or Homebrew, Linux .deb or .rpm, Windows .exe or winget, and pip install netron.",
          "Privacy: PromptQuorum found no privacy policy; according to the source code the packaged browser build reports errors and anonymous usage information and shows a cookie notice.",
          "Latest release read: 9.4.1 (18 December 2026); the last commit is from 22 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Netron",
        "content": [
          "**Open Netron in the browser, or install it on macOS, Windows or Linux, or with pip.** The README lists a macOS .dmg or Homebrew cask, Linux .deb and .rpm packages, a Windows .exe or winget, and pip install netron; the 9.4.1 release carries the Windows, macOS and Linux files."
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
        "note": "PromptQuorum read the README and the source files on 22 December 2026. No account or API key is mentioned."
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
            "Netron": "9.4.1"
          },
          {
            "Attribute": "Released",
            "Netron": "18 December 2026"
          },
          {
            "Attribute": "Last commit on main",
            "Netron": "22 December 2026"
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
            "Limit": "Per the source code; traffic not inspected"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**PromptQuorum found no privacy policy for Netron, so the statements here come from the README and the source code.** PromptQuorum read them on 22 December 2026 and did not inspect network traffic or test how files are handled."
        ],
        "items": [
          "No privacy policy, terms or imprint exist in the repository or on the website, as of the date above.",
          "According to the source code (browser.js), the packaged browser build shows the notice \"This app uses cookies to report errors and anonymous usage information\" and sends page-view and error events through Google Analytics.",
          "The same code contacts ipinfo.io to look up the visitor's country before it decides whether to show that notice, according to the source code.",
          "According to the source code (app.js), packaged desktop builds call an update check through electron-updater.",
          "The README does not say where a file you open is processed, and its sample links load a model into the browser version from a web address.",
          "The repository belongs to an individual maintainer; no company address or country is named, so no HQ country is shown."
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
            "a": "The README lists GGUF among the formats with experimental support, next to MLIR, JAX, RKNN, ncnn, MNN, PaddlePaddle and scikit-learn. PromptQuorum did not test GGUF files."
          },
          {
            "q": "How do I install Netron?",
            "a": "The README offers the browser version at netron.app, a macOS .dmg or Homebrew cask, Linux .deb and .rpm packages, a Windows .exe or winget, and pip install netron."
          },
          {
            "q": "Does Netron send usage data?",
            "a": "According to the source code, the packaged browser build shows a cookie notice and reports errors and anonymous usage information through Google Analytics. PromptQuorum found no privacy policy and did not inspect network traffic."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Netron suits developers and local AI users who want to look inside an ONNX, PyTorch, Core ML or other model file, and who like that it is free, MIT-licensed and available in the browser, on desktop and from Python.",
          "The reservations: it only views models, GGUF support is experimental, no privacy policy exists, the browser build reports anonymous usage according to its source code, no HQ country is stated, and PromptQuorum did not test the app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README and licence files.",
          "[Releases](https://github.com/lutzroeder/netron/releases) — Release history and assets.",
          "[Website](https://netron.app) — Features, platforms and providers.",
          "[Browser source](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — Cookie notice and usage reporting."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-de.webp",
    "title": "Netron Test: Kostenloser Viewer für neuronale Netze im Browser und auf dem Desktop",
    "seoTitle": "Netron Test: Kostenloser Modell-Viewer für ONNX, GGUF und mehr, MIT",
    "intro": "Netron ist ein kostenloser, quelloffener Viewer für Modelldateien neuronaler Netze, von Deep Learning und Machine Learning. Er läuft im Browser, als Desktop-App oder aus Python und zeichnet den Modellgraphen, ohne das Modell auszuführen. Der Test behandelt Lizenz, was der Quellcode zu Daten sagt und welche Formate er liest.",
    "metaDescription": "Netron ist ein kostenloser MIT-Viewer für ONNX-, TensorFlow-Lite-, PyTorch-, Core-ML- und andere Modelldateien, im Browser, auf dem Desktop oder per pip. GGUF-Unterstützung ist experimentell. Quellen geprüft.",
    "twitterDescription": "Netron im Test: kostenloser, quelloffener Viewer für ONNX, PyTorch, Core ML und mehr, mit experimenteller GGUF-Unterstützung. Quellen geprüft, nicht praktisch getestet.",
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
    "leadAnswerBlock": "**Netron ist ein kostenloser, quelloffener (MIT) Viewer für Modelldateien neuronaler Netze, von Deep Learning und Machine Learning.** Er führt keine Modelle aus: Sie öffnen eine Modelldatei im Browser, in der Desktop-App für macOS, Windows oder Linux oder über das Python-Paket, und er zeichnet den Graphen. Der Test beruht auf Repository, README und Quellcode, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt Netron mein Modell aus oder sendet es meine Datei irgendwohin?",
        "answer": "Laut README ist Netron ein Viewer, zeigt also die Struktur eines Modells und führt es nicht aus. Die README sagt nicht, wo eine geöffnete Datei verarbeitet wird. Laut Quellcode zeigt die paketierte Browser-Version einen Hinweis, dass sie Cookies nutzt, um Fehler und anonyme Nutzungsinformationen zu melden; PromptQuorum hat weder den Netzwerkverkehr geprüft noch die Dateiverarbeitung getestet.",
        "bullets": [
          "Kostenlos; MIT; eine Bezahlstufe wird nicht erwähnt.",
          "Version 9.4.1, veröffentlicht am 18. Dezember 2026; letzter Commit am 22. Dezember 2026.",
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
          "Lizenz: MIT, Quellcode auf GitHub.",
          "Formate: ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors und NumPy; GGUF ist laut README experimentell.",
          "Installation: Browser-Version, macOS-.dmg oder Homebrew, Linux-.deb oder -.rpm, Windows-.exe oder winget und pip install netron.",
          "Datenschutz: PromptQuorum fand keine Datenschutzerklärung; laut Quellcode meldet die paketierte Browser-Version Fehler und anonyme Nutzungsinformationen und zeigt einen Cookie-Hinweis.",
          "Gelesene aktuelle Version: 9.4.1 (18. Dezember 2026); der letzte Commit stammt vom 22. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Netron bekommen",
        "content": [
          "**Öffnen Sie Netron im Browser oder installieren Sie es unter macOS, Windows oder Linux oder mit pip.** Die README nennt ein macOS-.dmg oder Homebrew-Cask, Linux-Pakete als .deb und .rpm, eine Windows-.exe oder winget sowie pip install netron; das Release 9.4.1 enthält die Dateien für Windows, macOS und Linux."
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
        "note": "PromptQuorum hat die README und die Quelldateien am 22. Dezember 2026 gelesen. Ein Konto oder API-Schlüssel wird nicht erwähnt."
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
            "Netron": "9.4.1"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Netron": "18. Dezember 2026"
          },
          {
            "Merkmal": "Letzter Commit auf main",
            "Netron": "22. Dezember 2026"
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
            "Grenze": "Laut Quellcode; Verkehr nicht geprüft"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**PromptQuorum fand keine Datenschutzerklärung für Netron, daher stammen die Aussagen hier aus der README und dem Quellcode.** PromptQuorum hat sie am 22. Dezember 2026 gelesen und weder den Netzwerkverkehr geprüft noch getestet, wie Dateien verarbeitet werden."
        ],
        "items": [
          "Weder im Repository noch auf der Website gibt es zum genannten Datum eine Datenschutzerklärung, Nutzungsbedingungen oder ein Impressum.",
          "Laut Quellcode (browser.js) zeigt die paketierte Browser-Version den Hinweis „This app uses cookies to report errors and anonymous usage information“ und sendet Seitenaufruf- und Fehlerereignisse über Google Analytics.",
          "Derselbe Code ruft ipinfo.io auf, um das Land des Besuchers zu ermitteln, bevor er entscheidet, ob der Hinweis angezeigt wird, laut Quellcode.",
          "Laut Quellcode (app.js) rufen paketierte Desktop-Builds über electron-updater eine Update-Prüfung auf.",
          "Die README sagt nicht, wo eine geöffnete Datei verarbeitet wird, und ihre Beispiel-Links laden ein Modell per Webadresse in die Browser-Version.",
          "Das Repository gehört einem einzelnen Maintainer; Firmenadresse oder Land werden nicht genannt, daher wird kein Herkunftsland des Anbieters angezeigt."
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
            "a": "Die README führt GGUF unter den Formaten mit experimenteller Unterstützung auf, neben MLIR, JAX, RKNN, ncnn, MNN, PaddlePaddle und scikit-learn. PromptQuorum hat keine GGUF-Dateien getestet."
          },
          {
            "q": "Wie installiere ich Netron?",
            "a": "Die README bietet die Browser-Version unter netron.app, ein macOS-.dmg oder Homebrew-Cask, Linux-Pakete als .deb und .rpm, eine Windows-.exe oder winget sowie pip install netron."
          },
          {
            "q": "Sendet Netron Nutzungsdaten?",
            "a": "Laut Quellcode zeigt die paketierte Browser-Version einen Cookie-Hinweis und meldet Fehler und anonyme Nutzungsinformationen über Google Analytics. PromptQuorum fand keine Datenschutzerklärung und hat den Netzwerkverkehr nicht geprüft."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Netron eignet sich für Entwickler und lokale KI-Nutzer, die in eine ONNX-, PyTorch-, Core-ML- oder andere Modelldatei hineinsehen wollen und schätzen, dass es kostenlos, MIT-lizenziert und im Browser, auf dem Desktop und aus Python verfügbar ist.",
          "Die Vorbehalte: Es zeigt Modelle nur an, GGUF-Unterstützung ist experimentell, es gibt keine Datenschutzerklärung, die Browser-Version meldet laut Quellcode anonyme Nutzung, ein Herkunftsland wird nicht genannt, und PromptQuorum hat die App nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README und Lizenzdateien.",
          "[Releases](https://github.com/lutzroeder/netron/releases) — Release-Verlauf und Dateien.",
          "[Website](https://netron.app) — Funktionen, Plattformen und Anbieter.",
          "[Browser-Quellcode](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — Cookie-Hinweis und Nutzungsberichte."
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
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-es.webp",
    "title": "Reseña de Netron: visor gratuito de modelos de redes neuronales para navegador y escritorio",
    "seoTitle": "Reseña de Netron: visor gratuito de modelos ONNX, GGUF y más, MIT",
    "intro": "Netron es un visor gratuito y de código abierto para archivos de modelos de redes neuronales, deep learning y machine learning. Funciona en el navegador, como app de escritorio o desde Python, y dibuja el grafo del modelo sin ejecutarlo. Esta reseña cubre la licencia, lo que dice el código fuente sobre los datos y qué formatos lee.",
    "metaDescription": "Netron es un visor gratuito con licencia MIT para archivos ONNX, TensorFlow Lite, PyTorch, Core ML y otros, en el navegador, en escritorio o con pip. El soporte de GGUF es experimental. Fuentes revisadas.",
    "twitterDescription": "Reseña de Netron: visor gratuito y de código abierto para ONNX, PyTorch, Core ML y más, con soporte experimental de GGUF. Fuentes revisadas, no probado en la práctica.",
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
    "leadAnswerBlock": "**Netron es un visor gratuito y de código abierto (MIT) para archivos de modelos de redes neuronales, deep learning y machine learning.** No ejecuta modelos: abres un archivo de modelo en el navegador, en la app de escritorio para macOS, Windows o Linux o con el paquete de Python, y dibuja el grafo. Esta reseña se basa en el repositorio, el README y el código fuente, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Netron ejecuta mi modelo o envía mi archivo a algún sitio?",
        "answer": "Según el README, Netron es un visor: muestra la estructura de un modelo y no lo ejecuta. El README no dice dónde se procesa un archivo abierto. Según el código fuente, la versión empaquetada para navegador muestra un aviso de que usa cookies para informar de errores e información de uso anónima; PromptQuorum no inspeccionó el tráfico de red ni probó el tratamiento de archivos.",
        "bullets": [
          "Gratis; MIT; no se menciona ningún plan de pago.",
          "Versión 9.4.1, publicada el 18 de diciembre de 2026; último commit el 22 de diciembre de 2026.",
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
          "Licencia: MIT, con el código fuente en GitHub.",
          "Formatos: ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors y NumPy; GGUF es experimental, según el README.",
          "Instalación: versión de navegador, .dmg de macOS o Homebrew, .deb o .rpm de Linux, .exe de Windows o winget, y pip install netron.",
          "Privacidad: PromptQuorum no encontró política de privacidad; según el código fuente, la versión empaquetada para navegador informa de errores e información de uso anónima y muestra un aviso de cookies.",
          "Última versión leída: 9.4.1 (18 de diciembre de 2026); el último commit es del 22 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Netron",
        "content": [
          "**Abre Netron en el navegador, o instálalo en macOS, Windows o Linux, o con pip.** El README cita un .dmg de macOS o cask de Homebrew, paquetes .deb y .rpm para Linux, un .exe de Windows o winget, y pip install netron; la versión 9.4.1 incluye los archivos de Windows, macOS y Linux."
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
        "note": "PromptQuorum leyó el README y los archivos de código el 22 de diciembre de 2026. No se menciona ninguna cuenta ni clave de API."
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
            "Netron": "9.4.1"
          },
          {
            "Atributo": "Publicada",
            "Netron": "18 de diciembre de 2026"
          },
          {
            "Atributo": "Último commit en main",
            "Netron": "22 de diciembre de 2026"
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
            "Límite": "Según el código fuente; tráfico no inspeccionado"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**PromptQuorum no encontró política de privacidad de Netron, así que las afirmaciones de aquí proceden del README y del código fuente.** PromptQuorum los leyó el 22 de diciembre de 2026 y no inspeccionó el tráfico de red ni probó cómo se tratan los archivos."
        ],
        "items": [
          "Ni en el repositorio ni en el sitio web hay política de privacidad, términos o aviso legal en la fecha indicada.",
          "Según el código fuente (browser.js), la versión empaquetada para navegador muestra el aviso \"This app uses cookies to report errors and anonymous usage information\" y envía eventos de visita de página y de error mediante Google Analytics.",
          "El mismo código contacta con ipinfo.io para consultar el país del visitante antes de decidir si muestra ese aviso, según el código fuente.",
          "Según el código fuente (app.js), las compilaciones de escritorio empaquetadas comprueban actualizaciones mediante electron-updater.",
          "El README no dice dónde se procesa un archivo que abres, y sus enlaces de ejemplo cargan un modelo en la versión de navegador desde una dirección web.",
          "El repositorio pertenece a un mantenedor individual; no se nombra dirección de empresa ni país, así que no se muestra país de sede."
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
            "a": "El README incluye GGUF entre los formatos con soporte experimental, junto a MLIR, JAX, RKNN, ncnn, MNN, PaddlePaddle y scikit-learn. PromptQuorum no probó archivos GGUF."
          },
          {
            "q": "¿Cómo instalo Netron?",
            "a": "El README ofrece la versión de navegador en netron.app, un .dmg de macOS o cask de Homebrew, paquetes .deb y .rpm para Linux, un .exe de Windows o winget, y pip install netron."
          },
          {
            "q": "¿Netron envía datos de uso?",
            "a": "Según el código fuente, la versión empaquetada para navegador muestra un aviso de cookies e informa de errores e información de uso anónima mediante Google Analytics. PromptQuorum no encontró política de privacidad y no inspeccionó el tráfico de red."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Netron es adecuado para desarrolladores y usuarios de IA local que quieren mirar dentro de un archivo ONNX, PyTorch, Core ML u otro modelo, y que valoran que sea gratuito, con licencia MIT y disponible en navegador, escritorio y Python.",
          "Las reservas: solo muestra modelos, el soporte de GGUF es experimental, no hay política de privacidad, la versión de navegador informa de uso anónimo según su código fuente, no se indica país de sede y PromptQuorum no probó la app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README y archivos de licencia.",
          "[Versiones](https://github.com/lutzroeder/netron/releases) — Historial de versiones y archivos.",
          "[Sitio web](https://netron.app) — Funciones, plataformas y proveedores.",
          "[Código del navegador](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — Aviso de cookies e informes de uso."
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
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-fr.webp",
    "title": "Test de Netron : visionneuse gratuite de modèles de réseaux de neurones pour navigateur et bureau",
    "seoTitle": "Test de Netron : visionneuse gratuite de modèles ONNX, GGUF et plus, MIT",
    "intro": "Netron est une visionneuse gratuite et open source pour les fichiers de modèles de réseaux de neurones, de deep learning et de machine learning. Elle fonctionne dans le navigateur, comme appli de bureau ou depuis Python, et dessine le graphe du modèle sans l’exécuter. Ce test couvre la licence, ce que dit le code source sur les données et les formats lus.",
    "metaDescription": "Netron est une visionneuse gratuite sous licence MIT pour les fichiers ONNX, TensorFlow Lite, PyTorch, Core ML et autres, dans le navigateur, sur bureau ou via pip. La prise en charge de GGUF est expérimentale. Sources vérifiées.",
    "twitterDescription": "Test de Netron : visionneuse gratuite et open source pour ONNX, PyTorch, Core ML et plus, avec prise en charge expérimentale de GGUF. Sources vérifiées, pas testé en pratique.",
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
    "leadAnswerBlock": "**Netron est une visionneuse gratuite et open source (MIT) pour les fichiers de modèles de réseaux de neurones, de deep learning et de machine learning.** Elle n’exécute pas de modèles : vous ouvrez un fichier de modèle dans le navigateur, dans l’appli de bureau pour macOS, Windows ou Linux ou via le paquet Python, et elle dessine le graphe. Ce test repose sur le dépôt, le README et le code source, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "Netron exécute-t-il mon modèle ou envoie-t-il mon fichier quelque part ?",
        "answer": "Selon le README, Netron est une visionneuse : elle montre la structure d’un modèle et ne l’exécute pas. Le README ne dit pas où un fichier ouvert est traité. Selon le code source, la version navigateur empaquetée affiche un avis indiquant qu’elle utilise des cookies pour signaler des erreurs et des informations d’usage anonymes ; PromptQuorum n’a pas inspecté le trafic réseau ni testé le traitement des fichiers.",
        "bullets": [
          "Gratuit ; MIT ; aucune offre payante n’est mentionnée.",
          "Version 9.4.1, publiée le 18 décembre 2026 ; dernier commit le 22 décembre 2026.",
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
          "Licence : MIT, code source sur GitHub.",
          "Formats : ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors et NumPy ; GGUF est expérimental, selon le README.",
          "Installation : version navigateur, .dmg macOS ou Homebrew, .deb ou .rpm Linux, .exe Windows ou winget, et pip install netron.",
          "Confidentialité : PromptQuorum n’a trouvé aucune politique de confidentialité ; selon le code source, la version navigateur empaquetée signale des erreurs et des informations d’usage anonymes et affiche un avis sur les cookies.",
          "Dernière version lue : 9.4.1 (18 décembre 2026) ; le dernier commit date du 22 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Netron",
        "content": [
          "**Ouvrez Netron dans le navigateur, ou installez-le sur macOS, Windows ou Linux, ou avec pip.** Le README cite un .dmg macOS ou cask Homebrew, des paquets .deb et .rpm pour Linux, un .exe Windows ou winget, et pip install netron ; la version 9.4.1 contient les fichiers Windows, macOS et Linux."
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
        "note": "PromptQuorum a lu le README et les fichiers sources le 22 décembre 2026. Aucun compte ni clé API n’est mentionné."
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
            "Netron": "9.4.1"
          },
          {
            "Critère": "Publiée le",
            "Netron": "18 décembre 2026"
          },
          {
            "Critère": "Dernier commit sur main",
            "Netron": "22 décembre 2026"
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
            "Limite": "Selon le code source ; trafic non inspecté"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**PromptQuorum n’a trouvé aucune politique de confidentialité pour Netron ; les déclarations ci-dessous viennent donc du README et du code source.** PromptQuorum les a lus le 22 décembre 2026 et n’a pas inspecté le trafic réseau ni testé le traitement des fichiers."
        ],
        "items": [
          "Ni le dépôt ni le site web ne contiennent de politique de confidentialité, de conditions ou de mentions légales à la date indiquée.",
          "Selon le code source (browser.js), la version navigateur empaquetée affiche l’avis « This app uses cookies to report errors and anonymous usage information » et envoie des événements de pages vues et d’erreurs via Google Analytics.",
          "Le même code contacte ipinfo.io pour déterminer le pays du visiteur avant de décider d’afficher cet avis, selon le code source.",
          "Selon le code source (app.js), les versions de bureau empaquetées lancent une vérification de mise à jour via electron-updater.",
          "Le README ne dit pas où un fichier ouvert est traité, et ses liens d’exemple chargent un modèle dans la version navigateur depuis une adresse web.",
          "Le dépôt appartient à un mainteneur individuel ; aucune adresse d’entreprise ni aucun pays n’est cité, aucun pays de siège n’est donc affiché."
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
            "a": "Le README range GGUF parmi les formats à prise en charge expérimentale, avec MLIR, JAX, RKNN, ncnn, MNN, PaddlePaddle et scikit-learn. PromptQuorum n’a pas testé de fichiers GGUF."
          },
          {
            "q": "Comment installer Netron ?",
            "a": "Le README propose la version navigateur sur netron.app, un .dmg macOS ou cask Homebrew, des paquets .deb et .rpm pour Linux, un .exe Windows ou winget, et pip install netron."
          },
          {
            "q": "Netron envoie-t-il des données d’usage ?",
            "a": "Selon le code source, la version navigateur empaquetée affiche un avis sur les cookies et signale des erreurs et des informations d’usage anonymes via Google Analytics. PromptQuorum n’a trouvé aucune politique de confidentialité et n’a pas inspecté le trafic réseau."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Netron convient aux développeurs et utilisateurs d’IA locale qui veulent regarder à l’intérieur d’un fichier ONNX, PyTorch, Core ML ou autre, et qui apprécient qu’il soit gratuit, sous licence MIT et disponible dans le navigateur, sur bureau et depuis Python.",
          "Les réserves : il ne fait qu’afficher les modèles, la prise en charge de GGUF est expérimentale, il n’y a pas de politique de confidentialité, la version navigateur signale un usage anonyme selon son code source, aucun pays de siège n’est indiqué et PromptQuorum n’a pas testé l’appli."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README et fichiers de licence.",
          "[Versions](https://github.com/lutzroeder/netron/releases) — Historique des versions et fichiers.",
          "[Site web](https://netron.app) — Fonctionnalités, plateformes et fournisseurs.",
          "[Code du navigateur](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — Avis sur les cookies et rapports d’usage."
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
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-ja.webp",
    "title": "Netronレビュー：ブラウザとデスクトップで使える無料のニューラルネットワークモデルビューア",
    "seoTitle": "Netronレビュー：ONNX・GGUFなどに対応する無料モデルビューア、MIT",
    "intro": "Netronは、ニューラルネットワーク、ディープラーニング、機械学習のモデルファイルを表示する無料のオープンソースのビューアです。ブラウザ、デスクトップアプリ、Pythonから使え、モデルを実行せずにグラフを描画します。このレビューでは、ライセンス、ソースコードが示すデータの扱い、読み込める形式を確認します。",
    "metaDescription": "NetronはONNX、TensorFlow Lite、PyTorch、Core MLなどのモデルファイルを表示する無料のMITライセンスのビューア。ブラウザ、デスクトップ、pipで利用でき、GGUFは実験的対応。情報源を確認済み。",
    "twitterDescription": "Netronレビュー：ONNX、PyTorch、Core MLなどを表示する無料のオープンソースビューアで、GGUFは実験的対応。情報源を確認済みで、実機での検証は行っていません。",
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
    "leadAnswerBlock": "**Netronは、ニューラルネットワーク、ディープラーニング、機械学習のモデルファイルを表示する無料のオープンソース（MIT）ビューアです。** モデルは実行せず、ブラウザ、macOS・Windows・Linux用のデスクトップアプリ、またはPythonパッケージでモデルファイルを開くと、グラフを描画します。このレビューはリポジトリ、README、ソースコードに基づくもので、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Netronはモデルを実行したり、ファイルをどこかに送信したりしますか？",
        "answer": "READMEによると、Netronはビューアで、モデルの構造を表示しますが実行はしません。READMEには、開いたファイルがどこで処理されるかの記載はありません。ソースコードによると、パッケージ版のブラウザ版は、エラーと匿名の利用情報を報告するためにCookieを使うという通知を表示します。PromptQuorumはネットワーク通信を検査しておらず、ファイルの扱いもテストしていません。",
        "bullets": [
          "無料、MIT。有料プランの記載はありません。",
          "バージョン9.4.1、2026年12月18日公開。最終コミットは2026年12月22日。",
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
          "ライセンス：MIT。ソースコードはGitHubで公開。",
          "形式：ONNX、TensorFlow Lite、PyTorch、torch.export、ExecuTorch、TorchScript、TensorFlow、Core ML、OpenVINO、Keras、Caffe、Darknet、Safetensors、NumPy。READMEによるとGGUFは実験的対応。",
          "インストール：ブラウザ版、macOSの.dmgまたはHomebrew、Linuxの.debまたは.rpm、Windowsの.exeまたはwinget、pip install netron。",
          "プライバシー：PromptQuorumはプライバシーポリシーを見つけられませんでした。ソースコードによると、パッケージ版のブラウザ版はエラーと匿名の利用情報を報告し、Cookieの通知を表示します。",
          "確認した最新リリース：9.4.1（2026年12月18日）。最終コミットは2026年12月22日です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Netronを入手する",
        "content": [
          "**Netronはブラウザで開くか、macOS・Windows・Linuxにインストールするか、pipで入れて使えます。** READMEにはmacOSの.dmgまたはHomebrew cask、Linuxの.debと.rpm、Windowsの.exeまたはwinget、pip install netronが記載されており、9.4.1リリースにはWindows・macOS・Linux用のファイルがあります。"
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
        "note": "PromptQuorumは2026年12月22日にREADMEとソースファイルを読みました。アカウントやAPIキーの記載はありません。"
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
            "Netron": "9.4.1"
          },
          {
            "項目": "公開日",
            "Netron": "2026年12月18日"
          },
          {
            "項目": "mainの最終コミット",
            "Netron": "2026年12月22日"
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
            "制約": "ソースコードによる。通信は未検査"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**PromptQuorumはNetronのプライバシーポリシーを見つけられなかったため、ここでの記述はREADMEとソースコードに基づきます。** PromptQuorumは2026年12月22日にそれらを読みましたが、ネットワーク通信は検査しておらず、ファイルの扱いもテストしていません。"
        ],
        "items": [
          "上記の日付時点で、リポジトリにも公式サイトにも、プライバシーポリシー、利用規約、運営者情報は見当たりませんでした。",
          "ソースコード（browser.js）によると、パッケージ版のブラウザ版は「This app uses cookies to report errors and anonymous usage information」という通知を表示し、ページビューとエラーのイベントをGoogle Analytics経由で送信します。",
          "ソースコードによると、同じコードは、この通知を表示するか決める前に、ipinfo.ioに問い合わせて訪問者の国を調べます。",
          "ソースコード（app.js）によると、パッケージ版デスクトップはelectron-updaterで更新確認を呼び出します。",
          "READMEには、開いたファイルがどこで処理されるかの記載がなく、サンプルリンクはWebアドレスからブラウザ版にモデルを読み込みます。",
          "リポジトリは個人のメンテナーのもので、会社の住所や国の記載はないため、運営元の国は表示していません。"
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
            "a": "READMEは、GGUFをMLIR、JAX、RKNN、ncnn、MNN、PaddlePaddle、scikit-learnと並べて実験的対応の形式に挙げています。PromptQuorumはGGUFファイルをテストしていません。"
          },
          {
            "q": "Netronはどうインストールしますか？",
            "a": "READMEは、netron.appのブラウザ版、macOSの.dmgまたはHomebrew cask、Linuxの.debと.rpm、Windowsの.exeまたはwinget、pip install netronを案内しています。"
          },
          {
            "q": "Netronは利用データを送信しますか？",
            "a": "ソースコードによると、パッケージ版のブラウザ版はCookieの通知を表示し、エラーと匿名の利用情報をGoogle Analytics経由で報告します。PromptQuorumはプライバシーポリシーを見つけられず、ネットワーク通信も検査していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Netronは、ONNX、PyTorch、Core MLなどのモデルファイルの中身を確認したい開発者やローカルAIの利用者に向いています。無料でMITライセンスであり、ブラウザ、デスクトップ、Pythonで使える点が利点です。",
          "注意点：モデルを表示するだけであること、GGUF対応が実験的であること、プライバシーポリシーがないこと、ソースコードによればブラウザ版が匿名の利用状況を報告すること、運営元の国が記載されていないこと、PromptQuorumがアプリを検証していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — READMEとライセンスファイル。",
          "[リリース](https://github.com/lutzroeder/netron/releases) — リリース履歴と配布ファイル。",
          "[公式サイト](https://netron.app) — 機能、対応環境、対応プロバイダー。",
          "[ブラウザ版のソース](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — Cookieの通知と利用状況の送信。"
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
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-zh.webp",
    "title": "Netron 评测：适用于浏览器和桌面的免费神经网络模型查看器",
    "seoTitle": "Netron 评测：支持 ONNX、GGUF 等的免费模型查看器，MIT",
    "intro": "Netron 是免费开源的神经网络、深度学习和机器学习模型文件查看器。可在浏览器、桌面应用或 Python 中使用，只绘制模型结构图，不运行模型。本评测涵盖许可证、源代码对数据的说明以及它能读取的格式。",
    "metaDescription": "Netron 是免费的 MIT 许可查看器，可查看 ONNX、TensorFlow Lite、PyTorch、Core ML 等模型文件，支持浏览器、桌面和 pip。GGUF 为实验性支持。已核对来源。",
    "twitterDescription": "Netron 评测：免费开源的 ONNX、PyTorch、Core ML 等模型查看器，GGUF 为实验性支持。已核对来源，未做实际测试。",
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
    "leadAnswerBlock": "**Netron 是免费开源（MIT）的神经网络、深度学习和机器学习模型文件查看器。** 它不运行模型：你在浏览器、macOS、Windows 或 Linux 桌面应用，或通过 Python 包打开模型文件，它就会绘制出结构图。本评测依据代码仓库、README 和源代码，并非实测。",
    "quickAnswerTop": {
      "zh": {
        "question": "Netron 会运行我的模型，或把文件发送到别处吗？",
        "answer": "据 README，Netron 是查看器，只显示模型结构，不运行模型。README 没有说明打开的文件在哪里处理。据源代码，打包的浏览器版会显示一条通知，称使用 Cookie 来上报错误和匿名使用信息；PromptQuorum 没有检查网络流量，也没有测试文件处理方式。",
        "bullets": [
          "免费；MIT；未提及付费档。",
          "版本 9.4.1，发布于 2026年12月18日；最近一次提交为 2026年12月22日。",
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
          "许可证：MIT，源代码在 GitHub 上。",
          "格式：ONNX、TensorFlow Lite、PyTorch、torch.export、ExecuTorch、TorchScript、TensorFlow、Core ML、OpenVINO、Keras、Caffe、Darknet、Safetensors 和 NumPy；据 README，GGUF 为实验性支持。",
          "安装：浏览器版、macOS 的 .dmg 或 Homebrew、Linux 的 .deb 或 .rpm、Windows 的 .exe 或 winget，以及 pip install netron。",
          "隐私：PromptQuorum 没有找到隐私政策；据源代码，打包的浏览器版会上报错误和匿名使用信息，并显示 Cookie 提示。",
          "已读取的最新版本：9.4.1（2026年12月18日）；最近一次提交为 2026年12月22日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Netron",
        "content": [
          "**可在浏览器中打开 Netron，也可在 macOS、Windows 或 Linux 上安装，或用 pip 安装。** README 列出了 macOS 的 .dmg 或 Homebrew cask、Linux 的 .deb 和 .rpm、Windows 的 .exe 或 winget，以及 pip install netron；9.4.1 版本包含 Windows、macOS 和 Linux 的文件。"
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
        "note": "PromptQuorum 于 2026年12月22日 阅读了 README 和源文件。未提及账号或 API 密钥。"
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
            "Netron": "9.4.1"
          },
          {
            "项目": "发布日期",
            "Netron": "2026年12月18日"
          },
          {
            "项目": "main 最近提交",
            "Netron": "2026年12月22日"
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
            "限制": "据源代码；未检查流量"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**PromptQuorum 没有找到 Netron 的隐私政策，因此这里的说明来自 README 和源代码。** PromptQuorum 于 2026年12月22日 阅读了它们，没有检查网络流量，也没有测试文件的处理方式。"
        ],
        "items": [
          "截至上述日期，代码仓库和官网都没有隐私政策、条款或公司信息。",
          "据源代码（browser.js），打包的浏览器版会显示“This app uses cookies to report errors and anonymous usage information”的提示，并通过 Google Analytics 发送页面浏览和错误事件。",
          "据源代码，同一段代码在决定是否显示该提示之前，会请求 ipinfo.io 查询访问者所在国家。",
          "据源代码（app.js），打包的桌面版通过 electron-updater 调用更新检查。",
          "README 没有说明你打开的文件在哪里处理，其示例链接通过网址把模型加载到浏览器版中。",
          "代码仓库属于个人维护者；未提及公司地址或国家，因此不显示总部国家。"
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
            "a": "README 把 GGUF 列在实验性支持的格式中，与 MLIR、JAX、RKNN、ncnn、MNN、PaddlePaddle 和 scikit-learn 并列。PromptQuorum 没有测试 GGUF 文件。"
          },
          {
            "q": "如何安装 Netron？",
            "a": "README 提供 netron.app 上的浏览器版、macOS 的 .dmg 或 Homebrew cask、Linux 的 .deb 和 .rpm、Windows 的 .exe 或 winget，以及 pip install netron。"
          },
          {
            "q": "Netron 会发送使用数据吗？",
            "a": "据源代码，打包的浏览器版会显示 Cookie 提示，并通过 Google Analytics 上报错误和匿名使用信息。PromptQuorum 没有找到隐私政策，也没有检查网络流量。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Netron 适合想查看 ONNX、PyTorch、Core ML 等模型文件内部的开发者和本地 AI 用户，免费、采用 MIT 许可证，并可在浏览器、桌面和 Python 中使用。",
          "保留意见：它只查看模型，GGUF 支持为实验性，没有隐私政策，据源代码浏览器版会上报匿名使用情况，未说明总部国家，PromptQuorum 也没有实测该应用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README 与许可证文件。",
          "[发布版本](https://github.com/lutzroeder/netron/releases) — 发布历史与安装包。",
          "[官网](https://netron.app) — 功能、平台与服务商。",
          "[浏览器版源码](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — Cookie 提示与使用情况上报。"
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
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-pt.webp",
    "title": "Análise do Netron: visualizador gratuito de modelos de redes neurais para navegador e desktop",
    "seoTitle": "Análise do Netron: visualizador grátis de modelos ONNX, GGUF e mais, MIT",
    "intro": "O Netron é um visualizador gratuito e de código aberto para arquivos de modelos de redes neurais, deep learning e machine learning. Ele funciona no navegador, como app de desktop ou a partir do Python, e desenha o grafo do modelo sem executá-lo. Esta análise cobre a licença, o que o código-fonte diz sobre dados e quais formatos ele lê.",
    "metaDescription": "O Netron é um visualizador gratuito com licença MIT para arquivos ONNX, TensorFlow Lite, PyTorch, Core ML e outros, no navegador, no desktop ou via pip. O suporte a GGUF é experimental. Fontes verificadas.",
    "twitterDescription": "Análise do Netron: visualizador gratuito e de código aberto para ONNX, PyTorch, Core ML e mais, com suporte experimental a GGUF. Fontes verificadas, não testado na prática.",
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
    "leadAnswerBlock": "**O Netron é um visualizador gratuito e de código aberto (MIT) para arquivos de modelos de redes neurais, deep learning e machine learning.** Ele não executa modelos: você abre um arquivo de modelo no navegador, no app de desktop para macOS, Windows ou Linux ou pelo pacote Python, e ele desenha o grafo. Esta análise se baseia no repositório, no README e no código-fonte, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Netron executa meu modelo ou envia meu arquivo para algum lugar?",
        "answer": "Segundo o README, o Netron é um visualizador: mostra a estrutura de um modelo e não o executa. O README não diz onde um arquivo aberto é processado. Segundo o código-fonte, a versão empacotada para navegador exibe um aviso de que usa cookies para reportar erros e informações de uso anônimas; a PromptQuorum não inspecionou o tráfego de rede nem testou o tratamento de arquivos.",
        "bullets": [
          "Grátis; MIT; nenhum plano pago é mencionado.",
          "Versão 9.4.1, publicada em 18 de dezembro de 2026; último commit em 22 de dezembro de 2026.",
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
          "Licença: MIT, com o código-fonte no GitHub.",
          "Formatos: ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors e NumPy; GGUF é experimental, segundo o README.",
          "Instalação: versão para navegador, .dmg do macOS ou Homebrew, .deb ou .rpm do Linux, .exe do Windows ou winget, e pip install netron.",
          "Privacidade: a PromptQuorum não encontrou política de privacidade; segundo o código-fonte, a versão empacotada para navegador reporta erros e informações de uso anônimas e exibe um aviso de cookies.",
          "Última versão lida: 9.4.1 (18 de dezembro de 2026); o último commit é de 22 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Netron",
        "content": [
          "**Abra o Netron no navegador, ou instale-o no macOS, Windows ou Linux, ou com pip.** O README cita um .dmg do macOS ou cask do Homebrew, pacotes .deb e .rpm para Linux, um .exe do Windows ou winget, e pip install netron; a versão 9.4.1 traz os arquivos para Windows, macOS e Linux."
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
        "note": "A PromptQuorum leu o README e os arquivos de código em 22 de dezembro de 2026. Nenhuma conta nem chave de API é mencionada."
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
            "Netron": "9.4.1"
          },
          {
            "Atributo": "Publicada em",
            "Netron": "18 de dezembro de 2026"
          },
          {
            "Atributo": "Último commit na main",
            "Netron": "22 de dezembro de 2026"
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
            "Limite": "Segundo o código-fonte; tráfego não inspecionado"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A PromptQuorum não encontrou política de privacidade do Netron, então as afirmações aqui vêm do README e do código-fonte.** A PromptQuorum os leu em 22 de dezembro de 2026 e não inspecionou o tráfego de rede nem testou como os arquivos são tratados."
        ],
        "items": [
          "Nem o repositório nem o site têm política de privacidade, termos ou aviso legal na data indicada.",
          "Segundo o código-fonte (browser.js), a versão empacotada para navegador exibe o aviso \"This app uses cookies to report errors and anonymous usage information\" e envia eventos de visualização de página e de erro pelo Google Analytics.",
          "O mesmo código consulta o ipinfo.io para descobrir o país do visitante antes de decidir se exibe esse aviso, segundo o código-fonte.",
          "Segundo o código-fonte (app.js), os builds de desktop empacotados chamam uma checagem de atualização pelo electron-updater.",
          "O README não diz onde um arquivo aberto é processado, e seus links de exemplo carregam um modelo na versão para navegador a partir de um endereço web.",
          "O repositório pertence a um mantenedor individual; nenhum endereço de empresa ou país é citado, então nenhum país de sede é exibido."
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
            "a": "O README lista GGUF entre os formatos com suporte experimental, ao lado de MLIR, JAX, RKNN, ncnn, MNN, PaddlePaddle e scikit-learn. A PromptQuorum não testou arquivos GGUF."
          },
          {
            "q": "Como instalo o Netron?",
            "a": "O README oferece a versão para navegador em netron.app, um .dmg do macOS ou cask do Homebrew, pacotes .deb e .rpm para Linux, um .exe do Windows ou winget, e pip install netron."
          },
          {
            "q": "O Netron envia dados de uso?",
            "a": "Segundo o código-fonte, a versão empacotada para navegador exibe um aviso de cookies e reporta erros e informações de uso anônimas pelo Google Analytics. A PromptQuorum não encontrou política de privacidade e não inspecionou o tráfego de rede."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Netron serve a desenvolvedores e usuários de IA local que querem olhar dentro de um arquivo ONNX, PyTorch, Core ML ou outro modelo, e que valorizam que seja gratuito, com licença MIT e disponível no navegador, no desktop e no Python.",
          "As ressalvas: ele só exibe modelos, o suporte a GGUF é experimental, não há política de privacidade, a versão para navegador reporta uso anônimo segundo seu código-fonte, nenhum país de sede é informado e a PromptQuorum não testou o app."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README e arquivos de licença.",
          "[Versões](https://github.com/lutzroeder/netron/releases) — Histórico de versões e arquivos.",
          "[Site](https://netron.app) — Recursos, plataformas e provedores.",
          "[Código do navegador](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — Aviso de cookies e relatórios de uso."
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
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-ar.webp",
    "title": "مراجعة Netron: عارض مجاني لنماذج الشبكات العصبية في المتصفح وعلى سطح المكتب",
    "seoTitle": "مراجعة Netron: عارض نماذج مجاني لملفات ONNX وGGUF وغيرها، MIT",
    "intro": "Netron عارض مجاني ومفتوح المصدر لملفات نماذج الشبكات العصبية والتعلم العميق وتعلّم الآلة. يعمل في المتصفح أو كتطبيق لسطح المكتب أو من Python، ويرسم مخطط النموذج دون تشغيله. تغطي هذه المراجعة الترخيص وما يقوله الكود المصدري عن البيانات والصيغ التي يقرأها.",
    "metaDescription": "Netron عارض مجاني بترخيص MIT لملفات ONNX وTensorFlow Lite وPyTorch وCore ML وغيرها، في المتصفح أو على سطح المكتب أو عبر pip. دعم GGUF تجريبي. تم التحقق من المصادر.",
    "twitterDescription": "مراجعة Netron: عارض مجاني ومفتوح المصدر لملفات ONNX وPyTorch وCore ML وغيرها مع دعم تجريبي لـ GGUF. تم التحقق من المصادر دون اختبار عملي.",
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
    "leadAnswerBlock": "**Netron عارض مجاني ومفتوح المصدر (MIT) لملفات نماذج الشبكات العصبية والتعلم العميق وتعلّم الآلة.** لا يشغّل النماذج: تفتح ملف نموذج في المتصفح أو في تطبيق سطح المكتب لأنظمة macOS أو Windows أو Linux أو عبر حزمة Python، فيرسم المخطط. تستند هذه المراجعة إلى المستودع وREADME والكود المصدري، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Netron نموذجي أو يرسل ملفي إلى مكان ما؟",
        "answer": "وفق README، Netron عارض: يعرض بنية النموذج ولا يشغّله. ولا يذكر README أين تُعالَج الملفات المفتوحة. وبحسب الكود المصدري، تعرض نسخة المتصفح المعبّأة إشعارًا بأنها تستخدم ملفات تعريف الارتباط للإبلاغ عن الأخطاء ومعلومات الاستخدام المجهولة؛ ولم تفحص PromptQuorum حركة الشبكة ولم تختبر معالجة الملفات.",
        "bullets": [
          "مجاني؛ MIT؛ لا تُذكر خطة مدفوعة.",
          "الإصدار 9.4.1، نُشر في 18 ديسمبر 2026؛ آخر التزام في 22 ديسمبر 2026.",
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
          "الترخيص: MIT، والشيفرة المصدرية على GitHub.",
          "الصيغ: ONNX وTensorFlow Lite وPyTorch وtorch.export وExecuTorch وTorchScript وTensorFlow وCore ML وOpenVINO وKeras وCaffe وDarknet وSafetensors وNumPy؛ وGGUF تجريبي وفق README.",
          "التثبيت: نسخة المتصفح، وملف dmg لنظام macOS أو Homebrew، وحزم deb وrpm لنظام Linux، وملف exe لنظام Windows أو winget، وpip install netron.",
          "الخصوصية: لم تجد PromptQuorum سياسة خصوصية؛ وبحسب الكود المصدري تُبلغ نسخة المتصفح المعبّأة عن الأخطاء ومعلومات الاستخدام المجهولة وتعرض إشعار ملفات تعريف الارتباط.",
          "آخر إصدار مقروء: 9.4.1 (18 ديسمبر 2026)؛ وآخر التزام في 22 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Netron",
        "content": [
          "**افتح Netron في المتصفح، أو ثبّته على macOS أو Windows أو Linux، أو عبر pip.** يذكر README ملف dmg لنظام macOS أو Homebrew cask، وحزم deb وrpm لنظام Linux، وملف exe لنظام Windows أو winget، وpip install netron؛ ويضم إصدار 9.4.1 ملفات Windows وmacOS وLinux."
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
        "note": "قرأت PromptQuorum ملف README والملفات المصدرية في 22 ديسمبر 2026. لا يُذكر حساب ولا مفتاح API."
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
            "Netron": "9.4.1"
          },
          {
            "البند": "تاريخ النشر",
            "Netron": "18 ديسمبر 2026"
          },
          {
            "البند": "آخر التزام على main",
            "Netron": "22 ديسمبر 2026"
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
            "الحد": "وفق الكود المصدري؛ لم تُفحص حركة الشبكة"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**لم تجد PromptQuorum سياسة خصوصية لـ Netron، لذلك تأتي العبارات هنا من README والكود المصدري.** قرأتها PromptQuorum في 22 ديسمبر 2026 ولم تفحص حركة الشبكة ولم تختبر كيفية معالجة الملفات."
        ],
        "items": [
          "لا توجد في المستودع ولا على الموقع سياسة خصوصية أو شروط أو بيانات قانونية حتى التاريخ المذكور.",
          "وفق الكود المصدري (browser.js)، تعرض نسخة المتصفح المعبّأة إشعار \"This app uses cookies to report errors and anonymous usage information\" وترسل أحداث مشاهدة الصفحة والأخطاء عبر Google Analytics.",
          "وفق الكود المصدري، يتصل الكود نفسه بـ ipinfo.io لمعرفة بلد الزائر قبل أن يقرر هل يعرض هذا الإشعار.",
          "وفق الكود المصدري (app.js)، تستدعي نسخ سطح المكتب المعبّأة فحص التحديثات عبر electron-updater.",
          "لا يذكر README أين يُعالَج الملف الذي تفتحه، وتحمّل روابط الأمثلة فيه نموذجًا إلى نسخة المتصفح من عنوان ويب.",
          "المستودع يعود لمطوّر فرد؛ ولا يُذكر عنوان شركة ولا دولة، لذلك لا تُعرض دولة المقر."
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
            "a": "يضع README صيغة GGUF بين الصيغ ذات الدعم التجريبي، إلى جانب MLIR وJAX وRKNN وncnn وMNN وPaddlePaddle وscikit-learn. ولم تختبر PromptQuorum ملفات GGUF."
          },
          {
            "q": "كيف أثبّت Netron؟",
            "a": "يقدّم README نسخة المتصفح على netron.app، وملف dmg لنظام macOS أو Homebrew cask، وحزم deb وrpm لنظام Linux، وملف exe لنظام Windows أو winget، وpip install netron."
          },
          {
            "q": "هل يرسل Netron بيانات استخدام؟",
            "a": "وفق الكود المصدري، تعرض نسخة المتصفح المعبّأة إشعار ملفات تعريف الارتباط وتُبلغ عن الأخطاء ومعلومات الاستخدام المجهولة عبر Google Analytics. ولم تجد PromptQuorum سياسة خصوصية ولم تفحص حركة الشبكة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Netron المطورين ومستخدمي الذكاء الاصطناعي المحلي الذين يريدون النظر داخل ملف ONNX أو PyTorch أو Core ML أو غيره، ويقدّرون أنه مجاني وبترخيص MIT ومتاح في المتصفح وعلى سطح المكتب ومن Python.",
          "التحفظات: يكتفي بعرض النماذج، ودعم GGUF تجريبي، ولا توجد سياسة خصوصية، وتُبلغ نسخة المتصفح عن استخدام مجهول بحسب الكود المصدري، ولم تُذكر دولة المقر، ولم تختبر PromptQuorum التطبيق."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README وملفات الترخيص.",
          "[الإصدارات](https://github.com/lutzroeder/netron/releases) — سجل الإصدارات والملفات.",
          "[الموقع](https://netron.app) — الميزات والمنصات والمزودون.",
          "[شيفرة المتصفح](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — إشعار ملفات تعريف الارتباط وإرسال بيانات الاستخدام."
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
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/netron-review-hero-ko.webp",
    "title": "Netron 리뷰: 브라우저와 데스크톱에서 쓰는 무료 신경망 모델 뷰어",
    "seoTitle": "Netron 리뷰: ONNX·GGUF 등을 보는 무료 모델 뷰어, MIT",
    "intro": "Netron은 신경망, 딥러닝, 머신러닝 모델 파일을 보여 주는 무료 오픈소스 뷰어입니다. 브라우저, 데스크톱 앱, Python에서 쓸 수 있으며 모델을 실행하지 않고 모델 그래프를 그립니다. 이 리뷰는 라이선스, 소스 코드가 데이터에 대해 말하는 내용, 읽을 수 있는 형식을 다룹니다.",
    "metaDescription": "Netron은 ONNX, TensorFlow Lite, PyTorch, Core ML 등의 모델 파일을 보는 무료 MIT 뷰어로, 브라우저, 데스크톱, pip로 쓸 수 있고 GGUF는 실험적 지원입니다. 출처 확인 완료.",
    "twitterDescription": "Netron 리뷰: ONNX, PyTorch, Core ML 등을 보는 무료 오픈소스 뷰어로 GGUF는 실험적 지원. 출처를 확인했으며 직접 테스트하지는 않았습니다.",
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
    "leadAnswerBlock": "**Netron은 신경망, 딥러닝, 머신러닝 모델 파일을 보여 주는 무료 오픈소스(MIT) 뷰어입니다.** 모델을 실행하지 않고, 브라우저, macOS·Windows·Linux 데스크톱 앱, 또는 Python 패키지로 모델 파일을 열면 그래프를 그립니다. 이 리뷰는 저장소, README, 소스 코드를 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Netron은 내 모델을 실행하거나 파일을 어딘가로 보내나요?",
        "answer": "README에 따르면 Netron은 뷰어로, 모델의 구조를 보여 줄 뿐 실행하지 않습니다. README에는 열린 파일이 어디서 처리되는지 나와 있지 않습니다. 소스 코드에 따르면 패키지된 브라우저 버전은 오류와 익명 사용 정보를 보고하기 위해 쿠키를 쓴다는 안내를 표시합니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았고 파일 처리 방식도 테스트하지 않았습니다.",
        "bullets": [
          "무료, MIT. 유료 요금제는 언급되지 않습니다.",
          "버전 9.4.1, 2026년 12월 18일 공개. 마지막 커밋은 2026년 12월 22일.",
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
          "라이선스: MIT. 소스 코드는 GitHub에 공개.",
          "형식: ONNX, TensorFlow Lite, PyTorch, torch.export, ExecuTorch, TorchScript, TensorFlow, Core ML, OpenVINO, Keras, Caffe, Darknet, Safetensors, NumPy. README에 따르면 GGUF는 실험적 지원.",
          "설치: 브라우저 버전, macOS용 .dmg 또는 Homebrew, Linux용 .deb 또는 .rpm, Windows용 .exe 또는 winget, pip install netron.",
          "개인정보: PromptQuorum은 개인정보 처리방침을 찾지 못했습니다. 소스 코드에 따르면 패키지된 브라우저 버전은 오류와 익명 사용 정보를 보고하고 쿠키 안내를 표시합니다.",
          "확인한 최신 릴리스: 9.4.1(2026년 12월 18일). 마지막 커밋은 2026년 12월 22일입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Netron 받기",
        "content": [
          "**Netron은 브라우저에서 열거나, macOS·Windows·Linux에 설치하거나, pip로 설치해 쓸 수 있습니다.** README에는 macOS용 .dmg 또는 Homebrew cask, Linux용 .deb와 .rpm, Windows용 .exe 또는 winget, pip install netron이 나와 있고, 9.4.1 릴리스에는 Windows·macOS·Linux용 파일이 있습니다."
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
        "note": "PromptQuorum은 2026년 12월 22일에 README와 소스 파일을 읽었습니다. 계정이나 API 키는 언급되지 않습니다."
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
            "Netron": "9.4.1"
          },
          {
            "항목": "공개일",
            "Netron": "2026년 12월 18일"
          },
          {
            "항목": "main 마지막 커밋",
            "Netron": "2026년 12월 22일"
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
            "한계": "소스 코드 기준, 트래픽 미검사"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**PromptQuorum은 Netron의 개인정보 처리방침을 찾지 못했으므로, 여기의 설명은 README와 소스 코드에서 나온 것입니다.** PromptQuorum은 2026년 12월 22일에 이를 읽었으며 네트워크 트래픽은 검사하지 않았고 파일 처리 방식도 테스트하지 않았습니다."
        ],
        "items": [
          "위 날짜 기준으로 저장소와 웹사이트 어디에도 개인정보 처리방침, 약관, 운영자 정보가 없었습니다.",
          "소스 코드(browser.js)에 따르면 패키지된 브라우저 버전은 \"This app uses cookies to report errors and anonymous usage information\" 안내를 표시하고 페이지 조회와 오류 이벤트를 Google Analytics로 전송합니다.",
          "소스 코드에 따르면 같은 코드는 이 안내를 표시할지 정하기 전에 ipinfo.io에 접속해 방문자의 국가를 조회합니다.",
          "소스 코드(app.js)에 따르면 패키지된 데스크톱 빌드는 electron-updater로 업데이트 확인을 호출합니다.",
          "README에는 열린 파일이 어디서 처리되는지 나와 있지 않으며, 샘플 링크는 웹 주소에서 브라우저 버전으로 모델을 불러옵니다.",
          "저장소는 개인 유지관리자의 것이며 회사 주소나 국가가 명시되어 있지 않아 본사 국가를 표시하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Netron와 대안 비교",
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
            "a": "README는 GGUF를 MLIR, JAX, RKNN, ncnn, MNN, PaddlePaddle, scikit-learn과 함께 실험적 지원 형식으로 나열합니다. PromptQuorum은 GGUF 파일을 테스트하지 않았습니다."
          },
          {
            "q": "Netron은 어떻게 설치하나요?",
            "a": "README는 netron.app의 브라우저 버전, macOS용 .dmg 또는 Homebrew cask, Linux용 .deb와 .rpm, Windows용 .exe 또는 winget, pip install netron을 안내합니다."
          },
          {
            "q": "Netron은 사용 데이터를 보내나요?",
            "a": "소스 코드에 따르면 패키지된 브라우저 버전은 쿠키 안내를 표시하고 오류와 익명 사용 정보를 Google Analytics로 보고합니다. PromptQuorum은 개인정보 처리방침을 찾지 못했고 네트워크 트래픽도 검사하지 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Netron은 ONNX, PyTorch, Core ML 등 모델 파일의 내부를 보고 싶은 개발자와 로컬 AI 사용자에게 맞으며, 무료이고 MIT 라이선스이며 브라우저, 데스크톱, Python에서 쓸 수 있다는 점이 장점입니다.",
          "유의할 점: 모델을 보여 주기만 하고, GGUF 지원은 실험적이며, 개인정보 처리방침이 없고, 소스 코드에 따르면 브라우저 버전이 익명 사용 정보를 보고하며, 본사 국가가 명시되어 있지 않고, PromptQuorum이 앱을 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/lutzroeder/netron) — README와 라이선스 파일.",
          "[릴리스](https://github.com/lutzroeder/netron/releases) — 릴리스 기록과 배포 파일.",
          "[웹사이트](https://netron.app) — 기능, 플랫폼, 제공업체.",
          "[브라우저 소스](https://github.com/lutzroeder/netron/blob/main/source/browser.js) — 쿠키 안내와 사용 정보 전송."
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
