// chaiNNer Review: free node-based image editor for chaining local AI upscaling and other image steps
// Slug: chainner-review
// Facts read 2026-12-22 from chainner.app (home, download page with release notes), github.com/chaiNNer-org/chaiNNer (README, package.json, releases v0.26.0 and v0.26.1, commits, GitHub API). Privacy and terms pages do not exist (404). Not hands-on tested, no network capture.
// Stale-project warning is OFF (release v0.26.1 on 2026-10-27, last commit 2026-11-02). HQ flag unset (no policy, imprint or address; community project).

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
    "heroImage": "/images/chainner-review-hero-en.webp",
    "title": "chaiNNer Review: Chain AI Upscalers on Your Own GPU",
    "seoTitle": "chaiNNer Review: Free Node Editor for Local AI Upscaling",
    "intro": "chaiNNer is a free, open-source desktop editor where you connect nodes into image-processing pipelines. It started as an AI upscaler and runs models through PyTorch, NCNN, ONNX or TensorRT on your own hardware. It covers Windows, macOS and Linux. This review covers setup, GPU support, privacy and limits.",
    "metaDescription": "chaiNNer review: a free GPL-3.0 node editor that chains AI upscalers and batch-processes folders on your own GPU or CPU. Setup, safety and limits.",
    "twitterDescription": "chaiNNer review: a free open-source node editor that chains local AI upscaling and image steps on your own GPU or CPU.",
    "audience": "People who upscale or batch-process images with community AI models, who want a visual pipeline instead of scripts, and who need to know the hardware and setup requirements.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chainner review",
    "targetKeywords": [
      "chainner review",
      "chainner ai upscaling",
      "node based image processing gui",
      "chainner pytorch ncnn onnx",
      "openmodeldb chainner"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**chaiNNer lets you chain AI upscalers and other image steps into one visual pipeline and run it on a whole folder, on your own GPU or CPU.** It is free, GPL-3.0 licensed, and runs on Windows, macOS and Linux with PyTorch, NCNN, ONNX or TensorRT.",
    "quickAnswerTop": {
      "en": {
        "question": "Does chaiNNer run its AI models locally?",
        "answer": "Yes, according to the project: models run on your own CPU or GPU through PyTorch, NCNN, ONNX or TensorRT, and no cloud service is named. On first start it downloads its own Python environment and the framework packages you choose. You can chain several of them into one pipeline and run it on a whole folder.",
        "bullets": [
          "GPL-3.0, free; installers for Windows, macOS and Linux.",
          "GPU paths: NVIDIA via CUDA or TensorRT, AMD via NCNN or ROCm on Linux, Apple Silicon via MPS.",
          "Latest release read: 0.26.1, published on 27 October 2026."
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
        "label": "Get chaiNNer",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-chainner"
      },
      {
        "label": "Setup and GPU",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Set Up chaiNNer",
        "anchor": "setup"
      },
      {
        "label": "Hardware and System Requirements",
        "anchor": "hardware"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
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
            "text": "chaiNNer is a free, open-source node-based image editor that chains AI upscaling and other image steps into pipelines on your own hardware."
          },
          {
            "type": "plain-terms",
            "text": "You build a chain of steps on a canvas: load an image, run an upscaling model, resize, save. Press run and the chain processes one image or a whole folder."
          }
        ],
        "items": [
          "Licence: GPL-3.0; the website calls it free and open source.",
          "Inference frameworks: PyTorch (through the Spandrel package), NCNN, ONNX and TensorRT, each with a CPU fallback according to the README.",
          "Models are community-trained; the project points to OpenModelDB for them.",
          "First start downloads an isolated Python build and the framework packages you pick in the Dependency Manager.",
          "Latest release read: 0.26.1, published on 27 October 2026; the download page labels it Alpha."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested chaiNNer or inspected its network traffic. The facts here come from the website, the repository and the release notes."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get chaiNNer",
        "content": [
          "**Download the installer for Windows, macOS or Linux from the project website or GitHub Releases.** The download page lists a Windows installer and portable zip, a macOS disk image, and Linux .deb, .rpm and portable zip packages."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[chainner.app](https://chainner.app)"
          },
          {
            "Item": "Desktop download",
            "Link": "[Desktop download](https://chainner.app/download)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/chaiNNer-org/chaiNNer/releases)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/chaiNNer-org/chaiNNer)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://github.com/chaiNNer-org/chaiNNer/wiki)"
          }
        ],
        "note": "chaiNNer sets up its own Python environment the first time you open it. The README says macOS 10.x and older and Windows 8.1 and older are not supported."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "chaiNNer"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "chaiNNer": "0.26.1 (labelled Alpha on the download page)"
          },
          {
            "Attribute": "Released",
            "chaiNNer": "27 October 2026"
          },
          {
            "Attribute": "Last updated",
            "chaiNNer": "Last commit 2 November 2026"
          },
          {
            "Attribute": "Licence",
            "chaiNNer": "GPL-3.0"
          },
          {
            "Attribute": "Platform",
            "chaiNNer": "Windows, macOS, Linux"
          },
          {
            "Attribute": "Price",
            "chaiNNer": "Free (donations accepted)"
          },
          {
            "Attribute": "Maker",
            "chaiNNer": "chaiNNer-org (community project)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chainner",
        "title": "What chaiNNer Does",
        "content": [
          "**chaiNNer lets you build image-processing pipelines by connecting nodes.** Each node does one thing, such as loading an image, upscaling, resizing, removing a background or saving. The website says it has grown from an AI upscaler into a general-purpose editor with colour work, blending, format conversion and batch runs.",
          "The Load Images node processes a folder, and the Load Video node processes video frames. The README notes that two batch-iteration nodes cannot be used in one chain.",
          "The ONNX background-removal nodes list the u2net and isnet models, and PyTorch architectures come from the Spandrel package that the project maintains."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Setup, Frameworks and GPU Support",
        "content": [
          "**Pick a neural-network framework in the Dependency Manager before you run an AI node.** The README offers PyTorch, NCNN, ONNX and TensorRT; all other Python dependencies are installed automatically.",
          "GPU support depends on the framework and vendor."
        ],
        "columns": [
          "Hardware",
          "What the project says"
        ],
        "rows": [
          {
            "Hardware": "NVIDIA GPUs",
            "What the project says": "PyTorch (CUDA), ONNX and TensorRT; TensorRT described as best-performing for supported models"
          },
          {
            "Hardware": "AMD GPUs",
            "What the project says": "NCNN on all platforms; PyTorch via ROCm on Linux"
          },
          {
            "Hardware": "Apple Silicon",
            "What the project says": "PyTorch with MPS; ONNX only on the CPU provider"
          },
          {
            "Hardware": "Intel GPUs",
            "What the project says": "NCNN inference"
          },
          {
            "Hardware": "CPU only",
            "What the project says": "Every framework has a CPU fallback"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Set Up chaiNNer",
        "content": [
          "**Install the app, add a framework, then build a chain.**"
        ],
        "numberedItems": [
          "Download the installer from the [download page](https://chainner.app/download) or [GitHub Releases](https://github.com/chaiNNer-org/chaiNNer/releases).",
          "Open chaiNNer; it sets up its own Python environment on first start.",
          "Install PyTorch, NCNN, ONNX or TensorRT in the Dependency Manager (top right).",
          "Download a model, for example from [OpenModelDB](https://openmodeldb.info/).",
          "Drag nodes onto the canvas, connect them and press the green run button."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware and System Requirements",
        "items": [
          "Windows 8.1 and older and macOS 10.x and older are not supported.",
          "Every framework has a CPU fallback; a GPU and its memory limit which models run comfortably.",
          "For NCNN, pick the right GPU in the settings; it may default to integrated graphics."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "PyTorch models run through the Spandrel package the project maintains.",
          "NCNN and ONNX run super-resolution models; ONNX also covers background removal (u2net, isnet).",
          "TensorRT needs models converted to engine files and is for NVIDIA GPUs.",
          "Community models can be found on OpenModelDB."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "items": [
          "**Batch upscaling:** load a folder of images, upscale each and save the results.",
          "**Restore and resize:** chain an upscaler with resizing and colour steps.",
          "**Background removal:** use the ONNX background-removal nodes."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Running an AI node with no framework:** install one in the Dependency Manager first.",
          "**Black output with NCNN on non-NVIDIA GPUs:** set a tiling amount manually, as the README suggests.",
          "**Mixing Load Images and Load Video:** the two batch nodes cannot share a chain.",
          "**Clipboard nodes on Linux:** install xclip or wl-copy."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**chaiNNer names no cloud service: according to the README, images and models are processed on your machine.** The privacy and terms pages on chainner.app returned not-found on 22 December 2026."
        ],
        "items": [
          "Images and models are processed on your machine through the frameworks you install, according to the README.",
          "The first start downloads an isolated Python build, and the Dependency Manager downloads framework packages from the internet.",
          "Models are not bundled; you download them yourself, for example from OpenModelDB.",
          "The README warns that some NCNN users on non-NVIDIA GPUs get all-black output and suggests setting a tiling amount.",
          "The project accepts donations and lists a Discord server for help; no company or address is given, so no headquarters country is shown."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "chaiNNer vs. Alternatives",
        "content": [
          "These image tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "chaiNNer",
            "Pick it when": "You want a visual node editor that chains upscaling with other image steps",
            "Price": "Free; GPL-3.0"
          },
          {
            "Tool": "[Real-ESRGAN](/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Pick it when": "You want a command-line and Python upscaler for photos and anime images",
            "Price": "Free; BSD-3-Clause"
          },
          {
            "Tool": "[ComfyUI](/power-local-llm/comfyui-review)",
            "Pick it when": "You want a node workflow editor for generating images with diffusion models",
            "Price": "Free; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is chaiNNer free?",
            "a": "Yes. The website calls it free and open source, and the code is GPL-3.0. The project accepts donations."
          },
          {
            "q": "Does chaiNNer need an internet connection?",
            "a": "It downloads its Python environment and framework packages when you set it up, and you download models yourself."
          },
          {
            "q": "Which GPUs does it support?",
            "a": "According to the README: NVIDIA through PyTorch, ONNX and TensorRT, AMD through NCNN (and ROCm on Linux), Apple Silicon through PyTorch MPS, Intel through NCNN, plus a CPU fallback."
          },
          {
            "q": "Can it process video?",
            "a": "The README mentions a Load Video node for processing video, and it says Load Images and Load Video cannot be combined in one chain."
          },
          {
            "q": "Is chaiNNer safe to install?",
            "a": "The code is open source under GPL-3.0 and installers come from chainner.app or the project’s GitHub Releases. No privacy policy page was found."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "chaiNNer suits people who upscale or batch-process images with community models and prefer a visual pipeline to scripts, on their own hardware.",
          "The points to weigh: the download page labels the release Alpha, setup depends on the right framework and GPU combination, and no privacy policy page was found."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Project website](https://chainner.app) — features and download.",
          "[Download page](https://chainner.app/download) — platforms, files and release notes.",
          "[GitHub](https://github.com/chaiNNer-org/chaiNNer) — README, licence and package details.",
          "[Releases](https://github.com/chaiNNer-org/chaiNNer/releases) — versions 0.26.0 and 0.26.1.",
          "[OpenModelDB](https://openmodeldb.info/) — community model database named in the README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Images and Video Compared](/power-local-llm/local-llm-images-video-compared) — image and video tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://github.com/chaiNNer-org/chaiNNer",
    "nugget": {
      "angle": "chain AI upscalers into one visual batch pipeline",
      "fact": "chaiNNer connects nodes into image pipelines; the Load Images node processes a folder; models run through PyTorch, NCNN, ONNX or TensorRT on your own hardware.",
      "sourceUrl": "https://github.com/chaiNNer-org/chaiNNer",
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
    "heroImage": "/images/chainner-review-hero-de.webp",
    "title": "chaiNNer Rezension: KI-Upscaler auf eigener GPU verketten",
    "seoTitle": "chaiNNer Rezension: Node-Editor für lokales KI-Upscaling",
    "intro": "chaiNNer ist ein kostenloser, quelloffener Desktop-Editor, in dem Sie Knoten zu Bildverarbeitungs-Pipelines verbinden. Er begann als KI-Upscaler und führt Modelle über PyTorch, NCNN, ONNX oder TensorRT auf Ihrer eigenen Hardware aus. Er läuft unter Windows, macOS und Linux. Diese Rezension behandelt Einrichtung, GPU-Unterstützung, Datenschutz und Grenzen.",
    "metaDescription": "chaiNNer Rezension: freier GPL-3.0-Node-Editor, der KI-Upscaler verkettet und Ordner auf eigener GPU oder CPU verarbeitet. Einrichtung, Sicherheit.",
    "twitterDescription": "chaiNNer Rezension: freier Open-Source-Node-Editor für lokales KI-Upscaling auf eigener GPU oder CPU.",
    "audience": "Menschen, die Bilder mit Community-KI-Modellen hochskalieren oder stapelweise verarbeiten, eine visuelle Pipeline statt Skripten wollen und die Hardware- und Einrichtungsanforderungen kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chainner review",
    "targetKeywords": [
      "chainner test",
      "chainner ki upscaling",
      "knotenbasierte bildverarbeitung gui",
      "chainner pytorch ncnn onnx",
      "openmodeldb chainner"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mit chaiNNer verketten Sie KI-Upscaler und weitere Bildschritte zu einer visuellen Pipeline und wenden sie auf einen ganzen Ordner an, auf eigener GPU oder CPU.** Es ist kostenlos, steht unter GPL-3.0 und läuft unter Windows, macOS und Linux mit PyTorch, NCNN, ONNX oder TensorRT.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt chaiNNer seine KI-Modelle lokal aus?",
        "answer": "Ja, laut Projekt: Die Modelle laufen über PyTorch, NCNN, ONNX oder TensorRT auf Ihrer eigenen CPU oder GPU, und es wird kein Cloud-Dienst genannt. Beim ersten Start lädt die App eine eigene Python-Umgebung und die gewählten Framework-Pakete herunter. Mehrere davon lassen sich zu einer Pipeline verketten und auf einen ganzen Ordner anwenden.",
        "bullets": [
          "GPL-3.0, kostenlos; Installer für Windows, macOS und Linux.",
          "GPU-Wege: NVIDIA über CUDA oder TensorRT, AMD über NCNN oder ROCm unter Linux, Apple Silicon über MPS.",
          "Zuletzt gelesenes Release: 0.26.1 vom 27. Oktober 2026."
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
        "label": "chaiNNer holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-chainner"
      },
      {
        "label": "Einrichtung und GPU",
        "anchor": "ai-and-limits"
      },
      {
        "label": "chaiNNer einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware- und Systemanforderungen",
        "anchor": "hardware"
      },
      {
        "label": "Unterstützte lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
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
            "text": "chaiNNer ist ein kostenloser, quelloffener knotenbasierter Bildeditor, der KI-Upscaling und weitere Bildschritte zu Pipelines auf Ihrer eigenen Hardware verkettet."
          },
          {
            "type": "plain-terms",
            "text": "Sie bauen auf einer Arbeitsfläche eine Kette aus Schritten: Bild laden, Upscaling-Modell ausführen, Größe ändern, speichern. Ein Klick auf Start verarbeitet ein Bild oder einen ganzen Ordner."
          }
        ],
        "items": [
          "Lizenz: GPL-3.0; die Website nennt die App kostenlos und quelloffen.",
          "Inferenz-Frameworks: PyTorch (über das Paket Spandrel), NCNN, ONNX und TensorRT, laut README jeweils mit CPU-Fallback.",
          "Die Modelle stammen aus der Community; das Projekt verweist dafür auf OpenModelDB.",
          "Der erste Start lädt eine isolierte Python-Umgebung und die im Dependency Manager gewählten Framework-Pakete herunter.",
          "Zuletzt gelesenes Release: 0.26.1 vom 27. Oktober 2026; die Download-Seite kennzeichnet es als Alpha."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat chaiNNer nicht selbst getestet und den Netzwerkverkehr nicht geprüft. Die Angaben stammen von Website, Repository und Release-Notizen."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "chaiNNer bekommen",
        "content": [
          "**Laden Sie den Installer für Windows, macOS oder Linux von der Projektwebsite oder von GitHub Releases herunter.** Die Download-Seite nennt einen Windows-Installer und ein portables Zip, ein macOS-Disk-Image sowie Linux-Pakete als .deb, .rpm und portables Zip."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[chainner.app](https://chainner.app)"
          },
          {
            "Angebot": "Desktop-Download",
            "Link": "[Desktop-Download](https://chainner.app/download)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/chaiNNer-org/chaiNNer/releases)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/chaiNNer-org/chaiNNer)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://github.com/chaiNNer-org/chaiNNer/wiki)"
          }
        ],
        "note": "chaiNNer richtet beim ersten Öffnen eine eigene Python-Umgebung ein. Laut README werden macOS 10.x und älter sowie Windows 8.1 und älter nicht unterstützt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "chaiNNer"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "chaiNNer": "0.26.1 (auf der Download-Seite als Alpha gekennzeichnet)"
          },
          {
            "Merkmal": "Veröffentlicht",
            "chaiNNer": "27. Oktober 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "chaiNNer": "Letzter Commit am 2. November 2026"
          },
          {
            "Merkmal": "Lizenz",
            "chaiNNer": "GPL-3.0"
          },
          {
            "Merkmal": "Plattform",
            "chaiNNer": "Windows, macOS, Linux"
          },
          {
            "Merkmal": "Preis",
            "chaiNNer": "Kostenlos (Spenden möglich)"
          },
          {
            "Merkmal": "Entwickler",
            "chaiNNer": "chaiNNer-org (Community-Projekt)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chainner",
        "title": "Was chaiNNer kann",
        "content": [
          "**Mit chaiNNer bauen Sie Bildverarbeitungs-Pipelines, indem Sie Knoten verbinden.** Jeder Knoten erledigt eine Aufgabe, etwa ein Bild laden, hochskalieren, verkleinern, den Hintergrund entfernen oder speichern. Laut Website ist aus dem KI-Upscaler ein universeller Editor mit Farbarbeit, Überblendung, Formatkonvertierung und Stapelläufen geworden.",
          "Der Knoten Load Images verarbeitet einen Ordner, der Knoten Load Video die Einzelbilder eines Videos. Das README weist darauf hin, dass zwei Stapel-Knoten nicht in einer Kette kombiniert werden können.",
          "Für die Hintergrundentfernung über ONNX werden die Modelle u2net und isnet genannt, und die PyTorch-Architekturen stammen aus dem vom Projekt gepflegten Paket Spandrel."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Einrichtung, Frameworks und GPU-Unterstützung",
        "content": [
          "**Wählen Sie im Dependency Manager ein Framework für neuronale Netze, bevor Sie einen KI-Knoten ausführen.** Das README bietet PyTorch, NCNN, ONNX und TensorRT an; alle übrigen Python-Abhängigkeiten werden automatisch installiert.",
          "Die GPU-Unterstützung hängt von Framework und Hersteller ab."
        ],
        "columns": [
          "Hardware",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Hardware": "NVIDIA-GPUs",
            "Laut Projekt": "PyTorch (CUDA), ONNX und TensorRT; TensorRT als leistungsstärkste Option für unterstützte Modelle beschrieben"
          },
          {
            "Hardware": "AMD-GPUs",
            "Laut Projekt": "NCNN auf allen Plattformen; PyTorch über ROCm unter Linux"
          },
          {
            "Hardware": "Apple Silicon",
            "Laut Projekt": "PyTorch mit MPS; ONNX nur mit CPU-Provider"
          },
          {
            "Hardware": "Intel-GPUs",
            "Laut Projekt": "NCNN-Inferenz"
          },
          {
            "Hardware": "Nur CPU",
            "Laut Projekt": "Jedes Framework hat einen CPU-Fallback"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "chaiNNer einrichten",
        "content": [
          "**App installieren, ein Framework hinzufügen, dann eine Kette bauen.**"
        ],
        "numberedItems": [
          "Installer von der [Download-Seite](https://chainner.app/download) oder den [GitHub-Releases](https://github.com/chaiNNer-org/chaiNNer/releases) laden.",
          "chaiNNer öffnen; beim ersten Start richtet es eine eigene Python-Umgebung ein.",
          "Im Dependency Manager (oben rechts) PyTorch, NCNN, ONNX oder TensorRT installieren.",
          "Ein Modell laden, etwa von [OpenModelDB](https://openmodeldb.info/).",
          "Knoten auf die Fläche ziehen, verbinden und den grünen Run-Knopf drücken."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware- und Systemanforderungen",
        "items": [
          "Windows 8.1 und älter sowie macOS 10.x und älter werden nicht unterstützt.",
          "Jedes Framework hat eine CPU-Ausweichlösung; GPU und Speicher bestimmen, welche Modelle flüssig laufen.",
          "Bei NCNN in den Einstellungen die richtige GPU wählen; sonst wird oft die integrierte Grafik genutzt."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützte lokale Modelle",
        "items": [
          "PyTorch-Modelle laufen über das vom Projekt gepflegte Paket Spandrel.",
          "NCNN und ONNX führen Super-Resolution-Modelle aus; ONNX auch Hintergrundentfernung (u2net, isnet).",
          "TensorRT braucht in Engine-Dateien konvertierte Modelle und ist für NVIDIA-GPUs.",
          "Community-Modelle finden sich bei OpenModelDB."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Stapel hochskalieren:** einen Bilderordner laden, jedes Bild hochskalieren und speichern.",
          "**Restaurieren und skalieren:** Upscaler mit Größen- und Farbschritten verketten.",
          "**Hintergrund entfernen:** die ONNX-Knoten zur Hintergrundentfernung nutzen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**KI-Knoten ohne Framework ausführen:** zuerst eines im Dependency Manager installieren.",
          "**Schwarze Ausgabe mit NCNN auf Nicht-NVIDIA-GPUs:** laut README eine Kachelgröße manuell setzen.",
          "**Load Images und Load Video mischen:** beide Stapelknoten passen nicht in eine Kette.",
          "**Zwischenablage-Knoten unter Linux:** xclip oder wl-copy installieren."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**chaiNNer nennt keinen Cloud-Dienst: Laut README werden Bilder und Modelle auf Ihrem Rechner verarbeitet.** Die Datenschutz- und Nutzungsseiten auf chainner.app waren am 22. Dezember 2026 nicht auffindbar."
        ],
        "items": [
          "Bilder und Modelle werden laut README auf Ihrem Rechner über die installierten Frameworks verarbeitet.",
          "Der erste Start lädt eine isolierte Python-Umgebung herunter, und der Dependency Manager lädt Framework-Pakete aus dem Internet.",
          "Modelle sind nicht enthalten; Sie laden sie selbst herunter, zum Beispiel von OpenModelDB.",
          "Das README warnt, dass manche NCNN-Nutzer mit Nicht-NVIDIA-GPUs rein schwarze Ausgaben erhalten, und empfiehlt, eine Kachelgröße (Tiling) zu setzen.",
          "Das Projekt nimmt Spenden an und nennt einen Discord-Server für Hilfe; es gibt weder Firma noch Adresse, daher wird kein Sitzland angezeigt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "chaiNNer im Vergleich",
        "content": [
          "Diese Bild-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "chaiNNer",
            "Wählen, wenn": "Sie einen visuellen Knoteneditor wollen, der Upscaling mit weiteren Bildschritten verkettet",
            "Preis": "Kostenlos; GPL-3.0"
          },
          {
            "Tool": "[Real-ESRGAN](/de/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Wählen, wenn": "Sie einen Kommandozeilen- und Python-Upscaler für Fotos und Anime-Bilder wollen",
            "Preis": "Kostenlos; BSD-3-Clause"
          },
          {
            "Tool": "[ComfyUI](/de/power-local-llm/comfyui-review)",
            "Wählen, wenn": "Sie einen Knoten-Workflow-Editor zum Erzeugen von Bildern mit Diffusionsmodellen wollen",
            "Preis": "Kostenlos; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist chaiNNer kostenlos?",
            "a": "Ja. Die Website nennt es kostenlos und quelloffen, der Code steht unter GPL-3.0. Das Projekt nimmt Spenden an."
          },
          {
            "q": "Braucht chaiNNer eine Internetverbindung?",
            "a": "Es lädt bei der Einrichtung seine Python-Umgebung und Framework-Pakete herunter, und Modelle laden Sie selbst."
          },
          {
            "q": "Welche GPUs werden unterstützt?",
            "a": "Laut README: NVIDIA über PyTorch, ONNX und TensorRT, AMD über NCNN (unter Linux auch ROCm), Apple Silicon über PyTorch MPS, Intel über NCNN sowie ein CPU-Fallback."
          },
          {
            "q": "Kann es Videos verarbeiten?",
            "a": "Das README nennt einen Knoten Load Video für Videos und sagt, dass Load Images und Load Video nicht in einer Kette kombiniert werden können."
          },
          {
            "q": "Ist die Installation von chaiNNer sicher?",
            "a": "Der Code ist unter GPL-3.0 quelloffen, Installer kommen von chainner.app oder den GitHub-Releases des Projekts. Eine Datenschutzerklärung wurde nicht gefunden."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "chaiNNer eignet sich für Menschen, die Bilder mit Community-Modellen auf eigener Hardware hochskalieren oder stapelweise verarbeiten und eine visuelle Pipeline Skripten vorziehen.",
          "Abzuwägen: Die Download-Seite kennzeichnet die Version als Alpha, die Einrichtung hängt von passendem Framework und GPU ab, und eine Datenschutzerklärung wurde nicht gefunden."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Projektwebsite](https://chainner.app) — Funktionen und Download.",
          "[Download-Seite](https://chainner.app/download) — Plattformen, Dateien und Release Notes.",
          "[GitHub](https://github.com/chaiNNer-org/chaiNNer) — README, Lizenz und Paketangaben.",
          "[Releases](https://github.com/chaiNNer-org/chaiNNer/releases) — Versionen 0.26.0 und 0.26.1.",
          "[OpenModelDB](https://openmodeldb.info/) — im README genannte Community-Modelldatenbank."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale LLMs für Bild und Video im Vergleich](/de/power-local-llm/local-llm-images-video-compared) — Bild- und Video-Tools nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — mehr lokale KI-Tools."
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
    "heroImage": "/images/chainner-review-hero-es.webp",
    "title": "chaiNNer: reseña, encadena escaladores de IA en tu GPU",
    "seoTitle": "chaiNNer: reseña, editor por nodos para escalado local",
    "intro": "chaiNNer es un editor de escritorio gratuito y de código abierto en el que conectas nodos para formar flujos de procesado de imágenes. Nació como escalador con IA y ejecuta modelos con PyTorch, NCNN, ONNX o TensorRT en tu propio hardware. Funciona en Windows, macOS y Linux. Esta reseña cubre instalación, compatibilidad con GPU, privacidad y límites.",
    "metaDescription": "Reseña de chaiNNer: editor por nodos GPL-3.0 gratuito que encadena escaladores de IA y procesa carpetas en tu GPU o CPU. Instalación y seguridad.",
    "twitterDescription": "Reseña de chaiNNer: editor gratuito y abierto por nodos para escalar con IA en tu propia GPU o CPU.",
    "audience": "Personas que escalan o procesan imágenes por lotes con modelos de IA de la comunidad, que prefieren un flujo visual a los scripts y necesitan conocer los requisitos de hardware e instalación.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chainner review",
    "targetKeywords": [
      "reseña chainner",
      "chainner escalado con ia",
      "procesamiento de imágenes por nodos gui",
      "chainner pytorch ncnn onnx",
      "openmodeldb chainner"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Con chaiNNer encadenas escaladores de IA y otros pasos en un flujo visual y lo aplicas a una carpeta entera, en tu propia GPU o CPU.** Es gratis, con licencia GPL-3.0, y funciona en Windows, macOS y Linux con PyTorch, NCNN, ONNX o TensorRT.",
    "quickAnswerTop": {
      "es": {
        "question": "¿chaiNNer ejecuta sus modelos de IA en local?",
        "answer": "Sí, según el proyecto: los modelos se ejecutan en tu propia CPU o GPU con PyTorch, NCNN, ONNX o TensorRT, y no se cita ningún servicio en la nube. En el primer arranque descarga su propio entorno de Python y los paquetes de los marcos que elijas. Puedes encadenar varios en un solo flujo y aplicarlo a una carpeta entera.",
        "bullets": [
          "GPL-3.0, gratis; instaladores para Windows, macOS y Linux.",
          "Rutas de GPU: NVIDIA con CUDA o TensorRT, AMD con NCNN o ROCm en Linux, Apple Silicon con MPS.",
          "Última versión leída: 0.26.1, publicada el 27 de octubre de 2026."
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
        "label": "Obtener chaiNNer",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-chainner"
      },
      {
        "label": "Instalación y GPU",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Configurar chaiNNer",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware y sistema",
        "anchor": "hardware"
      },
      {
        "label": "Modelos locales compatibles",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Errores habituales",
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
            "text": "chaiNNer es un editor de imágenes por nodos, gratuito y de código abierto, que encadena escalado con IA y otros pasos de imagen en flujos que se ejecutan en tu propio hardware."
          },
          {
            "type": "plain-terms",
            "text": "Montas en un lienzo una cadena de pasos: cargar una imagen, ejecutar un modelo de escalado, cambiar el tamaño, guardar. Al pulsar ejecutar, la cadena procesa una imagen o una carpeta entera."
          }
        ],
        "items": [
          "Licencia: GPL-3.0; el sitio web lo describe como gratuito y de código abierto.",
          "Marcos de inferencia: PyTorch (mediante el paquete Spandrel), NCNN, ONNX y TensorRT, cada uno con alternativa en CPU según el README.",
          "Los modelos los entrena la comunidad; el proyecto remite a OpenModelDB.",
          "El primer arranque descarga una versión aislada de Python y los paquetes de los marcos que elijas en el Dependency Manager.",
          "Última versión leída: 0.26.1, publicada el 27 de octubre de 2026; la página de descargas la marca como Alpha."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado chaiNNer en la práctica ni ha revisado su tráfico de red. Los datos salen de la web, el repositorio y las notas de versión."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir chaiNNer",
        "content": [
          "**Descarga el instalador para Windows, macOS o Linux desde el sitio del proyecto o desde GitHub Releases.** La página de descargas lista un instalador y un zip portátil para Windows, una imagen de disco para macOS y paquetes .deb, .rpm y zip portátil para Linux."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[chainner.app](https://chainner.app)"
          },
          {
            "Elemento": "Descarga de escritorio",
            "Enlace": "[Descarga de escritorio](https://chainner.app/download)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/chaiNNer-org/chaiNNer/releases)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/chaiNNer-org/chaiNNer)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://github.com/chaiNNer-org/chaiNNer/wiki)"
          }
        ],
        "note": "chaiNNer prepara su propio entorno de Python la primera vez que se abre. El README dice que macOS 10.x y anteriores y Windows 8.1 y anteriores no son compatibles."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "chaiNNer"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "chaiNNer": "0.26.1 (marcada como Alpha en la página de descargas)"
          },
          {
            "Atributo": "Publicada",
            "chaiNNer": "27 de octubre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "chaiNNer": "Último commit el 2 de noviembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "chaiNNer": "GPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "chaiNNer": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Precio",
            "chaiNNer": "Gratis (se aceptan donaciones)"
          },
          {
            "Atributo": "Autor",
            "chaiNNer": "chaiNNer-org (proyecto comunitario)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chainner",
        "title": "Qué hace chaiNNer",
        "content": [
          "**chaiNNer permite crear flujos de procesado de imágenes conectando nodos.** Cada nodo hace una sola cosa, como cargar una imagen, escalarla, cambiar su tamaño, quitar el fondo o guardarla. Según el sitio web, ha pasado de escalador con IA a editor de uso general con trabajo de color, mezcla, conversión de formatos y ejecuciones por lotes.",
          "El nodo Load Images procesa una carpeta y el nodo Load Video procesa los fotogramas de un vídeo. El README indica que dos nodos de iteración por lotes no se pueden usar en la misma cadena.",
          "Los nodos ONNX de eliminación de fondo citan los modelos u2net e isnet, y las arquitecturas de PyTorch vienen del paquete Spandrel que mantiene el proyecto."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Instalación, marcos y compatibilidad con GPU",
        "content": [
          "**Elige un marco de redes neuronales en el Dependency Manager antes de ejecutar un nodo de IA.** El README ofrece PyTorch, NCNN, ONNX y TensorRT; el resto de dependencias de Python se instalan solas.",
          "La compatibilidad con GPU depende del marco y del fabricante."
        ],
        "columns": [
          "Hardware",
          "Qué dice el proyecto"
        ],
        "rows": [
          {
            "Hardware": "GPU NVIDIA",
            "Qué dice el proyecto": "PyTorch (CUDA), ONNX y TensorRT; TensorRT descrito como el de mejor rendimiento en modelos compatibles"
          },
          {
            "Hardware": "GPU AMD",
            "Qué dice el proyecto": "NCNN en todas las plataformas; PyTorch con ROCm en Linux"
          },
          {
            "Hardware": "Apple Silicon",
            "Qué dice el proyecto": "PyTorch con MPS; ONNX solo con proveedor de CPU"
          },
          {
            "Hardware": "GPU Intel",
            "Qué dice el proyecto": "Inferencia con NCNN"
          },
          {
            "Hardware": "Solo CPU",
            "Qué dice el proyecto": "Todos los marcos tienen alternativa en CPU"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Configurar chaiNNer",
        "content": [
          "**Instala la aplicación, añade un framework y crea una cadena.**"
        ],
        "numberedItems": [
          "Descarga el instalador de la [página de descargas](https://chainner.app/download) o de [GitHub Releases](https://github.com/chaiNNer-org/chaiNNer/releases).",
          "Abre chaiNNer; en el primer arranque prepara su propio entorno de Python.",
          "Instala PyTorch, NCNN, ONNX o TensorRT en el Dependency Manager (arriba a la derecha).",
          "Descarga un modelo, por ejemplo de [OpenModelDB](https://openmodeldb.info/).",
          "Arrastra nodos, conéctalos y pulsa el botón verde de ejecutar."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware y sistema",
        "items": [
          "Windows 8.1 o anterior y macOS 10.x o anterior no son compatibles.",
          "Cada framework tiene respaldo en CPU; la GPU y su memoria limitan los modelos cómodos.",
          "Con NCNN elige la GPU correcta en ajustes; puede tomar la gráfica integrada."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales compatibles",
        "items": [
          "Los modelos de PyTorch usan el paquete Spandrel que mantiene el proyecto.",
          "NCNN y ONNX ejecutan modelos de superresolución; ONNX también quita fondos (u2net, isnet).",
          "TensorRT necesita modelos convertidos a motor y es para GPU NVIDIA.",
          "Hay modelos de la comunidad en OpenModelDB."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "items": [
          "**Escalado por lotes:** carga una carpeta, escala cada imagen y guarda.",
          "**Restaurar y redimensionar:** encadena un escalador con pasos de tamaño y color.",
          "**Quitar fondos:** usa los nodos ONNX de eliminación de fondo."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Ejecutar un nodo de IA sin framework:** instala uno antes en el Dependency Manager.",
          "**Salida negra con NCNN en GPU no NVIDIA:** fija a mano el tamaño de teselas, como sugiere el README.",
          "**Mezclar Load Images y Load Video:** esos dos nodos por lotes no van en una misma cadena.",
          "**Nodos de portapapeles en Linux:** instala xclip o wl-copy."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**chaiNNer no nombra ningún servicio en la nube: según el README, imágenes y modelos se procesan en tu equipo.** Las páginas de privacidad y condiciones de chainner.app no se encontraron el 22 de diciembre de 2026."
        ],
        "items": [
          "Según el README, las imágenes y los modelos se procesan en tu equipo con los marcos que instales.",
          "El primer arranque descarga una versión aislada de Python y el Dependency Manager descarga paquetes de los marcos desde internet.",
          "Los modelos no vienen incluidos; los descargas tú, por ejemplo desde OpenModelDB.",
          "El README avisa de que algunos usuarios de NCNN con GPU que no son NVIDIA obtienen resultados totalmente negros y sugiere fijar un valor de teselado (tiling).",
          "El proyecto acepta donaciones y enlaza un servidor de Discord para ayuda; no hay empresa ni dirección, así que no se muestra país de sede."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "chaiNNer frente a alternativas",
        "content": [
          "Estas herramientas de imagen también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "chaiNNer",
            "Elígela cuando": "Quieres un editor visual por nodos que encadene el escalado con otros pasos de imagen",
            "Precio": "Gratis; GPL-3.0"
          },
          {
            "Herramienta": "[Real-ESRGAN](/es/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Elígela cuando": "Quieres un escalador por línea de comandos y Python para fotos e imágenes anime",
            "Precio": "Gratis; BSD-3-Clause"
          },
          {
            "Herramienta": "[ComfyUI](/es/power-local-llm/comfyui-review)",
            "Elígela cuando": "Quieres un editor de flujos por nodos para generar imágenes con modelos de difusión",
            "Precio": "Gratis; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿chaiNNer es gratis?",
            "a": "Sí. El sitio web lo describe como gratuito y de código abierto, y el código es GPL-3.0. El proyecto acepta donaciones."
          },
          {
            "q": "¿Necesita conexión a internet?",
            "a": "Descarga su entorno de Python y los paquetes de los marcos al configurarlo, y los modelos los descargas tú."
          },
          {
            "q": "¿Qué GPU admite?",
            "a": "Según el README: NVIDIA con PyTorch, ONNX y TensorRT, AMD con NCNN (y ROCm en Linux), Apple Silicon con PyTorch MPS, Intel con NCNN y alternativa en CPU."
          },
          {
            "q": "¿Puede procesar vídeo?",
            "a": "El README menciona un nodo Load Video para procesar vídeo y dice que Load Images y Load Video no se pueden combinar en una misma cadena."
          },
          {
            "q": "¿Es seguro instalar chaiNNer?",
            "a": "El código es abierto bajo GPL-3.0 y los instaladores vienen de chainner.app o de los GitHub Releases del proyecto. No se encontró política de privacidad."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "chaiNNer encaja con quienes escalan o procesan imágenes por lotes con modelos de la comunidad en su propio hardware y prefieren un flujo visual a los scripts.",
          "Puntos a valorar: la página de descargas marca la versión como Alpha, la configuración depende del framework y la GPU adecuados y no se encontró página de privacidad."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio del proyecto](https://chainner.app) — funciones y descarga.",
          "[Página de descargas](https://chainner.app/download) — plataformas, archivos y notas de versión.",
          "[GitHub](https://github.com/chaiNNer-org/chaiNNer) — README, licencia y datos del paquete.",
          "[Versiones](https://github.com/chaiNNer-org/chaiNNer/releases) — 0.26.0 y 0.26.1.",
          "[OpenModelDB](https://openmodeldb.info/) — base de datos de modelos de la comunidad citada en el README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Imagen y vídeo con LLM locales: comparativa](/es/power-local-llm/local-llm-images-video-compared) — herramientas de imagen y vídeo lado a lado.",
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
    "heroImage": "/images/chainner-review-hero-fr.webp",
    "title": "chaiNNer : avis, enchaîner des upscalers IA sur votre GPU",
    "seoTitle": "chaiNNer : avis, éditeur à nœuds pour l’upscaling local",
    "intro": "chaiNNer est un éditeur de bureau gratuit et open source où l’on relie des nœuds pour former des pipelines de traitement d’images. Né comme outil d’upscaling par IA, il exécute des modèles avec PyTorch, NCNN, ONNX ou TensorRT sur votre propre matériel. Il fonctionne sous Windows, macOS et Linux. Cet article couvre l’installation, la prise en charge des GPU, la confidentialité et les limites.",
    "metaDescription": "Avis chaiNNer : éditeur à nœuds GPL-3.0 gratuit qui enchaîne des upscalers IA et traite des dossiers sur votre GPU ou CPU. Installation et sécurité.",
    "twitterDescription": "Avis chaiNNer : éditeur open source gratuit à nœuds pour l’upscaling IA local sur votre GPU ou CPU.",
    "audience": "Personnes qui agrandissent ou traitent des images par lots avec des modèles d’IA communautaires, préfèrent un pipeline visuel aux scripts et doivent connaître le matériel et l’installation requis.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chainner review",
    "targetKeywords": [
      "test chainner",
      "chainner upscaling ia",
      "traitement d’images par nœuds gui",
      "chainner pytorch ncnn onnx",
      "openmodeldb chainner"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**chaiNNer enchaîne des upscalers IA et d’autres traitements dans un pipeline visuel et l’applique à un dossier entier, sur votre propre GPU ou CPU.** Il est gratuit, sous licence GPL-3.0, et fonctionne sous Windows, macOS et Linux avec PyTorch, NCNN, ONNX ou TensorRT.",
    "quickAnswerTop": {
      "fr": {
        "question": "chaiNNer exécute-t-il ses modèles d’IA en local ?",
        "answer": "Oui, selon le projet : les modèles tournent sur votre propre CPU ou GPU via PyTorch, NCNN, ONNX ou TensorRT, et aucun service cloud n’est cité. Au premier démarrage, l’appli télécharge son propre environnement Python et les paquets des frameworks que vous choisissez. Vous pouvez en enchaîner plusieurs dans un même pipeline et l’appliquer à un dossier entier.",
        "bullets": [
          "GPL-3.0, gratuit ; installateurs pour Windows, macOS et Linux.",
          "Voies GPU : NVIDIA via CUDA ou TensorRT, AMD via NCNN ou ROCm sous Linux, Apple Silicon via MPS.",
          "Dernière version lue : 0.26.1, publiée le 27 octobre 2026."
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
        "label": "Obtenir chaiNNer",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-chainner"
      },
      {
        "label": "Installation et GPU",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Installer chaiNNer",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle et système",
        "anchor": "hardware"
      },
      {
        "label": "Modèles locaux pris en charge",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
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
            "text": "chaiNNer est un éditeur d’images à nœuds, gratuit et open source, qui enchaîne upscaling IA et autres étapes d’image en pipelines sur votre propre matériel."
          },
          {
            "type": "plain-terms",
            "text": "Vous construisez sur un plan de travail une chaîne d’étapes : charger une image, exécuter un modèle d’upscaling, redimensionner, enregistrer. En lançant l’exécution, la chaîne traite une image ou un dossier entier."
          }
        ],
        "items": [
          "Licence : GPL-3.0 ; le site le présente comme gratuit et open source.",
          "Frameworks d’inférence : PyTorch (via le paquet Spandrel), NCNN, ONNX et TensorRT, chacun avec un repli sur CPU selon le README.",
          "Les modèles sont entraînés par la communauté ; le projet renvoie vers OpenModelDB.",
          "Le premier démarrage télécharge une version isolée de Python et les paquets des frameworks choisis dans le Dependency Manager.",
          "Dernière version lue : 0.26.1, publiée le 27 octobre 2026 ; la page de téléchargement la qualifie d’Alpha."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé chaiNNer en pratique ni inspecté son trafic réseau. Les informations viennent du site, du dépôt et des notes de version."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir chaiNNer",
        "content": [
          "**Téléchargez l’installateur pour Windows, macOS ou Linux sur le site du projet ou sur GitHub Releases.** La page de téléchargement liste un installateur et un zip portable pour Windows, une image disque macOS et des paquets Linux .deb, .rpm et zip portable."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[chainner.app](https://chainner.app)"
          },
          {
            "Élément": "Téléchargement de bureau",
            "Lien": "[Téléchargement de bureau](https://chainner.app/download)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/chaiNNer-org/chaiNNer/releases)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/chaiNNer-org/chaiNNer)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://github.com/chaiNNer-org/chaiNNer/wiki)"
          }
        ],
        "note": "chaiNNer met en place son propre environnement Python à la première ouverture. Le README indique que macOS 10.x et antérieurs ainsi que Windows 8.1 et antérieurs ne sont pas pris en charge."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "chaiNNer"
        ],
        "rows": [
          {
            "Critère": "Version",
            "chaiNNer": "0.26.1 (qualifiée d’Alpha sur la page de téléchargement)"
          },
          {
            "Critère": "Publiée le",
            "chaiNNer": "27 octobre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "chaiNNer": "Dernier commit le 2 novembre 2026"
          },
          {
            "Critère": "Licence",
            "chaiNNer": "GPL-3.0"
          },
          {
            "Critère": "Plateforme",
            "chaiNNer": "Windows, macOS, Linux"
          },
          {
            "Critère": "Prix",
            "chaiNNer": "Gratuit (dons acceptés)"
          },
          {
            "Critère": "Auteur",
            "chaiNNer": "chaiNNer-org (projet communautaire)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chainner",
        "title": "Ce que fait chaiNNer",
        "content": [
          "**chaiNNer permet de construire des pipelines de traitement d’images en reliant des nœuds.** Chaque nœud fait une seule chose : charger une image, l’agrandir, la redimensionner, supprimer l’arrière-plan ou l’enregistrer. Selon le site, l’outil est passé d’upscaler IA à éditeur généraliste avec travail des couleurs, fusion, conversion de formats et exécutions par lots.",
          "Le nœud Load Images traite un dossier et le nœud Load Video traite les images d’une vidéo. Le README précise que deux nœuds d’itération par lots ne peuvent pas être utilisés dans la même chaîne.",
          "Les nœuds ONNX de suppression d’arrière-plan citent les modèles u2net et isnet, et les architectures PyTorch viennent du paquet Spandrel maintenu par le projet."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Installation, frameworks et prise en charge des GPU",
        "content": [
          "**Choisissez un framework de réseaux de neurones dans le Dependency Manager avant d’exécuter un nœud d’IA.** Le README propose PyTorch, NCNN, ONNX et TensorRT ; les autres dépendances Python s’installent automatiquement.",
          "La prise en charge des GPU dépend du framework et du fabricant."
        ],
        "columns": [
          "Matériel",
          "Selon le projet"
        ],
        "rows": [
          {
            "Matériel": "GPU NVIDIA",
            "Selon le projet": "PyTorch (CUDA), ONNX et TensorRT ; TensorRT décrit comme le plus performant sur les modèles pris en charge"
          },
          {
            "Matériel": "GPU AMD",
            "Selon le projet": "NCNN sur toutes les plateformes ; PyTorch via ROCm sous Linux"
          },
          {
            "Matériel": "Apple Silicon",
            "Selon le projet": "PyTorch avec MPS ; ONNX uniquement avec le fournisseur CPU"
          },
          {
            "Matériel": "GPU Intel",
            "Selon le projet": "Inférence NCNN"
          },
          {
            "Matériel": "CPU seul",
            "Selon le projet": "Chaque framework a un repli sur CPU"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer chaiNNer",
        "content": [
          "**Installez l’application, ajoutez un framework, puis créez une chaîne.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur depuis la [page de téléchargement](https://chainner.app/download) ou les [GitHub Releases](https://github.com/chaiNNer-org/chaiNNer/releases).",
          "Ouvrez chaiNNer ; au premier lancement il prépare son propre environnement Python.",
          "Installez PyTorch, NCNN, ONNX ou TensorRT dans le Dependency Manager (en haut à droite).",
          "Téléchargez un modèle, par exemple sur [OpenModelDB](https://openmodeldb.info/).",
          "Déposez des nœuds, reliez-les et appuyez sur le bouton vert d’exécution."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Configuration matérielle et système",
        "items": [
          "Windows 8.1 et antérieurs et macOS 10.x et antérieurs ne sont pas pris en charge.",
          "Chaque framework a un repli sur CPU ; le GPU et sa mémoire limitent les modèles confortables.",
          "Avec NCNN, choisissez le bon GPU dans les réglages ; il peut viser la puce intégrée."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux pris en charge",
        "items": [
          "Les modèles PyTorch passent par le paquet Spandrel maintenu par le projet.",
          "NCNN et ONNX exécutent des modèles de super-résolution ; ONNX aussi le détourage (u2net, isnet).",
          "TensorRT exige des modèles convertis en moteurs et concerne les GPU NVIDIA.",
          "Des modèles communautaires sont sur OpenModelDB."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "items": [
          "**Upscaling par lot :** chargez un dossier, agrandissez chaque image et enregistrez.",
          "**Restaurer et redimensionner :** enchaînez un upscaler avec des étapes de taille et de couleur.",
          "**Détourage :** utilisez les nœuds ONNX de suppression d’arrière-plan."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Lancer un nœud IA sans framework :** installez-en un d’abord dans le Dependency Manager.",
          "**Sortie noire avec NCNN sur GPU non NVIDIA :** fixez manuellement la taille des tuiles, selon le README.",
          "**Mélanger Load Images et Load Video :** ces deux nœuds de lot ne vont pas dans une même chaîne.",
          "**Nœuds presse-papiers sous Linux :** installez xclip ou wl-copy."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**chaiNNer ne cite aucun service cloud : selon le README, images et modèles sont traités sur votre machine.** Les pages confidentialité et conditions de chainner.app étaient introuvables le 22 décembre 2026."
        ],
        "items": [
          "Selon le README, les images et les modèles sont traités sur votre machine par les frameworks que vous installez.",
          "Le premier démarrage télécharge une version isolée de Python, et le Dependency Manager télécharge des paquets de frameworks depuis internet.",
          "Les modèles ne sont pas fournis ; vous les téléchargez vous-même, par exemple depuis OpenModelDB.",
          "Le README prévient que certains utilisateurs de NCNN avec des GPU non NVIDIA obtiennent des sorties entièrement noires et conseille de définir un découpage en tuiles (tiling).",
          "Le projet accepte les dons et indique un serveur Discord pour l’aide ; ni société ni adresse ne sont donnés, aucun pays de siège n’est donc affiché."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "chaiNNer face aux alternatives",
        "content": [
          "Ces outils d’image figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "chaiNNer",
            "À choisir si": "Vous voulez un éditeur visuel à nœuds qui enchaîne l’upscaling avec d’autres étapes d’image",
            "Prix": "Gratuit ; GPL-3.0"
          },
          {
            "Outil": "[Real-ESRGAN](/fr/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "À choisir si": "Vous voulez un upscaler en ligne de commande et Python pour photos et images d’animation",
            "Prix": "Gratuit ; BSD-3-Clause"
          },
          {
            "Outil": "[ComfyUI](/fr/power-local-llm/comfyui-review)",
            "À choisir si": "Vous voulez un éditeur de workflows à nœuds pour générer des images avec des modèles de diffusion",
            "Prix": "Gratuit ; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "chaiNNer est-il gratuit ?",
            "a": "Oui. Le site le présente comme gratuit et open source, et le code est sous GPL-3.0. Le projet accepte les dons."
          },
          {
            "q": "chaiNNer a-t-il besoin d’internet ?",
            "a": "Il télécharge son environnement Python et des paquets de frameworks à l’installation, et vous téléchargez les modèles vous-même."
          },
          {
            "q": "Quels GPU sont pris en charge ?",
            "a": "Selon le README : NVIDIA via PyTorch, ONNX et TensorRT, AMD via NCNN (et ROCm sous Linux), Apple Silicon via PyTorch MPS, Intel via NCNN, plus un repli sur CPU."
          },
          {
            "q": "Peut-il traiter des vidéos ?",
            "a": "Le README mentionne un nœud Load Video pour traiter des vidéos et précise que Load Images et Load Video ne peuvent pas être combinés dans une même chaîne."
          },
          {
            "q": "Peut-on installer chaiNNer sans risque ?",
            "a": "Le code est open source sous GPL-3.0 et les installateurs viennent de chainner.app ou des GitHub Releases du projet. Aucune politique de confidentialité n’a été trouvée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "chaiNNer convient aux personnes qui agrandissent ou traitent des images par lots avec des modèles communautaires sur leur propre matériel et préfèrent un pipeline visuel aux scripts.",
          "À mettre en balance : la page de téléchargement classe la version en Alpha, l’installation dépend du bon duo framework et GPU, et aucune page de confidentialité n’a été trouvée."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site du projet](https://chainner.app) — fonctionnalités et téléchargement.",
          "[Page de téléchargement](https://chainner.app/download) — plateformes, fichiers et notes de version.",
          "[GitHub](https://github.com/chaiNNer-org/chaiNNer) — README, licence et informations du paquet.",
          "[Versions](https://github.com/chaiNNer-org/chaiNNer/releases) — 0.26.0 et 0.26.1.",
          "[OpenModelDB](https://openmodeldb.info/) — base de modèles communautaires citée dans le README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Images et vidéo avec des LLM locaux : comparatif](/fr/power-local-llm/local-llm-images-video-compared) — outils d’image et de vidéo côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — plus d’outils d’IA locale."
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
    "heroImage": "/images/chainner-review-hero-ja.webp",
    "title": "chaiNNerレビュー：自分のGPUでAI拡大をつなぐ",
    "seoTitle": "chaiNNerレビュー：AI拡大のノード編集",
    "intro": "chaiNNerは、ノードをつないで画像処理のパイプラインを作る、無料のオープンソース・デスクトップエディターです。もとはAIアップスケーラーとして生まれ、PyTorch、NCNN、ONNX、TensorRT経由で自分のハードウェア上でモデルを動かします。Windows、macOS、Linuxに対応します。このレビューでは、セットアップ、GPU対応、プライバシー、制約を確認します。",
    "metaDescription": "chaiNNerレビュー：無料のGPL-3.0ノードエディター。AIアップスケーラーをつなぎ、フォルダーを自分のGPUやCPUで一括処理。導入と安全性も解説。",
    "twitterDescription": "chaiNNerレビュー：AIアップスケールを自分のGPUやCPUで動かせる無料のオープンソース・ノードエディターです。",
    "audience": "コミュニティ製のAIモデルで画像を拡大したり一括処理したりする人で、スクリプトより視覚的なパイプラインを好み、必要なハードウェアやセットアップを知りたい人。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chainner review",
    "targetKeywords": [
      "chainner レビュー",
      "chainner AI アップスケール",
      "ノードベース 画像処理 GUI",
      "chainner pytorch ncnn onnx",
      "openmodeldb chainner"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**chaiNNerは、AIアップスケーラーなどの処理を1本の視覚的なパイプラインにつなぎ、フォルダーごと自分のGPUやCPUで実行できます。** 無料でGPL-3.0、Windows・macOS・Linuxに対応し、PyTorch、NCNN、ONNX、TensorRTを使えます。",
    "quickAnswerTop": {
      "ja": {
        "question": "chaiNNerはAIモデルをローカルで動かしますか？",
        "answer": "プロジェクトによれば動かします。モデルはPyTorch、NCNN、ONNX、TensorRT経由で自分のCPUまたはGPU上で動作し、クラウドサービスの記載はありません。初回起動時に、専用のPython環境と選んだフレームワークのパッケージをダウンロードします。複数のモデルを1本のパイプラインにつなぎ、フォルダー全体に実行できます。",
        "bullets": [
          "GPL-3.0で無料。Windows、macOS、Linux用インストーラーあり。",
          "GPU経路：NVIDIAはCUDAまたはTensorRT、AMDはNCNN（Linuxではrocmも）、Apple SiliconはMPS。",
          "確認した最新リリース：2026年10月27日公開の0.26.1。"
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
        "label": "chaiNNerの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-chainner"
      },
      {
        "label": "設定とGPU",
        "anchor": "ai-and-limits"
      },
      {
        "label": "chaiNNerの導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェアとOS",
        "anchor": "hardware"
      },
      {
        "label": "対応ローカルモデル",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage"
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
            "text": "chaiNNerは、AIアップスケールなどの画像処理ステップを自分のハードウェア上でパイプラインとしてつなぐ、無料のオープンソース・ノードベース画像エディターです。"
          },
          {
            "type": "plain-terms",
            "text": "キャンバス上で、画像の読み込み、アップスケールモデルの実行、リサイズ、保存といったステップの鎖を作ります。実行すると、1枚の画像またはフォルダ全体を処理します。"
          }
        ],
        "items": [
          "ライセンスはGPL-3.0。Webサイトは無料のオープンソースとしています。",
          "推論フレームワークはPyTorch（Spandrelパッケージ経由）、NCNN、ONNX、TensorRT。READMEによればいずれもCPUにフォールバックできます。",
          "モデルはコミュニティが学習したもので、プロジェクトはOpenModelDBを案内しています。",
          "初回起動時に、独立したPython環境と、Dependency Managerで選んだフレームワークのパッケージをダウンロードします。",
          "確認した最新リリースは2026年10月27日公開の0.26.1で、ダウンロードページではAlphaと表示されています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはchaiNNerを実機で検証しておらず、通信も調べていません。情報は公式サイト、リポジトリ、リリースノートによります。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "chaiNNerを入手する",
        "content": [
          "**Windows、macOS、Linux用のインストーラーは、プロジェクトのWebサイトまたはGitHub Releasesからダウンロードできます。** ダウンロードページには、Windowsのインストーラーとポータブルzip、macOSのディスクイメージ、Linuxの.deb・.rpm・ポータブルzipが並んでいます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[chainner.app](https://chainner.app)"
          },
          {
            "項目": "デスクトップ版",
            "リンク": "[デスクトップ版](https://chainner.app/download)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/chaiNNer-org/chaiNNer/releases)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/chaiNNer-org/chaiNNer)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://github.com/chaiNNer-org/chaiNNer/wiki)"
          }
        ],
        "note": "chaiNNerは初回起動時に専用のPython環境を用意します。READMEによると、macOS 10.x以前とWindows 8.1以前は非対応です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "chaiNNer"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "chaiNNer": "0.26.1（ダウンロードページではAlpha表記）"
          },
          {
            "項目": "公開日",
            "chaiNNer": "2026年10月27日"
          },
          {
            "項目": "最終更新",
            "chaiNNer": "最終コミット 2026年11月2日"
          },
          {
            "項目": "ライセンス",
            "chaiNNer": "GPL-3.0"
          },
          {
            "項目": "プラットフォーム",
            "chaiNNer": "Windows、macOS、Linux"
          },
          {
            "項目": "価格",
            "chaiNNer": "無料（寄付可）"
          },
          {
            "項目": "作者",
            "chaiNNer": "chaiNNer-org（コミュニティプロジェクト）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chainner",
        "title": "chaiNNerでできること",
        "content": [
          "**chaiNNerでは、ノードをつないで画像処理のパイプラインを作ります。** 各ノードは、画像の読み込み、拡大、リサイズ、背景除去、保存など一つの処理を担当します。Webサイトによると、AIアップスケーラーから、色調整、ブレンド、形式変換、バッチ処理を備えた汎用エディターへと広がっています。",
          "Load Imagesノードはフォルダを、Load Videoノードは動画のフレームを処理します。READMEによると、バッチ反復を行うノードを2つ同じチェーンで使うことはできません。",
          "ONNXの背景除去ノードにはu2netとisnetが挙げられており、PyTorchのアーキテクチャはプロジェクトが管理するSpandrelパッケージで対応します。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "セットアップ、フレームワーク、GPU対応",
        "content": [
          "**AIノードを動かす前に、Dependency Managerでニューラルネットワークのフレームワークを選びます。** READMEはPyTorch、NCNN、ONNX、TensorRTを挙げており、そのほかのPython依存関係は自動でインストールされます。",
          "GPU対応はフレームワークとメーカーによって異なります。"
        ],
        "columns": [
          "ハードウェア",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "ハードウェア": "NVIDIA GPU",
            "プロジェクトの説明": "PyTorch（CUDA）、ONNX、TensorRT。TensorRTは対応モデルで最高性能と説明"
          },
          {
            "ハードウェア": "AMD GPU",
            "プロジェクトの説明": "全プラットフォームでNCNN。LinuxではROCm経由のPyTorch"
          },
          {
            "ハードウェア": "Apple Silicon",
            "プロジェクトの説明": "MPS対応のPyTorch。ONNXはCPUプロバイダーのみ"
          },
          {
            "ハードウェア": "Intel GPU",
            "プロジェクトの説明": "NCNN推論"
          },
          {
            "ハードウェア": "CPUのみ",
            "プロジェクトの説明": "すべてのフレームワークにCPUフォールバックあり"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "chaiNNerの導入手順",
        "content": [
          "**アプリを入れ、フレームワークを追加して、チェーンを作ります。**"
        ],
        "numberedItems": [
          "[ダウンロードページ](https://chainner.app/download)か[GitHubのリリース](https://github.com/chaiNNer-org/chaiNNer/releases)からインストーラーを入手します。",
          "chaiNNerを起動すると、初回に専用のPython環境を整えます。",
          "右上のDependency ManagerでPyTorch、NCNN、ONNX、TensorRTのいずれかを入れます。",
          "[OpenModelDB](https://openmodeldb.info/)などからモデルを入手します。",
          "ノードを置いてつなぎ、緑の実行ボタンを押します。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "必要なハードウェアとOS",
        "items": [
          "Windows 8.1以前とmacOS 10.x以前は非対応です。",
          "どのフレームワークもCPUで代替できます。快適に動くモデルはGPUとそのメモリ次第です。",
          "NCNNでは設定で使うGPUを選びます。内蔵グラフィックスになっている場合があります。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "対応ローカルモデル",
        "items": [
          "PyTorchのモデルは、プロジェクトが保守するSpandrelで動きます。",
          "NCNNとONNXは超解像モデル、ONNXは背景除去（u2net、isnet）にも対応します。",
          "TensorRTはエンジン形式への変換が必要で、NVIDIAのGPU向けです。",
          "コミュニティのモデルはOpenModelDBにあります。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用例",
        "items": [
          "**一括アップスケール：** 画像フォルダーを読み込み、順に拡大して保存します。",
          "**復元とリサイズ：** アップスケーラーにサイズや色の処理をつなぎます。",
          "**背景除去：** ONNXの背景除去ノードを使います。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**フレームワークなしでAIノードを実行：** 先にDependency Managerで入れます。",
          "**NVIDIA以外のGPUでNCNNの出力が黒い：** READMEのとおり、タイルサイズを手動で設定します。",
          "**Load ImagesとLoad Videoの併用：** この2つの一括ノードは同じチェーンに置けません。",
          "**Linuxのクリップボードノード：** xclipかwl-copyを入れます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**chaiNNerはクラウドサービスを挙げていません。READMEによると画像とモデルは手元で処理されます。** chainner.appのプライバシーと利用規約のページは2026年12月22日時点で見つかりませんでした。"
        ],
        "items": [
          "READMEによると、画像とモデルは自分のPC上で、インストールしたフレームワークによって処理されます。",
          "初回起動時に独立したPython環境をダウンロードし、Dependency Managerはインターネットからフレームワークのパッケージを取得します。",
          "モデルは同梱されておらず、OpenModelDBなどから自分でダウンロードします。",
          "READMEは、NVIDIA以外のGPUでNCNNを使うと出力が真っ黒になる場合があると警告し、タイリング量の設定を勧めています。",
          "プロジェクトは寄付を受け付け、サポート用のDiscordサーバーを案内しています。会社や住所の記載はないため、本社所在国は表示していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "chaiNNerと他のツールの比較",
        "content": [
          "ディレクトリには次の画像ツールもあります。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "chaiNNer",
            "こんなときに": "アップスケールとほかの画像処理をつなぐ視覚的なノードエディターがほしいとき",
            "価格": "無料、GPL-3.0"
          },
          {
            "ツール": "[Real-ESRGAN](/ja/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "こんなときに": "写真やアニメ画像向けのコマンドライン／Pythonのアップスケーラーがほしいとき",
            "価格": "無料、BSD-3-Clause"
          },
          {
            "ツール": "[ComfyUI](/ja/power-local-llm/comfyui-review)",
            "こんなときに": "拡散モデルで画像を生成するノード型ワークフローエディターがほしいとき",
            "価格": "無料、GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "chaiNNerは無料ですか？",
            "a": "はい。Webサイトは無料のオープンソースとしており、コードはGPL-3.0です。プロジェクトは寄付を受け付けています。"
          },
          {
            "q": "インターネット接続は必要ですか？",
            "a": "セットアップ時にPython環境とフレームワークのパッケージをダウンロードし、モデルは自分でダウンロードします。"
          },
          {
            "q": "対応GPUは？",
            "a": "READMEによると、NVIDIAはPyTorch・ONNX・TensorRT、AMDはNCNN（LinuxではROCmも）、Apple SiliconはPyTorch MPS、IntelはNCNN、さらにCPUフォールバックがあります。"
          },
          {
            "q": "動画も処理できますか？",
            "a": "READMEには動画処理用のLoad Videoノードがあり、Load ImagesとLoad Videoは同じチェーンで併用できないとあります。"
          },
          {
            "q": "chaiNNerは安全にインストールできますか？",
            "a": "コードはGPL-3.0で公開され、インストーラーはchainner.appかプロジェクトのGitHubリリースから入手できます。プライバシーポリシーは見つかりませんでした。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "chaiNNerは、コミュニティ製モデルで画像を自分のハードウェア上で拡大・一括処理したく、スクリプトより視覚的なパイプラインを好む人に向いています。",
          "検討する点：ダウンロードページはAlpha版と表示し、導入は適切なフレームワークとGPUに左右され、プライバシーのページは見つかりませんでした。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[プロジェクトのWebサイト](https://chainner.app) — 機能とダウンロード。",
          "[ダウンロードページ](https://chainner.app/download) — 対応環境、ファイル、リリースノート。",
          "[GitHub](https://github.com/chaiNNer-org/chaiNNer) — README、ライセンス、パッケージ情報。",
          "[Releases](https://github.com/chaiNNer-org/chaiNNer/releases) — バージョン0.26.0と0.26.1。",
          "[OpenModelDB](https://openmodeldb.info/) — READMEで紹介されているコミュニティのモデルデータベース。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLMの画像・動画ツール比較](/ja/power-local-llm/local-llm-images-video-compared) — 画像・動画ツールを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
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
    "heroImage": "/images/chainner-review-hero-zh.webp",
    "title": "chaiNNer评测：在自己的显卡上串联AI放大",
    "seoTitle": "chaiNNer评测：本地AI放大节点编辑器",
    "intro": "chaiNNer 是一款免费的开源桌面编辑器，把节点连接起来即可搭建图像处理流程。它最初是 AI 放大工具，通过 PyTorch、NCNN、ONNX 或 TensorRT 在你自己的硬件上运行模型，支持 Windows、macOS 和 Linux。本评测涵盖安装、GPU 支持、隐私和限制。",
    "metaDescription": "chaiNNer评测：免费GPL-3.0节点编辑器，可串联AI放大模型，在自己的显卡或CPU上批量处理整个文件夹。含安装步骤与安全性说明。",
    "twitterDescription": "chaiNNer评测：在自己的显卡或CPU上运行AI放大的免费开源节点编辑器。",
    "audience": "用社区 AI 模型放大或批量处理图片、想用可视化流程代替脚本、需要了解硬件和安装要求的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chainner review",
    "targetKeywords": [
      "chainner 评测",
      "chainner AI 放大",
      "节点式图像处理 GUI",
      "chainner pytorch ncnn onnx",
      "openmodeldb chainner"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**chaiNNer 可以把 AI 放大等图像步骤串成一条可视化流程，在你自己的显卡或 CPU 上处理整个文件夹。** 它免费、采用 GPL-3.0，支持 Windows、macOS 和 Linux，以及 PyTorch、NCNN、ONNX、TensorRT。",
    "quickAnswerTop": {
      "zh": {
        "question": "chaiNNer 在本地运行 AI 模型吗？",
        "answer": "据项目介绍是的：模型通过 PyTorch、NCNN、ONNX 或 TensorRT 在你自己的 CPU 或 GPU 上运行，没有提到任何云服务。首次启动时，它会下载自带的 Python 环境和你选择的框架软件包。可以把多个模型串成一条流程，处理整个文件夹。",
        "bullets": [
          "GPL-3.0，免费；提供 Windows、macOS、Linux 安装包。",
          "GPU 路径：NVIDIA 用 CUDA 或 TensorRT，AMD 用 NCNN（Linux 上还可用 ROCm），Apple Silicon 用 MPS。",
          "已查看的最新版本：0.26.1，发布于 2026 年 10 月 27 日。"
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
        "label": "获取 chaiNNer",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-chainner"
      },
      {
        "label": "安装与 GPU",
        "anchor": "ai-and-limits"
      },
      {
        "label": "安装 chaiNNer",
        "anchor": "setup"
      },
      {
        "label": "硬件与系统要求",
        "anchor": "hardware"
      },
      {
        "label": "支持的本地模型",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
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
            "text": "chaiNNer 是一款免费开源的节点式图像编辑器，可在你自己的硬件上把 AI 放大等图像处理步骤串成流程。"
          },
          {
            "type": "plain-terms",
            "text": "你在画布上搭一条步骤链：载入图片、运行放大模型、调整尺寸、保存。点击运行后，这条链会处理一张图片或整个文件夹。"
          }
        ],
        "items": [
          "许可证：GPL-3.0；网站称其免费且开源。",
          "推理框架：PyTorch（通过 Spandrel 包）、NCNN、ONNX 和 TensorRT；据 README，每种框架都可回退到 CPU。",
          "模型由社区训练，项目指向 OpenModelDB。",
          "首次启动会下载独立的 Python 环境，以及你在 Dependency Manager 中选择的框架软件包。",
          "已查看的最新版本为 2026 年 10 月 27 日发布的 0.26.1，下载页面将其标为 Alpha。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 chaiNNer 做实机测试，也未检查其网络流量。信息来自官网、代码仓库和版本说明。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 chaiNNer",
        "content": [
          "**可从项目网站或 GitHub Releases 下载 Windows、macOS 或 Linux 安装包。** 下载页面列出 Windows 安装程序和便携版 zip、macOS 磁盘映像，以及 Linux 的 .deb、.rpm 和便携版 zip。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[chainner.app](https://chainner.app)"
          },
          {
            "项目": "桌面版下载",
            "链接": "[桌面版下载](https://chainner.app/download)"
          },
          {
            "项目": "发布版本",
            "链接": "[发布版本](https://github.com/chaiNNer-org/chaiNNer/releases)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/chaiNNer-org/chaiNNer)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://github.com/chaiNNer-org/chaiNNer/wiki)"
          }
        ],
        "note": "chaiNNer 首次打开时会搭建自己的 Python 环境。README 称不支持 macOS 10.x 及更早版本，也不支持 Windows 8.1 及更早版本。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "chaiNNer"
        ],
        "rows": [
          {
            "项目": "版本",
            "chaiNNer": "0.26.1（下载页面标为 Alpha）"
          },
          {
            "项目": "发布日期",
            "chaiNNer": "2026 年 10 月 27 日"
          },
          {
            "项目": "最近更新",
            "chaiNNer": "最后一次提交：2026 年 11 月 2 日"
          },
          {
            "项目": "许可证",
            "chaiNNer": "GPL-3.0"
          },
          {
            "项目": "平台",
            "chaiNNer": "Windows、macOS、Linux"
          },
          {
            "项目": "价格",
            "chaiNNer": "免费（接受捐赠）"
          },
          {
            "项目": "作者",
            "chaiNNer": "chaiNNer-org（社区项目）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chainner",
        "title": "chaiNNer 能做什么",
        "content": [
          "**chaiNNer 让你通过连接节点来搭建图像处理流程。** 每个节点只做一件事，例如载入图片、放大、调整尺寸、去除背景或保存。据网站介绍，它已从 AI 放大工具扩展为通用编辑器，涵盖调色、混合、格式转换和批处理。",
          "Load Images 节点处理整个文件夹，Load Video 节点处理视频帧。README 指出，两个批量迭代节点不能用在同一条链里。",
          "ONNX 抠除背景节点列出了 u2net 和 isnet 模型，PyTorch 架构则由项目维护的 Spandrel 包提供支持。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "安装、框架与 GPU 支持",
        "content": [
          "**运行 AI 节点之前，需要先在 Dependency Manager 中选好神经网络框架。** README 提供 PyTorch、NCNN、ONNX 和 TensorRT；其他 Python 依赖会自动安装。",
          "GPU 支持取决于框架和厂商。"
        ],
        "columns": [
          "硬件",
          "项目的说法"
        ],
        "rows": [
          {
            "硬件": "NVIDIA GPU",
            "项目的说法": "PyTorch（CUDA）、ONNX 和 TensorRT；TensorRT 被描述为在受支持模型上性能最佳"
          },
          {
            "硬件": "AMD GPU",
            "项目的说法": "所有平台可用 NCNN；Linux 上可经 ROCm 使用 PyTorch"
          },
          {
            "硬件": "Apple Silicon",
            "项目的说法": "PyTorch 配合 MPS；ONNX 仅支持 CPU 提供程序"
          },
          {
            "硬件": "Intel GPU",
            "项目的说法": "NCNN 推理"
          },
          {
            "硬件": "仅 CPU",
            "项目的说法": "每种框架都有 CPU 回退"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "安装 chaiNNer",
        "content": [
          "**安装应用，添加框架，然后搭建节点链。**"
        ],
        "numberedItems": [
          "从[下载页](https://chainner.app/download)或 [GitHub Releases](https://github.com/chaiNNer-org/chaiNNer/releases) 下载安装包。",
          "打开 chaiNNer，首次启动会准备自带的 Python 环境。",
          "在右上角的 Dependency Manager 安装 PyTorch、NCNN、ONNX 或 TensorRT。",
          "下载模型，例如从 [OpenModelDB](https://openmodeldb.info/)。",
          "把节点拖到画布上连接，点击绿色运行按钮。"
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "硬件与系统要求",
        "items": [
          "不支持 Windows 8.1 及更早版本，以及 macOS 10.x 及更早版本。",
          "各框架都有 CPU 回退；能否流畅运行取决于显卡及显存。",
          "使用 NCNN 时请在设置中选对显卡，它可能默认用核显。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "支持的本地模型",
        "items": [
          "PyTorch 模型通过项目维护的 Spandrel 运行。",
          "NCNN 和 ONNX 运行超分辨率模型；ONNX 还支持抠除背景（u2net、isnet）。",
          "TensorRT 需要把模型转换为引擎文件，适用于 NVIDIA 显卡。",
          "社区模型可在 OpenModelDB 查找。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "items": [
          "**批量放大：** 读取一个文件夹，逐张放大并保存。",
          "**修复与缩放：** 把放大模型与尺寸、色彩步骤串联。",
          "**抠除背景：** 使用 ONNX 背景去除节点。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**没有框架就运行AI节点：** 先在 Dependency Manager 中安装。",
          "**非NVIDIA显卡用NCNN输出全黑：** 按 README 手动设置分块大小。",
          "**混用 Load Images 和 Load Video：** 两个批处理节点不能放在同一条链中。",
          "**Linux 剪贴板节点：** 需安装 xclip 或 wl-copy。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**chaiNNer 未提及任何云服务：据 README，图片和模型在本机处理。** 2026年12月22日时 chainner.app 的隐私与条款页面无法找到。"
        ],
        "items": [
          "据 README，图片和模型在你的电脑上通过你安装的框架处理。",
          "首次启动会下载独立的 Python 环境，Dependency Manager 会从互联网下载框架软件包。",
          "模型不随软件提供，需要你自己下载，例如从 OpenModelDB。",
          "README 提醒，部分使用非 NVIDIA 显卡的 NCNN 用户会得到全黑输出，并建议设置分块（tiling）数量。",
          "项目接受捐赠，并提供 Discord 服务器求助；没有公司或地址信息，因此不显示总部所在国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "chaiNNer 与其他工具对比",
        "content": [
          "目录中还有下面这些图像工具。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "chaiNNer",
            "适合选它的情况": "想要可视化的节点编辑器，把放大与其他图像步骤串起来",
            "价格": "免费；GPL-3.0"
          },
          {
            "工具": "[Real-ESRGAN](/zh/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "适合选它的情况": "想要用于照片和动漫图片的命令行与 Python 放大工具",
            "价格": "免费；BSD-3-Clause"
          },
          {
            "工具": "[ComfyUI](/zh/power-local-llm/comfyui-review)",
            "适合选它的情况": "想要用扩散模型生成图像的节点式工作流编辑器",
            "价格": "免费；GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "chaiNNer 免费吗？",
            "a": "免费。网站称其免费且开源，代码采用 GPL-3.0，项目接受捐赠。"
          },
          {
            "q": "chaiNNer 需要联网吗？",
            "a": "安装时会下载 Python 环境和框架软件包，模型需自行下载。"
          },
          {
            "q": "支持哪些 GPU？",
            "a": "据 README：NVIDIA 通过 PyTorch、ONNX 和 TensorRT，AMD 通过 NCNN（Linux 上还可用 ROCm），Apple Silicon 通过 PyTorch MPS，Intel 通过 NCNN，另有 CPU 回退。"
          },
          {
            "q": "能处理视频吗？",
            "a": "README 提到用于处理视频的 Load Video 节点，并说明 Load Images 和 Load Video 不能用在同一条链里。"
          },
          {
            "q": "安装 chaiNNer 安全吗？",
            "a": "代码以 GPL-3.0 开源，安装包来自 chainner.app 或项目的 GitHub Releases。未找到隐私政策。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "chaiNNer 适合想用社区模型在自己硬件上放大或批量处理图片，并且更喜欢可视化流程而非脚本的用户。",
          "需要权衡：下载页把版本标为 Alpha；安装取决于合适的框架和显卡组合；未找到隐私页面。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[项目网站](https://chainner.app) — 功能与下载。",
          "[下载页面](https://chainner.app/download) — 平台、文件和发行说明。",
          "[GitHub](https://github.com/chaiNNer-org/chaiNNer) — README、许可证和软件包信息。",
          "[Releases](https://github.com/chaiNNer-org/chaiNNer/releases) — 0.26.0 和 0.26.1 版本。",
          "[OpenModelDB](https://openmodeldb.info/) — README 中提到的社区模型库。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 LLM 图像与视频工具对比](/zh/power-local-llm/local-llm-images-video-compared) — 图像和视频工具并排比较。",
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
    "heroImage": "/images/chainner-review-hero-pt.webp",
    "title": "chaiNNer: análise, encadeie upscalers de IA na sua GPU",
    "seoTitle": "chaiNNer: análise, editor por nós para upscaling local",
    "intro": "O chaiNNer é um editor de desktop gratuito e de código aberto em que você conecta nós para montar fluxos de processamento de imagens. Nasceu como ampliador com IA e executa modelos com PyTorch, NCNN, ONNX ou TensorRT no seu próprio hardware. Funciona no Windows, macOS e Linux. Esta análise cobre instalação, suporte a GPU, privacidade e limites.",
    "metaDescription": "Análise do chaiNNer: editor por nós GPL-3.0 grátis que encadeia upscalers de IA e processa pastas na sua GPU ou CPU. Instalação e segurança.",
    "twitterDescription": "Análise do chaiNNer: editor gratuito e aberto por nós para ampliar com IA na sua própria GPU ou CPU.",
    "audience": "Pessoas que ampliam ou processam imagens em lote com modelos de IA da comunidade, preferem um fluxo visual a scripts e precisam saber os requisitos de hardware e instalação.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chainner review",
    "targetKeywords": [
      "análise chainner",
      "chainner ampliação com ia",
      "processamento de imagens por nós gui",
      "chainner pytorch ncnn onnx",
      "openmodeldb chainner"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Com o chaiNNer você encadeia upscalers de IA e outras etapas num fluxo visual e aplica a uma pasta inteira, na sua própria GPU ou CPU.** É grátis, sob licença GPL-3.0, e roda em Windows, macOS e Linux com PyTorch, NCNN, ONNX ou TensorRT.",
    "quickAnswerTop": {
      "pt": {
        "question": "O chaiNNer executa seus modelos de IA localmente?",
        "answer": "Sim, segundo o projeto: os modelos rodam na sua própria CPU ou GPU via PyTorch, NCNN, ONNX ou TensorRT, e nenhum serviço na nuvem é citado. Na primeira abertura, ele baixa seu próprio ambiente Python e os pacotes dos frameworks que você escolher. Dá para encadear vários num só fluxo e aplicá-lo a uma pasta inteira.",
        "bullets": [
          "GPL-3.0, grátis; instaladores para Windows, macOS e Linux.",
          "Caminhos de GPU: NVIDIA com CUDA ou TensorRT, AMD com NCNN ou ROCm no Linux, Apple Silicon com MPS.",
          "Última versão lida: 0.26.1, publicada em 27 de outubro de 2026."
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
        "label": "Obter o chaiNNer",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-chainner"
      },
      {
        "label": "Instalação e GPU",
        "anchor": "ai-and-limits"
      },
      {
        "label": "Configurar o chaiNNer",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware e sistema",
        "anchor": "hardware"
      },
      {
        "label": "Modelos locais compatíveis",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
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
            "text": "O chaiNNer é um editor de imagens por nós, gratuito e de código aberto, que encadeia ampliação com IA e outras etapas de imagem em fluxos no seu próprio hardware."
          },
          {
            "type": "plain-terms",
            "text": "Você monta numa tela uma cadeia de etapas: carregar uma imagem, executar um modelo de ampliação, redimensionar, salvar. Ao executar, a cadeia processa uma imagem ou uma pasta inteira."
          }
        ],
        "items": [
          "Licença: GPL-3.0; o site o descreve como gratuito e de código aberto.",
          "Frameworks de inferência: PyTorch (pelo pacote Spandrel), NCNN, ONNX e TensorRT, cada um com alternativa em CPU segundo o README.",
          "Os modelos são treinados pela comunidade; o projeto indica o OpenModelDB.",
          "A primeira abertura baixa um Python isolado e os pacotes dos frameworks escolhidos no Dependency Manager.",
          "Última versão lida: 0.26.1, publicada em 27 de outubro de 2026; a página de download a marca como Alpha."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o chaiNNer na prática nem inspecionou o tráfego de rede. As informações vêm do site, do repositório e das notas de versão."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o chaiNNer",
        "content": [
          "**Baixe o instalador para Windows, macOS ou Linux no site do projeto ou no GitHub Releases.** A página de download lista um instalador e um zip portátil para Windows, uma imagem de disco para macOS e pacotes .deb, .rpm e zip portátil para Linux."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[chainner.app](https://chainner.app)"
          },
          {
            "Item": "Download para desktop",
            "Link": "[Download para desktop](https://chainner.app/download)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/chaiNNer-org/chaiNNer/releases)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/chaiNNer-org/chaiNNer)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://github.com/chaiNNer-org/chaiNNer/wiki)"
          }
        ],
        "note": "O chaiNNer prepara seu próprio ambiente Python na primeira vez que é aberto. O README diz que macOS 10.x e anteriores e Windows 8.1 e anteriores não são suportados."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "chaiNNer"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "chaiNNer": "0.26.1 (marcada como Alpha na página de download)"
          },
          {
            "Atributo": "Publicada em",
            "chaiNNer": "27 de outubro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "chaiNNer": "Último commit em 2 de novembro de 2026"
          },
          {
            "Atributo": "Licença",
            "chaiNNer": "GPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "chaiNNer": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Preço",
            "chaiNNer": "Grátis (aceita doações)"
          },
          {
            "Atributo": "Autor",
            "chaiNNer": "chaiNNer-org (projeto comunitário)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chainner",
        "title": "O que o chaiNNer faz",
        "content": [
          "**O chaiNNer permite montar fluxos de processamento de imagens conectando nós.** Cada nó faz uma só coisa, como carregar uma imagem, ampliar, redimensionar, remover o fundo ou salvar. Segundo o site, ele passou de ampliador com IA a editor de uso geral, com trabalho de cor, mesclagem, conversão de formatos e execuções em lote.",
          "O nó Load Images processa uma pasta e o nó Load Video processa os quadros de um vídeo. O README observa que dois nós de iteração em lote não podem ser usados na mesma cadeia.",
          "Os nós ONNX de remoção de fundo citam os modelos u2net e isnet, e as arquiteturas do PyTorch vêm do pacote Spandrel, mantido pelo projeto."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "Instalação, frameworks e suporte a GPU",
        "content": [
          "**Escolha um framework de redes neurais no Dependency Manager antes de executar um nó de IA.** O README oferece PyTorch, NCNN, ONNX e TensorRT; as demais dependências do Python são instaladas automaticamente.",
          "O suporte a GPU depende do framework e do fabricante."
        ],
        "columns": [
          "Hardware",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Hardware": "GPUs NVIDIA",
            "O que o projeto diz": "PyTorch (CUDA), ONNX e TensorRT; TensorRT descrito como o de melhor desempenho em modelos compatíveis"
          },
          {
            "Hardware": "GPUs AMD",
            "O que o projeto diz": "NCNN em todas as plataformas; PyTorch via ROCm no Linux"
          },
          {
            "Hardware": "Apple Silicon",
            "O que o projeto diz": "PyTorch com MPS; ONNX só com provedor de CPU"
          },
          {
            "Hardware": "GPUs Intel",
            "O que o projeto diz": "Inferência com NCNN"
          },
          {
            "Hardware": "Só CPU",
            "O que o projeto diz": "Todos os frameworks têm alternativa em CPU"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Configurar o chaiNNer",
        "content": [
          "**Instale o aplicativo, adicione um framework e monte uma cadeia.**"
        ],
        "numberedItems": [
          "Baixe o instalador na [página de download](https://chainner.app/download) ou no [GitHub Releases](https://github.com/chaiNNer-org/chaiNNer/releases).",
          "Abra o chaiNNer; no primeiro início ele prepara o próprio ambiente Python.",
          "Instale PyTorch, NCNN, ONNX ou TensorRT no Dependency Manager (canto superior direito).",
          "Baixe um modelo, por exemplo no [OpenModelDB](https://openmodeldb.info/).",
          "Arraste nós, conecte-os e aperte o botão verde de executar."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware e sistema",
        "items": [
          "Windows 8.1 ou anterior e macOS 10.x ou anterior não são suportados.",
          "Todo framework tem alternativa em CPU; a GPU e sua memória limitam os modelos confortáveis.",
          "Com NCNN, escolha a GPU certa nas configurações; ele pode usar o vídeo integrado."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais compatíveis",
        "items": [
          "Modelos PyTorch usam o pacote Spandrel mantido pelo projeto.",
          "NCNN e ONNX rodam modelos de super-resolução; ONNX também remove fundos (u2net, isnet).",
          "O TensorRT exige modelos convertidos em engine e é para GPUs NVIDIA.",
          "Há modelos da comunidade no OpenModelDB."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "items": [
          "**Upscaling em lote:** carregue uma pasta, amplie cada imagem e salve.",
          "**Restaurar e redimensionar:** encadeie um upscaler com etapas de tamanho e cor.",
          "**Remover fundos:** use os nós ONNX de remoção de fundo."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Rodar um nó de IA sem framework:** instale um antes no Dependency Manager.",
          "**Saída preta com NCNN em GPU não NVIDIA:** defina o tamanho dos blocos manualmente, como sugere o README.",
          "**Misturar Load Images e Load Video:** esses dois nós de lote não cabem na mesma cadeia.",
          "**Nós de área de transferência no Linux:** instale xclip ou wl-copy."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O chaiNNer não cita nenhum serviço de nuvem: segundo o README, imagens e modelos são processados no seu computador.** As páginas de privacidade e termos do chainner.app não foram encontradas em 22 de dezembro de 2026."
        ],
        "items": [
          "Segundo o README, imagens e modelos são processados na sua máquina pelos frameworks que você instala.",
          "A primeira abertura baixa um Python isolado, e o Dependency Manager baixa pacotes de frameworks da internet.",
          "Os modelos não vêm incluídos; você os baixa por conta própria, por exemplo do OpenModelDB.",
          "O README avisa que alguns usuários de NCNN com GPUs que não são NVIDIA obtêm saídas totalmente pretas e sugere definir um valor de tiling.",
          "O projeto aceita doações e indica um servidor de Discord para ajuda; não há empresa nem endereço, então nenhum país de sede é exibido."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "chaiNNer x alternativas",
        "content": [
          "Estas ferramentas de imagem também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "chaiNNer",
            "Escolha quando": "Você quer um editor visual por nós que encadeie a ampliação com outras etapas de imagem",
            "Preço": "Grátis; GPL-3.0"
          },
          {
            "Ferramenta": "[Real-ESRGAN](/pt/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "Escolha quando": "Você quer um ampliador de linha de comando e Python para fotos e imagens de anime",
            "Preço": "Grátis; BSD-3-Clause"
          },
          {
            "Ferramenta": "[ComfyUI](/pt/power-local-llm/comfyui-review)",
            "Escolha quando": "Você quer um editor de fluxos por nós para gerar imagens com modelos de difusão",
            "Preço": "Grátis; GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O chaiNNer é gratuito?",
            "a": "Sim. O site o descreve como gratuito e de código aberto, e o código é GPL-3.0. O projeto aceita doações."
          },
          {
            "q": "O chaiNNer precisa de internet?",
            "a": "Ele baixa o ambiente Python e os pacotes dos frameworks na configuração, e você baixa os modelos."
          },
          {
            "q": "Quais GPUs ele suporta?",
            "a": "Segundo o README: NVIDIA via PyTorch, ONNX e TensorRT, AMD via NCNN (e ROCm no Linux), Apple Silicon via PyTorch MPS, Intel via NCNN, além de alternativa em CPU."
          },
          {
            "q": "Ele processa vídeo?",
            "a": "O README menciona um nó Load Video para vídeo e diz que Load Images e Load Video não podem ser combinados na mesma cadeia."
          },
          {
            "q": "É seguro instalar o chaiNNer?",
            "a": "O código é aberto sob GPL-3.0 e os instaladores vêm do chainner.app ou dos GitHub Releases do projeto. Não se achou política de privacidade."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O chaiNNer serve a quem amplia ou processa imagens em lote com modelos da comunidade no próprio hardware e prefere um fluxo visual a scripts.",
          "Pontos a pesar: a página de download marca a versão como Alpha, a configuração depende do framework e da GPU certos e não se achou página de privacidade."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do projeto](https://chainner.app) — recursos e download.",
          "[Página de download](https://chainner.app/download) — plataformas, arquivos e notas de versão.",
          "[GitHub](https://github.com/chaiNNer-org/chaiNNer) — README, licença e dados do pacote.",
          "[Releases](https://github.com/chaiNNer-org/chaiNNer/releases) — versões 0.26.0 e 0.26.1.",
          "[OpenModelDB](https://openmodeldb.info/) — base de modelos da comunidade citada no README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Imagem e vídeo com LLMs locais: comparativo](/pt/power-local-llm/local-llm-images-video-compared) — ferramentas de imagem e vídeo lado a lado.",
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
    "heroImage": "/images/chainner-review-hero-ar.webp",
    "title": "مراجعة chaiNNer: سلسل محسّنات الدقة على بطاقتك",
    "seoTitle": "مراجعة chaiNNer: محرر عُقد لتكبير الصور محليًا",
    "intro": "chaiNNer محرّر مكتبي مجاني ومفتوح المصدر تربط فيه العُقد لبناء مسارات معالجة الصور. بدأ أداةَ تكبير بالذكاء الاصطناعي ويشغّل النماذج عبر PyTorch أو NCNN أو ONNX أو TensorRT على عتادك أنت. يعمل على Windows وmacOS وLinux. تغطي المراجعة الإعداد ودعم وحدات GPU والخصوصية والحدود.",
    "metaDescription": "مراجعة chaiNNer: محرر عُقد مجاني (GPL-3.0) يربط محسّنات الدقة ويعالج مجلدات كاملة على GPU أو CPU لديك. خطوات الإعداد ومعلومات السلامة.",
    "twitterDescription": "مراجعة chaiNNer: محرر عُقد مجاني مفتوح المصدر لتكبير الصور بالذكاء الاصطناعي على GPU أو CPU لديك.",
    "audience": "من يكبّرون الصور أو يعالجونها بالدفعات بنماذج ذكاء اصطناعي من المجتمع، ويفضّلون مسارًا مرئيًا على السكربتات، ويحتاجون إلى معرفة متطلبات العتاد والإعداد.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chainner review",
    "targetKeywords": [
      "مراجعة chainner",
      "chainner تكبير بالذكاء الاصطناعي",
      "معالجة صور بالعُقد GUI",
      "chainner pytorch ncnn onnx",
      "openmodeldb chainner"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يتيح لك chaiNNer ربط محسّنات الدقة وخطوات الصور الأخرى في مسار مرئي وتطبيقه على مجلد كامل، على GPU أو CPU لديك.** وهو مجاني برخصة GPL-3.0 ويعمل على Windows وmacOS وLinux مع PyTorch وNCNN وONNX وTensorRT.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل chaiNNer نماذج الذكاء الاصطناعي محليًا؟",
        "answer": "نعم بحسب المشروع: تعمل النماذج على وحدة CPU أو GPU الخاصة بك عبر PyTorch أو NCNN أو ONNX أو TensorRT، ولا تُذكر أي خدمة سحابية. وعند أول تشغيل ينزّل بيئة Python خاصة به وحزم الأطر التي تختارها. ويمكنك ربط عدة نماذج في مسار واحد وتطبيقه على مجلد كامل.",
        "bullets": [
          "GPL-3.0 ومجاني؛ مثبّتات لـ Windows وmacOS وLinux.",
          "مسارات GPU: NVIDIA عبر CUDA أو TensorRT، وAMD عبر NCNN (وROCm على Linux)، وApple Silicon عبر MPS.",
          "آخر إصدار قُرئ: 0.26.1 المنشور في 27 أكتوبر 2026."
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
        "label": "الحصول على chaiNNer",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-chainner"
      },
      {
        "label": "الإعداد وGPU",
        "anchor": "ai-and-limits"
      },
      {
        "label": "إعداد chaiNNer",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد والنظام",
        "anchor": "hardware"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage"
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
            "text": "chaiNNer محرّر صور مجاني ومفتوح المصدر قائم على العُقد يربط التكبير بالذكاء الاصطناعي وخطوات صور أخرى في مسارات على عتادك أنت."
          },
          {
            "type": "plain-terms",
            "text": "تبني على اللوحة سلسلة خطوات: تحميل صورة، وتشغيل نموذج تكبير، وتغيير الحجم، وحفظ. وعند التشغيل تعالج السلسلة صورة واحدة أو مجلدًا كاملًا."
          }
        ],
        "items": [
          "الرخصة: GPL-3.0؛ ويصفه الموقع بأنه مجاني ومفتوح المصدر.",
          "أطر الاستدلال: PyTorch (عبر حزمة Spandrel) وNCNN وONNX وTensorRT، ولكل منها بديل على CPU بحسب README.",
          "النماذج من تدريب المجتمع، ويشير المشروع إلى OpenModelDB.",
          "يحمّل أول تشغيل بيئة Python معزولة وحزم الأطر التي تختارها في Dependency Manager.",
          "آخر إصدار قُرئ هو 0.26.1 المنشور في 27 أكتوبر 2026، وتصفه صفحة التنزيل بأنه Alpha."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum برنامج chaiNNer عمليًا ولم تفحص حركة الشبكة. المعلومات من الموقع والمستودع وملاحظات الإصدارات."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على chaiNNer",
        "content": [
          "**نزّل مثبّت Windows أو macOS أو Linux من موقع المشروع أو من GitHub Releases.** تعرض صفحة التنزيل مثبّتًا وملف zip محمولًا لـ Windows، وصورة قرص لـ macOS، وحزم .deb و.rpm وzip محمولًا لـ Linux."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[chainner.app](https://chainner.app)"
          },
          {
            "البند": "تنزيل سطح المكتب",
            "الرابط": "[تنزيل سطح المكتب](https://chainner.app/download)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/chaiNNer-org/chaiNNer/releases)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/chaiNNer-org/chaiNNer)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://github.com/chaiNNer-org/chaiNNer/wiki)"
          }
        ],
        "note": "يجهّز chaiNNer بيئة Python خاصة به عند أول فتح. ويذكر README أن macOS 10.x وما قبله وWindows 8.1 وما قبله غير مدعومة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "chaiNNer"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "chaiNNer": "0.26.1 (موسوم Alpha في صفحة التنزيل)"
          },
          {
            "البند": "تاريخ النشر",
            "chaiNNer": "27 أكتوبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "chaiNNer": "آخر commit في 2 نوفمبر 2026"
          },
          {
            "البند": "الترخيص",
            "chaiNNer": "GPL-3.0"
          },
          {
            "البند": "المنصة",
            "chaiNNer": "Windows وmacOS وLinux"
          },
          {
            "البند": "السعر",
            "chaiNNer": "مجاني (التبرعات مقبولة)"
          },
          {
            "البند": "المطوّر",
            "chaiNNer": "chaiNNer-org (مشروع مجتمعي)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chainner",
        "title": "ما الذي يفعله chaiNNer",
        "content": [
          "**يتيح chaiNNer بناء مسارات معالجة الصور بربط العُقد.** تؤدي كل عقدة مهمة واحدة، مثل تحميل صورة أو تكبيرها أو تغيير حجمها أو إزالة خلفيتها أو حفظها. وبحسب الموقع تحوّل من أداة تكبير بالذكاء الاصطناعي إلى محرّر عام يشمل ضبط الألوان والدمج وتحويل الصيغ والتشغيل بالدفعات.",
          "تعالج عقدة Load Images مجلدًا، وتعالج عقدة Load Video إطارات الفيديو. ويشير README إلى أنه لا يمكن استخدام عقدتي تكرار دفعي في سلسلة واحدة.",
          "تذكر عقد إزالة الخلفية عبر ONNX نموذجي u2net وisnet، وتأتي بنى PyTorch من حزمة Spandrel التي يصونها المشروع."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الإعداد والأطر ودعم وحدات GPU",
        "content": [
          "**اختر إطارًا للشبكات العصبية في Dependency Manager قبل تشغيل أي عقدة ذكاء اصطناعي.** يقدّم README الأطر PyTorch وNCNN وONNX وTensorRT؛ وتُثبَّت بقية تبعيات Python تلقائيًا.",
          "يتوقف دعم GPU على الإطار والمصنّع."
        ],
        "columns": [
          "العتاد",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "العتاد": "وحدات NVIDIA",
            "ما يقوله المشروع": "PyTorch (CUDA) وONNX وTensorRT؛ ويوصف TensorRT بأنه الأفضل أداءً للنماذج المدعومة"
          },
          {
            "العتاد": "وحدات AMD",
            "ما يقوله المشروع": "NCNN على كل المنصات؛ وPyTorch عبر ROCm على Linux"
          },
          {
            "العتاد": "Apple Silicon",
            "ما يقوله المشروع": "PyTorch مع MPS؛ وONNX بمزوّد CPU فقط"
          },
          {
            "العتاد": "وحدات Intel",
            "ما يقوله المشروع": "استدلال NCNN"
          },
          {
            "العتاد": "CPU فقط",
            "ما يقوله المشروع": "لكل إطار بديل على CPU"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "إعداد chaiNNer",
        "content": [
          "**ثبّت التطبيق وأضف إطار عمل ثم ابنِ السلسلة.**"
        ],
        "numberedItems": [
          "نزّل المثبّت من [صفحة التنزيل](https://chainner.app/download) أو من [إصدارات GitHub](https://github.com/chaiNNer-org/chaiNNer/releases).",
          "افتح chaiNNer؛ عند أول تشغيل يجهّز بيئة Python خاصة به.",
          "ثبّت PyTorch أو NCNN أو ONNX أو TensorRT من Dependency Manager (أعلى اليمين).",
          "نزّل نموذجًا، مثلًا من [OpenModelDB](https://openmodeldb.info/).",
          "اسحب العُقد وصِلها واضغط زر التشغيل الأخضر."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "متطلبات العتاد والنظام",
        "items": [
          "لا يُدعم Windows 8.1 وما قبله ولا macOS 10.x وما قبله.",
          "لكل إطار بديل على CPU؛ وتحدد البطاقة وذاكرتها النماذج المريحة.",
          "مع NCNN اختر المعالج الرسومي الصحيح في الإعدادات فقد يختار المدمج."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "تعمل نماذج PyTorch عبر حزمة Spandrel التي يصونها المشروع.",
          "يشغّل NCNN وONNX نماذج رفع الدقة، ويدعم ONNX إزالة الخلفية (u2net وisnet).",
          "يحتاج TensorRT إلى تحويل النماذج إلى ملفات محرك وهو لبطاقات NVIDIA.",
          "تتوفر نماذج المجتمع في OpenModelDB."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**تكبير دفعي:** حمّل مجلدًا وكبّر كل صورة واحفظها.",
          "**ترميم وتغيير الحجم:** اربط محسّن الدقة بخطوات الحجم واللون.",
          "**إزالة الخلفية:** استخدم عقد ONNX لإزالة الخلفية."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**تشغيل عقدة ذكاء دون إطار عمل:** ثبّت واحدًا أولًا من Dependency Manager.",
          "**مخرجات سوداء مع NCNN على بطاقات غير NVIDIA:** اضبط حجم البلاطة يدويًا كما يقترح README.",
          "**خلط Load Images وLoad Video:** لا تجتمع عقدتا الدفعات في سلسلة واحدة.",
          "**عقد الحافظة على Linux:** ثبّت xclip أو wl-copy."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**لا يذكر chaiNNer أي خدمة سحابية: وفق README تُعالَج الصور والنماذج على جهازك.** ولم يُعثر على صفحتي الخصوصية والشروط في chainner.app في 22 ديسمبر 2026."
        ],
        "items": [
          "بحسب README تُعالَج الصور والنماذج على جهازك عبر الأطر التي تثبّتها.",
          "ينزّل أول تشغيل بيئة Python معزولة، وينزّل Dependency Manager حزم الأطر من الإنترنت.",
          "النماذج غير مضمّنة؛ تنزّلها بنفسك، مثلًا من OpenModelDB.",
          "يحذّر README من أن بعض مستخدمي NCNN على وحدات غير NVIDIA يحصلون على مخرجات سوداء بالكامل، ويقترح ضبط قيمة التبليط (tiling).",
          "يقبل المشروع التبرعات ويشير إلى خادم Discord للمساعدة؛ ولا توجد شركة ولا عنوان، لذلك لا يُعرض بلد المقر."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "chaiNNer مقابل البدائل",
        "content": [
          "توجد في الدليل أيضًا أدوات الصور التالية."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "chaiNNer",
            "اختَرها عندما": "تريد محرّر عُقد مرئيًا يربط التكبير بخطوات صور أخرى",
            "السعر": "مجاني؛ GPL-3.0"
          },
          {
            "الأداة": "[Real-ESRGAN](/ar/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "اختَرها عندما": "تريد مكبّرًا بسطر الأوامر وPython للصور الفوتوغرافية وصور الأنمي",
            "السعر": "مجاني؛ BSD-3-Clause"
          },
          {
            "الأداة": "[ComfyUI](/ar/power-local-llm/comfyui-review)",
            "اختَرها عندما": "تريد محرّر سير عمل بالعُقد لتوليد الصور بنماذج الانتشار",
            "السعر": "مجاني؛ GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل chaiNNer مجاني؟",
            "a": "نعم. يصفه الموقع بأنه مجاني ومفتوح المصدر، والشيفرة برخصة GPL-3.0. ويقبل المشروع التبرعات."
          },
          {
            "q": "هل يحتاج chaiNNer إلى اتصال بالإنترنت؟",
            "a": "ينزّل بيئة Python وحزم الأطر عند الإعداد، وتنزّل النماذج بنفسك."
          },
          {
            "q": "ما وحدات GPU المدعومة؟",
            "a": "بحسب README: NVIDIA عبر PyTorch وONNX وTensorRT، وAMD عبر NCNN (وROCm على Linux)، وApple Silicon عبر PyTorch MPS، وIntel عبر NCNN، إضافةً إلى بديل CPU."
          },
          {
            "q": "هل يعالج الفيديو؟",
            "a": "يذكر README عقدة Load Video لمعالجة الفيديو، ويقول إنه لا يمكن الجمع بين Load Images وLoad Video في سلسلة واحدة."
          },
          {
            "q": "هل تثبيت chaiNNer آمن؟",
            "a": "الشيفرة مفتوحة بترخيص GPL-3.0 والمثبتات من chainner.app أو إصدارات GitHub للمشروع. لم يُعثر على سياسة خصوصية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب chaiNNer من يكبّرون الصور أو يعالجونها بالدفعات بنماذج المجتمع على عتادهم الخاص ويفضّلون مسارًا مرئيًا على السكربتات.",
          "ما يجب موازنته: تصف صفحة التنزيل الإصدار بأنه Alpha، ويعتمد الإعداد على إطار العمل والمعالج الرسومي المناسبين، ولم توجد صفحة خصوصية."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع المشروع](https://chainner.app) — الميزات والتنزيل.",
          "[صفحة التنزيل](https://chainner.app/download) — المنصات والملفات وملاحظات الإصدار.",
          "[GitHub](https://github.com/chaiNNer-org/chaiNNer) — README والرخصة وبيانات الحزمة.",
          "[Releases](https://github.com/chaiNNer-org/chaiNNer/releases) — الإصداران 0.26.0 و0.26.1.",
          "[OpenModelDB](https://openmodeldb.info/) — قاعدة نماذج المجتمع المذكورة في README."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات الصور والفيديو بنماذج محلية](/ar/power-local-llm/local-llm-images-video-compared) — أدوات الصور والفيديو جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلية."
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
    "heroImage": "/images/chainner-review-hero-ko.webp",
    "title": "chaiNNer 리뷰: 내 GPU에서 AI 업스케일러 연결",
    "seoTitle": "chaiNNer 리뷰: 로컬 AI 업스케일 노드 편집기",
    "intro": "chaiNNer는 노드를 이어 이미지 처리 파이프라인을 만드는 무료 오픈소스 데스크톱 편집기입니다. AI 업스케일러로 시작했으며 PyTorch, NCNN, ONNX, TensorRT로 내 하드웨어에서 모델을 실행합니다. Windows, macOS, Linux를 지원합니다. 이 리뷰는 설치, GPU 지원, 개인정보, 한계를 다룹니다.",
    "metaDescription": "chaiNNer 리뷰: 무료 GPL-3.0 노드 편집기로 AI 업스케일러를 연결해 폴더 전체를 내 GPU나 CPU에서 처리합니다. 설치와 안전성 안내.",
    "twitterDescription": "chaiNNer 리뷰: 내 GPU나 CPU에서 AI 업스케일을 실행하는 무료 오픈소스 노드 편집기.",
    "audience": "커뮤니티 AI 모델로 이미지를 확대하거나 일괄 처리하려는 사람, 스크립트보다 시각적 파이프라인을 선호하며 필요한 하드웨어와 설치 요건을 알고 싶은 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "chainner review",
    "targetKeywords": [
      "chainner 리뷰",
      "chainner AI 업스케일",
      "노드 기반 이미지 처리 GUI",
      "chainner pytorch ncnn onnx",
      "openmodeldb chainner"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**chaiNNer는 AI 업스케일러 등 이미지 작업을 하나의 시각적 파이프라인으로 연결해 폴더 전체에 내 GPU나 CPU로 적용합니다.** 무료이며 GPL-3.0이고 Windows, macOS, Linux에서 PyTorch, NCNN, ONNX, TensorRT를 지원합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "chaiNNer는 AI 모델을 로컬에서 실행합니까?",
        "answer": "프로젝트에 따르면 그렇습니다. 모델은 PyTorch, NCNN, ONNX, TensorRT를 통해 내 CPU나 GPU에서 실행되며, 클라우드 서비스는 언급되지 않습니다. 처음 시작할 때 자체 Python 환경과 선택한 프레임워크 패키지를 내려받습니다. 여러 모델을 하나의 파이프라인으로 연결해 폴더 전체에 적용할 수 있습니다.",
        "bullets": [
          "GPL-3.0이며 무료입니다. Windows, macOS, Linux 설치 파일이 있습니다.",
          "GPU 경로: NVIDIA는 CUDA 또는 TensorRT, AMD는 NCNN(Linux에서는 ROCm도), Apple Silicon은 MPS.",
          "확인한 최신 릴리스: 2026년 10월 27일 공개된 0.26.1."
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
        "label": "chaiNNer 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-chainner"
      },
      {
        "label": "설치와 GPU",
        "anchor": "ai-and-limits"
      },
      {
        "label": "chaiNNer 설치하기",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 및 시스템 요구 사항",
        "anchor": "hardware"
      },
      {
        "label": "지원하는 로컬 모델",
        "anchor": "local-models"
      },
      {
        "label": "사용 예",
        "anchor": "usage"
      },
      {
        "label": "흔한 실수",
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
            "text": "chaiNNer는 AI 업스케일과 여러 이미지 단계를 내 하드웨어에서 파이프라인으로 이어 주는 무료 오픈소스 노드 기반 이미지 편집기입니다."
          },
          {
            "type": "plain-terms",
            "text": "캔버스에서 이미지 불러오기, 업스케일 모델 실행, 크기 조정, 저장 같은 단계를 이어 붙입니다. 실행하면 이미지 한 장 또는 폴더 전체를 처리합니다."
          }
        ],
        "items": [
          "라이선스는 GPL-3.0이며, 웹사이트는 무료 오픈소스라고 설명합니다.",
          "추론 프레임워크는 PyTorch(Spandrel 패키지 경유), NCNN, ONNX, TensorRT이며 README에 따르면 모두 CPU로 대체할 수 있습니다.",
          "모델은 커뮤니티가 학습한 것이며 프로젝트는 OpenModelDB를 안내합니다.",
          "처음 시작할 때 독립된 Python 환경과 Dependency Manager에서 고른 프레임워크 패키지를 내려받습니다.",
          "확인한 최신 릴리스는 2026년 10월 27일 공개된 0.26.1이며, 다운로드 페이지에는 Alpha로 표시됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 chaiNNer를 직접 테스트하거나 네트워크 트래픽을 점검하지 않았습니다. 내용은 웹사이트, 저장소, 릴리스 노트를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "chaiNNer 받기",
        "content": [
          "**Windows, macOS, Linux용 설치 파일은 프로젝트 웹사이트나 GitHub Releases에서 내려받습니다.** 다운로드 페이지에는 Windows 설치 파일과 휴대용 zip, macOS 디스크 이미지, Linux .deb·.rpm·휴대용 zip이 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[chainner.app](https://chainner.app)"
          },
          {
            "항목": "데스크톱 다운로드",
            "링크": "[데스크톱 다운로드](https://chainner.app/download)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/chaiNNer-org/chaiNNer/releases)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/chaiNNer-org/chaiNNer)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://github.com/chaiNNer-org/chaiNNer/wiki)"
          }
        ],
        "note": "chaiNNer는 처음 열 때 자체 Python 환경을 준비합니다. README에 따르면 macOS 10.x 이하와 Windows 8.1 이하는 지원하지 않습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "chaiNNer"
        ],
        "rows": [
          {
            "항목": "버전",
            "chaiNNer": "0.26.1(다운로드 페이지에서 Alpha로 표시)"
          },
          {
            "항목": "공개일",
            "chaiNNer": "2026년 10월 27일"
          },
          {
            "항목": "최근 업데이트",
            "chaiNNer": "마지막 커밋 2026년 11월 2일"
          },
          {
            "항목": "라이선스",
            "chaiNNer": "GPL-3.0"
          },
          {
            "항목": "플랫폼",
            "chaiNNer": "Windows, macOS, Linux"
          },
          {
            "항목": "가격",
            "chaiNNer": "무료(후원 가능)"
          },
          {
            "항목": "개발자",
            "chaiNNer": "chaiNNer-org(커뮤니티 프로젝트)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-chainner",
        "title": "chaiNNer가 하는 일",
        "content": [
          "**chaiNNer에서는 노드를 이어 이미지 처리 파이프라인을 만듭니다.** 각 노드는 이미지 불러오기, 확대, 크기 조정, 배경 제거, 저장처럼 한 가지 일만 합니다. 웹사이트에 따르면 AI 업스케일러에서 색 보정, 블렌딩, 형식 변환, 일괄 실행을 갖춘 범용 편집기로 확장되었습니다.",
          "Load Images 노드는 폴더를, Load Video 노드는 동영상 프레임을 처리합니다. README에 따르면 일괄 반복 노드 두 개를 한 체인에서 함께 쓸 수 없습니다.",
          "ONNX 배경 제거 노드에는 u2net과 isnet 모델이 나와 있고, PyTorch 아키텍처는 프로젝트가 관리하는 Spandrel 패키지로 지원합니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "설치, 프레임워크, GPU 지원",
        "content": [
          "**AI 노드를 실행하기 전에 Dependency Manager에서 신경망 프레임워크를 고릅니다.** README는 PyTorch, NCNN, ONNX, TensorRT를 제시하며, 나머지 Python 의존성은 자동으로 설치됩니다.",
          "GPU 지원은 프레임워크와 제조사에 따라 다릅니다."
        ],
        "columns": [
          "하드웨어",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "하드웨어": "NVIDIA GPU",
            "프로젝트의 설명": "PyTorch(CUDA), ONNX, TensorRT. TensorRT는 지원 모델에서 최고 성능이라고 설명"
          },
          {
            "하드웨어": "AMD GPU",
            "프로젝트의 설명": "모든 플랫폼에서 NCNN, Linux에서는 ROCm 기반 PyTorch"
          },
          {
            "하드웨어": "Apple Silicon",
            "프로젝트의 설명": "MPS를 쓰는 PyTorch, ONNX는 CPU 프로바이더만"
          },
          {
            "하드웨어": "Intel GPU",
            "프로젝트의 설명": "NCNN 추론"
          },
          {
            "하드웨어": "CPU만",
            "프로젝트의 설명": "모든 프레임워크에 CPU 대체 경로 있음"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "chaiNNer 설치하기",
        "content": [
          "**앱을 설치하고 프레임워크를 추가한 뒤 체인을 만듭니다.**"
        ],
        "numberedItems": [
          "[다운로드 페이지](https://chainner.app/download)나 [GitHub Releases](https://github.com/chaiNNer-org/chaiNNer/releases)에서 설치 파일을 받습니다.",
          "chaiNNer를 열면 첫 실행 때 전용 Python 환경을 준비합니다.",
          "오른쪽 위 Dependency Manager에서 PyTorch, NCNN, ONNX, TensorRT를 설치합니다.",
          "[OpenModelDB](https://openmodeldb.info/) 등에서 모델을 받습니다.",
          "노드를 끌어 연결하고 녹색 실행 버튼을 누릅니다."
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "하드웨어 및 시스템 요구 사항",
        "items": [
          "Windows 8.1 이하와 macOS 10.x 이하는 지원하지 않습니다.",
          "모든 프레임워크에 CPU 대체 경로가 있으며, GPU와 메모리가 원활히 돌릴 모델을 좌우합니다.",
          "NCNN은 설정에서 GPU를 확인하세요. 내장 그래픽이 선택될 수 있습니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "지원하는 로컬 모델",
        "items": [
          "PyTorch 모델은 프로젝트가 관리하는 Spandrel로 실행됩니다.",
          "NCNN과 ONNX는 초해상도 모델을, ONNX는 배경 제거(u2net, isnet)도 실행합니다.",
          "TensorRT는 엔진 파일로 변환해야 하며 NVIDIA GPU용입니다.",
          "커뮤니티 모델은 OpenModelDB에서 찾을 수 있습니다."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "사용 예",
        "items": [
          "**일괄 업스케일:** 폴더를 불러와 이미지마다 확대해 저장합니다.",
          "**복원과 크기 조정:** 업스케일러에 크기·색상 단계를 연결합니다.",
          "**배경 제거:** ONNX 배경 제거 노드를 사용합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**프레임워크 없이 AI 노드 실행:** 먼저 Dependency Manager에서 설치하세요.",
          "**NVIDIA가 아닌 GPU에서 NCNN 출력이 검게 나옴:** README처럼 타일 크기를 직접 설정하세요.",
          "**Load Images와 Load Video 혼용:** 두 일괄 노드는 한 체인에 둘 수 없습니다.",
          "**Linux 클립보드 노드:** xclip이나 wl-copy를 설치하세요."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**chaiNNer는 클라우드 서비스를 명시하지 않으며, README에 따르면 이미지와 모델은 내 컴퓨터에서 처리됩니다.** 2026년 12월 22일 기준 chainner.app의 개인정보·약관 페이지는 찾을 수 없었습니다."
        ],
        "items": [
          "README에 따르면 이미지와 모델은 설치한 프레임워크로 내 컴퓨터에서 처리됩니다.",
          "처음 시작할 때 독립된 Python 환경을 내려받고, Dependency Manager는 인터넷에서 프레임워크 패키지를 내려받습니다.",
          "모델은 포함되어 있지 않으며 OpenModelDB 등에서 직접 내려받습니다.",
          "README는 NVIDIA가 아닌 GPU에서 NCNN을 쓰면 출력이 완전히 검게 나올 수 있다고 경고하며 타일링 값을 설정하라고 안내합니다.",
          "프로젝트는 후원을 받고 도움을 위한 Discord 서버를 안내합니다. 회사나 주소 정보는 없어 본사 소재 국가는 표시하지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "chaiNNer와 대안 비교",
        "content": [
          "디렉터리에는 다음 이미지 도구도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "chaiNNer",
            "이럴 때 선택": "업스케일과 다른 이미지 단계를 이어 주는 시각적 노드 편집기가 필요할 때",
            "가격": "무료, GPL-3.0"
          },
          {
            "도구": "[Real-ESRGAN](/ko/power-local-llm/real-esrgan-ai-image-upscaler-review)",
            "이럴 때 선택": "사진과 애니메이션 이미지용 명령줄·Python 업스케일러가 필요할 때",
            "가격": "무료, BSD-3-Clause"
          },
          {
            "도구": "[ComfyUI](/ko/power-local-llm/comfyui-review)",
            "이럴 때 선택": "확산 모델로 이미지를 생성하는 노드형 워크플로 편집기가 필요할 때",
            "가격": "무료, GPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "chaiNNer는 무료입니까?",
            "a": "네. 웹사이트는 무료 오픈소스라고 설명하며 코드는 GPL-3.0입니다. 프로젝트는 후원을 받습니다."
          },
          {
            "q": "인터넷 연결이 필요합니까?",
            "a": "설정할 때 Python 환경과 프레임워크 패키지를 내려받고, 모델은 직접 내려받습니다."
          },
          {
            "q": "어떤 GPU를 지원합니까?",
            "a": "README에 따르면 NVIDIA는 PyTorch·ONNX·TensorRT, AMD는 NCNN(Linux에서는 ROCm도), Apple Silicon은 PyTorch MPS, Intel은 NCNN이며 CPU 대체 경로도 있습니다."
          },
          {
            "q": "동영상도 처리할 수 있습니까?",
            "a": "README에는 동영상 처리용 Load Video 노드가 있으며, Load Images와 Load Video는 한 체인에서 함께 쓸 수 없다고 나와 있습니다."
          },
          {
            "q": "chaiNNer는 안전하게 설치할 수 있나요?",
            "a": "코드는 GPL-3.0 오픈소스이며 설치 파일은 chainner.app이나 프로젝트의 GitHub Releases에서 받습니다. 개인정보 처리방침은 찾지 못했습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "chaiNNer는 커뮤니티 모델로 이미지를 자기 하드웨어에서 확대하거나 일괄 처리하고, 스크립트보다 시각적 파이프라인을 선호하는 사람에게 맞습니다.",
          "따져볼 점: 다운로드 페이지는 Alpha로 표시하고, 설치는 알맞은 프레임워크와 GPU에 달려 있으며, 개인정보 페이지를 찾지 못했습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[프로젝트 웹사이트](https://chainner.app) — 기능과 다운로드.",
          "[다운로드 페이지](https://chainner.app/download) — 플랫폼, 파일, 릴리스 노트.",
          "[GitHub](https://github.com/chaiNNer-org/chaiNNer) — README, 라이선스, 패키지 정보.",
          "[Releases](https://github.com/chaiNNer-org/chaiNNer/releases) — 버전 0.26.0과 0.26.1.",
          "[OpenModelDB](https://openmodeldb.info/) — README에 언급된 커뮤니티 모델 데이터베이스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 LLM 이미지·영상 도구 비교](/ko/power-local-llm/local-llm-images-video-compared) — 이미지·영상 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
