// DeepSpeed review
// Slug: deepspeed-review
// Sources read 2026-12-25 (no hands-on testing): https://www.deepspeed.ai/, https://www.deepspeed.ai/getting-started/, https://www.deepspeed.ai/tutorials/advanced-install/, https://github.com/deepspeedai/DeepSpeed, https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4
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
    "originalSource": "https://www.deepspeed.ai/",
    "nugget": {
      "angle": "CUDA code compiles on first run",
      "fact": "The installation page says the C++/CUDA extensions are by default built just-in-time when first used, with PyTorch installed beforehand.",
      "sourceUrl": "https://www.deepspeed.ai/tutorials/advanced-install/",
      "readDate": "2026-12-25"
    },
    "theme": "Productivity & Knowledge Tools",
    "title": "DeepSpeed Install: CUDA Code Compiles on First Run",
    "seoTitle": "DeepSpeed Install: CUDA Code Compiles on First Run",
    "intro": "[DeepSpeed](https://www.deepspeed.ai/) is a free, Apache-2.0 library for distributed training and inference of deep learning models with PyTorch. This review is based on the official website, the repository and the release notes.",
    "metaDescription": "DeepSpeed review: pip installs it, but CUDA extensions are built at first use. What to set up first, what Windows lacks and which tools are easier.",
    "twitterDescription": "DeepSpeed installs with pip but builds its CUDA extensions at first use. Requirements, Windows gaps and alternatives.",
    "audience": "Developers and researchers who train models on one or more GPUs and write PyTorch code.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DeepSpeed review",
    "targetKeywords": [
      "DeepSpeed review",
      "DeepSpeed install",
      "DeepSpeed ZeRO",
      "ds_report",
      "DeepSpeed Windows",
      "distributed training library",
      "DeepSpeed alternatives"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DeepSpeed is a PyTorch library that spreads training and inference across GPUs and machines you control.** **By default, pip does not build its C++/CUDA extensions; they are compiled the first time your code needs them, so a CUDA or ROCm compiler has to be present.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is pip install enough for DeepSpeed?",
        "answer": "Only for the first step. The [advanced install page](https://www.deepspeed.ai/tutorials/advanced-install/) says the default is just-in-time compilation of extensions, and PyTorch must be installed beforehand.",
        "bullets": [
          "Install PyTorch before DeepSpeed.",
          "Keep a CUDA or ROCm compiler available.",
          "Run ds_report to see which extensions your machine supports."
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
        "label": "Before You Install DeepSpeed",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is DeepSpeed?",
        "anchor": "what-is-deepspeed"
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
            "text": "DeepSpeed is an open-source library that helps PyTorch train and serve large models across several GPUs."
          },
          {
            "type": "plain-terms",
            "text": "You add it to your own training script, and it splits the work and memory so that bigger models fit on the hardware you have."
          }
        ],
        "items": [
          "Extensions: built at first use unless you pre-install them.",
          "Hardware: NVIDIA and AMD GPUs; further accelerators are contributed by their vendors.",
          "Windows: many features work, but the README lists async IO and GDS as unsupported.",
          "Version: 0.20.4 of 22 December 2026; last code update 25 December 2026.",
          "License: Apache-2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 25 December 2026. PromptQuorum has not installed or tested DeepSpeed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install DeepSpeed",
        "content": "**Check your compiler, your PyTorch version and your operating system before you start.**",
        "items": [
          "What a quick start does not show: The [installation details](https://www.deepspeed.ai/tutorials/advanced-install/) say the extensions are compiled just in time and cached under ~/.cache/torch_extensions/.",
          "Known limit: The [README](https://github.com/deepspeedai/DeepSpeed#windows) lists async IO and GDS as not supported on Windows, and describes a source build there.",
          "Be careful: The [install page](https://www.deepspeed.ai/tutorials/advanced-install/) warns that environments with different Python or CUDA versions can clash over that shared cache; TORCH_EXTENSIONS_DIR moves it.",
          "Alternatives: [Axolotl](/power-local-llm/axolotl-review) or [LLaMA Factory](/power-local-llm/llama-factory-review) if you want configuration files or a web interface instead of code.",
          "What this page adds: Install pitfalls, platform gaps and release status in one place."
        ],
        "note": "Read on 25 December 2026. PromptQuorum has not installed or tested DeepSpeed."
      },
      "overview": {
        "id": "what-is-deepspeed",
        "title": "What Is DeepSpeed?",
        "content": [
          "**DeepSpeed wraps a PyTorch model in an engine that handles data parallelism, mixed precision and memory offloading.** The project describes ZeRO, ZeRO-Offload, ZeRO-Infinity, 3D parallelism and mixture-of-experts support.",
          "It is used from code or through integrations: Hugging Face Transformers and Accelerate, and PyTorch Lightning. A JSON file holds the settings."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**DeepSpeed is a free Python library.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Install",
            "Details": "`pip install deepspeed` after PyTorch (see [getting started](https://www.deepspeed.ai/getting-started/)); Windows: build a wheel with build_win.bat"
          },
          {
            "Item": "Website",
            "Details": "[deepspeed.ai](https://www.deepspeed.ai/)"
          },
          {
            "Item": "Source code",
            "Details": "[deepspeedai/DeepSpeed](https://github.com/deepspeedai/DeepSpeed), Apache-2.0"
          },
          {
            "Item": "Version",
            "Details": "[0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4), 22 December 2026"
          },
          {
            "Item": "Last update",
            "Details": "25 December 2026 (code commit)"
          },
          {
            "Item": "Privacy policy",
            "Details": "No privacy policy found on the project site"
          }
        ],
        "note": "`ds_report` prints an environment report showing which extensions are compatible with your machine."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "items": [
          "**Memory.** ZeRO partitions training state across GPUs; offload variants move it to CPU memory or NVMe storage.",
          "**Inference.** Automatic tensor parallelism splits Hugging Face models across GPUs.",
          "**Checkpoints.** Universal checkpointing converts checkpoints for a different parallel layout.",
          "**Accelerators.** Vendor-contributed support covers Intel, Huawei Ascend and others."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**DeepSpeed is a library that runs inside your own training process on the machines you launch it on.** The sources we read describe no hosted DeepSpeed service that your data must go through.",
          "We found no privacy policy on deepspeed.ai and did not inspect network traffic. Integrations you add, such as experiment trackers, have their own data rules."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**People writing PyTorch training loops** that no longer fit on one GPU.",
          "**Teams with several GPU machines** on Linux.",
          "**Users of Transformers or Lightning** who want ZeRO through an existing trainer."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and What We Could Not Verify",
        "items": [
          "**No graphical app.** You work in code and JSON settings.",
          "**Tested GPUs.** The README names NVIDIA Pascal, Volta, Ampere and Hopper and AMD MI100 and MI200 as the most tested; other cards are not ruled out.",
          "**Fast-moving code.** Releases come often, so pin the version you validated.",
          "**No testing.** PromptQuorum ran nothing; speed and memory savings are not assessed."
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
            "App": "[Axolotl](/power-local-llm/axolotl-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "Apache-2.0",
            "Key difference": "Fine-tunes from a YAML file and can use DeepSpeed for multi-GPU runs"
          },
          {
            "App": "[LitGPT](/power-local-llm/litgpt-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "Apache-2.0",
            "Key difference": "Readable model code with one command line for training and serving"
          },
          {
            "App": "[LLaMA Factory](/power-local-llm/llama-factory-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "Apache-2.0",
            "Key difference": "Web interface and command line for fine-tuning"
          },
          {
            "App": "[Unsloth](/power-local-llm/unsloth-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "Apache-2.0 / AGPL-3.0 (Studio)",
            "Key difference": "Desktop app, Studio and library focused on fine-tuning"
          }
        ],
        "note": "These are higher-level tools; none was tested against DeepSpeed."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does DeepSpeed need several GPUs?",
            "a": "No. The getting-started guide also covers single-node setups; the benefits grow with more devices."
          },
          {
            "q": "What if I get \"no kernel image is available\"?",
            "a": "The [install page](https://www.deepspeed.ai/tutorials/advanced-install/) says the CUDA extensions were built for a different card; set TORCH_CUDA_ARCH_LIST and rebuild."
          },
          {
            "q": "Can I avoid compiling at run time?",
            "a": "Yes. Setting DS_BUILD_OPS=1 during installation asks the installer to build the compatible extensions up front."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "DeepSpeed suits people who write their own PyTorch training code and have outgrown a single GPU. If you only want to fine-tune a model, start with a higher-level tool. Set up compiler and PyTorch first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[DeepSpeed website](https://www.deepspeed.ai/)",
          "[Getting started](https://www.deepspeed.ai/getting-started/)",
          "[Installation details](https://www.deepspeed.ai/tutorials/advanced-install/)",
          "[Repository and README](https://github.com/deepspeedai/DeepSpeed)",
          "[Release 0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Axolotl](/power-local-llm/axolotl-review) — fine-tuning from a config file",
          "[LLaMA Factory](/power-local-llm/llama-factory-review) — fine-tuning with a web interface"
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
    "title": "DeepSpeed: CUDA-Code wird erst beim ersten Lauf gebaut",
    "seoTitle": "DeepSpeed: CUDA-Code wird erst beim ersten Lauf gebaut",
    "intro": "[DeepSpeed](https://www.deepspeed.ai/) ist eine kostenlose Bibliothek unter Apache 2.0 für verteiltes Training und verteilte Inferenz von Deep-Learning-Modellen mit PyTorch. Grundlage dieser Rezension sind die offizielle Website, das Repository und die Release Notes.",
    "metaDescription": "DeepSpeed-Rezension: pip installiert, doch CUDA-Erweiterungen entstehen erst beim ersten Einsatz. Voraussetzungen, Windows-Lücken und Alternativen.",
    "twitterDescription": "DeepSpeed kommt per pip, baut seine CUDA-Erweiterungen aber erst beim ersten Einsatz. Voraussetzungen und Alternativen.",
    "audience": "Für Entwickler und Forschende, die Modelle auf einer oder mehreren GPUs trainieren und PyTorch-Code schreiben.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DeepSpeed Rezension",
    "targetKeywords": [
      "DeepSpeed Rezension",
      "DeepSpeed installieren",
      "DeepSpeed ZeRO",
      "ds_report",
      "DeepSpeed Windows",
      "verteiltes Training",
      "DeepSpeed Alternativen"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DeepSpeed ist eine PyTorch-Bibliothek, die Training und Inferenz auf GPUs und Rechner verteilt, die Sie selbst betreiben.** **Standardmäßig baut pip die C++/CUDA-Erweiterungen nicht mit; sie werden erst übersetzt, wenn Ihr Code sie braucht. Dafür muss ein CUDA- oder ROCm-Compiler vorhanden sein.**",
    "quickAnswerTop": {
      "de": {
        "question": "Reicht pip install für DeepSpeed?",
        "answer": "Nur für den ersten Schritt. Laut der [Seite zur erweiterten Installation](https://www.deepspeed.ai/tutorials/advanced-install/) werden Erweiterungen standardmäßig zur Laufzeit übersetzt, und PyTorch muss vorher installiert sein.",
        "bullets": [
          "Installieren Sie PyTorch vor DeepSpeed.",
          "Halten Sie einen CUDA- oder ROCm-Compiler bereit.",
          "ds_report zeigt, welche Erweiterungen Ihr Rechner unterstützt."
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
        "label": "Vor der Installation von DeepSpeed",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist DeepSpeed?",
        "anchor": "what-is-deepspeed"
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
            "text": "DeepSpeed ist eine Open-Source-Bibliothek, mit der PyTorch große Modelle auf mehreren GPUs trainiert und ausführt."
          },
          {
            "type": "plain-terms",
            "text": "Sie binden sie in Ihr eigenes Trainingsskript ein, und sie verteilt Arbeit und Speicher, sodass größere Modelle auf vorhandene Hardware passen."
          }
        ],
        "items": [
          "Erweiterungen: Bau beim ersten Einsatz, sofern nicht vorinstalliert.",
          "Hardware: NVIDIA- und AMD-GPUs; weitere Beschleuniger steuern deren Hersteller bei.",
          "Windows: Vieles funktioniert, laut README aber weder Async IO noch GDS.",
          "Version: 0.20.4 vom 22. Dezember 2026; letztes Code-Update am 25. Dezember 2026.",
          "Lizenz: Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die unten genannten Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat DeepSpeed weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von DeepSpeed",
        "content": "**Prüfen Sie vor dem Start Compiler, PyTorch-Version und Betriebssystem.**",
        "items": [
          "Was der Schnellstart nicht zeigt: Laut den [Installationsdetails](https://www.deepspeed.ai/tutorials/advanced-install/) werden die Erweiterungen zur Laufzeit übersetzt und unter ~/.cache/torch_extensions/ abgelegt.",
          "Bekannte Grenze: Das [README](https://github.com/deepspeedai/DeepSpeed#windows) nennt Async IO und GDS unter Windows als nicht unterstützt und beschreibt dort den Bau aus dem Quellcode.",
          "Zu beachten: Die [Installationsseite](https://www.deepspeed.ai/tutorials/advanced-install/) warnt, dass Umgebungen mit unterschiedlichen Python- oder CUDA-Versionen sich in diesem Cache stören können; TORCH_EXTENSIONS_DIR verlegt ihn.",
          "Alternativen: [Axolotl](/de/power-local-llm/axolotl-review) oder [LLaMA Factory](/de/power-local-llm/llama-factory-review), wenn Sie lieber mit Konfigurationsdateien oder einer Weboberfläche arbeiten.",
          "Was diese Seite ergänzt: Installationsfallen, Plattformlücken und Release-Stand an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026. PromptQuorum hat DeepSpeed weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is-deepspeed",
        "title": "Was ist DeepSpeed?",
        "content": [
          "**DeepSpeed verpackt ein PyTorch-Modell in eine Engine, die Datenparallelität, gemischte Genauigkeit und Speicherauslagerung übernimmt.** Das Projekt beschreibt ZeRO, ZeRO-Offload, ZeRO-Infinity, 3D-Parallelität und Unterstützung für Mixture-of-Experts.",
          "Sie nutzen es im eigenen Code oder über Integrationen: Hugging Face Transformers und Accelerate sowie PyTorch Lightning. Die Einstellungen stehen in einer JSON-Datei."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**DeepSpeed ist eine kostenlose Python-Bibliothek.**"
        ],
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Installation",
            "Details": "`pip install deepspeed` nach PyTorch (siehe [Erste Schritte](https://www.deepspeed.ai/getting-started/)); Windows: Wheel mit build_win.bat bauen"
          },
          {
            "Punkt": "Website",
            "Details": "[deepspeed.ai](https://www.deepspeed.ai/)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[deepspeedai/DeepSpeed](https://github.com/deepspeedai/DeepSpeed), Apache-2.0"
          },
          {
            "Punkt": "Version",
            "Details": "[0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4), 22. Dezember 2026"
          },
          {
            "Punkt": "Letzte Aktualisierung",
            "Details": "25. Dezember 2026 (Code-Commit)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Details": "Auf der Projektseite wurde keine Datenschutzerklärung gefunden"
          }
        ],
        "note": "`ds_report` erstellt einen Umgebungsbericht, der die mit Ihrem Rechner kompatiblen Erweiterungen zeigt."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen belegte Funktionen",
        "items": [
          "**Speicher.** ZeRO teilt den Trainingszustand auf GPUs auf; Offload-Varianten lagern ihn in den Arbeitsspeicher oder auf NVMe aus.",
          "**Inferenz.** Automatische Tensor-Parallelität verteilt Hugging-Face-Modelle auf mehrere GPUs.",
          "**Checkpoints.** Universal Checkpointing wandelt Checkpoints für eine andere Parallelaufteilung um.",
          "**Beschleuniger.** Von Herstellern beigesteuerte Unterstützung umfasst Intel, Huawei Ascend und weitere."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**DeepSpeed läuft als Bibliothek in Ihrem eigenen Trainingsprozess auf den Rechnern, auf denen Sie es starten.** Die gelesenen Quellen beschreiben keinen gehosteten DeepSpeed-Dienst, über den Ihre Daten laufen müssten.",
          "Auf deepspeed.ai fanden wir keine Datenschutzerklärung und haben keinen Netzwerkverkehr untersucht. Zusätzlich eingebundene Dienste, etwa Experiment-Tracker, haben eigene Datenregeln."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt",
        "items": [
          "**Wer PyTorch-Trainingsschleifen schreibt**, die nicht mehr auf eine GPU passen.",
          "**Teams mit mehreren GPU-Rechnern** unter Linux.",
          "**Nutzer von Transformers oder Lightning**, die ZeRO über ihren vorhandenen Trainer wollen."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und was wir nicht prüfen konnten",
        "items": [
          "**Keine grafische App.** Sie arbeiten mit Code und JSON-Einstellungen.",
          "**Getestete GPUs.** Das README nennt NVIDIA Pascal, Volta, Ampere und Hopper sowie AMD MI100 und MI200 als am besten geprüft; andere Karten sind nicht ausgeschlossen.",
          "**Schnelle Entwicklung.** Releases erscheinen oft; fixieren Sie die geprüfte Version.",
          "**Kein Test.** PromptQuorum hat nichts ausgeführt; Tempo und Speicherersparnis sind nicht bewertet."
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
            "Tool": "[Axolotl](/de/power-local-llm/axolotl-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Fine-Tuning per YAML-Datei, nutzt bei mehreren GPUs auf Wunsch DeepSpeed"
          },
          {
            "Tool": "[LitGPT](/de/power-local-llm/litgpt-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Gut lesbarer Modellcode mit einer Kommandozeile für Training und Serving"
          },
          {
            "Tool": "[LLaMA Factory](/de/power-local-llm/llama-factory-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Weboberfläche und Kommandozeile für Fine-Tuning"
          },
          {
            "Tool": "[Unsloth](/de/power-local-llm/unsloth-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "Apache-2.0 / AGPL-3.0 (Studio)",
            "Wichtigster Unterschied": "Desktop-App, Studio und Bibliothek rund um Fine-Tuning"
          }
        ],
        "note": "Dies sind Werkzeuge auf höherer Ebene; keines wurde gegen DeepSpeed getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Braucht DeepSpeed mehrere GPUs?",
            "a": "Nein. Die Einstiegsanleitung behandelt auch Einzelrechner; der Nutzen wächst mit mehr Geräten."
          },
          {
            "q": "Was tun bei „no kernel image is available“?",
            "a": "Laut [Installationsseite](https://www.deepspeed.ai/tutorials/advanced-install/) wurden die CUDA-Erweiterungen für eine andere Karte gebaut; setzen Sie TORCH_CUDA_ARCH_LIST und bauen Sie neu."
          },
          {
            "q": "Lässt sich das Übersetzen zur Laufzeit vermeiden?",
            "a": "Ja. Mit DS_BUILD_OPS=1 bei der Installation baut der Installer die kompatiblen Erweiterungen vorab."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "DeepSpeed passt zu allen, die eigenen PyTorch-Trainingscode schreiben und über eine GPU hinausgewachsen sind. Wer nur ein Modell feinabstimmen will, beginnt besser mit einem Werkzeug auf höherer Ebene. Richten Sie zuerst Compiler und PyTorch ein."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[DeepSpeed-Website](https://www.deepspeed.ai/)",
          "[Erste Schritte](https://www.deepspeed.ai/getting-started/)",
          "[Installationsdetails](https://www.deepspeed.ai/tutorials/advanced-install/)",
          "[Repository und README](https://github.com/deepspeedai/DeepSpeed)",
          "[Release 0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Axolotl](/de/power-local-llm/axolotl-review) — Fine-Tuning per Konfigurationsdatei",
          "[LLaMA Factory](/de/power-local-llm/llama-factory-review) — Fine-Tuning mit Weboberfläche"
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
    "title": "DeepSpeed: el código CUDA se compila al primer uso",
    "seoTitle": "DeepSpeed: el código CUDA se compila al primer uso",
    "intro": "[DeepSpeed](https://www.deepspeed.ai/) es una biblioteca gratuita con licencia Apache 2.0 para el entrenamiento y la inferencia distribuidos de modelos de aprendizaje profundo con PyTorch. Este análisis se basa en el sitio oficial, el repositorio y las notas de versión.",
    "metaDescription": "DeepSpeed, análisis: pip lo instala, pero las extensiones CUDA se compilan al usarlo. Qué preparar antes, qué falta en Windows y alternativas.",
    "twitterDescription": "DeepSpeed se instala con pip, pero compila sus extensiones CUDA al primer uso. Requisitos, carencias en Windows y alternativas.",
    "audience": "Desarrolladores e investigadores que entrenan modelos en una o varias GPU y escriben código PyTorch.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DeepSpeed análisis",
    "targetKeywords": [
      "DeepSpeed análisis",
      "instalar DeepSpeed",
      "DeepSpeed ZeRO",
      "ds_report",
      "DeepSpeed Windows",
      "entrenamiento distribuido",
      "alternativas a DeepSpeed"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DeepSpeed es una biblioteca de PyTorch que reparte el entrenamiento y la inferencia entre las GPU y máquinas que tú controlas.** **Por defecto, pip no compila sus extensiones C++/CUDA; se compilan la primera vez que tu código las necesita, así que hace falta un compilador CUDA o ROCm.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Basta con pip install para DeepSpeed?",
        "answer": "Solo como primer paso. La [página de instalación avanzada](https://www.deepspeed.ai/tutorials/advanced-install/) indica que por defecto las extensiones se compilan sobre la marcha y que PyTorch debe estar instalado antes.",
        "bullets": [
          "Instala PyTorch antes que DeepSpeed.",
          "Ten disponible un compilador CUDA o ROCm.",
          "Ejecuta ds_report para ver qué extensiones admite tu equipo."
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
        "label": "Antes de instalar DeepSpeed",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es DeepSpeed?",
        "anchor": "what-is-deepspeed"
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
            "text": "DeepSpeed es una biblioteca de código abierto que ayuda a PyTorch a entrenar y servir modelos grandes en varias GPU."
          },
          {
            "type": "plain-terms",
            "text": "La añades a tu propio script de entrenamiento y reparte el trabajo y la memoria para que quepan modelos más grandes en tu hardware."
          }
        ],
        "items": [
          "Extensiones: se compilan al primer uso salvo que las preinstales.",
          "Hardware: GPU NVIDIA y AMD; otros aceleradores los aportan sus fabricantes.",
          "Windows: muchas funciones van, pero el README da async IO y GDS como no admitidos.",
          "Versión: 0.20.4 del 22 de diciembre de 2026; último cambio de código el 25 de diciembre de 2026.",
          "Licencia: Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en las fuentes indicadas abajo, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado DeepSpeed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar DeepSpeed",
        "content": "**Comprueba el compilador, la versión de PyTorch y el sistema operativo antes de empezar.**",
        "items": [
          "Lo que no muestra el inicio rápido: Los [detalles de instalación](https://www.deepspeed.ai/tutorials/advanced-install/) indican que las extensiones se compilan sobre la marcha y se guardan en ~/.cache/torch_extensions/.",
          "Límite conocido: El [README](https://github.com/deepspeedai/DeepSpeed#windows) da async IO y GDS como no admitidos en Windows, y allí describe una compilación desde el código fuente.",
          "Atención: La [página de instalación](https://www.deepspeed.ai/tutorials/advanced-install/) avisa de que entornos con distintas versiones de Python o CUDA pueden chocar en esa caché; TORCH_EXTENSIONS_DIR la cambia de sitio.",
          "Alternativas: [Axolotl](/es/power-local-llm/axolotl-review) o [LLaMA Factory](/es/power-local-llm/llama-factory-review) si prefieres archivos de configuración o una interfaz web.",
          "Lo que aporta esta página: Trampas de instalación, carencias por plataforma y estado de versiones en un solo sitio."
        ],
        "note": "Leído el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado DeepSpeed."
      },
      "overview": {
        "id": "what-is-deepspeed",
        "title": "¿Qué es DeepSpeed?",
        "content": [
          "**DeepSpeed envuelve un modelo PyTorch en un motor que gestiona el paralelismo de datos, la precisión mixta y la descarga de memoria.** El proyecto describe ZeRO, ZeRO-Offload, ZeRO-Infinity, paralelismo 3D y soporte para mezcla de expertos.",
          "Se usa desde tu código o mediante integraciones: Hugging Face Transformers y Accelerate, y PyTorch Lightning. Los ajustes van en un archivo JSON."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**DeepSpeed es una biblioteca gratuita de Python.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Instalación",
            "Detalles": "`pip install deepspeed` después de PyTorch (ver [primeros pasos](https://www.deepspeed.ai/getting-started/)); en Windows: crear un wheel con build_win.bat"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[deepspeed.ai](https://www.deepspeed.ai/)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[deepspeedai/DeepSpeed](https://github.com/deepspeedai/DeepSpeed), Apache-2.0"
          },
          {
            "Elemento": "Versión",
            "Detalles": "[0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4), 22 de diciembre de 2026"
          },
          {
            "Elemento": "Última actualización",
            "Detalles": "25 de diciembre de 2026 (commit de código)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "No se encontró política de privacidad en el sitio del proyecto"
          }
        ],
        "note": "`ds_report` genera un informe del entorno con las extensiones compatibles con tu equipo."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "items": [
          "**Memoria.** ZeRO reparte el estado de entrenamiento entre GPU; las variantes de descarga lo llevan a la memoria de la CPU o a NVMe.",
          "**Inferencia.** El paralelismo tensorial automático divide modelos de Hugging Face entre GPU.",
          "**Checkpoints.** El checkpoint universal convierte puntos de control para otra distribución paralela.",
          "**Aceleradores.** El soporte aportado por fabricantes cubre Intel, Huawei Ascend y otros."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**DeepSpeed es una biblioteca que se ejecuta dentro de tu propio proceso de entrenamiento, en las máquinas donde lo lances.** Las fuentes leídas no describen ningún servicio alojado de DeepSpeed por el que deban pasar tus datos.",
          "No encontramos política de privacidad en deepspeed.ai ni inspeccionamos el tráfico de red. Las integraciones que añadas, como registradores de experimentos, tienen sus propias reglas."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quien escribe bucles de entrenamiento en PyTorch** que ya no caben en una GPU.",
          "**Equipos con varias máquinas con GPU** en Linux.",
          "**Usuarios de Transformers o Lightning** que quieren ZeRO desde su entrenador actual."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y lo que no pudimos verificar",
        "items": [
          "**Sin aplicación gráfica.** Se trabaja con código y ajustes JSON.",
          "**GPU probadas.** El README cita NVIDIA Pascal, Volta, Ampere y Hopper y AMD MI100 y MI200 como las más probadas; no descarta otras.",
          "**Código muy activo.** Las versiones salen a menudo: fija la que hayas validado.",
          "**Sin pruebas.** PromptQuorum no ejecutó nada; no valoramos velocidad ni ahorro de memoria."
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
            "Herramienta": "[Axolotl](/es/power-local-llm/axolotl-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "Apache-2.0",
            "Diferencia clave": "Ajusta modelos desde un YAML y puede usar DeepSpeed con varias GPU"
          },
          {
            "Herramienta": "[LitGPT](/es/power-local-llm/litgpt-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "Apache-2.0",
            "Diferencia clave": "Código de modelos legible y una línea de comandos para entrenar y servir"
          },
          {
            "Herramienta": "[LLaMA Factory](/es/power-local-llm/llama-factory-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "Apache-2.0",
            "Diferencia clave": "Interfaz web y línea de comandos para ajuste fino"
          },
          {
            "Herramienta": "[Unsloth](/es/power-local-llm/unsloth-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "Apache-2.0 / AGPL-3.0 (Studio)",
            "Diferencia clave": "App de escritorio, Studio y biblioteca centradas en el ajuste fino"
          }
        ],
        "note": "Son herramientas de más alto nivel; ninguna se probó frente a DeepSpeed."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿DeepSpeed necesita varias GPU?",
            "a": "No. La guía de inicio cubre también un solo nodo; las ventajas crecen con más dispositivos."
          },
          {
            "q": "¿Qué hago si aparece «no kernel image is available»?",
            "a": "La [página de instalación](https://www.deepspeed.ai/tutorials/advanced-install/) explica que las extensiones CUDA se compilaron para otra tarjeta; define TORCH_CUDA_ARCH_LIST y recompila."
          },
          {
            "q": "¿Se puede evitar compilar en ejecución?",
            "a": "Sí. Con DS_BUILD_OPS=1 al instalar, el instalador compila de antemano las extensiones compatibles."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "DeepSpeed conviene a quien escribe su propio código de entrenamiento en PyTorch y ya no cabe en una GPU. Si solo quieres ajustar un modelo, empieza por una herramienta de más alto nivel. Prepara antes el compilador y PyTorch."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de DeepSpeed](https://www.deepspeed.ai/)",
          "[Primeros pasos](https://www.deepspeed.ai/getting-started/)",
          "[Detalles de instalación](https://www.deepspeed.ai/tutorials/advanced-install/)",
          "[Repositorio y README](https://github.com/deepspeedai/DeepSpeed)",
          "[Versión 0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Axolotl](/es/power-local-llm/axolotl-review) — ajuste fino desde un archivo de configuración",
          "[LLaMA Factory](/es/power-local-llm/llama-factory-review) — ajuste fino con interfaz web"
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
    "title": "DeepSpeed : le code CUDA se compile au premier usage",
    "seoTitle": "DeepSpeed : le code CUDA se compile au premier usage",
    "intro": "[DeepSpeed](https://www.deepspeed.ai/) est une bibliothèque gratuite sous licence Apache 2.0 pour l’entraînement et l’inférence distribués de modèles d’apprentissage profond avec PyTorch. Cet avis s’appuie sur le site officiel, le dépôt et les notes de version.",
    "metaDescription": "Avis DeepSpeed : pip l’installe, mais les extensions CUDA se compilent à l’usage. Quoi préparer, ce qui manque sous Windows et les alternatives.",
    "twitterDescription": "DeepSpeed s’installe avec pip mais compile ses extensions CUDA au premier usage. Prérequis, limites Windows et alternatives.",
    "audience": "Développeurs et chercheurs qui entraînent des modèles sur un ou plusieurs GPU et écrivent du code PyTorch.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DeepSpeed avis",
    "targetKeywords": [
      "DeepSpeed avis",
      "installer DeepSpeed",
      "DeepSpeed ZeRO",
      "ds_report",
      "DeepSpeed Windows",
      "entraînement distribué",
      "alternatives à DeepSpeed"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DeepSpeed est une bibliothèque PyTorch qui répartit l’entraînement et l’inférence sur des GPU et des machines que vous contrôlez.** **Par défaut, pip ne compile pas ses extensions C++/CUDA ; elles le sont au premier besoin de votre code, ce qui suppose un compilateur CUDA ou ROCm.**",
    "quickAnswerTop": {
      "fr": {
        "question": "pip install suffit-il pour DeepSpeed ?",
        "answer": "Seulement pour commencer. La [page d’installation avancée](https://www.deepspeed.ai/tutorials/advanced-install/) indique que les extensions sont compilées à la volée par défaut et que PyTorch doit être installé au préalable.",
        "bullets": [
          "Installez PyTorch avant DeepSpeed.",
          "Gardez un compilateur CUDA ou ROCm disponible.",
          "Lancez ds_report pour voir les extensions prises en charge."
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
        "label": "Avant d’installer DeepSpeed",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que DeepSpeed ?",
        "anchor": "what-is-deepspeed"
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
            "text": "DeepSpeed est une bibliothèque open source qui aide PyTorch à entraîner et servir de grands modèles sur plusieurs GPU."
          },
          {
            "type": "plain-terms",
            "text": "Vous l’ajoutez à votre script d’entraînement ; elle répartit le travail et la mémoire pour faire tenir de plus gros modèles sur votre matériel."
          }
        ],
        "items": [
          "Extensions : compilées au premier usage sauf préinstallation.",
          "Matériel : GPU NVIDIA et AMD ; d’autres accélérateurs sont apportés par leurs fabricants.",
          "Windows : beaucoup de fonctions marchent, mais le README exclut async IO et GDS.",
          "Version : 0.20.4 du 22 décembre 2026 ; dernière mise à jour du code le 25 décembre 2026.",
          "Licence : Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette analyse s’appuie sur les sources listées ci-dessous, consultées le 25 décembre 2026. PromptQuorum n’a ni installé ni testé DeepSpeed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer DeepSpeed",
        "content": "**Vérifiez compilateur, version de PyTorch et système d’exploitation avant de commencer.**",
        "items": [
          "Ce que le démarrage rapide ne montre pas : Les [détails d’installation](https://www.deepspeed.ai/tutorials/advanced-install/) indiquent que les extensions sont compilées à la volée et mises en cache dans ~/.cache/torch_extensions/.",
          "Limite connue : Le [README](https://github.com/deepspeedai/DeepSpeed#windows) déclare async IO et GDS non pris en charge sous Windows et y décrit une compilation depuis les sources.",
          "À surveiller : La [page d’installation](https://www.deepspeed.ai/tutorials/advanced-install/) signale que des environnements aux versions de Python ou CUDA différentes peuvent entrer en conflit dans ce cache ; TORCH_EXTENSIONS_DIR le déplace.",
          "Alternatives : [Axolotl](/fr/power-local-llm/axolotl-review) ou [LLaMA Factory](/fr/power-local-llm/llama-factory-review) si vous préférez des fichiers de configuration ou une interface web.",
          "Ce que cette page ajoute : Pièges d’installation, lacunes par plateforme et état des versions au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026. PromptQuorum n’a ni installé ni testé DeepSpeed."
      },
      "overview": {
        "id": "what-is-deepspeed",
        "title": "Qu’est-ce que DeepSpeed ?",
        "content": [
          "**DeepSpeed enveloppe un modèle PyTorch dans un moteur qui gère le parallélisme de données, la précision mixte et le déchargement mémoire.** Le projet décrit ZeRO, ZeRO-Offload, ZeRO-Infinity, le parallélisme 3D et le mélange d’experts.",
          "On l’utilise depuis son code ou via des intégrations : Hugging Face Transformers et Accelerate, PyTorch Lightning. Les réglages tiennent dans un fichier JSON."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**DeepSpeed est une bibliothèque Python gratuite.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Installation",
            "Détails": "`pip install deepspeed` après PyTorch (voir la [prise en main](https://www.deepspeed.ai/getting-started/)) ; Windows : construire un wheel avec build_win.bat"
          },
          {
            "Élément": "Site web",
            "Détails": "[deepspeed.ai](https://www.deepspeed.ai/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[deepspeedai/DeepSpeed](https://github.com/deepspeedai/DeepSpeed), Apache-2.0"
          },
          {
            "Élément": "Version",
            "Détails": "[0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4), 22 décembre 2026"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détails": "25 décembre 2026 (commit de code)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "Aucune politique de confidentialité trouvée sur le site du projet"
          }
        ],
        "note": "`ds_report` produit un rapport d’environnement listant les extensions compatibles avec votre machine."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "items": [
          "**Mémoire.** ZeRO partitionne l’état d’entraînement entre GPU ; les variantes d’offload le déplacent en mémoire CPU ou sur NVMe.",
          "**Inférence.** Le parallélisme de tenseurs automatique répartit des modèles Hugging Face sur plusieurs GPU.",
          "**Checkpoints.** Le checkpoint universel convertit les points de reprise vers un autre découpage parallèle.",
          "**Accélérateurs.** Les contributions de fabricants couvrent Intel, Huawei Ascend et d’autres."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**DeepSpeed est une bibliothèque qui tourne dans votre propre processus d’entraînement, sur les machines où vous le lancez.** Les sources consultées ne décrivent aucun service DeepSpeed hébergé par lequel vos données devraient passer.",
          "Nous n’avons pas trouvé de politique de confidentialité sur deepspeed.ai et n’avons pas inspecté le trafic réseau. Les intégrations ajoutées, comme le suivi d’expériences, ont leurs propres règles."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il s’adresse",
        "items": [
          "**Ceux qui écrivent des boucles d’entraînement PyTorch** qui ne tiennent plus sur un GPU.",
          "**Les équipes avec plusieurs machines à GPU** sous Linux.",
          "**Les utilisateurs de Transformers ou Lightning** qui veulent ZeRO via leur entraîneur actuel."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et points non vérifiés",
        "items": [
          "**Pas d’application graphique.** On travaille avec du code et des réglages JSON.",
          "**GPU testés.** Le README cite NVIDIA Pascal, Volta, Ampere et Hopper ainsi qu’AMD MI100 et MI200 comme les mieux testés, sans exclure les autres.",
          "**Code très actif.** Les versions se succèdent : figez celle que vous avez validée.",
          "**Aucun test.** PromptQuorum n’a rien exécuté ; vitesse et économies de mémoire ne sont pas évaluées."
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
            "Outil": "[Axolotl](/fr/power-local-llm/axolotl-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Fine-tuning depuis un YAML, peut utiliser DeepSpeed sur plusieurs GPU"
          },
          {
            "Outil": "[LitGPT](/fr/power-local-llm/litgpt-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Code de modèles lisible et une ligne de commande pour entraîner et servir"
          },
          {
            "Outil": "[LLaMA Factory](/fr/power-local-llm/llama-factory-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Interface web et ligne de commande pour le fine-tuning"
          },
          {
            "Outil": "[Unsloth](/fr/power-local-llm/unsloth-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "Apache-2.0 / AGPL-3.0 (Studio)",
            "Différence principale": "Application de bureau, Studio et bibliothèque centrés sur le fine-tuning"
          }
        ],
        "note": "Ce sont des outils de plus haut niveau ; aucun n’a été testé face à DeepSpeed."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "DeepSpeed exige-t-il plusieurs GPU ?",
            "a": "Non. Le guide de prise en main couvre aussi un seul nœud ; l’intérêt croît avec le nombre d’appareils."
          },
          {
            "q": "Que faire devant « no kernel image is available » ?",
            "a": "La [page d’installation](https://www.deepspeed.ai/tutorials/advanced-install/) explique que les extensions CUDA ont été compilées pour une autre carte ; définissez TORCH_CUDA_ARCH_LIST et recompilez."
          },
          {
            "q": "Peut-on éviter la compilation à l’exécution ?",
            "a": "Oui. Avec DS_BUILD_OPS=1 à l’installation, l’installeur compile d’avance les extensions compatibles."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "DeepSpeed convient à qui écrit son propre code d’entraînement PyTorch et dépasse un seul GPU. Pour simplement affiner un modèle, commencez par un outil de plus haut niveau. Préparez d’abord le compilateur et PyTorch."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de DeepSpeed](https://www.deepspeed.ai/)",
          "[Prise en main](https://www.deepspeed.ai/getting-started/)",
          "[Détails d’installation](https://www.deepspeed.ai/tutorials/advanced-install/)",
          "[Dépôt et README](https://github.com/deepspeedai/DeepSpeed)",
          "[Version 0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Axolotl](/fr/power-local-llm/axolotl-review) — fine-tuning depuis un fichier de configuration",
          "[LLaMA Factory](/fr/power-local-llm/llama-factory-review) — fine-tuning avec une interface web"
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
    "title": "DeepSpeed：CUDA拡張は初回実行時にビルド",
    "seoTitle": "DeepSpeed：CUDA拡張は初回実行時にビルド",
    "intro": "[DeepSpeed](https://www.deepspeed.ai/)は、PyTorchで深層学習モデルの分散学習と分散推論を行う、Apache 2.0の無料ライブラリです。このレビューは公式サイト、リポジトリ、リリースノートに基づいています。",
    "metaDescription": "DeepSpeedレビュー：pipで導入できますが、CUDA拡張は初回利用時にビルドされます。事前準備、Windowsで使えない機能、代替ツールをまとめました。",
    "twitterDescription": "DeepSpeedはpipで入りますが、CUDA拡張は初回利用時にビルドされます。要件と代替ツールを解説。",
    "audience": "1枚以上のGPUでモデルを学習し、PyTorchのコードを書く開発者と研究者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DeepSpeed レビュー",
    "targetKeywords": [
      "DeepSpeed レビュー",
      "DeepSpeed インストール",
      "DeepSpeed ZeRO",
      "ds_report",
      "DeepSpeed Windows",
      "分散学習 ライブラリ",
      "DeepSpeed 代替"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DeepSpeedは、自分で管理するGPUとマシンに学習と推論を分散させるPyTorch向けライブラリです。** **既定ではpipはC++/CUDA拡張をビルドせず、コードが必要とした時点でコンパイルするため、CUDAまたはROCmのコンパイラが必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "DeepSpeedはpip installだけで使えますか？",
        "answer": "それは最初の手順にすぎません。[詳細インストールのページ](https://www.deepspeed.ai/tutorials/advanced-install/)によると、拡張は既定で実行時にコンパイルされ、PyTorchを先に入れておく必要があります。",
        "bullets": [
          "DeepSpeedより先にPyTorchを入れます。",
          "CUDAまたはROCmのコンパイラを用意します。",
          "ds_reportで対応する拡張を確認できます。"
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
        "label": "DeepSpeedをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "DeepSpeedとは",
        "anchor": "what-is-deepspeed"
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
            "text": "DeepSpeedは、PyTorchが大きなモデルを複数GPUで学習・実行できるようにするオープンソースライブラリです。"
          },
          {
            "type": "plain-terms",
            "text": "自分の学習スクリプトに組み込むと、処理とメモリを分割し、手元のハードウェアにより大きなモデルを載せられます。"
          }
        ],
        "items": [
          "拡張：事前ビルドしなければ初回利用時にビルドします。",
          "ハードウェア：NVIDIAとAMDのGPU。他のアクセラレータは各ベンダーが提供しています。",
          "Windows：多くの機能は動きますが、READMEはasync IOとGDSを非対応としています。",
          "バージョン：0.20.4（2026年12月22日）。コードの最終更新は2026年12月25日。",
          "ライセンス：Apache 2.0。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは、下記の情報源を2026年12月25日に確認してまとめたものです。PromptQuorumはDeepSpeedをインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "DeepSpeedをインストールする前に",
        "content": "**始める前に、コンパイラ、PyTorchのバージョン、OSを確認してください。**",
        "items": [
          "クイックスタートでは分からない点： [インストール詳細](https://www.deepspeed.ai/tutorials/advanced-install/)によると、拡張は実行時にコンパイルされ、~/.cache/torch_extensions/に保存されます。",
          "既知の制限： [README](https://github.com/deepspeedai/DeepSpeed#windows)はWindowsでasync IOとGDSを非対応とし、ソースからのビルド手順を示しています。",
          "注意点： [インストールページ](https://www.deepspeed.ai/tutorials/advanced-install/)は、PythonやCUDAのバージョンが異なる環境がこのキャッシュで衝突し得ると注意しています。TORCH_EXTENSIONS_DIRで場所を変えられます。",
          "代替ツール： 設定ファイルやWeb画面で使いたい場合は[Axolotl](/ja/power-local-llm/axolotl-review)か[LLaMA Factory](/ja/power-local-llm/llama-factory-review)。",
          "このページで補う内容： 導入の落とし穴、プラットフォーム差、リリース状況を1か所にまとめています。"
        ],
        "note": "確認日：2026年12月25日。PromptQuorumはDeepSpeedをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is-deepspeed",
        "title": "DeepSpeedとは",
        "content": [
          "**DeepSpeedはPyTorchモデルをエンジンで包み、データ並列、混合精度、メモリのオフロードを担います。** プロジェクトはZeRO、ZeRO-Offload、ZeRO-Infinity、3D並列、Mixture of Expertsへの対応を説明しています。",
          "自分のコードから使うほか、Hugging FaceのTransformersとAccelerate、PyTorch Lightningとの連携もあります。設定はJSONファイルに書きます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**DeepSpeedは無料のPythonライブラリです。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "インストール",
            "内容": "PyTorchの後に`pip install deepspeed`（[はじめに](https://www.deepspeed.ai/getting-started/)を参照）。Windowsはbuild_win.batでwheelをビルド"
          },
          {
            "項目": "公式サイト",
            "内容": "[deepspeed.ai](https://www.deepspeed.ai/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[deepspeedai/DeepSpeed](https://github.com/deepspeedai/DeepSpeed), Apache-2.0"
          },
          {
            "項目": "バージョン",
            "内容": "[0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4)、2026年12月22日"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月25日（コードのコミット）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "プロジェクトのサイトにプライバシーポリシーは見つかりませんでした"
          }
        ],
        "note": "`ds_report`は、お使いのマシンに対応する拡張を示す環境レポートを出力します。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "items": [
          "**メモリ。** ZeROは学習状態をGPU間で分割し、オフロード版はCPUメモリやNVMeに退避します。",
          "**推論。** 自動テンソル並列でHugging Faceのモデルを複数GPUに分割します。",
          "**チェックポイント。** Universal Checkpointingは別の並列構成向けに変換します。",
          "**アクセラレータ。** ベンダー提供の対応はIntel、Huawei Ascendなどを含みます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**DeepSpeedは、起動したマシン上の自分の学習プロセス内で動くライブラリです。** 確認した情報源には、データを経由させる必要のあるDeepSpeedのホスト型サービスは記載されていません。",
          "deepspeed.aiにプライバシーポリシーは見つからず、通信内容は調べていません。実験トラッカーなど追加する連携には、それぞれのデータ規定があります。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**PyTorchの学習ループを書いていて**、1枚のGPUに収まらなくなった人。",
          "**LinuxのGPUマシンを複数持つ**チーム。",
          "**TransformersやLightningの利用者**で、今のトレーナーからZeROを使いたい人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制限事項と確認できなかった点",
        "items": [
          "**GUIアプリはありません。** コードとJSON設定で扱います。",
          "**テスト済みGPU。** READMEはNVIDIAのPascal、Volta、Ampere、HopperとAMDのMI100、MI200を主な検証対象としています。他のGPUを除外してはいません。",
          "**更新が頻繁です。** 検証したバージョンを固定してください。",
          "**未テスト。** PromptQuorumは実行していないため、速度やメモリ削減は評価していません。"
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
            "ツール": "[Axolotl](/ja/power-local-llm/axolotl-review)",
            "対応環境": "macOS / Windows / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "YAMLで追加学習し、複数GPUではDeepSpeedも使えます"
          },
          {
            "ツール": "[LitGPT](/ja/power-local-llm/litgpt-review)",
            "対応環境": "macOS / Windows / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "読みやすいモデルコードと学習・配信用のコマンドライン"
          },
          {
            "ツール": "[LLaMA Factory](/ja/power-local-llm/llama-factory-review)",
            "対応環境": "macOS / Windows / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "追加学習向けのWeb画面とコマンドライン"
          },
          {
            "ツール": "[Unsloth](/ja/power-local-llm/unsloth-review)",
            "対応環境": "macOS / Windows / Linux",
            "ライセンス": "Apache-2.0 / AGPL-3.0 (Studio)",
            "主な違い": "追加学習に特化したデスクトップアプリ、Studio、ライブラリ"
          }
        ],
        "note": "いずれもより上位のツールで、DeepSpeedとの比較テストは行っていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "DeepSpeedには複数のGPUが必要ですか？",
            "a": "いいえ。入門ガイドは単一ノードの構成も扱っています。台数が多いほど効果が出ます。"
          },
          {
            "q": "「no kernel image is available」が出たら？",
            "a": "[インストールページ](https://www.deepspeed.ai/tutorials/advanced-install/)によると、CUDA拡張が別のGPU向けにビルドされています。TORCH_CUDA_ARCH_LISTを設定して再ビルドします。"
          },
          {
            "q": "実行時のコンパイルは避けられますか？",
            "a": "はい。インストール時にDS_BUILD_OPS=1を指定すると、対応する拡張を先にビルドします。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "DeepSpeedは、自分でPyTorchの学習コードを書き、GPU1枚では足りなくなった人に向いています。モデルの追加学習だけが目的なら、より上位のツールから始めてください。まずコンパイラとPyTorchを整えましょう。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[DeepSpeed公式サイト](https://www.deepspeed.ai/)",
          "[はじめに](https://www.deepspeed.ai/getting-started/)",
          "[インストール詳細](https://www.deepspeed.ai/tutorials/advanced-install/)",
          "[リポジトリとREADME](https://github.com/deepspeedai/DeepSpeed)",
          "[リリース0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Axolotl](/ja/power-local-llm/axolotl-review) — 設定ファイルでの追加学習",
          "[LLaMA Factory](/ja/power-local-llm/llama-factory-review) — Web画面での追加学習"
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
    "title": "DeepSpeed: o código CUDA compila no primeiro uso",
    "seoTitle": "DeepSpeed: o código CUDA compila no primeiro uso",
    "intro": "[DeepSpeed](https://www.deepspeed.ai/) é uma biblioteca gratuita sob licença Apache 2.0 para treinamento e inferência distribuídos de modelos de aprendizado profundo com PyTorch. Esta análise se baseia no site oficial, no repositório e nas notas de versão.",
    "metaDescription": "DeepSpeed, análise: o pip instala, mas as extensões CUDA são compiladas no uso. O que preparar, o que falta no Windows e quais as alternativas.",
    "twitterDescription": "O DeepSpeed é instalado com pip, mas compila as extensões CUDA no primeiro uso. Requisitos, limites no Windows e alternativas.",
    "audience": "Desenvolvedores e pesquisadores que treinam modelos em uma ou mais GPUs e escrevem código PyTorch.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DeepSpeed análise",
    "targetKeywords": [
      "DeepSpeed análise",
      "instalar DeepSpeed",
      "DeepSpeed ZeRO",
      "ds_report",
      "DeepSpeed Windows",
      "treinamento distribuído",
      "alternativas ao DeepSpeed"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DeepSpeed é uma biblioteca PyTorch que distribui treinamento e inferência entre GPUs e máquinas que você controla.** **Por padrão, o pip não compila as extensões C++/CUDA; elas são compiladas quando o código precisa delas, então é necessário um compilador CUDA ou ROCm.**",
    "quickAnswerTop": {
      "pt": {
        "question": "pip install basta para o DeepSpeed?",
        "answer": "Só para começar. A [página de instalação avançada](https://www.deepspeed.ai/tutorials/advanced-install/) diz que as extensões são compiladas sob demanda por padrão e que o PyTorch deve estar instalado antes.",
        "bullets": [
          "Instale o PyTorch antes do DeepSpeed.",
          "Tenha um compilador CUDA ou ROCm disponível.",
          "Rode ds_report para ver as extensões compatíveis."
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
        "label": "Antes de instalar o DeepSpeed",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o DeepSpeed?",
        "anchor": "what-is-deepspeed"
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
            "text": "DeepSpeed é uma biblioteca de código aberto que ajuda o PyTorch a treinar e servir modelos grandes em várias GPUs."
          },
          {
            "type": "plain-terms",
            "text": "Você a adiciona ao seu script de treinamento e ela divide o trabalho e a memória para caber modelos maiores no seu hardware."
          }
        ],
        "items": [
          "Extensões: compiladas no primeiro uso, salvo pré-instalação.",
          "Hardware: GPUs NVIDIA e AMD; outros aceleradores são contribuídos pelos fabricantes.",
          "Windows: muitos recursos funcionam, mas o README não inclui async IO nem GDS.",
          "Versão: 0.20.4 de 22 de dezembro de 2026; última mudança de código em 25 de dezembro de 2026.",
          "Licença: Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas fontes listadas abaixo, lidas em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o DeepSpeed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o DeepSpeed",
        "content": "**Confira o compilador, a versão do PyTorch e o sistema operacional antes de começar.**",
        "items": [
          "O que o início rápido não mostra: Os [detalhes de instalação](https://www.deepspeed.ai/tutorials/advanced-install/) dizem que as extensões são compiladas sob demanda e guardadas em ~/.cache/torch_extensions/.",
          "Limite conhecido: O [README](https://github.com/deepspeedai/DeepSpeed#windows) lista async IO e GDS como não suportados no Windows e descreve ali uma compilação a partir do código-fonte.",
          "Atenção: A [página de instalação](https://www.deepspeed.ai/tutorials/advanced-install/) alerta que ambientes com versões diferentes de Python ou CUDA podem entrar em conflito nesse cache; TORCH_EXTENSIONS_DIR muda o local.",
          "Alternativas: [Axolotl](/pt/power-local-llm/axolotl-review) ou [LLaMA Factory](/pt/power-local-llm/llama-factory-review) se preferir arquivos de configuração ou uma interface web.",
          "O que esta página acrescenta: Armadilhas de instalação, lacunas por plataforma e situação das versões em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o DeepSpeed."
      },
      "overview": {
        "id": "what-is-deepspeed",
        "title": "O que é o DeepSpeed?",
        "content": [
          "**O DeepSpeed envolve um modelo PyTorch em um motor que cuida do paralelismo de dados, da precisão mista e da descarga de memória.** O projeto descreve ZeRO, ZeRO-Offload, ZeRO-Infinity, paralelismo 3D e suporte a mistura de especialistas.",
          "É usado pelo seu código ou por integrações: Hugging Face Transformers e Accelerate, e PyTorch Lightning. As configurações ficam em um arquivo JSON."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**DeepSpeed é uma biblioteca Python gratuita.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Instalação",
            "Detalhes": "`pip install deepspeed` depois do PyTorch (veja os [primeiros passos](https://www.deepspeed.ai/getting-started/)); Windows: gerar um wheel com build_win.bat"
          },
          {
            "Item": "Site",
            "Detalhes": "[deepspeed.ai](https://www.deepspeed.ai/)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[deepspeedai/DeepSpeed](https://github.com/deepspeedai/DeepSpeed), Apache-2.0"
          },
          {
            "Item": "Versão",
            "Detalhes": "[0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4), 22 de dezembro de 2026"
          },
          {
            "Item": "Última atualização",
            "Detalhes": "25 de dezembro de 2026 (commit de código)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "Nenhuma política de privacidade encontrada no site do projeto"
          }
        ],
        "note": "`ds_report` gera um relatório do ambiente com as extensões compatíveis com a sua máquina."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "items": [
          "**Memória.** O ZeRO particiona o estado de treinamento entre GPUs; as variantes de offload o movem para a memória da CPU ou NVMe.",
          "**Inferência.** O paralelismo de tensores automático divide modelos do Hugging Face entre GPUs.",
          "**Checkpoints.** O checkpoint universal converte checkpoints para outra divisão paralela.",
          "**Aceleradores.** O suporte contribuído por fabricantes cobre Intel, Huawei Ascend e outros."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O DeepSpeed é uma biblioteca que roda dentro do seu próprio processo de treinamento, nas máquinas onde você o inicia.** As fontes lidas não descrevem um serviço hospedado do DeepSpeed pelo qual seus dados precisem passar.",
          "Não encontramos política de privacidade em deepspeed.ai e não inspecionamos o tráfego de rede. Integrações adicionadas, como rastreadores de experimentos, têm regras próprias."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Quem escreve laços de treinamento em PyTorch** que já não cabem em uma GPU.",
          "**Equipes com várias máquinas com GPU** em Linux.",
          "**Usuários do Transformers ou Lightning** que querem ZeRO pelo treinador atual."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e o que não pudemos verificar",
        "items": [
          "**Sem aplicativo gráfico.** O trabalho é com código e configurações JSON.",
          "**GPUs testadas.** O README cita NVIDIA Pascal, Volta, Ampere e Hopper e AMD MI100 e MI200 como as mais testadas, sem excluir outras.",
          "**Código em ritmo rápido.** Há versões frequentes: fixe a que você validou.",
          "**Sem testes.** O PromptQuorum não executou nada; velocidade e economia de memória não foram avaliadas."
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
            "Ferramenta": "[Axolotl](/pt/power-local-llm/axolotl-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Ajuste fino a partir de um YAML, podendo usar DeepSpeed em várias GPUs"
          },
          {
            "Ferramenta": "[LitGPT](/pt/power-local-llm/litgpt-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Código de modelos legível e uma linha de comando para treinar e servir"
          },
          {
            "Ferramenta": "[LLaMA Factory](/pt/power-local-llm/llama-factory-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Interface web e linha de comando para ajuste fino"
          },
          {
            "Ferramenta": "[Unsloth](/pt/power-local-llm/unsloth-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "Apache-2.0 / AGPL-3.0 (Studio)",
            "Principal diferença": "App de desktop, Studio e biblioteca focados em ajuste fino"
          }
        ],
        "note": "São ferramentas de nível mais alto; nenhuma foi testada contra o DeepSpeed."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O DeepSpeed exige várias GPUs?",
            "a": "Não. O guia inicial também cobre um único nó; o ganho cresce com mais dispositivos."
          },
          {
            "q": "E se aparecer \"no kernel image is available\"?",
            "a": "A [página de instalação](https://www.deepspeed.ai/tutorials/advanced-install/) explica que as extensões CUDA foram compiladas para outra placa; defina TORCH_CUDA_ARCH_LIST e recompile."
          },
          {
            "q": "Dá para evitar a compilação em execução?",
            "a": "Sim. Com DS_BUILD_OPS=1 na instalação, o instalador compila antes as extensões compatíveis."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O DeepSpeed serve a quem escreve o próprio código de treinamento em PyTorch e já não cabe em uma GPU. Para apenas ajustar um modelo, comece por uma ferramenta de nível mais alto. Prepare antes o compilador e o PyTorch."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do DeepSpeed](https://www.deepspeed.ai/)",
          "[Primeiros passos](https://www.deepspeed.ai/getting-started/)",
          "[Detalhes de instalação](https://www.deepspeed.ai/tutorials/advanced-install/)",
          "[Repositório e README](https://github.com/deepspeedai/DeepSpeed)",
          "[Versão 0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Axolotl](/pt/power-local-llm/axolotl-review) — ajuste fino por arquivo de configuração",
          "[LLaMA Factory](/pt/power-local-llm/llama-factory-review) — ajuste fino com interface web"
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
    "title": "DeepSpeed: شيفرة CUDA لا تُترجم إلا عند أول تشغيل",
    "seoTitle": "DeepSpeed: شيفرة CUDA لا تُترجم إلا عند أول تشغيل",
    "intro": "[DeepSpeed](https://www.deepspeed.ai/) مكتبة مجانية برخصة Apache 2.0 للتدريب والاستدلال الموزعين لنماذج التعلم العميق باستخدام PyTorch. تستند هذه المراجعة إلى الموقع الرسمي والمستودع وملاحظات الإصدار.",
    "metaDescription": "مراجعة DeepSpeed: التثبيت عبر pip، لكن امتدادات CUDA تُبنى عند أول استخدام. ما يجب تجهيزه، وما ينقص على Windows، والبدائل المتاحة.",
    "twitterDescription": "يُثبَّت DeepSpeed عبر pip لكنه يبني امتدادات CUDA عند أول استخدام. المتطلبات وقيود Windows والبدائل.",
    "audience": "للمطورين والباحثين الذين يدربون النماذج على GPU واحدة أو أكثر ويكتبون شيفرة PyTorch.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DeepSpeed مراجعة",
    "targetKeywords": [
      "DeepSpeed مراجعة",
      "تثبيت DeepSpeed",
      "DeepSpeed ZeRO",
      "ds_report",
      "DeepSpeed Windows",
      "التدريب الموزع",
      "بدائل DeepSpeed"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DeepSpeed مكتبة لـ PyTorch توزع التدريب والاستدلال على وحدات GPU وأجهزة تتحكم أنت فيها.** **افتراضياً لا يبني pip امتدادات C++/CUDA، بل تُترجم عند أول حاجة إليها في شيفرتك، لذا يلزم وجود مترجم CUDA أو ROCm.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يكفي pip install لتشغيل DeepSpeed؟",
        "answer": "يكفي للخطوة الأولى فقط. تذكر [صفحة التثبيت المتقدم](https://www.deepspeed.ai/tutorials/advanced-install/) أن الامتدادات تُترجم افتراضياً وقت التشغيل، وأن PyTorch يجب أن يكون مثبتاً مسبقاً.",
        "bullets": [
          "ثبّت PyTorch قبل DeepSpeed.",
          "وفّر مترجم CUDA أو ROCm.",
          "شغّل ds_report لمعرفة الامتدادات المدعومة."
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
        "label": "قبل تثبيت DeepSpeed",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو DeepSpeed؟",
        "anchor": "what-is-deepspeed"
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
            "text": "DeepSpeed مكتبة مفتوحة المصدر تساعد PyTorch على تدريب النماذج الكبيرة وتشغيلها على عدة وحدات GPU."
          },
          {
            "type": "plain-terms",
            "text": "تضيفها إلى سكربت التدريب الخاص بك، فتقسم العمل والذاكرة لتتسع أجهزتك لنماذج أكبر."
          }
        ],
        "items": [
          "الامتدادات: تُبنى عند أول استخدام ما لم تبنها مسبقاً.",
          "العتاد: وحدات GPU من NVIDIA وAMD، ومسرّعات أخرى يساهم بها مصنّعوها.",
          "Windows: تعمل ميزات كثيرة، لكن README يذكر أن async IO وGDS غير مدعومين.",
          "الإصدار: 0.20.4 بتاريخ 22 ديسمبر 2026، وآخر تحديث للشيفرة في 25 ديسمبر 2026.",
          "الرخصة: Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر المذكورة أدناه، وقد اطلعنا عليها في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة DeepSpeed ولم يختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت DeepSpeed",
        "content": "**تحقق من المترجم وإصدار PyTorch ونظام التشغيل قبل أن تبدأ.**",
        "items": [
          "ما لا يظهره دليل البدء السريع: تذكر [تفاصيل التثبيت](https://www.deepspeed.ai/tutorials/advanced-install/) أن الامتدادات تُترجم وقت التشغيل وتُحفظ في ~/.cache/torch_extensions/.",
          "قيد معروف: يذكر [ملف README](https://github.com/deepspeedai/DeepSpeed#windows) أن async IO وGDS غير مدعومين على Windows، ويصف هناك البناء من المصدر.",
          "انتبه: تحذّر [صفحة التثبيت](https://www.deepspeed.ai/tutorials/advanced-install/) من أن البيئات ذات إصدارات Python أو CUDA المختلفة قد تتعارض في هذا المخزن المؤقت، ويمكن نقله بالمتغير TORCH_EXTENSIONS_DIR.",
          "البدائل: [Axolotl](/ar/power-local-llm/axolotl-review) أو [LLaMA Factory](/ar/power-local-llm/llama-factory-review) إن كنت تفضل ملفات الإعداد أو واجهة ويب.",
          "ما تضيفه هذه الصفحة: مزالق التثبيت وفوارق المنصات وحالة الإصدارات في مكان واحد."
        ],
        "note": "تاريخ الاطلاع: 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة DeepSpeed ولم يختبرها."
      },
      "overview": {
        "id": "what-is-deepspeed",
        "title": "ما هو DeepSpeed؟",
        "content": [
          "**يغلّف DeepSpeed نموذج PyTorch بمحرك يتولى توازي البيانات والدقة المختلطة ونقل الذاكرة.** ويصف المشروع ZeRO وZeRO-Offload وZeRO-Infinity والتوازي ثلاثي الأبعاد ودعم خليط الخبراء.",
          "يُستخدم من شيفرتك أو عبر تكاملات: Hugging Face Transformers وAccelerate وPyTorch Lightning. وتُكتب الإعدادات في ملف JSON."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**DeepSpeed مكتبة Python مجانية.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "التثبيت",
            "التفاصيل": "`pip install deepspeed` بعد PyTorch (انظر [دليل البدء](https://www.deepspeed.ai/getting-started/))؛ على Windows: ابنِ حزمة wheel بواسطة build_win.bat"
          },
          {
            "البند": "الموقع الرسمي",
            "التفاصيل": "[deepspeed.ai](https://www.deepspeed.ai/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[deepspeedai/DeepSpeed](https://github.com/deepspeedai/DeepSpeed), Apache-2.0"
          },
          {
            "البند": "الإصدار",
            "التفاصيل": "[0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4)، 22 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "التفاصيل": "25 ديسمبر 2026 (تعديل على الشيفرة)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "لم نعثر على سياسة خصوصية في موقع المشروع"
          }
        ],
        "note": "يطبع `ds_report` تقريراً عن البيئة يبين الامتدادات المتوافقة مع جهازك."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي تؤكدها المصادر",
        "items": [
          "**الذاكرة.** يقسم ZeRO حالة التدريب بين وحدات GPU، وتنقلها أنماط offload إلى ذاكرة المعالج أو أقراص NVMe.",
          "**الاستدلال.** يوزع التوازي التلقائي للموترات نماذج Hugging Face على عدة وحدات GPU.",
          "**نقاط الحفظ.** يحوّل الحفظ الشامل نقاط الحفظ لتوزيع متوازٍ مختلف.",
          "**المسرّعات.** يشمل الدعم المقدم من المصنّعين Intel وHuawei Ascend وغيرهما."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**DeepSpeed مكتبة تعمل داخل عملية التدريب الخاصة بك على الأجهزة التي تشغلها عليها.** ولا تصف المصادر التي قرأناها أي خدمة DeepSpeed مستضافة يجب أن تمر بياناتك عبرها.",
          "لم نجد سياسة خصوصية على deepspeed.ai ولم نفحص حركة الشبكة. والتكاملات التي تضيفها، مثل متتبعات التجارب، لها قواعدها الخاصة."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**من يكتب حلقات تدريب بـ PyTorch** لم تعد تتسع لها وحدة GPU واحدة.",
          "**الفرق التي لديها عدة أجهزة GPU** بنظام Linux.",
          "**مستخدمو Transformers أو Lightning** الذين يريدون ZeRO من مدربهم الحالي."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود وما تعذر علينا التحقق منه",
        "items": [
          "**لا توجد واجهة رسومية.** العمل بالشيفرة وإعدادات JSON.",
          "**وحدات GPU المختبرة.** يذكر README معماريات NVIDIA Pascal وVolta وAmpere وHopper وبطاقات AMD MI100 وMI200 بوصفها الأكثر اختباراً دون استبعاد غيرها.",
          "**تطوير سريع.** الإصدارات متكررة، فثبّت الإصدار الذي تحققت منه.",
          "**دون اختبار.** لم يشغّل PromptQuorum شيئاً، ولم نقيّم السرعة أو توفير الذاكرة."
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
            "الأداة": "[Axolotl](/ar/power-local-llm/axolotl-review)",
            "المنصات": "macOS / Windows / Linux",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "ضبط دقيق من ملف YAML ويمكنه استخدام DeepSpeed مع عدة وحدات GPU"
          },
          {
            "الأداة": "[LitGPT](/ar/power-local-llm/litgpt-review)",
            "المنصات": "macOS / Windows / Linux",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "شيفرة نماذج مقروءة وسطر أوامر واحد للتدريب والتقديم"
          },
          {
            "الأداة": "[LLaMA Factory](/ar/power-local-llm/llama-factory-review)",
            "المنصات": "macOS / Windows / Linux",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "واجهة ويب وسطر أوامر للضبط الدقيق"
          },
          {
            "الأداة": "[Unsloth](/ar/power-local-llm/unsloth-review)",
            "المنصات": "macOS / Windows / Linux",
            "الرخصة": "Apache-2.0 / AGPL-3.0 (Studio)",
            "الفرق الأساسي": "تطبيق سطح مكتب وStudio ومكتبة تركز على الضبط الدقيق"
          }
        ],
        "note": "هذه أدوات أعلى مستوى، ولم تُختبر أي منها مقابل DeepSpeed."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يتطلب DeepSpeed عدة وحدات GPU؟",
            "a": "لا. يغطي دليل البدء العقدة الواحدة أيضاً، وتزداد الفائدة بزيادة الأجهزة."
          },
          {
            "q": "ماذا لو ظهرت رسالة \"no kernel image is available\"؟",
            "a": "توضح [صفحة التثبيت](https://www.deepspeed.ai/tutorials/advanced-install/) أن امتدادات CUDA بُنيت لبطاقة أخرى؛ اضبط TORCH_CUDA_ARCH_LIST وأعد البناء."
          },
          {
            "q": "هل يمكن تجنب الترجمة وقت التشغيل؟",
            "a": "نعم. بضبط DS_BUILD_OPS=1 أثناء التثبيت يبني المثبّت الامتدادات المتوافقة مسبقاً."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب DeepSpeed من يكتب شيفرة التدريب بنفسه بـ PyTorch وتجاوز حدود وحدة GPU واحدة. وإن كان هدفك ضبط نموذج فقط فابدأ بأداة أعلى مستوى. جهّز المترجم وPyTorch أولاً."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع DeepSpeed](https://www.deepspeed.ai/)",
          "[دليل البدء](https://www.deepspeed.ai/getting-started/)",
          "[تفاصيل التثبيت](https://www.deepspeed.ai/tutorials/advanced-install/)",
          "[المستودع وREADME](https://github.com/deepspeedai/DeepSpeed)",
          "[الإصدار 0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Axolotl](/ar/power-local-llm/axolotl-review) — ضبط دقيق من ملف إعداد",
          "[LLaMA Factory](/ar/power-local-llm/llama-factory-review) — ضبط دقيق بواجهة ويب"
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
    "title": "DeepSpeed 安装：CUDA 扩展首次运行时才编译",
    "seoTitle": "DeepSpeed 安装：CUDA 扩展首次运行时才编译",
    "intro": "[DeepSpeed](https://www.deepspeed.ai/) 是一个采用 Apache 2.0 许可证的免费库，用于基于 PyTorch 的深度学习模型分布式训练与推理。本评测基于官方网站、代码仓库和版本说明。",
    "metaDescription": "DeepSpeed 评测：pip 即可安装，但 CUDA 扩展在首次使用时才编译。本页说明需要提前准备什么、Windows 缺少哪些功能，以及有哪些更易上手的替代工具。",
    "twitterDescription": "DeepSpeed 可用 pip 安装，但 CUDA 扩展首次使用时才编译。要求与替代方案。",
    "audience": "适合在一张或多张 GPU 上训练模型并编写 PyTorch 代码的开发者和研究人员。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DeepSpeed 评测",
    "targetKeywords": [
      "DeepSpeed 评测",
      "DeepSpeed 安装",
      "DeepSpeed ZeRO",
      "ds_report",
      "DeepSpeed Windows",
      "分布式训练库",
      "DeepSpeed 替代"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DeepSpeed 是一个 PyTorch 库，把训练和推理分摊到你自己控制的 GPU 和机器上。** **默认情况下 pip 不会编译其 C++/CUDA 扩展，而是在代码首次需要时编译，因此必须有 CUDA 或 ROCm 编译器。**",
    "quickAnswerTop": {
      "zh": {
        "question": "只用 pip install 就能用 DeepSpeed 吗？",
        "answer": "这只是第一步。[高级安装页面](https://www.deepspeed.ai/tutorials/advanced-install/)说明扩展默认在运行时编译，并且需要先安装 PyTorch。",
        "bullets": [
          "先装 PyTorch，再装 DeepSpeed。",
          "准备好 CUDA 或 ROCm 编译器。",
          "运行 ds_report 查看本机支持哪些扩展。"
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
        "label": "安装 DeepSpeed 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "DeepSpeed 是什么？",
        "anchor": "what-is-deepspeed"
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
            "text": "DeepSpeed 是一个开源库，帮助 PyTorch 在多张 GPU 上训练和运行大模型。"
          },
          {
            "type": "plain-terms",
            "text": "把它加进自己的训练脚本，它会拆分计算和显存占用，让现有硬件装下更大的模型。"
          }
        ],
        "items": [
          "扩展：未预先安装时在首次使用时编译。",
          "硬件：NVIDIA 与 AMD GPU；其他加速器由各厂商贡献支持。",
          "Windows：许多功能可用，但 README 称不支持 async IO 和 GDS。",
          "版本：0.20.4（2026年12月22日）；代码最后更新于2026年12月25日。",
          "许可证：Apache 2.0。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测基于下列来源（2026年12月25日查阅）。PromptQuorum 未安装也未测试 DeepSpeed。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 DeepSpeed 之前",
        "content": "**开始前先确认编译器、PyTorch 版本和操作系统。**",
        "items": [
          "快速上手没有说明的： [安装说明](https://www.deepspeed.ai/tutorials/advanced-install/)称扩展在运行时编译，并缓存在 ~/.cache/torch_extensions/。",
          "已知限制： [README](https://github.com/deepspeedai/DeepSpeed#windows)列出 Windows 上不支持 async IO 和 GDS，并给出从源码构建的步骤。",
          "注意： [安装页面](https://www.deepspeed.ai/tutorials/advanced-install/)提醒，不同 Python 或 CUDA 版本的虚拟环境可能在该缓存上冲突；可用 TORCH_EXTENSIONS_DIR 更改位置。",
          "替代方案： 想用配置文件或网页界面，可以选 [Axolotl](/zh/power-local-llm/axolotl-review) 或 [LLaMA Factory](/zh/power-local-llm/llama-factory-review)。",
          "本页补充的内容： 把安装陷阱、平台差异和版本状态集中在一处。"
        ],
        "note": "查阅日期：2026年12月25日。PromptQuorum 未安装也未测试 DeepSpeed。"
      },
      "overview": {
        "id": "what-is-deepspeed",
        "title": "DeepSpeed 是什么？",
        "content": [
          "**DeepSpeed 用一个引擎包装 PyTorch 模型，负责数据并行、混合精度和显存卸载。** 项目介绍了 ZeRO、ZeRO-Offload、ZeRO-Infinity、3D 并行以及混合专家支持。",
          "可在自己的代码中调用，也可通过 Hugging Face Transformers、Accelerate 和 PyTorch Lightning 集成。设置写在 JSON 文件中。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**DeepSpeed 是免费的 Python 库。**"
        ],
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "安装",
            "详情": "装好 PyTorch 后执行 `pip install deepspeed`（见[入门指南](https://www.deepspeed.ai/getting-started/)）；Windows：用 build_win.bat 构建 wheel"
          },
          {
            "项目": "官方网站",
            "详情": "[deepspeed.ai](https://www.deepspeed.ai/)"
          },
          {
            "项目": "源代码",
            "详情": "[deepspeedai/DeepSpeed](https://github.com/deepspeedai/DeepSpeed), Apache-2.0"
          },
          {
            "项目": "版本",
            "详情": "[0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4)，2026年12月22日"
          },
          {
            "项目": "最后更新",
            "详情": "2026年12月25日（代码提交）"
          },
          {
            "项目": "隐私政策",
            "详情": "项目网站上未找到隐私政策"
          }
        ],
        "note": "`ds_report` 会输出环境报告，显示与本机兼容的扩展。"
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "items": [
          "**显存。** ZeRO 在多张 GPU 间切分训练状态；卸载版本把它移到内存或 NVMe。",
          "**推理。** 自动张量并行把 Hugging Face 模型切分到多张 GPU。",
          "**检查点。** 通用检查点可转换成另一种并行布局。",
          "**加速器。** 厂商贡献的支持包括 Intel、昇腾等。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**DeepSpeed 是一个库，运行在你启动它的机器上、你自己的训练进程中。** 所查阅的来源没有描述任何数据必须经过的 DeepSpeed 托管服务。",
          "我们在 deepspeed.ai 上没有找到隐私政策，也没有检查网络流量。你另外接入的实验记录工具等，有各自的数据规则。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**自己写 PyTorch 训练循环**、单卡已经装不下的人。",
          "**拥有多台 Linux GPU 机器**的团队。",
          "**Transformers 或 Lightning 用户**，希望在现有训练器中使用 ZeRO。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "局限与未能核实的内容",
        "items": [
          "**没有图形界面。** 通过代码和 JSON 设置使用。",
          "**已测试的 GPU。** README 称 NVIDIA Pascal、Volta、Ampere、Hopper 以及 AMD MI100、MI200 测试最充分，并未排除其他型号。",
          "**更新很快。** 版本发布频繁，请固定已验证的版本。",
          "**未经测试。** PromptQuorum 没有运行任何代码，速度和显存节省未作评估。"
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
            "工具": "[Axolotl](/zh/power-local-llm/axolotl-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "用 YAML 文件微调，多卡时可调用 DeepSpeed"
          },
          {
            "工具": "[LitGPT](/zh/power-local-llm/litgpt-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "模型代码易读，一套命令行完成训练和部署"
          },
          {
            "工具": "[LLaMA Factory](/zh/power-local-llm/llama-factory-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "用于微调的网页界面和命令行"
          },
          {
            "工具": "[Unsloth](/zh/power-local-llm/unsloth-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache-2.0 / AGPL-3.0 (Studio)",
            "主要区别": "专注微调的桌面应用、Studio 和库"
          }
        ],
        "note": "这些是更上层的工具，均未与 DeepSpeed 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "DeepSpeed 必须用多张 GPU 吗？",
            "a": "不必。入门指南也包含单节点配置；设备越多收益越明显。"
          },
          {
            "q": "出现 \"no kernel image is available\" 怎么办？",
            "a": "[安装页面](https://www.deepspeed.ai/tutorials/advanced-install/)说明这是扩展为另一种显卡编译所致；设置 TORCH_CUDA_ARCH_LIST 后重新编译。"
          },
          {
            "q": "能否避免运行时编译？",
            "a": "可以。安装时设置 DS_BUILD_OPS=1，安装程序会提前编译兼容的扩展。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "DeepSpeed 适合自己编写 PyTorch 训练代码、单张 GPU 已经不够用的人。如果只想微调一个模型，建议从更上层的工具开始。先把编译器和 PyTorch 准备好。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[DeepSpeed 官网](https://www.deepspeed.ai/)",
          "[入门指南](https://www.deepspeed.ai/getting-started/)",
          "[安装说明](https://www.deepspeed.ai/tutorials/advanced-install/)",
          "[代码仓库与 README](https://github.com/deepspeedai/DeepSpeed)",
          "[版本 0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Axolotl](/zh/power-local-llm/axolotl-review) — 用配置文件微调",
          "[LLaMA Factory](/zh/power-local-llm/llama-factory-review) — 用网页界面微调"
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
    "title": "DeepSpeed 설치: CUDA 코드는 첫 실행 때 빌드",
    "seoTitle": "DeepSpeed 설치: CUDA 코드는 첫 실행 때 빌드",
    "intro": "[DeepSpeed](https://www.deepspeed.ai/)는 PyTorch 기반 딥러닝 모델의 분산 학습과 추론을 위한 Apache 2.0 무료 라이브러리입니다. 이 리뷰는 공식 웹사이트, 저장소, 릴리스 노트를 바탕으로 합니다.",
    "metaDescription": "DeepSpeed 리뷰: pip로 설치하지만 CUDA 확장은 처음 사용할 때 빌드됩니다. 미리 준비할 것, Windows에서 빠지는 기능, 대안 도구를 정리했습니다.",
    "twitterDescription": "DeepSpeed는 pip로 설치되지만 CUDA 확장은 첫 사용 시 빌드됩니다. 요구 사항과 대안을 정리했습니다.",
    "audience": "하나 이상의 GPU에서 모델을 학습하고 PyTorch 코드를 작성하는 개발자와 연구자에게 맞습니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "DeepSpeed 리뷰",
    "targetKeywords": [
      "DeepSpeed 리뷰",
      "DeepSpeed 설치",
      "DeepSpeed ZeRO",
      "ds_report",
      "DeepSpeed Windows",
      "분산 학습 라이브러리",
      "DeepSpeed 대안"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**DeepSpeed는 사용자가 관리하는 GPU와 서버에 학습과 추론을 분산하는 PyTorch 라이브러리입니다.** **기본 설정에서 pip는 C++/CUDA 확장을 빌드하지 않고 코드에 필요할 때 컴파일하므로 CUDA 또는 ROCm 컴파일러가 있어야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "pip install만으로 DeepSpeed를 쓸 수 있습니까?",
        "answer": "첫 단계일 뿐입니다. [고급 설치 페이지](https://www.deepspeed.ai/tutorials/advanced-install/)에 따르면 확장은 기본적으로 실행 시점에 컴파일되며 PyTorch를 먼저 설치해야 합니다.",
        "bullets": [
          "DeepSpeed보다 PyTorch를 먼저 설치합니다.",
          "CUDA 또는 ROCm 컴파일러를 준비합니다.",
          "ds_report로 지원되는 확장을 확인합니다."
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
        "label": "DeepSpeed 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "DeepSpeed란 무엇인가요?",
        "anchor": "what-is-deepspeed"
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
            "text": "DeepSpeed는 PyTorch가 여러 GPU에서 큰 모델을 학습하고 실행하도록 돕는 오픈소스 라이브러리입니다."
          },
          {
            "type": "plain-terms",
            "text": "자신의 학습 스크립트에 추가하면 작업과 메모리를 나누어 보유한 하드웨어에 더 큰 모델을 올릴 수 있습니다."
          }
        ],
        "items": [
          "확장: 미리 설치하지 않으면 첫 사용 시 빌드됩니다.",
          "하드웨어: NVIDIA와 AMD GPU. 그 밖의 가속기는 각 제조사가 지원을 기여합니다.",
          "Windows: 많은 기능이 동작하지만 README는 async IO와 GDS를 미지원으로 적고 있습니다.",
          "버전: 0.20.4(2026년 12월 22일), 마지막 코드 갱신은 2026년 12월 25일입니다.",
          "라이선스: Apache 2.0."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 확인한 아래 출처를 바탕으로 합니다. PromptQuorum은 DeepSpeed를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "DeepSpeed 설치 전 확인 사항",
        "content": "**시작하기 전에 컴파일러, PyTorch 버전, 운영체제를 확인하십시오.**",
        "items": [
          "빠른 시작에 나오지 않는 점: [설치 상세](https://www.deepspeed.ai/tutorials/advanced-install/)에 따르면 확장은 실행 시점에 컴파일되어 ~/.cache/torch_extensions/에 저장됩니다.",
          "알려진 제한: [README](https://github.com/deepspeedai/DeepSpeed#windows)는 Windows에서 async IO와 GDS를 미지원으로 적고 소스 빌드 방법을 설명합니다.",
          "주의할 점: [설치 페이지](https://www.deepspeed.ai/tutorials/advanced-install/)는 Python이나 CUDA 버전이 다른 환경이 이 캐시에서 충돌할 수 있다고 경고합니다. TORCH_EXTENSIONS_DIR로 위치를 바꿀 수 있습니다.",
          "대안: 설정 파일이나 웹 화면이 편하다면 [Axolotl](/ko/power-local-llm/axolotl-review) 또는 [LLaMA Factory](/ko/power-local-llm/llama-factory-review).",
          "이 페이지가 더하는 내용: 설치 함정, 플랫폼별 차이, 릴리스 현황을 한곳에 모았습니다."
        ],
        "note": "확인일: 2026년 12월 25일. PromptQuorum은 DeepSpeed를 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-deepspeed",
        "title": "DeepSpeed란 무엇인가요?",
        "content": [
          "**DeepSpeed는 PyTorch 모델을 엔진으로 감싸 데이터 병렬, 혼합 정밀도, 메모리 오프로딩을 처리합니다.** 프로젝트는 ZeRO, ZeRO-Offload, ZeRO-Infinity, 3D 병렬, 전문가 혼합 지원을 설명합니다.",
          "직접 작성한 코드에서 쓰거나 Hugging Face Transformers와 Accelerate, PyTorch Lightning 연동을 이용합니다. 설정은 JSON 파일에 담습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**DeepSpeed는 무료 Python 라이브러리입니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "설치",
            "내용": "PyTorch 설치 후 `pip install deepspeed`([시작 가이드](https://www.deepspeed.ai/getting-started/) 참고). Windows: build_win.bat로 wheel 빌드"
          },
          {
            "항목": "웹사이트",
            "내용": "[deepspeed.ai](https://www.deepspeed.ai/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[deepspeedai/DeepSpeed](https://github.com/deepspeedai/DeepSpeed), Apache-2.0"
          },
          {
            "항목": "버전",
            "내용": "[0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4), 2026년 12월 22일"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 25일(코드 커밋)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "프로젝트 사이트에서 개인정보 처리방침을 찾지 못했습니다"
          }
        ],
        "note": "`ds_report`는 현재 컴퓨터와 호환되는 확장을 보여 주는 환경 보고서를 출력합니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "items": [
          "**메모리.** ZeRO는 학습 상태를 GPU 간에 나누고, 오프로드 방식은 CPU 메모리나 NVMe로 옮깁니다.",
          "**추론.** 자동 텐서 병렬이 Hugging Face 모델을 여러 GPU에 분할합니다.",
          "**체크포인트.** 범용 체크포인트는 다른 병렬 배치용으로 변환합니다.",
          "**가속기.** 제조사가 기여한 지원에는 Intel, Huawei Ascend 등이 포함됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**DeepSpeed는 실행한 컴퓨터에서 사용자의 학습 프로세스 안에서 동작하는 라이브러리입니다.** 확인한 출처에는 데이터가 반드시 거쳐야 하는 DeepSpeed 호스팅 서비스가 설명되어 있지 않습니다.",
          "deepspeed.ai에서 개인정보 처리방침을 찾지 못했고 네트워크 트래픽은 조사하지 않았습니다. 실험 추적기처럼 추가하는 연동 도구에는 각자의 데이터 규정이 있습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "누구에게 적합한가",
        "items": [
          "**PyTorch 학습 루프를 직접 작성**하는데 GPU 한 장에 담기지 않는 분.",
          "**Linux GPU 서버를 여러 대** 가진 팀.",
          "**Transformers나 Lightning 사용자**로 기존 트레이너에서 ZeRO를 쓰려는 분."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 확인하지 못한 사항",
        "items": [
          "**그래픽 앱이 없습니다.** 코드와 JSON 설정으로 작업합니다.",
          "**검증된 GPU.** README는 NVIDIA Pascal, Volta, Ampere, Hopper와 AMD MI100, MI200을 가장 많이 검증한 대상으로 적으며 다른 카드를 배제하지는 않습니다.",
          "**빠른 변화.** 릴리스가 잦으므로 검증한 버전을 고정하십시오.",
          "**미테스트.** PromptQuorum은 아무것도 실행하지 않았으며 속도와 메모리 절감은 평가하지 않았습니다."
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
            "도구": "[Axolotl](/ko/power-local-llm/axolotl-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "YAML 파일로 미세 조정하며 여러 GPU에서는 DeepSpeed를 사용할 수 있음"
          },
          {
            "도구": "[LitGPT](/ko/power-local-llm/litgpt-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "읽기 쉬운 모델 코드와 학습·서빙용 명령줄 하나"
          },
          {
            "도구": "[LLaMA Factory](/ko/power-local-llm/llama-factory-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "미세 조정용 웹 화면과 명령줄"
          },
          {
            "도구": "[Unsloth](/ko/power-local-llm/unsloth-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache-2.0 / AGPL-3.0 (Studio)",
            "주요 차이": "미세 조정 중심의 데스크톱 앱, Studio, 라이브러리"
          }
        ],
        "note": "모두 더 상위 수준의 도구이며 DeepSpeed와 비교 테스트한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "DeepSpeed에는 GPU가 여러 개 필요합니까?",
            "a": "아닙니다. 시작 가이드는 단일 노드 구성도 다룹니다. 장치가 많을수록 이점이 커집니다."
          },
          {
            "q": "\"no kernel image is available\" 오류가 나면?",
            "a": "[설치 페이지](https://www.deepspeed.ai/tutorials/advanced-install/)에 따르면 CUDA 확장이 다른 카드용으로 빌드된 것입니다. TORCH_CUDA_ARCH_LIST를 지정하고 다시 빌드하십시오."
          },
          {
            "q": "실행 중 컴파일을 피할 수 있습니까?",
            "a": "예. 설치할 때 DS_BUILD_OPS=1을 지정하면 호환되는 확장을 미리 빌드합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "DeepSpeed는 PyTorch 학습 코드를 직접 작성하고 GPU 한 장으로는 부족해진 분에게 적합합니다. 모델 미세 조정만 원한다면 더 상위 수준의 도구부터 시작하십시오. 컴파일러와 PyTorch를 먼저 준비하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[DeepSpeed 웹사이트](https://www.deepspeed.ai/)",
          "[시작 가이드](https://www.deepspeed.ai/getting-started/)",
          "[설치 상세](https://www.deepspeed.ai/tutorials/advanced-install/)",
          "[저장소와 README](https://github.com/deepspeedai/DeepSpeed)",
          "[릴리스 0.20.4](https://github.com/deepspeedai/DeepSpeed/releases/tag/v0.20.4)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Axolotl](/ko/power-local-llm/axolotl-review) — 설정 파일로 미세 조정",
          "[LLaMA Factory](/ko/power-local-llm/llama-factory-review) — 웹 화면으로 미세 조정"
        ]
      }
    }
  },
}
