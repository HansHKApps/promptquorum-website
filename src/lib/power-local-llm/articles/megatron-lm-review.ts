// Megatron-LM review
// Slug: megatron-lm-review
// Sources read 2026-12-25 (no hands-on testing): https://docs.nvidia.com/megatron/quickstart, https://docs.nvidia.com/megatron/install, https://github.com/NVIDIA/Megatron-LM, https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE, https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0
// No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    originalSource: "https://docs.nvidia.com/megatron/quickstart",
    nugget: {
      angle: "five kinds of parallelism for LLM training",
      fact: "NVIDIA documents tensor, pipeline, data, expert and context parallelism in Megatron Core.",
      sourceUrl: "https://github.com/NVIDIA/Megatron-LM",
      readDate: "2027-01-01"
    },
    theme: "Productivity & Knowledge Tools",
    title: "Megatron-LM Review: 5 Ways to Split LLM Training on GPUs",
    seoTitle: "Megatron-LM Review: 5 Ways to Split LLM Training on GPUs",
    intro: "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart) is NVIDIA’s open-source framework for training and post-training transformer models on GPUs. This review is based on NVIDIA’s documentation, the repository, its licence file and the release notes.",
    metaDescription: "Megatron-LM review: NVIDIA combines tensor, pipeline, data, expert and context parallelism. Setup steps, GPU needs, licence and alternatives.",
    twitterDescription: "Five kinds of parallelism for training large models, per NVIDIA. Setup, GPU needs, licence and alternatives.",
    audience: "Machine-learning engineers and researchers who pretrain or post-train models on several NVIDIA GPUs.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Megatron-LM review",
    targetKeywords: [
      "Megatron-LM review",
      "Megatron-LM install",
      "megatron-core pip",
      "Megatron Core requirements",
      "Megatron-LM license",
      "Megatron-LM quickstart",
      "Megatron-LM alternatives"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Megatron-LM’s strength, as NVIDIA describes it, is that one library can split model training five ways: tensor, pipeline, data, expert and context parallel.** It is a set of training scripts built on Megatron Core, for teams that train large transformer models on many GPUs. Installing the megatron-core package gives you the library; for the examples and scripts you clone the repository.",
    quickAnswerTop: {
      en: {
        question: "Can I try Megatron-LM before using a large cluster?",
        answer: "Yes: NVIDIA’s [quickstart](https://docs.nvidia.com/megatron/quickstart) opens with a minimal training loop on mock data on two GPUs. For larger runs, the same library offers five kinds of parallelism.",
        bullets: [
          "Python 3.12 or newer and PyTorch 2.6.0 or newer.",
          "NVIDIA Turing or later is the recommended hardware.",
          "Data must be preprocessed into .bin and .idx files."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Megatron-LM",
        anchor: "before-you-install"
      },
      {
        label: "What Is Megatron-LM?",
        anchor: "what-is-megatron-lm"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Setup Steps",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Models and Examples",
        anchor: "local-models"
      },
      {
        label: "Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "Limits",
        anchor: "limits"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Megatron-LM is NVIDIA’s open-source code for training large language models across many GPUs."
          },
          {
            type: "plain-terms",
            text: "It splits a model and its training work over several graphics cards, for people who train models and do not just run them."
          }
        ],
        items: [
          "Two parts: Megatron Core (library) and Megatron-LM (reference scripts).",
          "Parallelism: tensor, pipeline, data, expert and context parallel.",
          "Precision: FP16, BF16, FP8 and FP4; FP8 needs Hopper, Ada or Blackwell.",
          "Version: Megatron Core 0.21.0 of 17 December 2026; last code update 1 January 2027.",
          "License: BSD-style NVIDIA terms plus third-party licences."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested Megatron-LM. This review rests on NVIDIA’s documentation, the repository, its licence file and the release notes."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Megatron-LM",
        content: "**Check the Python version, the GPU count and the licence file before you start.**",
        items: [
          "What a quick start does not show: The [installation guide](https://docs.nvidia.com/megatron/install) asks for Python 3.12 or newer, and warns that building from source can use a lot of memory; MAX_JOBS limits it.",
          "Known limit: The [quickstart](https://docs.nvidia.com/megatron/quickstart) shows multi-GPU commands; we found no single-GPU walkthrough on that page.",
          "Be careful: The README badge reads Apache, while the [licence file](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE) opens with a three-clause BSD-style NVIDIA notice and adds Apache, MIT and BSD terms for third-party code.",
          "Alternatives: [DeepSpeed](/power-local-llm/deepspeed-review) if you want to keep your own training loop, or [Axolotl](/power-local-llm/axolotl-review) for fine-tuning from a configuration file."
        ]
      },
      overview: {
        id: "what-is-megatron-lm",
        title: "What Is Megatron-LM?",
        content: [
          "**Megatron Core supplies transformer building blocks and parallelism strategies for custom training frameworks.** Megatron-LM is the reference example around it, with pre-configured training scripts, which NVIDIA suggests for research teams and for learning distributed training.",
          "[Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge), which converts checkpoints between Hugging Face and Megatron formats, is being folded into the same repository according to the [README](https://github.com/NVIDIA/Megatron-LM)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Megatron-LM is free; install the library with pip or uv, clone the repository for the scripts, or use an NVIDIA NGC container.**"
        ],
        columns: [
          "Item",
          "Details"
        ],
        rows: [
          {
            Item: "Install",
            Details: "`uv pip install megatron-core`; scripts: `git clone https://github.com/NVIDIA/Megatron-LM.git` (see [installation](https://docs.nvidia.com/megatron/install))"
          },
          {
            Item: "Website",
            Details: "[docs.nvidia.com/megatron](https://docs.nvidia.com/megatron/quickstart)"
          },
          {
            Item: "Source code",
            Details: "[NVIDIA/Megatron-LM](https://github.com/NVIDIA/Megatron-LM)"
          },
          {
            Item: "Version",
            Details: "[Megatron Core 0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0), 17 December 2026"
          },
          {
            Item: "Last update",
            Details: "1 January 2027 (code commit)"
          },
          {
            Item: "Privacy policy",
            Details: "[NVIDIA privacy policy](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/) (company-wide)"
          }
        ],
        note: "The guide says building the development extras compiles CUDA kernels and can take more than 20 minutes; the NGC container ships them pre-built."
      },
      setup: {
        id: "setup",
        title: "Setup Steps",
        content: [
          "**The order follows NVIDIA’s installation guide and quickstart.**"
        ],
        numberedItems: [
          "Install Python 3.12 or newer, PyTorch 2.6.0 or newer, a matching CUDA Toolkit and the uv package installer.",
          "Install the library with `uv pip install megatron-core`.",
          "For scripts and examples, clone the repository: `git clone https://github.com/NVIDIA/Megatron-LM.git`.",
          "Check the setup on two GPUs: `torchrun --nproc_per_node=2 examples/run_simple_mcore_train_loop.py`.",
          "For your own data, write JSONL lines with a text field and convert them with tools/preprocess_data.py."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**NVIDIA recommends GPUs of the Turing generation or later.**"
        ],
        items: [
          "**FP8:** needs Hopper, Ada or Blackwell GPUs.",
          "**First check:** the minimal training loop runs on two GPUs.",
          "**Larger example:** the LLaMA-3 8B script with FP8 uses eight GPUs.",
          "**Software:** Python 3.12+, PyTorch 2.6.0+ and a CUDA Toolkit that fits your PyTorch and Transformer Engine builds."
        ],
        note: "Source: [installation guide](https://docs.nvidia.com/megatron/install) and [quickstart](https://docs.nvidia.com/megatron/quickstart)."
      },
      localModels: {
        id: "local-models",
        title: "Local Models and Examples",
        content: [
          "**Training runs on your own GPUs, and the repository ships example folders for several model families.**"
        ],
        items: [
          "**Example folders:** Llama, GPT-3, gpt-oss, Mixtral, Mamba, T5, BERT and multimodal models ([examples](https://github.com/NVIDIA/Megatron-LM/tree/main/examples)).",
          "**Hugging Face checkpoints:** [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge) converts between Hugging Face and Megatron formats."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        items: [
          "**Parallelism.** Tensor, pipeline, data, expert and context parallelism.",
          "**Mixture of experts.** Routing and expert-parallel features are part of the library.",
          "**Data.** A preprocessing script turns JSONL text into binary training files.",
          "**Checkpoints.** Distributed checkpoints can be saved, loaded and resharded."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Smoke test.** Run the two-GPU training loop with mock data to confirm the environment works.",
          "**LLaMA-3 8B.** `./examples/llama/train_llama3_8b_h100_fp8.sh` shows tensor parallelism with FP8 on eight GPUs.",
          "**Your own text.** `python tools/preprocess_data.py --input data.jsonl --output-prefix processed_data --tokenizer-type HuggingFaceTokenizer --tokenizer-model /path/to/tokenizer.model --workers 8 --append-eod` writes the .bin and .idx files."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Running out of memory while building from source.** The [installation guide](https://docs.nvidia.com/megatron/install) says to limit compiler jobs, for example with MAX_JOBS=4.",
          "**Installing the dev extras without build dependencies.** They need torch installed first and the --no-build-isolation flag.",
          "**Combining lts and dev extras.** The guide says they are mutually exclusive.",
          "**Installs failing inside the NGC container.** The image sets PIP_CONSTRAINT; starting the container with `-e PIP_CONSTRAINT=` unsets it."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Training runs on the GPUs you launch it on.** The optional training extras include Weights & Biases, an online experiment tracker: if you log to it, run data goes to that service.",
          "The NVIDIA privacy policy is company-wide and does not replace a data review of your own training setup."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Teams with multi-GPU NVIDIA servers or clusters.**",
          "**Researchers** studying parallelism and large-model training.",
          "**Framework builders** who want Megatron Core as a library."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limits",
        items: [
          "**Running a chat model.** This is training software, not a desktop chat app.",
          "**Operating systems.** The installation guide shows Linux-style commands and containers but lists no supported operating systems.",
          "**Changing interfaces.** The 0.21.0 release notes deprecate some components and announce more."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        rows: [
          {
            App: "[DeepSpeed](/power-local-llm/deepspeed-review)",
            Platforms: "Linux / Windows",
            License: "Apache-2.0",
            "Key difference": "Library you call from your own PyTorch loop; NVIDIA and AMD GPUs"
          },
          {
            App: "[Colossal-AI](/power-local-llm/colossalai-review)",
            Platforms: "Linux",
            License: "Apache-2.0",
            "Key difference": "Parallel training system for Linux with its own parallelism components"
          },
          {
            App: "[Axolotl](/power-local-llm/axolotl-review)",
            Platforms: "macOS / Windows / Linux",
            License: "Apache-2.0",
            "Key difference": "Fine-tuning from a YAML file, less setup for adapting a model"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Megatron-LM the same as Megatron Core?",
            a: "No. Core is the library; Megatron-LM is the reference set of scripts that uses it."
          },
          {
            q: "Which GPUs do I need for FP8?",
            a: "The [installation guide](https://docs.nvidia.com/megatron/install) names NVIDIA Hopper, Ada or Blackwell."
          },
          {
            q: "What format does training data need?",
            a: "JSONL lines with a text field, converted by tools/preprocess_data.py into .bin and .idx files ([quickstart](https://docs.nvidia.com/megatron/quickstart))."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Megatron-LM is for teams that train models on multiple NVIDIA GPUs and can work close to the code. If you only want to adapt an existing model, a configuration-based fine-tuning tool is the shorter route."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[NVIDIA quickstart](https://docs.nvidia.com/megatron/quickstart)",
          "[Installation guide](https://docs.nvidia.com/megatron/install)",
          "[Repository and README](https://github.com/NVIDIA/Megatron-LM)",
          "[Licence file](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[Release core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[DeepSpeed](/power-local-llm/deepspeed-review) — training library for your own loop",
          "[Colossal-AI](/power-local-llm/colossalai-review) — parallel training system"
        ]
      }
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Megatron-LM Review: 5 Wege, LLM-Training zu verteilen",
    seoTitle: "Megatron-LM Review: 5 Wege, LLM-Training zu verteilen",
    intro: "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart) ist NVIDIAs Open-Source-Framework für Training und Nachtraining von Transformer-Modellen auf GPUs. Grundlage dieser Rezension sind NVIDIAs Dokumentation, das Repository, die Lizenzdatei und die Release Notes.",
    metaDescription: "Megatron-LM Review: NVIDIA vereint Tensor-, Pipeline-, Daten-, Experten- und Kontextparallelität. Einrichtung, GPU-Bedarf, Lizenz, Alternativen.",
    twitterDescription: "Fünf Arten der Parallelität für das Training großer Modelle, laut NVIDIA. Einrichtung, GPU-Bedarf, Lizenz, Alternativen.",
    audience: "Für ML-Ingenieure und Forschende, die Modelle auf mehreren NVIDIA-GPUs vor- oder nachtrainieren.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Megatron-LM Rezension",
    targetKeywords: [
      "Megatron-LM Rezension",
      "Megatron-LM installieren",
      "megatron-core pip",
      "Megatron Core Voraussetzungen",
      "Megatron-LM Lizenz",
      "Megatron-LM Quickstart",
      "Megatron-LM Alternativen"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Die Stärke von Megatron-LM, wie NVIDIA sie beschreibt: Eine Bibliothek verteilt das Modelltraining auf fünf Arten – Tensor-, Pipeline-, Daten-, Experten- und Kontextparallelität.** Es ist eine Sammlung von Trainingsskripten auf Basis von Megatron Core für Teams, die große Transformer auf vielen GPUs trainieren. Das Paket megatron-core liefert die Bibliothek; für Beispiele und Skripte klonen Sie das Repository.",
    quickAnswerTop: {
      de: {
        question: "Kann ich Megatron-LM ausprobieren, bevor ich einen großen Cluster nutze?",
        answer: "Ja: Der [Quickstart](https://docs.nvidia.com/megatron/quickstart) von NVIDIA beginnt mit einer minimalen Trainingsschleife mit Testdaten auf zwei GPUs. Für größere Läufe bietet dieselbe Bibliothek fünf Arten der Parallelität.",
        bullets: [
          "Python ab 3.12 und PyTorch ab 2.6.0.",
          "Empfohlen ist NVIDIA Turing oder neuer.",
          "Daten müssen in .bin- und .idx-Dateien umgewandelt werden."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von Megatron-LM",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Megatron-LM?",
        anchor: "what-is-megatron-lm"
      },
      {
        label: "Bezug und Installation",
        anchor: "get-it"
      },
      {
        label: "Einrichtung Schritt für Schritt",
        anchor: "setup"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Lokale Modelle und Beispiele",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen es passt",
        anchor: "who-should-use"
      },
      {
        label: "Grenzen",
        anchor: "limits"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Megatron-LM ist NVIDIAs Open-Source-Code, um große Sprachmodelle auf vielen GPUs zu trainieren."
          },
          {
            type: "plain-terms",
            text: "Er verteilt Modell und Trainingsarbeit auf mehrere Grafikkarten und richtet sich an alle, die Modelle trainieren und nicht nur ausführen."
          }
        ],
        items: [
          "Zwei Teile: Megatron Core (Bibliothek) und Megatron-LM (Referenzskripte).",
          "Parallelität: Tensor, Pipeline, Daten, Experten und Kontext.",
          "Genauigkeit: FP16, BF16, FP8 und FP4; FP8 braucht Hopper, Ada oder Blackwell.",
          "Version: Megatron Core 0.21.0 vom 17. Dezember 2026; letzte Code-Änderung 1. Januar 2027.",
          "Lizenz: NVIDIA-Bedingungen im BSD-Stil plus Lizenzen Dritter."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat Megatron-LM nicht selbst getestet. Diese Rezension stützt sich auf NVIDIAs Dokumentation, das Repository, die Lizenzdatei und die Versionshinweise."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Megatron-LM",
        content: "**Prüfen Sie vor dem Start Python-Version, GPU-Anzahl und Lizenzdatei.**",
        items: [
          "Was der Schnellstart nicht zeigt: Die [Installationsanleitung](https://docs.nvidia.com/megatron/install) verlangt Python ab 3.12 und warnt, dass der Bau aus dem Quellcode viel Speicher braucht; MAX_JOBS begrenzt das.",
          "Bekannte Grenze: Der [Quickstart](https://docs.nvidia.com/megatron/quickstart) zeigt Befehle für mehrere GPUs; eine Anleitung für eine einzelne GPU fanden wir dort nicht.",
          "Zu beachten: Das README-Abzeichen nennt Apache, die [Lizenzdatei](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE) beginnt jedoch mit einem NVIDIA-Hinweis im Drei-Klausel-BSD-Stil und ergänzt Apache-, MIT- und BSD-Bedingungen für Fremdcode.",
          "Alternativen: [DeepSpeed](/de/power-local-llm/deepspeed-review), wenn Sie Ihre eigene Trainingsschleife behalten wollen, oder [Axolotl](/de/power-local-llm/axolotl-review) für Fine-Tuning per Konfigurationsdatei."
        ]
      },
      overview: {
        id: "what-is-megatron-lm",
        title: "Was ist Megatron-LM?",
        content: [
          "**Megatron Core liefert Transformer-Bausteine und Parallelisierungsstrategien für eigene Trainingsframeworks.** Megatron-LM ist das Referenzbeispiel dazu mit vorkonfigurierten Trainingsskripten, laut NVIDIA geeignet für Forschungsteams und zum Lernen von verteiltem Training.",
          "[Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge), das Checkpoints zwischen Hugging-Face- und Megatron-Format umwandelt, wird laut [README](https://github.com/NVIDIA/Megatron-LM) in dasselbe Repository eingegliedert."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezug und Installation",
        content: [
          "**Megatron-LM ist kostenlos; die Bibliothek kommt per pip oder uv, die Skripte per Repository-Klon, alternativ nutzen Sie einen NGC-Container von NVIDIA.**"
        ],
        columns: [
          "Punkt",
          "Details"
        ],
        rows: [
          {
            Punkt: "Installation",
            Details: "`uv pip install megatron-core`; Skripte: `git clone https://github.com/NVIDIA/Megatron-LM.git` (siehe [Installation](https://docs.nvidia.com/megatron/install))"
          },
          {
            Punkt: "Website",
            Details: "[docs.nvidia.com/megatron](https://docs.nvidia.com/megatron/quickstart)"
          },
          {
            Punkt: "Quellcode",
            Details: "[NVIDIA/Megatron-LM](https://github.com/NVIDIA/Megatron-LM)"
          },
          {
            Punkt: "Version",
            Details: "[Megatron Core 0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0), 17. Dezember 2026"
          },
          {
            Punkt: "Letzte Aktualisierung",
            Details: "1. Januar 2027 (Code-Commit)"
          },
          {
            Punkt: "Datenschutzerklärung",
            Details: "[NVIDIA-Datenschutzerklärung](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/) (unternehmensweit)"
          }
        ],
        note: "Laut Anleitung übersetzt der Bau der Entwicklungs-Extras CUDA-Kernel und kann über 20 Minuten dauern; der NGC-Container bringt sie fertig mit."
      },
      setup: {
        id: "setup",
        title: "Einrichtung Schritt für Schritt",
        content: [
          "**Die Reihenfolge folgt der Installationsanleitung und dem Quickstart von NVIDIA.**"
        ],
        numberedItems: [
          "Installieren Sie Python ab 3.12, PyTorch ab 2.6.0, ein passendes CUDA Toolkit und den Paketinstaller uv.",
          "Installieren Sie die Bibliothek mit `uv pip install megatron-core`.",
          "Für Skripte und Beispiele klonen Sie das Repository: `git clone https://github.com/NVIDIA/Megatron-LM.git`.",
          "Prüfen Sie die Umgebung auf zwei GPUs: `torchrun --nproc_per_node=2 examples/run_simple_mcore_train_loop.py`.",
          "Für eigene Daten legen Sie JSONL-Zeilen mit einem Textfeld an und wandeln sie mit tools/preprocess_data.py um."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardwareanforderungen",
        content: [
          "**NVIDIA empfiehlt GPUs der Turing-Generation oder neuer.**"
        ],
        items: [
          "**FP8:** braucht Hopper-, Ada- oder Blackwell-GPUs.",
          "**Erster Test:** Die minimale Trainingsschleife läuft auf zwei GPUs.",
          "**Größeres Beispiel:** Das LLaMA-3-8B-Skript mit FP8 nutzt acht GPUs.",
          "**Software:** Python 3.12+, PyTorch 2.6.0+ und ein CUDA Toolkit, das zu Ihren PyTorch- und Transformer-Engine-Builds passt."
        ],
        note: "Quellen: [Installationsanleitung](https://docs.nvidia.com/megatron/install) und [Quickstart](https://docs.nvidia.com/megatron/quickstart)."
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle und Beispiele",
        content: [
          "**Das Training läuft auf Ihren eigenen GPUs, und das Repository enthält Beispielordner für mehrere Modellfamilien.**"
        ],
        items: [
          "**Beispielordner:** Llama, GPT-3, gpt-oss, Mixtral, Mamba, T5, BERT und multimodale Modelle ([Beispiele](https://github.com/NVIDIA/Megatron-LM/tree/main/examples)).",
          "**Hugging-Face-Checkpoints:** [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge) konvertiert zwischen Hugging-Face- und Megatron-Format."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        items: [
          "**Parallelität.** Tensor-, Pipeline-, Daten-, Experten- und Kontextparallelität.",
          "**Mixture-of-Experts.** Routing- und Expertenparallel-Funktionen gehören zur Bibliothek.",
          "**Daten.** Ein Vorverarbeitungsskript wandelt JSONL-Text in binäre Trainingsdateien um.",
          "**Checkpoints.** Verteilte Checkpoints lassen sich speichern, laden und neu aufteilen."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Funktionsprobe.** Starten Sie die Trainingsschleife mit Testdaten auf zwei GPUs, um die Umgebung zu prüfen.",
          "**LLaMA-3 8B.** `./examples/llama/train_llama3_8b_h100_fp8.sh` zeigt Tensorparallelität mit FP8 auf acht GPUs.",
          "**Eigene Texte.** `python tools/preprocess_data.py --input data.jsonl --output-prefix processed_data --tokenizer-type HuggingFaceTokenizer --tokenizer-model /path/to/tokenizer.model --workers 8 --append-eod` erzeugt die .bin- und .idx-Dateien."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Speichermangel beim Bau aus dem Quellcode.** Die [Installationsanleitung](https://docs.nvidia.com/megatron/install) rät, die Compiler-Jobs zu begrenzen, etwa mit MAX_JOBS=4.",
          "**Dev-Extras ohne Build-Abhängigkeiten installieren.** Sie brauchen vorab torch und die Option --no-build-isolation.",
          "**lts- und dev-Extras kombinieren.** Laut Anleitung schließen sie sich gegenseitig aus.",
          "**Fehlgeschlagene Installation im NGC-Container.** Das Image setzt PIP_CONSTRAINT; ein Start mit `-e PIP_CONSTRAINT=` hebt das auf."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Das Training läuft auf den GPUs, auf denen Sie es starten.** Die optionalen Trainings-Extras enthalten Weights & Biases, einen Online-Experimenttracker: Protokollieren Sie dorthin, gehen Laufdaten an diesen Dienst.",
          "Die unternehmensweite NVIDIA-Datenschutzerklärung ersetzt keine Datenprüfung Ihres eigenen Trainingsaufbaus."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es passt",
        items: [
          "**Teams mit NVIDIA-Servern mit mehreren GPUs oder Clustern.**",
          "**Forschende**, die Parallelisierung und das Training großer Modelle untersuchen.",
          "**Framework-Entwickler**, die Megatron Core als Bibliothek nutzen wollen."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Grenzen",
        items: [
          "**Chatmodelle ausführen.** Dies ist Trainingssoftware, keine Desktop-Chat-App.",
          "**Betriebssysteme.** Die Installationsanleitung zeigt Befehle und Container im Linux-Stil, listet aber keine unterstützten Systeme auf.",
          "**Schnittstellen im Wandel.** Die Release Notes zu 0.21.0 erklären einige Komponenten für veraltet und kündigen weitere an."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "Tool",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            Tool: "[DeepSpeed](/de/power-local-llm/deepspeed-review)",
            Plattformen: "Linux / Windows",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Bibliothek für die eigene PyTorch-Schleife; NVIDIA- und AMD-GPUs"
          },
          {
            Tool: "[Colossal-AI](/de/power-local-llm/colossalai-review)",
            Plattformen: "Linux",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "System für paralleles Training unter Linux mit eigenen Parallelisierungsbausteinen"
          },
          {
            Tool: "[Axolotl](/de/power-local-llm/axolotl-review)",
            Plattformen: "macOS / Windows / Linux",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Fine-Tuning per YAML-Datei, weniger Einrichtung beim Anpassen eines Modells"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist Megatron-LM dasselbe wie Megatron Core?",
            a: "Nein. Core ist die Bibliothek; Megatron-LM ist der Referenzsatz an Skripten, der sie nutzt."
          },
          {
            q: "Welche GPUs brauche ich für FP8?",
            a: "Die [Installationsanleitung](https://docs.nvidia.com/megatron/install) nennt NVIDIA Hopper, Ada oder Blackwell."
          },
          {
            q: "In welchem Format müssen Trainingsdaten vorliegen?",
            a: "JSONL-Zeilen mit einem Feld text, die tools/preprocess_data.py in .bin- und .idx-Dateien umwandelt ([Quickstart](https://docs.nvidia.com/megatron/quickstart))."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Megatron-LM richtet sich an Teams, die Modelle auf mehreren NVIDIA-GPUs trainieren und nah am Code arbeiten können. Wer nur ein vorhandenes Modell anpassen will, kommt mit einem konfigurationsbasierten Fine-Tuning-Werkzeug schneller ans Ziel."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[NVIDIA-Quickstart](https://docs.nvidia.com/megatron/quickstart)",
          "[Installationsanleitung](https://docs.nvidia.com/megatron/install)",
          "[Repository und README](https://github.com/NVIDIA/Megatron-LM)",
          "[Lizenzdatei](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[Release core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[DeepSpeed](/de/power-local-llm/deepspeed-review) — Trainingsbibliothek für die eigene Schleife",
          "[Colossal-AI](/de/power-local-llm/colossalai-review) — System für paralleles Training"
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Megatron-LM reseña: 5 formas de repartir el entrenamiento",
    seoTitle: "Megatron-LM reseña: 5 formas de repartir el entrenamiento",
    intro: "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart) es el framework de código abierto de NVIDIA para entrenar y postentrenar modelos transformer en GPU. Este análisis se basa en la documentación de NVIDIA, el repositorio, su archivo de licencia y las notas de versión.",
    metaDescription: "Reseña de Megatron-LM: NVIDIA combina paralelismo de tensor, pipeline, datos, expertos y contexto. Instalación, GPU, licencia y alternativas.",
    twitterDescription: "Cinco tipos de paralelismo para entrenar modelos grandes, según NVIDIA. Instalación, GPU, licencia y alternativas.",
    audience: "Ingenieros e investigadores de aprendizaje automático que preentrenan o ajustan modelos en varias GPU NVIDIA.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Megatron-LM análisis",
    targetKeywords: [
      "Megatron-LM análisis",
      "instalar Megatron-LM",
      "megatron-core pip",
      "requisitos de Megatron Core",
      "licencia de Megatron-LM",
      "guía rápida de Megatron-LM",
      "alternativas a Megatron-LM"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**El punto fuerte de Megatron-LM, tal como lo describe NVIDIA: una sola biblioteca reparte el entrenamiento de cinco formas, por tensor, pipeline, datos, expertos y contexto.** Es un conjunto de scripts de entrenamiento construido sobre Megatron Core, para equipos que entrenan grandes transformers en muchas GPU. El paquete megatron-core te da la biblioteca; para los ejemplos y scripts se clona el repositorio.",
    quickAnswerTop: {
      es: {
        question: "¿Puedo probar Megatron-LM antes de usar un clúster grande?",
        answer: "Sí: la [guía rápida](https://docs.nvidia.com/megatron/quickstart) de NVIDIA empieza con un bucle de entrenamiento mínimo con datos simulados en dos GPU. Después, la misma biblioteca ofrece cinco tipos de paralelismo para trabajos mayores.",
        bullets: [
          "Python 3.12 o posterior y PyTorch 2.6.0 o posterior.",
          "Se recomienda NVIDIA Turing o posterior.",
          "Los datos se preprocesan en archivos .bin e .idx."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Megatron-LM",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Megatron-LM?",
        anchor: "what-is-megatron-lm"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Instalación paso a paso",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Modelos locales y ejemplos",
        anchor: "local-models"
      },
      {
        label: "Funciones",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Límites",
        anchor: "limits"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Megatron-LM es el código abierto de NVIDIA para entrenar grandes modelos de lenguaje en muchas GPU."
          },
          {
            type: "plain-terms",
            text: "Reparte el modelo y el trabajo de entrenamiento entre varias tarjetas gráficas; está pensado para quien entrena modelos, no solo los usa."
          }
        ],
        items: [
          "Dos partes: Megatron Core (biblioteca) y Megatron-LM (scripts de referencia).",
          "Paralelismo: tensorial, de canalización, de datos, de expertos y de contexto.",
          "Precisión: FP16, BF16, FP8 y FP4; FP8 exige Hopper, Ada o Blackwell.",
          "Versión: Megatron Core 0.21.0 del 17 de diciembre de 2026; última actualización del código el 1 de enero de 2027.",
          "Licencia: términos de NVIDIA de tipo BSD más licencias de terceros."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado Megatron-LM en la práctica. Esta reseña se basa en la documentación de NVIDIA, el repositorio, su archivo de licencia y las notas de versión."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Megatron-LM",
        content: "**Comprueba la versión de Python, el número de GPU y el archivo de licencia antes de empezar.**",
        items: [
          "Lo que no muestra el inicio rápido: La [guía de instalación](https://docs.nvidia.com/megatron/install) pide Python 3.12 o posterior y avisa de que compilar desde el código puede consumir mucha memoria; MAX_JOBS lo limita.",
          "Límite conocido: La [guía rápida](https://docs.nvidia.com/megatron/quickstart) muestra órdenes para varias GPU; no encontramos allí un recorrido para una sola GPU.",
          "Atención: La insignia del README dice Apache, pero el [archivo de licencia](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE) empieza con un aviso de NVIDIA de tipo BSD de tres cláusulas y añade términos Apache, MIT y BSD para código de terceros.",
          "Alternativas: [DeepSpeed](/es/power-local-llm/deepspeed-review) si quieres conservar tu propio bucle de entrenamiento, o [Axolotl](/es/power-local-llm/axolotl-review) para ajustar desde un archivo de configuración."
        ]
      },
      overview: {
        id: "what-is-megatron-lm",
        title: "¿Qué es Megatron-LM?",
        content: [
          "**Megatron Core aporta bloques transformer y estrategias de paralelismo para frameworks de entrenamiento propios.** Megatron-LM es el ejemplo de referencia a su alrededor, con scripts preconfigurados que NVIDIA propone para equipos de investigación y para aprender entrenamiento distribuido.",
          "[Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge), que convierte puntos de control entre los formatos de Hugging Face y Megatron, se está integrando en el mismo repositorio según el [README](https://github.com/NVIDIA/Megatron-LM)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Megatron-LM es gratuito; la biblioteca se instala con pip o uv, los scripts se obtienen clonando el repositorio, o se usa un contenedor NGC de NVIDIA.**"
        ],
        columns: [
          "Elemento",
          "Detalles"
        ],
        rows: [
          {
            Elemento: "Instalación",
            Detalles: "`uv pip install megatron-core`; scripts: `git clone https://github.com/NVIDIA/Megatron-LM.git` (ver [instalación](https://docs.nvidia.com/megatron/install))"
          },
          {
            Elemento: "Sitio web",
            Detalles: "[docs.nvidia.com/megatron](https://docs.nvidia.com/megatron/quickstart)"
          },
          {
            Elemento: "Código fuente",
            Detalles: "[NVIDIA/Megatron-LM](https://github.com/NVIDIA/Megatron-LM)"
          },
          {
            Elemento: "Versión",
            Detalles: "[Megatron Core 0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0), 17 de diciembre de 2026"
          },
          {
            Elemento: "Última actualización",
            Detalles: "1 de enero de 2027 (commit de código)"
          },
          {
            Elemento: "Política de privacidad",
            Detalles: "[Política de privacidad de NVIDIA](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/) (de toda la empresa)"
          }
        ],
        note: "Según la guía, compilar los extras de desarrollo genera kernels CUDA y puede tardar más de 20 minutos; el contenedor NGC los trae ya compilados."
      },
      setup: {
        id: "setup",
        title: "Instalación paso a paso",
        content: [
          "**El orden sigue la guía de instalación y la guía rápida de NVIDIA.**"
        ],
        numberedItems: [
          "Instala Python 3.12 o posterior, PyTorch 2.6.0 o posterior, un CUDA Toolkit compatible y el instalador de paquetes uv.",
          "Instala la biblioteca con `uv pip install megatron-core`.",
          "Para scripts y ejemplos, clona el repositorio: `git clone https://github.com/NVIDIA/Megatron-LM.git`.",
          "Comprueba el entorno en dos GPU: `torchrun --nproc_per_node=2 examples/run_simple_mcore_train_loop.py`.",
          "Para tus datos, escribe líneas JSONL con un campo de texto y conviértelas con tools/preprocess_data.py."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**NVIDIA recomienda GPU de la generación Turing o posteriores.**"
        ],
        items: [
          "**FP8:** requiere GPU Hopper, Ada o Blackwell.",
          "**Primera prueba:** el bucle mínimo se ejecuta en dos GPU.",
          "**Ejemplo mayor:** el script de LLaMA-3 8B con FP8 usa ocho GPU.",
          "**Software:** Python 3.12+, PyTorch 2.6.0+ y un CUDA Toolkit compatible con tus versiones de PyTorch y Transformer Engine."
        ],
        note: "Fuentes: [guía de instalación](https://docs.nvidia.com/megatron/install) y [guía rápida](https://docs.nvidia.com/megatron/quickstart)."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales y ejemplos",
        content: [
          "**El entrenamiento corre en tus propias GPU y el repositorio trae carpetas de ejemplos para varias familias de modelos.**"
        ],
        items: [
          "**Carpetas de ejemplos:** Llama, GPT-3, gpt-oss, Mixtral, Mamba, T5, BERT y modelos multimodales ([ejemplos](https://github.com/NVIDIA/Megatron-LM/tree/main/examples)).",
          "**Checkpoints de Hugging Face:** [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge) convierte entre los formatos Hugging Face y Megatron."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        items: [
          "**Paralelismo.** Tensorial, de canalización, de datos, de expertos y de contexto.",
          "**Mezcla de expertos.** El enrutado y el paralelismo de expertos forman parte de la biblioteca.",
          "**Datos.** Un script convierte texto JSONL en archivos binarios de entrenamiento.",
          "**Checkpoints.** Los puntos de control distribuidos se guardan, cargan y redistribuyen."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Prueba inicial.** Ejecuta el bucle de entrenamiento con datos simulados en dos GPU para confirmar que el entorno funciona.",
          "**LLaMA-3 8B.** `./examples/llama/train_llama3_8b_h100_fp8.sh` muestra el paralelismo de tensor con FP8 en ocho GPU.",
          "**Tus propios textos.** `python tools/preprocess_data.py --input data.jsonl --output-prefix processed_data --tokenizer-type HuggingFaceTokenizer --tokenizer-model /path/to/tokenizer.model --workers 8 --append-eod` genera los archivos .bin e .idx."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Quedarse sin memoria al compilar desde el código.** La [guía de instalación](https://docs.nvidia.com/megatron/install) aconseja limitar los trabajos del compilador, por ejemplo con MAX_JOBS=4.",
          "**Instalar los extras dev sin las dependencias de compilación.** Necesitan torch instalado antes y la opción --no-build-isolation.",
          "**Combinar los extras lts y dev.** La guía indica que son excluyentes.",
          "**Instalaciones que fallan dentro del contenedor NGC.** La imagen define PIP_CONSTRAINT; arrancar con `-e PIP_CONSTRAINT=` lo desactiva."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El entrenamiento se ejecuta en las GPU donde lo lances.** Los extras opcionales incluyen Weights & Biases, un registrador de experimentos en línea: si registras en él, los datos de la ejecución van a ese servicio.",
          "La política de privacidad de NVIDIA es de toda la empresa y no sustituye una revisión de datos de tu instalación."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Equipos con servidores o clústeres NVIDIA con varias GPU.**",
          "**Investigadores** del paralelismo y del entrenamiento de modelos grandes.",
          "**Creadores de frameworks** que quieran Megatron Core como biblioteca."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Límites",
        items: [
          "**Ejecutar un chat.** Es software de entrenamiento, no una app de chat de escritorio.",
          "**Sistemas operativos.** La guía de instalación muestra órdenes y contenedores al estilo Linux, pero no lista sistemas admitidos.",
          "**Interfaces cambiantes.** Las notas de la 0.21.0 declaran obsoletos algunos componentes y anuncian más."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            Herramienta: "[DeepSpeed](/es/power-local-llm/deepspeed-review)",
            Plataformas: "Linux / Windows",
            Licencia: "Apache-2.0",
            "Diferencia clave": "Biblioteca que llamas desde tu bucle PyTorch; GPU NVIDIA y AMD"
          },
          {
            Herramienta: "[Colossal-AI](/es/power-local-llm/colossalai-review)",
            Plataformas: "Linux",
            Licencia: "Apache-2.0",
            "Diferencia clave": "Sistema de entrenamiento paralelo para Linux con componentes propios"
          },
          {
            Herramienta: "[Axolotl](/es/power-local-llm/axolotl-review)",
            Plataformas: "macOS / Windows / Linux",
            Licencia: "Apache-2.0",
            "Diferencia clave": "Ajuste fino desde un YAML, menos preparación para adaptar un modelo"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Megatron-LM es lo mismo que Megatron Core?",
            a: "No. Core es la biblioteca; Megatron-LM es el conjunto de scripts de referencia que la usa."
          },
          {
            q: "¿Qué GPU necesito para FP8?",
            a: "La [guía de instalación](https://docs.nvidia.com/megatron/install) cita NVIDIA Hopper, Ada o Blackwell."
          },
          {
            q: "¿Qué formato necesitan los datos?",
            a: "Líneas JSONL con un campo text, que tools/preprocess_data.py convierte en archivos .bin e .idx ([guía rápida](https://docs.nvidia.com/megatron/quickstart))."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Megatron-LM es para equipos que entrenan modelos en varias GPU NVIDIA y pueden trabajar cerca del código. Si solo quieres adaptar un modelo existente, una herramienta de ajuste por configuración es el camino corto."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Guía rápida de NVIDIA](https://docs.nvidia.com/megatron/quickstart)",
          "[Guía de instalación](https://docs.nvidia.com/megatron/install)",
          "[Repositorio y README](https://github.com/NVIDIA/Megatron-LM)",
          "[Archivo de licencia](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[Versión core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[DeepSpeed](/es/power-local-llm/deepspeed-review) — biblioteca para tu propio bucle",
          "[Colossal-AI](/es/power-local-llm/colossalai-review) — sistema de entrenamiento paralelo"
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Megatron-LM avis : 5 façons de répartir l’entraînement",
    seoTitle: "Megatron-LM avis : 5 façons de répartir l’entraînement",
    intro: "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart) est le framework open source de NVIDIA pour entraîner et post-entraîner des modèles transformer sur GPU. Cet avis s’appuie sur la documentation de NVIDIA, le dépôt, son fichier de licence et les notes de version.",
    metaDescription: "Avis Megatron-LM : NVIDIA combine parallélismes de tenseur, pipeline, données, experts et contexte. Installation, GPU, licence, alternatives.",
    twitterDescription: "Cinq types de parallélisme pour entraîner de grands modèles, selon NVIDIA. Installation, GPU, licence, alternatives.",
    audience: "Ingénieurs et chercheurs en apprentissage automatique qui pré-entraînent ou post-entraînent des modèles sur plusieurs GPU NVIDIA.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Megatron-LM avis",
    targetKeywords: [
      "Megatron-LM avis",
      "installer Megatron-LM",
      "megatron-core pip",
      "prérequis Megatron Core",
      "licence Megatron-LM",
      "démarrage rapide Megatron-LM",
      "alternatives à Megatron-LM"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**L’atout de Megatron-LM, tel que NVIDIA le décrit : une seule bibliothèque répartit l’entraînement de cinq façons, par tenseur, pipeline, données, experts et contexte.** C’est un ensemble de scripts d’entraînement bâti sur Megatron Core, pour les équipes qui entraînent de grands transformers sur de nombreux GPU. Le paquet megatron-core fournit la bibliothèque ; pour les exemples et scripts, on clone le dépôt.",
    quickAnswerTop: {
      fr: {
        question: "Peut-on essayer Megatron-LM avant d’utiliser un grand cluster ?",
        answer: "Oui : le [démarrage rapide](https://docs.nvidia.com/megatron/quickstart) de NVIDIA commence par une boucle d’entraînement minimale sur des données factices avec deux GPU. La même bibliothèque offre ensuite cinq types de parallélisme pour de plus gros calculs.",
        bullets: [
          "Python 3.12 ou plus et PyTorch 2.6.0 ou plus.",
          "NVIDIA Turing ou plus récent est recommandé.",
          "Les données sont prétraitées en fichiers .bin et .idx."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Megatron-LM",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Megatron-LM ?",
        anchor: "what-is-megatron-lm"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Installation pas à pas",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Modèles locaux et exemples",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Exemples d’usage",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui il s’adresse",
        anchor: "who-should-use"
      },
      {
        label: "Limites",
        anchor: "limits"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Megatron-LM est le code open source de NVIDIA pour entraîner de grands modèles de langage sur de nombreux GPU."
          },
          {
            type: "plain-terms",
            text: "Il répartit le modèle et l’entraînement sur plusieurs cartes graphiques, pour ceux qui entraînent des modèles et ne font pas que les utiliser."
          }
        ],
        items: [
          "Deux parties : Megatron Core (bibliothèque) et Megatron-LM (scripts de référence).",
          "Parallélisme : tenseurs, pipeline, données, experts et contexte.",
          "Précision : FP16, BF16, FP8 et FP4 ; FP8 exige Hopper, Ada ou Blackwell.",
          "Version : Megatron Core 0.21.0 du 17 décembre 2026 ; dernière mise à jour du code le 1er janvier 2027.",
          "Licence : conditions NVIDIA de type BSD et licences tierces."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas testé Megatron-LM en pratique. Cet avis s’appuie sur la documentation de NVIDIA, le dépôt, son fichier de licence et les notes de version."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Megatron-LM",
        content: "**Vérifiez la version de Python, le nombre de GPU et le fichier de licence avant de commencer.**",
        items: [
          "Ce que le démarrage rapide ne montre pas : Le [guide d’installation](https://docs.nvidia.com/megatron/install) demande Python 3.12 ou plus et prévient qu’une compilation depuis les sources peut consommer beaucoup de mémoire ; MAX_JOBS la limite.",
          "Limite connue : Le [démarrage rapide](https://docs.nvidia.com/megatron/quickstart) montre des commandes multi-GPU ; nous n’y avons pas trouvé de parcours pour un seul GPU.",
          "À surveiller : Le badge du README indique Apache, mais le [fichier de licence](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE) s’ouvre sur une mention NVIDIA de type BSD à trois clauses et ajoute des conditions Apache, MIT et BSD pour le code tiers.",
          "Alternatives : [DeepSpeed](/fr/power-local-llm/deepspeed-review) si vous voulez garder votre propre boucle d’entraînement, ou [Axolotl](/fr/power-local-llm/axolotl-review) pour affiner depuis un fichier de configuration."
        ]
      },
      overview: {
        id: "what-is-megatron-lm",
        title: "Qu’est-ce que Megatron-LM ?",
        content: [
          "**Megatron Core fournit des briques transformer et des stratégies de parallélisme pour des frameworks d’entraînement sur mesure.** Megatron-LM en est l’exemple de référence, avec des scripts préconfigurés que NVIDIA destine aux équipes de recherche et à l’apprentissage de l’entraînement distribué.",
          "[Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge), qui convertit les checkpoints entre les formats Hugging Face et Megatron, est intégré au même dépôt selon le [README](https://github.com/NVIDIA/Megatron-LM)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**Megatron-LM est gratuit ; la bibliothèque s’installe avec pip ou uv, les scripts via un clone du dépôt, ou par un conteneur NGC de NVIDIA.**"
        ],
        columns: [
          "Élément",
          "Détails"
        ],
        rows: [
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
            "Détails": "1er janvier 2027 (commit de code)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[Politique de confidentialité NVIDIA](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/) (toute l’entreprise)"
          }
        ],
        note: "Selon le guide, la compilation des extras de développement génère des noyaux CUDA et peut dépasser 20 minutes ; le conteneur NGC les fournit déjà compilés."
      },
      setup: {
        id: "setup",
        title: "Installation pas à pas",
        content: [
          "**L’ordre suit le guide d’installation et le démarrage rapide de NVIDIA.**"
        ],
        numberedItems: [
          "Installez Python 3.12 ou plus, PyTorch 2.6.0 ou plus, un CUDA Toolkit compatible et l’installateur de paquets uv.",
          "Installez la bibliothèque avec `uv pip install megatron-core`.",
          "Pour les scripts et exemples, clonez le dépôt : `git clone https://github.com/NVIDIA/Megatron-LM.git`.",
          "Vérifiez l’environnement sur deux GPU : `torchrun --nproc_per_node=2 examples/run_simple_mcore_train_loop.py`.",
          "Pour vos données, écrivez des lignes JSONL avec un champ texte et convertissez-les avec tools/preprocess_data.py."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**NVIDIA recommande des GPU de génération Turing ou plus récents.**"
        ],
        items: [
          "**FP8 :** exige des GPU Hopper, Ada ou Blackwell.",
          "**Premier essai :** la boucle minimale tourne sur deux GPU.",
          "**Exemple plus grand :** le script LLaMA-3 8B en FP8 utilise huit GPU.",
          "**Logiciel :** Python 3.12+, PyTorch 2.6.0+ et un CUDA Toolkit compatible avec vos versions de PyTorch et Transformer Engine."
        ],
        note: "Sources : [guide d’installation](https://docs.nvidia.com/megatron/install) et [démarrage rapide](https://docs.nvidia.com/megatron/quickstart)."
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux et exemples",
        content: [
          "**L’entraînement tourne sur vos propres GPU, et le dépôt contient des dossiers d’exemples pour plusieurs familles de modèles.**"
        ],
        items: [
          "**Dossiers d’exemples :** Llama, GPT-3, gpt-oss, Mixtral, Mamba, T5, BERT et modèles multimodaux ([exemples](https://github.com/NVIDIA/Megatron-LM/tree/main/examples)).",
          "**Points de contrôle Hugging Face :** [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge) convertit entre les formats Hugging Face et Megatron."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        items: [
          "**Parallélisme.** Tenseurs, pipeline, données, experts et contexte.",
          "**Mélange d’experts.** Le routage et le parallélisme d’experts font partie de la bibliothèque.",
          "**Données.** Un script convertit du texte JSONL en fichiers binaires d’entraînement.",
          "**Checkpoints.** Les points de reprise distribués se sauvegardent, se chargent et se redécoupent."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’usage",
        items: [
          "**Essai à blanc.** Lancez la boucle d’entraînement avec des données factices sur deux GPU pour vérifier l’environnement.",
          "**LLaMA-3 8B.** `./examples/llama/train_llama3_8b_h100_fp8.sh` montre le parallélisme de tenseur en FP8 sur huit GPU.",
          "**Vos propres textes.** `python tools/preprocess_data.py --input data.jsonl --output-prefix processed_data --tokenizer-type HuggingFaceTokenizer --tokenizer-model /path/to/tokenizer.model --workers 8 --append-eod` produit les fichiers .bin et .idx."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Manquer de mémoire en compilant depuis les sources.** Le [guide d’installation](https://docs.nvidia.com/megatron/install) conseille de limiter les tâches de compilation, par exemple avec MAX_JOBS=4.",
          "**Installer les extras dev sans les dépendances de build.** Il faut torch au préalable et l’option --no-build-isolation.",
          "**Combiner les extras lts et dev.** Le guide indique qu’ils s’excluent.",
          "**Installation en échec dans le conteneur NGC.** L’image définit PIP_CONSTRAINT ; démarrer avec `-e PIP_CONSTRAINT=` l’annule."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**L’entraînement tourne sur les GPU où vous le lancez.** Les extras facultatifs incluent Weights & Biases, un suivi d’expériences en ligne : si vous y journalisez, les données d’exécution partent vers ce service.",
          "La politique de confidentialité de NVIDIA vaut pour toute l’entreprise et ne remplace pas l’examen des données de votre installation."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Les équipes avec serveurs ou clusters NVIDIA à plusieurs GPU.**",
          "**Les chercheurs** sur le parallélisme et l’entraînement de grands modèles.",
          "**Les concepteurs de frameworks** qui veulent Megatron Core comme bibliothèque."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limites",
        items: [
          "**Faire tourner un chat.** C’est un logiciel d’entraînement, pas une application de discussion.",
          "**Systèmes d’exploitation.** Le guide d’installation montre des commandes et conteneurs de style Linux sans lister les systèmes pris en charge.",
          "**Interfaces mouvantes.** Les notes de la 0.21.0 déclarent obsolètes certains composants et en annoncent d’autres."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Outil",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Outil: "[DeepSpeed](/fr/power-local-llm/deepspeed-review)",
            Plateformes: "Linux / Windows",
            Licence: "Apache-2.0",
            "Différence principale": "Bibliothèque appelée depuis votre boucle PyTorch ; GPU NVIDIA et AMD"
          },
          {
            Outil: "[Colossal-AI](/fr/power-local-llm/colossalai-review)",
            Plateformes: "Linux",
            Licence: "Apache-2.0",
            "Différence principale": "Système d’entraînement parallèle sous Linux avec ses propres composants"
          },
          {
            Outil: "[Axolotl](/fr/power-local-llm/axolotl-review)",
            Plateformes: "macOS / Windows / Linux",
            Licence: "Apache-2.0",
            "Différence principale": "Fine-tuning depuis un YAML, moins de préparation pour adapter un modèle"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Megatron-LM et Megatron Core, est-ce pareil ?",
            a: "Non. Core est la bibliothèque ; Megatron-LM est le jeu de scripts de référence qui l’utilise."
          },
          {
            q: "Quels GPU faut-il pour FP8 ?",
            a: "Le [guide d’installation](https://docs.nvidia.com/megatron/install) cite NVIDIA Hopper, Ada ou Blackwell."
          },
          {
            q: "Quel format pour les données ?",
            a: "Des lignes JSONL avec un champ text, converties par tools/preprocess_data.py en fichiers .bin et .idx ([démarrage rapide](https://docs.nvidia.com/megatron/quickstart))."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Megatron-LM vise les équipes qui entraînent des modèles sur plusieurs GPU NVIDIA et savent travailler près du code. Pour simplement adapter un modèle existant, un outil de fine-tuning à configuration est plus direct."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Démarrage rapide NVIDIA](https://docs.nvidia.com/megatron/quickstart)",
          "[Guide d’installation](https://docs.nvidia.com/megatron/install)",
          "[Dépôt et README](https://github.com/NVIDIA/Megatron-LM)",
          "[Fichier de licence](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[Version core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[DeepSpeed](/fr/power-local-llm/deepspeed-review) — bibliothèque pour votre propre boucle",
          "[Colossal-AI](/fr/power-local-llm/colossalai-review) — système d’entraînement parallèle"
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Megatron-LMレビュー：LLM学習を5通りに分散",
    seoTitle: "Megatron-LMレビュー：LLM学習を5通りに分散",
    intro: "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart)は、GPUでTransformerモデルを学習・追加学習するためのNVIDIAのオープンソースフレームワークです。このレビューはNVIDIAのドキュメント、リポジトリ、ライセンスファイル、リリースノートに基づいています。",
    metaDescription: "Megatron-LMレビュー。NVIDIAはテンソル・パイプライン・データ・エキスパート・コンテキストの並列化に対応。導入手順、GPU要件、ライセンス、代替を解説します。",
    twitterDescription: "NVIDIAによれば、大規模モデル学習に5種類の並列化が使えます。導入手順、GPU要件、ライセンス、代替を解説します。",
    audience: "複数のNVIDIA GPUでモデルを事前学習・追加学習する機械学習エンジニアと研究者向けです。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Megatron-LM レビュー",
    targetKeywords: [
      "Megatron-LM レビュー",
      "Megatron-LM インストール",
      "megatron-core pip",
      "Megatron Core 要件",
      "Megatron-LM ライセンス",
      "Megatron-LM クイックスタート",
      "Megatron-LM 代替"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NVIDIAの説明するMegatron-LMの強みは、1つのライブラリでモデル学習をテンソル、パイプライン、データ、エキスパート、コンテキストの5通りに並列化できることです。** Megatron Core上の学習スクリプト集で、多数のGPUで大型Transformerを学習するチーム向けです。megatron-coreパッケージで入るのはライブラリで、サンプルとスクリプトはリポジトリをクローンして使います。",
    quickAnswerTop: {
      ja: {
        question: "大規模クラスタを使う前にMegatron-LMを試せますか？",
        answer: "はい。NVIDIAの[クイックスタート](https://docs.nvidia.com/megatron/quickstart)は、モックデータを使う最小の学習ループをGPU 2枚で実行するところから始まります。規模を広げる際は、同じライブラリの5種類の並列化が使えます。",
        bullets: [
          "Python 3.12以上とPyTorch 2.6.0以上が必要です。",
          "推奨はNVIDIA Turing世代以降です。",
          "データは.binと.idxファイルに前処理します。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "Megatron-LMをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Megatron-LMとは",
        anchor: "what-is-megatron-lm"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "セットアップ手順",
        anchor: "setup"
      },
      {
        label: "必要ハードウェア",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデルとサンプル",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "制限事項",
        anchor: "limits"
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "情報源",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Megatron-LMは、大規模言語モデルを多数のGPUで学習するためのNVIDIAのオープンソースコードです。"
          },
          {
            type: "plain-terms",
            text: "モデルと学習処理を複数のグラフィックカードに分けます。モデルを動かすだけでなく、学習する人向けです。"
          }
        ],
        items: [
          "2部構成：Megatron Core（ライブラリ）とMegatron-LM（参照スクリプト）。",
          "並列化：テンソル、パイプライン、データ、エキスパート、コンテキスト。",
          "精度：FP16、BF16、FP8、FP4。FP8はHopper、Ada、Blackwellが必要です。",
          "バージョン：Megatron Core 0.21.0（2026年12月17日）。コードの最終更新は2027年1月1日。",
          "ライセンス：NVIDIAのBSD系条項と第三者ライセンス。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはMegatron-LMを実機で検証していません。本レビューはNVIDIAの文書、リポジトリ、ライセンスファイル、リリースノートに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Megatron-LMをインストールする前に",
        content: "**始める前に、Pythonのバージョン、GPUの枚数、ライセンスファイルを確認してください。**",
        items: [
          "クイックスタートでは分からない点： [インストールガイド](https://docs.nvidia.com/megatron/install)はPython 3.12以上を求め、ソースからのビルドはメモリを多く使うと注意しています。MAX_JOBSで抑えられます。",
          "既知の制限： [クイックスタート](https://docs.nvidia.com/megatron/quickstart)のコマンドは複数GPU向けで、同ページに1GPUの手順は見つかりませんでした。",
          "注意点： READMEのバッジはApacheですが、[ライセンスファイル](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)はNVIDIAの3条項BSD系の表示で始まり、第三者コード向けにApache、MIT、BSDの条項を加えています。",
          "代替ツール： 自分の学習ループを保つなら[DeepSpeed](/ja/power-local-llm/deepspeed-review)、設定ファイルで追加学習するなら[Axolotl](/ja/power-local-llm/axolotl-review)。"
        ]
      },
      overview: {
        id: "what-is-megatron-lm",
        title: "Megatron-LMとは",
        content: [
          "**Megatron Coreは、独自の学習フレームワーク向けのTransformer部品と並列化方式を提供します。** Megatron-LMはその参照実装で、設定済みの学習スクリプトを備え、NVIDIAは研究チームや分散学習の習得に向くとしています。",
          "Hugging FaceとMegatronの形式間でチェックポイントを変換する[Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge)は、[README](https://github.com/NVIDIA/Megatron-LM)によると同じリポジトリに統合されます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Megatron-LMは無料です。ライブラリはpipかuvで入れ、スクリプトはクローンするか、NVIDIAのNGCコンテナを使います。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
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
            "内容": "2027年1月1日（コードのコミット）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[NVIDIAプライバシーポリシー](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/)（全社共通）"
          }
        ],
        note: "ガイドによると、開発用の追加機能のビルドはCUDAカーネルをコンパイルし、20分以上かかることがあります。NGCコンテナにはビルド済みで含まれます。"
      },
      setup: {
        id: "setup",
        title: "セットアップ手順",
        content: [
          "**順序はNVIDIAのインストールガイドとクイックスタートに従っています。**"
        ],
        numberedItems: [
          "Python 3.12以上、PyTorch 2.6.0以上、対応するCUDA Toolkit、パッケージインストーラーuvを入れます。",
          "`uv pip install megatron-core` でライブラリをインストールします。",
          "スクリプトとサンプルはリポジトリをクローンします：`git clone https://github.com/NVIDIA/Megatron-LM.git`。",
          "GPU 2枚で環境を確認します：`torchrun --nproc_per_node=2 examples/run_simple_mcore_train_loop.py`。",
          "自分のデータはtextフィールドを持つJSONL形式にし、tools/preprocess_data.pyで変換します。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "必要ハードウェア",
        content: [
          "**NVIDIAはTuring世代以降のGPUを推奨しています。**"
        ],
        items: [
          "**FP8：** Hopper、Ada、BlackwellのGPUが必要です。",
          "**最初の確認：** 最小の学習ループはGPU 2枚で動きます。",
          "**大きめの例：** FP8を使うLLaMA-3 8BのスクリプトはGPU 8枚を使います。",
          "**ソフトウェア：** Python 3.12以上、PyTorch 2.6.0以上、PyTorchとTransformer Engineのビルドに合うCUDA Toolkit。"
        ],
        note: "出典：[インストールガイド](https://docs.nvidia.com/megatron/install)と[クイックスタート](https://docs.nvidia.com/megatron/quickstart)。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルとサンプル",
        content: [
          "**学習は自分のGPU上で実行され、リポジトリには複数のモデル系列向けのサンプルフォルダがあります。**"
        ],
        items: [
          "**サンプルフォルダ：** Llama、GPT-3、gpt-oss、Mixtral、Mamba、T5、BERT、マルチモーダル（[サンプル](https://github.com/NVIDIA/Megatron-LM/tree/main/examples)）。",
          "**Hugging Faceのチェックポイント：** [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge)がHugging Face形式とMegatron形式を相互変換します。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        items: [
          "**並列化。** テンソル、パイプライン、データ、エキスパート、コンテキストの並列。",
          "**Mixture of Experts。** ルーティングとエキスパート並列の機能がライブラリに含まれます。",
          "**データ。** 前処理スクリプトがJSONLテキストを学習用バイナリに変換します。",
          "**チェックポイント。** 分散チェックポイントの保存、読み込み、再分割ができます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**動作確認。** モックデータの学習ループをGPU 2枚で実行し、環境が動くことを確かめます。",
          "**LLaMA-3 8B。** `./examples/llama/train_llama3_8b_h100_fp8.sh` はGPU 8枚でFP8のテンソル並列を示します。",
          "**自分のテキスト。** `python tools/preprocess_data.py --input data.jsonl --output-prefix processed_data --tokenizer-type HuggingFaceTokenizer --tokenizer-model /path/to/tokenizer.model --workers 8 --append-eod` で.binと.idxを作ります。日本語データでは、使うモデルのトークナイザーを指定します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**ソースからのビルドでメモリ不足になる。** [インストールガイド](https://docs.nvidia.com/megatron/install)はMAX_JOBS=4などでコンパイルの並列数を抑えるよう案内しています。",
          "**ビルド依存関係なしでdev追加構成を入れる。** 先にtorchを入れ、--no-build-isolationを付ける必要があります。",
          "**ltsとdevの追加構成を併用する。** ガイドでは排他とされています。",
          "**NGCコンテナ内でインストールに失敗する。** イメージはPIP_CONSTRAINTを設定しています。`-e PIP_CONSTRAINT=` を付けて起動すると解除されます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**学習は起動したGPU上で実行されます。** 任意の学習用追加機能にはオンラインの実験トラッカーWeights & Biasesが含まれ、記録先に使うと実行データが同サービスに送られます。",
          "NVIDIAのプライバシーポリシーは全社共通で、自分の学習環境のデータ確認の代わりにはなりません。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**複数GPUのNVIDIAサーバーやクラスタを持つチーム。**",
          "**並列化や大規模モデル学習の研究者。**",
          "**Megatron Coreをライブラリとして使いたいフレームワーク開発者。**"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "制限事項",
        items: [
          "**チャット利用。** 学習用ソフトで、デスクトップのチャットアプリではありません。",
          "**対応OS。** インストールガイドはLinux形式のコマンドとコンテナを示しますが、対応OSの一覧はありません。",
          "**仕様変更。** 0.21.0のリリースノートは一部の構成要素を非推奨とし、今後の追加も予告しています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "ツール",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        rows: [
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
        ]
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Megatron-LMとMegatron Coreは同じですか？",
            a: "いいえ。Coreはライブラリで、Megatron-LMはそれを使う参照スクリプト一式です。"
          },
          {
            q: "FP8に必要なGPUは？",
            a: "[インストールガイド](https://docs.nvidia.com/megatron/install)はNVIDIAのHopper、Ada、Blackwellを挙げています。"
          },
          {
            q: "学習データの形式は？",
            a: "textフィールドを持つJSONLを、tools/preprocess_data.pyで.binと.idxに変換します（[クイックスタート](https://docs.nvidia.com/megatron/quickstart)）。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Megatron-LMは、複数のNVIDIA GPUでモデルを学習し、コードに近いところで作業できるチーム向けです。既存モデルの調整だけなら、設定ファイル型の追加学習ツールの方が近道です。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[NVIDIAクイックスタート](https://docs.nvidia.com/megatron/quickstart)",
          "[インストールガイド](https://docs.nvidia.com/megatron/install)",
          "[リポジトリとREADME](https://github.com/NVIDIA/Megatron-LM)",
          "[ライセンスファイル](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[リリースcore_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[DeepSpeed](/ja/power-local-llm/deepspeed-review) — 自分のループ向け学習ライブラリ",
          "[Colossal-AI](/ja/power-local-llm/colossalai-review) — 並列学習システム"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Megatron-LM análise: 5 formas de dividir o treinamento",
    seoTitle: "Megatron-LM análise: 5 formas de dividir o treinamento",
    intro: "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart) é o framework de código aberto da NVIDIA para treinar e pós-treinar modelos transformer em GPUs. Esta análise se baseia na documentação da NVIDIA, no repositório, no arquivo de licença e nas notas de versão.",
    metaDescription: "Análise do Megatron-LM: a NVIDIA combina paralelismo de tensor, pipeline, dados, especialistas e contexto. Instalação, GPUs, licença e opções.",
    twitterDescription: "Cinco tipos de paralelismo para treinar modelos grandes, segundo a NVIDIA. Instalação, GPUs, licença e alternativas.",
    audience: "Engenheiros e pesquisadores de aprendizado de máquina que pré-treinam ou pós-treinam modelos em várias GPUs NVIDIA.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Megatron-LM análise",
    targetKeywords: [
      "Megatron-LM análise",
      "instalar Megatron-LM",
      "megatron-core pip",
      "requisitos do Megatron Core",
      "licença do Megatron-LM",
      "início rápido Megatron-LM",
      "alternativas ao Megatron-LM"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O ponto forte do Megatron-LM, como a NVIDIA o descreve: uma única biblioteca divide o treinamento de cinco formas, por tensor, pipeline, dados, especialistas e contexto.** É um conjunto de scripts de treinamento sobre o Megatron Core, para equipes que treinam grandes transformers em muitas GPUs. O pacote megatron-core entrega a biblioteca; para os exemplos e scripts, clona-se o repositório.",
    quickAnswerTop: {
      pt: {
        question: "Posso experimentar o Megatron-LM antes de usar um cluster grande?",
        answer: "Sim: o [início rápido](https://docs.nvidia.com/megatron/quickstart) da NVIDIA começa com um laço de treinamento mínimo com dados simulados em duas GPUs. Depois, a mesma biblioteca oferece cinco tipos de paralelismo para trabalhos maiores.",
        bullets: [
          "Python 3.12 ou mais recente e PyTorch 2.6.0 ou mais recente.",
          "O recomendado é NVIDIA Turing ou posterior.",
          "Os dados são pré-processados em arquivos .bin e .idx."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Megatron-LM",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Megatron-LM?",
        anchor: "what-is-megatron-lm"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Instalação passo a passo",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Modelos locais e exemplos",
        anchor: "local-models"
      },
      {
        label: "Recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "Limites",
        anchor: "limits"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Megatron-LM é o código aberto da NVIDIA para treinar grandes modelos de linguagem em muitas GPUs."
          },
          {
            type: "plain-terms",
            text: "Ele divide o modelo e o treinamento entre várias placas de vídeo, para quem treina modelos e não apenas os executa."
          }
        ],
        items: [
          "Duas partes: Megatron Core (biblioteca) e Megatron-LM (scripts de referência).",
          "Paralelismo: tensor, pipeline, dados, especialistas e contexto.",
          "Precisão: FP16, BF16, FP8 e FP4; FP8 exige Hopper, Ada ou Blackwell.",
          "Versão: Megatron Core 0.21.0 de 17 de dezembro de 2026; última atualização do código em 1º de janeiro de 2027.",
          "Licença: termos da NVIDIA no estilo BSD mais licenças de terceiros."
        ],
        callouts: [
          {
            type: "note",
            text: "O PromptQuorum não testou o Megatron-LM na prática. Esta análise se baseia na documentação da NVIDIA, no repositório, no arquivo de licença e nas notas de versão."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Megatron-LM",
        content: "**Confira a versão do Python, o número de GPUs e o arquivo de licença antes de começar.**",
        items: [
          "O que o início rápido não mostra: O [guia de instalação](https://docs.nvidia.com/megatron/install) pede Python 3.12 ou mais recente e avisa que compilar do código-fonte pode usar muita memória; MAX_JOBS limita isso.",
          "Limite conhecido: O [início rápido](https://docs.nvidia.com/megatron/quickstart) mostra comandos para várias GPUs; não encontramos ali um roteiro para uma só GPU.",
          "Atenção: O selo do README indica Apache, mas o [arquivo de licença](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE) começa com um aviso da NVIDIA no estilo BSD de três cláusulas e acrescenta termos Apache, MIT e BSD para código de terceiros.",
          "Alternativas: [DeepSpeed](/pt/power-local-llm/deepspeed-review) se quiser manter seu próprio laço de treinamento, ou [Axolotl](/pt/power-local-llm/axolotl-review) para ajuste por arquivo de configuração."
        ]
      },
      overview: {
        id: "what-is-megatron-lm",
        title: "O que é o Megatron-LM?",
        content: [
          "**O Megatron Core fornece blocos transformer e estratégias de paralelismo para frameworks de treinamento próprios.** O Megatron-LM é o exemplo de referência, com scripts pré-configurados que a NVIDIA indica para equipes de pesquisa e para aprender treinamento distribuído.",
          "O [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge), que converte checkpoints entre os formatos Hugging Face e Megatron, está sendo incorporado ao mesmo repositório segundo o [README](https://github.com/NVIDIA/Megatron-LM)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Megatron-LM é gratuito; a biblioteca vem por pip ou uv, os scripts por clone do repositório, ou usa-se um contêiner NGC da NVIDIA.**"
        ],
        columns: [
          "Item",
          "Detalhes"
        ],
        rows: [
          {
            Item: "Instalação",
            Detalhes: "`uv pip install megatron-core`; scripts: `git clone https://github.com/NVIDIA/Megatron-LM.git` (veja a [instalação](https://docs.nvidia.com/megatron/install))"
          },
          {
            Item: "Site",
            Detalhes: "[docs.nvidia.com/megatron](https://docs.nvidia.com/megatron/quickstart)"
          },
          {
            Item: "Código-fonte",
            Detalhes: "[NVIDIA/Megatron-LM](https://github.com/NVIDIA/Megatron-LM)"
          },
          {
            Item: "Versão",
            Detalhes: "[Megatron Core 0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0), 17 de dezembro de 2026"
          },
          {
            Item: "Última atualização",
            Detalhes: "1º de janeiro de 2027 (commit de código)"
          },
          {
            Item: "Política de privacidade",
            Detalhes: "[Política de privacidade da NVIDIA](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/) (de toda a empresa)"
          }
        ],
        note: "Segundo o guia, compilar os extras de desenvolvimento gera kernels CUDA e pode levar mais de 20 minutos; o contêiner NGC já os traz prontos."
      },
      setup: {
        id: "setup",
        title: "Instalação passo a passo",
        content: [
          "**A ordem segue o guia de instalação e o início rápido da NVIDIA.**"
        ],
        numberedItems: [
          "Instale Python 3.12 ou mais recente, PyTorch 2.6.0 ou mais recente, um CUDA Toolkit compatível e o instalador de pacotes uv.",
          "Instale a biblioteca com `uv pip install megatron-core`.",
          "Para scripts e exemplos, clone o repositório: `git clone https://github.com/NVIDIA/Megatron-LM.git`.",
          "Verifique o ambiente em duas GPUs: `torchrun --nproc_per_node=2 examples/run_simple_mcore_train_loop.py`.",
          "Para seus dados, escreva linhas JSONL com um campo de texto e converta com tools/preprocess_data.py."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**A NVIDIA recomenda GPUs da geração Turing ou mais novas.**"
        ],
        items: [
          "**FP8:** exige GPUs Hopper, Ada ou Blackwell.",
          "**Primeiro teste:** o laço mínimo roda em duas GPUs.",
          "**Exemplo maior:** o script do LLaMA-3 8B com FP8 usa oito GPUs.",
          "**Software:** Python 3.12+, PyTorch 2.6.0+ e um CUDA Toolkit compatível com suas versões de PyTorch e Transformer Engine."
        ],
        note: "Fontes: [guia de instalação](https://docs.nvidia.com/megatron/install) e [início rápido](https://docs.nvidia.com/megatron/quickstart)."
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais e exemplos",
        content: [
          "**O treinamento roda nas suas próprias GPUs, e o repositório traz pastas de exemplos para várias famílias de modelos.**"
        ],
        items: [
          "**Pastas de exemplos:** Llama, GPT-3, gpt-oss, Mixtral, Mamba, T5, BERT e modelos multimodais ([exemplos](https://github.com/NVIDIA/Megatron-LM/tree/main/examples)).",
          "**Checkpoints do Hugging Face:** o [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge) converte entre os formatos Hugging Face e Megatron."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        items: [
          "**Paralelismo.** Tensor, pipeline, dados, especialistas e contexto.",
          "**Mistura de especialistas.** Roteamento e paralelismo de especialistas fazem parte da biblioteca.",
          "**Dados.** Um script converte texto JSONL em arquivos binários de treinamento.",
          "**Checkpoints.** Checkpoints distribuídos podem ser salvos, carregados e redivididos."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Teste inicial.** Rode o laço de treinamento com dados simulados em duas GPUs para confirmar que o ambiente funciona.",
          "**LLaMA-3 8B.** `./examples/llama/train_llama3_8b_h100_fp8.sh` mostra o paralelismo de tensor com FP8 em oito GPUs.",
          "**Seus próprios textos.** `python tools/preprocess_data.py --input data.jsonl --output-prefix processed_data --tokenizer-type HuggingFaceTokenizer --tokenizer-model /path/to/tokenizer.model --workers 8 --append-eod` gera os arquivos .bin e .idx."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Ficar sem memória ao compilar do código-fonte.** O [guia de instalação](https://docs.nvidia.com/megatron/install) recomenda limitar as tarefas do compilador, por exemplo com MAX_JOBS=4.",
          "**Instalar os extras dev sem as dependências de build.** Eles precisam do torch instalado antes e da opção --no-build-isolation.",
          "**Combinar os extras lts e dev.** O guia diz que são mutuamente exclusivos.",
          "**Instalação falhando no contêiner NGC.** A imagem define PIP_CONSTRAINT; iniciar com `-e PIP_CONSTRAINT=` remove a restrição."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O treinamento roda nas GPUs onde você o inicia.** Os extras opcionais incluem o Weights & Biases, um rastreador de experimentos on-line: se você registrar nele, os dados da execução vão para esse serviço.",
          "A política de privacidade da NVIDIA vale para toda a empresa e não substitui uma revisão de dados do seu ambiente."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Equipes com servidores ou clusters NVIDIA com várias GPUs.**",
          "**Pesquisadores** de paralelismo e treinamento de modelos grandes.",
          "**Criadores de frameworks** que querem o Megatron Core como biblioteca."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limites",
        items: [
          "**Rodar um chat.** É software de treinamento, não um app de conversa para desktop.",
          "**Sistemas operacionais.** O guia de instalação mostra comandos e contêineres no estilo Linux, mas não lista sistemas suportados.",
          "**Interfaces em mudança.** As notas da 0.21.0 descontinuam alguns componentes e anunciam outros."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            Ferramenta: "[DeepSpeed](/pt/power-local-llm/deepspeed-review)",
            Plataformas: "Linux / Windows",
            "Licença": "Apache-2.0",
            "Principal diferença": "Biblioteca chamada no seu laço PyTorch; GPUs NVIDIA e AMD"
          },
          {
            Ferramenta: "[Colossal-AI](/pt/power-local-llm/colossalai-review)",
            Plataformas: "Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Sistema de treinamento paralelo em Linux com componentes próprios"
          },
          {
            Ferramenta: "[Axolotl](/pt/power-local-llm/axolotl-review)",
            Plataformas: "macOS / Windows / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Ajuste fino por YAML, com menos preparação para adaptar um modelo"
          }
        ]
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Megatron-LM e Megatron Core são a mesma coisa?",
            a: "Não. O Core é a biblioteca; o Megatron-LM é o conjunto de scripts de referência que a usa."
          },
          {
            q: "Que GPUs preciso para FP8?",
            a: "O [guia de instalação](https://docs.nvidia.com/megatron/install) cita NVIDIA Hopper, Ada ou Blackwell."
          },
          {
            q: "Que formato os dados precisam ter?",
            a: "Linhas JSONL com um campo text, convertidas por tools/preprocess_data.py em arquivos .bin e .idx ([início rápido](https://docs.nvidia.com/megatron/quickstart))."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Megatron-LM é para equipes que treinam modelos em várias GPUs NVIDIA e conseguem trabalhar perto do código. Para só adaptar um modelo existente, uma ferramenta de ajuste por configuração é o caminho mais curto."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Início rápido da NVIDIA](https://docs.nvidia.com/megatron/quickstart)",
          "[Guia de instalação](https://docs.nvidia.com/megatron/install)",
          "[Repositório e README](https://github.com/NVIDIA/Megatron-LM)",
          "[Arquivo de licença](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[Versão core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[DeepSpeed](/pt/power-local-llm/deepspeed-review) — biblioteca para o seu próprio laço",
          "[Colossal-AI](/pt/power-local-llm/colossalai-review) — sistema de treinamento paralelo"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "مراجعة Megatron-LM: خمس طرق لتوزيع تدريب النماذج",
    seoTitle: "مراجعة Megatron-LM: خمس طرق لتوزيع تدريب النماذج",
    intro: "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart) إطار مفتوح المصدر من NVIDIA لتدريب نماذج Transformer وتحسينها على وحدات GPU. تستند هذه المراجعة إلى وثائق NVIDIA والمستودع وملف الترخيص وملاحظات الإصدار.",
    metaDescription: "مراجعة Megatron-LM: تجمع NVIDIA توازي الموترات وخط المعالجة والبيانات والخبراء والسياق. خطوات الإعداد ومتطلبات GPU والترخيص والبدائل.",
    twitterDescription: "خمسة أنواع من التوازي لتدريب النماذج الكبيرة بحسب NVIDIA. الإعداد ومتطلبات GPU والترخيص والبدائل.",
    audience: "لمهندسي تعلم الآلة والباحثين الذين يدربون النماذج مسبقاً أو يحسنونها على عدة وحدات NVIDIA.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Megatron-LM مراجعة",
    targetKeywords: [
      "Megatron-LM مراجعة",
      "تثبيت Megatron-LM",
      "megatron-core pip",
      "متطلبات Megatron Core",
      "ترخيص Megatron-LM",
      "البدء السريع مع Megatron-LM",
      "بدائل Megatron-LM"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**نقطة قوة Megatron-LM كما تصفها NVIDIA: مكتبة واحدة توزّع تدريب النموذج بخمس طرق، هي توازي الموترات وخط المعالجة والبيانات والخبراء والسياق.** وهو مجموعة سكربتات تدريب مبنية على Megatron Core للفرق التي تدرّب نماذج Transformer كبيرة على وحدات GPU كثيرة. حزمة megatron-core تمنحك المكتبة، أما الأمثلة والسكربتات فتحتاج إلى استنساخ المستودع.",
    quickAnswerTop: {
      ar: {
        question: "هل يمكن تجربة Megatron-LM قبل استخدام عنقود كبير؟",
        answer: "نعم: يبدأ [دليل البدء السريع](https://docs.nvidia.com/megatron/quickstart) من NVIDIA بحلقة تدريب صغيرة على بيانات وهمية على وحدتين. وعند التوسع توفر المكتبة نفسها خمسة أنواع من التوازي.",
        bullets: [
          "Python 3.12 أو أحدث وPyTorch 2.6.0 أو أحدث.",
          "العتاد الموصى به NVIDIA Turing أو أحدث.",
          "تُعالج البيانات مسبقاً إلى ملفات .bin و.idx."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Megatron-LM",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Megatron-LM؟",
        anchor: "what-is-megatron-lm"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "خطوات الإعداد",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "النماذج المحلية والأمثلة",
        anchor: "local-models"
      },
      {
        label: "الميزات",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "مسار البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "الحدود",
        anchor: "limits"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Megatron-LM شيفرة NVIDIA مفتوحة المصدر لتدريب النماذج اللغوية الكبيرة على وحدات GPU كثيرة."
          },
          {
            type: "plain-terms",
            text: "يقسم النموذج وعمل التدريب على عدة بطاقات رسومية، وهو موجه لمن يدرب النماذج لا لمن يشغلها فقط."
          }
        ],
        items: [
          "جزآن: Megatron Core (المكتبة) وMegatron-LM (سكربتات مرجعية).",
          "التوازي: الموترات وخط المعالجة والبيانات والخبراء والسياق.",
          "الدقة: FP16 وBF16 وFP8 وFP4، ويتطلب FP8 معمارية Hopper أو Ada أو Blackwell.",
          "الإصدار: Megatron Core 0.21.0 بتاريخ 17 ديسمبر 2026، وآخر تحديث للشيفرة في 1 يناير 2027.",
          "الرخصة: شروط NVIDIA بأسلوب BSD إضافة إلى رخص أطراف ثالثة."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum أداة Megatron-LM عمليًا. تستند هذه المراجعة إلى توثيق NVIDIA والمستودع وملف الترخيص وملاحظات الإصدار."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Megatron-LM",
        content: "**تحقق من إصدار Python وعدد وحدات GPU وملف الترخيص قبل أن تبدأ.**",
        items: [
          "ما لا يظهره دليل البدء السريع: يطلب [دليل التثبيت](https://docs.nvidia.com/megatron/install) إصدار Python 3.12 أو أحدث، ويحذر من أن البناء من المصدر قد يستهلك ذاكرة كبيرة، ويحدّ MAX_JOBS من ذلك.",
          "قيد معروف: يعرض [دليل البدء السريع](https://docs.nvidia.com/megatron/quickstart) أوامر لعدة وحدات GPU، ولم نجد في تلك الصفحة مساراً لوحدة واحدة.",
          "انتبه: تشير شارة README إلى Apache، بينما يبدأ [ملف الترخيص](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE) بإشعار من NVIDIA بأسلوب BSD ذي الثلاثة بنود ويضيف شروط Apache وMIT وBSD لشيفرة الأطراف الثالثة.",
          "البدائل: [DeepSpeed](/ar/power-local-llm/deepspeed-review) إن أردت الإبقاء على حلقة التدريب الخاصة بك، أو [Axolotl](/ar/power-local-llm/axolotl-review) للضبط الدقيق من ملف إعداد."
        ]
      },
      overview: {
        id: "what-is-megatron-lm",
        title: "ما هو Megatron-LM؟",
        content: [
          "**يوفر Megatron Core لبنات Transformer واستراتيجيات توازٍ لأطر التدريب المخصصة.** أما Megatron-LM فهو المثال المرجعي المبني عليه بسكربتات تدريب جاهزة، وتقترحه NVIDIA لفرق البحث ولتعلم التدريب الموزع.",
          "يُدمج [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge)، الذي يحوّل نقاط الحفظ بين صيغتي Hugging Face وMegatron، في المستودع نفسه بحسب [README](https://github.com/NVIDIA/Megatron-LM)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**Megatron-LM مجاني، تُثبت المكتبة عبر pip أو uv، وتُجلب السكربتات باستنساخ المستودع، أو تُستخدم حاوية NGC من NVIDIA.**"
        ],
        columns: [
          "البند",
          "التفاصيل"
        ],
        rows: [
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
            "التفاصيل": "1 يناير 2027 (إيداع في الشيفرة)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[سياسة خصوصية NVIDIA](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/) (على مستوى الشركة)"
          }
        ],
        note: "وفق الدليل، يترجم بناء إضافات التطوير أنوية CUDA وقد يستغرق أكثر من 20 دقيقة، وتأتي حاوية NGC بها جاهزة."
      },
      setup: {
        id: "setup",
        title: "خطوات الإعداد",
        content: [
          "**الترتيب يتبع دليل التثبيت ودليل البدء السريع من NVIDIA.**"
        ],
        numberedItems: [
          "ثبّت Python 3.12 أو أحدث وPyTorch 2.6.0 أو أحدث وCUDA Toolkit متوافقًا ومثبّت الحزم uv.",
          "ثبّت المكتبة بالأمر `uv pip install megatron-core`.",
          "للسكربتات والأمثلة استنسخ المستودع: `git clone https://github.com/NVIDIA/Megatron-LM.git`.",
          "تحقق من البيئة على وحدتي GPU: `torchrun --nproc_per_node=2 examples/run_simple_mcore_train_loop.py`.",
          "لبياناتك الخاصة اكتب أسطر JSONL بحقل text وحوّلها بالأداة tools/preprocess_data.py."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**توصي NVIDIA بوحدات GPU من جيل Turing أو أحدث.**"
        ],
        items: [
          "**FP8:** يتطلب وحدات Hopper أو Ada أو Blackwell.",
          "**الفحص الأول:** تعمل حلقة التدريب الصغيرة على وحدتي GPU.",
          "**مثال أكبر:** سكربت LLaMA-3 8B مع FP8 يستخدم ثماني وحدات.",
          "**البرمجيات:** Python 3.12 أو أحدث وPyTorch 2.6.0 أو أحدث وCUDA Toolkit متوافق مع إصدارَي PyTorch وTransformer Engine لديك."
        ],
        note: "المصادر: [دليل التثبيت](https://docs.nvidia.com/megatron/install) و[دليل البدء السريع](https://docs.nvidia.com/megatron/quickstart)."
      },
      localModels: {
        id: "local-models",
        title: "النماذج المحلية والأمثلة",
        content: [
          "**يجري التدريب على وحدات GPU لديك، ويحوي المستودع مجلدات أمثلة لعدة عائلات من النماذج.**"
        ],
        items: [
          "**مجلدات الأمثلة:** Llama وGPT-3 وgpt-oss وMixtral وMamba وT5 وBERT والنماذج متعددة الوسائط ([الأمثلة](https://github.com/NVIDIA/Megatron-LM/tree/main/examples)).",
          "**نقاط تحقق Hugging Face:** تحوّل [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge) بين صيغتي Hugging Face وMegatron."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        items: [
          "**التوازي.** الموترات وخط المعالجة والبيانات والخبراء والسياق.",
          "**خليط الخبراء.** ميزات التوجيه وتوازي الخبراء جزء من المكتبة.",
          "**البيانات.** سكربت يحوّل نص JSONL إلى ملفات تدريب ثنائية.",
          "**نقاط الحفظ.** يمكن حفظ نقاط الحفظ الموزعة وتحميلها وإعادة تقسيمها."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**فحص البيئة.** شغّل حلقة التدريب ببيانات وهمية على وحدتي GPU للتأكد من أن البيئة تعمل.",
          "**LLaMA-3 8B.** يوضح `./examples/llama/train_llama3_8b_h100_fp8.sh` توازي الموترات مع FP8 على ثماني وحدات.",
          "**نصوصك الخاصة.** ينتج الأمر `python tools/preprocess_data.py --input data.jsonl --output-prefix processed_data --tokenizer-type HuggingFaceTokenizer --tokenizer-model /path/to/tokenizer.model --workers 8 --append-eod` ملفي .bin و.idx."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**نفاد الذاكرة عند البناء من المصدر.** ينصح [دليل التثبيت](https://docs.nvidia.com/megatron/install) بتقليل مهام المترجم، مثلًا MAX_JOBS=4.",
          "**تثبيت إضافات dev دون تبعيات البناء.** تحتاج إلى torch أولًا وإلى الخيار --no-build-isolation.",
          "**الجمع بين إضافتي lts وdev.** يذكر الدليل أنهما لا تجتمعان.",
          "**فشل التثبيت داخل حاوية NGC.** تضبط الصورة المتغير PIP_CONSTRAINT، ويلغيه تشغيل الحاوية بالخيار `-e PIP_CONSTRAINT=`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "مسار البيانات والخصوصية",
        content: [
          "**يجري التدريب على وحدات GPU التي تشغله عليها.** تتضمن إضافات التدريب الاختيارية أداة Weights & Biases لتتبع التجارب عبر الإنترنت، وإذا سجلت فيها انتقلت بيانات التشغيل إلى تلك الخدمة.",
          "سياسة خصوصية NVIDIA تشمل الشركة كلها ولا تغني عن مراجعة بيانات بيئة التدريب لديك."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**الفرق التي لديها خوادم أو عناقيد NVIDIA متعددة الوحدات.**",
          "**الباحثون** في التوازي وتدريب النماذج الكبيرة.",
          "**مطورو الأطر** الذين يريدون Megatron Core كمكتبة."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "الحدود",
        items: [
          "**تشغيل المحادثة.** هذا برنامج تدريب وليس تطبيق محادثة لسطح المكتب.",
          "**أنظمة التشغيل.** يعرض دليل التثبيت أوامر وحاويات بأسلوب لينكس دون قائمة بالأنظمة المدعومة.",
          "**واجهات متغيرة.** تُنهي ملاحظات الإصدار 0.21.0 دعم بعض المكونات وتعلن عن غيرها."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "الأداة",
          "المنصات",
          "الرخصة",
          "الفرق الأساسي"
        ],
        rows: [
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
        ]
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Megatron-LM هو نفسه Megatron Core؟",
            a: "لا. Core هي المكتبة، وMegatron-LM مجموعة السكربتات المرجعية التي تستخدمها."
          },
          {
            q: "ما وحدات GPU المطلوبة لصيغة FP8؟",
            a: "يذكر [دليل التثبيت](https://docs.nvidia.com/megatron/install) معماريات NVIDIA Hopper أو Ada أو Blackwell."
          },
          {
            q: "ما صيغة بيانات التدريب؟",
            a: "أسطر JSONL بحقل text يحولها tools/preprocess_data.py إلى ملفات .bin و.idx ([البدء السريع](https://docs.nvidia.com/megatron/quickstart))."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Megatron-LM الفرق التي تدرب النماذج على عدة وحدات NVIDIA وتستطيع العمل قريباً من الشيفرة. أما تكييف نموذج موجود فأداة ضبط قائمة على الإعدادات طريق أقصر."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[البدء السريع من NVIDIA](https://docs.nvidia.com/megatron/quickstart)",
          "[دليل التثبيت](https://docs.nvidia.com/megatron/install)",
          "[المستودع وREADME](https://github.com/NVIDIA/Megatron-LM)",
          "[ملف الترخيص](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[الإصدار core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[DeepSpeed](/ar/power-local-llm/deepspeed-review) — مكتبة تدريب لحلقتك الخاصة",
          "[Colossal-AI](/ar/power-local-llm/colossalai-review) — نظام التدريب المتوازي"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Megatron-LM 评测：五种方式拆分大模型训练",
    seoTitle: "Megatron-LM 评测：五种方式拆分大模型训练",
    intro: "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart) 是 NVIDIA 的开源框架，用于在 GPU 上训练和后训练 Transformer 模型。本评测基于 NVIDIA 文档、代码仓库、许可证文件和版本说明。",
    metaDescription: "Megatron-LM 评测：NVIDIA 提供张量、流水线、数据、专家和上下文并行。本文介绍安装步骤、GPU 要求、本地模型支持、许可证和替代方案。",
    twitterDescription: "据 NVIDIA 介绍，大模型训练可用五种并行方式。含安装步骤、GPU 要求、许可证和替代方案。",
    audience: "适合在多张 NVIDIA GPU 上做模型预训练或后训练的机器学习工程师和研究人员。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Megatron-LM 评测",
    targetKeywords: [
      "Megatron-LM 评测",
      "Megatron-LM 安装",
      "megatron-core pip",
      "Megatron Core 要求",
      "Megatron-LM 许可证",
      "Megatron-LM 快速上手",
      "Megatron-LM 替代"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**按 NVIDIA 的说明，Megatron-LM 的强项是用一个库以五种方式拆分模型训练：张量、流水线、数据、专家和上下文并行。** 它是建立在 Megatron Core 之上的训练脚本，适合在大量 GPU 上训练大型 Transformer 的团队。安装 megatron-core 软件包得到的是库；示例和脚本需要克隆代码仓库。",
    quickAnswerTop: {
      zh: {
        question: "在使用大型集群之前，能先试用 Megatron-LM 吗？",
        answer: "可以：NVIDIA 的[快速上手](https://docs.nvidia.com/megatron/quickstart)从两块 GPU 上使用模拟数据的最小训练循环开始。以后扩大规模时，同一个库提供五种并行方式。",
        bullets: [
          "需要 Python 3.12 及以上、PyTorch 2.6.0 及以上。",
          "推荐 NVIDIA Turing 及以上架构。",
          "数据需预处理成 .bin 和 .idx 文件。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Megatron-LM 之前",
        anchor: "before-you-install"
      },
      {
        label: "Megatron-LM 是什么？",
        anchor: "what-is-megatron-lm"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "安装步骤",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地模型与示例",
        anchor: "local-models"
      },
      {
        label: "功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "局限",
        anchor: "limits"
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Megatron-LM 是 NVIDIA 用于在大量 GPU 上训练大语言模型的开源代码。"
          },
          {
            type: "plain-terms",
            text: "它把模型和训练任务分到多张显卡上，面向训练模型的人，而不只是运行模型的人。"
          }
        ],
        items: [
          "两部分：Megatron Core（库）与 Megatron-LM（参考脚本）。",
          "并行方式：张量、流水线、数据、专家和上下文并行。",
          "精度：FP16、BF16、FP8、FP4；FP8 需要 Hopper、Ada 或 Blackwell。",
          "版本：2026年12月17日发布的 Megatron Core 0.21.0；代码最近更新于2027年1月1日。",
          "许可证：NVIDIA 的 BSD 式条款加第三方许可证。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际测试 Megatron-LM。本文依据 NVIDIA 文档、代码仓库、许可证文件和发布说明撰写。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Megatron-LM 之前",
        content: "**开始前先确认 Python 版本、GPU 数量和许可证文件。**",
        items: [
          "快速上手没有说明的： [安装指南](https://docs.nvidia.com/megatron/install)要求 Python 3.12 及以上，并提醒从源码构建会占用大量内存，可用 MAX_JOBS 限制。",
          "已知限制： [快速上手](https://docs.nvidia.com/megatron/quickstart)给出的是多 GPU 命令，我们在该页面没有找到单 GPU 教程。",
          "注意： README 徽章写的是 Apache，而[许可证文件](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)开头是 NVIDIA 的三条款 BSD 式声明，并为第三方代码附加 Apache、MIT 和 BSD 条款。",
          "替代方案： 想保留自己的训练循环可选 [DeepSpeed](/zh/power-local-llm/deepspeed-review)，用配置文件微调可选 [Axolotl](/zh/power-local-llm/axolotl-review)。"
        ]
      },
      overview: {
        id: "what-is-megatron-lm",
        title: "Megatron-LM 是什么？",
        content: [
          "**Megatron Core 为自定义训练框架提供 Transformer 组件和并行策略。** Megatron-LM 是配套的参考实现，带有预配置的训练脚本，NVIDIA 称其适合研究团队和学习分布式训练。",
          "据 [README](https://github.com/NVIDIA/Megatron-LM)，用于在 Hugging Face 与 Megatron 格式间转换检查点的 [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge) 正并入同一仓库。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Megatron-LM 免费：库用 pip 或 uv 安装，脚本通过克隆仓库获取，也可使用 NVIDIA 的 NGC 容器。**"
        ],
        columns: [
          "项目",
          "详情"
        ],
        rows: [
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
            "详情": "2027年1月1日（代码提交）"
          },
          {
            "项目": "隐私政策",
            "详情": "[NVIDIA 隐私政策](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/)（全公司适用）"
          }
        ],
        note: "指南称构建开发扩展会编译 CUDA 内核，可能超过 20 分钟；NGC 容器中已预先编译好。"
      },
      setup: {
        id: "setup",
        title: "安装步骤",
        content: [
          "**顺序依据 NVIDIA 的安装指南和快速上手。**"
        ],
        numberedItems: [
          "安装 Python 3.12 及以上、PyTorch 2.6.0 及以上、匹配的 CUDA Toolkit 和包安装器 uv。",
          "用 `uv pip install megatron-core` 安装库。",
          "脚本和示例需克隆仓库：`git clone https://github.com/NVIDIA/Megatron-LM.git`。",
          "在两块 GPU 上检查环境：`torchrun --nproc_per_node=2 examples/run_simple_mcore_train_loop.py`。",
          "自有数据写成带 text 字段的 JSONL，再用 tools/preprocess_data.py 转换。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**NVIDIA 建议使用 Turing 或更新架构的 GPU。**"
        ],
        items: [
          "**FP8：** 需要 Hopper、Ada 或 Blackwell GPU。",
          "**初次检查：** 最小训练循环在两块 GPU 上运行。",
          "**较大示例：** 使用 FP8 的 LLaMA-3 8B 脚本需要八块 GPU。",
          "**软件：** Python 3.12+、PyTorch 2.6.0+，以及与所用 PyTorch 和 Transformer Engine 构建匹配的 CUDA Toolkit。"
        ],
        note: "来源：[安装指南](https://docs.nvidia.com/megatron/install)和[快速上手](https://docs.nvidia.com/megatron/quickstart)。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型与示例",
        content: [
          "**训练在你自己的 GPU 上运行，仓库为多个模型系列提供示例目录。**"
        ],
        items: [
          "**示例目录：** Llama、GPT-3、gpt-oss、Mixtral、Mamba、T5、BERT 和多模态模型（[示例](https://github.com/NVIDIA/Megatron-LM/tree/main/examples)）。",
          "**Hugging Face 检查点：** [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge) 在 Hugging Face 与 Megatron 格式之间转换。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        items: [
          "**并行。** 张量、流水线、数据、专家和上下文并行。",
          "**混合专家。** 路由和专家并行功能包含在库中。",
          "**数据。** 预处理脚本把 JSONL 文本转成二进制训练文件。",
          "**检查点。** 分布式检查点可保存、加载和重新切分。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**环境自检。** 在两块 GPU 上用模拟数据运行训练循环，确认环境可用。",
          "**LLaMA-3 8B。** `./examples/llama/train_llama3_8b_h100_fp8.sh` 在八块 GPU 上演示 FP8 下的张量并行。",
          "**自有文本。** `python tools/preprocess_data.py --input data.jsonl --output-prefix processed_data --tokenizer-type HuggingFaceTokenizer --tokenizer-model /path/to/tokenizer.model --workers 8 --append-eod` 生成 .bin 和 .idx 文件。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**从源码构建时内存不足。** [安装指南](https://docs.nvidia.com/megatron/install)建议限制编译任务数，例如设置 MAX_JOBS=4。",
          "**没有构建依赖就安装 dev 扩展。** 需要先装 torch，并使用 --no-build-isolation 参数。",
          "**同时使用 lts 和 dev 扩展。** 指南说明两者互斥。",
          "**在 NGC 容器内安装失败。** 镜像设置了 PIP_CONSTRAINT；启动容器时加 `-e PIP_CONSTRAINT=` 可取消。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**训练在你启动它的 GPU 上运行。** 可选的训练扩展包含在线实验追踪工具 Weights & Biases：如果向它记录日志，运行数据会发送到该服务。",
          "NVIDIA 隐私政策适用于整个公司，不能代替对自身训练环境的数据审查。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**拥有多 GPU NVIDIA 服务器或集群的团队。**",
          "**研究并行与大模型训练的人员。**",
          "**想把 Megatron Core 当库使用的框架开发者。**"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "局限",
        items: [
          "**运行聊天模型。** 这是训练软件，不是桌面聊天应用。",
          "**操作系统。** 安装指南给出的是 Linux 风格的命令和容器，但没有列出支持的系统。",
          "**接口在变化。** 0.21.0 版本说明弃用了部分组件并预告更多弃用。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "工具",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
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
        ]
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Megatron-LM 和 Megatron Core 一样吗？",
            a: "不一样。Core 是库，Megatron-LM 是使用它的一套参考脚本。"
          },
          {
            q: "FP8 需要什么 GPU？",
            a: "[安装指南](https://docs.nvidia.com/megatron/install)列出 NVIDIA Hopper、Ada 或 Blackwell。"
          },
          {
            q: "训练数据要什么格式？",
            a: "带 text 字段的 JSONL，用 tools/preprocess_data.py 转成 .bin 和 .idx 文件（见[快速上手](https://docs.nvidia.com/megatron/quickstart)）。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Megatron-LM 适合在多张 NVIDIA GPU 上训练模型、能直接处理代码的团队。如果只是改造现有模型，配置文件类微调工具更直接。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[NVIDIA 快速上手](https://docs.nvidia.com/megatron/quickstart)",
          "[安装指南](https://docs.nvidia.com/megatron/install)",
          "[代码仓库与 README](https://github.com/NVIDIA/Megatron-LM)",
          "[许可证文件](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[版本 core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[DeepSpeed](/zh/power-local-llm/deepspeed-review) — 适配自有循环的训练库",
          "[Colossal-AI](/zh/power-local-llm/colossalai-review) — 并行训练系统"
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    title: "Megatron-LM 리뷰: LLM 학습을 다섯 가지로 분산",
    seoTitle: "Megatron-LM 리뷰: LLM 학습을 다섯 가지로 분산",
    intro: "[Megatron-LM](https://docs.nvidia.com/megatron/quickstart)은 GPU에서 Transformer 모델을 학습하고 후속 학습하는 NVIDIA의 오픈소스 프레임워크입니다. 이 리뷰는 NVIDIA 문서, 저장소, 라이선스 파일, 릴리스 노트를 바탕으로 합니다.",
    metaDescription: "Megatron-LM 리뷰: NVIDIA의 텐서·파이프라인·데이터·전문가·컨텍스트 병렬화. 설치 단계, GPU 요구, 라이선스, 대안을 정리했습니다.",
    twitterDescription: "NVIDIA에 따르면 대형 모델 학습에 다섯 가지 병렬화를 쓸 수 있습니다. 설치, GPU 요구, 라이선스, 대안.",
    audience: "여러 NVIDIA GPU에서 모델을 사전 학습하거나 후속 학습하는 ML 엔지니어와 연구자에게 맞습니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Megatron-LM 리뷰",
    targetKeywords: [
      "Megatron-LM 리뷰",
      "Megatron-LM 설치",
      "megatron-core pip",
      "Megatron Core 요구 사항",
      "Megatron-LM 라이선스",
      "Megatron-LM 빠른 시작",
      "Megatron-LM 대안"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**NVIDIA가 설명하는 Megatron-LM의 강점은 하나의 라이브러리로 모델 학습을 텐서, 파이프라인, 데이터, 전문가, 컨텍스트의 다섯 방식으로 나눌 수 있다는 점입니다.** Megatron Core 위에 만든 학습 스크립트 모음으로, 많은 GPU에서 대형 Transformer를 학습하는 팀을 위한 것입니다. megatron-core 패키지로는 라이브러리를 얻으며, 예제와 스크립트는 저장소를 복제해야 합니다.",
    quickAnswerTop: {
      ko: {
        question: "대형 클러스터를 쓰기 전에 Megatron-LM을 시험해 볼 수 있습니까?",
        answer: "예. NVIDIA의 [빠른 시작](https://docs.nvidia.com/megatron/quickstart)은 모의 데이터를 쓰는 최소 학습 루프를 GPU 두 개에서 실행하는 것으로 시작합니다. 규모를 키울 때는 같은 라이브러리의 다섯 가지 병렬화를 사용합니다.",
        bullets: [
          "Python 3.12 이상, PyTorch 2.6.0 이상이 필요합니다.",
          "권장 하드웨어는 NVIDIA Turing 이상입니다.",
          "데이터는 .bin, .idx 파일로 전처리합니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Megatron-LM 설치 전 확인 사항",
        anchor: "before-you-install"
      },
      {
        label: "Megatron-LM란 무엇인가요?",
        anchor: "what-is-megatron-lm"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "설치 단계",
        anchor: "setup"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델과 예제",
        anchor: "local-models"
      },
      {
        label: "기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "누구에게 적합한가",
        anchor: "who-should-use"
      },
      {
        label: "한계",
        anchor: "limits"
      },
      {
        label: "경쟁 도구와 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "총평",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Megatron-LM은 대규모 언어 모델을 여러 GPU에서 학습하는 NVIDIA의 오픈소스 코드입니다."
          },
          {
            type: "plain-terms",
            text: "모델과 학습 작업을 여러 그래픽카드에 나눕니다. 모델을 실행만 하는 사람이 아니라 학습하는 사람을 위한 것입니다."
          }
        ],
        items: [
          "두 부분: Megatron Core(라이브러리)와 Megatron-LM(참조 스크립트).",
          "병렬 방식: 텐서, 파이프라인, 데이터, 전문가, 컨텍스트.",
          "정밀도: FP16, BF16, FP8, FP4. FP8은 Hopper, Ada, Blackwell이 필요합니다.",
          "버전: 2026년 12월 17일의 Megatron Core 0.21.0, 마지막 코드 업데이트는 2027년 1월 1일입니다.",
          "라이선스: NVIDIA의 BSD 방식 조항과 서드파티 라이선스."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 Megatron-LM을 직접 테스트하지 않았습니다. 이 리뷰는 NVIDIA 문서, 저장소, 라이선스 파일, 릴리스 노트에 근거합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Megatron-LM 설치 전 확인 사항",
        content: "**시작하기 전에 Python 버전, GPU 개수, 라이선스 파일을 확인하십시오.**",
        items: [
          "빠른 시작에 나오지 않는 점: [설치 가이드](https://docs.nvidia.com/megatron/install)는 Python 3.12 이상을 요구하며 소스 빌드가 메모리를 많이 쓸 수 있다고 경고합니다. MAX_JOBS로 제한합니다.",
          "알려진 제한: [빠른 시작](https://docs.nvidia.com/megatron/quickstart)의 명령은 다중 GPU용이며 해당 페이지에서 단일 GPU 안내는 찾지 못했습니다.",
          "주의할 점: README 배지는 Apache라고 표시하지만 [라이선스 파일](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)은 NVIDIA의 3조항 BSD 방식 고지로 시작하고 서드파티 코드에 Apache, MIT, BSD 조항을 덧붙입니다.",
          "대안: 자체 학습 루프를 유지하려면 [DeepSpeed](/ko/power-local-llm/deepspeed-review), 설정 파일로 미세 조정하려면 [Axolotl](/ko/power-local-llm/axolotl-review)."
        ]
      },
      overview: {
        id: "what-is-megatron-lm",
        title: "Megatron-LM란 무엇인가요?",
        content: [
          "**Megatron Core는 맞춤형 학습 프레임워크를 위한 Transformer 구성 요소와 병렬화 전략을 제공합니다.** Megatron-LM은 사전 구성된 학습 스크립트를 갖춘 참조 예제로, NVIDIA는 연구팀과 분산 학습 입문에 적합하다고 안내합니다.",
          "Hugging Face와 Megatron 형식 사이에서 체크포인트를 변환하는 [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge)는 [README](https://github.com/NVIDIA/Megatron-LM)에 따르면 같은 저장소로 통합됩니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**Megatron-LM은 무료입니다. 라이브러리는 pip 또는 uv로 설치하고 스크립트는 저장소를 복제하거나 NVIDIA NGC 컨테이너를 씁니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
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
            "내용": "2027년 1월 1일(코드 커밋)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[NVIDIA 개인정보 처리방침](https://www.nvidia.com/en-us/about-nvidia/privacy-policy/)(회사 공통)"
          }
        ],
        note: "가이드에 따르면 개발용 추가 구성 빌드는 CUDA 커널을 컴파일하며 20분 이상 걸릴 수 있습니다. NGC 컨테이너에는 미리 빌드되어 있습니다."
      },
      setup: {
        id: "setup",
        title: "설치 단계",
        content: [
          "**순서는 NVIDIA의 설치 가이드와 빠른 시작을 따릅니다.**"
        ],
        numberedItems: [
          "Python 3.12 이상, PyTorch 2.6.0 이상, 호환되는 CUDA Toolkit, 패키지 설치 도구 uv를 설치합니다.",
          "`uv pip install megatron-core`로 라이브러리를 설치합니다.",
          "스크립트와 예제는 저장소를 복제합니다: `git clone https://github.com/NVIDIA/Megatron-LM.git`.",
          "GPU 두 개로 환경을 확인합니다: `torchrun --nproc_per_node=2 examples/run_simple_mcore_train_loop.py`.",
          "자체 데이터는 text 필드가 있는 JSONL로 작성해 tools/preprocess_data.py로 변환합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**NVIDIA는 Turing 세대 이상의 GPU를 권장합니다.**"
        ],
        items: [
          "**FP8:** Hopper, Ada 또는 Blackwell GPU가 필요합니다.",
          "**첫 확인:** 최소 학습 루프는 GPU 두 개에서 실행됩니다.",
          "**더 큰 예제:** FP8을 쓰는 LLaMA-3 8B 스크립트는 GPU 여덟 개를 사용합니다.",
          "**소프트웨어:** Python 3.12+, PyTorch 2.6.0+, 사용하는 PyTorch와 Transformer Engine 빌드에 맞는 CUDA Toolkit."
        ],
        note: "출처: [설치 가이드](https://docs.nvidia.com/megatron/install), [빠른 시작](https://docs.nvidia.com/megatron/quickstart)."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델과 예제",
        content: [
          "**학습은 자신의 GPU에서 실행되며, 저장소에는 여러 모델 계열의 예제 폴더가 있습니다.**"
        ],
        items: [
          "**예제 폴더:** Llama, GPT-3, gpt-oss, Mixtral, Mamba, T5, BERT, 멀티모달 모델([예제](https://github.com/NVIDIA/Megatron-LM/tree/main/examples)).",
          "**Hugging Face 체크포인트:** [Megatron Bridge](https://github.com/NVIDIA-NeMo/Megatron-Bridge)가 Hugging Face와 Megatron 형식을 변환합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        items: [
          "**병렬화.** 텐서, 파이프라인, 데이터, 전문가, 컨텍스트 병렬.",
          "**전문가 혼합.** 라우팅과 전문가 병렬 기능이 라이브러리에 포함됩니다.",
          "**데이터.** 전처리 스크립트가 JSONL 텍스트를 학습용 바이너리로 바꿉니다.",
          "**체크포인트.** 분산 체크포인트를 저장, 불러오기, 재분할할 수 있습니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**환경 점검.** 모의 데이터 학습 루프를 GPU 두 개에서 실행해 환경이 동작하는지 확인합니다.",
          "**LLaMA-3 8B.** `./examples/llama/train_llama3_8b_h100_fp8.sh`는 GPU 여덟 개에서 FP8 텐서 병렬화를 보여 줍니다.",
          "**자체 텍스트.** `python tools/preprocess_data.py --input data.jsonl --output-prefix processed_data --tokenizer-type HuggingFaceTokenizer --tokenizer-model /path/to/tokenizer.model --workers 8 --append-eod`로 .bin과 .idx 파일을 만듭니다. 한국어 데이터는 사용하는 모델의 토크나이저를 지정합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**소스 빌드 중 메모리 부족.** [설치 가이드](https://docs.nvidia.com/megatron/install)는 MAX_JOBS=4처럼 컴파일 작업 수를 제한하라고 안내합니다.",
          "**빌드 의존성 없이 dev 추가 구성 설치.** torch를 먼저 설치하고 --no-build-isolation 옵션이 필요합니다.",
          "**lts와 dev 추가 구성을 함께 사용.** 가이드에 따르면 둘은 함께 쓸 수 없습니다.",
          "**NGC 컨테이너에서 설치 실패.** 이미지가 PIP_CONSTRAINT를 설정합니다. `-e PIP_CONSTRAINT=`로 시작하면 해제됩니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**학습은 실행한 GPU에서 이루어집니다.** 선택형 학습 추가 구성에는 온라인 실험 추적 도구 Weights & Biases가 포함되며, 여기에 기록하면 실행 데이터가 해당 서비스로 전송됩니다.",
          "NVIDIA 개인정보 처리방침은 회사 전체에 적용되며 자체 학습 환경의 데이터 검토를 대신하지 않습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "누구에게 적합한가",
        items: [
          "**여러 GPU를 갖춘 NVIDIA 서버나 클러스터를 운영하는 팀.**",
          "**병렬화와 대형 모델 학습 연구자.**",
          "**Megatron Core를 라이브러리로 쓰려는 프레임워크 개발자.**"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "한계",
        items: [
          "**채팅 실행.** 학습 소프트웨어이며 데스크톱 채팅 앱이 아닙니다.",
          "**운영체제.** 설치 가이드는 Linux 방식 명령과 컨테이너를 보여 주지만 지원 운영체제 목록은 없습니다.",
          "**변하는 인터페이스.** 0.21.0 릴리스 노트는 일부 구성 요소를 사용 중단 대상으로 하고 추가를 예고합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "도구",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        rows: [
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
        ]
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Megatron-LM과 Megatron Core는 같습니까?",
            a: "아닙니다. Core는 라이브러리이고 Megatron-LM은 이를 사용하는 참조 스크립트 모음입니다."
          },
          {
            q: "FP8에는 어떤 GPU가 필요합니까?",
            a: "[설치 가이드](https://docs.nvidia.com/megatron/install)는 NVIDIA Hopper, Ada, Blackwell을 명시합니다."
          },
          {
            q: "학습 데이터 형식은?",
            a: "text 필드가 있는 JSONL을 tools/preprocess_data.py로 .bin, .idx 파일로 변환합니다([빠른 시작](https://docs.nvidia.com/megatron/quickstart))."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "Megatron-LM은 여러 NVIDIA GPU에서 모델을 학습하고 코드 가까이에서 작업할 수 있는 팀에 맞습니다. 기존 모델을 조정하기만 한다면 설정 기반 미세 조정 도구가 더 빠른 길입니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[NVIDIA 빠른 시작](https://docs.nvidia.com/megatron/quickstart)",
          "[설치 가이드](https://docs.nvidia.com/megatron/install)",
          "[저장소와 README](https://github.com/NVIDIA/Megatron-LM)",
          "[라이선스 파일](https://github.com/NVIDIA/Megatron-LM/blob/main/LICENSE)",
          "[릴리스 core_v0.21.0](https://github.com/NVIDIA/Megatron-LM/releases/tag/core_v0.21.0)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[DeepSpeed](/ko/power-local-llm/deepspeed-review) — 자체 루프용 학습 라이브러리",
          "[Colossal-AI](/ko/power-local-llm/colossalai-review) — 병렬 학습 시스템"
        ]
      }
    }
  }
}
