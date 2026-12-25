// Roboflow Inference Review (Roboflow, Inc.)
// Slug: roboflow-inference-review. Sources read 2026-12-25 (no hands-on testing): github.com/roboflow/inference (README, LICENSE, LICENSE.core,
// release v1.12.0, inference_cli/server.py and lib/container_adapter.py, inference/core/env.py, managers/pingback.py, usage_tracking, app_bundles/osx),
// roboflow.com/terms (company address).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://github.com/roboflow/inference",
    "nugget": {
      "angle": "The server has no login by default",
      "fact": "The CLI help says the server has no authentication by default and runs Workflows Custom Python blocks; Jetson images are published on 0.0.0.0.",
      "sourceUrl": "https://github.com/roboflow/inference/blob/main/inference_cli/server.py",
      "readDate": "2026-12-25"
    },
    "theme": "Overview & Reference",
    "title": "Roboflow Inference Review: No Server Login by Default",
    "seoTitle": "Roboflow Inference Review: No Server Login by Default",
    "intro": "Roboflow Inference is a server that runs computer vision models on your own computer or edge device, with an Apache-2.0 core. It takes images or video and returns results over an HTTP interface. This review is based on the official repository and the maker's terms, read on 25 December 2026; PromptQuorum has not installed or tested Roboflow Inference.",
    "metaDescription": "Roboflow Inference review: a self-hosted computer vision server. It has no login by default and reports to Roboflow unless you switch that off.",
    "twitterDescription": "Roboflow Inference runs vision models on your own machine. Check the login, custom code and reporting settings before you open it to a network.",
    "audience": "Developers and teams who want to run object detection or other vision models on their own hardware and need to know the security and data settings first.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Roboflow Inference review",
    "targetKeywords": [
      "roboflow inference review",
      "roboflow inference",
      "roboflow self hosted",
      "roboflow inference docker",
      "roboflow inference windows",
      "roboflow inference mac",
      "roboflow inference offline"
    ],
    "current_models_mentioned": [
      "RF-DETR",
      "YOLOv8",
      "CLIP",
      "SAM2",
      "Florence-2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "NVIDIA Jetson",
      "Raspberry Pi",
      "Apple Silicon",
      "x86-64"
    ],
    "leadAnswerBlock": "**Roboflow Inference runs computer vision models locally and serves them on port 9001.** **By default the server asks for no login, runs custom Python code in Workflows and sends periodic reports to Roboflow.**",
    "quickAnswerTop": {
      "en": {
        "question": "What should you check before running Roboflow Inference?",
        "answer": "Look at three settings: who can reach the port, whether custom Python may run, and whether reports go to Roboflow. All three are permissive until you change them.",
        "bullets": [
          "The command-line tool binds to 127.0.0.1, except on Jetson.",
          "Reports are switched off with --metrics-disabled or METRICS_ENABLED=False.",
          "Models have their own licenses, separate from the server."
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
        "label": "What Is Roboflow Inference?",
        "anchor": "what-is-roboflow-inference"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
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
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and Open Points",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternatives",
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
            "text": "Roboflow Inference is a program that lets your own computer look at pictures or camera video and report what a vision model finds, according to the project."
          },
          {
            "type": "plain-terms",
            "text": "You start it once and then other programs send it images; it is a background server, not a photo app."
          }
        ],
        "items": [
          "Version: release [1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0) dates from December 23, 2026; no stale-project warning applies.",
          "Tasks: object detection and segmentation, OCR, barcode and QR reading, and foundation models.",
          "Interfaces: an HTTP API, a Python SDK and visual Workflows.",
          "Price: the self-hosted core is free; hosted and enterprise products are paid."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not run Roboflow Inference and has not inspected its network traffic. The statements below come from the source code and documents."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Roboflow Inference",
        "content": "**Set up access, code execution and reporting before other machines can reach the server.**",
        "items": [
          "Access: the [command-line help](https://github.com/roboflow/inference/blob/main/inference_cli/server.py) says there is no authentication by default. It publishes on 127.0.0.1, but Jetson images default to 0.0.0.0.",
          "Custom Python: it is [enabled by default](https://github.com/roboflow/inference/blob/main/inference/core/env.py). Set `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False` if you do not need it.",
          "Reports: the server [periodically sends](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py) server, model and device information to Roboflow. The reports [can carry request details and model results](https://github.com/roboflow/inference/blob/main/inference/core/managers/metrics.py); the code removes the images. Start the command-line tool with `--metrics-disabled` to stop these reports; it sets `METRICS_ENABLED` itself. Elsewhere set `METRICS_ENABLED=False`.",
          "API key: with a key, the code also [records usage](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py) for Roboflow.",
          "Licenses: the core is Apache-2.0, but [some folders and models differ](https://github.com/roboflow/inference/blob/main/LICENSE). YOLOv8 is under AGPL-3.0, and enterprise code needs an Enterprise contract in production.",
          "Quick start: the README command uses `--dev`, which also turns on the builder page and a Jupyter notebook server."
        ],
        "note": "Read on 25 December 2026."
      },
      "overview": {
        "id": "what-is-roboflow-inference",
        "title": "What Is Roboflow Inference?",
        "content": [
          "**Roboflow Inference turns a computer or edge device into a computer vision server.** It is developed by Roboflow, Inc., which also sells hosted services.",
          "It loads pre-trained and foundation models such as CLIP, SAM2 and Florence-2, or your own fine-tuned models. Workflows chain models with steps such as tracking, counting and notifications. It can read webcams and RTSP camera streams."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**You can install it with Python and Docker, or with a desktop installer from the release page.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Command line",
            "How to get it": "`pip install inference-cli`, then `inference server start` (uses Docker)"
          },
          {
            "Option": "Windows",
            "How to get it": "[CPU or GPU installer on the release page](https://github.com/roboflow/inference/releases/tag/v1.12.0)"
          },
          {
            "Option": "macOS",
            "How to get it": "[DMG on the release page](https://github.com/roboflow/inference/releases/tag/v1.12.0), built on Apple Silicon"
          },
          {
            "Option": "Website",
            "How to get it": "[inference.roboflow.com](https://inference.roboflow.com)"
          },
          {
            "Option": "Source code",
            "How to get it": "[roboflow/inference](https://github.com/roboflow/inference)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[Roboflow privacy policy](https://roboflow.com/privacy), linked from the terms; not read for this review"
          },
          {
            "Option": "Price",
            "How to get it": "Self-hosted core free"
          }
        ],
        "note": "Roboflow's [terms of service](https://roboflow.com/terms) say they also cover the Inference server."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "itemHeadings": true,
        "content": [
          "**What you need depends on the install path and the model.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "System",
            "What the sources say": "Linux, Windows, macOS, Jetson, Raspberry Pi"
          },
          {
            "Item": "Container path",
            "What the sources say": "Docker and Python"
          },
          {
            "Item": "NVIDIA GPU",
            "What the sources say": "Optional: CUDA and NVIDIA Container Toolkit"
          },
          {
            "Item": "API key",
            "What the sources say": "Only for private and fine-tuned models"
          },
          {
            "Item": "Server port",
            "What the sources say": "9001"
          }
        ],
        "note": "The README names no general memory figure; larger models need stronger hardware."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**These are the functions the project documents.**"
        ],
        "items": [
          "Object detection, segmentation and classification on images and video.",
          "OCR, barcode and QR reading, and template matching.",
          "Visual Workflows that chain models and logic.",
          "Video stream handling with GPU batching.",
          "A Python SDK and a REST API with built-in API pages."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "Models run on your own hardware, but the server is not silent: by default it reports to Roboflow, including request details and model results without the images, and it downloads models over the network.",
          "Workflow blocks for outside services such as Gemini or Claude send data to those providers. `OFFLINE_MODE` in the code stops the reports; check the maker's documentation for its conditions."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "We did not inspect network traffic. These points come from reading parts of the source code, not from an audit."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "Teams that run object detection on cameras or edge devices they control.",
          "Developers who already train or manage models with Roboflow.",
          "Users who want one HTTP interface for several vision models."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits and Open Points",
        "items": [
          "You want a chat app or a language model runner: this is a vision server.",
          "You cannot send any data to the maker and do not want to manage settings.",
          "You plan to expose it to the internet without adding authentication first.",
          "You need a model whose license does not fit your use."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Focus",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[OpenVINO](/power-local-llm/openvino-review)",
            "Focus": "Intel CPUs, GPUs and NPUs",
            "License": "Apache-2.0",
            "Key difference": "Toolkit, not a vision server"
          },
          {
            "App": "[Triton Inference Server](/power-local-llm/triton-inference-server-review)",
            "Focus": "Serving many model types",
            "License": "BSD-3-Clause",
            "Key difference": "Model server from NVIDIA"
          },
          {
            "App": "[Frigate](/power-local-llm/frigate-review)",
            "Focus": "Camera recording",
            "License": "MIT",
            "Key difference": "Finished video recorder"
          }
        ],
        "note": "For a camera recorder with detection, look at Frigate first."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need a Roboflow account?",
            "a": "Not for public and pre-trained models. The README says private and fine-tuned models need an account and API key."
          },
          {
            "q": "Does local inference cost credits?",
            "a": "The README says inference on your own hardware does not use credits. Hosted services are billed."
          },
          {
            "q": "Does it run on a Mac?",
            "a": "Yes, according to the project: there is a DMG on the release page, built on Apple Silicon, and a Docker route."
          },
          {
            "q": "Is everything open source?",
            "a": "No. The core is Apache-2.0, models follow their own licenses and the enterprise folders use a separate license."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Roboflow Inference fits people who want to run vision models on their own hardware behind one HTTP interface. Before using it beyond one machine, add authentication, decide about custom Python and reporting, and check each model license. If you only need camera recording, a finished recorder is simpler."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README on GitHub](https://github.com/roboflow/inference#readme)",
          "[License overview](https://github.com/roboflow/inference/blob/main/LICENSE)",
          "[Release 1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0)",
          "[Command-line server options](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)",
          "[Server settings (env.py)](https://github.com/roboflow/inference/blob/main/inference/core/env.py)",
          "[Report code (pingback.py)](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py)",
          "[Usage tracking code](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py)",
          "[macOS bundle notes](https://github.com/roboflow/inference/blob/main/app_bundles/osx/README.md)",
          "[Roboflow terms of service](https://roboflow.com/terms)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenVINO Review](/power-local-llm/openvino-review) — Intel toolkit.",
          "[Frigate Review](/power-local-llm/frigate-review) — camera recorder with local detection.",
          "[PaddleOCR Review](/power-local-llm/paddleocr-review) — text recognition.",
          "[Local AI app directory](/directory) — all tools in one place."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Roboflow Inference Review: No Server Login by Default",
      "description": "Roboflow Inference review: a self-hosted computer vision server. It has no login by default and reports to Roboflow unless you switch that off.",
      "url": "https://www.promptquorum.com/power-local-llm/roboflow-inference-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers and teams who want to run object detection or other vision models on their own hardware and need to know the security and data settings first."
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Roboflow Inference"
        },
        {
          "@type": "Thing",
          "name": "Computer vision inference server"
        },
        {
          "@type": "Thing",
          "name": "Object detection"
        },
        {
          "@type": "Thing",
          "name": "Self-hosted AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/roboflow-inference-review"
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
          "name": "Roboflow Inference Review",
          "item": "https://www.promptquorum.com/power-local-llm/roboflow-inference-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Roboflow Inference Review: Server ohne Login ab Werk",
    "seoTitle": "Roboflow Inference Review: Server ohne Login ab Werk",
    "intro": "Roboflow Inference ist ein Server, der Computer-Vision-Modelle auf dem eigenen Rechner oder Edge-Gerät ausführt; der Kern steht unter Apache 2.0. Er nimmt Bilder oder Video entgegen und liefert Ergebnisse über eine HTTP-Schnittstelle. Grundlage sind das offizielle Repository und die Nutzungsbedingungen des Herstellers, gelesen am 25. Dezember 2026; PromptQuorum hat Roboflow Inference nicht installiert oder getestet.",
    "metaDescription": "Roboflow Inference Review: selbst gehosteter Server für Computer Vision. Ab Werk ohne Anmeldung, und er meldet Daten an Roboflow, bis Sie das abschalten.",
    "twitterDescription": "Roboflow Inference führt Bildmodelle auf Ihrem Rechner aus. Prüfen Sie Anmeldung, eigenen Code und Meldungen, bevor Sie ihn ins Netz öffnen.",
    "audience": "Entwickler und Teams, die Objekterkennung oder andere Bildmodelle auf eigener Hardware betreiben wollen und vorher die Sicherheits- und Dateneinstellungen kennen müssen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Roboflow Inference review",
    "targetKeywords": [
      "roboflow inference review",
      "roboflow inference",
      "roboflow selbst hosten",
      "roboflow inference docker",
      "roboflow inference windows",
      "roboflow inference mac",
      "roboflow inference offline"
    ],
    "current_models_mentioned": [
      "RF-DETR",
      "YOLOv8",
      "CLIP",
      "SAM2",
      "Florence-2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "NVIDIA Jetson",
      "Raspberry Pi",
      "Apple Silicon",
      "x86-64"
    ],
    "leadAnswerBlock": "**Roboflow Inference führt Computer-Vision-Modelle als lokale KI aus und stellt sie auf Port 9001 bereit.** **Ab Werk verlangt der Server keine Anmeldung, führt eigenen Python-Code in Workflows aus und meldet regelmäßig Daten an Roboflow.**",
    "quickAnswerTop": {
      "de": {
        "question": "Was sollten Sie vor dem Betrieb von Roboflow Inference prüfen?",
        "answer": "Drei Einstellungen: wer den Port erreicht, ob eigener Python-Code laufen darf und ob Meldungen an Roboflow gehen. Alle drei sind offen, bis Sie sie ändern.",
        "bullets": [
          "Das Kommandozeilenwerkzeug bindet an 127.0.0.1, außer auf Jetson.",
          "Meldungen schalten --metrics-disabled oder METRICS_ENABLED=False ab.",
          "Modelle haben eigene Lizenzen, getrennt vom Server."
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
        "label": "Was ist Roboflow Inference?",
        "anchor": "what-is-roboflow-inference"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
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
        "label": "Für wen es passt",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und offene Punkte",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativen",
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
            "text": "Roboflow Inference ist laut Projekt ein Programm, mit dem Ihr Rechner Bilder oder Kameravideo auswertet und meldet, was ein Bildmodell findet."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten es einmal, dann schicken ihm andere Programme Bilder; es ist ein Server im Hintergrund, keine Foto-App."
          }
        ],
        "items": [
          "Version: Release [1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0) vom 23. Dezember 2026; kein Hinweis auf ein veraltetes Projekt.",
          "Aufgaben: Objekterkennung und Segmentierung, OCR, Barcode- und QR-Lesen sowie Foundation-Modelle.",
          "Schnittstellen: HTTP-API, Python-SDK und visuelle Workflows.",
          "Preis: Der selbst gehostete Kern ist kostenlos; gehostete und Enterprise-Produkte kosten Geld."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Roboflow Inference nicht ausgeführt und den Netzwerkverkehr nicht untersucht. Die folgenden Angaben stammen aus Quellcode und Dokumenten."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Roboflow Inference",
        "content": "**Regeln Sie Zugriff, Codeausführung und Meldungen, bevor andere Rechner den Server erreichen.**",
        "items": [
          "Zugriff: Laut [Hilfetext der Kommandozeile](https://github.com/roboflow/inference/blob/main/inference_cli/server.py) gibt es ab Werk keine Anmeldung. Veröffentlicht wird auf 127.0.0.1, bei Jetson-Images aber standardmäßig auf 0.0.0.0.",
          "Eigener Python-Code: Er ist [ab Werk erlaubt](https://github.com/roboflow/inference/blob/main/inference/core/env.py). Setzen Sie `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False`, wenn Sie ihn nicht brauchen.",
          "Meldungen: Der Server [sendet regelmäßig](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py) Angaben zu Server, Modellen und Gerät an Roboflow. Die Meldungen [können Anfragedaten und Modellergebnisse enthalten](https://github.com/roboflow/inference/blob/main/inference/core/managers/metrics.py); Bilder entfernt der Code. Beim Kommandozeilenwerkzeug stoppt `--metrics-disabled` diese Meldungen, denn es setzt `METRICS_ENABLED` selbst. Sonst setzen Sie `METRICS_ENABLED=False`.",
          "API-Schlüssel: Mit Schlüssel [erfasst der Code außerdem die Nutzung](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py) für Roboflow.",
          "Lizenzen: Der Kern steht unter Apache 2.0, doch [manche Ordner und Modelle nicht](https://github.com/roboflow/inference/blob/main/LICENSE). YOLOv8 steht unter AGPL-3.0, und Enterprise-Code braucht im Produktivbetrieb einen Vertrag.",
          "Schnellstart: Der Befehl im README nutzt `--dev` und schaltet damit auch die Builder-Seite und einen Jupyter-Server ein."
        ],
        "note": "Gelesen am 25. Dezember 2026."
      },
      "overview": {
        "id": "what-is-roboflow-inference",
        "title": "Was ist Roboflow Inference?",
        "content": [
          "**Roboflow Inference macht aus einem Rechner oder Edge-Gerät einen Computer-Vision-Server.** Entwickelt wird er von Roboflow, Inc., die auch gehostete Dienste verkauft.",
          "Er lädt vortrainierte und Foundation-Modelle wie CLIP, SAM2 und Florence-2 oder Ihre eigenen feinabgestimmten Modelle. Workflows verketten Modelle mit Schritten wie Verfolgen, Zählen und Benachrichtigen. Webcams und RTSP-Kameras kann er auslesen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Die Installation geht über Python und Docker oder über einen Desktop-Installer von der Release-Seite.**"
        ],
        "columns": [
          "Option",
          "So geht es"
        ],
        "rows": [
          {
            "Option": "Kommandozeile",
            "So geht es": "`pip install inference-cli`, dann `inference server start` (nutzt Docker)"
          },
          {
            "Option": "Windows",
            "So geht es": "[CPU- oder GPU-Installer auf der Release-Seite](https://github.com/roboflow/inference/releases/tag/v1.12.0)"
          },
          {
            "Option": "macOS",
            "So geht es": "[DMG auf der Release-Seite](https://github.com/roboflow/inference/releases/tag/v1.12.0), auf Apple Silicon gebaut"
          },
          {
            "Option": "Website",
            "So geht es": "[inference.roboflow.com](https://inference.roboflow.com)"
          },
          {
            "Option": "Quellcode",
            "So geht es": "[roboflow/inference](https://github.com/roboflow/inference)"
          },
          {
            "Option": "Datenschutz",
            "So geht es": "[Datenschutzerklärung von Roboflow](https://roboflow.com/privacy), in den Bedingungen verlinkt; für diesen Text nicht gelesen"
          },
          {
            "Option": "Preis",
            "So geht es": "Selbst gehosteter Kern kostenlos"
          }
        ],
        "note": "Laut den [Nutzungsbedingungen](https://roboflow.com/terms) von Roboflow gelten diese auch für den Inference-Server."
      },
      "requirements": {
        "id": "requirements",
        "title": "Anforderungen",
        "itemHeadings": true,
        "content": [
          "**Was Sie brauchen, hängt von Installationsweg und Modell ab.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "System",
            "Laut Quellen": "Linux, Windows, macOS, Jetson, Raspberry Pi"
          },
          {
            "Punkt": "Container-Weg",
            "Laut Quellen": "Docker und Python"
          },
          {
            "Punkt": "NVIDIA-GPU",
            "Laut Quellen": "Optional: CUDA und NVIDIA Container Toolkit"
          },
          {
            "Punkt": "API-Schlüssel",
            "Laut Quellen": "Nur für private und eigene Modelle"
          },
          {
            "Punkt": "Server-Port",
            "Laut Quellen": "9001"
          }
        ],
        "note": "Das README nennt keinen allgemeinen Speicherbedarf; größere Modelle brauchen stärkere Hardware."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Diese Funktionen sind dokumentiert.**"
        ],
        "items": [
          "Objekterkennung, Segmentierung und Klassifikation auf Bildern und Video.",
          "OCR, Barcode- und QR-Lesen sowie Template Matching.",
          "Visuelle Workflows, die Modelle und Logik verketten.",
          "Verarbeitung von Videoströmen mit GPU-Batching.",
          "Python-SDK und REST-API mit eingebauten API-Seiten."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "Die Modelle laufen auf Ihrer Hardware, doch der Server ist nicht stumm: Ab Werk meldet er an Roboflow auch Anfragedaten und Modellergebnisse, ohne die Bilder, und lädt Modelle über das Netz.",
          "Workflow-Blöcke für fremde Dienste wie Gemini oder Claude senden Daten an diese Anbieter. `OFFLINE_MODE` im Code stoppt die Meldungen; die Bedingungen dafür stehen in der Herstellerdokumentation."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Den Netzwerkverkehr haben wir nicht untersucht. Die Punkte stammen aus Teilen des Quellcodes, nicht aus einem Audit."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "Teams, die Objekterkennung auf eigenen Kameras oder Edge-Geräten betreiben.",
          "Entwickler, die Modelle bereits mit Roboflow trainieren oder verwalten.",
          "Nutzer, die eine HTTP-Schnittstelle für mehrere Bildmodelle wollen."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen und offene Punkte",
        "items": [
          "Sie suchen eine Chat-App oder einen Sprachmodell-Runner: Dies ist ein Bildserver.",
          "Sie dürfen dem Hersteller keine Daten senden und wollen keine Einstellungen pflegen.",
          "Sie wollen ihn ohne eigene Anmeldung ins Internet stellen.",
          "Sie brauchen ein Modell, dessen Lizenz nicht zu Ihrem Einsatz passt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Schwerpunkt",
          "Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[OpenVINO](/de/power-local-llm/openvino-review)",
            "Schwerpunkt": "Intel-CPUs, GPUs und NPUs",
            "Lizenz": "Apache-2.0",
            "Hauptunterschied": "Toolkit, kein Bildserver"
          },
          {
            "App": "[Triton Inference Server](/de/power-local-llm/triton-inference-server-review)",
            "Schwerpunkt": "Viele Modelltypen bereitstellen",
            "Lizenz": "BSD-3-Clause",
            "Hauptunterschied": "Modellserver von NVIDIA"
          },
          {
            "App": "[Frigate](/de/power-local-llm/frigate-review)",
            "Schwerpunkt": "Kameraaufzeichnung",
            "Lizenz": "MIT",
            "Hauptunterschied": "Fertiger Videorekorder"
          }
        ],
        "note": "Für einen Kamerarekorder mit Erkennung sehen Sie sich zuerst Frigate an."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich ein Roboflow-Konto?",
            "a": "Für öffentliche und vortrainierte Modelle nicht. Laut README brauchen private und feinabgestimmte Modelle Konto und API-Schlüssel."
          },
          {
            "q": "Kostet lokale Berechnung Credits?",
            "a": "Laut README verbraucht Berechnung auf eigener Hardware keine Credits. Gehostete Dienste werden abgerechnet."
          },
          {
            "q": "Läuft es auf dem Mac?",
            "a": "Ja, laut Projekt: Es gibt ein auf Apple Silicon gebautes DMG auf der Release-Seite und einen Docker-Weg."
          },
          {
            "q": "Ist alles Open Source?",
            "a": "Nein. Der Kern steht unter Apache 2.0, Modelle haben eigene Lizenzen und die Enterprise-Ordner eine separate."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Roboflow Inference passt zu Leuten, die Bildmodelle auf eigener Hardware hinter einer HTTP-Schnittstelle betreiben wollen. Vor dem Einsatz über einen Rechner hinaus: Anmeldung ergänzen, über Python-Code und Meldungen entscheiden und jede Modelllizenz prüfen. Wer nur Kameras aufzeichnen will, ist mit einem fertigen Rekorder einfacher bedient."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README auf GitHub](https://github.com/roboflow/inference#readme)",
          "[Lizenzübersicht](https://github.com/roboflow/inference/blob/main/LICENSE)",
          "[Release 1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0)",
          "[Server-Optionen der Kommandozeile](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)",
          "[Server-Einstellungen (env.py)](https://github.com/roboflow/inference/blob/main/inference/core/env.py)",
          "[Meldecode (pingback.py)](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py)",
          "[Code zur Nutzungserfassung](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py)",
          "[Hinweise zum macOS-Paket](https://github.com/roboflow/inference/blob/main/app_bundles/osx/README.md)",
          "[Nutzungsbedingungen von Roboflow](https://roboflow.com/terms)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[OpenVINO Review](/de/power-local-llm/openvino-review) — Intel-Toolkit.",
          "[Frigate Review](/de/power-local-llm/frigate-review) — Kamerarekorder mit lokaler Erkennung.",
          "[PaddleOCR Review](/de/power-local-llm/paddleocr-review) — Texterkennung.",
          "[Verzeichnis für lokale KI-Apps](/de/directory) — alle Werkzeuge an einem Ort."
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
    "theme": "Overview & Reference",
    "title": "Roboflow Inference : un serveur sans connexion par défaut",
    "seoTitle": "Roboflow Inference : un serveur sans connexion par défaut",
    "intro": "Roboflow Inference est un serveur qui exécute des modèles de vision par ordinateur sur votre machine ou un appareil en périphérie ; son cœur est sous licence Apache 2.0. Il reçoit des images ou de la vidéo et renvoie les résultats par une interface HTTP. Cet article s’appuie sur le dépôt officiel et les conditions de l’éditeur, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Roboflow Inference.",
    "metaDescription": "Test documentaire de Roboflow Inference : serveur de vision auto-hébergé, sans authentification par défaut et qui envoie des rapports à Roboflow.",
    "twitterDescription": "Roboflow Inference exécute des modèles de vision sur votre machine. Vérifiez accès, code personnalisé et rapports avant de l’ouvrir au réseau.",
    "audience": "Développeurs et équipes qui veulent faire tourner de la détection d’objets ou d’autres modèles de vision sur leur matériel et connaître d’abord les réglages de sécurité et de données.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Roboflow Inference review",
    "targetKeywords": [
      "roboflow inference avis",
      "roboflow inference",
      "roboflow auto-hébergé",
      "roboflow inference docker",
      "roboflow inference windows",
      "roboflow inference mac",
      "roboflow inference hors ligne"
    ],
    "current_models_mentioned": [
      "RF-DETR",
      "YOLOv8",
      "CLIP",
      "SAM2",
      "Florence-2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "NVIDIA Jetson",
      "Raspberry Pi",
      "Apple Silicon",
      "x86-64"
    ],
    "leadAnswerBlock": "**Roboflow Inference exécute en IA locale des modèles de vision et les sert sur le port 9001.** **Par défaut, le serveur ne demande aucune connexion, exécute du code Python personnalisé dans les Workflows et envoie des rapports périodiques à Roboflow.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Que vérifier avant de lancer Roboflow Inference ?",
        "answer": "Trois réglages : qui peut atteindre le port, si du Python personnalisé peut s’exécuter et si des rapports partent vers Roboflow. Les trois sont permissifs tant que vous ne les changez pas.",
        "bullets": [
          "L’outil en ligne de commande écoute sur 127.0.0.1, sauf sur Jetson.",
          "Les rapports se coupent avec --metrics-disabled ou METRICS_ENABLED=False.",
          "Les modèles ont leurs propres licences, distinctes du serveur."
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
        "label": "Avant d'installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que Roboflow Inference ?",
        "anchor": "what-is-roboflow-inference"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Prérequis",
        "anchor": "requirements"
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
        "label": "À qui il convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et points ouverts",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternatives",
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
            "text": "Selon le projet, Roboflow Inference est un programme qui permet à votre ordinateur d’analyser des images ou la vidéo de caméras et de signaler ce qu’un modèle de vision y trouve."
          },
          {
            "type": "plain-terms",
            "text": "Vous le démarrez une fois, puis d’autres programmes lui envoient des images ; c’est un serveur en arrière-plan, pas une application photo."
          }
        ],
        "items": [
          "Version : la version [1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0) date du 23 décembre 2026 ; aucun avertissement de projet à l’abandon.",
          "Tâches : détection et segmentation d’objets, OCR, lecture de codes-barres et QR, modèles de fondation.",
          "Interfaces : API HTTP, SDK Python et Workflows visuels.",
          "Prix : le cœur auto-hébergé est gratuit ; les offres hébergées et entreprise sont payantes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas exécuté Roboflow Inference et n’a pas inspecté son trafic réseau. Les points suivants viennent du code source et des documents."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer Roboflow Inference",
        "content": "**Réglez l’accès, l’exécution de code et les rapports avant que d’autres machines atteignent le serveur.**",
        "items": [
          "Accès : selon l’[aide en ligne de commande](https://github.com/roboflow/inference/blob/main/inference_cli/server.py), il n’y a pas d’authentification par défaut. Le port est publié sur 127.0.0.1, mais les images Jetson utilisent 0.0.0.0.",
          "Python personnalisé : il est [activé par défaut](https://github.com/roboflow/inference/blob/main/inference/core/env.py). Réglez `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False` si vous n’en avez pas besoin.",
          "Rapports : le serveur [envoie périodiquement](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py) à Roboflow des informations sur le serveur, les modèles et l’appareil. Ces rapports [peuvent contenir des détails des requêtes et des résultats](https://github.com/roboflow/inference/blob/main/inference/core/managers/metrics.py) ; le code retire les images. Avec l’outil en ligne de commande, `--metrics-disabled` les arrête, car il fixe lui-même `METRICS_ENABLED`. Sinon, réglez `METRICS_ENABLED=False`.",
          "Clé d’API : avec une clé, le code [enregistre aussi l’utilisation](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py) pour Roboflow.",
          "Licences : le cœur est sous Apache 2.0, mais [certains dossiers et modèles diffèrent](https://github.com/roboflow/inference/blob/main/LICENSE). YOLOv8 est sous AGPL-3.0, et le code entreprise exige un contrat en production.",
          "Démarrage rapide : la commande du README utilise `--dev`, ce qui active aussi la page de construction et un serveur de notebooks Jupyter."
        ],
        "note": "Lu le 25 décembre 2026."
      },
      "overview": {
        "id": "what-is-roboflow-inference",
        "title": "Qu'est-ce que Roboflow Inference ?",
        "content": [
          "**Roboflow Inference transforme un ordinateur ou un appareil en périphérie en serveur de vision.** Il est développé par Roboflow, Inc., qui vend aussi des services hébergés.",
          "Il charge des modèles préentraînés et de fondation comme CLIP, SAM2 et Florence-2, ou vos modèles ajustés. Les Workflows enchaînent modèles et étapes comme le suivi, le comptage et les notifications. Il lit les webcams et les flux de caméras RTSP."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir",
        "content": [
          "**Installation avec Python et Docker, ou avec un installateur de bureau sur la page des versions.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Ligne de commande",
            "Comment l'obtenir": "`pip install inference-cli`, puis `inference server start` (avec Docker)"
          },
          {
            "Option": "Windows",
            "Comment l'obtenir": "[Installateur CPU ou GPU sur la page de version](https://github.com/roboflow/inference/releases/tag/v1.12.0)"
          },
          {
            "Option": "macOS",
            "Comment l'obtenir": "[DMG sur la page de version](https://github.com/roboflow/inference/releases/tag/v1.12.0), construit sur Apple Silicon"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[inference.roboflow.com](https://inference.roboflow.com)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[roboflow/inference](https://github.com/roboflow/inference)"
          },
          {
            "Option": "Confidentialité",
            "Comment l'obtenir": "[Politique de Roboflow](https://roboflow.com/privacy), liée depuis les conditions ; non lue pour cet article"
          },
          {
            "Option": "Prix",
            "Comment l'obtenir": "Cœur auto-hébergé gratuit"
          }
        ],
        "note": "Les [conditions d’utilisation](https://roboflow.com/terms) de Roboflow indiquent qu’elles couvrent aussi le serveur Inference."
      },
      "requirements": {
        "id": "requirements",
        "title": "Prérequis",
        "itemHeadings": true,
        "content": [
          "**Les besoins dépendent du mode d’installation et du modèle.**"
        ],
        "columns": [
          "Élément",
          "Selon les sources"
        ],
        "rows": [
          {
            "Élément": "Système",
            "Selon les sources": "Linux, Windows, macOS, Jetson, Raspberry Pi"
          },
          {
            "Élément": "Voie conteneur",
            "Selon les sources": "Docker et Python"
          },
          {
            "Élément": "GPU NVIDIA",
            "Selon les sources": "Facultatif : CUDA et NVIDIA Container Toolkit"
          },
          {
            "Élément": "Clé d’API",
            "Selon les sources": "Seulement modèles privés et ajustés"
          },
          {
            "Élément": "Port du serveur",
            "Selon les sources": "9001"
          }
        ],
        "note": "Le README ne donne pas de besoin mémoire général ; les grands modèles demandent plus de matériel."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Voici les fonctions documentées.**"
        ],
        "items": [
          "Détection, segmentation et classification sur images et vidéo.",
          "OCR, lecture de codes-barres et QR, recherche de motifs.",
          "Workflows visuels qui enchaînent modèles et logique.",
          "Traitement de flux vidéo avec regroupement sur GPU.",
          "SDK Python et API REST avec pages d’API intégrées."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "Les modèles tournent sur votre matériel, mais le serveur n’est pas muet : par défaut il envoie à Roboflow des rapports qui incluent des détails de requêtes et des résultats, sans les images, et télécharge des modèles par le réseau.",
          "Les blocs de Workflow pour des services externes comme Gemini ou Claude envoient des données à ces fournisseurs. `OFFLINE_MODE` dans le code arrête les rapports ; voyez la documentation de l’éditeur pour ses conditions."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nous n’avons pas inspecté le trafic réseau. Ces points viennent d’une lecture partielle du code, pas d’un audit."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "Équipes qui font de la détection d’objets sur leurs caméras ou appareils.",
          "Développeurs qui entraînent ou gèrent déjà des modèles avec Roboflow.",
          "Utilisateurs qui veulent une seule interface HTTP pour plusieurs modèles de vision."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites et points ouverts",
        "items": [
          "Vous cherchez une application de discussion ou un moteur de modèles de langage : c’est un serveur de vision.",
          "Vous ne pouvez envoyer aucune donnée à l’éditeur et ne voulez pas gérer de réglages.",
          "Vous comptez l’exposer sur internet sans ajouter d’authentification.",
          "La licence du modèle voulu ne convient pas à votre usage."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternatives",
        "itemHeadings": true,
        "columns": [
          "Outil",
          "Orientation",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[OpenVINO](/fr/power-local-llm/openvino-review)",
            "Orientation": "CPU, GPU et NPU Intel",
            "Licence": "Apache-2.0",
            "Différence principale": "Boîte à outils, pas un serveur de vision"
          },
          {
            "Outil": "[Triton Inference Server](/fr/power-local-llm/triton-inference-server-review)",
            "Orientation": "Servir de nombreux modèles",
            "Licence": "BSD-3-Clause",
            "Différence principale": "Serveur de modèles de NVIDIA"
          },
          {
            "Outil": "[Frigate](/fr/power-local-llm/frigate-review)",
            "Orientation": "Enregistrement de caméras",
            "Licence": "MIT",
            "Différence principale": "Enregistreur vidéo complet"
          }
        ],
        "note": "Pour un enregistreur avec détection, regardez d’abord Frigate."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il un compte Roboflow ?",
            "a": "Pas pour les modèles publics et préentraînés. Selon le README, les modèles privés et ajustés exigent un compte et une clé d’API."
          },
          {
            "q": "Le calcul local consomme-t-il des crédits ?",
            "a": "Selon le README, le calcul sur votre matériel ne consomme pas de crédits. Les services hébergés sont facturés."
          },
          {
            "q": "Fonctionne-t-il sur Mac ?",
            "a": "Oui, selon le projet : un DMG construit sur Apple Silicon est sur la page de version, et la voie Docker existe."
          },
          {
            "q": "Tout est-il open source ?",
            "a": "Non. Le cœur est sous Apache 2.0, les modèles ont leurs licences et les dossiers entreprise une licence distincte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Roboflow Inference convient à ceux qui veulent exploiter des modèles de vision sur leur matériel derrière une interface HTTP. Avant d’aller au-delà d’une machine, ajoutez une authentification, décidez du Python personnalisé et des rapports, et vérifiez la licence de chaque modèle. Pour seulement enregistrer des caméras, un enregistreur complet est plus simple."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README sur GitHub](https://github.com/roboflow/inference#readme)",
          "[Aperçu des licences](https://github.com/roboflow/inference/blob/main/LICENSE)",
          "[Version 1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0)",
          "[Options du serveur en ligne de commande](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)",
          "[Réglages du serveur (env.py)](https://github.com/roboflow/inference/blob/main/inference/core/env.py)",
          "[Code des rapports (pingback.py)](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py)",
          "[Code de suivi d’utilisation](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py)",
          "[Notes sur le paquet macOS](https://github.com/roboflow/inference/blob/main/app_bundles/osx/README.md)",
          "[Conditions d’utilisation de Roboflow](https://roboflow.com/terms)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test d’OpenVINO](/fr/power-local-llm/openvino-review) — boîte à outils Intel.",
          "[Test de Frigate](/fr/power-local-llm/frigate-review) — enregistreur avec détection locale.",
          "[Test de PaddleOCR](/fr/power-local-llm/paddleocr-review) — reconnaissance de texte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — tous les outils au même endroit."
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
    "theme": "Overview & Reference",
    "title": "Roboflow Inference: servidor sin inicio de sesión inicial",
    "seoTitle": "Roboflow Inference: servidor sin inicio de sesión inicial",
    "intro": "Roboflow Inference es un servidor que ejecuta modelos de visión por computador en su equipo o en un dispositivo de borde; su núcleo tiene licencia Apache 2.0. Recibe imágenes o vídeo y devuelve resultados por una interfaz HTTP. Este análisis se basa en el repositorio oficial y en las condiciones del fabricante, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Roboflow Inference.",
    "metaDescription": "Análisis de Roboflow Inference: servidor de visión autoalojado, sin autenticación por defecto y que envía informes a Roboflow hasta que lo desactive.",
    "twitterDescription": "Roboflow Inference ejecuta modelos de visión en su equipo. Revise el acceso, el código propio y los informes antes de abrirlo a la red.",
    "audience": "Desarrolladores y equipos que quieren ejecutar detección de objetos u otros modelos de visión en su propio hardware y conocer antes los ajustes de seguridad y datos.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Roboflow Inference review",
    "targetKeywords": [
      "roboflow inference análisis",
      "roboflow inference",
      "roboflow autoalojado",
      "roboflow inference docker",
      "roboflow inference windows",
      "roboflow inference mac",
      "roboflow inference sin conexión"
    ],
    "current_models_mentioned": [
      "RF-DETR",
      "YOLOv8",
      "CLIP",
      "SAM2",
      "Florence-2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "NVIDIA Jetson",
      "Raspberry Pi",
      "Apple Silicon",
      "x86-64"
    ],
    "leadAnswerBlock": "**Roboflow Inference ejecuta como IA local modelos de visión y los sirve en el puerto 9001.** **Por defecto, el servidor no pide inicio de sesión, ejecuta código Python propio en los Workflows y envía informes periódicos a Roboflow.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué conviene revisar antes de ejecutar Roboflow Inference?",
        "answer": "Tres ajustes: quién alcanza el puerto, si puede ejecutarse Python propio y si salen informes hacia Roboflow. Los tres son permisivos hasta que los cambie.",
        "bullets": [
          "La herramienta de línea de comandos escucha en 127.0.0.1, salvo en Jetson.",
          "Los informes se desactivan con --metrics-disabled o METRICS_ENABLED=False.",
          "Los modelos tienen licencias propias, aparte del servidor."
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
        "label": "¿Qué es Roboflow Inference?",
        "anchor": "what-is-roboflow-inference"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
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
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y puntos abiertos",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativas",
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
            "text": "Según el proyecto, Roboflow Inference es un programa con el que su equipo analiza imágenes o vídeo de cámaras e informa de lo que encuentra un modelo de visión."
          },
          {
            "type": "plain-terms",
            "text": "Se arranca una vez y luego otros programas le envían imágenes; es un servidor en segundo plano, no una aplicación de fotos."
          }
        ],
        "items": [
          "Versión: la versión [1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0) es del 23 de diciembre de 2026; no corresponde aviso de proyecto abandonado.",
          "Tareas: detección y segmentación de objetos, OCR, lectura de códigos de barras y QR, y modelos fundacionales.",
          "Interfaces: API HTTP, SDK de Python y Workflows visuales.",
          "Precio: el núcleo autoalojado es gratuito; los productos alojados y para empresas son de pago."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha ejecutado Roboflow Inference ni inspeccionado su tráfico de red. Lo siguiente sale del código fuente y de los documentos."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Roboflow Inference",
        "content": "**Configure el acceso, la ejecución de código y los informes antes de que otros equipos lleguen al servidor.**",
        "items": [
          "Acceso: según la [ayuda de la línea de comandos](https://github.com/roboflow/inference/blob/main/inference_cli/server.py), no hay autenticación por defecto. Publica en 127.0.0.1, pero las imágenes Jetson usan 0.0.0.0.",
          "Python propio: viene [activado por defecto](https://github.com/roboflow/inference/blob/main/inference/core/env.py). Ponga `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False` si no lo necesita.",
          "Informes: el servidor [envía periódicamente](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py) a Roboflow datos del servidor, los modelos y el dispositivo. Los informes [pueden incluir detalles de las peticiones y resultados](https://github.com/roboflow/inference/blob/main/inference/core/managers/metrics.py); el código quita las imágenes. Con la herramienta de línea de comandos se detienen con `--metrics-disabled`, porque ella fija `METRICS_ENABLED`. En otros casos ponga `METRICS_ENABLED=False`.",
          "Clave de API: con una clave, el código además [registra el uso](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py) para Roboflow.",
          "Licencias: el núcleo es Apache 2.0, pero [algunas carpetas y modelos no](https://github.com/roboflow/inference/blob/main/LICENSE). YOLOv8 es AGPL-3.0, y el código para empresas exige contrato en producción.",
          "Inicio rápido: el comando del README usa `--dev`, que también activa la página del constructor y un servidor de cuadernos Jupyter."
        ],
        "note": "Leído el 25 de diciembre de 2026."
      },
      "overview": {
        "id": "what-is-roboflow-inference",
        "title": "¿Qué es Roboflow Inference?",
        "content": [
          "**Roboflow Inference convierte un ordenador o dispositivo de borde en un servidor de visión.** Lo desarrolla Roboflow, Inc., que también vende servicios alojados.",
          "Carga modelos preentrenados y fundacionales como CLIP, SAM2 y Florence-2, o sus propios modelos ajustados. Los Workflows encadenan modelos con pasos como seguimiento, conteo y avisos. Puede leer webcams y cámaras RTSP."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Se instala con Python y Docker, o con un instalador de escritorio desde la página de versiones.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Línea de comandos",
            "Cómo conseguirlo": "`pip install inference-cli` y luego `inference server start` (usa Docker)"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[Instalador CPU o GPU en la página de versión](https://github.com/roboflow/inference/releases/tag/v1.12.0)"
          },
          {
            "Opción": "macOS",
            "Cómo conseguirlo": "[DMG en la página de versión](https://github.com/roboflow/inference/releases/tag/v1.12.0), compilado en Apple Silicon"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[inference.roboflow.com](https://inference.roboflow.com)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[roboflow/inference](https://github.com/roboflow/inference)"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[Política de Roboflow](https://roboflow.com/privacy), enlazada en las condiciones; no leída para este texto"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Núcleo autoalojado gratuito"
          }
        ],
        "note": "Las [condiciones de servicio](https://roboflow.com/terms) de Roboflow indican que también cubren el servidor Inference."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**Lo necesario depende de la vía de instalación y del modelo.**"
        ],
        "columns": [
          "Aspecto",
          "Según las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "Sistema",
            "Según las fuentes": "Linux, Windows, macOS, Jetson, Raspberry Pi"
          },
          {
            "Aspecto": "Vía de contenedor",
            "Según las fuentes": "Docker y Python"
          },
          {
            "Aspecto": "GPU NVIDIA",
            "Según las fuentes": "Opcional: CUDA y NVIDIA Container Toolkit"
          },
          {
            "Aspecto": "Clave de API",
            "Según las fuentes": "Solo modelos privados y ajustados"
          },
          {
            "Aspecto": "Puerto",
            "Según las fuentes": "9001"
          }
        ],
        "note": "El README no da una cifra general de memoria; los modelos grandes piden más hardware."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Estas son las funciones documentadas.**"
        ],
        "items": [
          "Detección, segmentación y clasificación en imágenes y vídeo.",
          "OCR, lectura de códigos de barras y QR, y coincidencia de plantillas.",
          "Workflows visuales que encadenan modelos y lógica.",
          "Gestión de flujos de vídeo con lotes en GPU.",
          "SDK de Python y API REST con páginas de API integradas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "Los modelos se ejecutan en su hardware, pero el servidor no es mudo: por defecto envía a Roboflow informes con detalles de las peticiones y resultados, sin las imágenes, y descarga modelos por la red.",
          "Los bloques de Workflow para servicios externos como Gemini o Claude envían datos a esos proveedores. `OFFLINE_MODE` en el código detiene los informes; consulte en la documentación del fabricante sus condiciones."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No hemos inspeccionado el tráfico de red. Estos puntos salen de leer partes del código, no de una auditoría."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "Equipos que detectan objetos con cámaras o dispositivos propios.",
          "Desarrolladores que ya entrenan o gestionan modelos con Roboflow.",
          "Usuarios que quieren una sola interfaz HTTP para varios modelos de visión."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites y puntos abiertos",
        "items": [
          "Busca una aplicación de chat o un ejecutor de modelos de lenguaje: esto es un servidor de visión.",
          "No puede enviar ningún dato al fabricante y no quiere gestionar ajustes.",
          "Piensa exponerlo a internet sin añadir autenticación.",
          "La licencia del modelo que necesita no encaja con su uso."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "itemHeadings": true,
        "columns": [
          "Herramienta",
          "Enfoque",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[OpenVINO](/es/power-local-llm/openvino-review)",
            "Enfoque": "CPU, GPU y NPU de Intel",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Kit de herramientas, no servidor de visión"
          },
          {
            "Herramienta": "[Triton Inference Server](/es/power-local-llm/triton-inference-server-review)",
            "Enfoque": "Servir muchos tipos de modelo",
            "Licencia": "BSD-3-Clause",
            "Diferencia principal": "Servidor de modelos de NVIDIA"
          },
          {
            "Herramienta": "[Frigate](/es/power-local-llm/frigate-review)",
            "Enfoque": "Grabación de cámaras",
            "Licencia": "MIT",
            "Diferencia principal": "Grabador de vídeo completo"
          }
        ],
        "note": "Para un grabador con detección, mire primero Frigate."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito una cuenta de Roboflow?",
            "a": "No para modelos públicos y preentrenados. Según el README, los privados y ajustados requieren cuenta y clave de API."
          },
          {
            "q": "¿El cálculo local gasta créditos?",
            "a": "Según el README, el cálculo en su hardware no usa créditos. Los servicios alojados se facturan."
          },
          {
            "q": "¿Funciona en Mac?",
            "a": "Sí, según el proyecto: hay un DMG compilado en Apple Silicon en la página de versión y una vía con Docker."
          },
          {
            "q": "¿Todo es de código abierto?",
            "a": "No. El núcleo es Apache 2.0, los modelos tienen sus licencias y las carpetas para empresas otra distinta."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Roboflow Inference encaja con quien quiere ejecutar modelos de visión en su hardware tras una interfaz HTTP. Antes de usarlo más allá de un equipo, añada autenticación, decida sobre el Python propio y los informes, y revise la licencia de cada modelo. Si solo quiere grabar cámaras, un grabador completo es más sencillo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README en GitHub](https://github.com/roboflow/inference#readme)",
          "[Resumen de licencias](https://github.com/roboflow/inference/blob/main/LICENSE)",
          "[Versión 1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0)",
          "[Opciones del servidor en línea de comandos](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)",
          "[Ajustes del servidor (env.py)](https://github.com/roboflow/inference/blob/main/inference/core/env.py)",
          "[Código de informes (pingback.py)](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py)",
          "[Código de registro de uso](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py)",
          "[Notas del paquete de macOS](https://github.com/roboflow/inference/blob/main/app_bundles/osx/README.md)",
          "[Condiciones de servicio de Roboflow](https://roboflow.com/terms)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de OpenVINO](/es/power-local-llm/openvino-review) — kit de Intel.",
          "[Análisis de Frigate](/es/power-local-llm/frigate-review) — grabador con detección local.",
          "[Análisis de PaddleOCR](/es/power-local-llm/paddleocr-review) — reconocimiento de texto.",
          "[Directorio de aplicaciones de IA local](/es/directory) — todas las herramientas en un lugar."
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
    "theme": "Overview & Reference",
    "title": "Roboflow Inference: servidor sem login por padrão",
    "seoTitle": "Roboflow Inference: servidor sem login por padrão",
    "intro": "O Roboflow Inference é um servidor que roda modelos de visão computacional no seu computador ou em um dispositivo de borda; o núcleo tem licença Apache 2.0. Ele recebe imagens ou vídeo e devolve resultados por uma interface HTTP. Esta análise se baseia no repositório oficial e nos termos do fabricante, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Roboflow Inference.",
    "metaDescription": "Análise do Roboflow Inference: servidor de visão auto-hospedado, sem autenticação por padrão e que envia relatórios à Roboflow até você desligar.",
    "twitterDescription": "O Roboflow Inference roda modelos de visão na sua máquina. Confira acesso, código próprio e relatórios antes de abri-lo para a rede.",
    "audience": "Desenvolvedores e equipes que querem rodar detecção de objetos ou outros modelos de visão no próprio hardware e precisam conhecer antes os ajustes de segurança e dados.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Roboflow Inference review",
    "targetKeywords": [
      "roboflow inference análise",
      "roboflow inference",
      "roboflow auto-hospedado",
      "roboflow inference docker",
      "roboflow inference windows",
      "roboflow inference mac",
      "roboflow inference offline"
    ],
    "current_models_mentioned": [
      "RF-DETR",
      "YOLOv8",
      "CLIP",
      "SAM2",
      "Florence-2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "NVIDIA Jetson",
      "Raspberry Pi",
      "Apple Silicon",
      "x86-64"
    ],
    "leadAnswerBlock": "**O Roboflow Inference roda como IA local modelos de visão e os serve na porta 9001.** **Por padrão, o servidor não pede login, executa código Python próprio nos Workflows e envia relatórios periódicos à Roboflow.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O que conferir antes de rodar o Roboflow Inference?",
        "answer": "Três ajustes: quem alcança a porta, se Python próprio pode ser executado e se relatórios seguem para a Roboflow. Os três são permissivos até você mudar.",
        "bullets": [
          "A ferramenta de linha de comando escuta em 127.0.0.1, exceto no Jetson.",
          "Os relatórios são desligados com --metrics-disabled ou METRICS_ENABLED=False.",
          "Os modelos têm licenças próprias, separadas do servidor."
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
        "label": "O que é o Roboflow Inference?",
        "anchor": "what-is-roboflow-inference"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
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
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e pontos em aberto",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Alternativas",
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
            "text": "Segundo o projeto, o Roboflow Inference é um programa que permite ao seu computador analisar imagens ou vídeo de câmeras e informar o que um modelo de visão encontra."
          },
          {
            "type": "plain-terms",
            "text": "Você o inicia uma vez e depois outros programas enviam imagens; é um servidor em segundo plano, não um app de fotos."
          }
        ],
        "items": [
          "Versão: a versão [1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0) é de 23 de dezembro de 2026; não há aviso de projeto parado.",
          "Tarefas: detecção e segmentação de objetos, OCR, leitura de códigos de barras e QR, e modelos de fundação.",
          "Interfaces: API HTTP, SDK Python e Workflows visuais.",
          "Preço: o núcleo auto-hospedado é gratuito; produtos hospedados e corporativos são pagos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não executou o Roboflow Inference nem inspecionou o tráfego de rede. Os pontos abaixo vêm do código-fonte e de documentos."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Roboflow Inference",
        "content": "**Ajuste acesso, execução de código e relatórios antes que outras máquinas alcancem o servidor.**",
        "items": [
          "Acesso: segundo a [ajuda da linha de comando](https://github.com/roboflow/inference/blob/main/inference_cli/server.py), não há autenticação por padrão. A publicação é em 127.0.0.1, mas imagens Jetson usam 0.0.0.0.",
          "Python próprio: vem [ativado por padrão](https://github.com/roboflow/inference/blob/main/inference/core/env.py). Defina `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False` se não precisar.",
          "Relatórios: o servidor [envia periodicamente](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py) à Roboflow dados do servidor, dos modelos e do dispositivo. Os relatórios [podem incluir detalhes das requisições e resultados](https://github.com/roboflow/inference/blob/main/inference/core/managers/metrics.py); o código remove as imagens. Na ferramenta de linha de comando, use `--metrics-disabled` para interrompê-los, pois ela mesma define `METRICS_ENABLED`. Nos demais casos, defina `METRICS_ENABLED=False`.",
          "Chave de API: com uma chave, o código também [registra o uso](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py) para a Roboflow.",
          "Licenças: o núcleo é Apache 2.0, mas [algumas pastas e modelos não](https://github.com/roboflow/inference/blob/main/LICENSE). O YOLOv8 é AGPL-3.0, e o código corporativo exige contrato em produção.",
          "Início rápido: o comando do README usa `--dev`, que também liga a página do construtor e um servidor de notebooks Jupyter."
        ],
        "note": "Lido em 25 de dezembro de 2026."
      },
      "overview": {
        "id": "what-is-roboflow-inference",
        "title": "O que é o Roboflow Inference?",
        "content": [
          "**O Roboflow Inference transforma um computador ou dispositivo de borda em um servidor de visão.** É desenvolvido pela Roboflow, Inc., que também vende serviços hospedados.",
          "Ele carrega modelos pré-treinados e de fundação como CLIP, SAM2 e Florence-2, ou os seus modelos ajustados. Workflows encadeiam modelos com etapas como rastreamento, contagem e avisos. Lê webcams e câmeras RTSP."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instala-se com Python e Docker, ou com um instalador de desktop na página de versões.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Linha de comando",
            "Como obter": "`pip install inference-cli`, depois `inference server start` (usa Docker)"
          },
          {
            "Opção": "Windows",
            "Como obter": "[Instalador CPU ou GPU na página da versão](https://github.com/roboflow/inference/releases/tag/v1.12.0)"
          },
          {
            "Opção": "macOS",
            "Como obter": "[DMG na página da versão](https://github.com/roboflow/inference/releases/tag/v1.12.0), compilado em Apple Silicon"
          },
          {
            "Opção": "Site",
            "Como obter": "[inference.roboflow.com](https://inference.roboflow.com)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[roboflow/inference](https://github.com/roboflow/inference)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[Política da Roboflow](https://roboflow.com/privacy), ligada nos termos; não lida para este texto"
          },
          {
            "Opção": "Preço",
            "Como obter": "Núcleo auto-hospedado gratuito"
          }
        ],
        "note": "Os [termos de serviço](https://roboflow.com/terms) da Roboflow dizem que também valem para o servidor Inference."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**O necessário depende da forma de instalação e do modelo.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Sistema",
            "O que dizem as fontes": "Linux, Windows, macOS, Jetson, Raspberry Pi"
          },
          {
            "Item": "Via contêiner",
            "O que dizem as fontes": "Docker e Python"
          },
          {
            "Item": "GPU NVIDIA",
            "O que dizem as fontes": "Opcional: CUDA e NVIDIA Container Toolkit"
          },
          {
            "Item": "Chave de API",
            "O que dizem as fontes": "Só para modelos privados e ajustados"
          },
          {
            "Item": "Porta",
            "O que dizem as fontes": "9001"
          }
        ],
        "note": "O README não dá um número geral de memória; modelos grandes pedem hardware melhor."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Estas são as funções documentadas.**"
        ],
        "items": [
          "Detecção, segmentação e classificação em imagens e vídeo.",
          "OCR, leitura de códigos de barras e QR, e busca por modelo.",
          "Workflows visuais que encadeiam modelos e lógica.",
          "Tratamento de fluxos de vídeo com lotes na GPU.",
          "SDK Python e API REST com páginas de API embutidas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "Os modelos rodam no seu hardware, mas o servidor não é silencioso: por padrão envia à Roboflow relatórios com detalhes das requisições e resultados, sem as imagens, e baixa modelos pela rede.",
          "Blocos de Workflow para serviços externos como Gemini ou Claude enviam dados a esses provedores. `OFFLINE_MODE` no código interrompe os relatórios; veja as condições na documentação do fabricante."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não inspecionamos o tráfego de rede. Os pontos vêm da leitura de partes do código, não de uma auditoria."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "Equipes que detectam objetos em câmeras ou dispositivos próprios.",
          "Desenvolvedores que já treinam ou gerenciam modelos com a Roboflow.",
          "Usuários que querem uma única interface HTTP para vários modelos de visão."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites e pontos em aberto",
        "items": [
          "Você procura um app de chat ou um executor de modelos de linguagem: isto é um servidor de visão.",
          "Você não pode enviar nenhum dado ao fabricante e não quer gerenciar ajustes.",
          "Pretende expô-lo à internet sem adicionar autenticação.",
          "A licença do modelo desejado não serve para o seu uso."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "itemHeadings": true,
        "columns": [
          "Ferramenta",
          "Foco",
          "Licença",
          "Diferença principal"
        ],
        "rows": [
          {
            "Ferramenta": "[OpenVINO](/pt/power-local-llm/openvino-review)",
            "Foco": "CPUs, GPUs e NPUs Intel",
            "Licença": "Apache-2.0",
            "Diferença principal": "Kit de ferramentas, não servidor de visão"
          },
          {
            "Ferramenta": "[Triton Inference Server](/pt/power-local-llm/triton-inference-server-review)",
            "Foco": "Servir muitos tipos de modelo",
            "Licença": "BSD-3-Clause",
            "Diferença principal": "Servidor de modelos da NVIDIA"
          },
          {
            "Ferramenta": "[Frigate](/pt/power-local-llm/frigate-review)",
            "Foco": "Gravação de câmeras",
            "Licença": "MIT",
            "Diferença principal": "Gravador de vídeo pronto"
          }
        ],
        "note": "Para um gravador com detecção, veja primeiro o Frigate."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de conta na Roboflow?",
            "a": "Não para modelos públicos e pré-treinados. Segundo o README, modelos privados e ajustados exigem conta e chave de API."
          },
          {
            "q": "O cálculo local gasta créditos?",
            "a": "Segundo o README, o cálculo no seu hardware não usa créditos. Serviços hospedados são cobrados."
          },
          {
            "q": "Roda no Mac?",
            "a": "Sim, segundo o projeto: há um DMG compilado em Apple Silicon na página da versão e o caminho com Docker."
          },
          {
            "q": "Tudo é código aberto?",
            "a": "Não. O núcleo é Apache 2.0, os modelos têm suas licenças e as pastas corporativas outra."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Roboflow Inference serve a quem quer rodar modelos de visão no próprio hardware atrás de uma interface HTTP. Antes de usá-lo além de uma máquina, adicione autenticação, decida sobre Python próprio e relatórios e confira a licença de cada modelo. Para apenas gravar câmeras, um gravador pronto é mais simples."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README no GitHub](https://github.com/roboflow/inference#readme)",
          "[Visão geral das licenças](https://github.com/roboflow/inference/blob/main/LICENSE)",
          "[Versão 1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0)",
          "[Opções do servidor na linha de comando](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)",
          "[Ajustes do servidor (env.py)](https://github.com/roboflow/inference/blob/main/inference/core/env.py)",
          "[Código de relatórios (pingback.py)](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py)",
          "[Código de registro de uso](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py)",
          "[Notas do pacote macOS](https://github.com/roboflow/inference/blob/main/app_bundles/osx/README.md)",
          "[Termos de serviço da Roboflow](https://roboflow.com/terms)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do OpenVINO](/pt/power-local-llm/openvino-review) — kit da Intel.",
          "[Análise do Frigate](/pt/power-local-llm/frigate-review) — gravador com detecção local.",
          "[Análise do PaddleOCR](/pt/power-local-llm/paddleocr-review) — reconhecimento de texto.",
          "[Diretório de apps de IA local](/pt/directory) — todas as ferramentas em um lugar."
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
    "theme": "Overview & Reference",
    "title": "Roboflow Inference評価:初期設定は認証なし",
    "seoTitle": "Roboflow Inference評価:初期設定は認証なし",
    "intro": "Roboflow Inferenceは、コンピュータービジョンのモデルを自分のPCやエッジ機器で実行するサーバーで、中核部分はApache 2.0です。画像や動画を受け取り、HTTPで結果を返します。本レビューは2026年12月25日に確認した公式リポジトリとメーカーの利用規約に基づきます。PromptQuorumはRoboflow Inferenceをインストールもテストもしていません。",
    "metaDescription": "Roboflow Inferenceのレビュー。自分の機器で動かす画像認識サーバーですが、初期設定では認証がなく、停止するまでRoboflowへ情報を送ります。設定と注意点を解説します。",
    "twitterDescription": "Roboflow Inferenceは画像認識モデルを手元の機器で実行します。公開する前に認証、独自コード、送信設定を確認してください。",
    "audience": "物体検出などの画像モデルを自分のハードウェアで動かしたい開発者やチームで、事前にセキュリティとデータの設定を知りたい方向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Roboflow Inference review",
    "targetKeywords": [
      "roboflow inference レビュー",
      "roboflow inference",
      "roboflow セルフホスト",
      "roboflow inference docker",
      "roboflow inference windows",
      "roboflow inference mac",
      "roboflow inference オフライン"
    ],
    "current_models_mentioned": [
      "RF-DETR",
      "YOLOv8",
      "CLIP",
      "SAM2",
      "Florence-2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "NVIDIA Jetson",
      "Raspberry Pi",
      "Apple Silicon",
      "x86-64"
    ],
    "leadAnswerBlock": "**Roboflow Inferenceは画像認識モデルをローカルAIとして実行し、9001番ポートで提供します。** **初期設定ではログインを求めず、Workflowsの独自Pythonコードを実行し、Roboflowへ定期的に情報を送ります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Roboflow Inferenceを動かす前に何を確認すべきですか?",
        "answer": "ポートに誰が到達できるか、独自Pythonの実行を許すか、Roboflowへの送信を続けるかの3点です。変更しない限り、いずれも緩い設定です。",
        "bullets": [
          "コマンドラインツールはJetson以外で127.0.0.1にバインドします。",
          "送信は--metrics-disabledかMETRICS_ENABLED=Falseで停止できます。",
          "モデルにはサーバーとは別のライセンスがあります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "要点回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Roboflow Inferenceとは?",
        "anchor": "what-is-roboflow-inference"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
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
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "制限と未確認の点",
        "anchor": "who-should-not-use"
      },
      {
        "label": "代替ツール",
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
            "text": "プロジェクトの説明では、Roboflow Inferenceは画像やカメラ映像を自分のPCで解析し、画像モデルが見つけた内容を返すプログラムです。"
          },
          {
            "type": "plain-terms",
            "text": "一度起動すれば、ほかのプログラムが画像を送ります。写真アプリではなく裏で動くサーバーです。"
          }
        ],
        "items": [
          "バージョン:[1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0)は2026年12月23日公開で、開発停滞の警告は該当しません。",
          "対応タスク:物体検出・セグメンテーション、OCR、バーコードやQRの読み取り、基盤モデル。",
          "インターフェース:HTTP API、Python SDK、視覚的なWorkflows。",
          "価格:自分で運用する中核部分は無料。ホスト型と企業向け製品は有料です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはRoboflow Inferenceを実行しておらず、通信内容も調べていません。以下はソースコードと文書に基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Roboflow Inferenceをインストールする前に",
        "content": "**ほかの機器がサーバーに届く前に、アクセス、コード実行、送信の設定を整えてください。**",
        "items": [
          "アクセス:[コマンドラインのヘルプ](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)によると初期状態で認証はありません。公開先は127.0.0.1ですが、Jetsonイメージは0.0.0.0が既定です。",
          "独自Python:[初期状態で有効](https://github.com/roboflow/inference/blob/main/inference/core/env.py)です。不要なら`ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False`を設定します。",
          "送信:サーバーは[定期的に](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py)サーバー、モデル、機器の情報をRoboflowへ送ります。送信内容には[リクエストの詳細とモデルの結果が含まれることがあり](https://github.com/roboflow/inference/blob/main/inference/core/managers/metrics.py)、画像はコードが取り除きます。コマンドラインツールは`METRICS_ENABLED`を自ら設定するため、`--metrics-disabled`で停止します。それ以外では`METRICS_ENABLED=False`を設定します。",
          "APIキー:キーがあると、コードはRoboflow向けに[利用状況も記録](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py)します。",
          "ライセンス:中核はApache 2.0ですが、[一部のフォルダーやモデルは異なります](https://github.com/roboflow/inference/blob/main/LICENSE)。YOLOv8はAGPL-3.0、企業向けコードの本番利用には契約が必要です。",
          "クイックスタート:READMEのコマンドは`--dev`付きで、ビルダー画面とJupyterサーバーも有効になります。"
        ],
        "note": "2026年12月25日に確認。"
      },
      "overview": {
        "id": "what-is-roboflow-inference",
        "title": "Roboflow Inferenceとは?",
        "content": [
          "**Roboflow InferenceはPCやエッジ機器を画像認識サーバーにします。** 開発元はRoboflow, Inc.で、ホスト型サービスも販売しています。",
          "CLIP、SAM2、Florence-2などの事前学習モデルや基盤モデル、自分でファインチューニングしたモデルを読み込めます。Workflowsは追跡、計数、通知などの処理とモデルをつなぎます。WebカメラやRTSPカメラも扱えます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**PythonとDocker、またはリリースページのデスクトップ用インストーラーで導入します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "コマンドライン",
            "入手方法": "`pip install inference-cli`後に`inference server start`(Docker使用)"
          },
          {
            "項目": "Windows",
            "入手方法": "[リリースページのCPU版/GPU版](https://github.com/roboflow/inference/releases/tag/v1.12.0)"
          },
          {
            "項目": "macOS",
            "入手方法": "[リリースページのDMG](https://github.com/roboflow/inference/releases/tag/v1.12.0)、Apple Siliconでビルド"
          },
          {
            "項目": "ウェブサイト",
            "入手方法": "[inference.roboflow.com](https://inference.roboflow.com)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[roboflow/inference](https://github.com/roboflow/inference)"
          },
          {
            "項目": "プライバシー",
            "入手方法": "[Roboflowのポリシー](https://roboflow.com/privacy)(規約からのリンク。本稿では未読)"
          },
          {
            "項目": "価格",
            "入手方法": "自己運用の中核は無料"
          }
        ],
        "note": "Roboflowの[利用規約](https://roboflow.com/terms)は、Inferenceサーバーも対象にすると述べています。"
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "itemHeadings": true,
        "content": [
          "**必要なものは導入方法とモデルで変わります。**"
        ],
        "columns": [
          "要件",
          "出典の記載"
        ],
        "rows": [
          {
            "要件": "対応環境",
            "出典の記載": "Linux、Windows、macOS、Jetson、Raspberry Pi"
          },
          {
            "要件": "コンテナ方式",
            "出典の記載": "DockerとPython"
          },
          {
            "要件": "NVIDIA GPU",
            "出典の記載": "任意:CUDAとNVIDIA Container Toolkit"
          },
          {
            "要件": "APIキー",
            "出典の記載": "非公開・調整済みモデルのみ"
          },
          {
            "要件": "ポート",
            "出典の記載": "9001"
          }
        ],
        "note": "READMEに共通のメモリ要件はありません。大きいモデルほど高性能な機器が必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": [
          "**次の機能が文書化されています。**"
        ],
        "items": [
          "画像と動画の物体検出、セグメンテーション、分類。",
          "OCR、バーコードとQRの読み取り、テンプレートマッチング。",
          "モデルと処理をつなぐ視覚的なWorkflows。",
          "GPUバッチ処理による映像ストリーム対応。",
          "Python SDKと、APIページを内蔵したREST API。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "モデルは手元の機器で動きますが、サーバーは無通信ではありません。初期状態で、画像を除くリクエストの詳細や結果を含む情報をRoboflowへ送り、モデルをネットワーク経由で取得します。",
          "GeminiやClaudeなど外部サービス向けのWorkflowブロックは、その事業者へデータを送ります。コードの`OFFLINE_MODE`は送信を止めます。利用条件はメーカーの文書を確認してください。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "通信内容は調べていません。これらはソースコードの一部を読んだもので、監査ではありません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "自分のカメラやエッジ機器で物体検出を行うチーム。",
          "すでにRoboflowでモデルを学習・管理している開発者。",
          "複数の画像モデルを一つのHTTPインターフェースで使いたい方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "制限と未確認の点",
        "items": [
          "チャットアプリや言語モデルの実行環境を探している場合:これは画像用サーバーです。",
          "メーカーへ一切データを送れず、設定管理もしたくない場合。",
          "認証を追加せずにインターネットへ公開するつもりの場合。",
          "使いたいモデルのライセンスが用途に合わない場合。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "代替ツール",
        "itemHeadings": true,
        "columns": [
          "ツール",
          "重点",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[OpenVINO](/ja/power-local-llm/openvino-review)",
            "重点": "IntelのCPU、GPU、NPU",
            "ライセンス": "Apache-2.0",
            "主な違い": "ツールキットで画像サーバーではない"
          },
          {
            "ツール": "[Triton Inference Server](/ja/power-local-llm/triton-inference-server-review)",
            "重点": "多様なモデルの配信",
            "ライセンス": "BSD-3-Clause",
            "主な違い": "NVIDIAのモデルサーバー"
          },
          {
            "ツール": "[Frigate](/ja/power-local-llm/frigate-review)",
            "重点": "カメラ録画",
            "ライセンス": "MIT",
            "主な違い": "完成した映像レコーダー"
          }
        ],
        "note": "検出機能付きのカメラレコーダーが目的なら、まずFrigateを確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Roboflowのアカウントは必要ですか?",
            "a": "公開モデルと事前学習モデルには不要です。READMEによると、非公開や調整済みモデルにはアカウントとAPIキーが必要です。"
          },
          {
            "q": "ローカル計算でクレジットは減りますか?",
            "a": "READMEによると、自分の機器での推論はクレジットを使いません。ホスト型サービスは課金されます。"
          },
          {
            "q": "Macで動きますか?",
            "a": "プロジェクトによれば動きます。リリースページにApple SiliconでビルドしたDMGがあり、Dockerでも導入できます。"
          },
          {
            "q": "すべてオープンソースですか?",
            "a": "いいえ。中核はApache 2.0、モデルは各ライセンス、企業向けフォルダーは別のライセンスです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Roboflow Inferenceは、画像モデルを自分の機器でHTTP経由で運用したい方に向いています。複数の機器で使う前に認証を加え、独自Pythonと送信の扱いを決め、各モデルのライセンスを確認してください。カメラ録画だけなら完成したレコーダーのほうが簡単です。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHubのREADME](https://github.com/roboflow/inference#readme)",
          "[ライセンス概要](https://github.com/roboflow/inference/blob/main/LICENSE)",
          "[リリース1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0)",
          "[サーバーのコマンドライン設定](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)",
          "[サーバー設定(env.py)](https://github.com/roboflow/inference/blob/main/inference/core/env.py)",
          "[送信コード(pingback.py)](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py)",
          "[利用状況記録のコード](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py)",
          "[macOSパッケージの説明](https://github.com/roboflow/inference/blob/main/app_bundles/osx/README.md)",
          "[Roboflow利用規約](https://roboflow.com/terms)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenVINOレビュー](/ja/power-local-llm/openvino-review) — Intelのツールキット。",
          "[Frigateレビュー](/ja/power-local-llm/frigate-review) — ローカル検出のカメラレコーダー。",
          "[PaddleOCRレビュー](/ja/power-local-llm/paddleocr-review) — 文字認識。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — すべてのツールを一覧。"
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
    "theme": "Overview & Reference",
    "title": "Roboflow Inference评测:默认无需登录",
    "seoTitle": "Roboflow Inference评测:默认无需登录",
    "intro": "Roboflow Inference是在自有电脑或边缘设备上运行计算机视觉模型的服务器,核心部分采用Apache 2.0许可。它接收图片或视频,并通过HTTP接口返回结果。本评测依据2026年12月25日查阅的官方代码仓库和厂商服务条款;PromptQuorum没有安装或测试过Roboflow Inference。",
    "metaDescription": "Roboflow Inference评测:可自行部署的计算机视觉服务器,默认没有身份验证,并会向Roboflow发送报告,需手动关闭。本文说明安装方式、安全设置、许可证限制和替代方案。",
    "twitterDescription": "Roboflow Inference在您自己的设备上运行视觉模型。对外开放前请检查访问控制、自定义代码和数据上报设置。",
    "audience": "希望在自有硬件上运行目标检测等视觉模型、并需事先了解安全与数据设置的开发者和团队。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Roboflow Inference review",
    "targetKeywords": [
      "roboflow inference 评测",
      "roboflow inference",
      "roboflow 自托管",
      "roboflow inference docker",
      "roboflow inference windows",
      "roboflow inference mac",
      "roboflow inference 离线"
    ],
    "current_models_mentioned": [
      "RF-DETR",
      "YOLOv8",
      "CLIP",
      "SAM2",
      "Florence-2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "NVIDIA Jetson",
      "Raspberry Pi",
      "Apple Silicon",
      "x86-64"
    ],
    "leadAnswerBlock": "**Roboflow Inference以本地AI方式运行视觉模型,并在9001端口提供服务。** **默认情况下服务器不要求登录,会执行Workflows中的自定义Python代码,并定期向Roboflow发送报告。**",
    "quickAnswerTop": {
      "zh": {
        "question": "运行Roboflow Inference前应检查什么?",
        "answer": "三项设置:谁能访问端口、是否允许执行自定义Python、是否向Roboflow发送报告。如果不修改,三者都处于宽松状态。",
        "bullets": [
          "命令行工具默认绑定127.0.0.1,Jetson除外。",
          "用--metrics-disabled或METRICS_ENABLED=False关闭报告。",
          "模型有各自的许可证,与服务器分开。"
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
        "label": "安装之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是Roboflow Inference?",
        "anchor": "what-is-roboflow-inference"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "主要功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "局限与未确认事项",
        "anchor": "who-should-not-use"
      },
      {
        "label": "替代工具",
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
            "text": "据项目介绍,Roboflow Inference是让您的电脑分析图片或摄像头视频,并返回视觉模型识别结果的程序。"
          },
          {
            "type": "plain-terms",
            "text": "启动一次后由其他程序向它发送图片;它是后台服务器,不是照片应用。"
          }
        ],
        "items": [
          "版本:[1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0)发布于2026年12月23日,不适用项目停滞警告。",
          "任务:目标检测与分割、OCR、条形码和二维码读取,以及基础模型。",
          "接口:HTTP API、Python SDK和可视化Workflows。",
          "价格:自行部署的核心部分免费;托管和企业产品收费。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum没有运行过Roboflow Inference,也未检查其网络流量。以下内容来自源代码和文档。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装Roboflow Inference之前",
        "content": "**在其他机器能访问服务器之前,先设置好访问控制、代码执行和数据上报。**",
        "items": [
          "访问:[命令行帮助](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)说明默认没有身份验证。端口发布在127.0.0.1,但Jetson镜像默认使用0.0.0.0。",
          "自定义Python:[默认开启](https://github.com/roboflow/inference/blob/main/inference/core/env.py)。如不需要,请设置`ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False`。",
          "上报:服务器会[定期向Roboflow发送](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py)服务器、模型和设备信息。报告[可能包含请求详情和模型结果](https://github.com/roboflow/inference/blob/main/inference/core/managers/metrics.py),代码会去掉图片。命令行工具会自行设置`METRICS_ENABLED`,需用`--metrics-disabled`停止报告;其他方式请设置`METRICS_ENABLED=False`。",
          "API密钥:使用密钥时,代码还会为Roboflow[记录使用量](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py)。",
          "许可证:核心为Apache 2.0,但[部分目录和模型不同](https://github.com/roboflow/inference/blob/main/LICENSE)。YOLOv8采用AGPL-3.0,企业代码用于生产环境需签合同。",
          "快速开始:README中的命令带有`--dev`,会同时开启构建器页面和Jupyter笔记本服务器。"
        ],
        "note": "查阅日期:2026年12月25日。"
      },
      "overview": {
        "id": "what-is-roboflow-inference",
        "title": "什么是Roboflow Inference?",
        "content": [
          "**Roboflow Inference把电脑或边缘设备变成视觉服务器。** 开发方是Roboflow, Inc.,该公司也销售托管服务。",
          "它可加载CLIP、SAM2、Florence-2等预训练和基础模型,或您自己微调的模型。Workflows把模型与跟踪、计数、通知等步骤串联起来,并可读取网络摄像头和RTSP视频流。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**可通过Python和Docker安装,或从发布页下载桌面安装程序。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "命令行",
            "获取方式": "`pip install inference-cli`,再运行`inference server start`(使用Docker)"
          },
          {
            "项目": "Windows",
            "获取方式": "[发布页的CPU或GPU安装程序](https://github.com/roboflow/inference/releases/tag/v1.12.0)"
          },
          {
            "项目": "macOS",
            "获取方式": "[发布页的DMG](https://github.com/roboflow/inference/releases/tag/v1.12.0),在Apple Silicon上构建"
          },
          {
            "项目": "网站",
            "获取方式": "[inference.roboflow.com](https://inference.roboflow.com)"
          },
          {
            "项目": "源代码",
            "获取方式": "[roboflow/inference](https://github.com/roboflow/inference)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[Roboflow隐私政策](https://roboflow.com/privacy),条款中有链接;本文未阅读"
          },
          {
            "项目": "价格",
            "获取方式": "自部署核心免费"
          }
        ],
        "note": "Roboflow的[服务条款](https://roboflow.com/terms)称其同样适用于Inference服务器。"
      },
      "requirements": {
        "id": "requirements",
        "title": "系统要求",
        "itemHeadings": true,
        "content": [
          "**所需条件取决于安装方式和模型。**"
        ],
        "columns": [
          "条件",
          "来源说明"
        ],
        "rows": [
          {
            "条件": "系统",
            "来源说明": "Linux、Windows、macOS、Jetson、树莓派"
          },
          {
            "条件": "容器方式",
            "来源说明": "Docker和Python"
          },
          {
            "条件": "NVIDIA GPU",
            "来源说明": "可选:CUDA和NVIDIA Container Toolkit"
          },
          {
            "条件": "API密钥",
            "来源说明": "仅私有和微调模型需要"
          },
          {
            "条件": "端口",
            "来源说明": "9001"
          }
        ],
        "note": "README没有给出统一的内存要求;模型越大,硬件要求越高。"
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "content": [
          "**以下是文档列出的功能。**"
        ],
        "items": [
          "图片和视频上的目标检测、分割与分类。",
          "OCR、条形码和二维码读取、模板匹配。",
          "串联模型与逻辑的可视化Workflows。",
          "支持GPU批处理的视频流处理。",
          "Python SDK和自带API页面的REST API。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "模型在您的硬件上运行,但服务器并非完全静默:默认向Roboflow发送的报告包含请求详情和模型结果(不含图片),并通过网络下载模型。",
          "面向Gemini、Claude等外部服务的Workflow模块会把数据发给这些提供商。代码中的`OFFLINE_MODE`可停止上报,其使用条件请查阅厂商文档。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "我们没有检查网络流量。上述内容来自阅读部分源代码,并非审计。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "在自有摄像头或边缘设备上做目标检测的团队。",
          "已经用Roboflow训练或管理模型的开发者。",
          "希望用一个HTTP接口调用多个视觉模型的用户。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "局限与未确认事项",
        "items": [
          "您要找聊天应用或语言模型运行器:它是视觉服务器。",
          "您不能向厂商发送任何数据,也不想维护设置。",
          "您打算不加身份验证就把它暴露到互联网。",
          "所需模型的许可证不适合您的用途。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "替代工具",
        "itemHeadings": true,
        "columns": [
          "工具",
          "侧重点",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[OpenVINO](/zh/power-local-llm/openvino-review)",
            "侧重点": "Intel CPU、GPU和NPU",
            "许可证": "Apache-2.0",
            "主要区别": "工具包,而非视觉服务器"
          },
          {
            "工具": "[Triton Inference Server](/zh/power-local-llm/triton-inference-server-review)",
            "侧重点": "部署多种类型模型",
            "许可证": "BSD-3-Clause",
            "主要区别": "NVIDIA的模型服务器"
          },
          {
            "工具": "[Frigate](/zh/power-local-llm/frigate-review)",
            "侧重点": "摄像头录像",
            "许可证": "MIT",
            "主要区别": "成品视频录像机"
          }
        ],
        "note": "如果需要带检测功能的摄像头录像机,请先看Frigate。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要Roboflow账户吗?",
            "a": "公开和预训练模型不需要。README称私有和微调模型需要账户和API密钥。"
          },
          {
            "q": "本地推理会消耗点数吗?",
            "a": "README称在自有硬件上推理不消耗点数。托管服务需付费。"
          },
          {
            "q": "能在Mac上运行吗?",
            "a": "据项目介绍可以:发布页有在Apple Silicon上构建的DMG,也可用Docker。"
          },
          {
            "q": "全部开源吗?",
            "a": "不是。核心为Apache 2.0,模型遵循各自许可证,企业目录另有许可。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Roboflow Inference适合希望在自有硬件上通过HTTP接口运行视觉模型的人。在多台机器间使用前,请加上身份验证,决定是否允许自定义Python和数据上报,并核对每个模型的许可证。如果只需录像,成品录像机更简单。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub上的README](https://github.com/roboflow/inference#readme)",
          "[许可证说明](https://github.com/roboflow/inference/blob/main/LICENSE)",
          "[版本1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0)",
          "[服务器命令行选项](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)",
          "[服务器设置(env.py)](https://github.com/roboflow/inference/blob/main/inference/core/env.py)",
          "[上报代码(pingback.py)](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py)",
          "[使用量记录代码](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py)",
          "[macOS安装包说明](https://github.com/roboflow/inference/blob/main/app_bundles/osx/README.md)",
          "[Roboflow服务条款](https://roboflow.com/terms)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[OpenVINO评测](/zh/power-local-llm/openvino-review) — Intel工具包。",
          "[Frigate评测](/zh/power-local-llm/frigate-review) — 本地检测的摄像头录像机。",
          "[PaddleOCR评测](/zh/power-local-llm/paddleocr-review) — 文字识别。",
          "[本地AI应用目录](/zh/directory) — 所有工具汇总。"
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
    "theme": "Overview & Reference",
    "title": "مراجعة Roboflow Inference: خادم بلا تسجيل دخول افتراضيًا",
    "seoTitle": "مراجعة Roboflow Inference: خادم بلا تسجيل دخول افتراضيًا",
    "intro": "Roboflow Inference خادم يشغّل نماذج الرؤية الحاسوبية على حاسوبك أو على جهاز طرفي، ونواته برخصة Apache 2.0. يستقبل الصور أو الفيديو ويعيد النتائج عبر واجهة HTTP. تستند هذه المراجعة إلى المستودع الرسمي وشروط الشركة المصنِّعة كما قُرئت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum أداة Roboflow Inference أو يختبرها.",
    "metaDescription": "مراجعة Roboflow Inference: خادم رؤية حاسوبية تستضيفه بنفسك، بلا مصادقة افتراضيًا، ويرسل تقارير إلى Roboflow حتى توقف ذلك.",
    "twitterDescription": "يشغّل Roboflow Inference نماذج الرؤية على جهازك. تحقّق من الوصول والشيفرة المخصصة والتقارير قبل فتحه على الشبكة.",
    "audience": "المطورون والفرق الذين يريدون تشغيل كشف الأجسام أو نماذج رؤية أخرى على عتادهم ويحتاجون إلى معرفة إعدادات الأمان والبيانات أولًا.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Roboflow Inference review",
    "targetKeywords": [
      "مراجعة roboflow inference",
      "roboflow inference",
      "roboflow استضافة ذاتية",
      "roboflow inference docker",
      "roboflow inference windows",
      "roboflow inference mac",
      "roboflow inference دون اتصال"
    ],
    "current_models_mentioned": [
      "RF-DETR",
      "YOLOv8",
      "CLIP",
      "SAM2",
      "Florence-2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "NVIDIA Jetson",
      "Raspberry Pi",
      "Apple Silicon",
      "x86-64"
    ],
    "leadAnswerBlock": "**يشغّل Roboflow Inference نماذج الرؤية ذكاءً اصطناعيًا محليًا ويقدّمها على المنفذ 9001.** **افتراضيًا لا يطلب الخادم تسجيل دخول، وينفّذ شيفرة Python المخصصة في Workflows، ويرسل تقارير دورية إلى Roboflow.**",
    "quickAnswerTop": {
      "ar": {
        "question": "ما الذي يجب التحقق منه قبل تشغيل Roboflow Inference؟",
        "answer": "ثلاثة إعدادات: من يمكنه الوصول إلى المنفذ، وهل يُسمح بتنفيذ Python مخصص، وهل تُرسل تقارير إلى Roboflow. الثلاثة متساهلة ما لم تغيّرها.",
        "bullets": [
          "تربط أداة سطر الأوامر المنفذ بالعنوان 127.0.0.1 إلا على Jetson.",
          "توقف التقارير عبر --metrics-disabled أو METRICS_ENABLED=False.",
          "للنماذج تراخيص خاصة منفصلة عن الخادم."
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
        "label": "ما هو Roboflow Inference؟",
        "anchor": "what-is-roboflow-inference"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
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
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود والنقاط المفتوحة",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "بحسب المشروع، Roboflow Inference برنامج يتيح لحاسوبك تحليل الصور أو فيديو الكاميرات والإبلاغ عما يجده نموذج الرؤية."
          },
          {
            "type": "plain-terms",
            "text": "تشغّله مرة واحدة ثم ترسل إليه برامج أخرى الصور؛ فهو خادم يعمل في الخلفية وليس تطبيق صور."
          }
        ],
        "items": [
          "الإصدار: [1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0) بتاريخ 23 ديسمبر 2026؛ ولا ينطبق تحذير المشروع المتوقف.",
          "المهام: كشف الأجسام وتقسيمها، والتعرف الضوئي على النصوص، وقراءة الباركود ورموز QR، والنماذج الأساسية.",
          "الواجهات: واجهة HTTP وحزمة Python SDK وسير عمل مرئي.",
          "السعر: النواة المستضافة ذاتيًا مجانية، والمنتجات المستضافة وخطط المؤسسات مدفوعة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يشغّل PromptQuorum أداة Roboflow Inference ولم يفحص حركة شبكتها. ما يلي مستمد من الشيفرة المصدرية والمستندات."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Roboflow Inference",
        "content": "**اضبط الوصول وتنفيذ الشيفرة والتقارير قبل أن تصل أجهزة أخرى إلى الخادم.**",
        "items": [
          "الوصول: تقول [مساعدة سطر الأوامر](https://github.com/roboflow/inference/blob/main/inference_cli/server.py) إنه لا توجد مصادقة افتراضيًا. يُنشر المنفذ على 127.0.0.1، لكن صور Jetson تستخدم 0.0.0.0.",
          "Python المخصص: [مفعّل افتراضيًا](https://github.com/roboflow/inference/blob/main/inference/core/env.py). اضبط `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False` إن لم تحتج إليه.",
          "التقارير: [يرسل الخادم دوريًا](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py) معلومات عن الخادم والنماذج والجهاز إلى Roboflow. وقد [تتضمن التقارير تفاصيل الطلبات ونتائج النماذج](https://github.com/roboflow/inference/blob/main/inference/core/managers/metrics.py)، وتحذف الشيفرة الصور. ومع أداة سطر الأوامر أوقفها بالخيار `--metrics-disabled` لأنها تضبط `METRICS_ENABLED` بنفسها؛ وفي غير ذلك اضبط `METRICS_ENABLED=False`.",
          "مفتاح API: عند وجود مفتاح [تسجّل الشيفرة الاستخدام](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py) أيضًا لصالح Roboflow.",
          "التراخيص: النواة برخصة Apache 2.0 لكن [بعض المجلدات والنماذج تختلف](https://github.com/roboflow/inference/blob/main/LICENSE). فنموذج YOLOv8 برخصة AGPL-3.0، وشيفرة المؤسسات تتطلب عقدًا في الإنتاج.",
          "البدء السريع: يستخدم أمر ملف README الخيار `--dev` الذي يفعّل أيضًا صفحة البناء وخادم دفاتر Jupyter."
        ],
        "note": "قُرئت في 25 ديسمبر 2026."
      },
      "overview": {
        "id": "what-is-roboflow-inference",
        "title": "ما هو Roboflow Inference؟",
        "content": [
          "**يحوّل Roboflow Inference الحاسوب أو الجهاز الطرفي إلى خادم رؤية حاسوبية.** تطوره شركة Roboflow, Inc. التي تبيع أيضًا خدمات مستضافة.",
          "يحمّل نماذج مدرّبة مسبقًا ونماذج أساسية مثل CLIP وSAM2 وFlorence-2 أو نماذجك المضبوطة. ويربط Workflows النماذج بخطوات مثل التتبع والعدّ والإشعارات، ويقرأ كاميرات الويب وبث RTSP."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُثبَّت باستخدام Python وDocker أو بمثبّت سطح المكتب من صفحة الإصدارات.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "سطر الأوامر",
            "طريقة الحصول": "`pip install inference-cli` ثم `inference server start` (يستخدم Docker)"
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "[مثبّت CPU أو GPU في صفحة الإصدار](https://github.com/roboflow/inference/releases/tag/v1.12.0)"
          },
          {
            "الخيار": "macOS",
            "طريقة الحصول": "[ملف DMG في صفحة الإصدار](https://github.com/roboflow/inference/releases/tag/v1.12.0)، مبني على Apple Silicon"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[inference.roboflow.com](https://inference.roboflow.com)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[roboflow/inference](https://github.com/roboflow/inference)"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "[سياسة Roboflow](https://roboflow.com/privacy)، مرتبطة من الشروط ولم تُقرأ لهذه المراجعة"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "النواة المستضافة ذاتيًا مجانية"
          }
        ],
        "note": "تنص [شروط الخدمة](https://roboflow.com/terms) لدى Roboflow على أنها تشمل خادم Inference أيضًا."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "itemHeadings": true,
        "content": [
          "**تعتمد المتطلبات على طريقة التثبيت والنموذج.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "النظام",
            "ما تقوله المصادر": "Linux وWindows وmacOS وJetson وRaspberry Pi"
          },
          {
            "البند": "مسار الحاوية",
            "ما تقوله المصادر": "Docker وPython"
          },
          {
            "البند": "معالج NVIDIA",
            "ما تقوله المصادر": "اختياري: CUDA وNVIDIA Container Toolkit"
          },
          {
            "البند": "مفتاح API",
            "ما تقوله المصادر": "للنماذج الخاصة والمضبوطة فقط"
          },
          {
            "البند": "المنفذ",
            "ما تقوله المصادر": "9001"
          }
        ],
        "note": "لا يذكر README رقمًا عامًا للذاكرة؛ فالنماذج الأكبر تتطلب عتادًا أقوى."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": [
          "**هذه هي الوظائف الموثقة.**"
        ],
        "items": [
          "كشف الأجسام وتقسيمها وتصنيفها في الصور والفيديو.",
          "التعرف على النصوص وقراءة الباركود ورموز QR ومطابقة القوالب.",
          "سير عمل مرئي يربط النماذج والمنطق.",
          "التعامل مع بث الفيديو مع تجميع على GPU.",
          "حزمة Python SDK وواجهة REST مع صفحات توثيق مدمجة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "تعمل النماذج على عتادك، لكن الخادم ليس صامتًا: فهو يرسل إلى Roboflow افتراضيًا تقارير تتضمن تفاصيل الطلبات ونتائج النماذج دون الصور، ويحمّل النماذج عبر الشبكة.",
          "كتل Workflows الخاصة بخدمات خارجية مثل Gemini أو Claude ترسل البيانات إلى تلك الجهات. ويوقف `OFFLINE_MODE` في الشيفرة التقارير؛ راجع وثائق الشركة لشروطه."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نفحص حركة الشبكة. هذه النقاط مستمدة من قراءة أجزاء من الشيفرة وليست تدقيقًا."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "الفرق التي تكشف الأجسام عبر كاميرات أو أجهزة تتحكم بها.",
          "المطورون الذين يدرّبون النماذج أو يديرونها عبر Roboflow.",
          "المستخدمون الذين يريدون واجهة HTTP واحدة لعدة نماذج رؤية."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "الحدود والنقاط المفتوحة",
        "items": [
          "تبحث عن تطبيق محادثة أو مشغّل نماذج لغوية: هذا خادم رؤية.",
          "لا يمكنك إرسال أي بيانات إلى الشركة ولا تريد إدارة الإعدادات.",
          "تنوي كشفه على الإنترنت دون إضافة مصادقة.",
          "رخصة النموذج الذي تحتاجه لا تناسب استخدامك."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "البدائل",
        "itemHeadings": true,
        "columns": [
          "الأداة",
          "التركيز",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "الأداة": "[OpenVINO](/ar/power-local-llm/openvino-review)",
            "التركيز": "معالجات Intel وGPU وNPU",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "مجموعة أدوات وليست خادم رؤية"
          },
          {
            "الأداة": "[Triton Inference Server](/ar/power-local-llm/triton-inference-server-review)",
            "التركيز": "تقديم أنواع كثيرة من النماذج",
            "الترخيص": "BSD-3-Clause",
            "الفرق الرئيسي": "خادم نماذج من NVIDIA"
          },
          {
            "الأداة": "[Frigate](/ar/power-local-llm/frigate-review)",
            "التركيز": "تسجيل الكاميرات",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "مسجّل فيديو جاهز"
          }
        ],
        "note": "إن أردت مسجّل كاميرات مع كشف فابدأ بـ Frigate."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى حساب Roboflow؟",
            "a": "ليس للنماذج العامة والمدرّبة مسبقًا. يذكر README أن النماذج الخاصة والمضبوطة تتطلب حسابًا ومفتاح API."
          },
          {
            "q": "هل يستهلك الحساب المحلي أرصدة؟",
            "a": "يذكر README أن التشغيل على عتادك لا يستهلك أرصدة. أما الخدمات المستضافة فمدفوعة."
          },
          {
            "q": "هل يعمل على Mac؟",
            "a": "نعم بحسب المشروع: يوجد ملف DMG مبني على Apple Silicon في صفحة الإصدار، وهناك طريق Docker."
          },
          {
            "q": "هل كل شيء مفتوح المصدر؟",
            "a": "لا. النواة برخصة Apache 2.0، وللنماذج تراخيصها، ولمجلدات المؤسسات رخصة منفصلة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Roboflow Inference من يريد تشغيل نماذج الرؤية على عتاده خلف واجهة HTTP. قبل استخدامه خارج جهاز واحد أضف مصادقة، وقرر بشأن Python المخصص والتقارير، وتحقق من رخصة كل نموذج. وإن أردت تسجيل الكاميرات فقط فالمسجّل الجاهز أبسط."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README على GitHub](https://github.com/roboflow/inference#readme)",
          "[نظرة على التراخيص](https://github.com/roboflow/inference/blob/main/LICENSE)",
          "[الإصدار 1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0)",
          "[خيارات خادم سطر الأوامر](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)",
          "[إعدادات الخادم (env.py)](https://github.com/roboflow/inference/blob/main/inference/core/env.py)",
          "[شيفرة التقارير (pingback.py)](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py)",
          "[شيفرة تتبع الاستخدام](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py)",
          "[ملاحظات حزمة macOS](https://github.com/roboflow/inference/blob/main/app_bundles/osx/README.md)",
          "[شروط خدمة Roboflow](https://roboflow.com/terms)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة OpenVINO](/ar/power-local-llm/openvino-review) — مجموعة أدوات Intel.",
          "[مراجعة Frigate](/ar/power-local-llm/frigate-review) — مسجّل كاميرات بكشف محلي.",
          "[مراجعة PaddleOCR](/ar/power-local-llm/paddleocr-review) — التعرف على النصوص.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — كل الأدوات في مكان واحد."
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
    "theme": "Overview & Reference",
    "title": "Roboflow Inference 리뷰: 기본값은 로그인 없음",
    "seoTitle": "Roboflow Inference 리뷰: 기본값은 로그인 없음",
    "intro": "Roboflow Inference는 컴퓨터 비전 모델을 내 컴퓨터나 엣지 장비에서 실행하는 서버이며 핵심부는 Apache 2.0입니다. 이미지나 영상을 받아 HTTP 인터페이스로 결과를 돌려줍니다. 이 리뷰는 2026년 12월 25일에 읽은 공식 저장소와 제조사 약관을 바탕으로 합니다. PromptQuorum은 Roboflow Inference를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Roboflow Inference 리뷰. 직접 운영하는 컴퓨터 비전 서버로, 기본값에서는 인증이 없고 끄기 전까지 Roboflow에 보고를 보냅니다. 설치, 보안, 라이선스를 정리합니다.",
    "twitterDescription": "Roboflow Inference는 내 장비에서 비전 모델을 실행합니다. 네트워크에 열기 전에 인증, 사용자 코드, 보고 설정을 확인하세요.",
    "audience": "객체 검출 같은 비전 모델을 자체 하드웨어에서 돌리려 하고 보안과 데이터 설정을 먼저 알아야 하는 개발자와 팀.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Roboflow Inference review",
    "targetKeywords": [
      "roboflow inference 리뷰",
      "roboflow inference",
      "roboflow 자체 호스팅",
      "roboflow inference docker",
      "roboflow inference windows",
      "roboflow inference mac",
      "roboflow inference 오프라인"
    ],
    "current_models_mentioned": [
      "RF-DETR",
      "YOLOv8",
      "CLIP",
      "SAM2",
      "Florence-2"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "NVIDIA Jetson",
      "Raspberry Pi",
      "Apple Silicon",
      "x86-64"
    ],
    "leadAnswerBlock": "**Roboflow Inference는 비전 모델을 로컬 AI로 실행해 9001 포트에서 제공합니다.** **기본값에서 서버는 로그인을 요구하지 않고, Workflows의 사용자 Python 코드를 실행하며, Roboflow에 주기적으로 보고를 보냅니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Roboflow Inference를 실행하기 전에 무엇을 확인해야 하나요?",
        "answer": "누가 포트에 접근할 수 있는지, 사용자 Python 실행을 허용할지, Roboflow로 보고를 보낼지 세 가지입니다. 바꾸지 않으면 모두 느슨한 상태입니다.",
        "bullets": [
          "명령줄 도구는 Jetson을 제외하면 127.0.0.1에 바인딩합니다.",
          "--metrics-disabled 또는 METRICS_ENABLED=False로 보고를 끕니다.",
          "모델에는 서버와 별개의 라이선스가 있습니다."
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
        "label": "설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Roboflow Inference란?",
        "anchor": "what-is-roboflow-inference"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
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
        "label": "누구에게 맞나",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 미확인 사항",
        "anchor": "who-should-not-use"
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "프로젝트 설명에 따르면 Roboflow Inference는 이미지나 카메라 영상을 내 컴퓨터에서 분석해 비전 모델이 찾은 것을 알려주는 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "한 번 실행하면 다른 프로그램이 이미지를 보냅니다. 사진 앱이 아니라 백그라운드 서버입니다."
          }
        ],
        "items": [
          "버전: [1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0) 릴리스는 2026년 12월 23일 자이며 방치 프로젝트 경고는 해당하지 않습니다.",
          "작업: 객체 검출과 분할, OCR, 바코드와 QR 읽기, 파운데이션 모델.",
          "인터페이스: HTTP API, Python SDK, 시각적 Workflows.",
          "가격: 직접 운영하는 핵심부는 무료이며 호스팅 및 기업용 제품은 유료입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Roboflow Inference를 실행하지 않았고 네트워크 트래픽도 조사하지 않았습니다. 아래 내용은 소스 코드와 문서에 근거합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Roboflow Inference 설치 전에",
        "content": "**다른 장비가 서버에 접근하기 전에 접근 권한, 코드 실행, 보고 설정을 정하세요.**",
        "items": [
          "접근: [명령줄 도움말](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)에 따르면 기본값에 인증이 없습니다. 127.0.0.1에 게시하지만 Jetson 이미지는 0.0.0.0이 기본입니다.",
          "사용자 Python: [기본적으로 켜져](https://github.com/roboflow/inference/blob/main/inference/core/env.py) 있습니다. 필요 없으면 `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False`로 설정하세요.",
          "보고: 서버는 서버, 모델, 장비 정보를 Roboflow에 [주기적으로 보냅니다](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py). 보고에는 [요청 정보와 모델 결과가 포함될 수 있으며](https://github.com/roboflow/inference/blob/main/inference/core/managers/metrics.py) 이미지는 코드가 제거합니다. 명령줄 도구는 `METRICS_ENABLED`를 직접 설정하므로 `--metrics-disabled`로 중지하고, 그 밖의 경우에는 `METRICS_ENABLED=False`로 설정합니다.",
          "API 키: 키가 있으면 코드가 Roboflow용으로 [사용량도 기록](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py)합니다.",
          "라이선스: 핵심부는 Apache 2.0이지만 [일부 폴더와 모델은 다릅니다](https://github.com/roboflow/inference/blob/main/LICENSE). YOLOv8은 AGPL-3.0이며 기업용 코드는 운영 환경에서 계약이 필요합니다.",
          "빠른 시작: README 명령은 `--dev`를 사용해 빌더 페이지와 Jupyter 노트북 서버도 켭니다."
        ],
        "note": "2026년 12월 25일 확인."
      },
      "overview": {
        "id": "what-is-roboflow-inference",
        "title": "Roboflow Inference란?",
        "content": [
          "**Roboflow Inference는 컴퓨터나 엣지 장비를 비전 서버로 만듭니다.** 개발사는 Roboflow, Inc.이며 호스팅 서비스도 판매합니다.",
          "CLIP, SAM2, Florence-2 같은 사전 학습 및 파운데이션 모델이나 직접 미세 조정한 모델을 불러옵니다. Workflows는 추적, 계수, 알림 같은 단계를 모델과 연결합니다. 웹캠과 RTSP 카메라도 읽습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**Python과 Docker로 설치하거나 릴리스 페이지의 데스크톱 설치 파일을 씁니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "명령줄",
            "받는 방법": "`pip install inference-cli` 후 `inference server start`(Docker 사용)"
          },
          {
            "항목": "Windows",
            "받는 방법": "[릴리스 페이지의 CPU/GPU 설치 파일](https://github.com/roboflow/inference/releases/tag/v1.12.0)"
          },
          {
            "항목": "macOS",
            "받는 방법": "[릴리스 페이지의 DMG](https://github.com/roboflow/inference/releases/tag/v1.12.0), Apple Silicon에서 빌드"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[inference.roboflow.com](https://inference.roboflow.com)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[roboflow/inference](https://github.com/roboflow/inference)"
          },
          {
            "항목": "개인정보",
            "받는 방법": "[Roboflow 개인정보 처리방침](https://roboflow.com/privacy), 약관에 링크됨. 이 글에서는 읽지 않음"
          },
          {
            "항목": "가격",
            "받는 방법": "자체 운영 핵심부 무료"
          }
        ],
        "note": "Roboflow의 [서비스 약관](https://roboflow.com/terms)은 Inference 서버에도 적용된다고 밝힙니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "itemHeadings": true,
        "content": [
          "**필요 사항은 설치 방식과 모델에 따라 다릅니다.**"
        ],
        "columns": [
          "구분",
          "출처 내용"
        ],
        "rows": [
          {
            "구분": "시스템",
            "출처 내용": "Linux, Windows, macOS, Jetson, Raspberry Pi"
          },
          {
            "구분": "컨테이너 방식",
            "출처 내용": "Docker와 Python"
          },
          {
            "구분": "NVIDIA GPU",
            "출처 내용": "선택: CUDA와 NVIDIA Container Toolkit"
          },
          {
            "구분": "API 키",
            "출처 내용": "비공개·미세 조정 모델에만 필요"
          },
          {
            "구분": "포트",
            "출처 내용": "9001"
          }
        ],
        "note": "README는 공통 메모리 수치를 제시하지 않습니다. 큰 모델일수록 성능이 더 필요합니다."
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "content": [
          "**문서에 나온 기능은 다음과 같습니다.**"
        ],
        "items": [
          "이미지와 영상의 객체 검출, 분할, 분류.",
          "OCR, 바코드와 QR 읽기, 템플릿 매칭.",
          "모델과 로직을 연결하는 시각적 Workflows.",
          "GPU 배칭을 쓰는 영상 스트림 처리.",
          "Python SDK와 API 페이지가 내장된 REST API."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "모델은 내 장비에서 실행되지만 서버가 조용한 것은 아닙니다. 기본값에서 이미지를 제외한 요청 정보와 모델 결과가 담긴 보고를 Roboflow에 보내고 네트워크로 모델을 내려받습니다.",
          "Gemini나 Claude 같은 외부 서비스용 Workflow 블록은 해당 제공업체에 데이터를 보냅니다. 코드의 `OFFLINE_MODE`는 보고를 중지하며, 사용 조건은 제조사 문서를 확인하세요."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "네트워크 트래픽은 조사하지 않았습니다. 위 내용은 소스 코드 일부를 읽은 것이며 감사가 아닙니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 맞나",
        "items": [
          "자체 카메라나 엣지 장비에서 객체 검출을 하는 팀.",
          "이미 Roboflow로 모델을 학습하거나 관리하는 개발자.",
          "여러 비전 모델을 하나의 HTTP 인터페이스로 쓰려는 사용자."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "한계와 미확인 사항",
        "items": [
          "채팅 앱이나 언어 모델 실행기를 찾는 경우: 이것은 비전 서버입니다.",
          "제조사에 어떤 데이터도 보낼 수 없고 설정 관리도 원치 않는 경우.",
          "인증을 추가하지 않고 인터넷에 공개하려는 경우.",
          "필요한 모델의 라이선스가 용도에 맞지 않는 경우."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "대안",
        "itemHeadings": true,
        "columns": [
          "도구",
          "중점",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[OpenVINO](/ko/power-local-llm/openvino-review)",
            "중점": "Intel CPU, GPU, NPU",
            "라이선스": "Apache-2.0",
            "주요 차이": "툴킷이며 비전 서버가 아님"
          },
          {
            "도구": "[Triton Inference Server](/ko/power-local-llm/triton-inference-server-review)",
            "중점": "다양한 모델 서빙",
            "라이선스": "BSD-3-Clause",
            "주요 차이": "NVIDIA의 모델 서버"
          },
          {
            "도구": "[Frigate](/ko/power-local-llm/frigate-review)",
            "중점": "카메라 녹화",
            "라이선스": "MIT",
            "주요 차이": "완성형 영상 녹화기"
          }
        ],
        "note": "검출 기능이 있는 카메라 녹화기가 필요하면 Frigate를 먼저 보세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Roboflow 계정이 필요한가요?",
            "a": "공개 및 사전 학습 모델에는 필요 없습니다. README에 따르면 비공개·미세 조정 모델에는 계정과 API 키가 필요합니다."
          },
          {
            "q": "로컬 추론은 크레딧을 쓰나요?",
            "a": "README에 따르면 자체 하드웨어 추론은 크레딧을 쓰지 않습니다. 호스팅 서비스는 과금됩니다."
          },
          {
            "q": "Mac에서 실행되나요?",
            "a": "프로젝트에 따르면 가능합니다. 릴리스 페이지에 Apple Silicon에서 빌드한 DMG가 있고 Docker 방식도 있습니다."
          },
          {
            "q": "전부 오픈 소스인가요?",
            "a": "아닙니다. 핵심부는 Apache 2.0, 모델은 각자의 라이선스, 기업용 폴더는 별도 라이선스입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Roboflow Inference는 비전 모델을 자체 하드웨어에서 HTTP 인터페이스로 운영하려는 사람에게 맞습니다. 한 대를 넘어 사용하기 전에 인증을 추가하고, 사용자 Python과 보고 설정을 결정하며, 모델마다 라이선스를 확인하세요. 카메라 녹화만 필요하면 완성형 녹화기가 더 간단합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/roboflow/inference#readme)",
          "[라이선스 개요](https://github.com/roboflow/inference/blob/main/LICENSE)",
          "[릴리스 1.12.0](https://github.com/roboflow/inference/releases/tag/v1.12.0)",
          "[명령줄 서버 옵션](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)",
          "[서버 설정(env.py)](https://github.com/roboflow/inference/blob/main/inference/core/env.py)",
          "[보고 코드(pingback.py)](https://github.com/roboflow/inference/blob/main/inference/core/managers/pingback.py)",
          "[사용량 기록 코드](https://github.com/roboflow/inference/blob/main/inference/usage_tracking/collector.py)",
          "[macOS 패키지 안내](https://github.com/roboflow/inference/blob/main/app_bundles/osx/README.md)",
          "[Roboflow 서비스 약관](https://roboflow.com/terms)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OpenVINO 리뷰](/ko/power-local-llm/openvino-review) — Intel 툴킷.",
          "[Frigate 리뷰](/ko/power-local-llm/frigate-review) — 로컬 검출 카메라 녹화기.",
          "[PaddleOCR 리뷰](/ko/power-local-llm/paddleocr-review) — 문자 인식.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 모든 도구를 한곳에서."
        ]
      }
    }
  },
}
