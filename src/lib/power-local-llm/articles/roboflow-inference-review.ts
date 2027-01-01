// Roboflow Inference Review (Roboflow, Inc.)
// Slug: roboflow-inference-review. Sources read 2026-12-25 (no hands-on testing): github.com/roboflow/inference (README, LICENSE, LICENSE.core,
// release v1.12.0, inference_cli/server.py and lib/container_adapter.py, inference/core/env.py, managers/pingback.py, usage_tracking, app_bundles/osx),
// roboflow.com/terms (company address).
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
    "originalSource": "https://github.com/roboflow/inference",
    "nugget": {
      "angle": "vision models and Workflows on your own hardware",
      "fact": "Per the README, Inference runs vision models and chained visual Workflows on your own machine, from cloud servers to small edge devices.",
      "sourceUrl": "https://github.com/roboflow/inference#readme",
      "readDate": "2027-01-01"
    },
    "theme": "Overview & Reference",
    "title": "Roboflow Inference Review: Vision AI on Your Own Hardware",
    "seoTitle": "Roboflow Inference Review: Vision AI on Your Own Hardware",
    "intro": "Roboflow Inference is a server that runs computer vision models on your own computer or edge device, with an Apache-2.0 core. It takes images or video and returns results over an HTTP interface.",
    "metaDescription": "Roboflow Inference serves vision models and visual Workflows on your own machine, from Raspberry Pi to NVIDIA GPU. Setup, security and privacy explained.",
    "twitterDescription": "Roboflow Inference review: self-hosted vision models and Workflows. Setup, hardware, security settings and reporting.",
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
    "leadAnswerBlock": "**Roboflow Inference runs vision models and multi-step visual Workflows on your own hardware behind one API, per the project from a Raspberry Pi to an NVIDIA GPU.** It listens on port 9001. Before other machines can reach it, turn on authentication and decide about custom Python and reporting.",
    "quickAnswerTop": {
      "en": {
        "question": "What should you check before running Roboflow Inference?",
        "answer": "Roboflow Inference runs vision models on your own hardware. Before others can reach it, check three settings: who can reach the port, whether custom Python may run, and whether reports go to Roboflow.",
        "bullets": [
          "The command-line tool binds to 127.0.0.1, except on Jetson.",
          "Reports are switched off with --metrics-disabled or METRICS_ENABLED=False.",
          "Models have their own licenses, separate from the server."
        ],
        "updatedDate": "2027-01"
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
        "label": "How to Set Up Roboflow Inference",
        "anchor": "setup"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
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
          "Version: release [1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0) dates from December 31, 2026; no stale-project warning applies.",
          "Tasks: object detection and segmentation, OCR, barcode and QR reading, and foundation models.",
          "Interfaces: an HTTP API, a Python SDK and visual Workflows.",
          "Price: the self-hosted core is free; hosted and enterprise products are paid."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, source code, documentation and terms, read on 1 January 2027. Not hands-on tested by PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Roboflow Inference",
        "content": "**Set up access, code execution and reporting before other machines can reach the server.**",
        "items": [
          "Access: the [command-line help](https://github.com/roboflow/inference/blob/main/inference_cli/server.py) says there is no authentication by default. It publishes on 127.0.0.1, but Jetson images default to 0.0.0.0. The [security page](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security) explains how to turn on authentication.",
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
            "How to get it": "[installer on the release page](https://github.com/roboflow/inference/releases/tag/v1.13.0)"
          },
          {
            "Option": "macOS",
            "How to get it": "[DMG on the release page](https://github.com/roboflow/inference/releases/tag/v1.13.0), built on Apple Silicon"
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
            "How to get it": "[Roboflow privacy policy](https://roboflow.com/privacy), linked from the terms"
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
        "note": "Larger models need stronger hardware."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Roboflow Inference",
        "content": [
          "**The standard route from the documentation:**"
        ],
        "numberedItems": [
          "Install Docker.",
          "Run `pip install inference-cli`.",
          "Run `inference server start`; it pulls the matching image and publishes port 9001 on `127.0.0.1`.",
          "Check it with `inference server status`.",
          "Call it with the Python SDK (`pip install inference-sdk`) or the REST API; the API pages are at `/docs` on port 9001."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "**Your own models:** self-host fine-tuned models; private ones need a Roboflow account and API key.",
          "**Foundation models:** Florence-2, CLIP and SAM2 are among those the README names.",
          "**On your hardware:** the README says images and video you run on your own machine use no credits."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Count objects on a camera.** Build a Workflow that detects, tracks and counts on a webcam or RTSP stream.",
          "**Read codes and text.** Combine a model with OCR, barcode or QR reading.",
          "**Compare two models.** The README example runs YOLOv8 and YOLOv11 on one image.",
          "**Send a notification.** Let a Workflow alert you when an event happens."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Opening the port without access control.** The [security page](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security) says never to publish port 9001 to the internet without authentication and TLS; `-p 9001:9001` in Docker means every interface.",
          "**Leaving custom Python on for others.** On a reachable server the same page calls it remote code execution; set `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False`.",
          "**Expecting GPU speed in Docker on a Mac.** Per the [Mac guide](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/mac), containers cannot use Apple’s GPU.",
          "**Closing the Windows server window.** With the installer, the [Windows guide](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/windows) says to leave it open while you use the server."
        ]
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
          "Models run on your own hardware. By default the server also reports to Roboflow, including request details and model results without the images, and it downloads models over the network.",
          "Workflow blocks for outside services such as Gemini or Claude send data to those providers. `OFFLINE_MODE` in the code stops the reports; check the maker's documentation for its conditions."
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
        "title": "Who Should Look Elsewhere",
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
          "[Install and security documentation](https://docs.roboflow.com/deployment/self-hosted/inference-server): platforms, install steps and security advice, read 1 January 2027.",
          "[Release 1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0)",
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
      "headline": "Roboflow Inference Review: Vision AI on Your Own Hardware",
      "description": "Roboflow Inference serves vision models and visual Workflows on your own machine, from Raspberry Pi to NVIDIA GPU. Setup, security and privacy explained.",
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
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Roboflow Inference Review: Bild-KI auf eigener Hardware",
    "seoTitle": "Roboflow Inference Review: Bild-KI auf eigener Hardware",
    "intro": "Roboflow Inference ist ein Server, der Computer-Vision-Modelle auf eigenem Rechner oder Edge-Gerät ausführt; der Kern steht unter Apache-2.0. Er nimmt Bilder oder Video an und liefert Ergebnisse über HTTP.",
    "metaDescription": "Roboflow Inference betreibt Bildmodelle und Workflows auf Ihrem Rechner, vom Raspberry Pi bis zur NVIDIA-GPU. Einrichtung, Sicherheit und Datenschutz.",
    "twitterDescription": "Roboflow Inference Review: selbst gehostete Bildmodelle und Workflows. Einrichtung, Hardware, Sicherheit und Berichte.",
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
    "leadAnswerBlock": "**Roboflow Inference betreibt Bildmodelle und mehrstufige visuelle Workflows auf eigener Hardware hinter einer API, laut Projekt vom Raspberry Pi bis zur NVIDIA-GPU.** Der Server lauscht auf Port 9001. Schalten Sie die Anmeldung ein und entscheiden Sie über eigenen Python-Code und Berichte, bevor andere Geräte ihn erreichen.",
    "quickAnswerTop": {
      "de": {
        "question": "Was sollten Sie vor dem Betrieb von Roboflow Inference prüfen?",
        "answer": "Roboflow Inference betreibt Bildmodelle auf eigener Hardware. Prüfen Sie vor dem Zugriff durch andere drei Einstellungen: wer den Port erreicht, ob eigener Python-Code laufen darf und ob Berichte an Roboflow gehen.",
        "bullets": [
          "Das Kommandozeilenwerkzeug bindet an 127.0.0.1, außer auf Jetson.",
          "Meldungen schalten --metrics-disabled oder METRICS_ENABLED=False ab.",
          "Modelle haben eigene Lizenzen, getrennt vom Server."
        ],
        "updatedDate": "2027-01"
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
        "label": "Roboflow Inference einrichten",
        "anchor": "setup"
      },
      {
        "label": "Unterstützung für lokale Modelle",
        "anchor": "local-models"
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
          "Version: Release [1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0) vom 31. Dezember 2026; keine Inaktivitätswarnung.",
          "Aufgaben: Objekterkennung und Segmentierung, OCR, Barcode- und QR-Lesen sowie Foundation-Modelle.",
          "Schnittstellen: HTTP-API, Python-SDK und visuelle Workflows.",
          "Preis: Der selbst gehostete Kern ist kostenlos; gehostete und Enterprise-Produkte kosten Geld."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Quellcode, Dokumentation und Nutzungsbedingungen, gelesen am 1. Januar 2027. Von PromptQuorum nicht selbst ausprobiert."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Roboflow Inference",
        "content": "**Regeln Sie Zugriff, Codeausführung und Meldungen, bevor andere Rechner den Server erreichen.**",
        "items": [
          "Zugriff: Laut [Hilfetext der Kommandozeile](https://github.com/roboflow/inference/blob/main/inference_cli/server.py) gibt es ab Werk keine Anmeldung. Veröffentlicht wird auf 127.0.0.1, bei Jetson-Images aber standardmäßig auf 0.0.0.0. Wie man die Anmeldung einschaltet, erklärt die [Sicherheitsseite](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security).",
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
            "So geht es": "[Installer auf der Release-Seite](https://github.com/roboflow/inference/releases/tag/v1.13.0)"
          },
          {
            "Option": "macOS",
            "So geht es": "[DMG auf der Release-Seite](https://github.com/roboflow/inference/releases/tag/v1.13.0), auf Apple Silicon gebaut"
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
            "So geht es": "[Datenschutzerklärung von Roboflow](https://roboflow.com/privacy), aus den Nutzungsbedingungen verlinkt"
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
        "note": "Größere Modelle brauchen stärkere Hardware."
      },
      "setup": {
        "id": "setup",
        "title": "Roboflow Inference einrichten",
        "content": [
          "**Der Standardweg laut Dokumentation:**"
        ],
        "numberedItems": [
          "Docker installieren.",
          "`pip install inference-cli` ausführen.",
          "`inference server start` ausführen; das passende Image wird geladen und Port 9001 auf `127.0.0.1` veröffentlicht.",
          "Mit `inference server status` prüfen.",
          "Über das Python-SDK (`pip install inference-sdk`) oder die REST-API ansprechen; die API-Seiten liegen unter `/docs` auf Port 9001."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung für lokale Modelle",
        "items": [
          "**Eigene Modelle:** feinabgestimmte Modelle selbst hosten; private brauchen ein Roboflow-Konto mit API-Schlüssel.",
          "**Foundation-Modelle:** Die README nennt unter anderem Florence-2, CLIP und SAM2.",
          "**Auf eigener Hardware:** Laut README verbrauchen Bilder und Videos auf dem eigenen Rechner keine Credits."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Objekte an der Kamera zählen.** Ein Workflow erkennt, verfolgt und zählt in Webcam- oder RTSP-Streams.",
          "**Codes und Text lesen.** Ein Modell mit OCR, Barcode- oder QR-Erkennung kombinieren.",
          "**Zwei Modelle vergleichen.** Das README-Beispiel lässt YOLOv8 und YOLOv11 über ein Bild laufen.",
          "**Benachrichtigen.** Ein Workflow meldet sich bei einem Ereignis."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Port ohne Zugriffsschutz öffnen.** Laut [Sicherheitsseite](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security) nie ohne Anmeldung und TLS ins Internet stellen; `-p 9001:9001` in Docker heißt: alle Schnittstellen.",
          "**Eigenen Python-Code für andere aktiv lassen.** Auf einem erreichbaren Server nennt dieselbe Seite das Remote-Code-Ausführung; `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False` setzen.",
          "**GPU-Tempo in Docker auf dem Mac erwarten.** Laut [Mac-Anleitung](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/mac) können Container die Apple-GPU nicht nutzen.",
          "**Das Windows-Serverfenster schließen.** Beim Installer soll es laut [Windows-Anleitung](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/windows) während der Nutzung offen bleiben."
        ]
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
          "Die Modelle laufen auf Ihrer Hardware. Standardmäßig meldet der Server außerdem an Roboflow, darunter Anfragedetails und Modellergebnisse ohne die Bilder, und er lädt Modelle über das Netz.",
          "Workflow-Blöcke für fremde Dienste wie Gemini oder Claude senden Daten an diese Anbieter. `OFFLINE_MODE` im Code stoppt die Meldungen; die Bedingungen dafür stehen in der Herstellerdokumentation."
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
        "title": "Für wen es weniger passt",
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
          "[Installations- und Sicherheitsdoku](https://docs.roboflow.com/deployment/self-hosted/inference-server): Plattformen, Schritte und Sicherheitshinweise, gelesen am 1. Januar 2027.",
          "[Release 1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0)",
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
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Roboflow Inference Review : vision IA sur votre matériel",
    "seoTitle": "Roboflow Inference Review : vision IA sur votre matériel",
    "intro": "Roboflow Inference est un serveur qui exécute des modèles de vision par ordinateur sur votre machine ou un appareil edge, avec un cœur sous Apache-2.0. Il reçoit des images ou de la vidéo et renvoie les résultats en HTTP.",
    "metaDescription": "Roboflow Inference sert des modèles de vision et des workflows visuels sur votre machine, du Raspberry Pi au GPU NVIDIA. Installation, sécurité et données.",
    "twitterDescription": "Roboflow Inference Review : modèles de vision et workflows auto-hébergés. Installation, matériel, sécurité et rapports.",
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
    "leadAnswerBlock": "**Roboflow Inference exécute des modèles de vision et des workflows visuels en plusieurs étapes sur votre matériel, derrière une seule API, du Raspberry Pi au GPU NVIDIA selon le projet.** Il écoute sur le port 9001. Avant de le rendre accessible à d’autres machines, activez l’authentification et décidez pour le Python personnalisé et les rapports.",
    "quickAnswerTop": {
      "fr": {
        "question": "Que vérifier avant de lancer Roboflow Inference ?",
        "answer": "Roboflow Inference exécute des modèles de vision sur votre matériel. Avant que d’autres puissent y accéder, vérifiez trois réglages : qui atteint le port, si du Python personnalisé peut s’exécuter et si des rapports partent vers Roboflow.",
        "bullets": [
          "L’outil en ligne de commande écoute sur 127.0.0.1, sauf sur Jetson.",
          "Les rapports se coupent avec --metrics-disabled ou METRICS_ENABLED=False.",
          "Les modèles ont leurs propres licences, distinctes du serveur."
        ],
        "updatedDate": "2027-01"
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
        "label": "Installer Roboflow Inference",
        "anchor": "setup"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’usage",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
          "Version : la [1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0) date du 31 décembre 2026 ; aucun avertissement d’inactivité.",
          "Tâches : détection et segmentation d’objets, OCR, lecture de codes-barres et QR, modèles de fondation.",
          "Interfaces : API HTTP, SDK Python et Workflows visuels.",
          "Prix : le cœur auto-hébergé est gratuit ; les offres hébergées et entreprise sont payantes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, le code source, la documentation et les conditions, lus le 1er janvier 2027. Non testé en pratique par PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer Roboflow Inference",
        "content": "**Réglez l’accès, l’exécution de code et les rapports avant que d’autres machines atteignent le serveur.**",
        "items": [
          "Accès : selon l’[aide en ligne de commande](https://github.com/roboflow/inference/blob/main/inference_cli/server.py), il n’y a pas d’authentification par défaut. Le port est publié sur 127.0.0.1, mais les images Jetson utilisent 0.0.0.0. La [page sécurité](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security) explique comment activer l’authentification.",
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
            "Comment l'obtenir": "[installateur sur la page des versions](https://github.com/roboflow/inference/releases/tag/v1.13.0)"
          },
          {
            "Option": "macOS",
            "Comment l'obtenir": "[DMG sur la page des versions](https://github.com/roboflow/inference/releases/tag/v1.13.0), construit sur Apple Silicon"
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
            "Comment l'obtenir": "[Politique de confidentialité de Roboflow](https://roboflow.com/privacy), liée depuis les conditions"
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
        "note": "Les modèles plus gros demandent un matériel plus puissant."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Roboflow Inference",
        "content": [
          "**La voie standard de la documentation :**"
        ],
        "numberedItems": [
          "Installer Docker.",
          "Lancer `pip install inference-cli`.",
          "Lancer `inference server start` ; l’image adaptée est téléchargée et le port 9001 publié sur `127.0.0.1`.",
          "Vérifier avec `inference server status`.",
          "Interroger le serveur avec le SDK Python (`pip install inference-sdk`) ou l’API REST ; les pages d’API sont sous `/docs` sur le port 9001."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "items": [
          "**Vos modèles :** hébergez vos modèles ajustés ; les modèles privés demandent un compte Roboflow et une clé API.",
          "**Modèles de fondation :** le README cite notamment Florence-2, CLIP et SAM2.",
          "**Sur votre matériel :** selon le README, images et vidéos traitées chez vous ne consomment pas de crédits."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "**Compter des objets sur une caméra.** Un workflow détecte, suit et compte sur un flux webcam ou RTSP.",
          "**Lire codes et texte.** Combinez un modèle avec l’OCR ou la lecture de codes-barres et QR.",
          "**Comparer deux modèles.** L’exemple du README lance YOLOv8 et YOLOv11 sur une image.",
          "**Envoyer une alerte.** Un workflow vous prévient quand un événement se produit."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Ouvrir le port sans contrôle d’accès.** La [page sécurité](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security) demande de ne jamais publier le port 9001 sur internet sans authentification ni TLS ; `-p 9001:9001` dans Docker vise toutes les interfaces.",
          "**Laisser le Python personnalisé actif pour d’autres.** Sur un serveur accessible, la même page parle d’exécution de code à distance ; mettez `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False`.",
          "**Attendre le GPU dans Docker sur Mac.** Selon le [guide Mac](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/mac), les conteneurs ne peuvent pas utiliser le GPU Apple.",
          "**Fermer la fenêtre du serveur Windows.** Avec l’installateur, le [guide Windows](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/windows) demande de la laisser ouverte pendant l’usage."
        ]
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
          "Les modèles tournent sur votre matériel. Par défaut, le serveur envoie aussi des rapports à Roboflow, dont des détails de requêtes et des résultats de modèles sans les images, et il télécharge les modèles par le réseau.",
          "Les blocs de Workflow pour des services externes comme Gemini ou Claude envoient des données à ces fournisseurs. `OFFLINE_MODE` dans le code arrête les rapports ; voyez la documentation de l’éditeur pour ses conditions."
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
        "title": "Pour qui ce n’est pas adapté",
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
          "[Documentation d’installation et de sécurité](https://docs.roboflow.com/deployment/self-hosted/inference-server) : plateformes, étapes et conseils, lue le 1er janvier 2027.",
          "[Version 1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0)",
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
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Roboflow Inference Review: visión por IA en tu hardware",
    "seoTitle": "Roboflow Inference Review: visión por IA en tu hardware",
    "intro": "Roboflow Inference es un servidor que ejecuta modelos de visión artificial en tu equipo o dispositivo edge, con un núcleo Apache-2.0. Recibe imágenes o vídeo y devuelve resultados por HTTP.",
    "metaDescription": "Roboflow Inference sirve modelos de visión y workflows visuales en tu equipo, de Raspberry Pi a GPU NVIDIA. Instalación, seguridad y privacidad.",
    "twitterDescription": "Roboflow Inference Review: modelos de visión y workflows autoalojados. Instalación, hardware, seguridad e informes.",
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
    "leadAnswerBlock": "**Roboflow Inference ejecuta modelos de visión y workflows visuales de varios pasos en tu propio hardware tras una sola API, de una Raspberry Pi a una GPU NVIDIA según el proyecto.** Escucha en el puerto 9001. Antes de que otros equipos lleguen a él, activa la autenticación y decide sobre el Python personalizado y los informes.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué conviene revisar antes de ejecutar Roboflow Inference?",
        "answer": "Roboflow Inference ejecuta modelos de visión en tu propio hardware. Antes de que otros puedan acceder, revisa tres ajustes: quién llega al puerto, si puede ejecutarse Python personalizado y si se envían informes a Roboflow.",
        "bullets": [
          "La herramienta de línea de comandos escucha en 127.0.0.1, salvo en Jetson.",
          "Los informes se desactivan con --metrics-disabled o METRICS_ENABLED=False.",
          "Los modelos tienen licencias propias, aparte del servidor."
        ],
        "updatedDate": "2027-01"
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
        "label": "Cómo instalar Roboflow Inference",
        "anchor": "setup"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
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
          "Versión: la [1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0) es del 31 de diciembre de 2026; no corresponde aviso de inactividad.",
          "Tareas: detección y segmentación de objetos, OCR, lectura de códigos de barras y QR, y modelos fundacionales.",
          "Interfaces: API HTTP, SDK de Python y Workflows visuales.",
          "Precio: el núcleo autoalojado es gratuito; los productos alojados y para empresas son de pago."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, el código fuente, la documentación y las condiciones, leídos el 1 de enero de 2027. PromptQuorum no lo ha probado en la práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Roboflow Inference",
        "content": "**Configure el acceso, la ejecución de código y los informes antes de que otros equipos lleguen al servidor.**",
        "items": [
          "Acceso: según la [ayuda de la línea de comandos](https://github.com/roboflow/inference/blob/main/inference_cli/server.py), no hay autenticación por defecto. Publica en 127.0.0.1, pero las imágenes Jetson usan 0.0.0.0. La [página de seguridad](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security) explica cómo activar la autenticación.",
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
            "Cómo conseguirlo": "[instalador en la página de versiones](https://github.com/roboflow/inference/releases/tag/v1.13.0)"
          },
          {
            "Opción": "macOS",
            "Cómo conseguirlo": "[DMG en la página de versiones](https://github.com/roboflow/inference/releases/tag/v1.13.0), compilado en Apple Silicon"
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
            "Cómo conseguirlo": "[Política de privacidad de Roboflow](https://roboflow.com/privacy), enlazada desde las condiciones"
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
        "note": "Los modelos más grandes necesitan hardware más potente."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Roboflow Inference",
        "content": [
          "**La vía estándar de la documentación:**"
        ],
        "numberedItems": [
          "Instala Docker.",
          "Ejecuta `pip install inference-cli`.",
          "Ejecuta `inference server start`; descarga la imagen adecuada y publica el puerto 9001 en `127.0.0.1`.",
          "Compruébalo con `inference server status`.",
          "Llámalo con el SDK de Python (`pip install inference-sdk`) o la API REST; las páginas de la API están en `/docs` en el puerto 9001."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "items": [
          "**Tus modelos:** aloja tus modelos ajustados; los privados requieren cuenta de Roboflow y clave API.",
          "**Modelos base:** el README cita Florence-2, CLIP y SAM2, entre otros.",
          "**En tu hardware:** según el README, las imágenes y vídeos que procesas en tu equipo no gastan créditos."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Contar objetos en una cámara.** Un workflow detecta, sigue y cuenta en una webcam o un flujo RTSP.",
          "**Leer códigos y texto.** Combina un modelo con OCR o lectura de códigos de barras y QR.",
          "**Comparar dos modelos.** El ejemplo del README ejecuta YOLOv8 y YOLOv11 sobre una imagen.",
          "**Enviar un aviso.** Un workflow te avisa cuando ocurre un evento."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Abrir el puerto sin control de acceso.** La [página de seguridad](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security) pide no publicar nunca el puerto 9001 en internet sin autenticación y TLS; `-p 9001:9001` en Docker significa todas las interfaces.",
          "**Dejar el Python personalizado activo para otros.** En un servidor accesible la misma página lo llama ejecución remota de código; pon `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False`.",
          "**Esperar GPU en Docker en un Mac.** Según la [guía de Mac](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/mac), los contenedores no pueden usar la GPU de Apple.",
          "**Cerrar la ventana del servidor en Windows.** Con el instalador, la [guía de Windows](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/windows) indica dejarla abierta mientras lo usas."
        ]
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
          "Los modelos se ejecutan en tu hardware. Por defecto el servidor también informa a Roboflow, incluidos detalles de las peticiones y resultados de modelos sin las imágenes, y descarga modelos por la red.",
          "Los bloques de Workflow para servicios externos como Gemini o Claude envían datos a esos proveedores. `OFFLINE_MODE` en el código detiene los informes; consulte en la documentación del fabricante sus condiciones."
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
        "title": "Quién debería buscar otra opción",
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
          "[Documentación de instalación y seguridad](https://docs.roboflow.com/deployment/self-hosted/inference-server): plataformas, pasos y consejos, leída el 1 de enero de 2027.",
          "[Versión 1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0)",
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
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Roboflow Inference Review: visão por IA no seu hardware",
    "seoTitle": "Roboflow Inference Review: visão por IA no seu hardware",
    "intro": "O Roboflow Inference é um servidor que executa modelos de visão computacional no seu computador ou dispositivo de borda, com núcleo Apache-2.0. Recebe imagens ou vídeo e devolve resultados por HTTP.",
    "metaDescription": "O Roboflow Inference serve modelos de visão e workflows visuais na sua máquina, do Raspberry Pi à GPU NVIDIA. Instalação, segurança e privacidade.",
    "twitterDescription": "Roboflow Inference Review: modelos de visão e workflows auto-hospedados. Instalação, hardware, segurança e relatórios.",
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
    "leadAnswerBlock": "**O Roboflow Inference executa modelos de visão e workflows visuais em várias etapas no seu hardware, atrás de uma única API, do Raspberry Pi à GPU NVIDIA segundo o projeto.** Ele escuta na porta 9001. Antes que outras máquinas o alcancem, ative a autenticação e decida sobre o Python personalizado e os relatórios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O que conferir antes de rodar o Roboflow Inference?",
        "answer": "O Roboflow Inference executa modelos de visão no seu hardware. Antes que outros o acessem, confira três ajustes: quem alcança a porta, se Python personalizado pode rodar e se relatórios vão para a Roboflow.",
        "bullets": [
          "A ferramenta de linha de comando escuta em 127.0.0.1, exceto no Jetson.",
          "Os relatórios são desligados com --metrics-disabled ou METRICS_ENABLED=False.",
          "Os modelos têm licenças próprias, separadas do servidor."
        ],
        "updatedDate": "2027-01"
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
        "label": "Como instalar o Roboflow Inference",
        "anchor": "setup"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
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
          "Versão: a [1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0) é de 31 de dezembro de 2026; não há aviso de inatividade.",
          "Tarefas: detecção e segmentação de objetos, OCR, leitura de códigos de barras e QR, e modelos de fundação.",
          "Interfaces: API HTTP, SDK Python e Workflows visuais.",
          "Preço: o núcleo auto-hospedado é gratuito; produtos hospedados e corporativos são pagos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório, no código-fonte, na documentação e nos termos, lidos em 1º de janeiro de 2027. Não testado na prática pela PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Roboflow Inference",
        "content": "**Ajuste acesso, execução de código e relatórios antes que outras máquinas alcancem o servidor.**",
        "items": [
          "Acesso: segundo a [ajuda da linha de comando](https://github.com/roboflow/inference/blob/main/inference_cli/server.py), não há autenticação por padrão. A publicação é em 127.0.0.1, mas imagens Jetson usam 0.0.0.0. A [página de segurança](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security) explica como ativar a autenticação.",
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
            "Como obter": "[instalador na página de versões](https://github.com/roboflow/inference/releases/tag/v1.13.0)"
          },
          {
            "Opção": "macOS",
            "Como obter": "[DMG na página de versões](https://github.com/roboflow/inference/releases/tag/v1.13.0), compilado em Apple Silicon"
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
            "Como obter": "[Política de privacidade da Roboflow](https://roboflow.com/privacy), ligada nos termos"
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
        "note": "Modelos maiores exigem hardware mais forte."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Roboflow Inference",
        "content": [
          "**O caminho padrão da documentação:**"
        ],
        "numberedItems": [
          "Instale o Docker.",
          "Execute `pip install inference-cli`.",
          "Execute `inference server start`; ele baixa a imagem adequada e publica a porta 9001 em `127.0.0.1`.",
          "Confira com `inference server status`.",
          "Use o SDK Python (`pip install inference-sdk`) ou a API REST; as páginas da API ficam em `/docs` na porta 9001."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "**Seus modelos:** hospede modelos ajustados; os privados exigem conta Roboflow e chave de API.",
          "**Modelos de base:** o README cita Florence-2, CLIP e SAM2, entre outros.",
          "**No seu hardware:** segundo o README, imagens e vídeos processados na sua máquina não gastam créditos."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Contar objetos em uma câmera.** Um workflow detecta, acompanha e conta em webcam ou fluxo RTSP.",
          "**Ler códigos e texto.** Combine um modelo com OCR ou leitura de códigos de barras e QR.",
          "**Comparar dois modelos.** O exemplo do README roda YOLOv8 e YOLOv11 em uma imagem.",
          "**Enviar um aviso.** Um workflow alerta quando algo acontece."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Abrir a porta sem controle de acesso.** A [página de segurança](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security) pede nunca publicar a porta 9001 na internet sem autenticação e TLS; `-p 9001:9001` no Docker significa todas as interfaces.",
          "**Deixar o Python personalizado ativo para outros.** Em um servidor acessível a mesma página chama isso de execução remota de código; defina `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False`.",
          "**Esperar GPU no Docker em um Mac.** Segundo o [guia do Mac](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/mac), os contêineres não usam a GPU da Apple.",
          "**Fechar a janela do servidor no Windows.** Com o instalador, o [guia do Windows](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/windows) manda deixá-la aberta durante o uso."
        ]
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
          "Os modelos rodam no seu hardware. Por padrão o servidor também envia relatórios à Roboflow, com detalhes das requisições e resultados dos modelos sem as imagens, e baixa modelos pela rede.",
          "Blocos de Workflow para serviços externos como Gemini ou Claude enviam dados a esses provedores. `OFFLINE_MODE` no código interrompe os relatórios; veja as condições na documentação do fabricante."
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
        "title": "Quem deve procurar outra opção",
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
          "[Documentação de instalação e segurança](https://docs.roboflow.com/deployment/self-hosted/inference-server): plataformas, passos e recomendações, lida em 1º de janeiro de 2027.",
          "[Versão 1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0)",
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
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Roboflow Inferenceレビュー：画像AIを手元で",
    "seoTitle": "Roboflow Inferenceレビュー：画像AIを手元で",
    "intro": "Roboflow Inferenceは画像認識モデルを自分のパソコンやエッジ機器で動かすサーバーで、中核はApache-2.0です。画像や映像を受け取り、HTTPで結果を返します。",
    "metaDescription": "Roboflow Inferenceは画像モデルとワークフローを自分の端末で提供します。Raspberry PiからNVIDIA GPUまで。導入と安全設定を解説。",
    "twitterDescription": "Roboflow Inferenceレビュー：自前で動かす画像モデルとWorkflows。導入、ハードウェア、安全設定、送信データ。",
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
    "leadAnswerBlock": "**Roboflow Inferenceは画像認識モデルと多段のWorkflowsを自分のハードウェアで動かし、1つのAPIで提供します。プロジェクトによるとRaspberry PiからNVIDIA GPUまで対応します。** ポートは9001です。他の端末から接続できるようにする前に認証を有効にし、独自Pythonとレポート送信の扱いを決めてください。",
    "quickAnswerTop": {
      "ja": {
        "question": "Roboflow Inferenceを動かす前に何を確認すべきですか?",
        "answer": "Roboflow Inferenceは画像認識モデルを自分のハードウェアで動かします。他の端末に公開する前に、ポートへの到達範囲、独自Pythonの実行可否、Roboflowへの報告の3点を確認してください。",
        "bullets": [
          "コマンドラインツールはJetson以外で127.0.0.1にバインドします。",
          "送信は--metrics-disabledかMETRICS_ENABLED=Falseで停止できます。",
          "モデルにはサーバーとは別のライセンスがあります。"
        ],
        "updatedDate": "2027-01"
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
        "label": "Roboflow Inferenceの導入手順",
        "anchor": "setup"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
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
          "バージョン：[1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0)は2026年12月31日公開。更新停止の警告は対象外です。",
          "対応タスク:物体検出・セグメンテーション、OCR、バーコードやQRの読み取り、基盤モデル。",
          "インターフェース:HTTP API、Python SDK、視覚的なWorkflows。",
          "価格:自分で運用する中核部分は無料。ホスト型と企業向け製品は有料です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月1日に読んだリポジトリ、ソースコード、ドキュメント、利用規約に基づきます。PromptQuorumは実機で試していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Roboflow Inferenceをインストールする前に",
        "content": "**ほかの機器がサーバーに届く前に、アクセス、コード実行、送信の設定を整えてください。**",
        "items": [
          "アクセス:[コマンドラインのヘルプ](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)によると初期状態で認証はありません。公開先は127.0.0.1ですが、Jetsonイメージは0.0.0.0が既定です。認証の有効化は[セキュリティのページ](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security)にあります。",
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
            "入手方法": "[リリースページのインストーラー](https://github.com/roboflow/inference/releases/tag/v1.13.0)"
          },
          {
            "項目": "macOS",
            "入手方法": "[リリースページのDMG](https://github.com/roboflow/inference/releases/tag/v1.13.0)、Apple Siliconでビルド"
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
            "入手方法": "[Roboflowのプライバシーポリシー](https://roboflow.com/privacy)（利用規約からリンク）"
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
        "note": "大きいモデルほど高性能なハードウェアが必要です。"
      },
      "setup": {
        "id": "setup",
        "title": "Roboflow Inferenceの導入手順",
        "content": [
          "**ドキュメントの標準手順です。**"
        ],
        "numberedItems": [
          "Dockerをインストール。",
          "`pip install inference-cli`を実行。",
          "`inference server start`を実行。合うイメージを取得し、`127.0.0.1`のポート9001で公開します。",
          "`inference server status`で確認。",
          "Python SDK（`pip install inference-sdk`）かREST APIで呼び出します。APIページはポート9001の`/docs`です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "items": [
          "**独自モデル：** 調整済みモデルを自分で運用できます。非公開モデルはRoboflowのアカウントとAPIキーが必要です。",
          "**基盤モデル：** READMEはFlorence-2、CLIP、SAM2などを挙げています。",
          "**自分の機器で：** READMEによると自分の端末で処理する画像や映像はクレジットを消費しません。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**カメラで物を数える。** WebカメラやRTSP映像を検出、追跡、カウントするWorkflowを作成。",
          "**コードや文字を読む。** モデルにOCRやバーコード、QR読み取りを組み合わせます。",
          "**2モデルを比較。** READMEの例はYOLOv8とYOLOv11を同じ画像で実行します。",
          "**通知を送る。** イベント発生をWorkflowが知らせます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**アクセス制御なしでポートを開く。** [セキュリティのページ](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security)は認証とTLSなしで9001をインターネットに公開しないよう求めています。Dockerの`-p 9001:9001`は全インターフェースです。",
          "**他人が使える状態で独自Pythonを有効にする。** 同ページは到達可能なサーバーではリモートコード実行にあたるとしています。`ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False`を設定。",
          "**MacのDockerでGPU速度を期待する。** [Macガイド](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/mac)によるとコンテナはAppleのGPUを使えません。",
          "**Windowsのサーバー画面を閉じる。** インストーラー版は使用中は開いたままにするよう[Windowsガイド](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/windows)が述べています。"
        ]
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
          "モデルは自分のハードウェアで動きます。既定ではサーバーはRoboflowへの報告も行い、画像を除くリクエスト内容やモデル結果を含みます。モデルはネットワーク経由で取得します。",
          "GeminiやClaudeなど外部サービス向けのWorkflowブロックは、その事業者へデータを送ります。コードの`OFFLINE_MODE`は送信を止めます。利用条件はメーカーの文書を確認してください。"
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
        "title": "他の選択肢が向く人",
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
          "[導入とセキュリティのドキュメント](https://docs.roboflow.com/deployment/self-hosted/inference-server)：対応環境、手順、注意点（2027年1月1日閲覧）。",
          "[リリース1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0)",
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
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Roboflow Inference评测：在自己硬件上跑视觉模型",
    "seoTitle": "Roboflow Inference评测：在自己硬件上跑视觉模型",
    "intro": "Roboflow Inference 是在你自己的电脑或边缘设备上运行计算机视觉模型的服务器，核心采用 Apache-2.0。它接收图片或视频，通过 HTTP 返回结果。",
    "metaDescription": "Roboflow Inference 在自己的机器上提供视觉模型和可视化工作流，从 Raspberry Pi 到 NVIDIA GPU。附安装与安全设置。",
    "twitterDescription": "Roboflow Inference评测：自托管视觉模型与Workflows。安装、硬件、安全设置与上报数据。",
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
    "leadAnswerBlock": "**Roboflow Inference 在你自己的硬件上运行视觉模型和多步骤 Workflows，并通过一个 API 提供服务；项目称从 Raspberry Pi 到 NVIDIA GPU 均可。** 端口为 9001。让其他设备访问之前，请开启身份验证，并决定是否保留自定义 Python 和上报。",
    "quickAnswerTop": {
      "zh": {
        "question": "运行Roboflow Inference前应检查什么?",
        "answer": "Roboflow Inference 在你自己的硬件上运行视觉模型。让他人访问前，请检查三项设置：谁能访问端口、是否允许自定义 Python、是否向 Roboflow 上报。",
        "bullets": [
          "命令行工具默认绑定127.0.0.1,Jetson除外。",
          "用--metrics-disabled或METRICS_ENABLED=False关闭报告。",
          "模型有各自的许可证,与服务器分开。"
        ],
        "updatedDate": "2027-01"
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
        "label": "安装 Roboflow Inference",
        "anchor": "setup"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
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
          "版本：[1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0) 发布于 2026年12月31日，不适用停更警告。",
          "任务:目标检测与分割、OCR、条形码和二维码读取,以及基础模型。",
          "接口:HTTP API、Python SDK和可视化Workflows。",
          "价格:自行部署的核心部分免费;托管和企业产品收费。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027年1月1日阅读的代码仓库、源代码、文档和服务条款。PromptQuorum 未实际上手试用。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装Roboflow Inference之前",
        "content": "**在其他机器能访问服务器之前,先设置好访问控制、代码执行和数据上报。**",
        "items": [
          "访问:[命令行帮助](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)说明默认没有身份验证。端口发布在127.0.0.1,但Jetson镜像默认使用0.0.0.0。启用身份验证的方法见[安全页面](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security)。",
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
            "获取方式": "[发布页的安装程序](https://github.com/roboflow/inference/releases/tag/v1.13.0)"
          },
          {
            "项目": "macOS",
            "获取方式": "[发布页的 DMG](https://github.com/roboflow/inference/releases/tag/v1.13.0),在Apple Silicon上构建"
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
            "获取方式": "[Roboflow 隐私政策](https://roboflow.com/privacy)（服务条款中链接）"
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
        "note": "较大的模型需要更强的硬件。"
      },
      "setup": {
        "id": "setup",
        "title": "安装 Roboflow Inference",
        "content": [
          "**文档中的标准步骤：**"
        ],
        "numberedItems": [
          "安装 Docker。",
          "运行 `pip install inference-cli`。",
          "运行 `inference server start`，它会拉取匹配的镜像并在 `127.0.0.1` 发布 9001 端口。",
          "用 `inference server status` 检查。",
          "用 Python SDK（`pip install inference-sdk`）或 REST API 调用，接口页面在 9001 端口的 `/docs`。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "**自有模型：** 可自托管微调模型；私有模型需要 Roboflow 账户和 API 密钥。",
          "**基础模型：** README 提到 Florence-2、CLIP、SAM2 等。",
          "**本机处理：** README 称在自己机器上处理图片和视频不消耗积分。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**摄像头计数。** 用 Workflow 对网络摄像头或 RTSP 流做检测、跟踪和计数。",
          "**读码识字。** 将模型与 OCR、条码或二维码识别组合。",
          "**对比两个模型。** README 示例在同一张图上运行 YOLOv8 和 YOLOv11。",
          "**发送通知。** 事件发生时由 Workflow 提醒你。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**未加访问控制就开放端口。** [安全页面](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security)要求没有认证和 TLS 时绝不要把 9001 暴露到公网；Docker 的 `-p 9001:9001` 表示所有网卡。",
          "**对他人保留自定义 Python。** 同一页面称在可访问的服务器上这相当于远程代码执行，请设 `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False`。",
          "**指望 Mac 上的 Docker 用 GPU。** 据 [Mac 指南](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/mac)，容器无法使用 Apple GPU。",
          "**关掉 Windows 服务器窗口。** 用安装程序时，[Windows 指南](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/windows)要求使用期间保持打开。"
        ]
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
          "模型在你的硬件上运行。默认情况下服务器还会向 Roboflow 上报，包括请求细节和模型结果（不含图片），并通过网络下载模型。",
          "面向Gemini、Claude等外部服务的Workflow模块会把数据发给这些提供商。代码中的`OFFLINE_MODE`可停止上报,其使用条件请查阅厂商文档。"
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
        "title": "哪些人更适合其他工具",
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
          "[安装与安全文档](https://docs.roboflow.com/deployment/self-hosted/inference-server)：平台、步骤与安全建议，2027年1月1日阅读。",
          "[1.13.0 发布页](https://github.com/roboflow/inference/releases/tag/v1.13.0)",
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
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "مراجعة Roboflow Inference: رؤية حاسوبية على عتادك",
    "seoTitle": "مراجعة Roboflow Inference: رؤية حاسوبية على عتادك",
    "intro": "Roboflow Inference خادم يشغّل نماذج الرؤية الحاسوبية على جهازك أو على جهاز طرفي، ونواته بترخيص Apache-2.0. يستقبل الصور أو الفيديو ويعيد النتائج عبر HTTP.",
    "metaDescription": "يشغّل Roboflow Inference نماذج الرؤية وسير العمل المرئي على جهازك، من Raspberry Pi إلى GPU من NVIDIA. التثبيت والأمان والخصوصية.",
    "twitterDescription": "مراجعة Roboflow Inference: نماذج رؤية وWorkflows ذاتية الاستضافة. التثبيت والعتاد والأمان والتقارير.",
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
    "leadAnswerBlock": "**يشغّل Roboflow Inference نماذج الرؤية وسير العمل المرئي متعدد الخطوات على عتادك خلف API واحدة، من Raspberry Pi إلى GPU من NVIDIA وفق المشروع.** يستمع على المنفذ 9001. قبل أن تصل إليه أجهزة أخرى، فعّل المصادقة وقرر بشأن Python المخصص والتقارير.",
    "quickAnswerTop": {
      "ar": {
        "question": "ما الذي يجب التحقق منه قبل تشغيل Roboflow Inference؟",
        "answer": "يشغّل Roboflow Inference نماذج الرؤية على عتادك. قبل أن يصل إليه الآخرون، تحقق من ثلاثة إعدادات: من يصل إلى المنفذ، وهل يُسمح بتشغيل Python المخصص، وهل تُرسل تقارير إلى Roboflow.",
        "bullets": [
          "تربط أداة سطر الأوامر المنفذ بالعنوان 127.0.0.1 إلا على Jetson.",
          "توقف التقارير عبر --metrics-disabled أو METRICS_ENABLED=False.",
          "للنماذج تراخيص خاصة منفصلة عن الخادم."
        ],
        "updatedDate": "2027-01"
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
        "label": "تثبيت Roboflow Inference",
        "anchor": "setup"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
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
          "الإصدار: [1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0) بتاريخ 31 ديسمبر 2026؛ لا ينطبق تحذير التوقف.",
          "المهام: كشف الأجسام وتقسيمها، والتعرف الضوئي على النصوص، وقراءة الباركود ورموز QR، والنماذج الأساسية.",
          "الواجهات: واجهة HTTP وحزمة Python SDK وسير عمل مرئي.",
          "السعر: النواة المستضافة ذاتيًا مجانية، والمنتجات المستضافة وخطط المؤسسات مدفوعة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع والشيفرة والتوثيق وشروط الخدمة، وقُرئت في 1 يناير 2027. لم تجرّبه PromptQuorum عمليًا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Roboflow Inference",
        "content": "**اضبط الوصول وتنفيذ الشيفرة والتقارير قبل أن تصل أجهزة أخرى إلى الخادم.**",
        "items": [
          "الوصول: تقول [مساعدة سطر الأوامر](https://github.com/roboflow/inference/blob/main/inference_cli/server.py) إنه لا توجد مصادقة افتراضيًا. يُنشر المنفذ على 127.0.0.1، لكن صور Jetson تستخدم 0.0.0.0. تشرح [صفحة الأمان](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security) كيفية تفعيل المصادقة.",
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
            "طريقة الحصول": "[برنامج التثبيت في صفحة الإصدارات](https://github.com/roboflow/inference/releases/tag/v1.13.0)"
          },
          {
            "الخيار": "macOS",
            "طريقة الحصول": "[ملف DMG في صفحة الإصدارات](https://github.com/roboflow/inference/releases/tag/v1.13.0)، مبني على Apple Silicon"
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
            "طريقة الحصول": "[سياسة خصوصية Roboflow](https://roboflow.com/privacy)، مرتبطة من الشروط"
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
        "note": "النماذج الأكبر تحتاج عتادًا أقوى."
      },
      "setup": {
        "id": "setup",
        "title": "تثبيت Roboflow Inference",
        "content": [
          "**المسار القياسي في التوثيق:**"
        ],
        "numberedItems": [
          "ثبّت Docker.",
          "شغّل `pip install inference-cli`.",
          "شغّل `inference server start`؛ يسحب الصورة المناسبة وينشر المنفذ 9001 على `127.0.0.1`.",
          "تحقق بالأمر `inference server status`.",
          "استدعه عبر Python SDK ‏(`pip install inference-sdk`) أو REST API؛ صفحات الواجهة في `/docs` على المنفذ 9001."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "**نماذجك:** استضف نماذجك المضبوطة؛ الخاصة منها تحتاج حساب Roboflow ومفتاح API.",
          "**النماذج الأساسية:** يذكر README منها Florence-2 وCLIP وSAM2.",
          "**على عتادك:** وفق README لا تستهلك الصور والفيديو المعالجة على جهازك أي رصيد."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**عدّ الأجسام في الكاميرا.** سير عمل يكشف ويتتبع ويعد على كاميرا ويب أو بث RTSP.",
          "**قراءة الرموز والنص.** اجمع نموذجًا مع OCR أو قراءة الباركود وQR.",
          "**مقارنة نموذجين.** مثال README يشغّل YOLOv8 وYOLOv11 على صورة واحدة.",
          "**إرسال تنبيه.** ينبهك سير العمل عند وقوع حدث."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**فتح المنفذ دون تحكم بالوصول.** تطلب [صفحة الأمان](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security) عدم نشر المنفذ 9001 على الإنترنت دون مصادقة وTLS؛ و`-p 9001:9001` في Docker تعني كل الواجهات.",
          "**إبقاء Python المخصص مفعلًا للآخرين.** على خادم يمكن الوصول إليه تصفه الصفحة نفسها بتنفيذ شيفرة عن بُعد؛ اضبط `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False`.",
          "**توقع سرعة GPU في Docker على Mac.** وفق [دليل Mac](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/mac) لا تستطيع الحاويات استخدام معالج Apple الرسومي.",
          "**إغلاق نافذة الخادم في Windows.** مع برنامج التثبيت يطلب [دليل Windows](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/windows) إبقاءها مفتوحة أثناء الاستخدام."
        ]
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
          "تعمل النماذج على عتادك. وبصورة افتراضية يرسل الخادم أيضًا تقارير إلى Roboflow تشمل تفاصيل الطلبات ونتائج النماذج دون الصور، وينزّل النماذج عبر الشبكة.",
          "كتل Workflows الخاصة بخدمات خارجية مثل Gemini أو Claude ترسل البيانات إلى تلك الجهات. ويوقف `OFFLINE_MODE` في الشيفرة التقارير؛ راجع وثائق الشركة لشروطه."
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
        "title": "من الأنسب له خيار آخر",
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
          "[توثيق التثبيت والأمان](https://docs.roboflow.com/deployment/self-hosted/inference-server): المنصات والخطوات والنصائح، قُرئ في 1 يناير 2027.",
          "[الإصدار 1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0)",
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
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Roboflow Inference 리뷰: 내 하드웨어에서 비전 모델",
    "seoTitle": "Roboflow Inference 리뷰: 내 하드웨어에서 비전 모델",
    "intro": "Roboflow Inference는 컴퓨터 비전 모델을 내 컴퓨터나 엣지 기기에서 실행하는 서버이며 핵심은 Apache-2.0입니다. 이미지나 영상을 받아 HTTP로 결과를 돌려줍니다.",
    "metaDescription": "Roboflow Inference는 비전 모델과 시각적 워크플로를 내 컴퓨터에서 제공합니다. Raspberry Pi부터 NVIDIA GPU까지. 설치, 보안, 개인정보 안내.",
    "twitterDescription": "Roboflow Inference 리뷰: 자체 호스팅 비전 모델과 Workflows. 설치, 하드웨어, 보안 설정, 보고 데이터.",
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
    "leadAnswerBlock": "**Roboflow Inference는 비전 모델과 여러 단계의 Workflows를 내 하드웨어에서 실행해 하나의 API로 제공하며, 프로젝트에 따르면 Raspberry Pi부터 NVIDIA GPU까지 지원합니다.** 포트는 9001입니다. 다른 기기에서 접속하게 하기 전에 인증을 켜고 사용자 Python과 보고 전송을 결정하십시오.",
    "quickAnswerTop": {
      "ko": {
        "question": "Roboflow Inference를 실행하기 전에 무엇을 확인해야 하나요?",
        "answer": "Roboflow Inference는 비전 모델을 내 하드웨어에서 실행합니다. 다른 사람이 접속하기 전에 누가 포트에 접근하는지, 사용자 Python 실행을 허용할지, Roboflow로 보고를 보낼지 세 가지를 확인하십시오.",
        "bullets": [
          "명령줄 도구는 Jetson을 제외하면 127.0.0.1에 바인딩합니다.",
          "--metrics-disabled 또는 METRICS_ENABLED=False로 보고를 끕니다.",
          "모델에는 서버와 별개의 라이선스가 있습니다."
        ],
        "updatedDate": "2027-01"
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
        "label": "Roboflow Inference 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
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
          "버전: [1.13.0](https://github.com/roboflow/inference/releases/tag/v1.13.0)은 2026년 12월 31일에 나왔으며 중단 경고 대상이 아닙니다.",
          "작업: 객체 검출과 분할, OCR, 바코드와 QR 읽기, 파운데이션 모델.",
          "인터페이스: HTTP API, Python SDK, 시각적 Workflows.",
          "가격: 직접 운영하는 핵심부는 무료이며 호스팅 및 기업용 제품은 유료입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 1일에 읽은 저장소, 소스 코드, 문서, 이용약관을 바탕으로 합니다. PromptQuorum이 직접 써 보지는 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Roboflow Inference 설치 전에",
        "content": "**다른 장비가 서버에 접근하기 전에 접근 권한, 코드 실행, 보고 설정을 정하세요.**",
        "items": [
          "접근: [명령줄 도움말](https://github.com/roboflow/inference/blob/main/inference_cli/server.py)에 따르면 기본값에 인증이 없습니다. 127.0.0.1에 게시하지만 Jetson 이미지는 0.0.0.0이 기본입니다. 인증을 켜는 방법은 [보안 문서](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security)에 있습니다.",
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
            "받는 방법": "[릴리스 페이지의 설치 프로그램](https://github.com/roboflow/inference/releases/tag/v1.13.0)"
          },
          {
            "항목": "macOS",
            "받는 방법": "[릴리스 페이지의 DMG](https://github.com/roboflow/inference/releases/tag/v1.13.0), Apple Silicon에서 빌드"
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
            "받는 방법": "[Roboflow 개인정보 처리방침](https://roboflow.com/privacy), 이용약관에서 연결"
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
        "note": "큰 모델일수록 더 강한 하드웨어가 필요합니다."
      },
      "setup": {
        "id": "setup",
        "title": "Roboflow Inference 설치 방법",
        "content": [
          "**문서의 표준 절차입니다.**"
        ],
        "numberedItems": [
          "Docker를 설치합니다.",
          "`pip install inference-cli`를 실행합니다.",
          "`inference server start`를 실행하면 맞는 이미지를 받아 `127.0.0.1`의 9001 포트를 엽니다.",
          "`inference server status`로 확인합니다.",
          "Python SDK(`pip install inference-sdk`)나 REST API로 호출합니다. API 페이지는 9001 포트의 `/docs`입니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "**내 모델:** 미세 조정 모델을 직접 호스팅할 수 있으며 비공개 모델은 Roboflow 계정과 API 키가 필요합니다.",
          "**파운데이션 모델:** README는 Florence-2, CLIP, SAM2 등을 언급합니다.",
          "**내 장비에서:** README에 따르면 내 컴퓨터에서 처리하는 이미지와 영상은 크레딧을 쓰지 않습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**카메라에서 개수 세기.** 웹캠이나 RTSP 영상을 감지, 추적, 계수하는 Workflow를 만듭니다.",
          "**코드와 글자 읽기.** 모델에 OCR, 바코드, QR 판독을 결합합니다.",
          "**두 모델 비교.** README 예제는 한 이미지에 YOLOv8과 YOLOv11을 실행합니다.",
          "**알림 보내기.** 이벤트가 생기면 Workflow가 알립니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**접근 제어 없이 포트 열기.** [보안 문서](https://docs.roboflow.com/deployment/self-hosted/inference-server/configuration/security)는 인증과 TLS 없이 9001을 인터넷에 공개하지 말라고 합니다. Docker의 `-p 9001:9001`은 모든 인터페이스입니다.",
          "**다른 사람이 쓰는데 사용자 Python 켜 두기.** 같은 문서는 접속 가능한 서버에서는 원격 코드 실행이라고 설명합니다. `ALLOW_CUSTOM_PYTHON_EXECUTION_IN_WORKFLOWS=False`로 설정하십시오.",
          "**Mac의 Docker에서 GPU 속도 기대.** [Mac 안내](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/mac)에 따르면 컨테이너는 Apple GPU를 쓸 수 없습니다.",
          "**Windows 서버 창 닫기.** 설치 프로그램 사용 시 [Windows 안내](https://docs.roboflow.com/deployment/self-hosted/inference-server/install/windows)는 쓰는 동안 열어 두라고 합니다."
        ]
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
          "모델은 내 하드웨어에서 실행됩니다. 기본 설정에서 서버는 Roboflow에 보고도 보내며, 이미지를 제외한 요청 정보와 모델 결과가 포함되고, 모델은 네트워크로 내려받습니다.",
          "Gemini나 Claude 같은 외부 서비스용 Workflow 블록은 해당 제공업체에 데이터를 보냅니다. 코드의 `OFFLINE_MODE`는 보고를 중지하며, 사용 조건은 제조사 문서를 확인하세요."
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
        "title": "다른 도구가 더 나은 경우",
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
          "[설치 및 보안 문서](https://docs.roboflow.com/deployment/self-hosted/inference-server): 플랫폼, 절차, 보안 권고, 2027년 1월 1일 확인.",
          "[1.13.0 릴리스](https://github.com/roboflow/inference/releases/tag/v1.13.0)",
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
  }
}
