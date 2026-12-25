// Megatron-LM review
// Slug: megatron-lm-review
// Sources read 2026-12-25 (no hands-on testing): https://docs.nvidia.com/megatron/quickstart, https://docs.nvidia.com/megatron/install, https://github.com/NVIDIA/Megatron-LM, https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE, https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0
// No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://docs.nvidia.com/megatron/quickstart",
    "nugget": {
      "angle": "pip installs only the core library",
      "fact": "The installation guide installs megatron-core from PyPI and says to clone the repository for examples.",
      "sourceUrl": "https://docs.nvidia.com/megatron/install",
      "readDate": "2026-12-25"
    },
    "theme": "Productivity & Knowledge Tools",
    "title": "Megatron-LM Install: pip Gets Only the Core Library",
    "seoTitle": "Megatron-LM Install: pip Gets Only the Core Library",
    "intro": "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart) is NVIDIA’s open-source framework for training and post-training transformer models on GPUs. This review is based on NVIDIA’s documentation, the repository, its licence file and the release notes.",
    "metaDescription": "Megatron-LM review: pip installs Megatron Core, the training scripts need a repository clone. Python 3.12, GPU needs, licence and alternatives.",
    "twitterDescription": "pip gives you Megatron Core; Megatron-LM training scripts need a clone. Requirements, licence and alternatives.",
    "audience": "Machine-learning engineers and researchers who pretrain or post-train models on several NVIDIA GPUs.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Megatron-LM review",
    "targetKeywords": [
      "Megatron-LM review",
      "Megatron-LM install",
      "megatron-core pip",
      "Megatron Core requirements",
      "Megatron-LM license",
      "Megatron-LM quickstart",
      "Megatron-LM alternatives"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Megatron-LM is a set of training scripts built on Megatron Core, NVIDIA’s library for training large transformer models on many GPUs.** **Installing the megatron-core package gives you the library; for the examples and scripts you clone the repository.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can I try Megatron-LM on one graphics card?",
        "answer": "The documented examples assume more. NVIDIA’s [quickstart](https://docs.nvidia.com/megatron/quickstart) starts with a minimal loop on two GPUs and runs its LLaMA-3 8B example on eight.",
        "bullets": [
          "Python 3.12 or newer and PyTorch 2.6.0 or newer.",
          "NVIDIA Turing or later is the recommended hardware.",
          "Data must be preprocessed into .bin and .idx files."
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
        "label": "Before You Install Megatron-LM",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Megatron-LM?",
        "anchor": "what-is-megatron-lm"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Confirmed by the Sources",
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
        "label": "Limits and What We Could Not Verify",
        "anchor": "limits"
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
            "text": "Megatron-LM is NVIDIA’s open-source code for training large language models across many GPUs."
          },
          {
            "type": "plain-terms",
            "text": "It splits a model and its training work over several graphics cards, for people who train models and do not just run them."
          }
        ],
        "items": [
          "Two parts: Megatron Core (library) and Megatron-LM (reference scripts).",
          "Parallelism: tensor, pipeline, data, expert and context parallel.",
          "Precision: FP16, BF16, FP8 and FP4; FP8 needs Hopper, Ada or Blackwell.",
          "Version: Megatron Core 0.21.0 of 17 December 2026; last code update 25 December 2026.",
          "License: BSD-style NVIDIA terms plus third-party licences."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 25 December 2026. PromptQuorum has not installed or tested Megatron-LM."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Megatron-LM",
        "content": "**Check the Python version, the GPU count and the licence file before you start.**",
        "items": [
          "What a quick start does not show: The [installation guide](https://docs.nvidia.com/megatron/install) asks for Python 3.12 or newer, and warns that building from source can use a lot of memory; MAX_JOBS limits it.",
          "Known limit: The [quickstart](https://docs.nvidia.com/megatron/quickstart) shows multi-GPU commands; we found no single-GPU walkthrough on that page.",
          "Be careful: The README badge reads Apache, while the [licence file](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE) opens with a three-clause BSD-style NVIDIA notice and adds Apache, MIT and BSD terms for third-party code.",
          "Alternatives: [DeepSpeed](/power-local-llm/deepspeed-review) if you want to keep your own training loop, or [Axolotl](/power-local-llm/axolotl-review) for fine-tuning from a configuration file.",
          "What this page adds: The split between package and repository, hardware needs and licence in one place."
        ],
        "note": "Read on 25 December 2026. PromptQuorum has not installed or tested Megatron-LM."
      },
      "overview": {
        "id": "what-is-megatron-lm",
        "title": "What Is Megatron-LM?",
        "content": [
          "**Megatron Core supplies transformer building blocks and parallelism strategies for custom training frameworks.** Megatron-LM is the reference example around it, with pre-configured training scripts, which NVIDIA suggests for research teams and for learning distributed training.",
          "[Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge), which converts checkpoints between Hugging Face and Megatron formats, is being folded into the same repository according to the [README](https://github.com/NVIDIA/Megatron-LM)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Megatron-LM is free; install the library with pip or uv, clone the repository for the scripts, or use an NVIDIA NGC container.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Install",
            "Details": "`uv pip install megatron-core`; scripts: `git clone https://github.com/NVIDIA/Megatron-LM.git` (see [installation](https://docs.nvidia.com/megatron/install))"
          },
          {
            "Item": "Website",
            "Details": "[docs.nvidia.com/megatron](https://docs.nvidia.com/megatron/quickstart)"
          },
          {
            "Item": "Source code",
            "Details": "[NVIDIA/Megatron-LM](https://github.com/NVIDIA/Megatron-LM)"
          },
          {
            "Item": "Version",
            "Details": "[Megatron Core 0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0), 17 December 2026"
          },
          {
            "Item": "Last update",
            "Details": "25 December 2026 (code commit)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[NVIDIA privacy policy](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/) (company-wide)"
          }
        ],
        "note": "The guide says building the development extras compiles CUDA kernels and can take more than 20 minutes; the NGC container ships them pre-built."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "items": [
          "**Parallelism.** Tensor, pipeline, data, expert and context parallelism.",
          "**Mixture of experts.** Routing and expert-parallel features are part of the library.",
          "**Data.** A preprocessing script turns JSONL text into binary training files.",
          "**Checkpoints.** Distributed checkpoints can be saved, loaded and resharded."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Training runs on the GPUs you launch it on.** The optional training extras include Weights & Biases, an online experiment tracker: if you log to it, run data goes to that service.",
          "We did not inspect network traffic. The NVIDIA privacy policy is company-wide and does not replace a data review of your own training setup."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Teams with multi-GPU NVIDIA servers or clusters.**",
          "**Researchers** studying parallelism and large-model training.",
          "**Framework builders** who want Megatron Core as a library."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and What We Could Not Verify",
        "items": [
          "**Running a chat model.** This is training software, not a desktop chat app.",
          "**Operating systems.** The installation guide shows Linux-style commands and containers but lists no supported operating systems.",
          "**Changing interfaces.** The 0.21.0 release notes deprecate some components and announce more.",
          "**No testing.** PromptQuorum ran nothing; NVIDIA’s published performance figures are not assessed."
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
            "App": "[DeepSpeed](/power-local-llm/deepspeed-review)",
            "Platforms": "Linux / Windows",
            "License": "Apache-2.0",
            "Key difference": "Library you call from your own PyTorch loop; NVIDIA and AMD GPUs"
          },
          {
            "App": "[Colossal-AI](/power-local-llm/colossalai-review)",
            "Platforms": "Linux",
            "License": "Apache-2.0",
            "Key difference": "Parallel training system for Linux with its own parallelism components"
          },
          {
            "App": "[Axolotl](/power-local-llm/axolotl-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "Apache-2.0",
            "Key difference": "Fine-tuning from a YAML file, less setup for adapting a model"
          }
        ],
        "note": "The tools differ in scope; none was tested against Megatron-LM."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Megatron-LM the same as Megatron Core?",
            "a": "No. Core is the library; Megatron-LM is the reference set of scripts that uses it."
          },
          {
            "q": "Which GPUs do I need for FP8?",
            "a": "The [installation guide](https://docs.nvidia.com/megatron/install) names NVIDIA Hopper, Ada or Blackwell."
          },
          {
            "q": "What format does training data need?",
            "a": "JSONL lines with a text field, converted by tools/preprocess_data.py into .bin and .idx files ([quickstart](https://docs.nvidia.com/megatron/quickstart))."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Megatron-LM is for teams that train models on multiple NVIDIA GPUs and can work close to the code. If you only want to adapt an existing model, a configuration-based fine-tuning tool is the shorter route."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[NVIDIA quickstart](https://docs.nvidia.com/megatron/quickstart)",
          "[Installation guide](https://docs.nvidia.com/megatron/install)",
          "[Repository and README](https://github.com/NVIDIA/Megatron-LM)",
          "[Licence file](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[Release core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[DeepSpeed](/power-local-llm/deepspeed-review) — training library for your own loop",
          "[Colossal-AI](/power-local-llm/colossalai-review) — parallel training system"
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Megatron-LM installieren: pip liefert nur den Kern",
    "seoTitle": "Megatron-LM installieren: pip liefert nur den Kern",
    "intro": "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart) ist NVIDIAs Open-Source-Framework für Training und Nachtraining von Transformer-Modellen auf GPUs. Grundlage dieser Rezension sind NVIDIAs Dokumentation, das Repository, die Lizenzdatei und die Release Notes.",
    "metaDescription": "Megatron-LM-Rezension: pip installiert Megatron Core, die Trainingsskripte brauchen einen Repository-Klon. Python 3.12, GPUs, Lizenz, Alternativen.",
    "twitterDescription": "pip liefert Megatron Core; die Skripte von Megatron-LM brauchen einen Klon. Voraussetzungen, Lizenz, Alternativen.",
    "audience": "Für ML-Ingenieure und Forschende, die Modelle auf mehreren NVIDIA-GPUs vor- oder nachtrainieren.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Megatron-LM Rezension",
    "targetKeywords": [
      "Megatron-LM Rezension",
      "Megatron-LM installieren",
      "megatron-core pip",
      "Megatron Core Voraussetzungen",
      "Megatron-LM Lizenz",
      "Megatron-LM Quickstart",
      "Megatron-LM Alternativen"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Megatron-LM ist eine Sammlung von Trainingsskripten auf Basis von Megatron Core, NVIDIAs Bibliothek für das Training großer Transformer-Modelle auf vielen GPUs.** **Das Paket megatron-core liefert die Bibliothek; für Beispiele und Skripte klonen Sie das Repository.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann ich Megatron-LM mit einer Grafikkarte ausprobieren?",
        "answer": "Die dokumentierten Beispiele setzen mehr voraus. NVIDIAs [Quickstart](https://docs.nvidia.com/megatron/quickstart) beginnt mit einer Minimalschleife auf zwei GPUs und führt das LLaMA-3-8B-Beispiel auf acht aus.",
        "bullets": [
          "Python ab 3.12 und PyTorch ab 2.6.0.",
          "Empfohlen ist NVIDIA Turing oder neuer.",
          "Daten müssen in .bin- und .idx-Dateien umgewandelt werden."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Megatron-LM",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Megatron-LM?",
        "anchor": "what-is-megatron-lm"
      },
      {
        "label": "Bezug und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Von den Quellen belegte Funktionen",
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
        "label": "Grenzen und was wir nicht prüfen konnten",
        "anchor": "limits"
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
            "text": "Megatron-LM ist NVIDIAs Open-Source-Code, um große Sprachmodelle auf vielen GPUs zu trainieren."
          },
          {
            "type": "plain-terms",
            "text": "Er verteilt Modell und Trainingsarbeit auf mehrere Grafikkarten und richtet sich an alle, die Modelle trainieren und nicht nur ausführen."
          }
        ],
        "items": [
          "Zwei Teile: Megatron Core (Bibliothek) und Megatron-LM (Referenzskripte).",
          "Parallelität: Tensor, Pipeline, Daten, Experten und Kontext.",
          "Genauigkeit: FP16, BF16, FP8 und FP4; FP8 braucht Hopper, Ada oder Blackwell.",
          "Version: Megatron Core 0.21.0 vom 17. Dezember 2026; letztes Code-Update am 25. Dezember 2026.",
          "Lizenz: NVIDIA-Bedingungen im BSD-Stil plus Lizenzen Dritter."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die unten genannten Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat Megatron-LM weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Megatron-LM",
        "content": "**Prüfen Sie vor dem Start Python-Version, GPU-Anzahl und Lizenzdatei.**",
        "items": [
          "Was der Schnellstart nicht zeigt: Die [Installationsanleitung](https://docs.nvidia.com/megatron/install) verlangt Python ab 3.12 und warnt, dass der Bau aus dem Quellcode viel Speicher braucht; MAX_JOBS begrenzt das.",
          "Bekannte Grenze: Der [Quickstart](https://docs.nvidia.com/megatron/quickstart) zeigt Befehle für mehrere GPUs; eine Anleitung für eine einzelne GPU fanden wir dort nicht.",
          "Zu beachten: Das README-Abzeichen nennt Apache, die [Lizenzdatei](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE) beginnt jedoch mit einem NVIDIA-Hinweis im Drei-Klausel-BSD-Stil und ergänzt Apache-, MIT- und BSD-Bedingungen für Fremdcode.",
          "Alternativen: [DeepSpeed](/de/power-local-llm/deepspeed-review), wenn Sie Ihre eigene Trainingsschleife behalten wollen, oder [Axolotl](/de/power-local-llm/axolotl-review) für Fine-Tuning per Konfigurationsdatei.",
          "Was diese Seite ergänzt: Die Trennung von Paket und Repository, Hardwarebedarf und Lizenz an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026. PromptQuorum hat Megatron-LM weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is-megatron-lm",
        "title": "Was ist Megatron-LM?",
        "content": [
          "**Megatron Core liefert Transformer-Bausteine und Parallelisierungsstrategien für eigene Trainingsframeworks.** Megatron-LM ist das Referenzbeispiel dazu mit vorkonfigurierten Trainingsskripten, laut NVIDIA geeignet für Forschungsteams und zum Lernen von verteiltem Training.",
          "[Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge), das Checkpoints zwischen Hugging-Face- und Megatron-Format umwandelt, wird laut [README](https://github.com/NVIDIA/Megatron-LM) in dasselbe Repository eingegliedert."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**Megatron-LM ist kostenlos; die Bibliothek kommt per pip oder uv, die Skripte per Repository-Klon, alternativ nutzen Sie einen NGC-Container von NVIDIA.**"
        ],
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Installation",
            "Details": "`uv pip install megatron-core`; Skripte: `git clone https://github.com/NVIDIA/Megatron-LM.git` (siehe [Installation](https://docs.nvidia.com/megatron/install))"
          },
          {
            "Punkt": "Website",
            "Details": "[docs.nvidia.com/megatron](https://docs.nvidia.com/megatron/quickstart)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[NVIDIA/Megatron-LM](https://github.com/NVIDIA/Megatron-LM)"
          },
          {
            "Punkt": "Version",
            "Details": "[Megatron Core 0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0), 17. Dezember 2026"
          },
          {
            "Punkt": "Letzte Aktualisierung",
            "Details": "25. Dezember 2026 (Code-Commit)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Details": "[NVIDIA-Datenschutzerklärung](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/) (unternehmensweit)"
          }
        ],
        "note": "Laut Anleitung übersetzt der Bau der Entwicklungs-Extras CUDA-Kernel und kann über 20 Minuten dauern; der NGC-Container bringt sie fertig mit."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen belegte Funktionen",
        "items": [
          "**Parallelität.** Tensor-, Pipeline-, Daten-, Experten- und Kontextparallelität.",
          "**Mixture-of-Experts.** Routing- und Expertenparallel-Funktionen gehören zur Bibliothek.",
          "**Daten.** Ein Vorverarbeitungsskript wandelt JSONL-Text in binäre Trainingsdateien um.",
          "**Checkpoints.** Verteilte Checkpoints lassen sich speichern, laden und neu aufteilen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Das Training läuft auf den GPUs, auf denen Sie es starten.** Die optionalen Trainings-Extras enthalten Weights & Biases, einen Online-Experimenttracker: Protokollieren Sie dorthin, gehen Laufdaten an diesen Dienst.",
          "Netzwerkverkehr haben wir nicht untersucht. Die unternehmensweite NVIDIA-Datenschutzerklärung ersetzt keine Datenprüfung Ihres eigenen Trainingsaufbaus."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Teams mit NVIDIA-Servern mit mehreren GPUs oder Clustern.**",
          "**Forschende**, die Parallelisierung und das Training großer Modelle untersuchen.",
          "**Framework-Entwickler**, die Megatron Core als Bibliothek nutzen wollen."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und was wir nicht prüfen konnten",
        "items": [
          "**Chatmodelle ausführen.** Dies ist Trainingssoftware, keine Desktop-Chat-App.",
          "**Betriebssysteme.** Die Installationsanleitung zeigt Befehle und Container im Linux-Stil, listet aber keine unterstützten Systeme auf.",
          "**Schnittstellen im Wandel.** Die Release Notes zu 0.21.0 erklären einige Komponenten für veraltet und kündigen weitere an.",
          "**Kein Test.** PromptQuorum hat nichts ausgeführt; NVIDIAs Leistungsangaben sind nicht bewertet."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Tool",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Tool": "[DeepSpeed](/de/power-local-llm/deepspeed-review)",
            "Plattformen": "Linux / Windows",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Bibliothek für die eigene PyTorch-Schleife; NVIDIA- und AMD-GPUs"
          },
          {
            "Tool": "[Colossal-AI](/de/power-local-llm/colossalai-review)",
            "Plattformen": "Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "System für paralleles Training unter Linux mit eigenen Parallelisierungsbausteinen"
          },
          {
            "Tool": "[Axolotl](/de/power-local-llm/axolotl-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Fine-Tuning per YAML-Datei, weniger Einrichtung beim Anpassen eines Modells"
          }
        ],
        "note": "Die Werkzeuge haben unterschiedlichen Umfang; keines wurde gegen Megatron-LM getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Megatron-LM dasselbe wie Megatron Core?",
            "a": "Nein. Core ist die Bibliothek; Megatron-LM ist der Referenzsatz an Skripten, der sie nutzt."
          },
          {
            "q": "Welche GPUs brauche ich für FP8?",
            "a": "Die [Installationsanleitung](https://docs.nvidia.com/megatron/install) nennt NVIDIA Hopper, Ada oder Blackwell."
          },
          {
            "q": "In welchem Format müssen Trainingsdaten vorliegen?",
            "a": "JSONL-Zeilen mit einem Feld text, die tools/preprocess_data.py in .bin- und .idx-Dateien umwandelt ([Quickstart](https://docs.nvidia.com/megatron/quickstart))."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Megatron-LM richtet sich an Teams, die Modelle auf mehreren NVIDIA-GPUs trainieren und nah am Code arbeiten können. Wer nur ein vorhandenes Modell anpassen will, kommt mit einem konfigurationsbasierten Fine-Tuning-Werkzeug schneller ans Ziel."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[NVIDIA-Quickstart](https://docs.nvidia.com/megatron/quickstart)",
          "[Installationsanleitung](https://docs.nvidia.com/megatron/install)",
          "[Repository und README](https://github.com/NVIDIA/Megatron-LM)",
          "[Lizenzdatei](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[Release core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[DeepSpeed](/de/power-local-llm/deepspeed-review) — Trainingsbibliothek für die eigene Schleife",
          "[Colossal-AI](/de/power-local-llm/colossalai-review) — System für paralleles Training"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Megatron-LM: pip instala solo la biblioteca central",
    "seoTitle": "Megatron-LM: pip instala solo la biblioteca central",
    "intro": "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart) es el framework de código abierto de NVIDIA para entrenar y postentrenar modelos transformer en GPU. Este análisis se basa en la documentación de NVIDIA, el repositorio, su archivo de licencia y las notas de versión.",
    "metaDescription": "Megatron-LM, análisis: pip instala Megatron Core y los scripts exigen clonar el repositorio. Python 3.12, GPU necesarias, licencia y alternativas.",
    "twitterDescription": "pip te da Megatron Core; los scripts de Megatron-LM exigen clonar el repositorio. Requisitos, licencia y alternativas.",
    "audience": "Ingenieros e investigadores de aprendizaje automático que preentrenan o ajustan modelos en varias GPU NVIDIA.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Megatron-LM análisis",
    "targetKeywords": [
      "Megatron-LM análisis",
      "instalar Megatron-LM",
      "megatron-core pip",
      "requisitos de Megatron Core",
      "licencia de Megatron-LM",
      "guía rápida de Megatron-LM",
      "alternativas a Megatron-LM"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Megatron-LM es un conjunto de scripts de entrenamiento construido sobre Megatron Core, la biblioteca de NVIDIA para entrenar grandes transformers en muchas GPU.** **El paquete megatron-core te da la biblioteca; para los ejemplos y scripts se clona el repositorio.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puedo probar Megatron-LM con una sola tarjeta gráfica?",
        "answer": "Los ejemplos documentados dan por hecho más. La [guía rápida](https://docs.nvidia.com/megatron/quickstart) de NVIDIA empieza con un bucle mínimo en dos GPU y ejecuta su ejemplo de LLaMA-3 8B en ocho.",
        "bullets": [
          "Python 3.12 o posterior y PyTorch 2.6.0 o posterior.",
          "Se recomienda NVIDIA Turing o posterior.",
          "Los datos se preprocesan en archivos .bin e .idx."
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
        "label": "Antes de instalar Megatron-LM",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Megatron-LM?",
        "anchor": "what-is-megatron-lm"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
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
        "label": "Límites y lo que no pudimos verificar",
        "anchor": "limits"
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
            "text": "Megatron-LM es el código abierto de NVIDIA para entrenar grandes modelos de lenguaje en muchas GPU."
          },
          {
            "type": "plain-terms",
            "text": "Reparte el modelo y el trabajo de entrenamiento entre varias tarjetas gráficas; está pensado para quien entrena modelos, no solo los usa."
          }
        ],
        "items": [
          "Dos partes: Megatron Core (biblioteca) y Megatron-LM (scripts de referencia).",
          "Paralelismo: tensorial, de canalización, de datos, de expertos y de contexto.",
          "Precisión: FP16, BF16, FP8 y FP4; FP8 exige Hopper, Ada o Blackwell.",
          "Versión: Megatron Core 0.21.0 del 17 de diciembre de 2026; último cambio de código el 25 de diciembre de 2026.",
          "Licencia: términos de NVIDIA de tipo BSD más licencias de terceros."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en las fuentes indicadas abajo, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Megatron-LM."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Megatron-LM",
        "content": "**Comprueba la versión de Python, el número de GPU y el archivo de licencia antes de empezar.**",
        "items": [
          "Lo que no muestra el inicio rápido: La [guía de instalación](https://docs.nvidia.com/megatron/install) pide Python 3.12 o posterior y avisa de que compilar desde el código puede consumir mucha memoria; MAX_JOBS lo limita.",
          "Límite conocido: La [guía rápida](https://docs.nvidia.com/megatron/quickstart) muestra órdenes para varias GPU; no encontramos allí un recorrido para una sola GPU.",
          "Atención: La insignia del README dice Apache, pero el [archivo de licencia](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE) empieza con un aviso de NVIDIA de tipo BSD de tres cláusulas y añade términos Apache, MIT y BSD para código de terceros.",
          "Alternativas: [DeepSpeed](/es/power-local-llm/deepspeed-review) si quieres conservar tu propio bucle de entrenamiento, o [Axolotl](/es/power-local-llm/axolotl-review) para ajustar desde un archivo de configuración.",
          "Lo que aporta esta página: La división entre paquete y repositorio, el hardware y la licencia en un solo sitio."
        ],
        "note": "Leído el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Megatron-LM."
      },
      "overview": {
        "id": "what-is-megatron-lm",
        "title": "¿Qué es Megatron-LM?",
        "content": [
          "**Megatron Core aporta bloques transformer y estrategias de paralelismo para frameworks de entrenamiento propios.** Megatron-LM es el ejemplo de referencia a su alrededor, con scripts preconfigurados que NVIDIA propone para equipos de investigación y para aprender entrenamiento distribuido.",
          "[Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge), que convierte puntos de control entre los formatos de Hugging Face y Megatron, se está integrando en el mismo repositorio según el [README](https://github.com/NVIDIA/Megatron-LM)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Megatron-LM es gratuito; la biblioteca se instala con pip o uv, los scripts se obtienen clonando el repositorio, o se usa un contenedor NGC de NVIDIA.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Instalación",
            "Detalles": "`uv pip install megatron-core`; scripts: `git clone https://github.com/NVIDIA/Megatron-LM.git` (ver [instalación](https://docs.nvidia.com/megatron/install))"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[docs.nvidia.com/megatron](https://docs.nvidia.com/megatron/quickstart)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[NVIDIA/Megatron-LM](https://github.com/NVIDIA/Megatron-LM)"
          },
          {
            "Elemento": "Versión",
            "Detalles": "[Megatron Core 0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0), 17 de diciembre de 2026"
          },
          {
            "Elemento": "Última actualización",
            "Detalles": "25 de diciembre de 2026 (commit de código)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "[Política de privacidad de NVIDIA](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/) (de toda la empresa)"
          }
        ],
        "note": "Según la guía, compilar los extras de desarrollo genera kernels CUDA y puede tardar más de 20 minutos; el contenedor NGC los trae ya compilados."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "items": [
          "**Paralelismo.** Tensorial, de canalización, de datos, de expertos y de contexto.",
          "**Mezcla de expertos.** El enrutado y el paralelismo de expertos forman parte de la biblioteca.",
          "**Datos.** Un script convierte texto JSONL en archivos binarios de entrenamiento.",
          "**Checkpoints.** Los puntos de control distribuidos se guardan, cargan y redistribuyen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El entrenamiento se ejecuta en las GPU donde lo lances.** Los extras opcionales incluyen Weights & Biases, un registrador de experimentos en línea: si registras en él, los datos de la ejecución van a ese servicio.",
          "No inspeccionamos el tráfico de red. La política de privacidad de NVIDIA es de toda la empresa y no sustituye una revisión de datos de tu instalación."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Equipos con servidores o clústeres NVIDIA con varias GPU.**",
          "**Investigadores** del paralelismo y del entrenamiento de modelos grandes.",
          "**Creadores de frameworks** que quieran Megatron Core como biblioteca."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y lo que no pudimos verificar",
        "items": [
          "**Ejecutar un chat.** Es software de entrenamiento, no una app de chat de escritorio.",
          "**Sistemas operativos.** La guía de instalación muestra órdenes y contenedores al estilo Linux, pero no lista sistemas admitidos.",
          "**Interfaces cambiantes.** Las notas de la 0.21.0 declaran obsoletos algunos componentes y anuncian más.",
          "**Sin pruebas.** PromptQuorum no ejecutó nada; no valoramos las cifras de rendimiento de NVIDIA."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "Herramienta": "[DeepSpeed](/es/power-local-llm/deepspeed-review)",
            "Plataformas": "Linux / Windows",
            "Licencia": "Apache-2.0",
            "Diferencia clave": "Biblioteca que llamas desde tu bucle PyTorch; GPU NVIDIA y AMD"
          },
          {
            "Herramienta": "[Colossal-AI](/es/power-local-llm/colossalai-review)",
            "Plataformas": "Linux",
            "Licencia": "Apache-2.0",
            "Diferencia clave": "Sistema de entrenamiento paralelo para Linux con componentes propios"
          },
          {
            "Herramienta": "[Axolotl](/es/power-local-llm/axolotl-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "Apache-2.0",
            "Diferencia clave": "Ajuste fino desde un YAML, menos preparación para adaptar un modelo"
          }
        ],
        "note": "Las herramientas tienen distinto alcance; ninguna se probó frente a Megatron-LM."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Megatron-LM es lo mismo que Megatron Core?",
            "a": "No. Core es la biblioteca; Megatron-LM es el conjunto de scripts de referencia que la usa."
          },
          {
            "q": "¿Qué GPU necesito para FP8?",
            "a": "La [guía de instalación](https://docs.nvidia.com/megatron/install) cita NVIDIA Hopper, Ada o Blackwell."
          },
          {
            "q": "¿Qué formato necesitan los datos?",
            "a": "Líneas JSONL con un campo text, que tools/preprocess_data.py convierte en archivos .bin e .idx ([guía rápida](https://docs.nvidia.com/megatron/quickstart))."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Megatron-LM es para equipos que entrenan modelos en varias GPU NVIDIA y pueden trabajar cerca del código. Si solo quieres adaptar un modelo existente, una herramienta de ajuste por configuración es el camino corto."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Guía rápida de NVIDIA](https://docs.nvidia.com/megatron/quickstart)",
          "[Guía de instalación](https://docs.nvidia.com/megatron/install)",
          "[Repositorio y README](https://github.com/NVIDIA/Megatron-LM)",
          "[Archivo de licencia](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[Versión core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[DeepSpeed](/es/power-local-llm/deepspeed-review) — biblioteca para tu propio bucle",
          "[Colossal-AI](/es/power-local-llm/colossalai-review) — sistema de entrenamiento paralelo"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Megatron-LM : pip n’installe que la bibliothèque",
    "seoTitle": "Megatron-LM : pip n’installe que la bibliothèque",
    "intro": "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart) est le framework open source de NVIDIA pour entraîner et post-entraîner des modèles transformer sur GPU. Cet avis s’appuie sur la documentation de NVIDIA, le dépôt, son fichier de licence et les notes de version.",
    "metaDescription": "Avis Megatron-LM : pip installe Megatron Core, les scripts exigent un clone du dépôt. Python 3.12, GPU nécessaires, licence et alternatives.",
    "twitterDescription": "pip fournit Megatron Core ; les scripts de Megatron-LM exigent un clone. Prérequis, licence et alternatives.",
    "audience": "Ingénieurs et chercheurs en apprentissage automatique qui pré-entraînent ou post-entraînent des modèles sur plusieurs GPU NVIDIA.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Megatron-LM avis",
    "targetKeywords": [
      "Megatron-LM avis",
      "installer Megatron-LM",
      "megatron-core pip",
      "prérequis Megatron Core",
      "licence Megatron-LM",
      "démarrage rapide Megatron-LM",
      "alternatives à Megatron-LM"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Megatron-LM est un ensemble de scripts d’entraînement bâti sur Megatron Core, la bibliothèque de NVIDIA pour entraîner de grands transformers sur de nombreux GPU.** **Le paquet megatron-core fournit la bibliothèque ; pour les exemples et scripts, on clone le dépôt.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Puis-je essayer Megatron-LM avec une seule carte graphique ?",
        "answer": "Les exemples documentés en supposent davantage. Le [démarrage rapide](https://docs.nvidia.com/megatron/quickstart) de NVIDIA commence par une boucle minimale sur deux GPU et lance son exemple LLaMA-3 8B sur huit.",
        "bullets": [
          "Python 3.12 ou plus et PyTorch 2.6.0 ou plus.",
          "NVIDIA Turing ou plus récent est recommandé.",
          "Les données sont prétraitées en fichiers .bin et .idx."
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
        "label": "Avant d’installer Megatron-LM",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Megatron-LM ?",
        "anchor": "what-is-megatron-lm"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il s’adresse",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et points non vérifiés",
        "anchor": "limits"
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
            "text": "Megatron-LM est le code open source de NVIDIA pour entraîner de grands modèles de langage sur de nombreux GPU."
          },
          {
            "type": "plain-terms",
            "text": "Il répartit le modèle et l’entraînement sur plusieurs cartes graphiques, pour ceux qui entraînent des modèles et ne font pas que les utiliser."
          }
        ],
        "items": [
          "Deux parties : Megatron Core (bibliothèque) et Megatron-LM (scripts de référence).",
          "Parallélisme : tenseurs, pipeline, données, experts et contexte.",
          "Précision : FP16, BF16, FP8 et FP4 ; FP8 exige Hopper, Ada ou Blackwell.",
          "Version : Megatron Core 0.21.0 du 17 décembre 2026 ; dernière mise à jour du code le 25 décembre 2026.",
          "Licence : conditions NVIDIA de type BSD et licences tierces."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette analyse s’appuie sur les sources listées ci-dessous, consultées le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Megatron-LM."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Megatron-LM",
        "content": "**Vérifiez la version de Python, le nombre de GPU et le fichier de licence avant de commencer.**",
        "items": [
          "Ce que le démarrage rapide ne montre pas : Le [guide d’installation](https://docs.nvidia.com/megatron/install) demande Python 3.12 ou plus et prévient qu’une compilation depuis les sources peut consommer beaucoup de mémoire ; MAX_JOBS la limite.",
          "Limite connue : Le [démarrage rapide](https://docs.nvidia.com/megatron/quickstart) montre des commandes multi-GPU ; nous n’y avons pas trouvé de parcours pour un seul GPU.",
          "À surveiller : Le badge du README indique Apache, mais le [fichier de licence](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE) s’ouvre sur une mention NVIDIA de type BSD à trois clauses et ajoute des conditions Apache, MIT et BSD pour le code tiers.",
          "Alternatives : [DeepSpeed](/fr/power-local-llm/deepspeed-review) si vous voulez garder votre propre boucle d’entraînement, ou [Axolotl](/fr/power-local-llm/axolotl-review) pour affiner depuis un fichier de configuration.",
          "Ce que cette page ajoute : La séparation paquet et dépôt, le matériel et la licence au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Megatron-LM."
      },
      "overview": {
        "id": "what-is-megatron-lm",
        "title": "Qu’est-ce que Megatron-LM ?",
        "content": [
          "**Megatron Core fournit des briques transformer et des stratégies de parallélisme pour des frameworks d’entraînement sur mesure.** Megatron-LM en est l’exemple de référence, avec des scripts préconfigurés que NVIDIA destine aux équipes de recherche et à l’apprentissage de l’entraînement distribué.",
          "[Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge), qui convertit les checkpoints entre les formats Hugging Face et Megatron, est intégré au même dépôt selon le [README](https://github.com/NVIDIA/Megatron-LM)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**Megatron-LM est gratuit ; la bibliothèque s’installe avec pip ou uv, les scripts via un clone du dépôt, ou par un conteneur NGC de NVIDIA.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Installation",
            "Détails": "`uv pip install megatron-core` ; scripts : `git clone https://github.com/NVIDIA/Megatron-LM.git` (voir [installation](https://docs.nvidia.com/megatron/install))"
          },
          {
            "Élément": "Site web",
            "Détails": "[docs.nvidia.com/megatron](https://docs.nvidia.com/megatron/quickstart)"
          },
          {
            "Élément": "Code source",
            "Détails": "[NVIDIA/Megatron-LM](https://github.com/NVIDIA/Megatron-LM)"
          },
          {
            "Élément": "Version",
            "Détails": "[Megatron Core 0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0), 17 décembre 2026"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détails": "25 décembre 2026 (commit de code)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[Politique de confidentialité NVIDIA](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/) (toute l’entreprise)"
          }
        ],
        "note": "Selon le guide, la compilation des extras de développement génère des noyaux CUDA et peut dépasser 20 minutes ; le conteneur NGC les fournit déjà compilés."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "items": [
          "**Parallélisme.** Tenseurs, pipeline, données, experts et contexte.",
          "**Mélange d’experts.** Le routage et le parallélisme d’experts font partie de la bibliothèque.",
          "**Données.** Un script convertit du texte JSONL en fichiers binaires d’entraînement.",
          "**Checkpoints.** Les points de reprise distribués se sauvegardent, se chargent et se redécoupent."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**L’entraînement tourne sur les GPU où vous le lancez.** Les extras facultatifs incluent Weights & Biases, un suivi d’expériences en ligne : si vous y journalisez, les données d’exécution partent vers ce service.",
          "Nous n’avons pas inspecté le trafic réseau. La politique de confidentialité de NVIDIA vaut pour toute l’entreprise et ne remplace pas l’examen des données de votre installation."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Les équipes avec serveurs ou clusters NVIDIA à plusieurs GPU.**",
          "**Les chercheurs** sur le parallélisme et l’entraînement de grands modèles.",
          "**Les concepteurs de frameworks** qui veulent Megatron Core comme bibliothèque."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et points non vérifiés",
        "items": [
          "**Faire tourner un chat.** C’est un logiciel d’entraînement, pas une application de discussion.",
          "**Systèmes d’exploitation.** Le guide d’installation montre des commandes et conteneurs de style Linux sans lister les systèmes pris en charge.",
          "**Interfaces mouvantes.** Les notes de la 0.21.0 déclarent obsolètes certains composants et en annoncent d’autres.",
          "**Aucun test.** PromptQuorum n’a rien exécuté ; les performances publiées par NVIDIA ne sont pas évaluées."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[DeepSpeed](/fr/power-local-llm/deepspeed-review)",
            "Plateformes": "Linux / Windows",
            "Licence": "Apache-2.0",
            "Différence principale": "Bibliothèque appelée depuis votre boucle PyTorch ; GPU NVIDIA et AMD"
          },
          {
            "Outil": "[Colossal-AI](/fr/power-local-llm/colossalai-review)",
            "Plateformes": "Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Système d’entraînement parallèle sous Linux avec ses propres composants"
          },
          {
            "Outil": "[Axolotl](/fr/power-local-llm/axolotl-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Fine-tuning depuis un YAML, moins de préparation pour adapter un modèle"
          }
        ],
        "note": "Ces outils n’ont pas le même périmètre ; aucun n’a été testé face à Megatron-LM."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Megatron-LM et Megatron Core, est-ce pareil ?",
            "a": "Non. Core est la bibliothèque ; Megatron-LM est le jeu de scripts de référence qui l’utilise."
          },
          {
            "q": "Quels GPU faut-il pour FP8 ?",
            "a": "Le [guide d’installation](https://docs.nvidia.com/megatron/install) cite NVIDIA Hopper, Ada ou Blackwell."
          },
          {
            "q": "Quel format pour les données ?",
            "a": "Des lignes JSONL avec un champ text, converties par tools/preprocess_data.py en fichiers .bin et .idx ([démarrage rapide](https://docs.nvidia.com/megatron/quickstart))."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Megatron-LM vise les équipes qui entraînent des modèles sur plusieurs GPU NVIDIA et savent travailler près du code. Pour simplement adapter un modèle existant, un outil de fine-tuning à configuration est plus direct."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Démarrage rapide NVIDIA](https://docs.nvidia.com/megatron/quickstart)",
          "[Guide d’installation](https://docs.nvidia.com/megatron/install)",
          "[Dépôt et README](https://github.com/NVIDIA/Megatron-LM)",
          "[Fichier de licence](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[Version core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[DeepSpeed](/fr/power-local-llm/deepspeed-review) — bibliothèque pour votre propre boucle",
          "[Colossal-AI](/fr/power-local-llm/colossalai-review) — système d’entraînement parallèle"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Megatron-LM導入：pipは中核ライブラリのみ",
    "seoTitle": "Megatron-LM導入：pipは中核ライブラリのみ",
    "intro": "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart)は、GPUでTransformerモデルを学習・追加学習するためのNVIDIAのオープンソースフレームワークです。このレビューはNVIDIAのドキュメント、リポジトリ、ライセンスファイル、リリースノートに基づいています。",
    "metaDescription": "Megatron-LMレビュー：pipで入るのはMegatron Coreで、学習スクリプトはリポジトリのクローンが必要です。要件、ライセンス、代替を整理。",
    "twitterDescription": "pipで入るのはMegatron Core。学習スクリプトはクローンが必要です。要件とライセンスを解説。",
    "audience": "複数のNVIDIA GPUでモデルを事前学習・追加学習する機械学習エンジニアと研究者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Megatron-LM レビュー",
    "targetKeywords": [
      "Megatron-LM レビュー",
      "Megatron-LM インストール",
      "megatron-core pip",
      "Megatron Core 要件",
      "Megatron-LM ライセンス",
      "Megatron-LM クイックスタート",
      "Megatron-LM 代替"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Megatron-LMは、多数のGPUで大型Transformerを学習するNVIDIAのライブラリMegatron Core上の学習スクリプト集です。** **megatron-coreパッケージで入るのはライブラリで、サンプルとスクリプトはリポジトリをクローンして使います。**",
    "quickAnswerTop": {
      "ja": {
        "question": "GPU1枚でMegatron-LMを試せますか？",
        "answer": "公式の例はそれ以上を前提にしています。NVIDIAの[クイックスタート](https://docs.nvidia.com/megatron/quickstart)は2GPUの最小ループから始まり、LLaMA-3 8Bの例は8GPUで実行します。",
        "bullets": [
          "Python 3.12以上とPyTorch 2.6.0以上が必要です。",
          "推奨はNVIDIA Turing世代以降です。",
          "データは.binと.idxファイルに前処理します。"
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
        "label": "Megatron-LMをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Megatron-LMとは",
        "anchor": "what-is-megatron-lm"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できる機能",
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
        "label": "制限事項と確認できなかった点",
        "anchor": "limits"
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
            "text": "Megatron-LMは、大規模言語モデルを多数のGPUで学習するためのNVIDIAのオープンソースコードです。"
          },
          {
            "type": "plain-terms",
            "text": "モデルと学習処理を複数のグラフィックカードに分けます。モデルを動かすだけでなく、学習する人向けです。"
          }
        ],
        "items": [
          "2部構成：Megatron Core（ライブラリ）とMegatron-LM（参照スクリプト）。",
          "並列化：テンソル、パイプライン、データ、エキスパート、コンテキスト。",
          "精度：FP16、BF16、FP8、FP4。FP8はHopper、Ada、Blackwellが必要です。",
          "バージョン：Megatron Core 0.21.0（2026年12月17日）。コードの最終更新は2026年12月25日。",
          "ライセンス：NVIDIAのBSD系条項と第三者ライセンス。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは、下記の情報源を2026年12月25日に確認してまとめたものです。PromptQuorumはMegatron-LMをインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Megatron-LMをインストールする前に",
        "content": "**始める前に、Pythonのバージョン、GPUの枚数、ライセンスファイルを確認してください。**",
        "items": [
          "クイックスタートでは分からない点： [インストールガイド](https://docs.nvidia.com/megatron/install)はPython 3.12以上を求め、ソースからのビルドはメモリを多く使うと注意しています。MAX_JOBSで抑えられます。",
          "既知の制限： [クイックスタート](https://docs.nvidia.com/megatron/quickstart)のコマンドは複数GPU向けで、同ページに1GPUの手順は見つかりませんでした。",
          "注意点： READMEのバッジはApacheですが、[ライセンスファイル](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)はNVIDIAの3条項BSD系の表示で始まり、第三者コード向けにApache、MIT、BSDの条項を加えています。",
          "代替ツール： 自分の学習ループを保つなら[DeepSpeed](/ja/power-local-llm/deepspeed-review)、設定ファイルで追加学習するなら[Axolotl](/ja/power-local-llm/axolotl-review)。",
          "このページで補う内容： パッケージとリポジトリの違い、必要ハードウェア、ライセンスを1か所にまとめています。"
        ],
        "note": "確認日：2026年12月25日。PromptQuorumはMegatron-LMをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is-megatron-lm",
        "title": "Megatron-LMとは",
        "content": [
          "**Megatron Coreは、独自の学習フレームワーク向けのTransformer部品と並列化方式を提供します。** Megatron-LMはその参照実装で、設定済みの学習スクリプトを備え、NVIDIAは研究チームや分散学習の習得に向くとしています。",
          "Hugging FaceとMegatronの形式間でチェックポイントを変換する[Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge)は、[README](https://github.com/NVIDIA/Megatron-LM)によると同じリポジトリに統合されます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Megatron-LMは無料です。ライブラリはpipかuvで入れ、スクリプトはクローンするか、NVIDIAのNGCコンテナを使います。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "インストール",
            "内容": "`uv pip install megatron-core`。スクリプトは`git clone https://github.com/NVIDIA/Megatron-LM.git`（[インストール](https://docs.nvidia.com/megatron/install)を参照）"
          },
          {
            "項目": "公式サイト",
            "内容": "[docs.nvidia.com/megatron](https://docs.nvidia.com/megatron/quickstart)"
          },
          {
            "項目": "ソースコード",
            "内容": "[NVIDIA/Megatron-LM](https://github.com/NVIDIA/Megatron-LM)"
          },
          {
            "項目": "バージョン",
            "内容": "[Megatron Core 0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)、2026年12月17日"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月25日（コードのコミット）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[NVIDIAプライバシーポリシー](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/)（全社共通）"
          }
        ],
        "note": "ガイドによると、開発用の追加機能のビルドはCUDAカーネルをコンパイルし、20分以上かかることがあります。NGCコンテナにはビルド済みで含まれます。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "items": [
          "**並列化。** テンソル、パイプライン、データ、エキスパート、コンテキストの並列。",
          "**Mixture of Experts。** ルーティングとエキスパート並列の機能がライブラリに含まれます。",
          "**データ。** 前処理スクリプトがJSONLテキストを学習用バイナリに変換します。",
          "**チェックポイント。** 分散チェックポイントの保存、読み込み、再分割ができます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**学習は起動したGPU上で実行されます。** 任意の学習用追加機能にはオンラインの実験トラッカーWeights & Biasesが含まれ、記録先に使うと実行データが同サービスに送られます。",
          "通信内容は調べていません。NVIDIAのプライバシーポリシーは全社共通で、自分の学習環境のデータ確認の代わりにはなりません。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**複数GPUのNVIDIAサーバーやクラスタを持つチーム。**",
          "**並列化や大規模モデル学習の研究者。**",
          "**Megatron Coreをライブラリとして使いたいフレームワーク開発者。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制限事項と確認できなかった点",
        "items": [
          "**チャット利用。** 学習用ソフトで、デスクトップのチャットアプリではありません。",
          "**対応OS。** インストールガイドはLinux形式のコマンドとコンテナを示しますが、対応OSの一覧はありません。",
          "**仕様変更。** 0.21.0のリリースノートは一部の構成要素を非推奨とし、今後の追加も予告しています。",
          "**未テスト。** PromptQuorumは実行していません。NVIDIAが公表する性能値は評価していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "ツール",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[DeepSpeed](/ja/power-local-llm/deepspeed-review)",
            "対応環境": "Linux / Windows",
            "ライセンス": "Apache-2.0",
            "主な違い": "自分のPyTorchループから呼ぶライブラリ。NVIDIAとAMDのGPU"
          },
          {
            "ツール": "[Colossal-AI](/ja/power-local-llm/colossalai-review)",
            "対応環境": "Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "独自の並列化部品を持つLinux向け並列学習システム"
          },
          {
            "ツール": "[Axolotl](/ja/power-local-llm/axolotl-review)",
            "対応環境": "macOS / Windows / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "YAMLで追加学習。モデルの調整は準備が少なめ"
          }
        ],
        "note": "対象範囲が異なります。Megatron-LMとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Megatron-LMとMegatron Coreは同じですか？",
            "a": "いいえ。Coreはライブラリで、Megatron-LMはそれを使う参照スクリプト一式です。"
          },
          {
            "q": "FP8に必要なGPUは？",
            "a": "[インストールガイド](https://docs.nvidia.com/megatron/install)はNVIDIAのHopper、Ada、Blackwellを挙げています。"
          },
          {
            "q": "学習データの形式は？",
            "a": "textフィールドを持つJSONLを、tools/preprocess_data.pyで.binと.idxに変換します（[クイックスタート](https://docs.nvidia.com/megatron/quickstart)）。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Megatron-LMは、複数のNVIDIA GPUでモデルを学習し、コードに近いところで作業できるチーム向けです。既存モデルの調整だけなら、設定ファイル型の追加学習ツールの方が近道です。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[NVIDIAクイックスタート](https://docs.nvidia.com/megatron/quickstart)",
          "[インストールガイド](https://docs.nvidia.com/megatron/install)",
          "[リポジトリとREADME](https://github.com/NVIDIA/Megatron-LM)",
          "[ライセンスファイル](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[リリースcore_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[DeepSpeed](/ja/power-local-llm/deepspeed-review) — 自分のループ向け学習ライブラリ",
          "[Colossal-AI](/ja/power-local-llm/colossalai-review) — 並列学習システム"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Instalar o Megatron-LM: o pip só traz a biblioteca",
    "seoTitle": "Instalar o Megatron-LM: o pip só traz a biblioteca",
    "intro": "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart) é o framework de código aberto da NVIDIA para treinar e pós-treinar modelos transformer em GPUs. Esta análise se baseia na documentação da NVIDIA, no repositório, no arquivo de licença e nas notas de versão.",
    "metaDescription": "Análise do Megatron-LM: o pip instala o Megatron Core e os scripts exigem clonar o repositório. Python 3.12, GPUs necessárias, licença e alternativas.",
    "twitterDescription": "O pip entrega o Megatron Core; os scripts do Megatron-LM exigem clone. Requisitos, licença e alternativas.",
    "audience": "Engenheiros e pesquisadores de aprendizado de máquina que pré-treinam ou pós-treinam modelos em várias GPUs NVIDIA.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Megatron-LM análise",
    "targetKeywords": [
      "Megatron-LM análise",
      "instalar Megatron-LM",
      "megatron-core pip",
      "requisitos do Megatron Core",
      "licença do Megatron-LM",
      "início rápido Megatron-LM",
      "alternativas ao Megatron-LM"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Megatron-LM é um conjunto de scripts de treinamento sobre o Megatron Core, a biblioteca da NVIDIA para treinar grandes transformers em muitas GPUs.** **O pacote megatron-core entrega a biblioteca; para os exemplos e scripts, clona-se o repositório.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Posso testar o Megatron-LM com uma única placa de vídeo?",
        "answer": "Os exemplos documentados pressupõem mais. O [início rápido](https://docs.nvidia.com/megatron/quickstart) da NVIDIA começa com um laço mínimo em duas GPUs e roda o exemplo LLaMA-3 8B em oito.",
        "bullets": [
          "Python 3.12 ou mais recente e PyTorch 2.6.0 ou mais recente.",
          "O recomendado é NVIDIA Turing ou posterior.",
          "Os dados são pré-processados em arquivos .bin e .idx."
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
        "label": "Antes de instalar o Megatron-LM",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Megatron-LM?",
        "anchor": "what-is-megatron-lm"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos confirmados pelas fontes",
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
        "label": "Limites e o que não pudemos verificar",
        "anchor": "limits"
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
            "text": "O Megatron-LM é o código aberto da NVIDIA para treinar grandes modelos de linguagem em muitas GPUs."
          },
          {
            "type": "plain-terms",
            "text": "Ele divide o modelo e o treinamento entre várias placas de vídeo, para quem treina modelos e não apenas os executa."
          }
        ],
        "items": [
          "Duas partes: Megatron Core (biblioteca) e Megatron-LM (scripts de referência).",
          "Paralelismo: tensor, pipeline, dados, especialistas e contexto.",
          "Precisão: FP16, BF16, FP8 e FP4; FP8 exige Hopper, Ada ou Blackwell.",
          "Versão: Megatron Core 0.21.0 de 17 de dezembro de 2026; última mudança de código em 25 de dezembro de 2026.",
          "Licença: termos da NVIDIA no estilo BSD mais licenças de terceiros."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas fontes listadas abaixo, lidas em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o Megatron-LM."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Megatron-LM",
        "content": "**Confira a versão do Python, o número de GPUs e o arquivo de licença antes de começar.**",
        "items": [
          "O que o início rápido não mostra: O [guia de instalação](https://docs.nvidia.com/megatron/install) pede Python 3.12 ou mais recente e avisa que compilar do código-fonte pode usar muita memória; MAX_JOBS limita isso.",
          "Limite conhecido: O [início rápido](https://docs.nvidia.com/megatron/quickstart) mostra comandos para várias GPUs; não encontramos ali um roteiro para uma só GPU.",
          "Atenção: O selo do README indica Apache, mas o [arquivo de licença](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE) começa com um aviso da NVIDIA no estilo BSD de três cláusulas e acrescenta termos Apache, MIT e BSD para código de terceiros.",
          "Alternativas: [DeepSpeed](/pt/power-local-llm/deepspeed-review) se quiser manter seu próprio laço de treinamento, ou [Axolotl](/pt/power-local-llm/axolotl-review) para ajuste por arquivo de configuração.",
          "O que esta página acrescenta: A divisão entre pacote e repositório, o hardware e a licença em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o Megatron-LM."
      },
      "overview": {
        "id": "what-is-megatron-lm",
        "title": "O que é o Megatron-LM?",
        "content": [
          "**O Megatron Core fornece blocos transformer e estratégias de paralelismo para frameworks de treinamento próprios.** O Megatron-LM é o exemplo de referência, com scripts pré-configurados que a NVIDIA indica para equipes de pesquisa e para aprender treinamento distribuído.",
          "O [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge), que converte checkpoints entre os formatos Hugging Face e Megatron, está sendo incorporado ao mesmo repositório segundo o [README](https://github.com/NVIDIA/Megatron-LM)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Megatron-LM é gratuito; a biblioteca vem por pip ou uv, os scripts por clone do repositório, ou usa-se um contêiner NGC da NVIDIA.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Instalação",
            "Detalhes": "`uv pip install megatron-core`; scripts: `git clone https://github.com/NVIDIA/Megatron-LM.git` (veja a [instalação](https://docs.nvidia.com/megatron/install))"
          },
          {
            "Item": "Site",
            "Detalhes": "[docs.nvidia.com/megatron](https://docs.nvidia.com/megatron/quickstart)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[NVIDIA/Megatron-LM](https://github.com/NVIDIA/Megatron-LM)"
          },
          {
            "Item": "Versão",
            "Detalhes": "[Megatron Core 0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0), 17 de dezembro de 2026"
          },
          {
            "Item": "Última atualização",
            "Detalhes": "25 de dezembro de 2026 (commit de código)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[Política de privacidade da NVIDIA](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/) (de toda a empresa)"
          }
        ],
        "note": "Segundo o guia, compilar os extras de desenvolvimento gera kernels CUDA e pode levar mais de 20 minutos; o contêiner NGC já os traz prontos."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "items": [
          "**Paralelismo.** Tensor, pipeline, dados, especialistas e contexto.",
          "**Mistura de especialistas.** Roteamento e paralelismo de especialistas fazem parte da biblioteca.",
          "**Dados.** Um script converte texto JSONL em arquivos binários de treinamento.",
          "**Checkpoints.** Checkpoints distribuídos podem ser salvos, carregados e redivididos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O treinamento roda nas GPUs onde você o inicia.** Os extras opcionais incluem o Weights & Biases, um rastreador de experimentos on-line: se você registrar nele, os dados da execução vão para esse serviço.",
          "Não inspecionamos o tráfego de rede. A política de privacidade da NVIDIA vale para toda a empresa e não substitui uma revisão de dados do seu ambiente."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Equipes com servidores ou clusters NVIDIA com várias GPUs.**",
          "**Pesquisadores** de paralelismo e treinamento de modelos grandes.",
          "**Criadores de frameworks** que querem o Megatron Core como biblioteca."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e o que não pudemos verificar",
        "items": [
          "**Rodar um chat.** É software de treinamento, não um app de conversa para desktop.",
          "**Sistemas operacionais.** O guia de instalação mostra comandos e contêineres no estilo Linux, mas não lista sistemas suportados.",
          "**Interfaces em mudança.** As notas da 0.21.0 descontinuam alguns componentes e anunciam outros.",
          "**Sem testes.** O PromptQuorum não executou nada; os números de desempenho publicados pela NVIDIA não foram avaliados."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[DeepSpeed](/pt/power-local-llm/deepspeed-review)",
            "Plataformas": "Linux / Windows",
            "Licença": "Apache-2.0",
            "Principal diferença": "Biblioteca chamada no seu laço PyTorch; GPUs NVIDIA e AMD"
          },
          {
            "Ferramenta": "[Colossal-AI](/pt/power-local-llm/colossalai-review)",
            "Plataformas": "Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Sistema de treinamento paralelo em Linux com componentes próprios"
          },
          {
            "Ferramenta": "[Axolotl](/pt/power-local-llm/axolotl-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Ajuste fino por YAML, com menos preparação para adaptar um modelo"
          }
        ],
        "note": "As ferramentas têm escopos diferentes; nenhuma foi testada contra o Megatron-LM."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Megatron-LM e Megatron Core são a mesma coisa?",
            "a": "Não. O Core é a biblioteca; o Megatron-LM é o conjunto de scripts de referência que a usa."
          },
          {
            "q": "Que GPUs preciso para FP8?",
            "a": "O [guia de instalação](https://docs.nvidia.com/megatron/install) cita NVIDIA Hopper, Ada ou Blackwell."
          },
          {
            "q": "Que formato os dados precisam ter?",
            "a": "Linhas JSONL com um campo text, convertidas por tools/preprocess_data.py em arquivos .bin e .idx ([início rápido](https://docs.nvidia.com/megatron/quickstart))."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Megatron-LM é para equipes que treinam modelos em várias GPUs NVIDIA e conseguem trabalhar perto do código. Para só adaptar um modelo existente, uma ferramenta de ajuste por configuração é o caminho mais curto."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Início rápido da NVIDIA](https://docs.nvidia.com/megatron/quickstart)",
          "[Guia de instalação](https://docs.nvidia.com/megatron/install)",
          "[Repositório e README](https://github.com/NVIDIA/Megatron-LM)",
          "[Arquivo de licença](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[Versão core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[DeepSpeed](/pt/power-local-llm/deepspeed-review) — biblioteca para o seu próprio laço",
          "[Colossal-AI](/pt/power-local-llm/colossalai-review) — sistema de treinamento paralelo"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Megatron-LM: أمر pip يثبت المكتبة الأساسية وحدها لا غير",
    "seoTitle": "Megatron-LM: أمر pip يثبت المكتبة الأساسية وحدها لا غير",
    "intro": "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart) إطار مفتوح المصدر من NVIDIA لتدريب نماذج Transformer وتحسينها على وحدات GPU. تستند هذه المراجعة إلى وثائق NVIDIA والمستودع وملف الترخيص وملاحظات الإصدار.",
    "metaDescription": "مراجعة Megatron-LM: يثبت pip مكتبة Megatron Core بينما تتطلب سكربتات التدريب استنساخ المستودع. متطلبات Python وGPU والترخيص والبدائل.",
    "twitterDescription": "يمنحك pip مكتبة Megatron Core، أما سكربتات Megatron-LM فتحتاج استنساخ المستودع. المتطلبات والترخيص والبدائل.",
    "audience": "لمهندسي تعلم الآلة والباحثين الذين يدربون النماذج مسبقاً أو يحسنونها على عدة وحدات NVIDIA.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Megatron-LM مراجعة",
    "targetKeywords": [
      "Megatron-LM مراجعة",
      "تثبيت Megatron-LM",
      "megatron-core pip",
      "متطلبات Megatron Core",
      "ترخيص Megatron-LM",
      "البدء السريع مع Megatron-LM",
      "بدائل Megatron-LM"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Megatron-LM مجموعة سكربتات تدريب مبنية على Megatron Core، مكتبة NVIDIA لتدريب نماذج Transformer الكبيرة على وحدات GPU كثيرة.** **حزمة megatron-core تمنحك المكتبة، أما الأمثلة والسكربتات فتحتاج إلى استنساخ المستودع.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن تجربة Megatron-LM ببطاقة رسومية واحدة؟",
        "answer": "الأمثلة الموثقة تفترض أكثر من ذلك. يبدأ [دليل البدء السريع](https://docs.nvidia.com/megatron/quickstart) من NVIDIA بحلقة مصغرة على وحدتين، ويشغّل مثال LLaMA-3 8B على ثماني وحدات.",
        "bullets": [
          "Python 3.12 أو أحدث وPyTorch 2.6.0 أو أحدث.",
          "العتاد الموصى به NVIDIA Turing أو أحدث.",
          "تُعالج البيانات مسبقاً إلى ملفات .bin و.idx."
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
        "label": "قبل تثبيت Megatron-LM",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Megatron-LM؟",
        "anchor": "what-is-megatron-lm"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات التي تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "مسار البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود وما تعذر علينا التحقق منه",
        "anchor": "limits"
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
            "text": "Megatron-LM شيفرة NVIDIA مفتوحة المصدر لتدريب النماذج اللغوية الكبيرة على وحدات GPU كثيرة."
          },
          {
            "type": "plain-terms",
            "text": "يقسم النموذج وعمل التدريب على عدة بطاقات رسومية، وهو موجه لمن يدرب النماذج لا لمن يشغلها فقط."
          }
        ],
        "items": [
          "جزآن: Megatron Core (المكتبة) وMegatron-LM (سكربتات مرجعية).",
          "التوازي: الموترات وخط المعالجة والبيانات والخبراء والسياق.",
          "الدقة: FP16 وBF16 وFP8 وFP4، ويتطلب FP8 معمارية Hopper أو Ada أو Blackwell.",
          "الإصدار: Megatron Core 0.21.0 بتاريخ 17 ديسمبر 2026، وآخر تحديث للشيفرة في 25 ديسمبر 2026.",
          "الرخصة: شروط NVIDIA بأسلوب BSD إضافة إلى رخص أطراف ثالثة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر المذكورة أدناه، وقد اطلعنا عليها في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة Megatron-LM ولم يختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Megatron-LM",
        "content": "**تحقق من إصدار Python وعدد وحدات GPU وملف الترخيص قبل أن تبدأ.**",
        "items": [
          "ما لا يظهره دليل البدء السريع: يطلب [دليل التثبيت](https://docs.nvidia.com/megatron/install) إصدار Python 3.12 أو أحدث، ويحذر من أن البناء من المصدر قد يستهلك ذاكرة كبيرة، ويحدّ MAX_JOBS من ذلك.",
          "قيد معروف: يعرض [دليل البدء السريع](https://docs.nvidia.com/megatron/quickstart) أوامر لعدة وحدات GPU، ولم نجد في تلك الصفحة مساراً لوحدة واحدة.",
          "انتبه: تشير شارة README إلى Apache، بينما يبدأ [ملف الترخيص](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE) بإشعار من NVIDIA بأسلوب BSD ذي الثلاثة بنود ويضيف شروط Apache وMIT وBSD لشيفرة الأطراف الثالثة.",
          "البدائل: [DeepSpeed](/ar/power-local-llm/deepspeed-review) إن أردت الإبقاء على حلقة التدريب الخاصة بك، أو [Axolotl](/ar/power-local-llm/axolotl-review) للضبط الدقيق من ملف إعداد.",
          "ما تضيفه هذه الصفحة: الفرق بين الحزمة والمستودع ومتطلبات العتاد والترخيص في مكان واحد."
        ],
        "note": "تاريخ الاطلاع: 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة Megatron-LM ولم يختبرها."
      },
      "overview": {
        "id": "what-is-megatron-lm",
        "title": "ما هو Megatron-LM؟",
        "content": [
          "**يوفر Megatron Core لبنات Transformer واستراتيجيات توازٍ لأطر التدريب المخصصة.** أما Megatron-LM فهو المثال المرجعي المبني عليه بسكربتات تدريب جاهزة، وتقترحه NVIDIA لفرق البحث ولتعلم التدريب الموزع.",
          "يُدمج [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge)، الذي يحوّل نقاط الحفظ بين صيغتي Hugging Face وMegatron، في المستودع نفسه بحسب [README](https://github.com/NVIDIA/Megatron-LM)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**Megatron-LM مجاني، تُثبت المكتبة عبر pip أو uv، وتُجلب السكربتات باستنساخ المستودع، أو تُستخدم حاوية NGC من NVIDIA.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "التثبيت",
            "التفاصيل": "`uv pip install megatron-core`، وللسكربتات: `git clone https://github.com/NVIDIA/Megatron-LM.git` (انظر [التثبيت](https://docs.nvidia.com/megatron/install))"
          },
          {
            "البند": "الموقع الرسمي",
            "التفاصيل": "[docs.nvidia.com/megatron](https://docs.nvidia.com/megatron/quickstart)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[NVIDIA/Megatron-LM](https://github.com/NVIDIA/Megatron-LM)"
          },
          {
            "البند": "الإصدار",
            "التفاصيل": "[Megatron Core 0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)، 17 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "التفاصيل": "25 ديسمبر 2026 (تعديل على الشيفرة)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[سياسة خصوصية NVIDIA](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/) (على مستوى الشركة)"
          }
        ],
        "note": "وفق الدليل، يترجم بناء إضافات التطوير أنوية CUDA وقد يستغرق أكثر من 20 دقيقة، وتأتي حاوية NGC بها جاهزة."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي تؤكدها المصادر",
        "items": [
          "**التوازي.** الموترات وخط المعالجة والبيانات والخبراء والسياق.",
          "**خليط الخبراء.** ميزات التوجيه وتوازي الخبراء جزء من المكتبة.",
          "**البيانات.** سكربت يحوّل نص JSONL إلى ملفات تدريب ثنائية.",
          "**نقاط الحفظ.** يمكن حفظ نقاط الحفظ الموزعة وتحميلها وإعادة تقسيمها."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**يجري التدريب على وحدات GPU التي تشغله عليها.** تتضمن إضافات التدريب الاختيارية أداة Weights & Biases لتتبع التجارب عبر الإنترنت، وإذا سجلت فيها انتقلت بيانات التشغيل إلى تلك الخدمة.",
          "لم نفحص حركة الشبكة. سياسة خصوصية NVIDIA تشمل الشركة كلها ولا تغني عن مراجعة بيانات بيئة التدريب لديك."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**الفرق التي لديها خوادم أو عناقيد NVIDIA متعددة الوحدات.**",
          "**الباحثون** في التوازي وتدريب النماذج الكبيرة.",
          "**مطورو الأطر** الذين يريدون Megatron Core كمكتبة."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود وما تعذر علينا التحقق منه",
        "items": [
          "**تشغيل المحادثة.** هذا برنامج تدريب وليس تطبيق محادثة لسطح المكتب.",
          "**أنظمة التشغيل.** يعرض دليل التثبيت أوامر وحاويات بأسلوب لينكس دون قائمة بالأنظمة المدعومة.",
          "**واجهات متغيرة.** تُنهي ملاحظات الإصدار 0.21.0 دعم بعض المكونات وتعلن عن غيرها.",
          "**دون اختبار.** لم يشغّل PromptQuorum شيئاً، ولم نقيّم أرقام الأداء التي تنشرها NVIDIA."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "الرخصة",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "الأداة": "[DeepSpeed](/ar/power-local-llm/deepspeed-review)",
            "المنصات": "Linux / Windows",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "مكتبة تستدعيها من حلقة PyTorch الخاصة بك، مع وحدات NVIDIA وAMD"
          },
          {
            "الأداة": "[Colossal-AI](/ar/power-local-llm/colossalai-review)",
            "المنصات": "Linux",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "نظام تدريب متوازٍ على لينكس بمكوناته الخاصة"
          },
          {
            "الأداة": "[Axolotl](/ar/power-local-llm/axolotl-review)",
            "المنصات": "macOS / Windows / Linux",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "ضبط دقيق من ملف YAML بإعداد أقل لتكييف نموذج"
          }
        ],
        "note": "تختلف الأدوات في نطاقها، ولم تُختبر أي منها مقابل Megatron-LM."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Megatron-LM هو نفسه Megatron Core؟",
            "a": "لا. Core هي المكتبة، وMegatron-LM مجموعة السكربتات المرجعية التي تستخدمها."
          },
          {
            "q": "ما وحدات GPU المطلوبة لصيغة FP8؟",
            "a": "يذكر [دليل التثبيت](https://docs.nvidia.com/megatron/install) معماريات NVIDIA Hopper أو Ada أو Blackwell."
          },
          {
            "q": "ما صيغة بيانات التدريب؟",
            "a": "أسطر JSONL بحقل text يحولها tools/preprocess_data.py إلى ملفات .bin و.idx ([البدء السريع](https://docs.nvidia.com/megatron/quickstart))."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Megatron-LM الفرق التي تدرب النماذج على عدة وحدات NVIDIA وتستطيع العمل قريباً من الشيفرة. أما تكييف نموذج موجود فأداة ضبط قائمة على الإعدادات طريق أقصر."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[البدء السريع من NVIDIA](https://docs.nvidia.com/megatron/quickstart)",
          "[دليل التثبيت](https://docs.nvidia.com/megatron/install)",
          "[المستودع وREADME](https://github.com/NVIDIA/Megatron-LM)",
          "[ملف الترخيص](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[الإصدار core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[DeepSpeed](/ar/power-local-llm/deepspeed-review) — مكتبة تدريب لحلقتك الخاصة",
          "[Colossal-AI](/ar/power-local-llm/colossalai-review) — نظام التدريب المتوازي"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Megatron-LM 安装：pip 只装核心库",
    "seoTitle": "Megatron-LM 安装：pip 只装核心库",
    "intro": "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart) 是 NVIDIA 的开源框架，用于在 GPU 上训练和后训练 Transformer 模型。本评测基于 NVIDIA 文档、代码仓库、许可证文件和版本说明。",
    "metaDescription": "Megatron-LM 评测：pip 安装的是 Megatron Core，训练脚本需要另行克隆代码仓库。本页整理 Python 版本、GPU 要求、许可证条款以及可以考虑的替代工具。",
    "twitterDescription": "pip 只给你 Megatron Core，训练脚本需要克隆仓库。要求、许可证与替代方案。",
    "audience": "适合在多张 NVIDIA GPU 上做模型预训练或后训练的机器学习工程师和研究人员。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Megatron-LM 评测",
    "targetKeywords": [
      "Megatron-LM 评测",
      "Megatron-LM 安装",
      "megatron-core pip",
      "Megatron Core 要求",
      "Megatron-LM 许可证",
      "Megatron-LM 快速上手",
      "Megatron-LM 替代"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Megatron-LM 是建立在 Megatron Core 之上的一套训练脚本，后者是 NVIDIA 用于在大量 GPU 上训练大型 Transformer 的库。** **安装 megatron-core 软件包得到的是库；示例和脚本需要克隆代码仓库。**",
    "quickAnswerTop": {
      "zh": {
        "question": "只有一张显卡能试用 Megatron-LM 吗？",
        "answer": "官方示例默认更多硬件。NVIDIA 的[快速上手](https://docs.nvidia.com/megatron/quickstart)从双 GPU 的最小循环开始，LLaMA-3 8B 示例使用八张 GPU。",
        "bullets": [
          "需要 Python 3.12 及以上、PyTorch 2.6.0 及以上。",
          "推荐 NVIDIA Turing 及以上架构。",
          "数据需预处理成 .bin 和 .idx 文件。"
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
        "label": "安装 Megatron-LM 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Megatron-LM 是什么？",
        "anchor": "what-is-megatron-lm"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源确认的功能",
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
        "label": "局限与未能核实的内容",
        "anchor": "limits"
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
            "text": "Megatron-LM 是 NVIDIA 用于在大量 GPU 上训练大语言模型的开源代码。"
          },
          {
            "type": "plain-terms",
            "text": "它把模型和训练任务分到多张显卡上，面向训练模型的人，而不只是运行模型的人。"
          }
        ],
        "items": [
          "两部分：Megatron Core（库）与 Megatron-LM（参考脚本）。",
          "并行方式：张量、流水线、数据、专家和上下文并行。",
          "精度：FP16、BF16、FP8、FP4；FP8 需要 Hopper、Ada 或 Blackwell。",
          "版本：Megatron Core 0.21.0（2026年12月17日）；代码最后更新于2026年12月25日。",
          "许可证：NVIDIA 的 BSD 式条款加第三方许可证。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于下列来源（2026年12月25日查阅）。PromptQuorum 未安装也未测试 Megatron-LM。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Megatron-LM 之前",
        "content": "**开始前先确认 Python 版本、GPU 数量和许可证文件。**",
        "items": [
          "快速上手没有说明的： [安装指南](https://docs.nvidia.com/megatron/install)要求 Python 3.12 及以上，并提醒从源码构建会占用大量内存，可用 MAX_JOBS 限制。",
          "已知限制： [快速上手](https://docs.nvidia.com/megatron/quickstart)给出的是多 GPU 命令，我们在该页面没有找到单 GPU 教程。",
          "注意： README 徽章写的是 Apache，而[许可证文件](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)开头是 NVIDIA 的三条款 BSD 式声明，并为第三方代码附加 Apache、MIT 和 BSD 条款。",
          "替代方案： 想保留自己的训练循环可选 [DeepSpeed](/zh/power-local-llm/deepspeed-review)，用配置文件微调可选 [Axolotl](/zh/power-local-llm/axolotl-review)。",
          "本页补充的内容： 把软件包与仓库的区别、硬件要求和许可证集中在一处。"
        ],
        "note": "查阅日期：2026年12月25日。PromptQuorum 未安装也未测试 Megatron-LM。"
      },
      "overview": {
        "id": "what-is-megatron-lm",
        "title": "Megatron-LM 是什么？",
        "content": [
          "**Megatron Core 为自定义训练框架提供 Transformer 组件和并行策略。** Megatron-LM 是配套的参考实现，带有预配置的训练脚本，NVIDIA 称其适合研究团队和学习分布式训练。",
          "据 [README](https://github.com/NVIDIA/Megatron-LM)，用于在 Hugging Face 与 Megatron 格式间转换检查点的 [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge) 正并入同一仓库。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Megatron-LM 免费：库用 pip 或 uv 安装，脚本通过克隆仓库获取，也可使用 NVIDIA 的 NGC 容器。**"
        ],
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "安装",
            "详情": "`uv pip install megatron-core`；脚本：`git clone https://github.com/NVIDIA/Megatron-LM.git`（见[安装](https://docs.nvidia.com/megatron/install)）"
          },
          {
            "项目": "官方网站",
            "详情": "[docs.nvidia.com/megatron](https://docs.nvidia.com/megatron/quickstart)"
          },
          {
            "项目": "源代码",
            "详情": "[NVIDIA/Megatron-LM](https://github.com/NVIDIA/Megatron-LM)"
          },
          {
            "项目": "版本",
            "详情": "[Megatron Core 0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)，2026年12月17日"
          },
          {
            "项目": "最后更新",
            "详情": "2026年12月25日（代码提交）"
          },
          {
            "项目": "隐私政策",
            "详情": "[NVIDIA 隐私政策](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/)（全公司适用）"
          }
        ],
        "note": "指南称构建开发扩展会编译 CUDA 内核，可能超过 20 分钟；NGC 容器中已预先编译好。"
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "items": [
          "**并行。** 张量、流水线、数据、专家和上下文并行。",
          "**混合专家。** 路由和专家并行功能包含在库中。",
          "**数据。** 预处理脚本把 JSONL 文本转成二进制训练文件。",
          "**检查点。** 分布式检查点可保存、加载和重新切分。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**训练在你启动它的 GPU 上运行。** 可选的训练扩展包含在线实验追踪工具 Weights & Biases：如果向它记录日志，运行数据会发送到该服务。",
          "我们没有检查网络流量。NVIDIA 隐私政策适用于整个公司，不能代替对自身训练环境的数据审查。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**拥有多 GPU NVIDIA 服务器或集群的团队。**",
          "**研究并行与大模型训练的人员。**",
          "**想把 Megatron Core 当库使用的框架开发者。**"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "局限与未能核实的内容",
        "items": [
          "**运行聊天模型。** 这是训练软件，不是桌面聊天应用。",
          "**操作系统。** 安装指南给出的是 Linux 风格的命令和容器，但没有列出支持的系统。",
          "**接口在变化。** 0.21.0 版本说明弃用了部分组件并预告更多弃用。",
          "**未经测试。** PromptQuorum 没有运行任何代码，NVIDIA 公布的性能数字未作评估。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "工具",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[DeepSpeed](/zh/power-local-llm/deepspeed-review)",
            "平台": "Linux / Windows",
            "许可证": "Apache-2.0",
            "主要区别": "在自己的 PyTorch 循环中调用的库；支持 NVIDIA 与 AMD GPU"
          },
          {
            "工具": "[Colossal-AI](/zh/power-local-llm/colossalai-review)",
            "平台": "Linux",
            "许可证": "Apache-2.0",
            "主要区别": "带自有并行组件的 Linux 并行训练系统"
          },
          {
            "工具": "[Axolotl](/zh/power-local-llm/axolotl-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "用 YAML 文件微调，改造模型时准备工作更少"
          }
        ],
        "note": "各工具范围不同，均未与 Megatron-LM 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Megatron-LM 和 Megatron Core 一样吗？",
            "a": "不一样。Core 是库，Megatron-LM 是使用它的一套参考脚本。"
          },
          {
            "q": "FP8 需要什么 GPU？",
            "a": "[安装指南](https://docs.nvidia.com/megatron/install)列出 NVIDIA Hopper、Ada 或 Blackwell。"
          },
          {
            "q": "训练数据要什么格式？",
            "a": "带 text 字段的 JSONL，用 tools/preprocess_data.py 转成 .bin 和 .idx 文件（见[快速上手](https://docs.nvidia.com/megatron/quickstart)）。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Megatron-LM 适合在多张 NVIDIA GPU 上训练模型、能直接处理代码的团队。如果只是改造现有模型，配置文件类微调工具更直接。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[NVIDIA 快速上手](https://docs.nvidia.com/megatron/quickstart)",
          "[安装指南](https://docs.nvidia.com/megatron/install)",
          "[代码仓库与 README](https://github.com/NVIDIA/Megatron-LM)",
          "[许可证文件](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[版本 core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[DeepSpeed](/zh/power-local-llm/deepspeed-review) — 适配自有循环的训练库",
          "[Colossal-AI](/zh/power-local-llm/colossalai-review) — 并行训练系统"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Megatron-LM 설치: pip은 핵심 라이브러리만",
    "seoTitle": "Megatron-LM 설치: pip은 핵심 라이브러리만",
    "intro": "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart)은 GPU에서 Transformer 모델을 학습하고 후속 학습하는 NVIDIA의 오픈소스 프레임워크입니다. 이 리뷰는 NVIDIA 문서, 저장소, 라이선스 파일, 릴리스 노트를 바탕으로 합니다.",
    "metaDescription": "Megatron-LM 리뷰: pip은 Megatron Core를 설치하며 학습 스크립트는 저장소를 복제해야 합니다. 요구 사항, 라이선스, 대안을 정리했습니다.",
    "twitterDescription": "pip으로는 Megatron Core만 설치됩니다. 학습 스크립트는 저장소 복제가 필요합니다. 요구 사항과 라이선스.",
    "audience": "여러 NVIDIA GPU에서 모델을 사전 학습하거나 후속 학습하는 ML 엔지니어와 연구자에게 맞습니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Megatron-LM 리뷰",
    "targetKeywords": [
      "Megatron-LM 리뷰",
      "Megatron-LM 설치",
      "megatron-core pip",
      "Megatron Core 요구 사항",
      "Megatron-LM 라이선스",
      "Megatron-LM 빠른 시작",
      "Megatron-LM 대안"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Megatron-LM은 많은 GPU에서 대형 Transformer를 학습하는 NVIDIA 라이브러리 Megatron Core 위에 만든 학습 스크립트 모음입니다.** **megatron-core 패키지로는 라이브러리를 얻으며, 예제와 스크립트는 저장소를 복제해야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "그래픽카드 한 장으로 Megatron-LM을 써 볼 수 있습니까?",
        "answer": "공식 예제는 더 많은 장치를 전제합니다. NVIDIA의 [빠른 시작](https://docs.nvidia.com/megatron/quickstart)은 GPU 2개 최소 루프로 시작하고 LLaMA-3 8B 예제는 8개에서 실행합니다.",
        "bullets": [
          "Python 3.12 이상, PyTorch 2.6.0 이상이 필요합니다.",
          "권장 하드웨어는 NVIDIA Turing 이상입니다.",
          "데이터는 .bin, .idx 파일로 전처리합니다."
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
        "label": "Megatron-LM 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "Megatron-LM란 무엇인가요?",
        "anchor": "what-is-megatron-lm"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "누구에게 적합한가",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 확인하지 못한 사항",
        "anchor": "limits"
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
            "text": "Megatron-LM은 대규모 언어 모델을 여러 GPU에서 학습하는 NVIDIA의 오픈소스 코드입니다."
          },
          {
            "type": "plain-terms",
            "text": "모델과 학습 작업을 여러 그래픽카드에 나눕니다. 모델을 실행만 하는 사람이 아니라 학습하는 사람을 위한 것입니다."
          }
        ],
        "items": [
          "두 부분: Megatron Core(라이브러리)와 Megatron-LM(참조 스크립트).",
          "병렬 방식: 텐서, 파이프라인, 데이터, 전문가, 컨텍스트.",
          "정밀도: FP16, BF16, FP8, FP4. FP8은 Hopper, Ada, Blackwell이 필요합니다.",
          "버전: Megatron Core 0.21.0(2026년 12월 17일), 마지막 코드 갱신은 2026년 12월 25일입니다.",
          "라이선스: NVIDIA의 BSD 방식 조항과 서드파티 라이선스."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 확인한 아래 출처를 바탕으로 합니다. PromptQuorum은 Megatron-LM를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Megatron-LM 설치 전 확인 사항",
        "content": "**시작하기 전에 Python 버전, GPU 개수, 라이선스 파일을 확인하십시오.**",
        "items": [
          "빠른 시작에 나오지 않는 점: [설치 가이드](https://docs.nvidia.com/megatron/install)는 Python 3.12 이상을 요구하며 소스 빌드가 메모리를 많이 쓸 수 있다고 경고합니다. MAX_JOBS로 제한합니다.",
          "알려진 제한: [빠른 시작](https://docs.nvidia.com/megatron/quickstart)의 명령은 다중 GPU용이며 해당 페이지에서 단일 GPU 안내는 찾지 못했습니다.",
          "주의할 점: README 배지는 Apache라고 표시하지만 [라이선스 파일](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)은 NVIDIA의 3조항 BSD 방식 고지로 시작하고 서드파티 코드에 Apache, MIT, BSD 조항을 덧붙입니다.",
          "대안: 자체 학습 루프를 유지하려면 [DeepSpeed](/ko/power-local-llm/deepspeed-review), 설정 파일로 미세 조정하려면 [Axolotl](/ko/power-local-llm/axolotl-review).",
          "이 페이지가 더하는 내용: 패키지와 저장소의 차이, 하드웨어 요구, 라이선스를 한곳에 모았습니다."
        ],
        "note": "확인일: 2026년 12월 25일. PromptQuorum은 Megatron-LM를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-megatron-lm",
        "title": "Megatron-LM란 무엇인가요?",
        "content": [
          "**Megatron Core는 맞춤형 학습 프레임워크를 위한 Transformer 구성 요소와 병렬화 전략을 제공합니다.** Megatron-LM은 사전 구성된 학습 스크립트를 갖춘 참조 예제로, NVIDIA는 연구팀과 분산 학습 입문에 적합하다고 안내합니다.",
          "Hugging Face와 Megatron 형식 사이에서 체크포인트를 변환하는 [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge)는 [README](https://github.com/NVIDIA/Megatron-LM)에 따르면 같은 저장소로 통합됩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**Megatron-LM은 무료입니다. 라이브러리는 pip 또는 uv로 설치하고 스크립트는 저장소를 복제하거나 NVIDIA NGC 컨테이너를 씁니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "설치",
            "내용": "`uv pip install megatron-core`, 스크립트: `git clone https://github.com/NVIDIA/Megatron-LM.git`([설치](https://docs.nvidia.com/megatron/install) 참고)"
          },
          {
            "항목": "웹사이트",
            "내용": "[docs.nvidia.com/megatron](https://docs.nvidia.com/megatron/quickstart)"
          },
          {
            "항목": "소스 코드",
            "내용": "[NVIDIA/Megatron-LM](https://github.com/NVIDIA/Megatron-LM)"
          },
          {
            "항목": "버전",
            "내용": "[Megatron Core 0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0), 2026년 12월 17일"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 25일(코드 커밋)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[NVIDIA 개인정보 처리방침](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/)(회사 공통)"
          }
        ],
        "note": "가이드에 따르면 개발용 추가 구성 빌드는 CUDA 커널을 컴파일하며 20분 이상 걸릴 수 있습니다. NGC 컨테이너에는 미리 빌드되어 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "items": [
          "**병렬화.** 텐서, 파이프라인, 데이터, 전문가, 컨텍스트 병렬.",
          "**전문가 혼합.** 라우팅과 전문가 병렬 기능이 라이브러리에 포함됩니다.",
          "**데이터.** 전처리 스크립트가 JSONL 텍스트를 학습용 바이너리로 바꿉니다.",
          "**체크포인트.** 분산 체크포인트를 저장, 불러오기, 재분할할 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**학습은 실행한 GPU에서 이루어집니다.** 선택형 학습 추가 구성에는 온라인 실험 추적 도구 Weights & Biases가 포함되며, 여기에 기록하면 실행 데이터가 해당 서비스로 전송됩니다.",
          "네트워크 트래픽은 조사하지 않았습니다. NVIDIA 개인정보 처리방침은 회사 전체에 적용되며 자체 학습 환경의 데이터 검토를 대신하지 않습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 적합한가",
        "items": [
          "**여러 GPU를 갖춘 NVIDIA 서버나 클러스터를 운영하는 팀.**",
          "**병렬화와 대형 모델 학습 연구자.**",
          "**Megatron Core를 라이브러리로 쓰려는 프레임워크 개발자.**"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 확인하지 못한 사항",
        "items": [
          "**채팅 실행.** 학습 소프트웨어이며 데스크톱 채팅 앱이 아닙니다.",
          "**운영체제.** 설치 가이드는 Linux 방식 명령과 컨테이너를 보여 주지만 지원 운영체제 목록은 없습니다.",
          "**변하는 인터페이스.** 0.21.0 릴리스 노트는 일부 구성 요소를 사용 중단 대상으로 하고 추가를 예고합니다.",
          "**미테스트.** PromptQuorum은 아무것도 실행하지 않았으며 NVIDIA가 공개한 성능 수치는 평가하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[DeepSpeed](/ko/power-local-llm/deepspeed-review)",
            "플랫폼": "Linux / Windows",
            "라이선스": "Apache-2.0",
            "주요 차이": "자체 PyTorch 루프에서 호출하는 라이브러리, NVIDIA·AMD GPU"
          },
          {
            "도구": "[Colossal-AI](/ko/power-local-llm/colossalai-review)",
            "플랫폼": "Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "자체 병렬화 구성 요소를 갖춘 Linux 병렬 학습 시스템"
          },
          {
            "도구": "[Axolotl](/ko/power-local-llm/axolotl-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "YAML로 미세 조정, 모델 적응에 준비가 덜 필요함"
          }
        ],
        "note": "도구마다 범위가 다르며 Megatron-LM과 비교 테스트한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Megatron-LM과 Megatron Core는 같습니까?",
            "a": "아닙니다. Core는 라이브러리이고 Megatron-LM은 이를 사용하는 참조 스크립트 모음입니다."
          },
          {
            "q": "FP8에는 어떤 GPU가 필요합니까?",
            "a": "[설치 가이드](https://docs.nvidia.com/megatron/install)는 NVIDIA Hopper, Ada, Blackwell을 명시합니다."
          },
          {
            "q": "학습 데이터 형식은?",
            "a": "text 필드가 있는 JSONL을 tools/preprocess_data.py로 .bin, .idx 파일로 변환합니다([빠른 시작](https://docs.nvidia.com/megatron/quickstart))."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Megatron-LM은 여러 NVIDIA GPU에서 모델을 학습하고 코드 가까이에서 작업할 수 있는 팀에 맞습니다. 기존 모델을 조정하기만 한다면 설정 기반 미세 조정 도구가 더 빠른 길입니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[NVIDIA 빠른 시작](https://docs.nvidia.com/megatron/quickstart)",
          "[설치 가이드](https://docs.nvidia.com/megatron/install)",
          "[저장소와 README](https://github.com/NVIDIA/Megatron-LM)",
          "[라이선스 파일](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[릴리스 core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[DeepSpeed](/ko/power-local-llm/deepspeed-review) — 자체 루프용 학습 라이브러리",
          "[Colossal-AI](/ko/power-local-llm/colossalai-review) — 병렬 학습 시스템"
        ]
      }
    }
  },
}
