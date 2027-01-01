// Colossal-AI review
// Slug: colossalai-review
// Sources read 2026-12-25 (no hands-on testing): https://colossalai.org/, https://github.com/hpcaitech/ColossalAI, https://github.com/hpcaitech/ColossalAI#installation, https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0, https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md
// No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://colossalai.org/",
    "nugget": {
      "angle": "train large models across several GPUs",
      "fact": "Colossal-AI provides data, pipeline, tensor and sequence parallelism plus ZeRO for models that exceed one accelerator.",
      "sourceUrl": "https://github.com/hpcaitech/ColossalAI#readme",
      "readDate": "2027-01-01"
    },
    "theme": "Productivity & Knowledge Tools",
    "title": "Colossal-AI Review: Train Large Models Across GPUs",
    "seoTitle": "Colossal-AI Review: Train Large Models Across GPUs",
    "intro": "[Colossal-AI](https://colossalai.org/) is a free, Apache-2.0 system from HPC-AI Technology for training and running large models in parallel on PyTorch. This review is based on the repository, its README and the release notes.",
    "metaDescription": "Colossal-AI is free Apache-2.0 software that splits large model training across several GPUs with ZeRO and tensor parallelism. Setup and hardware.",
    "twitterDescription": "Colossal-AI is free Apache-2.0 software that splits large model training across several GPUs with ZeRO and tensor parallelism. Setup and hardware.",
    "audience": "Developers and research teams who train large models on several Linux GPU or NPU machines.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Colossal-AI review",
    "targetKeywords": [
      "Colossal-AI review",
      "Colossal-AI install",
      "ColossalAI 0.6.0",
      "colossalai transformers version",
      "ColossalAI Linux",
      "distributed training framework",
      "Colossal-AI alternatives"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Colossal-AI splits the training and inference of large models across several GPU or NPU machines that you run, so a run can go beyond one card’s memory.** **Its README lists Linux and an exact Transformers version, so give it its own environment.**",
    "quickAnswerTop": {
      "en": {
        "question": "What is Colossal-AI good for?",
        "answer": "Training and running models that do not fit on one accelerator: it offers data, pipeline, tensor and sequence parallelism plus ZeRO. It asks for Linux, Python 3.10 to 3.12, PyTorch 2.5 up to but excluding 2.14 and transformers==5.17.0.",
        "bullets": [
          "Linux is the only listed operating system.",
          "CUDA 12.1 or newer for NVIDIA GPUs.",
          "Docker images are published as an alternative."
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
        "label": "Before You Install Colossal-AI",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Colossal-AI?",
        "anchor": "what-is-colossalai"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Colossal-AI",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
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
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "Colossal-AI is an open-source toolkit that splits the training of large models across many accelerators."
          },
          {
            "type": "plain-terms",
            "text": "If a model or its training run does not fit on one graphics card, it divides the work and the memory across several."
          }
        ],
        "items": [
          "Platform: Linux (x86_64 for CUDA GPUs, ARM64 for Ascend NPUs).",
          "Pins: transformers 5.17.0 and diffusers 0.40.0.",
          "Parallelism: data, pipeline, tensor, sequence and ZeRO.",
          "Version: 0.6.0 of 16 December 2026; last code update 30 December 2026.",
          "License: Apache-2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 25 December 2026. PromptQuorum has not installed or tested Colossal-AI."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Colossal-AI",
        "content": "**Check the operating system, the pinned versions and your GPU generation before you start.**",
        "items": [
          "What a quick start does not show: By default `pip install colossalai` builds no PyTorch extensions; CUDA kernels are compiled at run time when needed ([installation](https://github.com/hpcaitech/ColossalAI#installation)).",
          "Known limit: The same section says only Linux is supported for now.",
          "Be careful: The exact Transformers pin can clash with other projects; the [compatibility notes](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md) cover migrating older models.",
          "Alternatives: [DeepSpeed](/power-local-llm/deepspeed-review) for a comparable training library, or [Axolotl](/power-local-llm/axolotl-review) for fine-tuning from a configuration file.",
          "What this page adds: Version pins, platform limits and release status in one place."
        ]
      },
      "overview": {
        "id": "what-is-colossalai",
        "title": "What Is Colossal-AI?",
        "content": [
          "**Colossal-AI provides parallel components that you add to PyTorch code.** The README lists data, pipeline, tensor and sequence parallelism, ZeRO, auto-parallelism and heterogeneous memory management.",
          "The [0.6.0 release notes](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0) say the project has resumed active full-time maintenance; the previous listed release, 0.5.0, dates from June 2025. New in 0.6.0 are Ascend NPU support, a world-model training recipe, further model policies and the Muon optimizer."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Colossal-AI is free; install it from PyPI, from source or as a Docker image.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Install",
            "Details": "`pip install colossalai` on Linux, or `docker pull hpcaitech/colossalai:0.6.0` (see [installation](https://github.com/hpcaitech/ColossalAI#installation))"
          },
          {
            "Item": "Website",
            "Details": "[colossalai.org](https://colossalai.org/)"
          },
          {
            "Item": "Source code",
            "Details": "[hpcaitech/ColossalAI](https://github.com/hpcaitech/ColossalAI), Apache-2.0"
          },
          {
            "Item": "Version",
            "Details": "[0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0), 16 December 2026"
          },
          {
            "Item": "Last update",
            "Details": "30 December 2026 (merged code change)"
          },
          {
            "Item": "Privacy policy",
            "Details": "No privacy policy found on the project site"
          }
        ],
        "note": "`BUILD_EXT=1` builds the PyTorch extensions during installation instead of at run time."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Colossal-AI",
        "content": [
          "**The order follows the README installation section.**"
        ],
        "numberedItems": [
          "Create a new Python 3.10–3.12 environment on Linux.",
          "Install PyTorch in the supported range for your CUDA version.",
          "Run `pip install colossalai`, or `BUILD_EXT=1 pip install --no-binary=colossalai --no-build-isolation colossalai` to build CUDA extensions now.",
          "Check the build with `colossalai check -i`.",
          "Start your training script with `colossalai run`, on one node or several."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**NVIDIA GPUs:** CUDA 12.1 or newer, 12.8 or 13.0 recommended; on CUDA 13.0 compute capability 7.5 or higher (Ampere, Ada, Hopper, Blackwell).",
          "**Ascend NPUs:** ARM64 Linux with PyTorch 2.13 and CANN 9.1.",
          "**Operating system:** Linux only for now, per the README."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "You run your own model weights on your own machines; no hosted model is needed.",
          "ShardFormer policies cover model families such as Llama, Qwen, Mixtral, DeepSeek-V3 and Gemma 4.",
          "The release notes label the multimodal additions as early previews."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "items": [
          "**Parallelism.** Configuration-driven data, pipeline, tensor and sequence parallelism.",
          "**Memory.** ZeRO and heterogeneous memory management reduce what each device must hold.",
          "**Models.** ShardFormer policies cover families such as Llama, Qwen, Mixtral, DeepSeek-V3 and Gemma 4.",
          "**Examples.** The repository ships training and inference examples."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Training a model too large for one GPU** with ZeRO or tensor parallelism.",
          "**Starting from the repository examples** for language models, images and world models.",
          "**Running in a container:** `docker pull hpcaitech/colossalai:0.6.0`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Installing into a shared environment.** The exact Transformers and Diffusers pins can clash with other projects.",
          "**Expecting prebuilt CUDA kernels.** They are compiled at run time unless you set `BUILD_EXT=1`.",
          "**Using an older GPU on CUDA 13.0.** The README lists compute capability 7.5 or higher."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**You run Colossal-AI on your own machines; a hosted service is not required by the installation steps.**",
          "The README also links to commercial GPU cloud offers from companies around the project. We found no privacy policy on colossalai.org."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Teams with several Linux GPUs or Ascend NPUs.**",
          "**Researchers** who want to choose the parallelism strategy.",
          "**Projects that can dedicate an environment** to the pinned versions."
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
            "Key difference": "Library with ZeRO and tensor parallelism; lists NVIDIA and AMD GPUs"
          },
          {
            "App": "[Axolotl](/power-local-llm/axolotl-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "Apache-2.0",
            "Key difference": "Fine-tunes from a YAML file on your GPUs"
          },
          {
            "App": "[LitGPT](/power-local-llm/litgpt-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "Apache-2.0",
            "Key difference": "Readable model code with one command line for training and serving"
          }
        ],
        "note": "The tools differ in scope."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Colossal-AI still maintained?",
            "a": "The [0.6.0 release notes](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0) say full-time maintenance has resumed; the release is dated 16 December 2026."
          },
          {
            "q": "Do I need a GPU to build the Docker image?",
            "a": "No. The [README](https://github.com/hpcaitech/ColossalAI#installation) says CUDA extensions are cross-compiled during the build."
          },
          {
            "q": "Which Python versions work?",
            "a": "The README lists Python 3.10, 3.11 and 3.12."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Colossal-AI is worth a look for Linux teams that need several parallelism strategies and can isolate its pinned versions. For plain fine-tuning, a configuration-based tool is less work."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Colossal-AI website](https://colossalai.org/)",
          "[Repository and README](https://github.com/hpcaitech/ColossalAI)",
          "[Installation requirements](https://github.com/hpcaitech/ColossalAI#installation)",
          "[Release 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)",
          "[Transformers compatibility notes](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md)",
          "[Command line tool documentation](https://github.com/hpcaitech/ColossalAI/blob/main/docs/source/en/basics/command_line_tool.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[DeepSpeed](/power-local-llm/deepspeed-review) — distributed training library",
          "[Axolotl](/power-local-llm/axolotl-review) — fine-tuning from a config file"
        ]
      }
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Colossal-AI Review: Große Modelle auf GPUs trainieren",
    "seoTitle": "Colossal-AI Review: Große Modelle auf GPUs trainieren",
    "intro": "[Colossal-AI](https://colossalai.org/) ist ein kostenloses System unter Apache 2.0 von HPC-AI Technology, um große Modelle mit PyTorch parallel zu trainieren und auszuführen. Grundlage dieser Rezension sind das Repository, das README und die Release Notes.",
    "metaDescription": "Colossal-AI ist freie Software unter Apache 2.0, die das Training großer Modelle mit ZeRO und Tensor-Parallelität auf mehrere GPUs verteilt. Einrichtung.",
    "twitterDescription": "Colossal-AI ist freie Software unter Apache 2.0, die das Training großer Modelle mit ZeRO und Tensor-Parallelität auf mehrere GPUs verteilt. Einrichtung.",
    "audience": "Für Entwickler und Forschungsteams, die große Modelle auf mehreren Linux-Rechnern mit GPU oder NPU trainieren.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Colossal-AI Rezension",
    "targetKeywords": [
      "Colossal-AI Rezension",
      "Colossal-AI installieren",
      "ColossalAI 0.6.0",
      "colossalai Transformers Version",
      "ColossalAI Linux",
      "Framework für verteiltes Training",
      "Colossal-AI Alternativen"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Colossal-AI verteilt Training und Inferenz großer Modelle auf mehrere eigene GPU- oder NPU-Rechner, sodass ein Lauf über den Speicher einer Karte hinausgehen kann.** **Das README nennt Linux und eine exakte Transformers-Version, geben Sie dem System also eine eigene Umgebung.**",
    "quickAnswerTop": {
      "de": {
        "question": "Wofür eignet sich Colossal-AI?",
        "answer": "Für das Trainieren und Ausführen von Modellen, die nicht auf einen Beschleuniger passen: Daten-, Pipeline-, Tensor- und Sequenzparallelität sowie ZeRO. Verlangt werden Linux, Python 3.10 bis 3.12, PyTorch ab 2.5 und unter 2.14 sowie transformers==5.17.0.",
        "bullets": [
          "Als Betriebssystem ist nur Linux genannt.",
          "Für NVIDIA-GPUs CUDA 12.1 oder neuer.",
          "Alternativ gibt es Docker-Images."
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
        "label": "Vor der Installation von Colossal-AI",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Colossal-AI?",
        "anchor": "what-is-colossalai"
      },
      {
        "label": "Bezug und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Colossal-AI einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Von den Quellen belegte Funktionen",
        "anchor": "key-features"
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
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es passt",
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
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Colossal-AI ist ein Open-Source-Baukasten, der das Training großer Modelle auf viele Beschleuniger verteilt."
          },
          {
            "type": "plain-terms",
            "text": "Passt ein Modell oder sein Training nicht auf eine Grafikkarte, teilt es Arbeit und Speicher auf mehrere auf."
          }
        ],
        "items": [
          "Plattform: Linux (x86_64 für CUDA-GPUs, ARM64 für Ascend-NPUs).",
          "Fixierte Versionen: transformers 5.17.0 und diffusers 0.40.0.",
          "Parallelität: Daten, Pipeline, Tensor, Sequenz und ZeRO.",
          "Version: 0.6.0 vom 16. Dezember 2026; letzte Code-Änderung am 30. Dezember 2026.",
          "Lizenz: Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die unten genannten Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat Colossal-AI weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Colossal-AI",
        "content": "**Prüfen Sie vor dem Start Betriebssystem, fixierte Versionen und GPU-Generation.**",
        "items": [
          "Was der Schnellstart nicht zeigt: Standardmäßig baut `pip install colossalai` keine PyTorch-Erweiterungen; CUDA-Kernel entstehen bei Bedarf zur Laufzeit ([Installation](https://github.com/hpcaitech/ColossalAI#installation)).",
          "Bekannte Grenze: Laut demselben Abschnitt wird derzeit nur Linux unterstützt.",
          "Zu beachten: Die exakte Transformers-Vorgabe kann mit anderen Projekten kollidieren; die [Kompatibilitätshinweise](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md) behandeln die Umstellung älterer Modelle.",
          "Alternativen: [DeepSpeed](/de/power-local-llm/deepspeed-review) als vergleichbare Trainingsbibliothek oder [Axolotl](/de/power-local-llm/axolotl-review) für Fine-Tuning per Konfigurationsdatei.",
          "Was diese Seite ergänzt: Versionsvorgaben, Plattformgrenzen und Release-Stand an einem Ort."
        ]
      },
      "overview": {
        "id": "what-is-colossalai",
        "title": "Was ist Colossal-AI?",
        "content": [
          "**Colossal-AI liefert Parallelisierungsbausteine, die Sie in PyTorch-Code einbinden.** Das README nennt Daten-, Pipeline-, Tensor- und Sequenzparallelität, ZeRO, Auto-Parallelität und heterogene Speicherverwaltung.",
          "Laut den [Release Notes zu 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0) wird das Projekt wieder in Vollzeit gepflegt; die davor geführte Version 0.5.0 stammt vom Juni 2025. Neu sind Ascend-NPU-Unterstützung, ein Trainingsrezept für Weltmodelle, weitere Modellrichtlinien und der Optimierer Muon."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**Colossal-AI ist kostenlos; installiert wird aus PyPI, aus dem Quellcode oder als Docker-Image.**"
        ],
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Installation",
            "Details": "`pip install colossalai` unter Linux oder `docker pull hpcaitech/colossalai:0.6.0` (siehe [Installation](https://github.com/hpcaitech/ColossalAI#installation))"
          },
          {
            "Punkt": "Website",
            "Details": "[colossalai.org](https://colossalai.org/)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[hpcaitech/ColossalAI](https://github.com/hpcaitech/ColossalAI), Apache-2.0"
          },
          {
            "Punkt": "Version",
            "Details": "[0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0), 16. Dezember 2026"
          },
          {
            "Punkt": "Letzte Aktualisierung",
            "Details": "30. Dezember 2026 (zusammengeführte Code-Änderung)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Details": "Auf der Projektseite wurde keine Datenschutzerklärung gefunden"
          }
        ],
        "note": "Mit `BUILD_EXT=1` werden die PyTorch-Erweiterungen schon bei der Installation statt zur Laufzeit gebaut."
      },
      "setup": {
        "id": "setup",
        "title": "Colossal-AI einrichten",
        "content": [
          "**Die Reihenfolge folgt dem Installationsabschnitt im README.**"
        ],
        "numberedItems": [
          "Unter Linux eine neue Python-Umgebung (3.10–3.12) anlegen.",
          "PyTorch im unterstützten Bereich passend zur CUDA-Version installieren.",
          "`pip install colossalai` ausführen oder mit `BUILD_EXT=1 pip install --no-binary=colossalai --no-build-isolation colossalai` die CUDA-Erweiterungen gleich bauen.",
          "Den Build mit `colossalai check -i` prüfen.",
          "Das Trainingsskript mit `colossalai run` auf einem oder mehreren Knoten starten."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**NVIDIA-GPUs:** CUDA 12.1 oder neuer, empfohlen 12.8 oder 13.0; unter CUDA 13.0 Compute Capability ab 7.5 (Ampere, Ada, Hopper, Blackwell).",
          "**Ascend-NPUs:** ARM64-Linux mit PyTorch 2.13 und CANN 9.1.",
          "**Betriebssystem:** laut README derzeit nur Linux."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "items": [
          "Sie führen eigene Modellgewichte auf eigenen Rechnern aus; ein gehostetes Modell ist nicht nötig.",
          "ShardFormer-Richtlinien decken Modellfamilien wie Llama, Qwen, Mixtral, DeepSeek-V3 und Gemma 4 ab.",
          "Die Release-Notizen bezeichnen die multimodalen Neuerungen als frühe Vorschau."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen belegte Funktionen",
        "items": [
          "**Parallelität.** Per Konfiguration gesteuerte Daten-, Pipeline-, Tensor- und Sequenzparallelität.",
          "**Speicher.** ZeRO und heterogene Speicherverwaltung verringern, was jedes Gerät halten muss.",
          "**Modelle.** ShardFormer-Richtlinien decken Familien wie Llama, Qwen, Mixtral, DeepSeek-V3 und Gemma 4 ab.",
          "**Beispiele.** Das Repository enthält Trainings- und Inferenzbeispiele."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Ein zu großes Modell für eine GPU trainieren,** mit ZeRO oder Tensor-Parallelität.",
          "**Mit den Beispielen im Repository beginnen,** für Sprachmodelle, Bilder und Weltmodelle.",
          "**Im Container arbeiten:** `docker pull hpcaitech/colossalai:0.6.0`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**In eine gemeinsame Umgebung installieren.** Die exakten Pins für Transformers und Diffusers können mit anderen Projekten kollidieren.",
          "**Vorgebaute CUDA-Kernels erwarten.** Ohne `BUILD_EXT=1` werden sie zur Laufzeit übersetzt.",
          "**Eine ältere GPU mit CUDA 13.0 nutzen.** Das README nennt Compute Capability ab 7.5."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Sie betreiben Colossal-AI auf eigenen Rechnern; die Installationsschritte setzen keinen gehosteten Dienst voraus.**",
          "Das README verlinkt auch kommerzielle GPU-Cloud-Angebote von Firmen aus dem Projektumfeld. Auf colossalai.org fanden wir keine Datenschutzerklärung."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Teams mit mehreren Linux-GPUs oder Ascend-NPUs.**",
          "**Forschende**, die die Parallelisierungsstrategie selbst wählen wollen.",
          "**Projekte mit eigener Umgebung** für die fixierten Versionen."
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
            "Wichtigster Unterschied": "Bibliothek mit ZeRO und Tensor-Parallelität; nennt NVIDIA- und AMD-GPUs"
          },
          {
            "Tool": "[Axolotl](/de/power-local-llm/axolotl-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Fine-Tuning per YAML-Datei auf eigenen GPUs"
          },
          {
            "Tool": "[LitGPT](/de/power-local-llm/litgpt-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Gut lesbarer Modellcode mit einer Kommandozeile für Training und Serving"
          }
        ],
        "note": "Die Werkzeuge unterscheiden sich im Umfang."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Wird Colossal-AI noch gepflegt?",
            "a": "Laut den [Release Notes zu 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0) läuft die Pflege wieder in Vollzeit; die Version ist vom 16. Dezember 2026."
          },
          {
            "q": "Braucht der Bau des Docker-Images eine GPU?",
            "a": "Nein. Laut [README](https://github.com/hpcaitech/ColossalAI#installation) werden die CUDA-Erweiterungen beim Bau querübersetzt."
          },
          {
            "q": "Welche Python-Versionen funktionieren?",
            "a": "Das README nennt Python 3.10, 3.11 und 3.12."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Colossal-AI lohnt einen Blick für Linux-Teams, die mehrere Parallelisierungsstrategien brauchen und die fixierten Versionen isolieren können. Für reines Fine-Tuning macht ein konfigurationsbasiertes Werkzeug weniger Arbeit."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Colossal-AI-Website](https://colossalai.org/)",
          "[Repository und README](https://github.com/hpcaitech/ColossalAI)",
          "[Installationsvoraussetzungen](https://github.com/hpcaitech/ColossalAI#installation)",
          "[Release 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)",
          "[Hinweise zur Transformers-Kompatibilität](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md)",
          "[Doku zum Kommandozeilenwerkzeug](https://github.com/hpcaitech/ColossalAI/blob/main/docs/source/en/basics/command_line_tool.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[DeepSpeed](/de/power-local-llm/deepspeed-review) — Bibliothek für verteiltes Training",
          "[Axolotl](/de/power-local-llm/axolotl-review) — Fine-Tuning per Konfigurationsdatei"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Colossal-AI Review: entrena modelos en varias GPU",
    "seoTitle": "Colossal-AI Review: entrena modelos en varias GPU",
    "intro": "[Colossal-AI](https://colossalai.org/) es un sistema gratuito con licencia Apache 2.0, de HPC-AI Technology, para entrenar y ejecutar en paralelo modelos grandes con PyTorch. Este análisis se basa en el repositorio, su README y las notas de versión.",
    "metaDescription": "Colossal-AI es software libre Apache 2.0 que reparte el entrenamiento de modelos grandes entre varias GPU con ZeRO y paralelismo tensorial. Guía.",
    "twitterDescription": "Colossal-AI es software libre Apache 2.0 que reparte el entrenamiento de modelos grandes entre varias GPU con ZeRO y paralelismo tensorial. Guía.",
    "audience": "Desarrolladores y equipos de investigación que entrenan modelos grandes en varias máquinas Linux con GPU o NPU.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Colossal-AI análisis",
    "targetKeywords": [
      "Colossal-AI análisis",
      "instalar Colossal-AI",
      "ColossalAI 0.6.0",
      "versión de transformers colossalai",
      "ColossalAI Linux",
      "framework de entrenamiento distribuido",
      "alternativas a Colossal-AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Colossal-AI reparte el entrenamiento y la inferencia de modelos grandes entre varias máquinas con GPU o NPU que tú gestionas, para superar la memoria de una sola tarjeta.** **El README indica Linux y una versión exacta de Transformers, así que dale su propio entorno.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Para qué sirve Colossal-AI?",
        "answer": "Para entrenar y ejecutar modelos que no caben en un solo acelerador: paralelismo de datos, pipeline, tensorial y de secuencia, además de ZeRO. Pide Linux, Python 3.10 a 3.12, PyTorch desde 2.5 y por debajo de 2.14 y transformers==5.17.0.",
        "bullets": [
          "Linux es el único sistema citado.",
          "CUDA 12.1 o posterior para GPU NVIDIA.",
          "También hay imágenes Docker."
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
        "label": "Antes de instalar Colossal-AI",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Colossal-AI?",
        "anchor": "what-is-colossalai"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar Colossal-AI",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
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
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Colossal-AI es un conjunto de herramientas abierto que reparte el entrenamiento de modelos grandes entre muchos aceleradores."
          },
          {
            "type": "plain-terms",
            "text": "Si un modelo o su entrenamiento no cabe en una tarjeta gráfica, divide el trabajo y la memoria entre varias."
          }
        ],
        "items": [
          "Plataforma: Linux (x86_64 para GPU CUDA, ARM64 para NPU Ascend).",
          "Versiones fijadas: transformers 5.17.0 y diffusers 0.40.0.",
          "Paralelismo: de datos, de canalización, tensorial, de secuencia y ZeRO.",
          "Versión: 0.6.0 del 16 de diciembre de 2026; último cambio de código el 30 de diciembre de 2026.",
          "Licencia: Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en las fuentes indicadas abajo, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Colossal-AI."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Colossal-AI",
        "content": "**Comprueba el sistema operativo, las versiones fijadas y la generación de tu GPU antes de empezar.**",
        "items": [
          "Lo que no muestra el inicio rápido: Por defecto `pip install colossalai` no compila extensiones de PyTorch; los kernels CUDA se compilan al ejecutar cuando hacen falta ([instalación](https://github.com/hpcaitech/ColossalAI#installation)).",
          "Límite conocido: La misma sección dice que por ahora solo se admite Linux.",
          "Atención: La versión exacta de Transformers puede chocar con otros proyectos; las [notas de compatibilidad](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md) tratan la migración de modelos antiguos.",
          "Alternativas: [DeepSpeed](/es/power-local-llm/deepspeed-review) como biblioteca de entrenamiento comparable, o [Axolotl](/es/power-local-llm/axolotl-review) para ajustar desde un archivo de configuración.",
          "Lo que aporta esta página: Versiones fijadas, límites de plataforma y estado de las versiones en un solo sitio."
        ]
      },
      "overview": {
        "id": "what-is-colossalai",
        "title": "¿Qué es Colossal-AI?",
        "content": [
          "**Colossal-AI ofrece componentes de paralelismo que añades a tu código PyTorch.** El README cita paralelismo de datos, canalización, tensorial y de secuencia, ZeRO, autoparalelismo y gestión de memoria heterogénea.",
          "Las [notas de la versión 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0) dicen que el proyecto ha retomado el mantenimiento a tiempo completo; la versión anterior listada, 0.5.0, es de junio de 2025. Añade soporte para NPU Ascend, una receta de entrenamiento de modelos de mundo, más políticas de modelos y el optimizador Muon."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Colossal-AI es gratuito; se instala desde PyPI, desde el código o como imagen Docker.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Instalación",
            "Detalles": "`pip install colossalai` en Linux, o `docker pull hpcaitech/colossalai:0.6.0` (ver [instalación](https://github.com/hpcaitech/ColossalAI#installation))"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[colossalai.org](https://colossalai.org/)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[hpcaitech/ColossalAI](https://github.com/hpcaitech/ColossalAI), Apache-2.0"
          },
          {
            "Elemento": "Versión",
            "Detalles": "[0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0), 16 de diciembre de 2026"
          },
          {
            "Elemento": "Última actualización",
            "Detalles": "30 de diciembre de 2026 (cambio de código fusionado)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "No se encontró política de privacidad en el sitio del proyecto"
          }
        ],
        "note": "`BUILD_EXT=1` compila las extensiones de PyTorch durante la instalación en lugar de al ejecutar."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Colossal-AI",
        "content": [
          "**El orden sigue la sección de instalación del README.**"
        ],
        "numberedItems": [
          "Crea un entorno nuevo de Python 3.10–3.12 en Linux.",
          "Instala PyTorch dentro del rango admitido para tu CUDA.",
          "Ejecuta `pip install colossalai`, o `BUILD_EXT=1 pip install --no-binary=colossalai --no-build-isolation colossalai` para compilar ya las extensiones CUDA.",
          "Comprueba la compilación con `colossalai check -i`.",
          "Lanza tu script con `colossalai run`, en uno o varios nodos."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**GPU NVIDIA:** CUDA 12.1 o posterior, recomendado 12.8 o 13.0; con CUDA 13.0, compute capability 7.5 o superior (Ampere, Ada, Hopper, Blackwell).",
          "**NPU Ascend:** Linux ARM64 con PyTorch 2.13 y CANN 9.1.",
          "**Sistema operativo:** solo Linux por ahora, según el README."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "items": [
          "Ejecutas tus propios pesos en tus máquinas; no hace falta un modelo alojado.",
          "Las políticas ShardFormer cubren familias como Llama, Qwen, Mixtral, DeepSeek-V3 y Gemma 4.",
          "Las notas de la versión marcan lo multimodal como vista previa temprana."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "items": [
          "**Paralelismo.** De datos, canalización, tensorial y de secuencia, controlado por configuración.",
          "**Memoria.** ZeRO y la gestión heterogénea reducen lo que debe guardar cada dispositivo.",
          "**Modelos.** Las políticas ShardFormer cubren familias como Llama, Qwen, Mixtral, DeepSeek-V3 y Gemma 4.",
          "**Ejemplos.** El repositorio incluye ejemplos de entrenamiento e inferencia."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Entrenar un modelo demasiado grande para una GPU** con ZeRO o paralelismo tensorial.",
          "**Partir de los ejemplos del repositorio** para modelos de lenguaje, imágenes y modelos de mundo.",
          "**Trabajar en contenedor:** `docker pull hpcaitech/colossalai:0.6.0`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Instalar en un entorno compartido.** Las versiones fijas de Transformers y Diffusers pueden chocar con otros proyectos.",
          "**Esperar kernels CUDA precompilados.** Sin `BUILD_EXT=1` se compilan al ejecutar.",
          "**Usar una GPU antigua con CUDA 13.0.** El README pide compute capability 7.5 o superior."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Ejecutas Colossal-AI en tus propias máquinas; los pasos de instalación no exigen un servicio alojado.**",
          "El README también enlaza ofertas comerciales de GPU en la nube de empresas cercanas al proyecto. No encontramos política de privacidad en colossalai.org."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Equipos con varias GPU Linux o NPU Ascend.**",
          "**Investigadores** que quieren elegir la estrategia de paralelismo.",
          "**Proyectos que puedan dedicar un entorno** a las versiones fijadas."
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
            "Diferencia clave": "Biblioteca con ZeRO y paralelismo tensorial; cita GPU NVIDIA y AMD"
          },
          {
            "Herramienta": "[Axolotl](/es/power-local-llm/axolotl-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "Apache-2.0",
            "Diferencia clave": "Ajusta modelos desde un YAML en tus GPU"
          },
          {
            "Herramienta": "[LitGPT](/es/power-local-llm/litgpt-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "Apache-2.0",
            "Diferencia clave": "Código de modelos legible y una línea de comandos para entrenar y servir"
          }
        ],
        "note": "Las herramientas difieren en alcance."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Sigue mantenido Colossal-AI?",
            "a": "Las [notas de la versión 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0) dicen que se ha retomado el mantenimiento a tiempo completo; la versión es del 16 de diciembre de 2026."
          },
          {
            "q": "¿Hace falta GPU para construir la imagen Docker?",
            "a": "No. El [README](https://github.com/hpcaitech/ColossalAI#installation) indica que las extensiones CUDA se compilan de forma cruzada."
          },
          {
            "q": "¿Qué versiones de Python sirven?",
            "a": "El README cita Python 3.10, 3.11 y 3.12."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Colossal-AI merece una mirada en equipos con Linux que necesiten varias estrategias de paralelismo y puedan aislar sus versiones fijadas. Para solo ajustar un modelo, una herramienta basada en configuración da menos trabajo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Colossal-AI](https://colossalai.org/)",
          "[Repositorio y README](https://github.com/hpcaitech/ColossalAI)",
          "[Requisitos de instalación](https://github.com/hpcaitech/ColossalAI#installation)",
          "[Versión 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)",
          "[Notas de compatibilidad con Transformers](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md)",
          "[Documentación de la herramienta de línea de comandos](https://github.com/hpcaitech/ColossalAI/blob/main/docs/source/en/basics/command_line_tool.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[DeepSpeed](/es/power-local-llm/deepspeed-review) — biblioteca de entrenamiento distribuido",
          "[Axolotl](/es/power-local-llm/axolotl-review) — ajuste fino desde un archivo de configuración"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Colossal-AI Review : entraîner sur plusieurs GPU",
    "seoTitle": "Colossal-AI Review : entraîner sur plusieurs GPU",
    "intro": "[Colossal-AI](https://colossalai.org/) est un système gratuit sous licence Apache 2.0, de HPC-AI Technology, pour entraîner et exécuter en parallèle de grands modèles avec PyTorch. Cet avis s’appuie sur le dépôt, son README et les notes de version.",
    "metaDescription": "Colossal-AI est un logiciel libre Apache 2.0 qui répartit l’entraînement de grands modèles sur plusieurs GPU avec ZeRO et le parallélisme tensoriel.",
    "twitterDescription": "Colossal-AI est un logiciel libre Apache 2.0 qui répartit l’entraînement de grands modèles sur plusieurs GPU avec ZeRO et le parallélisme tensoriel.",
    "audience": "Développeurs et équipes de recherche qui entraînent de grands modèles sur plusieurs machines Linux à GPU ou NPU.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Colossal-AI avis",
    "targetKeywords": [
      "Colossal-AI avis",
      "installer Colossal-AI",
      "ColossalAI 0.6.0",
      "version transformers colossalai",
      "ColossalAI Linux",
      "framework d’entraînement distribué",
      "alternatives à Colossal-AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Colossal-AI répartit l’entraînement et l’inférence de grands modèles sur plusieurs machines GPU ou NPU que vous exploitez, pour dépasser la mémoire d’une seule carte.** **Le README indique Linux et une version exacte de Transformers : réservez-lui son propre environnement.**",
    "quickAnswerTop": {
      "fr": {
        "question": "À quoi sert Colossal-AI ?",
        "answer": "À entraîner et exécuter des modèles qui ne tiennent pas sur un accélérateur : parallélisme de données, de pipeline, tensoriel et de séquence, plus ZeRO. Il demande Linux, Python 3.10 à 3.12, PyTorch à partir de 2.5 et sous 2.14, et transformers==5.17.0.",
        "bullets": [
          "Linux est le seul système cité.",
          "CUDA 12.1 ou plus récent pour les GPU NVIDIA.",
          "Des images Docker sont aussi publiées."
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
        "label": "Avant d’installer Colossal-AI",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Colossal-AI ?",
        "anchor": "what-is-colossalai"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Installer Colossal-AI",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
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
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il s’adresse",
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
            "text": "Colossal-AI est une boîte à outils open source qui répartit l’entraînement de grands modèles sur de nombreux accélérateurs."
          },
          {
            "type": "plain-terms",
            "text": "Si un modèle ou son entraînement ne tient pas sur une carte graphique, elle répartit le travail et la mémoire sur plusieurs."
          }
        ],
        "items": [
          "Plateforme : Linux (x86_64 pour GPU CUDA, ARM64 pour NPU Ascend).",
          "Versions figées : transformers 5.17.0 et diffusers 0.40.0.",
          "Parallélisme : données, pipeline, tenseurs, séquences et ZeRO.",
          "Version : 0.6.0 du 16 décembre 2026 ; dernière mise à jour du code le 30 décembre 2026.",
          "Licence : Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette analyse s’appuie sur les sources listées ci-dessous, consultées le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Colossal-AI."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Colossal-AI",
        "content": "**Vérifiez le système d’exploitation, les versions figées et la génération de votre GPU avant de commencer.**",
        "items": [
          "Ce que le démarrage rapide ne montre pas : Par défaut, `pip install colossalai` ne compile aucune extension PyTorch ; les noyaux CUDA sont compilés à l’exécution au besoin ([installation](https://github.com/hpcaitech/ColossalAI#installation)).",
          "Limite connue : La même section indique que seul Linux est pris en charge pour l’instant.",
          "À surveiller : La version exacte de Transformers peut gêner d’autres projets ; les [notes de compatibilité](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md) traitent la migration d’anciens modèles.",
          "Alternatives : [DeepSpeed](/fr/power-local-llm/deepspeed-review), bibliothèque d’entraînement comparable, ou [Axolotl](/fr/power-local-llm/axolotl-review) pour affiner depuis un fichier de configuration.",
          "Ce que cette page ajoute : Versions figées, limites de plateforme et état des versions au même endroit."
        ]
      },
      "overview": {
        "id": "what-is-colossalai",
        "title": "Qu’est-ce que Colossal-AI ?",
        "content": [
          "**Colossal-AI fournit des composants de parallélisme à intégrer dans du code PyTorch.** Le README cite le parallélisme de données, de pipeline, de tenseurs et de séquences, ZeRO, l’auto-parallélisme et la gestion de mémoire hétérogène.",
          "Les [notes de la version 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0) annoncent la reprise d’une maintenance à plein temps ; la version précédente listée, 0.5.0, date de juin 2025. S’ajoutent les NPU Ascend, une recette d’entraînement de modèles de monde, de nouvelles politiques de modèles et l’optimiseur Muon."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**Colossal-AI est gratuit ; il s’installe depuis PyPI, les sources ou une image Docker.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Installation",
            "Détails": "`pip install colossalai` sous Linux, ou `docker pull hpcaitech/colossalai:0.6.0` (voir [installation](https://github.com/hpcaitech/ColossalAI#installation))"
          },
          {
            "Élément": "Site web",
            "Détails": "[colossalai.org](https://colossalai.org/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[hpcaitech/ColossalAI](https://github.com/hpcaitech/ColossalAI), Apache-2.0"
          },
          {
            "Élément": "Version",
            "Détails": "[0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0), 16 décembre 2026"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détails": "30 décembre 2026 (modification de code fusionnée)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "Aucune politique de confidentialité trouvée sur le site du projet"
          }
        ],
        "note": "`BUILD_EXT=1` compile les extensions PyTorch dès l’installation au lieu de l’exécution."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Colossal-AI",
        "content": [
          "**L’ordre suit la section d’installation du README.**"
        ],
        "numberedItems": [
          "Créez un environnement Python 3.10–3.12 sous Linux.",
          "Installez PyTorch dans la plage prise en charge, adaptée à votre CUDA.",
          "Lancez `pip install colossalai`, ou `BUILD_EXT=1 pip install --no-binary=colossalai --no-build-isolation colossalai` pour compiler tout de suite les extensions CUDA.",
          "Vérifiez avec `colossalai check -i`.",
          "Lancez votre script avec `colossalai run`, sur un ou plusieurs nœuds."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**GPU NVIDIA :** CUDA 12.1 ou plus, 12.8 ou 13.0 recommandé ; avec CUDA 13.0, compute capability 7.5 minimum (Ampere, Ada, Hopper, Blackwell).",
          "**NPU Ascend :** Linux ARM64 avec PyTorch 2.13 et CANN 9.1.",
          "**Système :** Linux uniquement pour l’instant, selon le README."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "items": [
          "Vous exécutez vos propres poids sur vos machines ; aucun modèle hébergé n’est nécessaire.",
          "Les politiques ShardFormer couvrent des familles comme Llama, Qwen, Mixtral, DeepSeek-V3 et Gemma 4.",
          "Les notes de version présentent les ajouts multimodaux comme des aperçus précoces."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "items": [
          "**Parallélisme.** Données, pipeline, tenseurs et séquences, pilotés par configuration.",
          "**Mémoire.** ZeRO et la gestion hétérogène réduisent ce que chaque appareil doit porter.",
          "**Modèles.** Les politiques ShardFormer couvrent Llama, Qwen, Mixtral, DeepSeek-V3 ou Gemma 4.",
          "**Exemples.** Le dépôt fournit des exemples d’entraînement et d’inférence."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "**Entraîner un modèle trop grand pour un GPU** avec ZeRO ou le parallélisme tensoriel.",
          "**Partir des exemples du dépôt** pour les modèles de langage, d’images et de monde.",
          "**Travailler en conteneur :** `docker pull hpcaitech/colossalai:0.6.0`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Installer dans un environnement partagé.** Les versions figées de Transformers et Diffusers peuvent entrer en conflit avec d’autres projets.",
          "**Attendre des noyaux CUDA précompilés.** Sans `BUILD_EXT=1`, ils sont compilés à l’exécution.",
          "**Utiliser un GPU ancien avec CUDA 13.0.** Le README exige une compute capability de 7.5 ou plus."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Vous exécutez Colossal-AI sur vos machines ; les étapes d’installation n’exigent aucun service hébergé.**",
          "Le README renvoie aussi à des offres commerciales de GPU dans le cloud d’entreprises liées au projet. Nous n’avons trouvé aucune politique de confidentialité sur colossalai.org."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Les équipes avec plusieurs GPU Linux ou NPU Ascend.**",
          "**Les chercheurs** qui veulent choisir la stratégie de parallélisme.",
          "**Les projets pouvant réserver un environnement** aux versions figées."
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
            "Différence principale": "Bibliothèque avec ZeRO et parallélisme de tenseurs ; cite les GPU NVIDIA et AMD"
          },
          {
            "Outil": "[Axolotl](/fr/power-local-llm/axolotl-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Fine-tuning depuis un YAML sur vos GPU"
          },
          {
            "Outil": "[LitGPT](/fr/power-local-llm/litgpt-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Code de modèles lisible et une ligne de commande pour entraîner et servir"
          }
        ],
        "note": "Les outils n’ont pas le même périmètre."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Colossal-AI est-il encore maintenu ?",
            "a": "Les [notes de la version 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0) annoncent la reprise d’une maintenance à plein temps ; la version date du 16 décembre 2026."
          },
          {
            "q": "Faut-il un GPU pour construire l’image Docker ?",
            "a": "Non. Le [README](https://github.com/hpcaitech/ColossalAI#installation) indique que les extensions CUDA sont compilées de façon croisée."
          },
          {
            "q": "Quelles versions de Python fonctionnent ?",
            "a": "Le README cite Python 3.10, 3.11 et 3.12."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Colossal-AI mérite un regard pour les équipes Linux qui ont besoin de plusieurs stratégies de parallélisme et peuvent isoler ses versions figées. Pour un simple fine-tuning, un outil à configuration demande moins d’efforts."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Colossal-AI](https://colossalai.org/)",
          "[Dépôt et README](https://github.com/hpcaitech/ColossalAI)",
          "[Prérequis d’installation](https://github.com/hpcaitech/ColossalAI#installation)",
          "[Version 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)",
          "[Notes de compatibilité Transformers](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md)",
          "[Documentation de l’outil en ligne de commande](https://github.com/hpcaitech/ColossalAI/blob/main/docs/source/en/basics/command_line_tool.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[DeepSpeed](/fr/power-local-llm/deepspeed-review) — bibliothèque d’entraînement distribué",
          "[Axolotl](/fr/power-local-llm/axolotl-review) — fine-tuning depuis un fichier de configuration"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Colossal-AIレビュー：複数GPUで大規模モデル学習",
    "seoTitle": "Colossal-AIレビュー：複数GPUで大規模モデル学習",
    "intro": "[Colossal-AI](https://colossalai.org/)は、HPC-AI Technologyが提供するApache 2.0の無料システムで、PyTorchで大規模モデルを並列に学習・実行します。このレビューはリポジトリ、README、リリースノートに基づいています。",
    "metaDescription": "Colossal-AIはApache 2.0の無料ソフトです。ZeROやテンソル並列で大規模モデルの学習を複数GPUに分散できます。導入手順、必要な環境、よくある間違いを解説します。",
    "twitterDescription": "Colossal-AIはApache 2.0の無料ソフトです。ZeROやテンソル並列で大規模モデルの学習を複数GPUに分散できます。導入手順、必要な環境、よくある間違いを解説します。",
    "audience": "GPUやNPUを積んだ複数のLinuxマシンで大規模モデルを学習する開発者・研究チーム向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Colossal-AI レビュー",
    "targetKeywords": [
      "Colossal-AI レビュー",
      "Colossal-AI インストール",
      "ColossalAI 0.6.0",
      "colossalai transformers バージョン",
      "ColossalAI Linux",
      "分散学習 フレームワーク",
      "Colossal-AI 代替"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Colossal-AIは大規模モデルの学習と推論を自分で運用する複数のGPU・NPUマシンに分散し、1枚のカードのメモリを超える処理を可能にします。** **READMEはLinuxと特定版のTransformersを指定しているため、専用環境を用意してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Colossal-AIは何に向いていますか？",
        "answer": "1つのアクセラレータに収まらないモデルの学習と実行です。データ、パイプライン、テンソル、シーケンス並列とZeROを備えます。Linux、Python 3.10〜3.12、PyTorch 2.5以上2.14未満、transformers==5.17.0が必要です。",
        "bullets": [
          "記載されているOSはLinuxのみです。",
          "NVIDIA GPUにはCUDA 12.1以上が必要です。",
          "Dockerイメージも公開されています。"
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
        "label": "Colossal-AIをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Colossal-AIとは",
        "anchor": "what-is-colossalai"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Colossal-AIのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "情報源で確認できる機能",
        "anchor": "key-features"
      },
      {
        "label": "活用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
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
            "text": "Colossal-AIは、大規模モデルの学習を多数のアクセラレータに分割するオープンソースのツール群です。"
          },
          {
            "type": "plain-terms",
            "text": "モデルや学習が1枚のGPUに収まらないとき、処理とメモリを複数枚に分けます。"
          }
        ],
        "items": [
          "対応OS：Linux（CUDA GPUはx86_64、Ascend NPUはARM64）。",
          "固定依存：transformers 5.17.0とdiffusers 0.40.0。",
          "並列化：データ、パイプライン、テンソル、シーケンス、ZeRO。",
          "バージョン：0.6.0（2026年12月16日）。最終コード更新は2026年12月30日。",
          "ライセンス：Apache 2.0。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは、下記の情報源を2026年12月25日に確認してまとめたものです。PromptQuorumはColossal-AIをインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Colossal-AIをインストールする前に",
        "content": "**始める前に、OS、固定されたバージョン、GPUの世代を確認してください。**",
        "items": [
          "クイックスタートでは分からない点： `pip install colossalai`は既定でPyTorch拡張をビルドせず、CUDAカーネルは必要時に実行中にビルドされます（[インストール](https://github.com/hpcaitech/ColossalAI#installation)）。",
          "既知の制限： 同じ欄には、現時点ではLinuxのみ対応とあります。",
          "注意点： Transformersの固定指定は他のプロジェクトと衝突し得ます。旧モデルの移行は[互換性メモ](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md)にあります。",
          "代替ツール： 近い学習ライブラリなら[DeepSpeed](/ja/power-local-llm/deepspeed-review)、設定ファイルで追加学習するなら[Axolotl](/ja/power-local-llm/axolotl-review)。",
          "このページで補う内容： 固定依存、対応OSの制限、リリース状況を1か所にまとめています。"
        ]
      },
      "overview": {
        "id": "what-is-colossalai",
        "title": "Colossal-AIとは",
        "content": [
          "**Colossal-AIは、PyTorchのコードに組み込む並列化の部品を提供します。** READMEはデータ、パイプライン、テンソル、シーケンスの各並列、ZeRO、自動並列、異種メモリ管理を挙げています。",
          "[0.6.0のリリースノート](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)は、常勤体制での保守を再開したと述べています。一覧上の前版0.5.0は2025年6月です。Ascend NPU対応、ワールドモデル学習のレシピ、モデル対応の追加、Muonオプティマイザが加わりました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Colossal-AIは無料で、PyPI、ソース、Dockerイメージから導入できます。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "インストール",
            "内容": "Linuxで`pip install colossalai`、または`docker pull hpcaitech/colossalai:0.6.0`（[インストール](https://github.com/hpcaitech/ColossalAI#installation)を参照）"
          },
          {
            "項目": "公式サイト",
            "内容": "[colossalai.org](https://colossalai.org/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[hpcaitech/ColossalAI](https://github.com/hpcaitech/ColossalAI), Apache-2.0"
          },
          {
            "項目": "バージョン",
            "内容": "[0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)、2026年12月16日"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月30日（コード変更のマージ）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "プロジェクトのサイトにプライバシーポリシーは見つかりませんでした"
          }
        ],
        "note": "`BUILD_EXT=1`を指定すると、PyTorch拡張を実行時ではなくインストール時にビルドします。"
      },
      "setup": {
        "id": "setup",
        "title": "Colossal-AIのセットアップ手順",
        "content": [
          "**READMEのインストール節に沿った順番です。**"
        ],
        "numberedItems": [
          "LinuxでPython 3.10〜3.12の新しい環境を作ります。",
          "使うCUDAに合う対応範囲のPyTorchを入れます。",
          "`pip install colossalai`を実行します。先にCUDA拡張をビルドするなら`BUILD_EXT=1 pip install --no-binary=colossalai --no-build-isolation colossalai`。",
          "`colossalai check -i`でビルドを確認します。",
          "`colossalai run`で学習スクリプトを1台または複数台で起動します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**NVIDIA GPU：** CUDA 12.1以降（12.8か13.0推奨）。CUDA 13.0ではcompute capability 7.5以上（Ampere、Ada、Hopper、Blackwell）。",
          "**Ascend NPU：** ARM64版LinuxとPyTorch 2.13、CANN 9.1。",
          "**OS：** READMEによると現状はLinuxのみ。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "items": [
          "自分のモデル重みを自分のマシンで扱え、外部ホストのモデルは不要です。",
          "ShardFormerのポリシーはLlama、Qwen、Mixtral、DeepSeek-V3、Gemma 4などに対応します。",
          "リリースノートはマルチモーダル関連の追加を初期プレビューとしています。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "items": [
          "**並列化。** 設定で指定するデータ、パイプライン、テンソル、シーケンスの並列。",
          "**メモリ。** ZeROと異種メモリ管理で各デバイスの保持量を減らします。",
          "**モデル。** ShardFormerはLlama、Qwen、Mixtral、DeepSeek-V3、Gemma 4などに対応します。",
          "**サンプル。** リポジトリに学習と推論の例があります。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "活用例",
        "items": [
          "**1枚のGPUに収まらないモデルの学習：** ZeROやテンソル並列を使います。",
          "**リポジトリのサンプルから開始：** 言語、画像、ワールドモデル向けがあります。",
          "**コンテナで実行：** `docker pull hpcaitech/colossalai:0.6.0`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**共有環境に導入する。** TransformersとDiffusersの版固定が他のプロジェクトと衝突することがあります。",
          "**ビルド済みCUDAカーネルを期待する。** `BUILD_EXT=1`がなければ実行時にコンパイルされます。",
          "**CUDA 13.0で古いGPUを使う。** READMEはcompute capability 7.5以上としています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**Colossal-AIは自分のマシンで動かします。導入手順にホスト型サービスは必須ではありません。**",
          "READMEには、プロジェクト周辺企業の商用GPUクラウドへのリンクもあります。colossalai.orgでプライバシーポリシーは見つかりませんでした。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**LinuxのGPUやAscend NPUを複数持つチーム。**",
          "**並列化の方式を自分で選びたい研究者。**",
          "**固定依存のために専用環境を用意できるプロジェクト。**"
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
            "主な違い": "ZeROとテンソル並列を持つライブラリ。NVIDIAとAMDのGPUを記載"
          },
          {
            "ツール": "[Axolotl](/ja/power-local-llm/axolotl-review)",
            "対応環境": "macOS / Windows / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "YAMLファイルで自分のGPU上で追加学習"
          },
          {
            "ツール": "[LitGPT](/ja/power-local-llm/litgpt-review)",
            "対応環境": "macOS / Windows / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "読みやすいモデルコードと学習・配信用のコマンドライン"
          }
        ],
        "note": "各ツールは対象範囲が異なります。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Colossal-AIは今も保守されていますか？",
            "a": "[0.6.0のリリースノート](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)は常勤体制の保守を再開したと述べています。公開日は2026年12月16日です。"
          },
          {
            "q": "Dockerイメージのビルドに GPU は必要ですか？",
            "a": "いいえ。[README](https://github.com/hpcaitech/ColossalAI#installation)によると、CUDA拡張はビルド時にクロスコンパイルされます。"
          },
          {
            "q": "対応するPythonは？",
            "a": "READMEはPython 3.10、3.11、3.12を挙げています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Colossal-AIは、複数の並列化方式が必要で、固定された依存を分離できるLinuxチームに検討の価値があります。単なる追加学習なら、設定ファイル型のツールの方が手間は少なくなります。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Colossal-AI公式サイト](https://colossalai.org/)",
          "[リポジトリとREADME](https://github.com/hpcaitech/ColossalAI)",
          "[インストール要件](https://github.com/hpcaitech/ColossalAI#installation)",
          "[リリース0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)",
          "[Transformers互換性メモ](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md)",
          "[コマンドラインツールの文書](https://github.com/hpcaitech/ColossalAI/blob/main/docs/source/en/basics/command_line_tool.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[DeepSpeed](/ja/power-local-llm/deepspeed-review) — 分散学習ライブラリ",
          "[Axolotl](/ja/power-local-llm/axolotl-review) — 設定ファイルでの追加学習"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Colossal-AI Review: treine modelos em várias GPUs",
    "seoTitle": "Colossal-AI Review: treine modelos em várias GPUs",
    "intro": "[Colossal-AI](https://colossalai.org/) é um sistema gratuito sob licença Apache 2.0, da HPC-AI Technology, para treinar e executar modelos grandes em paralelo com PyTorch. Esta análise se baseia no repositório, no README e nas notas de versão.",
    "metaDescription": "O Colossal-AI é software livre Apache 2.0 que divide o treinamento de modelos grandes entre várias GPUs com ZeRO e paralelismo tensorial. Guia.",
    "twitterDescription": "O Colossal-AI é software livre Apache 2.0 que divide o treinamento de modelos grandes entre várias GPUs com ZeRO e paralelismo tensorial. Guia.",
    "audience": "Desenvolvedores e equipes de pesquisa que treinam modelos grandes em várias máquinas Linux com GPU ou NPU.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Colossal-AI análise",
    "targetKeywords": [
      "Colossal-AI análise",
      "instalar Colossal-AI",
      "ColossalAI 0.6.0",
      "versão do transformers colossalai",
      "ColossalAI Linux",
      "framework de treinamento distribuído",
      "alternativas ao Colossal-AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Colossal-AI divide o treinamento e a inferência de modelos grandes entre várias máquinas com GPU ou NPU que você opera, para ir além da memória de uma placa.** **O README indica Linux e uma versão exata do Transformers, então dê a ele um ambiente próprio.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Para que serve o Colossal-AI?",
        "answer": "Para treinar e executar modelos que não cabem em um acelerador: paralelismo de dados, pipeline, tensorial e de sequência, além do ZeRO. Exige Linux, Python 3.10 a 3.12, PyTorch a partir de 2.5 e abaixo de 2.14 e transformers==5.17.0.",
        "bullets": [
          "Linux é o único sistema citado.",
          "CUDA 12.1 ou mais recente para GPUs NVIDIA.",
          "Também há imagens Docker."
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
        "label": "Antes de instalar o Colossal-AI",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Colossal-AI?",
        "anchor": "what-is-colossalai"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Colossal-AI",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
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
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
            "text": "O Colossal-AI é um conjunto de ferramentas de código aberto que divide o treinamento de modelos grandes entre muitos aceleradores."
          },
          {
            "type": "plain-terms",
            "text": "Se um modelo ou o treinamento não cabe em uma placa de vídeo, ele divide o trabalho e a memória entre várias."
          }
        ],
        "items": [
          "Plataforma: Linux (x86_64 para GPUs CUDA, ARM64 para NPUs Ascend).",
          "Versões fixadas: transformers 5.17.0 e diffusers 0.40.0.",
          "Paralelismo: de dados, pipeline, tensor, sequência e ZeRO.",
          "Versão: 0.6.0 de 16 de dezembro de 2026; última mudança de código em 30 de dezembro de 2026.",
          "Licença: Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas fontes listadas abaixo, lidas em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o Colossal-AI."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Colossal-AI",
        "content": "**Confira o sistema operacional, as versões fixadas e a geração da sua GPU antes de começar.**",
        "items": [
          "O que o início rápido não mostra: Por padrão, `pip install colossalai` não compila extensões do PyTorch; os kernels CUDA são compilados na execução quando necessário ([instalação](https://github.com/hpcaitech/ColossalAI#installation)).",
          "Limite conhecido: A mesma seção diz que por enquanto só Linux é suportado.",
          "Atenção: A versão exata do Transformers pode conflitar com outros projetos; as [notas de compatibilidade](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md) tratam da migração de modelos antigos.",
          "Alternativas: [DeepSpeed](/pt/power-local-llm/deepspeed-review) como biblioteca de treinamento comparável, ou [Axolotl](/pt/power-local-llm/axolotl-review) para ajuste por arquivo de configuração.",
          "O que esta página acrescenta: Versões fixadas, limites de plataforma e situação das versões em um só lugar."
        ]
      },
      "overview": {
        "id": "what-is-colossalai",
        "title": "O que é o Colossal-AI?",
        "content": [
          "**O Colossal-AI oferece componentes de paralelismo para adicionar ao código PyTorch.** O README cita paralelismo de dados, pipeline, tensor e sequência, ZeRO, autoparalelismo e gerenciamento de memória heterogênea.",
          "As [notas da versão 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0) dizem que o projeto retomou a manutenção em tempo integral; a versão anterior listada, 0.5.0, é de junho de 2025. Entram suporte a NPUs Ascend, uma receita de treino de modelos de mundo, novas políticas de modelos e o otimizador Muon."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Colossal-AI é gratuito; pode ser instalado pelo PyPI, pelo código-fonte ou como imagem Docker.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Instalação",
            "Detalhes": "`pip install colossalai` no Linux, ou `docker pull hpcaitech/colossalai:0.6.0` (veja a [instalação](https://github.com/hpcaitech/ColossalAI#installation))"
          },
          {
            "Item": "Site",
            "Detalhes": "[colossalai.org](https://colossalai.org/)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[hpcaitech/ColossalAI](https://github.com/hpcaitech/ColossalAI), Apache-2.0"
          },
          {
            "Item": "Versão",
            "Detalhes": "[0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0), 16 de dezembro de 2026"
          },
          {
            "Item": "Última atualização",
            "Detalhes": "30 de dezembro de 2026 (mudança de código incorporada)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "Nenhuma política de privacidade encontrada no site do projeto"
          }
        ],
        "note": "`BUILD_EXT=1` compila as extensões do PyTorch na instalação em vez de na execução."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Colossal-AI",
        "content": [
          "**A ordem segue a seção de instalação do README.**"
        ],
        "numberedItems": [
          "Crie um ambiente novo com Python 3.10–3.12 no Linux.",
          "Instale o PyTorch na faixa suportada para a sua CUDA.",
          "Rode `pip install colossalai`, ou `BUILD_EXT=1 pip install --no-binary=colossalai --no-build-isolation colossalai` para compilar já as extensões CUDA.",
          "Confira com `colossalai check -i`.",
          "Inicie o script com `colossalai run`, em um ou vários nós."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**GPUs NVIDIA:** CUDA 12.1 ou mais nova, recomendada 12.8 ou 13.0; com CUDA 13.0, compute capability 7.5 ou superior (Ampere, Ada, Hopper, Blackwell).",
          "**NPUs Ascend:** Linux ARM64 com PyTorch 2.13 e CANN 9.1.",
          "**Sistema:** por enquanto só Linux, segundo o README."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "Você roda seus próprios pesos nas suas máquinas; não é preciso modelo hospedado.",
          "As políticas ShardFormer cobrem famílias como Llama, Qwen, Mixtral, DeepSeek-V3 e Gemma 4.",
          "As notas da versão tratam o suporte multimodal como prévia inicial."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "items": [
          "**Paralelismo.** De dados, pipeline, tensor e sequência, definidos por configuração.",
          "**Memória.** ZeRO e o gerenciamento heterogêneo reduzem o que cada dispositivo precisa guardar.",
          "**Modelos.** As políticas do ShardFormer cobrem Llama, Qwen, Mixtral, DeepSeek-V3 e Gemma 4, entre outras.",
          "**Exemplos.** O repositório traz exemplos de treinamento e inferência."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Treinar um modelo grande demais para uma GPU** com ZeRO ou paralelismo tensorial.",
          "**Começar pelos exemplos do repositório** para modelos de linguagem, imagem e mundo.",
          "**Trabalhar em contêiner:** `docker pull hpcaitech/colossalai:0.6.0`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Instalar em um ambiente compartilhado.** As versões fixas de Transformers e Diffusers podem conflitar com outros projetos.",
          "**Esperar kernels CUDA prontos.** Sem `BUILD_EXT=1` eles são compilados na execução.",
          "**Usar GPU antiga com CUDA 13.0.** O README pede compute capability 7.5 ou superior."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Você executa o Colossal-AI nas suas máquinas; as etapas de instalação não exigem um serviço hospedado.**",
          "O README também aponta para ofertas comerciais de GPU na nuvem de empresas ligadas ao projeto. Não encontramos política de privacidade em colossalai.org."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Equipes com várias GPUs Linux ou NPUs Ascend.**",
          "**Pesquisadores** que querem escolher a estratégia de paralelismo.",
          "**Projetos que podem dedicar um ambiente** às versões fixadas."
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
            "Principal diferença": "Biblioteca com ZeRO e paralelismo de tensores; cita GPUs NVIDIA e AMD"
          },
          {
            "Ferramenta": "[Axolotl](/pt/power-local-llm/axolotl-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Ajuste fino a partir de um YAML nas suas GPUs"
          },
          {
            "Ferramenta": "[LitGPT](/pt/power-local-llm/litgpt-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Código de modelos legível e uma linha de comando para treinar e servir"
          }
        ],
        "note": "As ferramentas têm escopos diferentes."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Colossal-AI ainda é mantido?",
            "a": "As [notas da versão 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0) dizem que a manutenção em tempo integral voltou; a versão é de 16 de dezembro de 2026."
          },
          {
            "q": "Preciso de GPU para construir a imagem Docker?",
            "a": "Não. O [README](https://github.com/hpcaitech/ColossalAI#installation) diz que as extensões CUDA são compiladas de forma cruzada."
          },
          {
            "q": "Quais versões do Python funcionam?",
            "a": "O README cita Python 3.10, 3.11 e 3.12."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Colossal-AI vale a avaliação para equipes com Linux que precisam de várias estratégias de paralelismo e conseguem isolar as versões fixadas. Para apenas ajustar um modelo, uma ferramenta por configuração dá menos trabalho."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Colossal-AI](https://colossalai.org/)",
          "[Repositório e README](https://github.com/hpcaitech/ColossalAI)",
          "[Requisitos de instalação](https://github.com/hpcaitech/ColossalAI#installation)",
          "[Versão 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)",
          "[Notas de compatibilidade com Transformers](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md)",
          "[Documentação da ferramenta de linha de comando](https://github.com/hpcaitech/ColossalAI/blob/main/docs/source/en/basics/command_line_tool.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[DeepSpeed](/pt/power-local-llm/deepspeed-review) — biblioteca de treinamento distribuído",
          "[Axolotl](/pt/power-local-llm/axolotl-review) — ajuste fino por arquivo de configuração"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "مراجعة Colossal-AI: تدريب النماذج على عدة GPU",
    "seoTitle": "مراجعة Colossal-AI: تدريب النماذج على عدة GPU",
    "intro": "[Colossal-AI](https://colossalai.org/) نظام مجاني برخصة Apache 2.0 من HPC-AI Technology لتدريب النماذج الكبيرة وتشغيلها بالتوازي على PyTorch. تستند هذه المراجعة إلى المستودع وملف README وملاحظات الإصدار.",
    "metaDescription": "Colossal-AI برنامج مجاني برخصة Apache 2.0 يوزّع تدريب النماذج الكبيرة على عدة بطاقات عبر ZeRO وتوازي الموترات. الإعداد والمتطلبات.",
    "twitterDescription": "Colossal-AI برنامج مجاني برخصة Apache 2.0 يوزّع تدريب النماذج الكبيرة على عدة بطاقات عبر ZeRO وتوازي الموترات. الإعداد والمتطلبات.",
    "audience": "للمطورين وفرق البحث الذين يدربون نماذج كبيرة على عدة أجهزة لينكس مزودة بوحدات GPU أو NPU.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Colossal-AI مراجعة",
    "targetKeywords": [
      "Colossal-AI مراجعة",
      "تثبيت Colossal-AI",
      "ColossalAI 0.6.0",
      "إصدار transformers مع colossalai",
      "ColossalAI Linux",
      "إطار التدريب الموزع",
      "بدائل Colossal-AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يوزّع Colossal-AI تدريب النماذج الكبيرة واستدلالها على عدة أجهزة GPU أو NPU تشغّلها بنفسك، فيتجاوز العمل ذاكرة البطاقة الواحدة.** **يذكر README نظام Linux وإصدارًا محددًا من Transformers، فخصّص له بيئة مستقلة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "فيم يفيد Colossal-AI؟",
        "answer": "في تدريب وتشغيل نماذج لا تتسع لمسرّع واحد: توازي البيانات وخط المعالجة والموترات والتسلسل إضافة إلى ZeRO. ويتطلب Linux وPython من 3.10 إلى 3.12 وPyTorch من 2.5 ودون 2.14 وtransformers==5.17.0.",
        "bullets": [
          "لينكس هو نظام التشغيل الوحيد المذكور.",
          "CUDA 12.1 أو أحدث لوحدات NVIDIA.",
          "تتوفر أيضاً صور Docker."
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
        "label": "قبل تثبيت Colossal-AI",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Colossal-AI؟",
        "anchor": "what-is-colossalai"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد Colossal-AI",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات التي تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
            "text": "Colossal-AI مجموعة أدوات مفتوحة المصدر توزع تدريب النماذج الكبيرة على عدد من المسرّعات."
          },
          {
            "type": "plain-terms",
            "text": "إذا لم يتسع النموذج أو تدريبه لبطاقة رسومية واحدة، فإنه يقسم العمل والذاكرة على عدة بطاقات."
          }
        ],
        "items": [
          "المنصة: لينكس (x86_64 لوحدات CUDA وARM64 لوحدات Ascend).",
          "إصدارات مثبتة: transformers 5.17.0 وdiffusers 0.40.0.",
          "التوازي: البيانات وخط المعالجة والموترات والتسلسل وZeRO.",
          "الإصدار: 0.6.0 في 16 ديسمبر 2026؛ وآخر تحديث للشيفرة في 30 ديسمبر 2026.",
          "الرخصة: Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر المذكورة أدناه، وقد اطلعنا عليها في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة Colossal-AI ولم يختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Colossal-AI",
        "content": "**تحقق من نظام التشغيل والإصدارات المثبتة وجيل وحدة GPU قبل أن تبدأ.**",
        "items": [
          "ما لا يظهره دليل البدء السريع: افتراضياً لا يبني الأمر `pip install colossalai` امتدادات PyTorch، وتُترجم أنوية CUDA وقت التشغيل عند الحاجة ([التثبيت](https://github.com/hpcaitech/ColossalAI#installation)).",
          "قيد معروف: يذكر القسم نفسه أن لينكس وحده مدعوم حالياً.",
          "انتبه: قد يتعارض تثبيت إصدار Transformers مع مشاريع أخرى، وتتناول [ملاحظات التوافق](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md) ترحيل النماذج الأقدم.",
          "البدائل: [DeepSpeed](/ar/power-local-llm/deepspeed-review) بوصفه مكتبة تدريب مشابهة، أو [Axolotl](/ar/power-local-llm/axolotl-review) للضبط الدقيق من ملف إعداد.",
          "ما تضيفه هذه الصفحة: الإصدارات المثبتة وقيود المنصات وحالة الإصدارات في مكان واحد."
        ]
      },
      "overview": {
        "id": "what-is-colossalai",
        "title": "ما هو Colossal-AI؟",
        "content": [
          "**يوفر Colossal-AI مكونات توازٍ تضيفها إلى شيفرة PyTorch.** ويذكر README توازي البيانات وخط المعالجة والموترات والتسلسل وZeRO والتوازي التلقائي وإدارة الذاكرة غير المتجانسة.",
          "تقول [ملاحظات الإصدار 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0) إن المشروع استأنف الصيانة بدوام كامل؛ والإصدار السابق المدرج 0.5.0 يعود إلى يونيو 2025. ويضيف دعم وحدات Ascend ووصفة لتدريب نماذج العالم وسياسات نماذج إضافية والمُحسِّن Muon."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**Colossal-AI مجاني، ويمكن تثبيته من PyPI أو من المصدر أو بصورة Docker.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "التثبيت",
            "التفاصيل": "`pip install colossalai` على لينكس، أو `docker pull hpcaitech/colossalai:0.6.0` (انظر [التثبيت](https://github.com/hpcaitech/ColossalAI#installation))"
          },
          {
            "البند": "الموقع الرسمي",
            "التفاصيل": "[colossalai.org](https://colossalai.org/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[hpcaitech/ColossalAI](https://github.com/hpcaitech/ColossalAI), Apache-2.0"
          },
          {
            "البند": "الإصدار",
            "التفاصيل": "[0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)، 16 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "التفاصيل": "30 ديسمبر 2026 (دمج تعديل في الشيفرة)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "لم نعثر على سياسة خصوصية في موقع المشروع"
          }
        ],
        "note": "يبني `BUILD_EXT=1` امتدادات PyTorch أثناء التثبيت بدلاً من وقت التشغيل."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Colossal-AI",
        "content": [
          "**يتبع الترتيب قسم التثبيت في README.**"
        ],
        "numberedItems": [
          "أنشئ بيئة جديدة بـPython 3.10–3.12 على Linux.",
          "ثبّت PyTorch ضمن المدى المدعوم بما يناسب إصدار CUDA لديك.",
          "نفّذ `pip install colossalai`، أو `BUILD_EXT=1 pip install --no-binary=colossalai --no-build-isolation colossalai` لبناء امتدادات CUDA فورًا.",
          "تحقق من البناء بالأمر `colossalai check -i`.",
          "شغّل نص التدريب بالأمر `colossalai run` على عقدة أو أكثر."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**بطاقات NVIDIA:** ‏CUDA 12.1 أو أحدث، ويُنصح بـ12.8 أو 13.0؛ وعلى CUDA 13.0 قدرة حوسبة 7.5 فأعلى (Ampere وAda وHopper وBlackwell).",
          "**معالجات Ascend:** نظام Linux بمعمارية ARM64 مع PyTorch 2.13 وCANN 9.1.",
          "**نظام التشغيل:** Linux فقط حاليًا بحسب README."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "تشغّل أوزان نماذجك على أجهزتك ولا تحتاج إلى نموذج مستضاف.",
          "تغطي سياسات ShardFormer عائلات مثل Llama وQwen وMixtral وDeepSeek-V3 وGemma 4.",
          "تصف ملاحظات الإصدار الإضافات متعددة الوسائط بأنها معاينات مبكرة."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي تؤكدها المصادر",
        "items": [
          "**التوازي.** توازي البيانات وخط المعالجة والموترات والتسلسل بحسب الإعدادات.",
          "**الذاكرة.** يقلل ZeRO وإدارة الذاكرة غير المتجانسة ما يحمله كل جهاز.",
          "**النماذج.** تغطي سياسات ShardFormer عائلات مثل Llama وQwen وMixtral وDeepSeek-V3 وGemma 4.",
          "**الأمثلة.** يضم المستودع أمثلة للتدريب والاستدلال."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**تدريب نموذج أكبر من بطاقة واحدة** عبر ZeRO أو توازي الموترات.",
          "**البدء من أمثلة المستودع** للنماذج اللغوية والصور ونماذج العالم.",
          "**العمل داخل حاوية:** `docker pull hpcaitech/colossalai:0.6.0`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**التثبيت في بيئة مشتركة.** قد تتعارض الإصدارات المثبّتة من Transformers وDiffusers مع مشاريع أخرى.",
          "**توقّع نوى CUDA جاهزة.** تُبنى أثناء التشغيل ما لم تضبط `BUILD_EXT=1`.",
          "**استخدام بطاقة قديمة مع CUDA 13.0.** يشترط README قدرة حوسبة 7.5 فأعلى."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**تشغّل Colossal-AI على أجهزتك، ولا تشترط خطوات التثبيت خدمة مستضافة.**",
          "يربط README أيضًا بعروض سحابية تجارية للـGPU من شركات محيطة بالمشروع. لم نجد سياسة خصوصية على colossalai.org."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**الفرق التي لديها عدة وحدات GPU على لينكس أو وحدات Ascend.**",
          "**الباحثون** الذين يريدون اختيار استراتيجية التوازي.",
          "**المشاريع القادرة على تخصيص بيئة** للإصدارات المثبتة."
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
            "الفرق الأساسي": "مكتبة تضم ZeRO وتوازي الموترات، وتذكر وحدات NVIDIA وAMD"
          },
          {
            "الأداة": "[Axolotl](/ar/power-local-llm/axolotl-review)",
            "المنصات": "macOS / Windows / Linux",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "ضبط دقيق من ملف YAML على وحداتك"
          },
          {
            "الأداة": "[LitGPT](/ar/power-local-llm/litgpt-review)",
            "المنصات": "macOS / Windows / Linux",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "شيفرة نماذج مقروءة وسطر أوامر واحد للتدريب والتقديم"
          }
        ],
        "note": "تختلف الأدوات في نطاقها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل ما زال Colossal-AI قيد الصيانة؟",
            "a": "تقول [ملاحظات الإصدار 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0) إن الصيانة بدوام كامل استؤنفت، والإصدار مؤرخ في 16 ديسمبر 2026."
          },
          {
            "q": "هل يلزم GPU لبناء صورة Docker؟",
            "a": "لا. يذكر [README](https://github.com/hpcaitech/ColossalAI#installation) أن امتدادات CUDA تُترجم ترجمة متقاطعة أثناء البناء."
          },
          {
            "q": "ما إصدارات Python المدعومة؟",
            "a": "يذكر README الإصدارات 3.10 و3.11 و3.12."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Colossal-AI النظر لدى فرق لينكس التي تحتاج عدة استراتيجيات للتوازي وتستطيع عزل إصداراته المثبتة. أما الضبط الدقيق البسيط فأداة قائمة على الإعدادات أقل جهداً."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Colossal-AI](https://colossalai.org/)",
          "[المستودع وREADME](https://github.com/hpcaitech/ColossalAI)",
          "[متطلبات التثبيت](https://github.com/hpcaitech/ColossalAI#installation)",
          "[الإصدار 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)",
          "[ملاحظات التوافق مع Transformers](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md)",
          "[توثيق أداة سطر الأوامر](https://github.com/hpcaitech/ColossalAI/blob/main/docs/source/en/basics/command_line_tool.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[DeepSpeed](/ar/power-local-llm/deepspeed-review) — مكتبة التدريب الموزع",
          "[Axolotl](/ar/power-local-llm/axolotl-review) — ضبط دقيق من ملف إعداد"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Colossal-AI 评测：用多张显卡训练大模型",
    "seoTitle": "Colossal-AI 评测：用多张显卡训练大模型",
    "intro": "[Colossal-AI](https://colossalai.org/) 是 HPC-AI Technology 推出的 Apache 2.0 免费系统，基于 PyTorch 并行训练和运行大模型。本评测基于代码仓库、README 和版本说明。",
    "metaDescription": "Colossal-AI 是 Apache 2.0 许可的免费系统，借助 ZeRO 和张量并行把大模型训练分摊到多块 GPU。本文介绍安装步骤、硬件与版本要求以及常见错误。",
    "twitterDescription": "Colossal-AI 是 Apache 2.0 许可的免费系统，借助 ZeRO 和张量并行把大模型训练分摊到多块 GPU。本文介绍安装步骤、硬件与版本要求以及常见错误。",
    "audience": "适合在多台带 GPU 或 NPU 的 Linux 机器上训练大模型的开发者和研究团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Colossal-AI 评测",
    "targetKeywords": [
      "Colossal-AI 评测",
      "Colossal-AI 安装",
      "ColossalAI 0.6.0",
      "colossalai transformers 版本",
      "ColossalAI Linux",
      "分布式训练框架",
      "Colossal-AI 替代"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Colossal-AI 把大模型的训练和推理分摊到你自己运行的多台 GPU 或 NPU 机器上，从而突破单卡显存限制。** **README 要求 Linux 和指定版本的 Transformers，建议为它单独建环境。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Colossal-AI 适合做什么？",
        "answer": "训练和运行单个加速器装不下的模型：提供数据、流水线、张量和序列并行以及 ZeRO。要求 Linux、Python 3.10 至 3.12、PyTorch 2.5 及以上且低于 2.14，以及 transformers==5.17.0。",
        "bullets": [
          "列出的操作系统只有 Linux。",
          "NVIDIA GPU 需要 CUDA 12.1 或更高。",
          "另有官方 Docker 镜像。"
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
        "label": "安装 Colossal-AI 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Colossal-AI 是什么？",
        "anchor": "what-is-colossalai"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何设置 Colossal-AI",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "来源确认的功能",
        "anchor": "key-features"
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
        "label": "数据流向与隐私",
        "anchor": "privacy"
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
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Colossal-AI 是一套开源工具，把大模型训练分摊到多个加速器上。"
          },
          {
            "type": "plain-terms",
            "text": "当模型或训练过程装不进一张显卡时，它把计算和显存分到多张卡上。"
          }
        ],
        "items": [
          "平台：Linux（CUDA GPU 为 x86_64，昇腾 NPU 为 ARM64）。",
          "固定依赖：transformers 5.17.0 与 diffusers 0.40.0。",
          "并行方式：数据、流水线、张量、序列与 ZeRO。",
          "版本：0.6.0（2026年12月16日）；最近一次代码更新为2026年12月30日。",
          "许可证：Apache 2.0。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于下列来源（2026年12月25日查阅）。PromptQuorum 未安装也未测试 Colossal-AI。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Colossal-AI 之前",
        "content": "**开始前先确认操作系统、固定版本和 GPU 代际。**",
        "items": [
          "快速上手没有说明的： 默认情况下 `pip install colossalai` 不编译 PyTorch 扩展，CUDA 内核在运行时按需编译（见[安装](https://github.com/hpcaitech/ColossalAI#installation)）。",
          "已知限制： 同一章节写明目前只支持 Linux。",
          "注意： 固定的 Transformers 版本可能与其他项目冲突；旧模型迁移见[兼容性说明](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md)。",
          "替代方案： 同类训练库可看 [DeepSpeed](/zh/power-local-llm/deepspeed-review)，用配置文件微调可看 [Axolotl](/zh/power-local-llm/axolotl-review)。",
          "本页补充的内容： 把版本固定、平台限制和发布状态集中在一处。"
        ]
      },
      "overview": {
        "id": "what-is-colossalai",
        "title": "Colossal-AI 是什么？",
        "content": [
          "**Colossal-AI 提供可加入 PyTorch 代码的并行组件。** README 列出数据、流水线、张量和序列并行，以及 ZeRO、自动并行和异构内存管理。",
          "[0.6.0 版本说明](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)称项目已恢复全职维护；列表中的上一版 0.5.0 发布于2025年6月。新增昇腾 NPU 支持、世界模型训练方案、更多模型策略和 Muon 优化器。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Colossal-AI 免费，可从 PyPI、源码或 Docker 镜像安装。**"
        ],
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "安装",
            "详情": "在 Linux 上执行 `pip install colossalai`，或 `docker pull hpcaitech/colossalai:0.6.0`（见[安装](https://github.com/hpcaitech/ColossalAI#installation)）"
          },
          {
            "项目": "官方网站",
            "详情": "[colossalai.org](https://colossalai.org/)"
          },
          {
            "项目": "源代码",
            "详情": "[hpcaitech/ColossalAI](https://github.com/hpcaitech/ColossalAI), Apache-2.0"
          },
          {
            "项目": "版本",
            "详情": "[0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)，2026年12月16日"
          },
          {
            "项目": "最后更新",
            "详情": "2026年12月30日（代码合并）"
          },
          {
            "项目": "隐私政策",
            "详情": "项目网站上未找到隐私政策"
          }
        ],
        "note": "设置 `BUILD_EXT=1` 可在安装时而非运行时编译 PyTorch 扩展。"
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 Colossal-AI",
        "content": [
          "**步骤顺序依据 README 的安装章节。**"
        ],
        "numberedItems": [
          "在 Linux 上新建 Python 3.10–3.12 环境。",
          "安装与 CUDA 版本匹配、处于支持范围内的 PyTorch。",
          "运行 `pip install colossalai`；若要立即编译 CUDA 扩展，用 `BUILD_EXT=1 pip install --no-binary=colossalai --no-build-isolation colossalai`。",
          "用 `colossalai check -i` 检查构建。",
          "用 `colossalai run` 在单节点或多节点上启动训练脚本。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**NVIDIA 显卡：** CUDA 12.1 或更高，推荐 12.8 或 13.0；CUDA 13.0 下要求 compute capability 7.5 及以上（Ampere、Ada、Hopper、Blackwell）。",
          "**昇腾 NPU：** ARM64 Linux，PyTorch 2.13 与 CANN 9.1。",
          "**操作系统：** README 称目前仅支持 Linux。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "在自己的机器上使用自己的模型权重，无需托管模型。",
          "ShardFormer 策略覆盖 Llama、Qwen、Mixtral、DeepSeek-V3、Gemma 4 等系列。",
          "版本说明将多模态新增功能标为早期预览。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "items": [
          "**并行。** 通过配置使用数据、流水线、张量和序列并行。",
          "**显存。** ZeRO 与异构内存管理减少单个设备需要保存的内容。",
          "**模型。** ShardFormer 策略覆盖 Llama、Qwen、Mixtral、DeepSeek-V3、Gemma 4 等系列。",
          "**示例。** 仓库附带训练和推理示例。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**训练单卡装不下的模型：** 使用 ZeRO 或张量并行。",
          "**从仓库示例入手：** 涵盖语言、图像和世界模型。",
          "**在容器中运行：** `docker pull hpcaitech/colossalai:0.6.0`。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**装进共用环境。** Transformers 和 Diffusers 的固定版本可能与其他项目冲突。",
          "**以为自带编译好的 CUDA 内核。** 不设 `BUILD_EXT=1` 时会在运行时编译。",
          "**在 CUDA 13.0 上使用旧显卡。** README 要求 compute capability 7.5 及以上。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**Colossal-AI 在你自己的机器上运行，安装步骤不要求使用托管服务。**",
          "README 还链接了项目相关公司的商业 GPU 云服务。我们在 colossalai.org 上未找到隐私政策。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**拥有多张 Linux GPU 或昇腾 NPU 的团队。**",
          "**希望自行选择并行策略的研究人员。**",
          "**能为固定版本单独建环境的项目。**"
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
            "主要区别": "带 ZeRO 和张量并行的库；列出 NVIDIA 与 AMD GPU"
          },
          {
            "工具": "[Axolotl](/zh/power-local-llm/axolotl-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "用 YAML 文件在自有 GPU 上微调"
          },
          {
            "工具": "[LitGPT](/zh/power-local-llm/litgpt-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "模型代码易读，一套命令行完成训练和部署"
          }
        ],
        "note": "各工具的覆盖范围不同。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Colossal-AI 还在维护吗？",
            "a": "[0.6.0 版本说明](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)称已恢复全职维护，该版本发布于2026年12月16日。"
          },
          {
            "q": "构建 Docker 镜像需要 GPU 吗？",
            "a": "不需要。[README](https://github.com/hpcaitech/ColossalAI#installation)称 CUDA 扩展在构建时交叉编译。"
          },
          {
            "q": "支持哪些 Python 版本？",
            "a": "README 列出 Python 3.10、3.11 和 3.12。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "需要多种并行策略、又能隔离固定版本的 Linux 团队，可以考虑 Colossal-AI。如果只是微调模型，配置文件类工具更省事。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Colossal-AI 官网](https://colossalai.org/)",
          "[代码仓库与 README](https://github.com/hpcaitech/ColossalAI)",
          "[安装要求](https://github.com/hpcaitech/ColossalAI#installation)",
          "[版本 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)",
          "[Transformers 兼容性说明](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md)",
          "[命令行工具文档](https://github.com/hpcaitech/ColossalAI/blob/main/docs/source/en/basics/command_line_tool.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[DeepSpeed](/zh/power-local-llm/deepspeed-review) — 分布式训练库",
          "[Axolotl](/zh/power-local-llm/axolotl-review) — 用配置文件微调"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Colossal-AI 리뷰: 여러 GPU로 대형 모델 학습",
    "seoTitle": "Colossal-AI 리뷰: 여러 GPU로 대형 모델 학습",
    "intro": "[Colossal-AI](https://colossalai.org/)는 HPC-AI Technology의 Apache 2.0 무료 시스템으로, PyTorch에서 대형 모델을 병렬로 학습하고 실행합니다. 이 리뷰는 저장소, README, 릴리스 노트를 바탕으로 합니다.",
    "metaDescription": "Colossal-AI는 Apache 2.0 라이선스의 무료 시스템으로, ZeRO와 텐서 병렬화로 대형 모델 학습을 여러 GPU에 나눕니다. 설치 순서와 하드웨어, 자주 하는 실수를 정리했습니다.",
    "twitterDescription": "Colossal-AI는 Apache 2.0 라이선스의 무료 시스템으로, ZeRO와 텐서 병렬화로 대형 모델 학습을 여러 GPU에 나눕니다. 설치 순서와 하드웨어, 자주 하는 실수를 정리했습니다.",
    "audience": "GPU나 NPU를 갖춘 여러 Linux 서버에서 대형 모델을 학습하는 개발자와 연구팀에 맞습니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Colossal-AI 리뷰",
    "targetKeywords": [
      "Colossal-AI 리뷰",
      "Colossal-AI 설치",
      "ColossalAI 0.6.0",
      "colossalai transformers 버전",
      "ColossalAI Linux",
      "분산 학습 프레임워크",
      "Colossal-AI 대안"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Colossal-AI는 대형 모델의 학습과 추론을 직접 운영하는 여러 GPU·NPU 장비에 나누어, 카드 한 장의 메모리를 넘는 작업을 가능하게 합니다.** **README는 Linux와 특정 Transformers 버전을 지정하므로 전용 환경을 만드십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Colossal-AI는 어디에 적합한가요?",
        "answer": "가속기 하나에 담기지 않는 모델의 학습과 실행입니다. 데이터, 파이프라인, 텐서, 시퀀스 병렬화와 ZeRO를 제공합니다. Linux, Python 3.10~3.12, PyTorch 2.5 이상 2.14 미만, transformers==5.17.0이 필요합니다.",
        "bullets": [
          "명시된 운영체제는 Linux뿐입니다.",
          "NVIDIA GPU는 CUDA 12.1 이상이 필요합니다.",
          "Docker 이미지도 제공됩니다."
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
        "label": "Colossal-AI 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "Colossal-AI란 무엇인가요?",
        "anchor": "what-is-colossalai"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "Colossal-AI 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "출처로 확인된 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "Colossal-AI는 대형 모델 학습을 여러 가속기에 나누는 오픈소스 도구 모음입니다."
          },
          {
            "type": "plain-terms",
            "text": "모델이나 학습이 그래픽카드 한 장에 담기지 않으면 작업과 메모리를 여러 장에 나눕니다."
          }
        ],
        "items": [
          "플랫폼: Linux(CUDA GPU는 x86_64, Ascend NPU는 ARM64).",
          "고정 버전: transformers 5.17.0, diffusers 0.40.0.",
          "병렬 방식: 데이터, 파이프라인, 텐서, 시퀀스, ZeRO.",
          "버전: 0.6.0(2026년 12월 16일), 마지막 코드 업데이트는 2026년 12월 30일입니다.",
          "라이선스: Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 확인한 아래 출처를 바탕으로 합니다. PromptQuorum은 Colossal-AI를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Colossal-AI 설치 전 확인 사항",
        "content": "**시작하기 전에 운영체제, 고정된 버전, GPU 세대를 확인하십시오.**",
        "items": [
          "빠른 시작에 나오지 않는 점: 기본적으로 `pip install colossalai`는 PyTorch 확장을 빌드하지 않으며 CUDA 커널은 필요할 때 실행 중에 컴파일됩니다([설치](https://github.com/hpcaitech/ColossalAI#installation)).",
          "알려진 제한: 같은 항목에 현재는 Linux만 지원한다고 적혀 있습니다.",
          "주의할 점: 고정된 Transformers 버전은 다른 프로젝트와 충돌할 수 있습니다. 이전 모델 이전 방법은 [호환성 안내](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md)에 있습니다.",
          "대안: 비슷한 학습 라이브러리는 [DeepSpeed](/ko/power-local-llm/deepspeed-review), 설정 파일 기반 미세 조정은 [Axolotl](/ko/power-local-llm/axolotl-review).",
          "이 페이지가 더하는 내용: 버전 고정, 플랫폼 제한, 릴리스 현황을 한곳에 모았습니다."
        ]
      },
      "overview": {
        "id": "what-is-colossalai",
        "title": "Colossal-AI란 무엇인가요?",
        "content": [
          "**Colossal-AI는 PyTorch 코드에 추가하는 병렬화 구성 요소를 제공합니다.** README는 데이터, 파이프라인, 텐서, 시퀀스 병렬과 ZeRO, 자동 병렬, 이기종 메모리 관리를 소개합니다.",
          "[0.6.0 릴리스 노트](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)는 전담 유지보수를 재개했다고 밝힙니다. 목록상 이전 릴리스 0.5.0은 2025년 6월입니다. Ascend NPU 지원, 월드 모델 학습 예제, 모델 정책 추가, Muon 옵티마이저가 새로 들어갔습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**Colossal-AI는 무료이며 PyPI, 소스, Docker 이미지로 설치합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "설치",
            "내용": "Linux에서 `pip install colossalai` 또는 `docker pull hpcaitech/colossalai:0.6.0`([설치](https://github.com/hpcaitech/ColossalAI#installation) 참고)"
          },
          {
            "항목": "웹사이트",
            "내용": "[colossalai.org](https://colossalai.org/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[hpcaitech/ColossalAI](https://github.com/hpcaitech/ColossalAI), Apache-2.0"
          },
          {
            "항목": "버전",
            "내용": "[0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0), 2026년 12월 16일"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 30일(코드 변경 병합)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "프로젝트 사이트에서 개인정보 처리방침을 찾지 못했습니다"
          }
        ],
        "note": "`BUILD_EXT=1`을 지정하면 PyTorch 확장을 실행 시점이 아닌 설치 시점에 빌드합니다."
      },
      "setup": {
        "id": "setup",
        "title": "Colossal-AI 설정 방법",
        "content": [
          "**README 설치 항목의 순서입니다.**"
        ],
        "numberedItems": [
          "Linux에서 Python 3.10–3.12 새 환경을 만듭니다.",
          "CUDA 버전에 맞는 지원 범위의 PyTorch를 설치합니다.",
          "`pip install colossalai`를 실행하거나, CUDA 확장을 바로 빌드하려면 `BUILD_EXT=1 pip install --no-binary=colossalai --no-build-isolation colossalai`를 씁니다.",
          "`colossalai check -i`로 빌드를 확인합니다.",
          "`colossalai run`으로 학습 스크립트를 한 노드 또는 여러 노드에서 실행합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**NVIDIA GPU:** CUDA 12.1 이상(12.8 또는 13.0 권장). CUDA 13.0에서는 compute capability 7.5 이상(Ampere, Ada, Hopper, Blackwell).",
          "**Ascend NPU:** ARM64 Linux, PyTorch 2.13, CANN 9.1.",
          "**운영체제:** README에 따르면 현재는 Linux만 지원합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "내 장비에서 내 모델 가중치를 다루며 호스팅 모델이 필요 없습니다.",
          "ShardFormer 정책은 Llama, Qwen, Mixtral, DeepSeek-V3, Gemma 4 등의 계열을 지원합니다.",
          "릴리스 노트는 멀티모달 추가 기능을 초기 미리보기로 표시합니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "items": [
          "**병렬화.** 설정으로 지정하는 데이터, 파이프라인, 텐서, 시퀀스 병렬.",
          "**메모리.** ZeRO와 이기종 메모리 관리가 장치당 부담을 줄입니다.",
          "**모델.** ShardFormer 정책은 Llama, Qwen, Mixtral, DeepSeek-V3, Gemma 4 등을 다룹니다.",
          "**예제.** 저장소에 학습과 추론 예제가 있습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**GPU 한 장에 담기지 않는 모델 학습:** ZeRO나 텐서 병렬화를 씁니다.",
          "**저장소 예제로 시작:** 언어, 이미지, 월드 모델 예제가 있습니다.",
          "**컨테이너에서 실행:** `docker pull hpcaitech/colossalai:0.6.0`."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**공용 환경에 설치하기.** 고정된 Transformers·Diffusers 버전이 다른 프로젝트와 충돌할 수 있습니다.",
          "**미리 빌드된 CUDA 커널을 기대하기.** `BUILD_EXT=1`이 없으면 실행 중에 컴파일됩니다.",
          "**CUDA 13.0에서 구형 GPU 사용.** README는 compute capability 7.5 이상을 요구합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**Colossal-AI는 사용자의 서버에서 실행하며 설치 절차에 호스팅 서비스가 필요하지 않습니다.**",
          "README는 프로젝트 주변 기업의 상용 GPU 클라우드도 링크합니다. colossalai.org에서 개인정보 처리방침은 찾지 못했습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 적합한가",
        "items": [
          "**Linux GPU나 Ascend NPU를 여러 개 갖춘 팀.**",
          "**병렬화 전략을 직접 고르려는 연구자.**",
          "**고정 버전용 환경을 따로 둘 수 있는 프로젝트.**"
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
            "주요 차이": "ZeRO와 텐서 병렬을 갖춘 라이브러리, NVIDIA·AMD GPU 명시"
          },
          {
            "도구": "[Axolotl](/ko/power-local-llm/axolotl-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "YAML 파일로 자체 GPU에서 미세 조정"
          },
          {
            "도구": "[LitGPT](/ko/power-local-llm/litgpt-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "읽기 쉬운 모델 코드와 학습·서빙용 명령줄 하나"
          }
        ],
        "note": "도구마다 범위가 다릅니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Colossal-AI는 계속 유지보수됩니까?",
            "a": "[0.6.0 릴리스 노트](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)는 전담 유지보수를 재개했다고 밝히며, 릴리스 날짜는 2026년 12월 16일입니다."
          },
          {
            "q": "Docker 이미지를 빌드할 때 GPU가 필요합니까?",
            "a": "아닙니다. [README](https://github.com/hpcaitech/ColossalAI#installation)에 따르면 CUDA 확장은 빌드 중 교차 컴파일됩니다."
          },
          {
            "q": "지원하는 Python 버전은?",
            "a": "README는 Python 3.10, 3.11, 3.12를 명시합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "여러 병렬화 전략이 필요하고 고정 버전을 격리할 수 있는 Linux 팀이라면 Colossal-AI를 검토할 만합니다. 단순 미세 조정이라면 설정 파일 기반 도구가 손이 덜 갑니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Colossal-AI 웹사이트](https://colossalai.org/)",
          "[저장소와 README](https://github.com/hpcaitech/ColossalAI)",
          "[설치 요구 사항](https://github.com/hpcaitech/ColossalAI#installation)",
          "[릴리스 0.6.0](https://github.com/hpcaitech/ColossalAI/releases/tag/v0.6.0)",
          "[Transformers 호환성 안내](https://github.com/hpcaitech/ColossalAI/blob/main/docs/HF5-COMPATIBILITY.md)",
          "[명령줄 도구 문서](https://github.com/hpcaitech/ColossalAI/blob/main/docs/source/en/basics/command_line_tool.md)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[DeepSpeed](/ko/power-local-llm/deepspeed-review) — 분산 학습 라이브러리",
          "[Axolotl](/ko/power-local-llm/axolotl-review) — 설정 파일로 미세 조정"
        ]
      }
    }
  }
}
