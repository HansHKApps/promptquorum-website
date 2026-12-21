// OneTrainer Review: open-source training tool for image and video diffusion models (local)
// Slug: onetrainer-review
// Facts read 2026-12-21 from the repository (README, docs/, pyproject.toml, GitHub API) and the project wiki. Not hands-on tested, no network capture.
// Stale-project warning is OFF (last push 2026-12-20). No numbered releases, so no version number is stated.
// Companion to: local-llm-train-operate-compared, unsloth-review, llama-factory-review, comfyui-review

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/onetrainer-review-hero-en.webp",
    "title": "OneTrainer Review: Train Image LoRAs on Your Own GPU",
    "seoTitle": "OneTrainer Review: Train Image LoRAs on Your GPU",
    "intro": "OneTrainer is an open-source program for training image and video diffusion models: LoRAs, full fine-tunes and embeddings. It runs on your own computer with a desktop interface or from the command line. This review covers installation, graphics hardware, what can leave your machine and which tools to compare.",
    "metaDescription": "OneTrainer is an AGPL-3.0 tool for training LoRAs, fine-tunes and embeddings for diffusion models on your own GPU. Setup, VRAM, data flow, options.",
    "twitterDescription": "OneTrainer review: open-source LoRA and fine-tuning tool for diffusion models on your own GPU. Sources checked, not hands-on tested.",
    "audience": "Image creators and hobbyists who want to train their own LoRAs or embeddings and are comfortable cloning a repository and running a script.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onetrainer review",
    "targetKeywords": [
      "onetrainer review",
      "lora training software",
      "train flux lora locally",
      "sdxl lora trainer",
      "diffusion model fine-tuning"
    ],
    "current_models_mentioned": [
      "flux.1",
      "sdxl",
      "stable diffusion 1.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OneTrainer is a free, open-source trainer for diffusion models that runs on your own hardware.** It is meant for people who want a model to learn a person, style or object from their own pictures. This review is based on the repository, its documentation and wiki, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can OneTrainer train a LoRA on your own PC?",
        "answer": "Yes. You clone the repository, run the install script, point it at a folder of images with captions and pick a preset. How large a model you can train depends mainly on your graphics memory.",
        "bullets": [
          "There are no numbered releases: you install from the repository and update with a script.",
          "Presets cover common setups, so you do not start from empty settings.",
          "Renting a cloud GPU is an option in the program and is off by default."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get OneTrainer",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-onetrainer"
      },
      {
        "label": "Hardware",
        "anchor": "hardware"
      },
      {
        "label": "Your Data",
        "anchor": "data"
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
            "text": "OneTrainer is an open-source tool for training LoRAs, fine-tunes and embeddings for diffusion models."
          },
          {
            "type": "plain-terms",
            "text": "You give it your own pictures with descriptions, and it teaches an image model to reproduce a subject or style."
          }
        ],
        "items": [
          "Three training methods: LoRA, full fine-tuning and embeddings.",
          "Model families include Stable Diffusion, SDXL, FLUX, Qwen Image, Z-Image, Chroma and Hunyuan Video.",
          "Built-in tools write captions and masks for your dataset.",
          "Licensed under AGPL-3.0 and free to use.",
          "Newest change in the repository: 20 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get OneTrainer",
        "content": [
          "**Clone the repository, then run `install.bat` on Windows or `install.sh` on Linux and macOS.** Start the interface with `start-ui.bat` or `start-ui.sh`; `update.bat` or `update.sh` fetches newer code."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Source code",
            "Link": "[OneTrainer on GitHub](https://github.com/Nerogar/OneTrainer)"
          },
          {
            "Item": "Windows",
            "Link": "`git clone`, then `install.bat`"
          },
          {
            "Item": "Linux and macOS",
            "Link": "`git clone`, then `install.sh`"
          },
          {
            "Item": "Documentation",
            "Link": "[Project wiki](https://github.com/Nerogar/OneTrainer/wiki)"
          },
          {
            "Item": "Community help",
            "Link": "[Discussions](https://github.com/Nerogar/OneTrainer/discussions)"
          }
        ],
        "note": "A terminal is needed to clone the repository; there is no installer download. The wiki asks for roughly 7 GB of free disk space for the installation, and models and backups need more. No dedicated product website or privacy policy was found."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "OneTrainer"
        ],
        "rows": [
          {
            "Attribute": "Last updated",
            "OneTrainer": "20 December 2026"
          },
          {
            "Attribute": "Version",
            "OneTrainer": "No numbered releases"
          },
          {
            "Attribute": "Licence",
            "OneTrainer": "AGPL-3.0"
          },
          {
            "Attribute": "Platform",
            "OneTrainer": "Windows, Linux, macOS"
          },
          {
            "Attribute": "Interface",
            "OneTrainer": "Desktop window (Qt) and command line"
          },
          {
            "Attribute": "Price",
            "OneTrainer": "Free"
          },
          {
            "Attribute": "Maintainer",
            "OneTrainer": "GitHub user Nerogar and contributors"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-onetrainer",
        "title": "What OneTrainer Does",
        "content": [
          "**OneTrainer takes a dataset and a base model and produces a LoRA, an embedding or a fine-tuned model.** It reads and writes diffusers and checkpoint formats.",
          "It can sample the model while training runs, back up progress so a run can be resumed, chart the run in TensorBoard and train on mixed aspect ratios and resolutions. Masked training limits learning to chosen parts of a picture.",
          "Captions can be generated with BLIP, BLIP2 or WD-1.4, and masks with ClipSeg or Rembg. A conversion tool changes model formats."
        ]
      },
      "details": {
        "id": "hardware",
        "title": "Graphics Card and Memory",
        "content": [
          "**Graphics memory decides what you can train.** The project wiki says a Stable Diffusion 1.5 LoRA or embedding at 512 pixels works with 6 GB, most other jobs need 10 to 12 GB, and SDXL full fine-tuning is tight even with 24 GB.",
          "Layers can be moved into system RAM to save graphics memory, at some cost in speed. For that the wiki strongly recommends 64 GB of RAM and says 32 GB may run out."
        ],
        "columns": [
          "Hardware",
          "What the project provides"
        ],
        "rows": [
          {
            "Hardware": "NVIDIA",
            "What the project provides": "CUDA 13 or CUDA 12 environment"
          },
          {
            "Hardware": "AMD",
            "What the project provides": "ROCm; experimental on Windows"
          },
          {
            "Hardware": "Intel",
            "What the project provides": "XPU environment"
          },
          {
            "Hardware": "No supported GPU",
            "What the project provides": "CPU environment"
          },
          {
            "Hardware": "Mac",
            "What the project provides": "Project file lists Apple Silicon, macOS 26"
          }
        ]
      },
      "privacy": {
        "id": "data",
        "title": "What Leaves Your Machine",
        "content": [
          "**Training runs on your own computer by default; the items below are where the network comes in.** They come from the documentation, and PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "A base model given as a Hugging Face name is downloaded from Hugging Face; captioning models download on first use.",
          "The Cloud tab uploads your training data and settings to Runpod or your own remote Linux server; Runpod is a paid service.",
          "TensorBoard can be exposed to your local network; that option is off by default."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "OneTrainer vs. Alternatives",
        "itemHeadings": true,
        "content": [
          "These cover neighbouring jobs."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "OneTrainer",
            "Pick it when": "You want to train image or video models with a desktop interface",
            "Price": "Free"
          },
          {
            "Tool": "[Unsloth](/power-local-llm/unsloth-review)",
            "Pick it when": "You want to fine-tune language models as well as diffusion models",
            "Price": "Free"
          },
          {
            "Tool": "[LLaMA-Factory](/power-local-llm/llama-factory-review)",
            "Pick it when": "You want to fine-tune language models through a web interface",
            "Price": "Free"
          },
          {
            "Tool": "[ComfyUI](/power-local-llm/comfyui-review)",
            "Pick it when": "You want to generate images with a finished LoRA",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OneTrainer free?",
            "a": "Yes, the code is free under AGPL-3.0. If you rent a cloud GPU, the provider bills you."
          },
          {
            "q": "Does it work with 8 GB of VRAM?",
            "a": "For smaller jobs it can. The wiki says a FLUX LoRA can be trained with 12 GB, that 8 GB cards could work with GGUF support, and that Chroma has 8 GB presets."
          },
          {
            "q": "How many images do I need?",
            "a": "The wiki says 15 to 30 are plenty for an embedding, and names about 20 as a starting point for a LoRA, with more for flexibility."
          },
          {
            "q": "Can I use the LoRA in ComfyUI?",
            "a": "The wiki lists ComfyUI as supported for most LoRAs, while Hunyuan Video results are listed as working only in OneTrainer’s own sampling tool."
          },
          {
            "q": "Can I script it?",
            "a": "Yes. Training, sampling, captioning, masking and conversion also run as command-line scripts."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OneTrainer suits people who want to train their own image or video LoRAs locally, with many model families in one window.",
          "The reservations: setup needs Git and a script, there are no numbered releases to pin, larger models need a lot of graphics memory, and PromptQuorum has not run a training job with it."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/Nerogar/OneTrainer) — features, installation, usage and licence.",
          "[Project wiki](https://github.com/Nerogar/OneTrainer/wiki) — RAM, disk, VRAM guidance and cloud training.",
          "[RAM offloading document](https://github.com/Nerogar/OneTrainer/blob/master/docs/RamOffloading.md) — how memory offloading works.",
          "[pyproject.toml](https://github.com/Nerogar/OneTrainer/blob/master/pyproject.toml) — environments per hardware type."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local Training and Operations Tools Compared](/power-local-llm/local-llm-train-operate-compared) — fine-tuning and monitoring tools side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/onetrainer-review-hero-de.webp",
    "title": "OneTrainer Test: Bild-LoRAs auf der eigenen GPU trainieren",
    "seoTitle": "OneTrainer Test: Bild-LoRAs lokal selbst trainieren",
    "intro": "OneTrainer ist ein quelloffenes Programm zum Training von Bild- und Video-Diffusionsmodellen: LoRAs, komplettes Fine-Tuning und Embeddings. Es läuft auf Ihrem eigenen Rechner mit Desktop-Oberfläche oder über die Kommandozeile. Dieser Test behandelt Installation, Grafikhardware, abfließende Daten und vergleichbare Werkzeuge.",
    "metaDescription": "OneTrainer (AGPL-3.0) trainiert LoRAs, Fine-Tunes und Embeddings für Diffusionsmodelle auf der eigenen GPU. Setup, VRAM, Datenfluss und Alternativen.",
    "twitterDescription": "OneTrainer im Test: quelloffenes LoRA- und Fine-Tuning-Werkzeug für Diffusionsmodelle auf der eigenen GPU. Quellen geprüft, nicht selbst getestet.",
    "audience": "Bildschaffende und Hobbyanwender, die eigene LoRAs oder Embeddings trainieren wollen und ein Repository klonen und ein Skript starten können.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onetrainer review",
    "targetKeywords": [
      "onetrainer test",
      "lora training software",
      "flux lora lokal trainieren",
      "sdxl lora trainer",
      "diffusionsmodell fine-tuning"
    ],
    "current_models_mentioned": [
      "flux.1",
      "sdxl",
      "stable diffusion 1.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OneTrainer ist ein kostenloses, quelloffenes Trainingsprogramm für Diffusionsmodelle, das auf Ihrer eigenen Hardware läuft.** Es richtet sich an Menschen, die einem Modell eine Person, einen Stil oder einen Gegenstand aus eigenen Bildern beibringen wollen. Dieser Test beruht auf Repository, Dokumentation und Wiki, nicht auf eigenen Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann OneTrainer eine LoRA auf dem eigenen PC trainieren?",
        "answer": "Ja. Sie klonen das Repository, führen das Installationsskript aus, wählen einen Ordner mit Bildern samt Beschreibungen und eine Vorlage. Wie groß das Modell sein darf, hängt vor allem vom Grafikspeicher ab.",
        "bullets": [
          "Es gibt keine nummerierten Versionen: Installiert wird aus dem Repository, aktualisiert per Skript.",
          "Vorlagen decken gängige Fälle ab, Sie starten also nicht mit leeren Einstellungen.",
          "Eine gemietete Cloud-GPU ist im Programm wählbar und standardmäßig ausgeschaltet."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "OneTrainer holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-onetrainer"
      },
      {
        "label": "Hardware",
        "anchor": "hardware"
      },
      {
        "label": "Ihre Daten",
        "anchor": "data"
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
            "text": "OneTrainer ist ein quelloffenes Werkzeug zum Training von LoRAs, Fine-Tunes und Embeddings für Diffusionsmodelle."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben eigene Bilder mit Beschreibungen hinein, und es bringt einem Bildmodell bei, ein Motiv oder einen Stil nachzubilden."
          }
        ],
        "items": [
          "Drei Trainingsarten: LoRA, komplettes Fine-Tuning und Embeddings.",
          "Zu den Modellfamilien gehören Stable Diffusion, SDXL, FLUX, Qwen Image, Z-Image, Chroma und Hunyuan Video.",
          "Eingebaute Werkzeuge erzeugen Bildbeschreibungen und Masken für Ihren Datensatz.",
          "Lizenz AGPL-3.0, kostenlos nutzbar.",
          "Neueste Änderung im Repository: 20. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OneTrainer holen",
        "content": [
          "**Klonen Sie das Repository und starten Sie unter Windows `install.bat`, unter Linux und macOS `install.sh`.** Die Oberfläche öffnen Sie mit `start-ui.bat` bzw. `start-ui.sh`; `update.bat` oder `update.sh` holt neueren Code."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Quellcode",
            "Link": "[OneTrainer auf GitHub](https://github.com/Nerogar/OneTrainer)"
          },
          {
            "Angebot": "Windows",
            "Link": "`git clone`, dann `install.bat`"
          },
          {
            "Angebot": "Linux und macOS",
            "Link": "`git clone`, dann `install.sh`"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Projekt-Wiki](https://github.com/Nerogar/OneTrainer/wiki)"
          },
          {
            "Angebot": "Hilfe der Community",
            "Link": "[Discussions](https://github.com/Nerogar/OneTrainer/discussions)"
          }
        ],
        "note": "Zum Klonen ist ein Terminal nötig; einen Installer zum Herunterladen gibt es nicht. Das Wiki nennt rund 7 GB freien Speicherplatz für die Installation, Modelle und Sicherungen brauchen mehr. Eine eigene Produktwebsite oder Datenschutzerklärung wurde nicht gefunden."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "OneTrainer"
        ],
        "rows": [
          {
            "Merkmal": "Zuletzt aktualisiert",
            "OneTrainer": "20. Dezember 2026"
          },
          {
            "Merkmal": "Version",
            "OneTrainer": "Keine nummerierten Versionen"
          },
          {
            "Merkmal": "Lizenz",
            "OneTrainer": "AGPL-3.0"
          },
          {
            "Merkmal": "Plattform",
            "OneTrainer": "Windows, Linux, macOS"
          },
          {
            "Merkmal": "Oberfläche",
            "OneTrainer": "Desktop-Fenster (Qt) und Kommandozeile"
          },
          {
            "Merkmal": "Preis",
            "OneTrainer": "Kostenlos"
          },
          {
            "Merkmal": "Betreuung",
            "OneTrainer": "GitHub-Nutzer Nerogar und Mitwirkende"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-onetrainer",
        "title": "Was OneTrainer macht",
        "content": [
          "**OneTrainer erzeugt aus einem Datensatz und einem Basismodell eine LoRA, ein Embedding oder ein feinabgestimmtes Modell.** Es liest und schreibt die Formate Diffusers und Checkpoint.",
          "Während des Trainings kann es Beispielbilder erzeugen, Zwischenstände zum Fortsetzen sichern, den Lauf in TensorBoard darstellen und mit gemischten Seitenverhältnissen und Auflösungen arbeiten. Maskiertes Training beschränkt das Lernen auf gewählte Bildteile.",
          "Bildbeschreibungen lassen sich mit BLIP, BLIP2 oder WD-1.4 erzeugen, Masken mit ClipSeg oder Rembg. Ein Konvertierungswerkzeug wandelt Modellformate um."
        ]
      },
      "details": {
        "id": "hardware",
        "title": "Grafikkarte und Speicher",
        "content": [
          "**Der Grafikspeicher entscheidet, was Sie trainieren können.** Laut Projekt-Wiki reichen 6 GB für eine LoRA oder ein Embedding zu Stable Diffusion 1.5 bei 512 Pixeln, die meisten anderen Aufgaben brauchen 10 bis 12 GB, und komplettes SDXL-Fine-Tuning ist selbst mit 24 GB knapp.",
          "Modellschichten lassen sich in den Arbeitsspeicher auslagern, um Grafikspeicher zu sparen, auf Kosten der Geschwindigkeit. Dafür empfiehlt das Wiki dringend 64 GB RAM; 32 GB können nicht reichen."
        ],
        "columns": [
          "Hardware",
          "Was das Projekt mitbringt"
        ],
        "rows": [
          {
            "Hardware": "NVIDIA",
            "Was das Projekt mitbringt": "Umgebung für CUDA 13 oder CUDA 12"
          },
          {
            "Hardware": "AMD",
            "Was das Projekt mitbringt": "ROCm; unter Windows experimentell"
          },
          {
            "Hardware": "Intel",
            "Was das Projekt mitbringt": "XPU-Umgebung"
          },
          {
            "Hardware": "Ohne unterstützte GPU",
            "Was das Projekt mitbringt": "CPU-Umgebung"
          },
          {
            "Hardware": "Mac",
            "Was das Projekt mitbringt": "Projektdatei nennt Apple Silicon, macOS 26"
          }
        ]
      },
      "privacy": {
        "id": "data",
        "title": "Was Ihren Rechner verlässt",
        "content": [
          "**Das Training läuft standardmäßig auf Ihrem eigenen Rechner; an den folgenden Stellen kommt das Netzwerk ins Spiel.** Die Angaben stammen aus der Dokumentation, PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Ein als Hugging-Face-Name angegebenes Basismodell wird von Hugging Face geladen; Modelle für Bildbeschreibungen werden beim ersten Gebrauch geladen.",
          "Der Cloud-Reiter lädt Trainingsdaten und Einstellungen zu Runpod oder auf Ihren eigenen entfernten Linux-Server hoch; Runpod ist kostenpflichtig.",
          "TensorBoard kann für das lokale Netzwerk freigegeben werden; diese Option ist standardmäßig aus."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "OneTrainer und Alternativen im Vergleich",
        "itemHeadings": true,
        "content": [
          "Diese Werkzeuge decken benachbarte Aufgaben ab."
        ],
        "columns": [
          "Werkzeug",
          "Passend, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "OneTrainer",
            "Passend, wenn": "Sie Bild- oder Videomodelle mit Desktop-Oberfläche trainieren wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Unsloth](/de/power-local-llm/unsloth-review)",
            "Passend, wenn": "Sie neben Diffusions- auch Sprachmodelle feinabstimmen wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[LLaMA-Factory](/de/power-local-llm/llama-factory-review)",
            "Passend, wenn": "Sie Sprachmodelle über eine Weboberfläche feinabstimmen wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[ComfyUI](/de/power-local-llm/comfyui-review)",
            "Passend, wenn": "Sie mit einer fertigen LoRA Bilder erzeugen wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist OneTrainer kostenlos?",
            "a": "Ja, der Code ist unter AGPL-3.0 kostenlos. Mieten Sie eine Cloud-GPU, rechnet der Anbieter mit Ihnen ab."
          },
          {
            "q": "Funktioniert es mit 8 GB VRAM?",
            "a": "Für kleinere Aufgaben ist das möglich. Laut Wiki lässt sich eine FLUX-LoRA mit 12 GB trainieren, 8-GB-Karten könnten mit GGUF-Unterstützung funktionieren, und für Chroma gibt es 8-GB-Vorlagen."
          },
          {
            "q": "Wie viele Bilder brauche ich?",
            "a": "Laut Wiki genügen für ein Embedding 15 bis 30; für eine LoRA nennt es etwa 20 als Ausgangspunkt, für mehr Flexibilität braucht es mehr."
          },
          {
            "q": "Kann ich die LoRA in ComfyUI nutzen?",
            "a": "Das Wiki führt ComfyUI für die meisten LoRAs als unterstützt; Ergebnisse für Hunyuan Video funktionieren laut Tabelle nur im eigenen Vorschauwerkzeug von OneTrainer."
          },
          {
            "q": "Lässt es sich per Skript steuern?",
            "a": "Ja. Training, Beispielbilder, Beschreibungen, Masken und Konvertierung laufen auch als Kommandozeilen-Skripte."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "OneTrainer passt zu Menschen, die eigene Bild- oder Video-LoRAs lokal trainieren wollen und viele Modellfamilien in einem Fenster schätzen.",
          "Die Einschränkungen: Die Einrichtung braucht Git und ein Skript, es gibt keine nummerierten Versionen zum Festhalten, größere Modelle brauchen viel Grafikspeicher, und PromptQuorum hat damit keinen Trainingslauf durchgeführt."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub README](https://github.com/Nerogar/OneTrainer) — Funktionen, Installation, Nutzung und Lizenz.",
          "[Projekt-Wiki](https://github.com/Nerogar/OneTrainer/wiki) — Angaben zu RAM, Speicherplatz, VRAM und Cloud-Training.",
          "[Dokument zur RAM-Auslagerung](https://github.com/Nerogar/OneTrainer/blob/master/docs/RamOffloading.md) — Funktionsweise der Speicherauslagerung.",
          "[pyproject.toml](https://github.com/Nerogar/OneTrainer/blob/master/pyproject.toml) — Umgebungen je Hardwaretyp."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale Trainings- und Betriebswerkzeuge im Vergleich](/de/power-local-llm/local-llm-train-operate-compared) — Werkzeuge für Fine-Tuning und Monitoring nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/onetrainer-review-hero-es.webp",
    "title": "OneTrainer: entrena LoRA de imagen en tu propia GPU",
    "seoTitle": "OneTrainer: entrena LoRA de imagen en tu propia GPU",
    "intro": "OneTrainer es un programa de código abierto para entrenar modelos de difusión de imagen y vídeo: LoRA, ajuste fino completo y embeddings. Se ejecuta en tu propio ordenador con interfaz de escritorio o desde la línea de comandos. Este análisis cubre la instalación, la tarjeta gráfica, qué datos pueden salir de tu equipo y las alternativas.",
    "metaDescription": "OneTrainer (AGPL-3.0) entrena LoRA, ajustes finos y embeddings de modelos de difusión en tu propia GPU. Instalación, VRAM, datos y alternativas.",
    "twitterDescription": "Análisis de OneTrainer: herramienta libre de LoRA y ajuste fino para modelos de difusión en tu GPU. Fuentes revisadas, sin pruebas propias.",
    "audience": "Creadores de imágenes y aficionados que quieren entrenar sus propios LoRA o embeddings y saben clonar un repositorio y ejecutar un script.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onetrainer review",
    "targetKeywords": [
      "onetrainer análisis",
      "programa para entrenar lora",
      "entrenar lora flux local",
      "entrenador lora sdxl",
      "ajuste fino difusión"
    ],
    "current_models_mentioned": [
      "flux.1",
      "sdxl",
      "stable diffusion 1.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OneTrainer es un entrenador gratuito y de código abierto para modelos de difusión que funciona en tu propio hardware.** Está pensado para quien quiere que un modelo aprenda una persona, un estilo o un objeto a partir de sus imágenes. Este análisis se basa en el repositorio, su documentación y su wiki, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede OneTrainer entrenar un LoRA en tu PC?",
        "answer": "Sí. Clonas el repositorio, ejecutas el script de instalación, indicas una carpeta de imágenes con descripciones y eliges un ajuste predefinido. El tamaño del modelo que puedes entrenar depende sobre todo de la memoria gráfica.",
        "bullets": [
          "No hay versiones numeradas: instalas desde el repositorio y actualizas con un script.",
          "Los ajustes predefinidos cubren casos habituales, así que no empiezas de cero.",
          "Alquilar una GPU en la nube es una opción del programa y viene desactivada."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener OneTrainer",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funciones",
        "anchor": "what-is-onetrainer"
      },
      {
        "label": "Hardware",
        "anchor": "hardware"
      },
      {
        "label": "Tus datos",
        "anchor": "data"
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
            "text": "OneTrainer es una herramienta de código abierto para entrenar LoRA, ajustes finos y embeddings de modelos de difusión."
          },
          {
            "type": "plain-terms",
            "text": "Le das tus imágenes con descripciones y enseña a un modelo de imagen a reproducir un sujeto o un estilo."
          }
        ],
        "items": [
          "Tres métodos de entrenamiento: LoRA, ajuste fino completo y embeddings.",
          "Entre las familias de modelos están Stable Diffusion, SDXL, FLUX, Qwen Image, Z-Image, Chroma y Hunyuan Video.",
          "Incluye herramientas que generan descripciones y máscaras para tu conjunto de datos.",
          "Licencia AGPL-3.0 y uso gratuito.",
          "Último cambio en el repositorio: 20 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener OneTrainer",
        "content": [
          "**Clona el repositorio y ejecuta `install.bat` en Windows o `install.sh` en Linux y macOS.** Abre la interfaz con `start-ui.bat` o `start-ui.sh`; `update.bat` o `update.sh` trae el código más reciente."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Código fuente",
            "Enlace": "[OneTrainer en GitHub](https://github.com/Nerogar/OneTrainer)"
          },
          {
            "Elemento": "Windows",
            "Enlace": "`git clone` y luego `install.bat`"
          },
          {
            "Elemento": "Linux y macOS",
            "Enlace": "`git clone` y luego `install.sh`"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Wiki del proyecto](https://github.com/Nerogar/OneTrainer/wiki)"
          },
          {
            "Elemento": "Ayuda de la comunidad",
            "Enlace": "[Discussions](https://github.com/Nerogar/OneTrainer/discussions)"
          }
        ],
        "note": "Necesitas una terminal para clonar el repositorio; no hay instalador para descargar. La wiki pide unos 7 GB libres para la instalación, y los modelos y copias de seguridad ocupan más. No se encontró web propia del producto ni política de privacidad."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "OneTrainer"
        ],
        "rows": [
          {
            "Atributo": "Última actualización",
            "OneTrainer": "20 de diciembre de 2026"
          },
          {
            "Atributo": "Versión",
            "OneTrainer": "Sin versiones numeradas"
          },
          {
            "Atributo": "Licencia",
            "OneTrainer": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "OneTrainer": "Windows, Linux, macOS"
          },
          {
            "Atributo": "Interfaz",
            "OneTrainer": "Ventana de escritorio (Qt) y terminal"
          },
          {
            "Atributo": "Precio",
            "OneTrainer": "Gratis"
          },
          {
            "Atributo": "Mantenimiento",
            "OneTrainer": "Usuario de GitHub Nerogar y colaboradores"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-onetrainer",
        "title": "Qué hace OneTrainer",
        "content": [
          "**OneTrainer toma un conjunto de datos y un modelo base y produce un LoRA, un embedding o un modelo ajustado.** Lee y escribe los formatos diffusers y checkpoint.",
          "Puede generar muestras durante el entrenamiento, guardar copias para reanudar, mostrar la ejecución en TensorBoard y entrenar con proporciones y resoluciones mezcladas. El entrenamiento con máscara limita el aprendizaje a partes elegidas de la imagen.",
          "Las descripciones se generan con BLIP, BLIP2 o WD-1.4 y las máscaras con ClipSeg o Rembg. Una herramienta convierte formatos de modelo."
        ]
      },
      "details": {
        "id": "hardware",
        "title": "Tarjeta gráfica y memoria",
        "content": [
          "**La memoria gráfica decide qué puedes entrenar.** Según la wiki, un LoRA o embedding de Stable Diffusion 1.5 a 512 píxeles funciona con 6 GB, la mayoría de tareas necesita de 10 a 12 GB y el ajuste fino completo de SDXL va justo incluso con 24 GB.",
          "Se pueden mover capas a la RAM del sistema para ahorrar memoria gráfica, a costa de velocidad. Para ello la wiki recomienda encarecidamente 64 GB de RAM y advierte que con 32 GB puede quedarse corta."
        ],
        "columns": [
          "Hardware",
          "Qué ofrece el proyecto"
        ],
        "rows": [
          {
            "Hardware": "NVIDIA",
            "Qué ofrece el proyecto": "Entorno CUDA 13 o CUDA 12"
          },
          {
            "Hardware": "AMD",
            "Qué ofrece el proyecto": "ROCm; experimental en Windows"
          },
          {
            "Hardware": "Intel",
            "Qué ofrece el proyecto": "Entorno XPU"
          },
          {
            "Hardware": "Sin GPU compatible",
            "Qué ofrece el proyecto": "Entorno CPU"
          },
          {
            "Hardware": "Mac",
            "Qué ofrece el proyecto": "El archivo del proyecto indica Apple Silicon, macOS 26"
          }
        ]
      },
      "privacy": {
        "id": "data",
        "title": "Qué sale de tu equipo",
        "content": [
          "**El entrenamiento se ejecuta por defecto en tu ordenador; la red interviene en los siguientes puntos.** Proceden de la documentación; PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "Un modelo base indicado como nombre de Hugging Face se descarga de Hugging Face; los modelos de descripción se descargan al usarlos por primera vez.",
          "La pestaña Cloud sube tus datos y ajustes de entrenamiento a Runpod o a tu propio servidor Linux remoto; Runpod es un servicio de pago.",
          "TensorBoard puede exponerse a tu red local; esa opción viene desactivada."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "OneTrainer frente a alternativas",
        "itemHeadings": true,
        "content": [
          "Estas herramientas cubren tareas cercanas."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "OneTrainer",
            "Elígela cuando": "Quieres entrenar modelos de imagen o vídeo con interfaz de escritorio",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Unsloth](/es/power-local-llm/unsloth-review)",
            "Elígela cuando": "Quieres ajustar modelos de lenguaje además de modelos de difusión",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[LLaMA-Factory](/es/power-local-llm/llama-factory-review)",
            "Elígela cuando": "Quieres ajustar modelos de lenguaje desde una interfaz web",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[ComfyUI](/es/power-local-llm/comfyui-review)",
            "Elígela cuando": "Quieres generar imágenes con un LoRA terminado",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿OneTrainer es gratis?",
            "a": "Sí, el código es gratuito bajo AGPL-3.0. Si alquilas una GPU en la nube, te cobra el proveedor."
          },
          {
            "q": "¿Funciona con 8 GB de VRAM?",
            "a": "Para tareas pequeñas puede. Según la wiki, un LoRA de FLUX se entrena con 12 GB, las tarjetas de 8 GB podrían funcionar con soporte GGUF y Chroma tiene ajustes para 8 GB."
          },
          {
            "q": "¿Cuántas imágenes necesito?",
            "a": "La wiki dice que de 15 a 30 bastan para un embedding y cita unas 20 como punto de partida para un LoRA, con más para ganar flexibilidad."
          },
          {
            "q": "¿Puedo usar el LoRA en ComfyUI?",
            "a": "La wiki indica ComfyUI como compatible para la mayoría de LoRA; los resultados de Hunyuan Video figuran como válidos solo en la herramienta de muestreo de OneTrainer."
          },
          {
            "q": "¿Se puede automatizar con scripts?",
            "a": "Sí. El entrenamiento, el muestreo, las descripciones, las máscaras y la conversión también funcionan como scripts de terminal."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "OneTrainer encaja con quien quiere entrenar sus propios LoRA de imagen o vídeo en local, con muchas familias de modelos en una sola ventana.",
          "Las reservas: la instalación exige Git y un script, no hay versiones numeradas que fijar, los modelos grandes piden mucha memoria gráfica y PromptQuorum no ha ejecutado ningún entrenamiento."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de GitHub](https://github.com/Nerogar/OneTrainer) — funciones, instalación, uso y licencia.",
          "[Wiki del proyecto](https://github.com/Nerogar/OneTrainer/wiki) — orientación sobre RAM, disco, VRAM y entrenamiento en la nube.",
          "[Documento sobre descarga a RAM](https://github.com/Nerogar/OneTrainer/blob/master/docs/RamOffloading.md) — cómo funciona la descarga de memoria.",
          "[pyproject.toml](https://github.com/Nerogar/OneTrainer/blob/master/pyproject.toml) — entornos según el tipo de hardware."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Herramientas locales de entrenamiento y operación comparadas](/es/power-local-llm/local-llm-train-operate-compared) — herramientas de ajuste fino y monitorización lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/onetrainer-review-hero-fr.webp",
    "title": "OneTrainer : entraîner des LoRA d’images sur votre GPU",
    "seoTitle": "OneTrainer : entraîner des LoRA sur votre propre GPU",
    "intro": "OneTrainer est un programme libre pour entraîner des modèles de diffusion d’images et de vidéos : LoRA, fine-tuning complet et embeddings. Il tourne sur votre ordinateur, avec une interface de bureau ou en ligne de commande. Cet avis couvre l’installation, la carte graphique, les données qui peuvent sortir et les alternatives.",
    "metaDescription": "OneTrainer (AGPL-3.0) entraîne LoRA, fine-tunings et embeddings de modèles de diffusion sur votre GPU. Installation, VRAM, données et alternatives.",
    "twitterDescription": "Avis OneTrainer : outil libre de LoRA et de fine-tuning pour modèles de diffusion sur votre GPU. Sources vérifiées, non testé par nous.",
    "audience": "Créateurs d’images et amateurs qui veulent entraîner leurs propres LoRA ou embeddings et savent cloner un dépôt et lancer un script.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onetrainer review",
    "targetKeywords": [
      "onetrainer avis",
      "logiciel entraînement lora",
      "entraîner lora flux en local",
      "entraîneur lora sdxl",
      "fine-tuning modèle de diffusion"
    ],
    "current_models_mentioned": [
      "flux.1",
      "sdxl",
      "stable diffusion 1.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OneTrainer est un entraîneur gratuit et libre de modèles de diffusion qui fonctionne sur votre propre matériel.** Il vise ceux qui veulent qu’un modèle apprenne une personne, un style ou un objet à partir de leurs images. Cet avis repose sur le dépôt, sa documentation et son wiki, non sur des essais.",
    "quickAnswerTop": {
      "fr": {
        "question": "OneTrainer peut-il entraîner un LoRA sur votre PC ?",
        "answer": "Oui. Vous clonez le dépôt, lancez le script d’installation, désignez un dossier d’images avec leurs légendes et choisissez un préréglage. La taille du modèle dépend surtout de la mémoire graphique.",
        "bullets": [
          "Aucune version numérotée : on installe depuis le dépôt et on met à jour avec un script.",
          "Des préréglages couvrent les cas courants, sans partir de réglages vides.",
          "La location d’un GPU cloud est proposée dans le programme et désactivée par défaut."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir OneTrainer",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-onetrainer"
      },
      {
        "label": "Matériel",
        "anchor": "hardware"
      },
      {
        "label": "Vos données",
        "anchor": "data"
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
        "label": "À lire aussi",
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
            "text": "OneTrainer est un outil libre pour entraîner des LoRA, des fine-tunings et des embeddings de modèles de diffusion."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui donnez vos images avec des descriptions, et il apprend à un modèle d’image à reproduire un sujet ou un style."
          }
        ],
        "items": [
          "Trois méthodes : LoRA, fine-tuning complet et embeddings.",
          "Parmi les familles de modèles : Stable Diffusion, SDXL, FLUX, Qwen Image, Z-Image, Chroma et Hunyuan Video.",
          "Des outils intégrés rédigent les légendes et créent les masques du jeu de données.",
          "Licence AGPL-3.0, usage gratuit.",
          "Dernière modification du dépôt : 20 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir OneTrainer",
        "content": [
          "**Clonez le dépôt puis lancez `install.bat` sous Windows ou `install.sh` sous Linux et macOS.** Ouvrez l’interface avec `start-ui.bat` ou `start-ui.sh` ; `update.bat` ou `update.sh` récupère le code récent."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Code source",
            "Lien": "[OneTrainer sur GitHub](https://github.com/Nerogar/OneTrainer)"
          },
          {
            "Élément": "Windows",
            "Lien": "`git clone`, puis `install.bat`"
          },
          {
            "Élément": "Linux et macOS",
            "Lien": "`git clone`, puis `install.sh`"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Wiki du projet](https://github.com/Nerogar/OneTrainer/wiki)"
          },
          {
            "Élément": "Entraide",
            "Lien": "[Discussions](https://github.com/Nerogar/OneTrainer/discussions)"
          }
        ],
        "note": "Un terminal est nécessaire pour cloner le dépôt ; aucun installateur n’est proposé au téléchargement. Le wiki demande environ 7 Go libres pour l’installation, davantage pour les modèles et sauvegardes. Aucun site dédié ni politique de confidentialité n’a été trouvé."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Caractéristique",
          "OneTrainer"
        ],
        "rows": [
          {
            "Caractéristique": "Dernière mise à jour",
            "OneTrainer": "20 décembre 2026"
          },
          {
            "Caractéristique": "Version",
            "OneTrainer": "Pas de versions numérotées"
          },
          {
            "Caractéristique": "Licence",
            "OneTrainer": "AGPL-3.0"
          },
          {
            "Caractéristique": "Plateforme",
            "OneTrainer": "Windows, Linux, macOS"
          },
          {
            "Caractéristique": "Interface",
            "OneTrainer": "Fenêtre de bureau (Qt) et terminal"
          },
          {
            "Caractéristique": "Prix",
            "OneTrainer": "Gratuit"
          },
          {
            "Caractéristique": "Mainteneur",
            "OneTrainer": "Utilisateur GitHub Nerogar et contributeurs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-onetrainer",
        "title": "Ce que fait OneTrainer",
        "content": [
          "**OneTrainer part d’un jeu de données et d’un modèle de base pour produire un LoRA, un embedding ou un modèle affiné.** Il lit et écrit les formats diffusers et checkpoint.",
          "Il peut générer des échantillons pendant l’entraînement, sauvegarder pour reprendre plus tard, suivre l’exécution dans TensorBoard et mélanger formats et résolutions. L’entraînement masqué limite l’apprentissage à des zones choisies.",
          "Les légendes se génèrent avec BLIP, BLIP2 ou WD-1.4 et les masques avec ClipSeg ou Rembg. Un outil convertit les formats de modèles."
        ]
      },
      "details": {
        "id": "hardware",
        "title": "Carte graphique et mémoire",
        "content": [
          "**La mémoire graphique fixe ce que vous pouvez entraîner.** Selon le wiki, un LoRA ou un embedding Stable Diffusion 1.5 en 512 pixels passe avec 6 Go, la plupart des travaux demandent 10 à 12 Go et le fine-tuning complet de SDXL reste juste même avec 24 Go.",
          "Des couches peuvent être déplacées en RAM pour économiser la mémoire graphique, au détriment de la vitesse. Le wiki recommande alors fortement 64 Go de RAM et prévient que 32 Go peuvent ne pas suffire."
        ],
        "columns": [
          "Matériel",
          "Ce que fournit le projet"
        ],
        "rows": [
          {
            "Matériel": "NVIDIA",
            "Ce que fournit le projet": "Environnement CUDA 13 ou CUDA 12"
          },
          {
            "Matériel": "AMD",
            "Ce que fournit le projet": "ROCm ; expérimental sous Windows"
          },
          {
            "Matériel": "Intel",
            "Ce que fournit le projet": "Environnement XPU"
          },
          {
            "Matériel": "Sans GPU pris en charge",
            "Ce que fournit le projet": "Environnement CPU"
          },
          {
            "Matériel": "Mac",
            "Ce que fournit le projet": "Fichier projet : Apple Silicon, macOS 26"
          }
        ]
      },
      "privacy": {
        "id": "data",
        "title": "Ce qui quitte votre machine",
        "content": [
          "**Par défaut, l’entraînement tourne sur votre ordinateur ; le réseau intervient aux points suivants.** Ils viennent de la documentation ; PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "Un modèle de base désigné par un nom Hugging Face est téléchargé depuis Hugging Face ; les modèles de légendage le sont au premier usage.",
          "L’onglet Cloud envoie vos données et réglages d’entraînement vers Runpod ou votre propre serveur Linux distant ; Runpod est un service payant.",
          "TensorBoard peut être exposé sur votre réseau local ; cette option est désactivée par défaut."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "OneTrainer face aux alternatives",
        "itemHeadings": true,
        "content": [
          "Ces outils couvrent des tâches voisines."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "OneTrainer",
            "À choisir si": "Vous voulez entraîner des modèles d’image ou de vidéo avec une interface de bureau",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Unsloth](/fr/power-local-llm/unsloth-review)",
            "À choisir si": "Vous voulez affiner des modèles de langage en plus des modèles de diffusion",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[LLaMA-Factory](/fr/power-local-llm/llama-factory-review)",
            "À choisir si": "Vous voulez affiner des modèles de langage depuis une interface web",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[ComfyUI](/fr/power-local-llm/comfyui-review)",
            "À choisir si": "Vous voulez générer des images avec un LoRA terminé",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OneTrainer est-il gratuit ?",
            "a": "Oui, le code est gratuit sous AGPL-3.0. Si vous louez un GPU cloud, le fournisseur vous facture."
          },
          {
            "q": "Fonctionne-t-il avec 8 Go de VRAM ?",
            "a": "C’est possible pour de petits travaux. Selon le wiki, un LoRA FLUX s’entraîne avec 12 Go, des cartes 8 Go pourraient convenir avec la prise en charge GGUF, et Chroma a des préréglages 8 Go."
          },
          {
            "q": "Combien d’images faut-il ?",
            "a": "Le wiki indique que 15 à 30 suffisent largement pour un embedding et cite environ 20 pour débuter un LoRA, davantage pour plus de souplesse."
          },
          {
            "q": "Puis-je utiliser le LoRA dans ComfyUI ?",
            "a": "Le wiki indique ComfyUI comme compatible pour la plupart des LoRA ; les résultats Hunyuan Video sont notés comme valables uniquement dans l’outil d’échantillonnage de OneTrainer."
          },
          {
            "q": "Peut-on le piloter par script ?",
            "a": "Oui. Entraînement, échantillons, légendes, masques et conversion fonctionnent aussi en ligne de commande."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OneTrainer convient à ceux qui veulent entraîner leurs LoRA d’image ou de vidéo en local, avec de nombreuses familles de modèles dans une même fenêtre.",
          "Les réserves : l’installation demande Git et un script, aucune version numérotée ne peut être figée, les grands modèles réclament beaucoup de mémoire graphique et PromptQuorum n’a lancé aucun entraînement."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README GitHub](https://github.com/Nerogar/OneTrainer) — fonctions, installation, usage et licence.",
          "[Wiki du projet](https://github.com/Nerogar/OneTrainer/wiki) — repères sur la RAM, le disque, la VRAM et l’entraînement cloud.",
          "[Document sur le déchargement en RAM](https://github.com/Nerogar/OneTrainer/blob/master/docs/RamOffloading.md) — fonctionnement du déchargement en RAM.",
          "[pyproject.toml](https://github.com/Nerogar/OneTrainer/blob/master/pyproject.toml) — environnements selon le matériel."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Outils locaux d’entraînement et d’exploitation comparés](/fr/power-local-llm/local-llm-train-operate-compared) — outils de fine-tuning et de supervision côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/onetrainer-review-hero-ja.webp",
    "title": "OneTrainerレビュー：自分のGPUで画像LoRAを学習",
    "seoTitle": "OneTrainerレビュー：自分のGPUで画像LoRA学習",
    "intro": "OneTrainerは、画像・動画の拡散モデルを学習するオープンソースのプログラムです。LoRA、フルファインチューニング、エンベディングに対応し、手元のパソコンでデスクトップ画面またはコマンドラインから使います。このレビューでは導入方法、グラフィックス性能、外部に出るデータ、比較対象を扱います。",
    "metaDescription": "OneTrainerは拡散モデルのLoRA・ファインチューニング・エンベディングを自分のGPUで学習するAGPL-3.0のツールです。導入、VRAM、データの流れ、代替を整理します。",
    "twitterDescription": "OneTrainerレビュー：自分のGPUで使える拡散モデル向けのLoRA・ファインチューニングツール。出典を確認、実機テストは未実施です。",
    "audience": "自分のLoRAやエンベディングを学習したく、リポジトリのクローンとスクリプト実行ができる画像制作者や愛好家。",
    "readTime": "4分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onetrainer review",
    "targetKeywords": [
      "onetrainer レビュー",
      "lora 学習ソフト",
      "flux lora ローカル学習",
      "sdxl lora 学習",
      "拡散モデル ファインチューニング"
    ],
    "current_models_mentioned": [
      "flux.1",
      "sdxl",
      "stable diffusion 1.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OneTrainerは、手元のハードウェアで動く無料・オープンソースの拡散モデル学習ツールです。** 自分の画像から人物、画風、物体をモデルに覚えさせたい人向けです。このレビューはリポジトリ、ドキュメント、Wikiに基づくもので、実際に試した結果ではありません。",
    "quickAnswerTop": {
      "ja": {
        "question": "OneTrainerは自分のパソコンでLoRAを学習できますか。",
        "answer": "できます。リポジトリをクローンして導入スクリプトを実行し、キャプション付き画像のフォルダーとプリセットを選びます。学習できるモデルの大きさは主にグラフィックスメモリで決まります。",
        "bullets": [
          "番号付きのリリースはなく、リポジトリから導入してスクリプトで更新します。",
          "よくある用途のプリセットがあり、空の設定から始める必要はありません。",
          "クラウドGPUの利用はプログラム内の選択肢で、初期状態では無効です。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "OneTrainerの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "主な機能",
        "anchor": "what-is-onetrainer"
      },
      {
        "label": "ハードウェア",
        "anchor": "hardware"
      },
      {
        "label": "データの扱い",
        "anchor": "data"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
            "text": "OneTrainerは拡散モデルのLoRA、ファインチューニング、エンベディングを学習するオープンソースツールです。"
          },
          {
            "type": "plain-terms",
            "text": "説明文を付けた自分の画像を渡すと、画像モデルがその被写体や画風を再現できるように学習させます。"
          }
        ],
        "items": [
          "学習方法は LoRA、フルファインチューニング、エンベディングの3種類です。",
          "対応モデルには Stable Diffusion、SDXL、FLUX、Qwen Image、Z-Image、Chroma、Hunyuan Video などがあります。",
          "データセット用のキャプションとマスクを作る機能があります。",
          "ライセンスは AGPL-3.0 で、無料で使えます。",
          "リポジトリの最新の変更は2026年12月20日です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OneTrainerの入手",
        "content": [
          "**リポジトリをクローンし、Windowsでは `install.bat`、LinuxとmacOSでは `install.sh` を実行します。** 画面は `start-ui.bat` または `start-ui.sh` で起動し、`update.bat` か `update.sh` で新しいコードを取得します。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのOneTrainer](https://github.com/Nerogar/OneTrainer)"
          },
          {
            "項目": "Windows",
            "リンク": "`git clone` の後に `install.bat`"
          },
          {
            "項目": "LinuxとmacOS",
            "リンク": "`git clone` の後に `install.sh`"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[プロジェクトWiki](https://github.com/Nerogar/OneTrainer/wiki)"
          },
          {
            "項目": "コミュニティ",
            "リンク": "[Discussions](https://github.com/Nerogar/OneTrainer/discussions)"
          }
        ],
        "note": "クローンにはターミナルが必要で、ダウンロード用のインストーラーはありません。Wikiは導入に約7GBの空き容量を求めており、モデルやバックアップにはさらに必要です。製品専用のサイトやプライバシーポリシーは見つかりませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "OneTrainer"
        ],
        "rows": [
          {
            "項目": "最終更新",
            "OneTrainer": "2026年12月20日"
          },
          {
            "項目": "バージョン",
            "OneTrainer": "番号付きリリースなし"
          },
          {
            "項目": "ライセンス",
            "OneTrainer": "AGPL-3.0"
          },
          {
            "項目": "対応環境",
            "OneTrainer": "Windows、Linux、macOS"
          },
          {
            "項目": "操作画面",
            "OneTrainer": "デスクトップ画面（Qt）とコマンドライン"
          },
          {
            "項目": "料金",
            "OneTrainer": "無料"
          },
          {
            "項目": "開発者",
            "OneTrainer": "GitHubユーザーNerogarと貢献者"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-onetrainer",
        "title": "OneTrainerでできること",
        "content": [
          "**OneTrainerはデータセットとベースモデルから、LoRA、エンベディング、調整済みモデルを作ります。** diffusers形式とチェックポイント形式を読み書きします。",
          "学習中のサンプル生成、再開用のバックアップ、TensorBoardでの可視化、縦横比や解像度を混在させた学習に対応します。マスク学習では画像の指定部分だけを学びます。",
          "キャプションは BLIP、BLIP2、WD-1.4、マスクは ClipSeg や Rembg で生成できます。モデル形式の変換ツールもあります。"
        ]
      },
      "details": {
        "id": "hardware",
        "title": "グラフィックカードとメモリ",
        "content": [
          "**学習できる内容はグラフィックスメモリで決まります。** プロジェクトWikiによると、512ピクセルの Stable Diffusion 1.5 の LoRA やエンベディングは6GBで可能、多くの作業は10～12GBが必要で、SDXLのフルファインチューニングは24GBでも余裕がありません。",
          "レイヤーをシステムメモリに退避してグラフィックスメモリを節約できますが、速度は落ちます。この場合、Wikiは64GBのRAMを強く推奨し、32GBでは不足する可能性があるとしています。"
        ],
        "columns": [
          "ハードウェア",
          "プロジェクトの対応"
        ],
        "rows": [
          {
            "ハードウェア": "NVIDIA",
            "プロジェクトの対応": "CUDA 13 または CUDA 12 の環境"
          },
          {
            "ハードウェア": "AMD",
            "プロジェクトの対応": "ROCm（Windowsでは実験的）"
          },
          {
            "ハードウェア": "Intel",
            "プロジェクトの対応": "XPU環境"
          },
          {
            "ハードウェア": "対応GPUなし",
            "プロジェクトの対応": "CPU環境"
          },
          {
            "ハードウェア": "Mac",
            "プロジェクトの対応": "設定ファイルは Apple Silicon、macOS 26"
          }
        ]
      },
      "privacy": {
        "id": "data",
        "title": "外部に送られるもの",
        "content": [
          "**学習は初期状態では自分のパソコンで実行されます。ネットワークが関わるのは次の場面です。** これはドキュメントに基づく内容で、PromptQuorumは通信を調べていません。"
        ],
        "items": [
          "Hugging Faceの名前で指定したベースモデルは Hugging Face から取得し、キャプション用モデルは初回使用時に取得します。",
          "Cloudタブは学習データと設定を Runpod または自分のリモートLinuxサーバーに送ります。Runpodは有料サービスです。",
          "TensorBoardはローカルネットワークに公開できますが、初期状態では無効です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "OneTrainerと代替ツールの比較",
        "itemHeadings": true,
        "content": [
          "次のツールは近い用途を担います。"
        ],
        "columns": [
          "ツール",
          "向いている場面",
          "料金"
        ],
        "rows": [
          {
            "ツール": "OneTrainer",
            "向いている場面": "デスクトップ画面で画像・動画モデルを学習したい",
            "料金": "無料"
          },
          {
            "ツール": "[Unsloth](/ja/power-local-llm/unsloth-review)",
            "向いている場面": "拡散モデルに加えて言語モデルも調整したい",
            "料金": "無料"
          },
          {
            "ツール": "[LLaMA-Factory](/ja/power-local-llm/llama-factory-review)",
            "向いている場面": "Web画面で言語モデルを調整したい",
            "料金": "無料"
          },
          {
            "ツール": "[ComfyUI](/ja/power-local-llm/comfyui-review)",
            "向いている場面": "完成したLoRAで画像を生成したい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OneTrainerは無料ですか。",
            "a": "はい。コードはAGPL-3.0で無料です。クラウドGPUを借りる場合は事業者に料金を払います。"
          },
          {
            "q": "VRAM 8GBでも使えますか。",
            "a": "小さな作業なら可能な場合があります。WikiはFLUXのLoRAは12GBで学習でき、8GBのカードはGGUF対応により動く可能性があり、Chromaには8GB用プリセットがあるとしています。"
          },
          {
            "q": "画像は何枚必要ですか。",
            "a": "Wikiはエンベディングなら15～30枚で十分とし、LoRAは約20枚から始められ、柔軟性を高めるにはより多く必要としています。"
          },
          {
            "q": "学習したLoRAはComfyUIで使えますか。",
            "a": "Wikiは多くのLoRAでComfyUIを対応としています。Hunyuan VideoはOneTrainer自身のサンプリング機能のみと記載されています。"
          },
          {
            "q": "スクリプトで操作できますか。",
            "a": "できます。学習、サンプル生成、キャプション、マスク、変換はコマンドラインでも実行できます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "OneTrainerは、画像や動画のLoRAを手元で学習し、多くのモデル系統を1つの画面で扱いたい人に向きます。",
          "注意点は、導入にGitとスクリプトが必要なこと、固定できる番号付きリリースがないこと、大きなモデルには多くのグラフィックスメモリが必要なこと、PromptQuorumが学習を実行していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub README](https://github.com/Nerogar/OneTrainer) — 機能、導入、使い方、ライセンス。",
          "[プロジェクトWiki](https://github.com/Nerogar/OneTrainer/wiki) — RAM、ディスク、VRAMの目安とクラウド学習。",
          "[RAM退避の資料](https://github.com/Nerogar/OneTrainer/blob/master/docs/RamOffloading.md) — メモリ退避の仕組み。",
          "[pyproject.toml](https://github.com/Nerogar/OneTrainer/blob/master/pyproject.toml) — ハードウェア別の環境。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカル学習・運用ツール比較](/ja/power-local-llm/local-llm-train-operate-compared) — ファインチューニングと監視のツールを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/onetrainer-review-hero-zh.webp",
    "title": "OneTrainer 评测：在自己的 GPU 上训练图像 LoRA",
    "seoTitle": "OneTrainer 评测：用自己的 GPU 训练图像 LoRA",
    "intro": "OneTrainer 是用于训练图像和视频扩散模型的开源程序，支持 LoRA、完整微调和嵌入。它在你自己的电脑上运行，可用桌面界面或命令行操作。本文介绍安装方法、显卡要求、哪些数据可能离开电脑，以及可比较的工具。",
    "metaDescription": "OneTrainer 是 AGPL-3.0 开源工具，可在自己的 GPU 上训练扩散模型的 LoRA、微调和嵌入。本文整理安装、显存要求、数据流向和替代工具。",
    "twitterDescription": "OneTrainer 评测：在自己的 GPU 上训练扩散模型的开源 LoRA 与微调工具。已核对来源，未实测。",
    "audience": "想训练自己的 LoRA 或嵌入、并能克隆仓库和运行脚本的图像创作者与爱好者。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onetrainer review",
    "targetKeywords": [
      "onetrainer 评测",
      "lora 训练软件",
      "本地训练 flux lora",
      "sdxl lora 训练",
      "扩散模型微调"
    ],
    "current_models_mentioned": [
      "flux.1",
      "sdxl",
      "stable diffusion 1.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OneTrainer 是免费开源的扩散模型训练工具，在你自己的硬件上运行。** 它适合想让模型从自己的图片中学会某个人物、风格或物体的用户。本文依据代码仓库、文档和 Wiki 编写，并非上手实测。",
    "quickAnswerTop": {
      "zh": {
        "question": "OneTrainer 能在自己的电脑上训练 LoRA 吗？",
        "answer": "可以。克隆仓库，运行安装脚本，指定带说明文字的图片文件夹并选择预设即可。能训练多大的模型主要取决于显存。",
        "bullets": [
          "项目没有编号版本：从仓库安装，用脚本更新。",
          "内置预设覆盖常见场景，无需从空白设置开始。",
          "程序内可选租用云端 GPU，默认关闭。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 OneTrainer",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "主要功能",
        "anchor": "what-is-onetrainer"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware"
      },
      {
        "label": "你的数据",
        "anchor": "data"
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
            "text": "OneTrainer 是训练扩散模型 LoRA、微调和嵌入的开源工具。"
          },
          {
            "type": "plain-terms",
            "text": "你提供配有说明文字的图片，它教图像模型复现某个主体或风格。"
          }
        ],
        "items": [
          "三种训练方式：LoRA、完整微调和嵌入。",
          "支持的模型系列包括 Stable Diffusion、SDXL、FLUX、Qwen Image、Z-Image、Chroma 和 Hunyuan Video。",
          "内置工具可为数据集生成说明文字和蒙版。",
          "采用 AGPL-3.0 许可证，免费使用。",
          "仓库最新改动日期为2026年12月20日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 OneTrainer",
        "content": [
          "**克隆仓库后，Windows 运行 `install.bat`，Linux 和 macOS 运行 `install.sh`。** 用 `start-ui.bat` 或 `start-ui.sh` 打开界面，用 `update.bat` 或 `update.sh` 获取新代码。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 OneTrainer](https://github.com/Nerogar/OneTrainer)"
          },
          {
            "项目": "Windows",
            "链接": "`git clone` 后运行 `install.bat`"
          },
          {
            "项目": "Linux 和 macOS",
            "链接": "`git clone` 后运行 `install.sh`"
          },
          {
            "项目": "文档",
            "链接": "[项目 Wiki](https://github.com/Nerogar/OneTrainer/wiki)"
          },
          {
            "项目": "社区支持",
            "链接": "[Discussions](https://github.com/Nerogar/OneTrainer/discussions)"
          }
        ],
        "note": "克隆仓库需要使用终端，没有可下载的安装包。Wiki 说明安装约需 7 GB 可用磁盘空间，模型和备份还需更多。未找到专门的产品网站或隐私政策。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "OneTrainer"
        ],
        "rows": [
          {
            "属性": "最后更新",
            "OneTrainer": "2026年12月20日"
          },
          {
            "属性": "版本",
            "OneTrainer": "无编号版本"
          },
          {
            "属性": "许可证",
            "OneTrainer": "AGPL-3.0"
          },
          {
            "属性": "平台",
            "OneTrainer": "Windows、Linux、macOS"
          },
          {
            "属性": "界面",
            "OneTrainer": "桌面窗口（Qt）和命令行"
          },
          {
            "属性": "价格",
            "OneTrainer": "免费"
          },
          {
            "属性": "维护者",
            "OneTrainer": "GitHub 用户 Nerogar 及贡献者"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-onetrainer",
        "title": "OneTrainer 能做什么",
        "content": [
          "**OneTrainer 用数据集和基础模型生成 LoRA、嵌入或微调后的模型。** 支持读写 diffusers 和 checkpoint 格式。",
          "训练过程中可生成样图、备份以便续训、用 TensorBoard 查看进度，并支持混合长宽比和分辨率。蒙版训练只学习图片中指定的部分。",
          "说明文字可用 BLIP、BLIP2 或 WD-1.4 生成，蒙版可用 ClipSeg 或 Rembg 生成。另有模型格式转换工具。"
        ]
      },
      "details": {
        "id": "hardware",
        "title": "显卡与内存",
        "content": [
          "**显存决定你能训练什么。** 项目 Wiki 称，512 像素的 Stable Diffusion 1.5 LoRA 或嵌入用 6 GB 即可，多数任务需要 10 到 12 GB，而 SDXL 完整微调即使 24 GB 也较吃紧。",
          "可以把部分网络层转移到系统内存以节省显存，但会降低速度。此时 Wiki 强烈建议 64 GB 内存，并指出 32 GB 可能不够。"
        ],
        "columns": [
          "硬件",
          "项目提供的支持"
        ],
        "rows": [
          {
            "硬件": "NVIDIA",
            "项目提供的支持": "CUDA 13 或 CUDA 12 环境"
          },
          {
            "硬件": "AMD",
            "项目提供的支持": "ROCm；Windows 上为实验性"
          },
          {
            "硬件": "Intel",
            "项目提供的支持": "XPU 环境"
          },
          {
            "硬件": "无受支持的 GPU",
            "项目提供的支持": "CPU 环境"
          },
          {
            "硬件": "Mac",
            "项目提供的支持": "项目文件列出 Apple Silicon、macOS 26"
          }
        ]
      },
      "privacy": {
        "id": "data",
        "title": "哪些内容会离开电脑",
        "content": [
          "**训练默认在你自己的电脑上运行；以下几处会用到网络。** 内容来自项目文档，PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "以 Hugging Face 名称指定的基础模型会从 Hugging Face 下载；说明文字模型在首次使用时下载。",
          "Cloud 标签页会把训练数据和设置上传到 Runpod 或你自己的远程 Linux 服务器；Runpod 是付费服务。",
          "TensorBoard 可向局域网开放，该选项默认关闭。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "OneTrainer 与替代工具对比",
        "itemHeadings": true,
        "content": [
          "以下工具承担相近任务。"
        ],
        "columns": [
          "工具",
          "适用场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "OneTrainer",
            "适用场景": "想用桌面界面训练图像或视频模型",
            "价格": "免费"
          },
          {
            "工具": "[Unsloth](/zh/power-local-llm/unsloth-review)",
            "适用场景": "除扩散模型外还想微调语言模型",
            "价格": "免费"
          },
          {
            "工具": "[LLaMA-Factory](/zh/power-local-llm/llama-factory-review)",
            "适用场景": "想通过网页界面微调语言模型",
            "价格": "免费"
          },
          {
            "工具": "[ComfyUI](/zh/power-local-llm/comfyui-review)",
            "适用场景": "想用训练好的 LoRA 生成图片",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OneTrainer 免费吗？",
            "a": "是的，代码按 AGPL-3.0 免费提供。租用云端 GPU 时由服务商向你收费。"
          },
          {
            "q": "8 GB 显存能用吗？",
            "a": "较小的任务有可能。Wiki 称 FLUX LoRA 可用 12 GB 训练，8 GB 显卡在 GGUF 支持下可能可行，Chroma 也有 8 GB 预设。"
          },
          {
            "q": "需要多少张图片？",
            "a": "Wiki 称嵌入用 15 到 30 张就很充足，LoRA 可从约 20 张起步，想更灵活则需要更多。"
          },
          {
            "q": "训练出的 LoRA 能在 ComfyUI 中用吗？",
            "a": "Wiki 将多数 LoRA 标为支持 ComfyUI；Hunyuan Video 的结果标注为仅在 OneTrainer 自带的采样工具中可用。"
          },
          {
            "q": "可以用脚本操作吗？",
            "a": "可以。训练、采样、生成说明和蒙版、格式转换都能以命令行脚本运行。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "OneTrainer 适合想在本地训练图像或视频 LoRA、并希望在一个窗口里使用多种模型系列的用户。",
          "需要注意：安装需要 Git 和脚本，没有可固定的编号版本，大模型需要大量显存，PromptQuorum 也未实际运行过训练。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/Nerogar/OneTrainer) — 功能、安装、用法和许可证。",
          "[项目 Wiki](https://github.com/Nerogar/OneTrainer/wiki) — 内存、磁盘、显存建议和云端训练。",
          "[内存卸载说明](https://github.com/Nerogar/OneTrainer/blob/master/docs/RamOffloading.md) — 内存卸载的工作原理。",
          "[pyproject.toml](https://github.com/Nerogar/OneTrainer/blob/master/pyproject.toml) — 各类硬件对应的环境。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地训练与运维工具对比](/zh/power-local-llm/local-llm-train-operate-compared) — 并排比较微调与监控工具。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/onetrainer-review-hero-pt.webp",
    "title": "OneTrainer: treine LoRA de imagem na sua própria GPU",
    "seoTitle": "OneTrainer: treine LoRA de imagem na sua própria GPU",
    "intro": "OneTrainer é um programa de código aberto para treinar modelos de difusão de imagem e vídeo: LoRA, fine-tuning completo e embeddings. Ele roda no seu próprio computador, com interface de desktop ou pela linha de comando. Esta análise cobre instalação, placa de vídeo, o que pode sair do computador e alternativas.",
    "metaDescription": "OneTrainer (AGPL-3.0) treina LoRA, fine-tunings e embeddings de modelos de difusão na sua própria GPU. Instalação, VRAM, dados e alternativas.",
    "twitterDescription": "Análise do OneTrainer: ferramenta de código aberto de LoRA e fine-tuning para modelos de difusão na sua GPU. Fontes conferidas, sem teste próprio.",
    "audience": "Criadores de imagens e entusiastas que querem treinar seus próprios LoRA ou embeddings e sabem clonar um repositório e executar um script.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onetrainer review",
    "targetKeywords": [
      "onetrainer análise",
      "programa para treinar lora",
      "treinar lora flux localmente",
      "treinador lora sdxl",
      "fine-tuning de difusão"
    ],
    "current_models_mentioned": [
      "flux.1",
      "sdxl",
      "stable diffusion 1.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OneTrainer é um treinador gratuito e de código aberto para modelos de difusão que roda no seu próprio hardware.** É voltado a quem quer que um modelo aprenda uma pessoa, um estilo ou um objeto a partir das próprias imagens. Esta análise se baseia no repositório, na documentação e no wiki, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O OneTrainer consegue treinar um LoRA no seu PC?",
        "answer": "Sim. Você clona o repositório, executa o script de instalação, aponta uma pasta de imagens com legendas e escolhe uma predefinição. O tamanho do modelo depende principalmente da memória de vídeo.",
        "bullets": [
          "Não há versões numeradas: você instala pelo repositório e atualiza com um script.",
          "Predefinições cobrem os casos comuns, sem começar de ajustes vazios.",
          "Alugar uma GPU na nuvem é uma opção do programa e vem desativada."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Como obter o OneTrainer",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "Recursos",
        "anchor": "what-is-onetrainer"
      },
      {
        "label": "Hardware",
        "anchor": "hardware"
      },
      {
        "label": "Seus dados",
        "anchor": "data"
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
        "label": "Leitura relacionada",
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
            "text": "OneTrainer é uma ferramenta de código aberto para treinar LoRA, fine-tunings e embeddings de modelos de difusão."
          },
          {
            "type": "plain-terms",
            "text": "Você fornece suas imagens com descrições, e ele ensina um modelo de imagem a reproduzir um assunto ou estilo."
          }
        ],
        "items": [
          "Três métodos de treinamento: LoRA, fine-tuning completo e embeddings.",
          "Entre as famílias de modelos estão Stable Diffusion, SDXL, FLUX, Qwen Image, Z-Image, Chroma e Hunyuan Video.",
          "Ferramentas internas geram legendas e máscaras para o conjunto de dados.",
          "Licença AGPL-3.0, uso gratuito.",
          "Mudança mais recente no repositório: 20 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o OneTrainer",
        "content": [
          "**Clone o repositório e execute `install.bat` no Windows ou `install.sh` no Linux e macOS.** Abra a interface com `start-ui.bat` ou `start-ui.sh`; `update.bat` ou `update.sh` baixa o código mais novo."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Código-fonte",
            "Link": "[OneTrainer no GitHub](https://github.com/Nerogar/OneTrainer)"
          },
          {
            "Item": "Windows",
            "Link": "`git clone` e depois `install.bat`"
          },
          {
            "Item": "Linux e macOS",
            "Link": "`git clone` e depois `install.sh`"
          },
          {
            "Item": "Documentação",
            "Link": "[Wiki do projeto](https://github.com/Nerogar/OneTrainer/wiki)"
          },
          {
            "Item": "Ajuda da comunidade",
            "Link": "[Discussions](https://github.com/Nerogar/OneTrainer/discussions)"
          }
        ],
        "note": "É preciso um terminal para clonar o repositório; não há instalador para baixar. O wiki pede cerca de 7 GB livres para a instalação, e modelos e backups exigem mais. Não foi encontrado site próprio do produto nem política de privacidade."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "OneTrainer"
        ],
        "rows": [
          {
            "Atributo": "Última atualização",
            "OneTrainer": "20 de dezembro de 2026"
          },
          {
            "Atributo": "Versão",
            "OneTrainer": "Sem versões numeradas"
          },
          {
            "Atributo": "Licença",
            "OneTrainer": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "OneTrainer": "Windows, Linux, macOS"
          },
          {
            "Atributo": "Interface",
            "OneTrainer": "Janela de desktop (Qt) e linha de comando"
          },
          {
            "Atributo": "Preço",
            "OneTrainer": "Grátis"
          },
          {
            "Atributo": "Mantenedor",
            "OneTrainer": "Usuário do GitHub Nerogar e colaboradores"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-onetrainer",
        "title": "O que o OneTrainer faz",
        "content": [
          "**O OneTrainer pega um conjunto de dados e um modelo base e produz um LoRA, um embedding ou um modelo ajustado.** Lê e grava os formatos diffusers e checkpoint.",
          "Ele pode gerar amostras durante o treino, salvar backups para retomar, mostrar o andamento no TensorBoard e treinar com proporções e resoluções variadas. O treino com máscara limita o aprendizado a partes escolhidas da imagem.",
          "As legendas podem ser geradas com BLIP, BLIP2 ou WD-1.4, e as máscaras com ClipSeg ou Rembg. Há uma ferramenta de conversão de formatos."
        ]
      },
      "details": {
        "id": "hardware",
        "title": "Placa de vídeo e memória",
        "content": [
          "**A memória de vídeo define o que você consegue treinar.** Segundo o wiki, um LoRA ou embedding de Stable Diffusion 1.5 em 512 pixels funciona com 6 GB, a maioria das tarefas precisa de 10 a 12 GB e o fine-tuning completo de SDXL fica apertado mesmo com 24 GB.",
          "Camadas podem ser movidas para a RAM do sistema para poupar memória de vídeo, ao custo de velocidade. Nesse caso o wiki recomenda fortemente 64 GB de RAM e avisa que 32 GB podem não bastar."
        ],
        "columns": [
          "Hardware",
          "O que o projeto oferece"
        ],
        "rows": [
          {
            "Hardware": "NVIDIA",
            "O que o projeto oferece": "Ambiente CUDA 13 ou CUDA 12"
          },
          {
            "Hardware": "AMD",
            "O que o projeto oferece": "ROCm; experimental no Windows"
          },
          {
            "Hardware": "Intel",
            "O que o projeto oferece": "Ambiente XPU"
          },
          {
            "Hardware": "Sem GPU compatível",
            "O que o projeto oferece": "Ambiente CPU"
          },
          {
            "Hardware": "Mac",
            "O que o projeto oferece": "Arquivo do projeto cita Apple Silicon, macOS 26"
          }
        ]
      },
      "privacy": {
        "id": "data",
        "title": "O que sai do seu computador",
        "content": [
          "**Por padrão, o treinamento roda no seu computador; a rede entra nos pontos abaixo.** Eles vêm da documentação; a PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "Um modelo base informado pelo nome do Hugging Face é baixado do Hugging Face; os modelos de legenda são baixados no primeiro uso.",
          "A aba Cloud envia seus dados e ajustes de treino para o Runpod ou para seu próprio servidor Linux remoto; o Runpod é um serviço pago.",
          "O TensorBoard pode ser exposto à rede local; essa opção vem desativada."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "OneTrainer e alternativas",
        "itemHeadings": true,
        "content": [
          "Estas ferramentas cobrem tarefas próximas."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "OneTrainer",
            "Escolha quando": "Você quer treinar modelos de imagem ou vídeo com interface de desktop",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Unsloth](/pt/power-local-llm/unsloth-review)",
            "Escolha quando": "Você quer ajustar modelos de linguagem além de modelos de difusão",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[LLaMA-Factory](/pt/power-local-llm/llama-factory-review)",
            "Escolha quando": "Você quer ajustar modelos de linguagem por uma interface web",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[ComfyUI](/pt/power-local-llm/comfyui-review)",
            "Escolha quando": "Você quer gerar imagens com um LoRA pronto",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OneTrainer é gratuito?",
            "a": "Sim, o código é gratuito sob AGPL-3.0. Se você alugar uma GPU na nuvem, o provedor cobra."
          },
          {
            "q": "Funciona com 8 GB de VRAM?",
            "a": "Em tarefas menores pode funcionar. Segundo o wiki, um LoRA de FLUX treina com 12 GB, placas de 8 GB podem funcionar com suporte a GGUF e há predefinições de 8 GB para o Chroma."
          },
          {
            "q": "De quantas imagens preciso?",
            "a": "O wiki diz que 15 a 30 bastam para um embedding e cita cerca de 20 como ponto de partida para um LoRA, com mais para ter flexibilidade."
          },
          {
            "q": "Posso usar o LoRA no ComfyUI?",
            "a": "O wiki lista o ComfyUI como compatível para a maioria dos LoRA; os resultados de Hunyuan Video constam como válidos apenas na ferramenta de amostragem do próprio OneTrainer."
          },
          {
            "q": "Dá para automatizar com scripts?",
            "a": "Sim. Treino, amostragem, legendas, máscaras e conversão também rodam como scripts de linha de comando."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O OneTrainer serve a quem quer treinar os próprios LoRA de imagem ou vídeo localmente, com muitas famílias de modelos em uma janela.",
          "As ressalvas: a instalação exige Git e um script, não há versões numeradas para fixar, modelos grandes pedem muita memória de vídeo e a PromptQuorum não executou nenhum treinamento."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README no GitHub](https://github.com/Nerogar/OneTrainer) — recursos, instalação, uso e licença.",
          "[Wiki do projeto](https://github.com/Nerogar/OneTrainer/wiki) — orientações sobre RAM, disco, VRAM e treino na nuvem.",
          "[Documento sobre offload para RAM](https://github.com/Nerogar/OneTrainer/blob/master/docs/RamOffloading.md) — como funciona o offload para a RAM.",
          "[pyproject.toml](https://github.com/Nerogar/OneTrainer/blob/master/pyproject.toml) — ambientes por tipo de hardware."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Ferramentas locais de treinamento e operação comparadas](/pt/power-local-llm/local-llm-train-operate-compared) — ferramentas de fine-tuning e monitoramento lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/onetrainer-review-hero-ar.webp",
    "title": "مراجعة OneTrainer: تدريب LoRA للصور على بطاقتك الرسومية",
    "seoTitle": "مراجعة OneTrainer: تدريب LoRA للصور على حاسوبك",
    "intro": "OneTrainer برنامج مفتوح المصدر لتدريب نماذج الانتشار للصور والفيديو: LoRA والضبط الدقيق الكامل والتضمينات. يعمل على حاسوبك بواجهة سطح مكتب أو من سطر الأوامر. تتناول هذه المراجعة التثبيت وبطاقة الرسوميات وما قد يغادر جهازك والأدوات البديلة.",
    "metaDescription": "OneTrainer أداة برخصة AGPL-3.0 لتدريب LoRA والضبط الدقيق والتضمينات لنماذج الانتشار على بطاقتك الرسومية: التثبيت والذاكرة والبيانات والبدائل.",
    "twitterDescription": "مراجعة OneTrainer: أداة مفتوحة المصدر لـ LoRA والضبط الدقيق لنماذج الانتشار على جهازك. راجعنا المصادر ولم نختبرها عمليا.",
    "audience": "صانعو الصور والهواة الذين يريدون تدريب LoRA أو تضمينات خاصة بهم ويستطيعون استنساخ مستودع وتشغيل سكربت.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onetrainer review",
    "targetKeywords": [
      "مراجعة onetrainer",
      "برنامج تدريب lora",
      "تدريب flux lora محليا",
      "مدرب sdxl lora",
      "الضبط الدقيق لنماذج الانتشار"
    ],
    "current_models_mentioned": [
      "flux.1",
      "sdxl",
      "stable diffusion 1.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OneTrainer أداة مجانية مفتوحة المصدر لتدريب نماذج الانتشار تعمل على عتادك الخاص.** وهي موجهة لمن يريد أن يتعلم النموذج شخصا أو أسلوبا أو شيئا من صوره. تستند هذه المراجعة إلى المستودع ووثائقه والويكي، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع OneTrainer تدريب LoRA على حاسوبك؟",
        "answer": "نعم. تستنسخ المستودع وتشغل سكربت التثبيت وتحدد مجلد صور مع أوصافها ثم تختار إعدادا جاهزا. ويتوقف حجم النموذج الممكن تدريبه أساسا على ذاكرة الرسوميات.",
        "bullets": [
          "لا توجد إصدارات مرقمة: التثبيت من المستودع والتحديث بسكربت.",
          "تغطي الإعدادات الجاهزة الحالات الشائعة فلا تبدأ من الصفر.",
          "استئجار GPU سحابي خيار داخل البرنامج وهو معطل افتراضيا."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على OneTrainer",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "الوظائف",
        "anchor": "what-is-onetrainer"
      },
      {
        "label": "العتاد",
        "anchor": "hardware"
      },
      {
        "label": "بياناتك",
        "anchor": "data"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "أسئلة شائعة",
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
            "text": "OneTrainer أداة مفتوحة المصدر لتدريب LoRA والضبط الدقيق والتضمينات لنماذج الانتشار."
          },
          {
            "type": "plain-terms",
            "text": "تعطيه صورك مع أوصافها فيعلّم نموذج الصور إعادة إنتاج موضوع أو أسلوب."
          }
        ],
        "items": [
          "ثلاث طرق للتدريب: LoRA والضبط الدقيق الكامل والتضمينات.",
          "من عائلات النماذج: Stable Diffusion وSDXL وFLUX وQwen Image وZ-Image وChroma وHunyuan Video.",
          "أدوات مدمجة تنشئ الأوصاف والأقنعة لمجموعة بياناتك.",
          "الرخصة AGPL-3.0 والاستخدام مجاني.",
          "أحدث تغيير في المستودع: 20 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على OneTrainer",
        "content": [
          "**استنسخ المستودع ثم شغّل `install.bat` على Windows أو `install.sh` على Linux وmacOS.** افتح الواجهة عبر `start-ui.bat` أو `start-ui.sh`، ويجلب `update.bat` أو `update.sh` الشيفرة الأحدث."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[OneTrainer على GitHub](https://github.com/Nerogar/OneTrainer)"
          },
          {
            "العنصر": "Windows",
            "الرابط": "`git clone` ثم `install.bat`"
          },
          {
            "العنصر": "Linux وmacOS",
            "الرابط": "`git clone` ثم `install.sh`"
          },
          {
            "العنصر": "الوثائق",
            "الرابط": "[ويكي المشروع](https://github.com/Nerogar/OneTrainer/wiki)"
          },
          {
            "العنصر": "دعم المجتمع",
            "الرابط": "[Discussions](https://github.com/Nerogar/OneTrainer/discussions)"
          }
        ],
        "note": "يلزم سطر أوامر لاستنساخ المستودع، ولا يوجد مثبّت للتنزيل. يطلب الويكي نحو 7 GB من المساحة الحرة للتثبيت، وتحتاج النماذج والنسخ الاحتياطية إلى أكثر. لم يُعثر على موقع مخصص للمنتج أو سياسة خصوصية."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "OneTrainer"
        ],
        "rows": [
          {
            "الخاصية": "آخر تحديث",
            "OneTrainer": "20 ديسمبر 2026"
          },
          {
            "الخاصية": "الإصدار",
            "OneTrainer": "لا توجد إصدارات مرقمة"
          },
          {
            "الخاصية": "الرخصة",
            "OneTrainer": "AGPL-3.0"
          },
          {
            "الخاصية": "المنصة",
            "OneTrainer": "Windows وLinux وmacOS"
          },
          {
            "الخاصية": "الواجهة",
            "OneTrainer": "نافذة سطح مكتب (Qt) وسطر أوامر"
          },
          {
            "الخاصية": "السعر",
            "OneTrainer": "مجاني"
          },
          {
            "الخاصية": "المشرف",
            "OneTrainer": "مستخدم GitHub باسم Nerogar ومساهمون"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-onetrainer",
        "title": "ماذا يفعل OneTrainer",
        "content": [
          "**يأخذ OneTrainer مجموعة بيانات ونموذجا أساسيا وينتج LoRA أو تضمينا أو نموذجا مضبوطا.** ويقرأ صيغتي diffusers وcheckpoint ويكتبهما.",
          "يمكنه توليد عينات أثناء التدريب وحفظ نسخ لاستئنافه وعرض سيره في TensorBoard والتدريب بنسب أبعاد ودقات مختلطة. ويقصر التدريب بالأقنعة التعلم على أجزاء مختارة من الصورة.",
          "تُولَّد الأوصاف بواسطة BLIP أو BLIP2 أو WD-1.4، والأقنعة بواسطة ClipSeg أو Rembg. وتوجد أداة لتحويل صيغ النماذج."
        ]
      },
      "details": {
        "id": "hardware",
        "title": "بطاقة الرسوميات والذاكرة",
        "content": [
          "**ذاكرة الرسوميات تحدد ما يمكنك تدريبه.** يقول ويكي المشروع إن LoRA أو تضمين Stable Diffusion 1.5 بدقة 512 بكسل يعمل مع 6 GB، وتحتاج معظم المهام من 10 إلى 12 GB، ويبقى الضبط الكامل لـ SDXL ضيقا حتى مع 24 GB.",
          "يمكن نقل طبقات النموذج إلى ذاكرة النظام لتوفير ذاكرة الرسوميات مقابل بطء أكبر. ويوصي الويكي بشدة بـ 64 GB من RAM لذلك، وينبه إلى أن 32 GB قد لا تكفي."
        ],
        "columns": [
          "العتاد",
          "ما يوفره المشروع"
        ],
        "rows": [
          {
            "العتاد": "NVIDIA",
            "ما يوفره المشروع": "بيئة CUDA 13 أو CUDA 12"
          },
          {
            "العتاد": "AMD",
            "ما يوفره المشروع": "ROCm، وهو تجريبي على Windows"
          },
          {
            "العتاد": "Intel",
            "ما يوفره المشروع": "بيئة XPU"
          },
          {
            "العتاد": "بلا GPU مدعوم",
            "ما يوفره المشروع": "بيئة CPU"
          },
          {
            "العتاد": "Mac",
            "ما يوفره المشروع": "ملف المشروع يذكر Apple Silicon وmacOS 26"
          }
        ]
      },
      "privacy": {
        "id": "data",
        "title": "ما الذي يغادر جهازك",
        "content": [
          "**يجري التدريب افتراضيا على حاسوبك، وتدخل الشبكة في المواضع التالية.** المعلومات مأخوذة من الوثائق، ولم تفحص PromptQuorum حركة البيانات."
        ],
        "items": [
          "النموذج الأساسي المحدد باسم في Hugging Face يُنزَّل من Hugging Face، وتُنزَّل نماذج الأوصاف عند أول استخدام.",
          "ترفع علامة التبويب Cloud بيانات التدريب وإعداداته إلى Runpod أو إلى خادم Linux بعيد خاص بك، وRunpod خدمة مدفوعة.",
          "يمكن إتاحة TensorBoard على شبكتك المحلية، وهذا الخيار معطل افتراضيا."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "OneTrainer مقارنة بالبدائل",
        "itemHeadings": true,
        "content": [
          "تغطي هذه الأدوات مهاما مجاورة."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "OneTrainer",
            "اخترها عندما": "تريد تدريب نماذج صور أو فيديو بواجهة سطح مكتب",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Unsloth](/ar/power-local-llm/unsloth-review)",
            "اخترها عندما": "تريد ضبط نماذج لغوية إلى جانب نماذج الانتشار",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[LLaMA-Factory](/ar/power-local-llm/llama-factory-review)",
            "اخترها عندما": "تريد ضبط نماذج لغوية من واجهة ويب",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[ComfyUI](/ar/power-local-llm/comfyui-review)",
            "اخترها عندما": "تريد توليد صور باستخدام LoRA جاهز",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OneTrainer مجاني؟",
            "a": "نعم، الشيفرة مجانية برخصة AGPL-3.0. وإذا استأجرت GPU سحابيا يحاسبك المزود."
          },
          {
            "q": "هل يعمل مع 8 GB من VRAM؟",
            "a": "قد يعمل للمهام الصغيرة. يذكر الويكي أن LoRA لـ FLUX يُدرَّب مع 12 GB، وأن بطاقات 8 GB قد تعمل مع دعم GGUF، وأن لـ Chroma إعدادات جاهزة لـ 8 GB."
          },
          {
            "q": "كم صورة أحتاج؟",
            "a": "يقول الويكي إن 15 إلى 30 صورة تكفي تماما للتضمين، ويذكر نحو 20 كبداية لـ LoRA، مع المزيد لمرونة أكبر."
          },
          {
            "q": "هل أستطيع استخدام LoRA في ComfyUI؟",
            "a": "يدرج الويكي ComfyUI مدعوما لمعظم ملفات LoRA، وتُذكر نتائج Hunyuan Video على أنها تعمل فقط في أداة العينات الخاصة بـ OneTrainer."
          },
          {
            "q": "هل يمكن تشغيله بالسكربتات؟",
            "a": "نعم. التدريب والعينات والأوصاف والأقنعة والتحويل تعمل أيضا كسكربتات من سطر الأوامر."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب OneTrainer من يريد تدريب LoRA للصور أو الفيديو محليا مع عائلات نماذج كثيرة في نافذة واحدة.",
          "التحفظات: يتطلب التثبيت Git وسكربتا، ولا توجد إصدارات مرقمة لتثبيتها، وتحتاج النماذج الكبيرة إلى ذاكرة رسوميات كبيرة، ولم تشغّل PromptQuorum أي تدريب به."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README على GitHub](https://github.com/Nerogar/OneTrainer) — الميزات والتثبيت والاستخدام والرخصة.",
          "[ويكي المشروع](https://github.com/Nerogar/OneTrainer/wiki) — إرشادات RAM والقرص وVRAM والتدريب السحابي.",
          "[وثيقة النقل إلى RAM](https://github.com/Nerogar/OneTrainer/blob/master/docs/RamOffloading.md) — طريقة عمل النقل إلى ذاكرة النظام.",
          "[pyproject.toml](https://github.com/Nerogar/OneTrainer/blob/master/pyproject.toml) — البيئات حسب نوع العتاد."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات التدريب والتشغيل المحلية](/ar/power-local-llm/local-llm-train-operate-compared) — أدوات الضبط الدقيق والمراقبة جنبا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/onetrainer-review-hero-ko.webp",
    "title": "OneTrainer 리뷰: 내 GPU로 이미지 LoRA 학습",
    "seoTitle": "OneTrainer 리뷰: 내 GPU로 이미지 LoRA 학습",
    "intro": "OneTrainer는 이미지·영상 확산 모델을 학습하는 오픈소스 프로그램입니다. LoRA, 전체 파인튜닝, 임베딩을 지원하며 내 컴퓨터에서 데스크톱 화면이나 명령줄로 사용합니다. 이 리뷰는 설치, 그래픽 하드웨어, 외부로 나갈 수 있는 데이터, 비교 도구를 다룹니다.",
    "metaDescription": "OneTrainer는 확산 모델의 LoRA, 파인튜닝, 임베딩을 내 GPU에서 학습하는 AGPL-3.0 도구입니다. 설치, VRAM, 데이터 흐름, 대안을 정리했습니다.",
    "twitterDescription": "OneTrainer 리뷰: 내 GPU에서 쓰는 확산 모델용 오픈소스 LoRA·파인튜닝 도구. 출처를 확인했으며 직접 테스트하지 않았습니다.",
    "audience": "자신의 LoRA나 임베딩을 학습하고 싶고 저장소 복제와 스크립트 실행이 가능한 이미지 창작자와 애호가.",
    "readTime": "4분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "onetrainer review",
    "targetKeywords": [
      "onetrainer 리뷰",
      "lora 학습 프로그램",
      "flux lora 로컬 학습",
      "sdxl lora 학습",
      "확산 모델 파인튜닝"
    ],
    "current_models_mentioned": [
      "flux.1",
      "sdxl",
      "stable diffusion 1.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OneTrainer는 내 하드웨어에서 실행되는 무료 오픈소스 확산 모델 학습 도구입니다.** 자신의 이미지로 인물, 화풍, 사물을 모델에 가르치고 싶은 사람을 위한 것입니다. 이 리뷰는 저장소, 문서, 위키를 바탕으로 했으며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "OneTrainer로 내 PC에서 LoRA를 학습할 수 있습니까?",
        "answer": "가능합니다. 저장소를 복제하고 설치 스크립트를 실행한 뒤, 설명이 달린 이미지 폴더와 프리셋을 선택합니다. 학습할 수 있는 모델 크기는 주로 그래픽 메모리에 달려 있습니다.",
        "bullets": [
          "번호가 붙은 릴리스는 없으며 저장소에서 설치하고 스크립트로 업데이트합니다.",
          "일반적인 상황을 위한 프리셋이 있어 빈 설정에서 시작하지 않아도 됩니다.",
          "클라우드 GPU 대여는 프로그램 안의 선택 기능이며 기본값은 꺼짐입니다."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "OneTrainer 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-onetrainer"
      },
      {
        "label": "하드웨어",
        "anchor": "hardware"
      },
      {
        "label": "내 데이터",
        "anchor": "data"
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
            "text": "OneTrainer는 확산 모델의 LoRA, 파인튜닝, 임베딩을 학습하는 오픈소스 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "설명을 붙인 내 이미지를 주면 이미지 모델이 그 대상이나 화풍을 재현하도록 학습시킵니다."
          }
        ],
        "items": [
          "학습 방식은 LoRA, 전체 파인튜닝, 임베딩 세 가지입니다.",
          "Stable Diffusion, SDXL, FLUX, Qwen Image, Z-Image, Chroma, Hunyuan Video 등의 모델 계열을 지원합니다.",
          "데이터셋용 설명과 마스크를 만드는 도구가 들어 있습니다.",
          "AGPL-3.0 라이선스이며 무료입니다.",
          "저장소의 최신 변경일은 2026년 12월 20일입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OneTrainer 받기",
        "content": [
          "**저장소를 복제한 뒤 Windows에서는 `install.bat`, Linux와 macOS에서는 `install.sh`를 실행합니다.** 화면은 `start-ui.bat` 또는 `start-ui.sh`로 열고, `update.bat`나 `update.sh`로 새 코드를 받습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 OneTrainer](https://github.com/Nerogar/OneTrainer)"
          },
          {
            "항목": "Windows",
            "링크": "`git clone` 후 `install.bat`"
          },
          {
            "항목": "Linux와 macOS",
            "링크": "`git clone` 후 `install.sh`"
          },
          {
            "항목": "문서",
            "링크": "[프로젝트 위키](https://github.com/Nerogar/OneTrainer/wiki)"
          },
          {
            "항목": "커뮤니티 지원",
            "링크": "[Discussions](https://github.com/Nerogar/OneTrainer/discussions)"
          }
        ],
        "note": "저장소 복제에는 터미널이 필요하며 내려받는 설치 프로그램은 없습니다. 위키는 설치에 약 7GB의 여유 공간이 필요하다고 안내하며 모델과 백업에는 더 필요합니다. 전용 제품 웹사이트나 개인정보 처리방침은 찾지 못했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "OneTrainer"
        ],
        "rows": [
          {
            "속성": "마지막 업데이트",
            "OneTrainer": "2026년 12월 20일"
          },
          {
            "속성": "버전",
            "OneTrainer": "번호 릴리스 없음"
          },
          {
            "속성": "라이선스",
            "OneTrainer": "AGPL-3.0"
          },
          {
            "속성": "플랫폼",
            "OneTrainer": "Windows, Linux, macOS"
          },
          {
            "속성": "인터페이스",
            "OneTrainer": "데스크톱 창(Qt)과 명령줄"
          },
          {
            "속성": "가격",
            "OneTrainer": "무료"
          },
          {
            "속성": "관리자",
            "OneTrainer": "GitHub 사용자 Nerogar와 기여자"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-onetrainer",
        "title": "OneTrainer가 하는 일",
        "content": [
          "**OneTrainer는 데이터셋과 베이스 모델로 LoRA, 임베딩 또는 파인튜닝된 모델을 만듭니다.** diffusers와 체크포인트 형식을 읽고 씁니다.",
          "학습 중 샘플 생성, 이어서 학습하기 위한 백업, TensorBoard 시각화, 다양한 화면비와 해상도 혼합 학습을 지원합니다. 마스크 학습은 이미지의 지정한 부분만 배우게 합니다.",
          "설명은 BLIP, BLIP2, WD-1.4로, 마스크는 ClipSeg나 Rembg로 생성할 수 있습니다. 모델 형식 변환 도구도 있습니다."
        ]
      },
      "details": {
        "id": "hardware",
        "title": "그래픽 카드와 메모리",
        "content": [
          "**그래픽 메모리가 학습 가능한 범위를 정합니다.** 프로젝트 위키에 따르면 512픽셀 Stable Diffusion 1.5 LoRA나 임베딩은 6GB로 가능하고, 대부분의 작업은 10~12GB가 필요하며, SDXL 전체 파인튜닝은 24GB로도 빠듯합니다.",
          "레이어를 시스템 메모리로 옮겨 그래픽 메모리를 아낄 수 있지만 속도는 느려집니다. 이 경우 위키는 64GB RAM을 강력히 권장하며 32GB로는 부족할 수 있다고 합니다."
        ],
        "columns": [
          "하드웨어",
          "프로젝트 지원"
        ],
        "rows": [
          {
            "하드웨어": "NVIDIA",
            "프로젝트 지원": "CUDA 13 또는 CUDA 12 환경"
          },
          {
            "하드웨어": "AMD",
            "프로젝트 지원": "ROCm, Windows에서는 실험적"
          },
          {
            "하드웨어": "Intel",
            "프로젝트 지원": "XPU 환경"
          },
          {
            "하드웨어": "지원 GPU 없음",
            "프로젝트 지원": "CPU 환경"
          },
          {
            "하드웨어": "Mac",
            "프로젝트 지원": "프로젝트 파일에 Apple Silicon, macOS 26 명시"
          }
        ]
      },
      "privacy": {
        "id": "data",
        "title": "컴퓨터 밖으로 나가는 것",
        "content": [
          "**학습은 기본적으로 내 컴퓨터에서 실행되며, 네트워크가 관여하는 지점은 다음과 같습니다.** 문서를 바탕으로 한 내용이며 PromptQuorum은 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "Hugging Face 이름으로 지정한 베이스 모델은 Hugging Face에서 내려받고, 설명 생성 모델은 처음 사용할 때 내려받습니다.",
          "Cloud 탭은 학습 데이터와 설정을 Runpod 또는 직접 준비한 원격 Linux 서버에 업로드합니다. Runpod는 유료 서비스입니다.",
          "TensorBoard는 로컬 네트워크에 공개할 수 있으며 기본값은 꺼짐입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "OneTrainer와 대안 비교",
        "itemHeadings": true,
        "content": [
          "다음 도구는 인접한 작업을 맡습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "OneTrainer",
            "이럴 때 선택": "데스크톱 화면으로 이미지·영상 모델을 학습하고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[Unsloth](/ko/power-local-llm/unsloth-review)",
            "이럴 때 선택": "확산 모델 외에 언어 모델도 파인튜닝하고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[LLaMA-Factory](/ko/power-local-llm/llama-factory-review)",
            "이럴 때 선택": "웹 화면에서 언어 모델을 파인튜닝하고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[ComfyUI](/ko/power-local-llm/comfyui-review)",
            "이럴 때 선택": "완성한 LoRA로 이미지를 생성하고 싶을 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OneTrainer는 무료입니까?",
            "a": "네. 코드는 AGPL-3.0으로 무료입니다. 클라우드 GPU를 빌리면 제공업체가 요금을 청구합니다."
          },
          {
            "q": "VRAM 8GB로도 됩니까?",
            "a": "작은 작업은 가능할 수 있습니다. 위키는 FLUX LoRA를 12GB로 학습할 수 있고, 8GB 카드는 GGUF 지원으로 동작할 수 있으며, Chroma에는 8GB 프리셋이 있다고 합니다."
          },
          {
            "q": "이미지는 몇 장 필요합니까?",
            "a": "위키는 임베딩에는 15~30장이면 충분하다고 하며, LoRA는 약 20장을 출발점으로 들고 유연성을 높이려면 더 필요하다고 합니다."
          },
          {
            "q": "학습한 LoRA를 ComfyUI에서 쓸 수 있습니까?",
            "a": "위키는 대부분의 LoRA에서 ComfyUI를 지원으로 표시합니다. Hunyuan Video 결과는 OneTrainer 자체 샘플링 도구에서만 동작한다고 되어 있습니다."
          },
          {
            "q": "스크립트로 실행할 수 있습니까?",
            "a": "가능합니다. 학습, 샘플링, 설명 생성, 마스크, 변환을 명령줄 스크립트로도 실행합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "OneTrainer는 이미지나 영상 LoRA를 로컬에서 학습하고 여러 모델 계열을 한 창에서 다루고 싶은 사람에게 맞습니다.",
          "유의할 점은 설치에 Git과 스크립트가 필요하고, 고정할 번호 릴리스가 없으며, 큰 모델에는 많은 그래픽 메모리가 필요하고, PromptQuorum이 학습을 실행해 보지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/Nerogar/OneTrainer) — 기능, 설치, 사용법, 라이선스.",
          "[프로젝트 위키](https://github.com/Nerogar/OneTrainer/wiki) — RAM, 디스크, VRAM 안내와 클라우드 학습.",
          "[RAM 오프로딩 문서](https://github.com/Nerogar/OneTrainer/blob/master/docs/RamOffloading.md) — 메모리 오프로딩 동작 방식.",
          "[pyproject.toml](https://github.com/Nerogar/OneTrainer/blob/master/pyproject.toml) — 하드웨어별 환경."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 학습·운영 도구 비교](/ko/power-local-llm/local-llm-train-operate-compared) — 파인튜닝과 모니터링 도구 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
