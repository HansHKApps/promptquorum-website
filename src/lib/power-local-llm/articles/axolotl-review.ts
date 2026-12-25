// Axolotl review
// Slug: axolotl-review
// Sources read 2026-12-25 (no hands-on testing): https://docs.axolotl.ai, https://docs.axolotl.ai/docs/installation.html, https://docs.axolotl.ai/docs/telemetry.html, https://docs.axolotl.ai/docs/airgapped.html, https://github.com/axolotl-ai-cloud/axolotl, https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0
// No pictures (owner rule 2026-12-25).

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
    "originalSource": "https://docs.axolotl.ai",
    "nugget": {
      "angle": "telemetry is enabled by default",
      "fact": "The telemetry page says data collection is on by default and describes the opt-out variables AXOLOTL_DO_NOT_TRACK and DO_NOT_TRACK.",
      "sourceUrl": "https://docs.axolotl.ai/docs/telemetry.html",
      "readDate": "2026-12-25"
    },
    "theme": "Productivity & Knowledge Tools",
    "title": "Axolotl Docs: Telemetry Is On by Default, How to Opt Out",
    "seoTitle": "Axolotl Docs: Telemetry Is On by Default, How to Opt Out",
    "intro": "[Axolotl](https://docs.axolotl.ai) is a free, Apache-2.0 tool for fine-tuning and post-training language models on your own GPUs, driven by a YAML configuration file. This review is based on the official documentation, the repository and the release notes.",
    "metaDescription": "Axolotl review: open-source fine-tuning from a YAML file. Telemetry is on by default. How to switch it off, what GPU you need and where limits are.",
    "twitterDescription": "Axolotl fine-tunes models from a YAML file. Its telemetry is on by default: here is the opt-out, plus GPU needs and limits.",
    "audience": "Developers and researchers who train or adapt open models on their own NVIDIA or AMD hardware.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "axolotl review",
    "targetKeywords": [
      "axolotl review",
      "axolotl fine-tuning",
      "axolotl telemetry opt out",
      "axolotl install",
      "axolotl lora qlora",
      "local llm fine-tuning",
      "axolotl gguf export"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Axolotl is a configuration-driven fine-tuning tool that runs on your own GPU machines.** **Its documentation says telemetry is enabled by default; setting AXOLOTL_DO_NOT_TRACK=1 or DO_NOT_TRACK=1 turns it off.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Axolotl run on my own hardware?",
        "answer": "Yes. The [documentation](https://docs.axolotl.ai/docs/installation.html) describes local installation, and an [air-gapped guide](https://docs.axolotl.ai/docs/airgapped.html) covers machines without internet access. Usage telemetry stays on until you switch it off.",
        "bullets": [
          "Needs an NVIDIA or AMD GPU for the documented setups.",
          "Trains from a single YAML file.",
          "Exports GGUF files for llama.cpp and Ollama."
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
        "label": "Before You Install Axolotl",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Axolotl?",
        "anchor": "what-is-axolotl"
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
            "text": "Axolotl is an open-source tool that fine-tunes language models according to a YAML configuration file."
          },
          {
            "type": "plain-terms",
            "text": "You describe the model, the data and the training method in a text file, and the tool runs the training on your graphics card."
          }
        ],
        "items": [
          "Telemetry: on by default; opt out with an environment variable.",
          "Methods: full fine-tuning, LoRA, QLoRA, preference tuning and reinforcement methods.",
          "Hardware: NVIDIA (Ampere or newer for bf16) or AMD GPU per the requirements.",
          "Version: 0.22.0 of 14 December 2026; last code update 23 December 2026.",
          "License: Apache-2.0; Python 3.12 or newer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the sources listed below, read on 25 December 2026. PromptQuorum has not installed or tested Axolotl."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Axolotl",
        "content": "**Check the telemetry setting, the GPU requirement and the platform before you start.**",
        "items": [
          "What a quick start does not show: the [telemetry page](https://docs.axolotl.ai/docs/telemetry.html) says collection is on unless you opt out, and that start-up pauses for 10 seconds until the choice is set explicitly.",
          "Known limit: the [installation page](https://docs.axolotl.ai/docs/installation.html) names NVIDIA or AMD GPUs; Windows users are pointed to WSL2 or Docker.",
          "Be careful: set AXOLOTL_DO_NOT_TRACK=1 before the first run if no usage data should leave the machine.",
          "Alternatives: [LLaMA Factory](/power-local-llm/llama-factory-review) for a web interface, or [H2O LLM Studio](/power-local-llm/h2o-llm-studio-review) for a no-code app.",
          "What this page adds: the opt-out, hardware needs and release notes in one place."
        ],
        "note": "Read on 25 December 2026. PromptQuorum has not installed or tested Axolotl."
      },
      "overview": {
        "id": "what-is-axolotl",
        "title": "What Is Axolotl?",
        "content": [
          "**Axolotl wraps the steps of adapting a model into one configuration file.** The documentation lists full fine-tuning, LoRA, QLoRA, GPTQ, QAT, DPO, IPO, KTO, ORPO, GRPO and reward modelling, along with multimodal models.",
          "Training data can come from local files, Hugging Face or cloud storage. For larger jobs it documents multi-GPU training with FSDP2 or DeepSpeed and runs across several machines."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Axolotl is a free Python library and command-line tool; the maker also publishes Docker images.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Install",
            "Details": "`uv pip install axolotl[deepspeed]` after PyTorch, or Docker (see [installation](https://docs.axolotl.ai/docs/installation.html))"
          },
          {
            "Item": "Website",
            "Details": "[docs.axolotl.ai](https://docs.axolotl.ai)"
          },
          {
            "Item": "Source code",
            "Details": "[axolotl-ai-cloud/axolotl](https://github.com/axolotl-ai-cloud/axolotl), Apache-2.0"
          },
          {
            "Item": "Version",
            "Details": "[0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0), 14 December 2026"
          },
          {
            "Item": "Last update",
            "Details": "23 December 2026 (code commit)"
          },
          {
            "Item": "Privacy policy",
            "Details": "No privacy policy found on axolotl.ai"
          }
        ],
        "note": "The documented Docker start is `docker run --gpus '\"all\"' --ipc=host --rm -it axolotlai/axolotl:main-latest`."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "items": [
          "**Configuration.** One YAML file describes model, data and method.",
          "**Export.** `axolotl export` writes GGUF files for llama.cpp and Ollama.",
          "**Memory.** The documentation describes quantization of expert layers in mixture-of-experts models to reduce VRAM use.",
          "**Scale.** Multi-GPU and multi-node training are documented."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Training runs on your hardware, but usage telemetry is sent unless you turn it off.** According to the maker it covers system and hardware information, run metrics, listed model usage and sanitized errors, and contains no personal data.",
          "Data collection uses PostHog. The [air-gapped guide](https://docs.axolotl.ai/docs/airgapped.html) describes preparing model files in advance for offline machines."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers with a suitable GPU** who want repeatable training runs from a config file.",
          "**Teams that train on several GPUs** or machines.",
          "**Users of llama.cpp or Ollama** who want to export a tuned model as GGUF."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and What We Could Not Verify",
        "items": [
          "**No graphical app.** The documented workflow is the command line and YAML.",
          "**Apple computers.** A source install is listed for macOS, but the hardware requirements name no Apple GPU.",
          "**Changing defaults.** Release 0.22.0 changes a default loss in asynchronous GRPO, so loss curves differ from earlier runs.",
          "**No testing.** PromptQuorum did not train anything; speed and memory use are not assessed."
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
            "App": "[LLaMA Factory](/power-local-llm/llama-factory-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "Apache-2.0",
            "Key difference": "Web interface and command line for fine-tuning many models"
          },
          {
            "App": "[H2O LLM Studio](/power-local-llm/h2o-llm-studio-review)",
            "Platforms": "Linux / Windows (WSL2) / Docker",
            "License": "Apache-2.0",
            "Key difference": "No-code web app; its setup guide asks for 128 GB of system RAM"
          },
          {
            "App": "[Kiln](/power-local-llm/kiln-review)",
            "Platforms": "macOS / Windows / Linux",
            "License": "MIT + desktop EULA",
            "Key difference": "Evals, synthetic data and fine-tuning in a desktop app"
          }
        ],
        "note": "The tools differ in scope; none was tested against Axolotl."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Axolotl free?",
            "a": "Yes, it is open source under Apache-2.0. Hardware or rented GPU time is your own cost."
          },
          {
            "q": "How do I turn off telemetry?",
            "a": "Set AXOLOTL_DO_NOT_TRACK=1 or DO_NOT_TRACK=1, as described on the [telemetry page](https://docs.axolotl.ai/docs/telemetry.html)."
          },
          {
            "q": "Which new models does release 0.22.0 add?",
            "a": "The [release notes](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0) name support for Mistral Large 4, Qwen4 and Cohere Transcribe, and add Intel GPU support."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Axolotl suits people who want configuration-driven fine-tuning on their own GPUs and are comfortable on the command line. Decide about telemetry before the first run, and check the installation page for your GPU."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Axolotl documentation](https://docs.axolotl.ai)",
          "[Installation](https://docs.axolotl.ai/docs/installation.html)",
          "[Telemetry](https://docs.axolotl.ai/docs/telemetry.html)",
          "[Air-gapped setup](https://docs.axolotl.ai/docs/airgapped.html)",
          "[Repository and README](https://github.com/axolotl-ai-cloud/axolotl)",
          "[Release 0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LLaMA Factory Review](/power-local-llm/llama-factory-review) — fine-tuning with a web interface",
          "[H2O LLM Studio Review](/power-local-llm/h2o-llm-studio-review) — no-code fine-tuning",
          "[Kiln Review](/power-local-llm/kiln-review) — evals and fine-tuning in a desktop app",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "Axolotl Docs: Telemetry Is On by Default, How to Opt Out",
      "description": "Axolotl review: open-source fine-tuning from a YAML file. Telemetry is on by default. How to switch it off, what GPU you need and where limits are.",
      "url": "https://www.promptquorum.com/power-local-llm/axolotl-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Axolotl",
          "url": "https://docs.axolotl.ai"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/axolotl-review"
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
          "name": "Axolotl Review",
          "item": "https://www.promptquorum.com/power-local-llm/axolotl-review"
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
    "theme": "Productivity & Knowledge Tools",
    "title": "Axolotl-Doku: Telemetrie ab Werk an, so geht sie aus",
    "seoTitle": "Axolotl-Doku: Telemetrie ab Werk an, so geht sie aus",
    "intro": "[Axolotl](https://docs.axolotl.ai) ist ein kostenloses Werkzeug unter Apache 2.0 für das Fine-Tuning und Nachtraining von Sprachmodellen auf eigenen GPUs, gesteuert über eine YAML-Datei. Grundlage dieser Rezension sind die offizielle Dokumentation, das Repository und die Release Notes.",
    "metaDescription": "Axolotl-Rezension: Open-Source-Fine-Tuning per YAML-Datei. Telemetrie ist ab Werk aktiv. So schalten Sie sie ab, dazu GPU-Bedarf und Grenzen.",
    "twitterDescription": "Axolotl trainiert Modelle per YAML-Datei nach. Telemetrie ist ab Werk aktiv: so schalten Sie sie ab, dazu GPU-Bedarf und Grenzen.",
    "audience": "Für Entwickler und Forschende, die offene Modelle auf eigener NVIDIA- oder AMD-Hardware anpassen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Axolotl Rezension",
    "targetKeywords": [
      "Axolotl Rezension",
      "Axolotl Fine-Tuning",
      "Axolotl Telemetrie abschalten",
      "Axolotl installieren",
      "Axolotl LoRA QLoRA",
      "lokales LLM Fine-Tuning",
      "Axolotl GGUF Export"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Axolotl ist ein konfigurationsgesteuertes Fine-Tuning-Werkzeug, das auf Ihren eigenen GPU-Rechnern läuft.** **Laut Dokumentation ist Telemetrie standardmäßig aktiv; AXOLOTL_DO_NOT_TRACK=1 oder DO_NOT_TRACK=1 schaltet sie ab.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Axolotl auf eigener Hardware?",
        "answer": "Ja. Die [Dokumentation](https://docs.axolotl.ai/docs/installation.html) beschreibt die lokale Installation, ein [Leitfaden für abgeschottete Systeme](https://docs.axolotl.ai/docs/airgapped.html) Rechner ohne Internet. Die Nutzungstelemetrie bleibt an, bis Sie sie abschalten.",
        "bullets": [
          "Die dokumentierten Setups brauchen eine NVIDIA- oder AMD-GPU.",
          "Das Training wird in einer einzigen YAML-Datei beschrieben.",
          "Exportiert GGUF-Dateien für llama.cpp und Ollama."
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
        "label": "Bevor Sie Axolotl installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Axolotl?",
        "anchor": "what-is-axolotl"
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
        "label": "Für wen es sich eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und Ungeprüftes",
        "anchor": "limits"
      },
      {
        "label": "Mitbewerber und Alternativen",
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
            "text": "Axolotl ist ein Open-Source-Werkzeug, das Sprachmodelle nach Vorgaben einer YAML-Konfiguration nachtrainiert."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben Modell, Daten und Trainingsmethode in einer Textdatei, das Werkzeug trainiert dann auf Ihrer Grafikkarte."
          }
        ],
        "items": [
          "Telemetrie: ab Werk an; Abschalten per Umgebungsvariable.",
          "Methoden: vollständiges Fine-Tuning, LoRA, QLoRA, Präferenztraining und Reinforcement-Verfahren.",
          "Hardware: laut Anforderungen NVIDIA (Ampere oder neuer für bf16) oder AMD.",
          "Version: 0.22.0 vom 14. Dezember 2026; letzte Code-Änderung am 23. Dezember 2026.",
          "Lizenz: Apache 2.0; Python 3.12 oder neuer."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf den unten genannten Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat Axolotl nicht installiert oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Axolotl installieren",
        "content": "**Prüfen Sie vor dem Start die Telemetrie-Einstellung, die GPU-Anforderung und die Plattform.**",
        "items": [
          "Was der Schnellstart nicht zeigt: Laut [Telemetrieseite](https://docs.axolotl.ai/docs/telemetry.html) wird erfasst, solange Sie nicht widersprechen, und der Start pausiert 10 Sekunden, bis die Wahl ausdrücklich gesetzt ist.",
          "Bekannte Grenze: Die [Installationsseite](https://docs.axolotl.ai/docs/installation.html) nennt NVIDIA- oder AMD-GPUs; unter Windows werden WSL2 oder Docker empfohlen.",
          "Vorsicht: Setzen Sie vor dem ersten Lauf AXOLOTL_DO_NOT_TRACK=1, wenn keine Nutzungsdaten den Rechner verlassen sollen.",
          "Alternativen: [LLaMA Factory](/de/power-local-llm/llama-factory-review) mit Weboberfläche oder [H2O LLM Studio](/de/power-local-llm/h2o-llm-studio-review) ohne Programmieren.",
          "Was diese Seite ergänzt: Abschalten der Telemetrie, Hardwarebedarf und Release Notes an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026. PromptQuorum hat Axolotl nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-axolotl",
        "title": "Was ist Axolotl?",
        "content": [
          "**Axolotl fasst die Schritte einer Modellanpassung in einer Konfigurationsdatei zusammen.** Die Dokumentation nennt vollständiges Fine-Tuning, LoRA, QLoRA, GPTQ, QAT, DPO, IPO, KTO, ORPO, GRPO und Reward-Modellierung sowie multimodale Modelle.",
          "Trainingsdaten können aus lokalen Dateien, von Hugging Face oder aus Cloud-Speichern kommen. Für große Läufe sind Multi-GPU-Training mit FSDP2 oder DeepSpeed und mehrere Rechner dokumentiert."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**Axolotl ist eine kostenlose Python-Bibliothek mit Kommandozeile; der Anbieter stellt auch Docker-Images bereit.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Installation",
            "Angaben": "`uv pip install axolotl[deepspeed]` nach PyTorch oder Docker (siehe [Installation](https://docs.axolotl.ai/docs/installation.html))"
          },
          {
            "Punkt": "Website",
            "Angaben": "[docs.axolotl.ai](https://docs.axolotl.ai)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[axolotl-ai-cloud/axolotl](https://github.com/axolotl-ai-cloud/axolotl), Apache 2.0"
          },
          {
            "Punkt": "Version",
            "Angaben": "[0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0), 14. Dezember 2026"
          },
          {
            "Punkt": "Letztes Update",
            "Angaben": "23. Dezember 2026 (Code-Commit)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "Auf axolotl.ai keine Datenschutzerklärung gefunden"
          }
        ],
        "note": "Der dokumentierte Docker-Start lautet `docker run --gpus '\"all\"' --ipc=host --rm -it axolotlai/axolotl:main-latest`."
      },
      "features": {
        "id": "key-features",
        "title": "Von den Quellen belegte Funktionen",
        "items": [
          "**Konfiguration.** Eine YAML-Datei beschreibt Modell, Daten und Methode.",
          "**Export.** `axolotl export` schreibt GGUF-Dateien für llama.cpp und Ollama.",
          "**Speicher.** Die Dokumentation beschreibt die Quantisierung der Experten-Schichten bei Mixture-of-Experts-Modellen, um VRAM zu sparen.",
          "**Skalierung.** Training auf mehreren GPUs und Rechnern ist dokumentiert."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Das Training läuft auf Ihrer Hardware, Nutzungstelemetrie wird jedoch gesendet, solange Sie sie nicht abschalten.** Laut Anbieter umfasst sie System- und Hardwaredaten, Laufkennzahlen, gelistete Modellnutzung und bereinigte Fehler, aber keine personenbezogenen Daten.",
          "Die Erfassung läuft über PostHog. Der [Leitfaden für abgeschottete Systeme](https://docs.axolotl.ai/docs/airgapped.html) beschreibt, wie man Modelldateien vorab bereitstellt."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Entwickler mit passender GPU,** die wiederholbare Trainingsläufe aus einer Datei wollen.",
          "**Teams mit mehreren GPUs** oder Rechnern.",
          "**Nutzer von llama.cpp oder Ollama,** die ein angepasstes Modell als GGUF exportieren."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und Ungeprüftes",
        "items": [
          "**Keine grafische App.** Dokumentiert sind Kommandozeile und YAML.",
          "**Apple-Rechner.** Für macOS gibt es eine Quellinstallation, die Hardwareanforderungen nennen aber keine Apple-GPU.",
          "**Geänderte Vorgaben.** Version 0.22.0 ändert bei asynchronem GRPO den Standard-Loss, Kurven weichen von früheren Läufen ab.",
          "**Keine Tests.** PromptQuorum hat nichts trainiert; Tempo und Speicherbedarf bleiben offen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Mitbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[LLaMA Factory](/de/power-local-llm/llama-factory-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Weboberfläche und Kommandozeile für Fine-Tuning vieler Modelle"
          },
          {
            "App": "[H2O LLM Studio](/de/power-local-llm/h2o-llm-studio-review)",
            "Plattformen": "Linux / Windows (WSL2) / Docker",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Web-App ohne Programmieren; die Anleitung verlangt 128 GB Arbeitsspeicher"
          },
          {
            "App": "[Kiln](/de/power-local-llm/kiln-review)",
            "Plattformen": "macOS / Windows / Linux",
            "Lizenz": "MIT + desktop EULA",
            "Wichtigster Unterschied": "Evals, synthetische Daten und Fine-Tuning in einer Desktop-App"
          }
        ],
        "note": "Die Werkzeuge haben unterschiedlichen Umfang; keines wurde gegen Axolotl getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Axolotl kostenlos?",
            "a": "Ja, Open Source unter Apache 2.0. Hardware oder gemietete GPU-Zeit zahlen Sie selbst."
          },
          {
            "q": "Wie schalte ich die Telemetrie ab?",
            "a": "Setzen Sie AXOLOTL_DO_NOT_TRACK=1 oder DO_NOT_TRACK=1, wie auf der [Telemetrieseite](https://docs.axolotl.ai/docs/telemetry.html) beschrieben."
          },
          {
            "q": "Was bringt Version 0.22.0?",
            "a": "Die [Release Notes](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0) nennen Unterstützung für Mistral Large 4, Qwen4 und Cohere Transcribe sowie Intel-GPUs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Axolotl passt zu Anwendern, die Fine-Tuning per Konfiguration auf eigenen GPUs wollen und mit der Kommandozeile zurechtkommen. Entscheiden Sie vor dem ersten Lauf über die Telemetrie und prüfen Sie die Installationsseite für Ihre GPU."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Axolotl-Dokumentation](https://docs.axolotl.ai)",
          "[Installation](https://docs.axolotl.ai/docs/installation.html)",
          "[Telemetrie](https://docs.axolotl.ai/docs/telemetry.html)",
          "[Abgeschottete Umgebung](https://docs.axolotl.ai/docs/airgapped.html)",
          "[Repository und README](https://github.com/axolotl-ai-cloud/axolotl)",
          "[Release 0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[LLaMA Factory Rezension](/de/power-local-llm/llama-factory-review) — Fine-Tuning mit Weboberfläche",
          "[H2O LLM Studio Rezension](/de/power-local-llm/h2o-llm-studio-review) — Fine-Tuning ohne Programmieren",
          "[Kiln Rezension](/de/power-local-llm/kiln-review) — Evals und Fine-Tuning in einer Desktop-App",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge"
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
    "title": "Axolotl, según su doc: telemetría activa; cómo quitarla",
    "seoTitle": "Axolotl, según su doc: telemetría activa; cómo quitarla",
    "intro": "[Axolotl](https://docs.axolotl.ai) es una herramienta gratuita con licencia Apache 2.0 para ajustar y postentrenar modelos de lenguaje en tus propias GPU, a partir de un archivo YAML. Este análisis se basa en la documentación oficial, el repositorio y las notas de versión.",
    "metaDescription": "Axolotl, análisis: fine-tuning abierto desde un YAML. La telemetría viene activada. Cómo desactivarla, qué GPU necesitas y dónde están sus límites.",
    "twitterDescription": "Axolotl ajusta modelos desde un YAML. La telemetría viene activada: así se desactiva, con requisitos de GPU y límites.",
    "audience": "Desarrolladores e investigadores que adaptan modelos abiertos en su propio hardware NVIDIA o AMD.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Axolotl análisis",
    "targetKeywords": [
      "Axolotl análisis",
      "Axolotl fine-tuning",
      "desactivar telemetría Axolotl",
      "instalar Axolotl",
      "Axolotl LoRA QLoRA",
      "fine-tuning LLM local",
      "Axolotl exportar GGUF"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Axolotl es una herramienta de fine-tuning basada en configuración que corre en tus propios equipos con GPU.** **Su documentación dice que la telemetría viene activada; AXOLOTL_DO_NOT_TRACK=1 o DO_NOT_TRACK=1 la desactiva.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Axolotl funciona en mi propio hardware?",
        "answer": "Sí. La [documentación](https://docs.axolotl.ai/docs/installation.html) describe la instalación local y una [guía sin conexión](https://docs.axolotl.ai/docs/airgapped.html) cubre equipos aislados. La telemetría de uso sigue activa hasta que la desactives.",
        "bullets": [
          "Las configuraciones documentadas requieren GPU NVIDIA o AMD.",
          "El entrenamiento se define en un único YAML.",
          "Exporta archivos GGUF para llama.cpp y Ollama."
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
        "label": "Antes de instalar Axolotl",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Axolotl?",
        "anchor": "what-is-axolotl"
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
            "text": "Axolotl es una herramienta de código abierto que ajusta modelos de lenguaje según un archivo de configuración YAML."
          },
          {
            "type": "plain-terms",
            "text": "Describes el modelo, los datos y el método en un archivo de texto, y la herramienta entrena en tu tarjeta gráfica."
          }
        ],
        "items": [
          "Telemetría: activada por defecto; se apaga con una variable de entorno.",
          "Métodos: fine-tuning completo, LoRA, QLoRA, ajuste por preferencias y métodos de refuerzo.",
          "Hardware: GPU NVIDIA (Ampere o superior para bf16) o AMD según los requisitos.",
          "Versión: 0.22.0 del 14 de diciembre de 2026; último cambio de código el 23 de diciembre de 2026.",
          "Licencia: Apache 2.0; Python 3.12 o posterior."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en las fuentes que se citan abajo, consultadas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Axolotl."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Axolotl",
        "content": "**Antes de empezar revisa la telemetría, la GPU necesaria y la plataforma.**",
        "items": [
          "Lo que el inicio rápido no muestra: La [página de telemetría](https://docs.axolotl.ai/docs/telemetry.html) indica que se recoge salvo que la desactives, y que el arranque espera 10 segundos hasta que la elección sea explícita.",
          "Límite conocido: La [página de instalación](https://docs.axolotl.ai/docs/installation.html) pide GPU NVIDIA o AMD; en Windows remite a WSL2 o Docker.",
          "Ten cuidado: Define AXOLOTL_DO_NOT_TRACK=1 antes de la primera ejecución si no quieres que salgan datos de uso.",
          "Alternativas: [LLaMA Factory](/es/power-local-llm/llama-factory-review) con interfaz web o [H2O LLM Studio](/es/power-local-llm/h2o-llm-studio-review) sin código.",
          "Lo que aporta esta página: Desactivación, requisitos de hardware y notas de versión en un solo lugar."
        ],
        "note": "Consultado el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Axolotl."
      },
      "overview": {
        "id": "what-is-axolotl",
        "title": "¿Qué es Axolotl?",
        "content": [
          "**Axolotl reúne los pasos de adaptar un modelo en un archivo de configuración.** La documentación cita fine-tuning completo, LoRA, QLoRA, GPTQ, QAT, DPO, IPO, KTO, ORPO, GRPO y modelos de recompensa, además de modelos multimodales.",
          "Los datos pueden venir de archivos locales, Hugging Face o almacenamiento en la nube. Para trabajos grandes documenta entrenamiento multi-GPU con FSDP2 o DeepSpeed y en varias máquinas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Axolotl es una biblioteca de Python gratuita con línea de comandos; el autor también publica imágenes Docker.**"
        ],
        "columns": [
          "Elemento",
          "Detalle"
        ],
        "rows": [
          {
            "Elemento": "Instalación",
            "Detalle": "`uv pip install axolotl[deepspeed]` tras PyTorch, o Docker (ver [instalación](https://docs.axolotl.ai/docs/installation.html))"
          },
          {
            "Elemento": "Sitio web",
            "Detalle": "[docs.axolotl.ai](https://docs.axolotl.ai)"
          },
          {
            "Elemento": "Código fuente",
            "Detalle": "[axolotl-ai-cloud/axolotl](https://github.com/axolotl-ai-cloud/axolotl), Apache 2.0"
          },
          {
            "Elemento": "Versión",
            "Detalle": "[0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0), 14 de diciembre de 2026"
          },
          {
            "Elemento": "Última actualización",
            "Detalle": "23 de diciembre de 2026 (commit de código)"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalle": "No encontramos política de privacidad en axolotl.ai"
          }
        ],
        "note": "El arranque documentado con Docker es `docker run --gpus '\"all\"' --ipc=host --rm -it axolotlai/axolotl:main-latest`."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "items": [
          "**Configuración.** Un YAML describe modelo, datos y método.",
          "**Exportación.** `axolotl export` genera GGUF para llama.cpp y Ollama.",
          "**Memoria.** La documentación describe la cuantización de capas expertas en modelos mixture-of-experts para usar menos VRAM.",
          "**Escala.** Está documentado el entrenamiento en varias GPU y varias máquinas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El entrenamiento corre en tu hardware, pero la telemetría de uso se envía salvo que la desactives.** Según el autor incluye datos del sistema y hardware, métricas de ejecución, uso de modelos de una lista y errores depurados, sin datos personales.",
          "La recogida usa PostHog. La [guía sin conexión](https://docs.axolotl.ai/docs/airgapped.html) explica cómo preparar antes los archivos de modelo."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores con una GPU adecuada** que quieren entrenamientos repetibles desde un archivo.",
          "**Equipos con varias GPU** o máquinas.",
          "**Usuarios de llama.cpp u Ollama** que quieren exportar el modelo ajustado a GGUF."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y lo que no pudimos verificar",
        "items": [
          "**Sin aplicación gráfica.** Lo documentado es terminal y YAML.",
          "**Equipos Apple.** Hay instalación desde código para macOS, pero los requisitos no nombran GPU de Apple.",
          "**Cambios de valores por defecto.** La 0.22.0 cambia la pérdida por defecto en GRPO asíncrono y las curvas difieren.",
          "**Sin pruebas.** PromptQuorum no entrenó nada; no valoramos velocidad ni memoria."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[LLaMA Factory](/es/power-local-llm/llama-factory-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Interfaz web y terminal para ajustar muchos modelos"
          },
          {
            "App": "[H2O LLM Studio](/es/power-local-llm/h2o-llm-studio-review)",
            "Plataformas": "Linux / Windows (WSL2) / Docker",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Aplicación web sin código; su guía pide 128 GB de RAM"
          },
          {
            "App": "[Kiln](/es/power-local-llm/kiln-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licencia": "MIT + desktop EULA",
            "Diferencia principal": "Evaluaciones, datos sintéticos y fine-tuning en una app de escritorio"
          }
        ],
        "note": "Su alcance es distinto; ninguna se probó frente a Axolotl."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Axolotl es gratis?",
            "a": "Sí, es de código abierto con Apache 2.0. El hardware o las GPU alquiladas corren por tu cuenta."
          },
          {
            "q": "¿Cómo desactivo la telemetría?",
            "a": "Define AXOLOTL_DO_NOT_TRACK=1 o DO_NOT_TRACK=1, como explica la [página de telemetría](https://docs.axolotl.ai/docs/telemetry.html)."
          },
          {
            "q": "¿Qué añade la versión 0.22.0?",
            "a": "Las [notas de versión](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0) citan Mistral Large 4, Qwen4 y Cohere Transcribe, además de GPU de Intel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Axolotl encaja con quien quiere fine-tuning por configuración en sus propias GPU y se maneja en la terminal. Decide sobre la telemetría antes de la primera ejecución y revisa la página de instalación para tu GPU."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Documentación de Axolotl](https://docs.axolotl.ai)",
          "[Instalación](https://docs.axolotl.ai/docs/installation.html)",
          "[Telemetría](https://docs.axolotl.ai/docs/telemetry.html)",
          "[Entorno sin conexión](https://docs.axolotl.ai/docs/airgapped.html)",
          "[Repositorio y README](https://github.com/axolotl-ai-cloud/axolotl)",
          "[Versión 0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LLaMA Factory análisis](/es/power-local-llm/llama-factory-review) — fine-tuning con interfaz web",
          "[H2O LLM Studio análisis](/es/power-local-llm/h2o-llm-studio-review) — fine-tuning sin código",
          "[Kiln análisis](/es/power-local-llm/kiln-review) — evaluaciones y fine-tuning de escritorio",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local"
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
    "title": "Axolotl, selon sa doc : télémétrie active, à couper",
    "seoTitle": "Axolotl, selon sa doc : télémétrie active, à couper",
    "intro": "[Axolotl](https://docs.axolotl.ai) est un outil gratuit sous Apache 2.0 pour le fine-tuning et le post-entraînement de modèles de langage sur vos propres GPU, piloté par un fichier YAML. Cette analyse repose sur la documentation officielle, le dépôt et les notes de version.",
    "metaDescription": "Axolotl, notre avis : fine-tuning open source via un fichier YAML. La télémétrie est activée par défaut. Comment la couper, GPU requis et limites.",
    "twitterDescription": "Axolotl ajuste des modèles via YAML. La télémétrie est activée par défaut : la désactiver, GPU requis et limites.",
    "audience": "Développeurs et chercheurs qui adaptent des modèles ouverts sur leur matériel NVIDIA ou AMD.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Axolotl avis",
    "targetKeywords": [
      "Axolotl avis",
      "Axolotl fine-tuning",
      "désactiver télémétrie Axolotl",
      "installer Axolotl",
      "Axolotl LoRA QLoRA",
      "fine-tuning LLM local",
      "Axolotl export GGUF"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Axolotl est un outil de fine-tuning piloté par configuration qui tourne sur vos propres machines à GPU.** **Sa documentation indique que la télémétrie est activée par défaut ; AXOLOTL_DO_NOT_TRACK=1 ou DO_NOT_TRACK=1 la désactive.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Axolotl peut-il tourner sur mon matériel ?",
        "answer": "Oui. La [documentation](https://docs.axolotl.ai/docs/installation.html) décrit l’installation locale et un [guide hors ligne](https://docs.axolotl.ai/docs/airgapped.html) couvre les machines isolées. La télémétrie d’usage reste active tant que vous ne la coupez pas.",
        "bullets": [
          "Les configurations documentées demandent un GPU NVIDIA ou AMD.",
          "L’entraînement est décrit dans un seul fichier YAML.",
          "Exporte des fichiers GGUF pour llama.cpp et Ollama."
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
        "label": "Avant d’installer Axolotl",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Axolotl ?",
        "anchor": "what-is-axolotl"
      },
      {
        "label": "Où l’obtenir",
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
        "label": "Pour qui",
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
            "text": "Axolotl est un outil open source qui affine des modèles de langage selon un fichier de configuration YAML."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez le modèle, les données et la méthode dans un fichier texte, et l’outil entraîne sur votre carte graphique."
          }
        ],
        "items": [
          "Télémétrie : activée par défaut ; désactivation par variable d’environnement.",
          "Méthodes : fine-tuning complet, LoRA, QLoRA, apprentissage par préférences et par renforcement.",
          "Matériel : GPU NVIDIA (Ampere ou plus récent pour bf16) ou AMD selon les prérequis.",
          "Version : 0.22.0 du 14 décembre 2026 ; dernière modification du code le 23 décembre 2026.",
          "Licence : Apache 2.0 ; Python 3.12 ou plus récent."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette analyse repose sur les sources citées plus bas, lues le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Axolotl."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Axolotl",
        "content": "**Vérifiez la télémétrie, le GPU requis et la plateforme avant de commencer.**",
        "items": [
          "Ce que le démarrage rapide ne montre pas : La [page télémétrie](https://docs.axolotl.ai/docs/telemetry.html) indique que la collecte a lieu sauf refus, et que le démarrage attend 10 secondes tant que le choix n’est pas explicite.",
          "Limite connue : La [page d’installation](https://docs.axolotl.ai/docs/installation.html) cite des GPU NVIDIA ou AMD ; sous Windows elle renvoie vers WSL2 ou Docker.",
          "Prudence : Définissez AXOLOTL_DO_NOT_TRACK=1 avant le premier lancement si aucune donnée d’usage ne doit sortir.",
          "Alternatives : [LLaMA Factory](/fr/power-local-llm/llama-factory-review) avec interface web, ou [H2O LLM Studio](/fr/power-local-llm/h2o-llm-studio-review) sans code.",
          "Ce que cette page ajoute : Désactivation, besoins matériels et notes de version au même endroit."
        ],
        "note": "Lu le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Axolotl."
      },
      "overview": {
        "id": "what-is-axolotl",
        "title": "Qu’est-ce que Axolotl ?",
        "content": [
          "**Axolotl rassemble les étapes d’adaptation d’un modèle dans un fichier de configuration.** La documentation cite le fine-tuning complet, LoRA, QLoRA, GPTQ, QAT, DPO, IPO, KTO, ORPO, GRPO et la modélisation de récompense, ainsi que les modèles multimodaux.",
          "Les données peuvent venir de fichiers locaux, de Hugging Face ou d’un stockage cloud. Pour les gros travaux, l’entraînement multi-GPU avec FSDP2 ou DeepSpeed et sur plusieurs machines est documenté."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Axolotl est une bibliothèque Python gratuite avec ligne de commande ; l’éditeur publie aussi des images Docker.**"
        ],
        "columns": [
          "Élément",
          "Détail"
        ],
        "rows": [
          {
            "Élément": "Installation",
            "Détail": "`uv pip install axolotl[deepspeed]` après PyTorch, ou Docker (voir [installation](https://docs.axolotl.ai/docs/installation.html))"
          },
          {
            "Élément": "Site web",
            "Détail": "[docs.axolotl.ai](https://docs.axolotl.ai)"
          },
          {
            "Élément": "Code source",
            "Détail": "[axolotl-ai-cloud/axolotl](https://github.com/axolotl-ai-cloud/axolotl), Apache 2.0"
          },
          {
            "Élément": "Version",
            "Détail": "[0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0), 14 décembre 2026"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détail": "23 décembre 2026 (commit de code)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détail": "Aucune politique de confidentialité trouvée sur axolotl.ai"
          }
        ],
        "note": "Le démarrage Docker documenté est `docker run --gpus '\"all\"' --ipc=host --rm -it axolotlai/axolotl:main-latest`."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "items": [
          "**Configuration.** Un fichier YAML décrit modèle, données et méthode.",
          "**Export.** `axolotl export` produit des GGUF pour llama.cpp et Ollama.",
          "**Mémoire.** La documentation décrit la quantification des couches expertes des modèles mixture-of-experts pour réduire la VRAM.",
          "**Montée en charge.** L’entraînement multi-GPU et multi-nœuds est documenté."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**L’entraînement tourne sur votre matériel, mais la télémétrie d’usage est envoyée tant que vous ne la coupez pas.** Selon l’éditeur, elle couvre système et matériel, métriques d’exécution, usage de modèles listés et erreurs nettoyées, sans donnée personnelle.",
          "La collecte passe par PostHog. Le [guide hors ligne](https://docs.axolotl.ai/docs/airgapped.html) explique comment préparer les fichiers de modèle à l’avance."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Développeurs avec un GPU adapté** qui veulent des entraînements reproductibles depuis un fichier.",
          "**Équipes avec plusieurs GPU** ou machines.",
          "**Utilisateurs de llama.cpp ou Ollama** qui veulent exporter le modèle affiné en GGUF."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et points non vérifiés",
        "items": [
          "**Pas d’application graphique.** Le flux documenté est la ligne de commande et le YAML.",
          "**Ordinateurs Apple.** Une installation depuis les sources est listée pour macOS, mais les prérequis ne citent aucun GPU Apple.",
          "**Valeurs par défaut modifiées.** La 0.22.0 change la perte par défaut du GRPO asynchrone ; les courbes diffèrent.",
          "**Aucun essai.** PromptQuorum n’a rien entraîné ; vitesse et mémoire ne sont pas évaluées."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[LLaMA Factory](/fr/power-local-llm/llama-factory-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Interface web et ligne de commande pour affiner de nombreux modèles"
          },
          {
            "Application": "[H2O LLM Studio](/fr/power-local-llm/h2o-llm-studio-review)",
            "Plateformes": "Linux / Windows (WSL2) / Docker",
            "Licence": "Apache-2.0",
            "Différence principale": "Application web sans code ; son guide demande 128 Go de RAM"
          },
          {
            "Application": "[Kiln](/fr/power-local-llm/kiln-review)",
            "Plateformes": "macOS / Windows / Linux",
            "Licence": "MIT + desktop EULA",
            "Différence principale": "Évaluations, données synthétiques et fine-tuning dans une application de bureau"
          }
        ],
        "note": "Leur périmètre diffère ; aucun n’a été testé face à Axolotl."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Axolotl est-il gratuit ?",
            "a": "Oui, open source sous Apache 2.0. Le matériel ou le GPU loué reste à votre charge."
          },
          {
            "q": "Comment désactiver la télémétrie ?",
            "a": "Définissez AXOLOTL_DO_NOT_TRACK=1 ou DO_NOT_TRACK=1, comme indiqué sur la [page télémétrie](https://docs.axolotl.ai/docs/telemetry.html)."
          },
          {
            "q": "Qu’apporte la version 0.22.0 ?",
            "a": "Les [notes de version](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0) citent Mistral Large 4, Qwen4 et Cohere Transcribe, ainsi que les GPU Intel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Axolotl convient à qui veut un fine-tuning par configuration sur ses propres GPU et maîtrise la ligne de commande. Tranchez la question de la télémétrie avant le premier lancement et vérifiez la page d’installation pour votre GPU."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Documentation d’Axolotl](https://docs.axolotl.ai)",
          "[Installation](https://docs.axolotl.ai/docs/installation.html)",
          "[Télémétrie](https://docs.axolotl.ai/docs/telemetry.html)",
          "[Environnement hors ligne](https://docs.axolotl.ai/docs/airgapped.html)",
          "[Dépôt et README](https://github.com/axolotl-ai-cloud/axolotl)",
          "[Version 0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[LLaMA Factory avis](/fr/power-local-llm/llama-factory-review) — fine-tuning avec interface web",
          "[H2O LLM Studio avis](/fr/power-local-llm/h2o-llm-studio-review) — fine-tuning sans code",
          "[Kiln avis](/fr/power-local-llm/kiln-review) — évaluations et fine-tuning sur ordinateur",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale"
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
    "title": "Axolotl公式：テレメトリは既定で有効、停止方法",
    "seoTitle": "Axolotl公式：テレメトリは既定で有効、停止方法",
    "intro": "[Axolotl](https://docs.axolotl.ai)は、YAMLの設定ファイルで自分のGPU上の言語モデルを追加学習する、Apache 2.0ライセンスの無料ツールです。公式ドキュメント、リポジトリ、リリースノートに基づきます。",
    "metaDescription": "Axolotlレビュー：YAMLで行うオープンソースの追加学習ツール。テレメトリは既定で有効です。停止方法、必要なGPU、制限をまとめます。",
    "twitterDescription": "AxolotlはYAMLでモデルを追加学習します。テレメトリは既定で有効なので、停止方法と必要なGPU、制限をまとめました。",
    "audience": "自分のNVIDIAやAMDのハードウェアで公開モデルを調整する開発者と研究者向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Axolotl レビュー",
    "targetKeywords": [
      "Axolotl レビュー",
      "Axolotl ファインチューニング",
      "Axolotl テレメトリ 停止",
      "Axolotl インストール",
      "Axolotl LoRA QLoRA",
      "ローカルLLM ファインチューニング",
      "Axolotl GGUF 出力"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Axolotlは、自分のGPUマシンで動く設定ファイル駆動の追加学習ツールです。** **公式ドキュメントはテレメトリが既定で有効と説明しています。AXOLOTL_DO_NOT_TRACK=1かDO_NOT_TRACK=1で停止できます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Axolotlは自分のハードウェアで動きますか？",
        "answer": "はい。[ドキュメント](https://docs.axolotl.ai/docs/installation.html)はローカル導入を説明し、[オフライン環境のガイド](https://docs.axolotl.ai/docs/airgapped.html)はインターネットのないマシンを扱います。利用テレメトリは停止するまで有効です。",
        "bullets": [
          "記載された構成ではNVIDIAかAMDのGPUが必要です。",
          "学習内容は1つのYAMLで指定します。",
          "llama.cppとOllama向けのGGUFを書き出せます。"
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
        "label": "Axolotlをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Axolotlとは？",
        "anchor": "what-is-axolotl"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できた機能",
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
        "label": "まとめ",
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
            "text": "AxolotlはYAML設定に従って言語モデルを追加学習するオープンソースのツールです。"
          },
          {
            "type": "plain-terms",
            "text": "モデル、データ、学習方法をテキストに書くと、グラフィックボードで学習を実行します。"
          }
        ],
        "items": [
          "テレメトリ：既定で有効。環境変数で停止できます。",
          "手法：全体の追加学習、LoRA、QLoRA、選好学習、強化学習系。",
          "ハードウェア：要件はNVIDIA（bf16はAmpere以降）かAMD。",
          "バージョン：2026年12月14日の0.22.0、最終コード更新は2026年12月23日。",
          "ライセンス：Apache 2.0、Python 3.12以上。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は2026年12月25日に読んだ下記の情報源に基づきます。PromptQuorumはAxolotlをインストールも検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Axolotlをインストールする前に",
        "content": "**開始前にテレメトリ設定、必要なGPU、対応環境を確認してください。**",
        "items": [
          "クイックスタートでは分からない点：[テレメトリのページ](https://docs.axolotl.ai/docs/telemetry.html)によると、停止しない限り収集され、設定を明示するまで起動時に10秒待ちます。",
          "既知の制限：[導入ページ](https://docs.axolotl.ai/docs/installation.html)はNVIDIAかAMDのGPUを挙げ、WindowsではWSL2かDockerを勧めています。",
          "注意点：利用データを外に出したくない場合は、初回実行前にAXOLOTL_DO_NOT_TRACK=1を設定してください。",
          "代替ツール：Web画面を使うなら[LLaMA Factory](/ja/power-local-llm/llama-factory-review)、コードなしなら[H2O LLM Studio](/ja/power-local-llm/h2o-llm-studio-review)があります。",
          "このページで補う点：停止方法、ハードウェア要件、リリース内容をまとめました。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはAxolotlをインストールも検証もしていません。"
      },
      "overview": {
        "id": "what-is-axolotl",
        "title": "Axolotlとは？",
        "content": [
          "**Axolotlはモデル調整の手順を1つの設定ファイルにまとめます。** ドキュメントには全体の追加学習、LoRA、QLoRA、GPTQ、QAT、DPO、IPO、KTO、ORPO、GRPO、報酬モデル、マルチモーダルが挙げられています。",
          "学習データはローカルファイル、Hugging Face、クラウドストレージから読めます。大規模向けにFSDP2やDeepSpeedの複数GPU学習と複数台実行も記載されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**Axolotlは無料のPythonライブラリ兼コマンドラインツールで、Dockerイメージも公開されています。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "インストール",
            "内容": "PyTorch導入後に`uv pip install axolotl[deepspeed]`、またはDocker（[導入ページ](https://docs.axolotl.ai/docs/installation.html)）"
          },
          {
            "項目": "公式サイト",
            "内容": "[docs.axolotl.ai](https://docs.axolotl.ai)"
          },
          {
            "項目": "ソースコード",
            "内容": "[axolotl-ai-cloud/axolotl](https://github.com/axolotl-ai-cloud/axolotl)、Apache 2.0"
          },
          {
            "項目": "バージョン",
            "内容": "[0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)、2026年12月14日"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月23日（コードのコミット）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "axolotl.aiにプライバシーポリシーは見当たりません"
          }
        ],
        "note": "記載されているDockerの起動コマンドは`docker run --gpus '\"all\"' --ipc=host --rm -it axolotlai/axolotl:main-latest`です。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "items": [
          "**設定。** モデル、データ、手法を1つのYAMLで指定します。",
          "**書き出し。** `axolotl export`でllama.cppとOllama向けのGGUFを作れます。",
          "**メモリ。** MoEモデルの専門家層を量子化してVRAMを減らす方法が記載されています。",
          "**拡張。** 複数GPUと複数台での学習が記載されています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**学習は手元で行われますが、停止しない限り利用テレメトリが送信されます。** 作者によると、システムとハードウェア情報、実行指標、許可リストのモデル利用、除去処理済みのエラーで、個人情報は含みません。",
          "収集にはPostHogを使います。[オフラインガイド](https://docs.axolotl.ai/docs/airgapped.html)はモデルファイルを事前に用意する方法を説明しています。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**対応GPUを持つ開発者**で、設定ファイルから同じ学習を繰り返したい方。",
          "**複数GPUや複数台**を使うチーム。",
          "**llama.cppやOllamaの利用者**で、調整したモデルをGGUFにしたい方。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制限と未確認の点",
        "items": [
          "**GUIアプリはありません。** 記載された操作はコマンドラインとYAMLです。",
          "**Apple製PC。** macOS向けのソース導入は記載されていますが、要件にAppleのGPUはありません。",
          "**既定値の変更。** 0.22.0は非同期GRPOの既定の損失を変えたため、曲線が以前と異なります。",
          "**未検証。** PromptQuorumは学習を実行しておらず、速度やメモリ使用量は評価していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[LLaMA Factory](/ja/power-local-llm/llama-factory-review)",
            "対応環境": "macOS / Windows / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "多くのモデルを追加学習できるWeb画面とコマンドライン"
          },
          {
            "アプリ": "[H2O LLM Studio](/ja/power-local-llm/h2o-llm-studio-review)",
            "対応環境": "Linux / Windows (WSL2) / Docker",
            "ライセンス": "Apache-2.0",
            "主な違い": "コード不要のWebアプリ。導入手順は主記憶128GBを求めています"
          },
          {
            "アプリ": "[Kiln](/ja/power-local-llm/kiln-review)",
            "対応環境": "macOS / Windows / Linux",
            "ライセンス": "MIT + desktop EULA",
            "主な違い": "評価、合成データ、追加学習をまとめたデスクトップアプリ"
          }
        ],
        "note": "対象範囲が異なります。Axolotlとの比較検証はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Axolotlは無料ですか？",
            "a": "はい、Apache 2.0のオープンソースです。機材やレンタルGPUの費用は自己負担です。"
          },
          {
            "q": "テレメトリを止めるには？",
            "a": "[テレメトリのページ](https://docs.axolotl.ai/docs/telemetry.html)のとおり、AXOLOTL_DO_NOT_TRACK=1かDO_NOT_TRACK=1を設定します。"
          },
          {
            "q": "0.22.0で何が加わりましたか？",
            "a": "[リリースノート](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)はMistral Large 4、Qwen4、Cohere Transcribeへの対応とIntel GPU対応を挙げています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Axolotlは、自分のGPUで設定ファイルから追加学習をしたく、コマンド操作に慣れた人に向きます。初回実行前にテレメトリの扱いを決め、使うGPUは導入ページで確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Axolotlドキュメント](https://docs.axolotl.ai)",
          "[導入](https://docs.axolotl.ai/docs/installation.html)",
          "[テレメトリ](https://docs.axolotl.ai/docs/telemetry.html)",
          "[オフライン環境](https://docs.axolotl.ai/docs/airgapped.html)",
          "[リポジトリとREADME](https://github.com/axolotl-ai-cloud/axolotl)",
          "[リリース0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LLaMA Factory レビュー](/ja/power-local-llm/llama-factory-review) — Web画面で行う追加学習",
          "[H2O LLM Studio レビュー](/ja/power-local-llm/h2o-llm-studio-review) — コード不要の追加学習",
          "[Kiln レビュー](/ja/power-local-llm/kiln-review) — デスクトップの評価と追加学習",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ"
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
    "title": "Axolotl, pela documentação: telemetria ligada; desligue",
    "seoTitle": "Axolotl, pela documentação: telemetria ligada; desligue",
    "intro": "O [Axolotl](https://docs.axolotl.ai) é uma ferramenta gratuita com licença Apache 2.0 para fine-tuning e pós-treinamento de modelos de linguagem nas suas GPUs, guiada por um arquivo YAML. A análise se baseia na documentação oficial, no repositório e nas notas de versão.",
    "metaDescription": "Axolotl, análise: fine-tuning de código aberto via YAML. A telemetria vem ligada. Como desligar, qual GPU é preciso e onde estão os limites.",
    "twitterDescription": "O Axolotl ajusta modelos via YAML. A telemetria vem ligada: veja como desligar, a GPU necessária e os limites.",
    "audience": "Desenvolvedores e pesquisadores que adaptam modelos abertos em hardware próprio NVIDIA ou AMD.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Axolotl análise",
    "targetKeywords": [
      "Axolotl análise",
      "Axolotl fine-tuning",
      "desligar telemetria Axolotl",
      "instalar Axolotl",
      "Axolotl LoRA QLoRA",
      "fine-tuning de LLM local",
      "Axolotl exportar GGUF"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Axolotl é uma ferramenta de fine-tuning por configuração que roda nas suas máquinas com GPU.** **A documentação diz que a telemetria vem ativada; AXOLOTL_DO_NOT_TRACK=1 ou DO_NOT_TRACK=1 a desliga.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Axolotl roda no meu próprio hardware?",
        "answer": "Sim. A [documentação](https://docs.axolotl.ai/docs/installation.html) descreve a instalação local, e um [guia sem internet](https://docs.axolotl.ai/docs/airgapped.html) trata de máquinas isoladas. A telemetria de uso continua ligada até você desligar.",
        "bullets": [
          "As configurações documentadas exigem GPU NVIDIA ou AMD.",
          "O treinamento é definido em um único YAML.",
          "Exporta arquivos GGUF para llama.cpp e Ollama."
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
        "label": "Antes de instalar o Axolotl",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Axolotl?",
        "anchor": "what-is-axolotl"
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
        "label": "Limites e o que não verificamos",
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
            "text": "O Axolotl é uma ferramenta de código aberto que ajusta modelos de linguagem conforme um arquivo de configuração YAML."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve o modelo, os dados e o método em um arquivo de texto, e a ferramenta treina na sua placa de vídeo."
          }
        ],
        "items": [
          "Telemetria: ligada por padrão; desligue com uma variável de ambiente.",
          "Métodos: fine-tuning completo, LoRA, QLoRA, ajuste por preferência e reforço.",
          "Hardware: GPU NVIDIA (Ampere ou mais nova para bf16) ou AMD, segundo os requisitos.",
          "Versão: 0.22.0 de 14 de dezembro de 2026; última alteração de código em 23 de dezembro de 2026.",
          "Licença: Apache 2.0; Python 3.12 ou superior."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas fontes listadas abaixo, lidas em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o Axolotl."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Axolotl",
        "content": "**Antes de começar, confira a telemetria, a GPU exigida e a plataforma.**",
        "items": [
          "O que o início rápido não mostra: A [página de telemetria](https://docs.axolotl.ai/docs/telemetry.html) diz que a coleta ocorre se você não recusar, e que a inicialização espera 10 segundos até a escolha ser explícita.",
          "Limite conhecido: A [página de instalação](https://docs.axolotl.ai/docs/installation.html) cita GPUs NVIDIA ou AMD; no Windows indica WSL2 ou Docker.",
          "Tenha cuidado: Defina AXOLOTL_DO_NOT_TRACK=1 antes da primeira execução se nenhum dado de uso deve sair.",
          "Alternativas: [LLaMA Factory](/pt/power-local-llm/llama-factory-review) com interface web, ou [H2O LLM Studio](/pt/power-local-llm/h2o-llm-studio-review) sem código.",
          "O que esta página acrescenta: Como desligar, requisitos de hardware e notas de versão em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o Axolotl."
      },
      "overview": {
        "id": "what-is-axolotl",
        "title": "O que é o Axolotl?",
        "content": [
          "**O Axolotl reúne as etapas de adaptação de um modelo em um arquivo de configuração.** A documentação cita fine-tuning completo, LoRA, QLoRA, GPTQ, QAT, DPO, IPO, KTO, ORPO, GRPO e modelagem de recompensa, além de modelos multimodais.",
          "Os dados podem vir de arquivos locais, do Hugging Face ou de armazenamento em nuvem. Para trabalhos grandes há treino multi-GPU com FSDP2 ou DeepSpeed e em várias máquinas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O Axolotl é uma biblioteca Python gratuita com linha de comando; o projeto também publica imagens Docker.**"
        ],
        "columns": [
          "Item",
          "Detalhe"
        ],
        "rows": [
          {
            "Item": "Instalação",
            "Detalhe": "`uv pip install axolotl[deepspeed]` após o PyTorch, ou Docker (veja [instalação](https://docs.axolotl.ai/docs/installation.html))"
          },
          {
            "Item": "Site",
            "Detalhe": "[docs.axolotl.ai](https://docs.axolotl.ai)"
          },
          {
            "Item": "Código-fonte",
            "Detalhe": "[axolotl-ai-cloud/axolotl](https://github.com/axolotl-ai-cloud/axolotl), Apache 2.0"
          },
          {
            "Item": "Versão",
            "Detalhe": "[0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0), 14 de dezembro de 2026"
          },
          {
            "Item": "Última atualização",
            "Detalhe": "23 de dezembro de 2026 (commit de código)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhe": "Nenhuma política de privacidade encontrada em axolotl.ai"
          }
        ],
        "note": "A inicialização com Docker documentada é `docker run --gpus '\"all\"' --ipc=host --rm -it axolotlai/axolotl:main-latest`."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "items": [
          "**Configuração.** Um YAML descreve modelo, dados e método.",
          "**Exportação.** `axolotl export` gera GGUF para llama.cpp e Ollama.",
          "**Memória.** A documentação descreve a quantização das camadas especialistas em modelos mixture-of-experts para usar menos VRAM.",
          "**Escala.** Há documentação de treino em várias GPUs e várias máquinas."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O treino roda no seu hardware, mas a telemetria de uso é enviada se você não desligar.** Segundo o projeto, inclui dados do sistema e hardware, métricas de execução, uso de modelos de uma lista e erros higienizados, sem dados pessoais.",
          "A coleta usa o PostHog. O [guia sem internet](https://docs.axolotl.ai/docs/airgapped.html) explica como preparar os arquivos de modelo antes."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Desenvolvedores com GPU adequada** que querem treinos repetíveis a partir de um arquivo.",
          "**Equipes com várias GPUs** ou máquinas.",
          "**Usuários de llama.cpp ou Ollama** que querem exportar o modelo ajustado em GGUF."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e o que não verificamos",
        "items": [
          "**Sem aplicativo gráfico.** O fluxo documentado é terminal e YAML.",
          "**Computadores Apple.** Há instalação pelo código para macOS, mas os requisitos não citam GPU da Apple.",
          "**Padrões alterados.** A 0.22.0 muda a perda padrão no GRPO assíncrono, e as curvas diferem.",
          "**Sem testes.** O PromptQuorum não treinou nada; velocidade e memória não foram avaliadas."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[LLaMA Factory](/pt/power-local-llm/llama-factory-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Interface web e terminal para ajustar muitos modelos"
          },
          {
            "App": "[H2O LLM Studio](/pt/power-local-llm/h2o-llm-studio-review)",
            "Plataformas": "Linux / Windows (WSL2) / Docker",
            "Licença": "Apache-2.0",
            "Principal diferença": "Aplicativo web sem código; o guia pede 128 GB de RAM"
          },
          {
            "App": "[Kiln](/pt/power-local-llm/kiln-review)",
            "Plataformas": "macOS / Windows / Linux",
            "Licença": "MIT + desktop EULA",
            "Principal diferença": "Avaliações, dados sintéticos e fine-tuning em um app de desktop"
          }
        ],
        "note": "O escopo é diferente; nenhuma foi testada contra o Axolotl."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Axolotl é gratuito?",
            "a": "Sim, é de código aberto com Apache 2.0. Hardware ou GPU alugada ficam por sua conta."
          },
          {
            "q": "Como desligo a telemetria?",
            "a": "Defina AXOLOTL_DO_NOT_TRACK=1 ou DO_NOT_TRACK=1, conforme a [página de telemetria](https://docs.axolotl.ai/docs/telemetry.html)."
          },
          {
            "q": "O que a versão 0.22.0 traz?",
            "a": "As [notas de versão](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0) citam Mistral Large 4, Qwen4 e Cohere Transcribe, além de GPUs Intel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Axolotl serve a quem quer fine-tuning por configuração nas próprias GPUs e se vira no terminal. Decida sobre a telemetria antes da primeira execução e confira a página de instalação para a sua GPU."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Documentação do Axolotl](https://docs.axolotl.ai)",
          "[Instalação](https://docs.axolotl.ai/docs/installation.html)",
          "[Telemetria](https://docs.axolotl.ai/docs/telemetry.html)",
          "[Ambiente sem internet](https://docs.axolotl.ai/docs/airgapped.html)",
          "[Repositório e README](https://github.com/axolotl-ai-cloud/axolotl)",
          "[Versão 0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[LLaMA Factory análise](/pt/power-local-llm/llama-factory-review) — fine-tuning com interface web",
          "[H2O LLM Studio análise](/pt/power-local-llm/h2o-llm-studio-review) — fine-tuning sem código",
          "[Kiln análise](/pt/power-local-llm/kiln-review) — avaliações e fine-tuning no desktop",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local"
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
    "title": "توثيق Axolotl: القياس مفعّل افتراضياً، وطريقة إيقافه",
    "seoTitle": "توثيق Axolotl: القياس مفعّل افتراضياً، وطريقة إيقافه",
    "intro": "[Axolotl](https://docs.axolotl.ai) أداة مجانية برخصة Apache 2.0 للضبط الدقيق والتدريب اللاحق للنماذج اللغوية على وحدات GPU لديك، عبر ملف إعداد YAML. تستند المراجعة إلى التوثيق الرسمي والمستودع وملاحظات الإصدار.",
    "metaDescription": "مراجعة Axolotl: ضبط دقيق مفتوح المصدر عبر YAML. بيانات القياس مفعّلة افتراضياً. كيف توقفها، وما GPU المطلوب، وأين الحدود.",
    "twitterDescription": "يضبط Axolotl النماذج عبر ملف YAML. القياس مفعّل افتراضياً: طريقة إيقافه ومتطلبات GPU والقيود.",
    "audience": "المطورون والباحثون الذين يكيّفون نماذج مفتوحة على عتاد NVIDIA أو AMD لديهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Axolotl",
    "targetKeywords": [
      "مراجعة Axolotl",
      "الضبط الدقيق بأداة Axolotl",
      "إيقاف القياس في Axolotl",
      "تثبيت Axolotl",
      "Axolotl LoRA QLoRA",
      "ضبط نموذج محلي",
      "تصدير GGUF من Axolotl"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Axolotl أداة ضبط دقيق تعمل بملف إعداد على أجهزة GPU لديك.** **يقول توثيقها إن بيانات القياس مفعّلة افتراضياً، ويوقفها AXOLOTL_DO_NOT_TRACK=1 أو DO_NOT_TRACK=1.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تعمل Axolotl على عتادي؟",
        "answer": "نعم. يصف [التوثيق](https://docs.axolotl.ai/docs/installation.html) التثبيت المحلي، ويغطي [دليل البيئة المعزولة](https://docs.axolotl.ai/docs/airgapped.html) الأجهزة دون إنترنت. ويبقى قياس الاستخدام مفعّلاً حتى توقفه.",
        "bullets": [
          "الإعدادات الموثقة تتطلب GPU من NVIDIA أو AMD.",
          "يُحدَّد التدريب في ملف YAML واحد.",
          "تصدّر ملفات GGUF لـ llama.cpp وOllama."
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
        "label": "قبل تثبيت Axolotl",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Axolotl؟",
        "anchor": "what-is-axolotl"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات أكدتها المصادر",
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
        "label": "الحدود وما لم نتحقق منه",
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
            "text": "Axolotl أداة مفتوحة المصدر تضبط النماذج اللغوية وفق ملف إعداد YAML."
          },
          {
            "type": "plain-terms",
            "text": "تصف النموذج والبيانات وطريقة التدريب في ملف نصي، فتنفّذ الأداة التدريب على بطاقتك."
          }
        ],
        "items": [
          "القياس: مفعّل افتراضياً ويُوقف بمتغير بيئة.",
          "الطرق: ضبط كامل وLoRA وQLoRA والتدريب بالتفضيلات والتعزيز.",
          "العتاد: GPU من NVIDIA (Ampere أو أحدث لـ bf16) أو AMD حسب المتطلبات.",
          "الإصدار: 0.22.0 بتاريخ 14 ديسمبر 2026، وآخر تعديل في الشيفرة 23 ديسمبر 2026.",
          "الترخيص: Apache 2.0، ويتطلب Python 3.12 أو أحدث."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى المصادر المذكورة أدناه التي قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة Axolotl ولم يختبرها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Axolotl",
        "content": "**تحقق من إعداد القياس ومتطلب GPU والمنصة قبل البدء.**",
        "items": [
          "ما لا يظهره البدء السريع: تقول [صفحة القياس](https://docs.axolotl.ai/docs/telemetry.html) إن الجمع يجري ما لم ترفض، وإن الإقلاع يتوقف 10 ثوانٍ حتى يُحدَّد الخيار صراحة.",
          "حد معروف: تذكر [صفحة التثبيت](https://docs.axolotl.ai/docs/installation.html) وحدات NVIDIA أو AMD، وتحيل في Windows إلى WSL2 أو Docker.",
          "انتبه: اضبط AXOLOTL_DO_NOT_TRACK=1 قبل أول تشغيل إن لم ترد خروج أي بيانات استخدام.",
          "البدائل: [LLaMA Factory](/ar/power-local-llm/llama-factory-review) بواجهة ويب، أو [H2O LLM Studio](/ar/power-local-llm/h2o-llm-studio-review) دون برمجة.",
          "ما تضيفه هذه الصفحة: طريقة الإيقاف ومتطلبات العتاد وملاحظات الإصدار في مكان واحد."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة Axolotl ولم يختبرها."
      },
      "overview": {
        "id": "what-is-axolotl",
        "title": "ما هو Axolotl؟",
        "content": [
          "**تجمع Axolotl خطوات تكييف النموذج في ملف إعداد واحد.** يذكر التوثيق الضبط الكامل وLoRA وQLoRA وGPTQ وQAT وDPO وIPO وKTO وORPO وGRPO ونمذجة المكافأة، إضافة إلى النماذج متعددة الوسائط.",
          "يمكن أن تأتي البيانات من ملفات محلية أو Hugging Face أو تخزين سحابي. وللمهام الكبيرة يوثّق التدريب على عدة وحدات GPU بـ FSDP2 أو DeepSpeed وعلى عدة أجهزة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**Axolotl مكتبة Python مجانية مع سطر أوامر، وينشر المشروع أيضاً صور Docker.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "التثبيت",
            "التفاصيل": "`uv pip install axolotl[deepspeed]` بعد PyTorch، أو Docker (انظر [التثبيت](https://docs.axolotl.ai/docs/installation.html))"
          },
          {
            "البند": "الموقع الرسمي",
            "التفاصيل": "[docs.axolotl.ai](https://docs.axolotl.ai)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[axolotl-ai-cloud/axolotl](https://github.com/axolotl-ai-cloud/axolotl)، رخصة Apache 2.0"
          },
          {
            "البند": "الإصدار",
            "التفاصيل": "[0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)، 14 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "التفاصيل": "23 ديسمبر 2026 (إيداع في الشيفرة)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "لم نجد سياسة خصوصية على axolotl.ai"
          }
        ],
        "note": "أمر تشغيل Docker الموثق هو `docker run --gpus '\"all\"' --ipc=host --rm -it axolotlai/axolotl:main-latest`."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات أكدتها المصادر",
        "items": [
          "**الإعداد.** ملف YAML واحد يصف النموذج والبيانات والطريقة.",
          "**التصدير.** ينتج `axolotl export` ملفات GGUF لـ llama.cpp وOllama.",
          "**الذاكرة.** يصف التوثيق تكميم طبقات الخبراء في نماذج mixture-of-experts لتقليل استهلاك VRAM.",
          "**التوسع.** التدريب على عدة وحدات GPU وعدة أجهزة موثق."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يجري التدريب على عتادك، لكن بيانات قياس الاستخدام تُرسل ما لم توقفها.** وفق المشروع تشمل معلومات النظام والعتاد ومقاييس التشغيل واستخدام نماذج مدرجة وأخطاء منقّحة، دون بيانات شخصية.",
          "يجري الجمع عبر PostHog. ويشرح [دليل البيئة المعزولة](https://docs.axolotl.ai/docs/airgapped.html) تجهيز ملفات النماذج مسبقاً."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مطورون لديهم GPU مناسبة** ويريدون تدريبات قابلة للتكرار من ملف.",
          "**فرق تستخدم عدة وحدات GPU** أو أجهزة.",
          "**مستخدمو llama.cpp أو Ollama** الراغبون في تصدير النموذج المضبوط بصيغة GGUF."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود وما لم نتحقق منه",
        "items": [
          "**لا تطبيق رسومي.** المسار الموثق هو سطر الأوامر وYAML.",
          "**أجهزة Apple.** يُذكر تثبيت من المصدر على macOS، لكن المتطلبات لا تذكر GPU من Apple.",
          "**تغيّر الإعدادات الافتراضية.** يغيّر الإصدار 0.22.0 دالة الخسارة الافتراضية في GRPO غير المتزامن فتختلف المنحنيات.",
          "**لا اختبارات.** لم يدرّب PromptQuorum شيئاً، فلا تقييم للسرعة أو الذاكرة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[LLaMA Factory](/ar/power-local-llm/llama-factory-review)",
            "المنصات": "macOS / Windows / Linux",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "واجهة ويب وسطر أوامر لضبط نماذج كثيرة"
          },
          {
            "التطبيق": "[H2O LLM Studio](/ar/power-local-llm/h2o-llm-studio-review)",
            "المنصات": "Linux / Windows (WSL2) / Docker",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "تطبيق ويب دون برمجة، ويطلب دليله 128 GB من ذاكرة النظام"
          },
          {
            "التطبيق": "[Kiln](/ar/power-local-llm/kiln-review)",
            "المنصات": "macOS / Windows / Linux",
            "الترخيص": "MIT + desktop EULA",
            "الفرق الرئيسي": "تقييمات وبيانات اصطناعية وضبط دقيق في تطبيق مكتبي"
          }
        ],
        "note": "يختلف نطاق هذه الأدوات، ولم يُختبر أي منها مقابل Axolotl."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Axolotl مجانية؟",
            "a": "نعم، مفتوحة المصدر برخصة Apache 2.0. وتكلفة العتاد أو GPU المستأجرة عليك."
          },
          {
            "q": "كيف أوقف القياس؟",
            "a": "اضبط AXOLOTL_DO_NOT_TRACK=1 أو DO_NOT_TRACK=1 كما في [صفحة القياس](https://docs.axolotl.ai/docs/telemetry.html)."
          },
          {
            "q": "ماذا يضيف الإصدار 0.22.0؟",
            "a": "تذكر [ملاحظات الإصدار](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0) دعم Mistral Large 4 وQwen4 وCohere Transcribe ووحدات Intel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "تناسب Axolotl من يريد ضبطاً دقيقاً بملف إعداد على وحداته ويرتاح لسطر الأوامر. قرر أمر القياس قبل أول تشغيل، وتحقق من صفحة التثبيت لوحدتك."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[توثيق Axolotl](https://docs.axolotl.ai)",
          "[التثبيت](https://docs.axolotl.ai/docs/installation.html)",
          "[بيانات القياس](https://docs.axolotl.ai/docs/telemetry.html)",
          "[البيئة المعزولة](https://docs.axolotl.ai/docs/airgapped.html)",
          "[المستودع وREADME](https://github.com/axolotl-ai-cloud/axolotl)",
          "[الإصدار 0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[LLaMA Factory مراجعة](/ar/power-local-llm/llama-factory-review) — ضبط دقيق بواجهة ويب",
          "[H2O LLM Studio مراجعة](/ar/power-local-llm/h2o-llm-studio-review) — ضبط دقيق دون برمجة",
          "[Kiln مراجعة](/ar/power-local-llm/kiln-review) — تقييمات وضبط دقيق مكتبياً",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي"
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
    "title": "Axolotl 官方文档：遥测默认开启，附关闭方法与硬件要求",
    "seoTitle": "Axolotl 官方文档：遥测默认开启，附关闭方法与硬件要求",
    "intro": "[Axolotl](https://docs.axolotl.ai) 是一款免费、Apache 2.0 许可的工具，通过 YAML 配置文件在你自己的 GPU 上微调和后训练语言模型。本评测依据官方文档、代码仓库和版本说明。",
    "metaDescription": "Axolotl 评测：用 YAML 文件驱动的开源微调工具。遥测默认开启，本文说明如何关闭、需要什么 GPU、可导出哪些格式以及有哪些限制。",
    "twitterDescription": "Axolotl 用 YAML 微调模型，遥测默认开启：附关闭方法、GPU 要求和限制。",
    "audience": "在自有 NVIDIA 或 AMD 硬件上调整开放模型的开发者和研究人员。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Axolotl 评测",
    "targetKeywords": [
      "Axolotl 评测",
      "Axolotl 微调",
      "Axolotl 关闭遥测",
      "Axolotl 安装",
      "Axolotl LoRA QLoRA",
      "本地大模型微调",
      "Axolotl 导出 GGUF"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Axolotl 是在你自己的 GPU 机器上运行、由配置文件驱动的微调工具。** **其文档称遥测默认开启；设置 AXOLOTL_DO_NOT_TRACK=1 或 DO_NOT_TRACK=1 即可关闭。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Axolotl 能在自己的硬件上运行吗？",
        "answer": "可以。[文档](https://docs.axolotl.ai/docs/installation.html)介绍了本地安装，[离线环境指南](https://docs.axolotl.ai/docs/airgapped.html)涵盖无网络的机器。使用遥测在关闭之前保持开启。",
        "bullets": [
          "文档中的配置需要 NVIDIA 或 AMD GPU。",
          "训练内容写在一个 YAML 文件里。",
          "可导出供 llama.cpp 和 Ollama 使用的 GGUF。"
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
        "label": "安装 Axolotl 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Axolotl 是什么？",
        "anchor": "what-is-axolotl"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料中确认的功能",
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
        "label": "同类工具与替代方案",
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
        "label": "资料来源",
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
            "text": "Axolotl 是一款按 YAML 配置微调语言模型的开源工具。"
          },
          {
            "type": "plain-terms",
            "text": "在文本文件里写明模型、数据和训练方法，工具就在你的显卡上执行训练。"
          }
        ],
        "items": [
          "遥测：默认开启，可用环境变量关闭。",
          "方法：全量微调、LoRA、QLoRA、偏好训练与强化类方法。",
          "硬件：要求为 NVIDIA（bf16 需 Ampere 及以上）或 AMD GPU。",
          "版本：2026年12月14日 发布的 0.22.0；最近代码更新 2026年12月23日。",
          "许可证：Apache 2.0；需要 Python 3.12 或更高版本。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据文末列出的资料，查阅日期为2026年12月25日。PromptQuorum 没有安装或测试过 Axolotl。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Axolotl 之前",
        "content": "**开始前请确认遥测设置、GPU 要求和平台。**",
        "items": [
          "快速上手没有告诉你的：[遥测页面](https://docs.axolotl.ai/docs/telemetry.html)称不主动关闭就会收集，且在明确设置之前启动会暂停 10 秒。",
          "已知限制：[安装页面](https://docs.axolotl.ai/docs/installation.html)列出 NVIDIA 或 AMD GPU；Windows 建议使用 WSL2 或 Docker。",
          "请注意：如不希望任何使用数据外传，请在首次运行前设置 AXOLOTL_DO_NOT_TRACK=1。",
          "替代方案：需要网页界面可看 [LLaMA Factory](/zh/power-local-llm/llama-factory-review)，不写代码可看 [H2O LLM Studio](/zh/power-local-llm/h2o-llm-studio-review)。",
          "本页补充的内容：把关闭方法、硬件要求和版本说明集中在一处。"
        ],
        "note": "查阅于2026年12月25日。PromptQuorum 没有安装或测试过 Axolotl。"
      },
      "overview": {
        "id": "what-is-axolotl",
        "title": "Axolotl 是什么？",
        "content": [
          "**Axolotl 把模型调整的步骤集中到一个配置文件里。** 文档列出全量微调、LoRA、QLoRA、GPTQ、QAT、DPO、IPO、KTO、ORPO、GRPO、奖励建模以及多模态模型。",
          "训练数据可来自本地文件、Hugging Face 或云存储。大型任务方面，文档介绍了用 FSDP2 或 DeepSpeed 的多 GPU 训练和多机运行。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**Axolotl 是免费的 Python 库和命令行工具，项目也发布 Docker 镜像。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "安装",
            "说明": "先装 PyTorch，再执行 `uv pip install axolotl[deepspeed]`，或用 Docker（见[安装页面](https://docs.axolotl.ai/docs/installation.html)）"
          },
          {
            "项目": "官网",
            "说明": "[docs.axolotl.ai](https://docs.axolotl.ai)"
          },
          {
            "项目": "源代码",
            "说明": "[axolotl-ai-cloud/axolotl](https://github.com/axolotl-ai-cloud/axolotl)，Apache 2.0"
          },
          {
            "项目": "版本",
            "说明": "[0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)，2026年12月14日"
          },
          {
            "项目": "最近更新",
            "说明": "2026年12月23日（代码提交）"
          },
          {
            "项目": "隐私政策",
            "说明": "在 axolotl.ai 未找到隐私政策"
          }
        ],
        "note": "文档给出的 Docker 启动命令是 `docker run --gpus '\"all\"' --ipc=host --rm -it axolotlai/axolotl:main-latest`。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中确认的功能",
        "items": [
          "**配置。** 一个 YAML 文件描述模型、数据和方法。",
          "**导出。** `axolotl export` 生成供 llama.cpp 和 Ollama 使用的 GGUF。",
          "**显存。** 文档介绍对专家混合模型的专家层做量化以降低显存占用。",
          "**扩展。** 支持多 GPU 和多机训练。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**训练在你的硬件上进行，但不关闭就会发送使用遥测。** 项目称内容包括系统与硬件信息、运行指标、白名单模型的使用情况和脱敏错误，不含个人数据。",
          "收集使用 PostHog。[离线环境指南](https://docs.axolotl.ai/docs/airgapped.html)说明如何事先准备模型文件。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**拥有合适 GPU 的开发者**，想用配置文件重复训练。",
          "**使用多 GPU 或多机**的团队。",
          "**llama.cpp 或 Ollama 用户**，想把调好的模型导出为 GGUF。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "局限与未能核实的内容",
        "items": [
          "**没有图形应用。** 文档中的用法是命令行和 YAML。",
          "**苹果电脑。** 文档列出 macOS 源码安装，但硬件要求未提及苹果 GPU。",
          "**默认值变化。** 0.22.0 修改了异步 GRPO 的默认损失，曲线与以往不同。",
          "**未做测试。** PromptQuorum 未进行任何训练，速度和显存占用未评估。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[LLaMA Factory](/zh/power-local-llm/llama-factory-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "可微调多种模型的网页界面和命令行"
          },
          {
            "应用": "[H2O LLM Studio](/zh/power-local-llm/h2o-llm-studio-review)",
            "平台": "Linux / Windows (WSL2) / Docker",
            "许可证": "Apache-2.0",
            "主要区别": "无需写代码的网页应用，安装指南要求 128 GB 内存"
          },
          {
            "应用": "[Kiln](/zh/power-local-llm/kiln-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "MIT + desktop EULA",
            "主要区别": "集评测、合成数据与微调于一体的桌面应用"
          }
        ],
        "note": "这些工具范围不同，本文未将它们与 Axolotl 做实测对比。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Axolotl 免费吗？",
            "a": "免费，以 Apache 2.0 开源。硬件或租用 GPU 的费用需自行承担。"
          },
          {
            "q": "如何关闭遥测？",
            "a": "按[遥测页面](https://docs.axolotl.ai/docs/telemetry.html)设置 AXOLOTL_DO_NOT_TRACK=1 或 DO_NOT_TRACK=1。"
          },
          {
            "q": "0.22.0 新增了什么？",
            "a": "[版本说明](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)提到支持 Mistral Large 4、Qwen4、Cohere Transcribe 以及 Intel GPU。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你想在自己的 GPU 上用配置文件做微调，并熟悉命令行，Axolotl 很合适。首次运行前先决定是否关闭遥测，并按安装页面核对你的 GPU。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Axolotl 文档](https://docs.axolotl.ai)",
          "[安装](https://docs.axolotl.ai/docs/installation.html)",
          "[遥测](https://docs.axolotl.ai/docs/telemetry.html)",
          "[离线环境](https://docs.axolotl.ai/docs/airgapped.html)",
          "[代码仓库与 README](https://github.com/axolotl-ai-cloud/axolotl)",
          "[0.22.0 版本发布](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LLaMA Factory 评测](/zh/power-local-llm/llama-factory-review) — 带网页界面的微调",
          "[H2O LLM Studio 评测](/zh/power-local-llm/h2o-llm-studio-review) — 无代码微调",
          "[Kiln 评测](/zh/power-local-llm/kiln-review) — 桌面端评测与微调",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录"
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
    "title": "Axolotl 공식 문서: 원격 측정 기본 켜짐, 끄는 방법",
    "seoTitle": "Axolotl 공식 문서: 원격 측정 기본 켜짐, 끄는 방법",
    "intro": "[Axolotl](https://docs.axolotl.ai)은 YAML 설정 파일로 자체 GPU에서 언어 모델을 미세 조정하고 후속 학습하는 Apache 2.0 라이선스의 무료 도구입니다. 공식 문서, 저장소, 릴리스 노트를 바탕으로 정리했습니다.",
    "metaDescription": "Axolotl 리뷰: YAML 파일로 실행하는 오픈소스 미세 조정 도구입니다. 원격 측정이 기본으로 켜져 있습니다. 끄는 방법, 필요한 GPU, 한계를 정리합니다.",
    "twitterDescription": "Axolotl은 YAML로 모델을 미세 조정합니다. 원격 측정이 기본 켜짐이므로 끄는 방법과 GPU 요건, 한계를 정리했습니다.",
    "audience": "자체 NVIDIA나 AMD 장비에서 공개 모델을 조정하는 개발자와 연구자를 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Axolotl 리뷰",
    "targetKeywords": [
      "Axolotl 리뷰",
      "Axolotl 미세 조정",
      "Axolotl 원격 측정 끄기",
      "Axolotl 설치",
      "Axolotl LoRA QLoRA",
      "로컬 LLM 파인튜닝",
      "Axolotl GGUF 내보내기"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Axolotl은 내 GPU 컴퓨터에서 실행되는 설정 파일 기반 미세 조정 도구입니다.** **공식 문서는 원격 측정이 기본으로 켜져 있다고 밝힙니다. AXOLOTL_DO_NOT_TRACK=1 또는 DO_NOT_TRACK=1로 끕니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Axolotl은 내 장비에서 실행됩니까?",
        "answer": "가능합니다. [문서](https://docs.axolotl.ai/docs/installation.html)는 로컬 설치를 설명하며 [오프라인 환경 안내](https://docs.axolotl.ai/docs/airgapped.html)는 인터넷이 없는 장비를 다룹니다. 사용 원격 측정은 끄기 전까지 켜져 있습니다.",
        "bullets": [
          "문서에 있는 구성은 NVIDIA나 AMD GPU가 필요합니다.",
          "학습 내용은 YAML 파일 하나로 지정합니다.",
          "llama.cpp와 Ollama용 GGUF를 내보냅니다."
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
        "label": "Axolotl 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "Axolotl, 어떤 도구입니까?",
        "anchor": "what-is-axolotl"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 확인하지 못한 내용",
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
        "label": "결론",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "함께 읽기",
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
            "text": "Axolotl은 YAML 설정에 따라 언어 모델을 미세 조정하는 오픈소스 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "모델, 데이터, 학습 방법을 텍스트 파일에 적으면 그래픽 카드에서 학습을 실행합니다."
          }
        ],
        "items": [
          "원격 측정: 기본 켜짐, 환경 변수로 끕니다.",
          "방법: 전체 미세 조정, LoRA, QLoRA, 선호 학습, 강화 계열.",
          "하드웨어: 요건상 NVIDIA(bf16은 Ampere 이상) 또는 AMD GPU.",
          "버전: 2026년 12월 14일의 0.22.0, 최근 코드 변경 2026년 12월 23일.",
          "라이선스: Apache 2.0, Python 3.12 이상."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 읽은 아래 출처를 바탕으로 합니다. PromptQuorum은 Axolotl 도구를 설치하거나 시험하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Axolotl 설치 전에 확인할 것",
        "content": "**시작 전에 원격 측정 설정, GPU 요건, 플랫폼을 확인하십시오.**",
        "items": [
          "빠른 시작에서 보이지 않는 점: [원격 측정 페이지](https://docs.axolotl.ai/docs/telemetry.html)에 따르면 거부하지 않으면 수집되며, 선택을 명시할 때까지 시작이 10초 멈춥니다.",
          "알려진 한계: [설치 페이지](https://docs.axolotl.ai/docs/installation.html)는 NVIDIA나 AMD GPU를 들고, Windows는 WSL2나 Docker를 안내합니다.",
          "주의할 점: 사용 데이터가 나가지 않게 하려면 첫 실행 전에 AXOLOTL_DO_NOT_TRACK=1을 설정하십시오.",
          "대안: 웹 화면이 필요하면 [LLaMA Factory](/ko/power-local-llm/llama-factory-review), 코드 없이 쓰려면 [H2O LLM Studio](/ko/power-local-llm/h2o-llm-studio-review)가 있습니다.",
          "이 페이지가 더하는 것: 끄는 방법, 하드웨어 요건, 릴리스 내용을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 Axolotl 도구를 설치하거나 시험하지 않았습니다."
      },
      "overview": {
        "id": "what-is-axolotl",
        "title": "Axolotl, 어떤 도구입니까?",
        "content": [
          "**Axolotl은 모델 조정 절차를 설정 파일 하나에 담습니다.** 문서에는 전체 미세 조정, LoRA, QLoRA, GPTQ, QAT, DPO, IPO, KTO, ORPO, GRPO, 보상 모델과 멀티모달 모델이 나옵니다.",
          "학습 데이터는 로컬 파일, Hugging Face, 클라우드 저장소에서 가져올 수 있습니다. 대규모 작업용으로 FSDP2나 DeepSpeed 기반 다중 GPU와 다중 장비 학습도 문서화되어 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**Axolotl은 무료 Python 라이브러리이자 명령줄 도구이며 Docker 이미지도 배포합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "설치",
            "내용": "PyTorch 설치 후 `uv pip install axolotl[deepspeed]` 또는 Docker([설치 안내](https://docs.axolotl.ai/docs/installation.html))"
          },
          {
            "항목": "공식 웹사이트",
            "내용": "[docs.axolotl.ai](https://docs.axolotl.ai)"
          },
          {
            "항목": "소스 코드",
            "내용": "[axolotl-ai-cloud/axolotl](https://github.com/axolotl-ai-cloud/axolotl), Apache 2.0"
          },
          {
            "항목": "버전",
            "내용": "[0.22.0](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0), 2026년 12월 14일"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 23일 (코드 커밋)"
          },
          {
            "항목": "개인정보처리방침",
            "내용": "axolotl.ai에서 개인정보 처리방침을 찾지 못했습니다"
          }
        ],
        "note": "문서에 있는 Docker 실행 명령은 `docker run --gpus '\"all\"' --ipc=host --rm -it axolotlai/axolotl:main-latest`입니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인한 기능",
        "items": [
          "**설정.** YAML 하나에 모델, 데이터, 방법을 적습니다.",
          "**내보내기.** `axolotl export`로 llama.cpp와 Ollama용 GGUF를 만듭니다.",
          "**메모리.** 전문가 혼합 모델의 전문가 층을 양자화해 VRAM을 줄이는 방법이 문서에 있습니다.",
          "**확장.** 다중 GPU와 다중 장비 학습이 문서화되어 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**학습은 내 장비에서 이뤄지지만 끄지 않으면 사용 원격 측정이 전송됩니다.** 프로젝트에 따르면 시스템과 하드웨어 정보, 실행 지표, 목록에 있는 모델 사용, 정제된 오류이며 개인정보는 없습니다.",
          "수집에는 PostHog를 씁니다. [오프라인 환경 안내](https://docs.axolotl.ai/docs/airgapped.html)는 모델 파일을 미리 준비하는 방법을 설명합니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**알맞은 GPU가 있는 개발자**로 설정 파일로 반복 학습하려는 경우.",
          "**여러 GPU나 장비**를 쓰는 팀.",
          "**llama.cpp나 Ollama 사용자**로 조정한 모델을 GGUF로 내보내려는 경우."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 확인하지 못한 내용",
        "items": [
          "**그래픽 앱이 없습니다.** 문서의 작업 방식은 명령줄과 YAML입니다.",
          "**Apple 컴퓨터.** macOS 소스 설치는 있으나 요건에 Apple GPU는 없습니다.",
          "**기본값 변화.** 0.22.0은 비동기 GRPO의 기본 손실을 바꿔 곡선이 이전과 다릅니다.",
          "**시험하지 않음.** PromptQuorum은 학습을 실행하지 않아 속도와 메모리는 평가하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[LLaMA Factory](/ko/power-local-llm/llama-factory-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "여러 모델을 미세 조정하는 웹 화면과 명령줄"
          },
          {
            "앱": "[H2O LLM Studio](/ko/power-local-llm/h2o-llm-studio-review)",
            "플랫폼": "Linux / Windows (WSL2) / Docker",
            "라이선스": "Apache-2.0",
            "주요 차이": "코드 없는 웹 앱, 설치 안내는 시스템 RAM 128GB를 요구"
          },
          {
            "앱": "[Kiln](/ko/power-local-llm/kiln-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "MIT + desktop EULA",
            "주요 차이": "평가, 합성 데이터, 미세 조정을 담은 데스크톱 앱"
          }
        ],
        "note": "범위가 서로 다르며 Axolotl과 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Axolotl은 무료입니까?",
            "a": "그렇습니다. Apache 2.0 오픈소스이며 장비나 임대 GPU 비용은 본인 부담입니다."
          },
          {
            "q": "원격 측정을 어떻게 끕니까?",
            "a": "[원격 측정 페이지](https://docs.axolotl.ai/docs/telemetry.html)대로 AXOLOTL_DO_NOT_TRACK=1 또는 DO_NOT_TRACK=1을 설정합니다."
          },
          {
            "q": "0.22.0에는 무엇이 추가됐습니까?",
            "a": "[릴리스 노트](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)는 Mistral Large 4, Qwen4, Cohere Transcribe와 Intel GPU 지원을 언급합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Axolotl은 자체 GPU에서 설정 파일로 미세 조정하고 명령줄이 익숙한 사용자에게 맞습니다. 첫 실행 전에 원격 측정을 결정하고 GPU는 설치 페이지에서 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Axolotl 문서](https://docs.axolotl.ai)",
          "[설치](https://docs.axolotl.ai/docs/installation.html)",
          "[원격 측정](https://docs.axolotl.ai/docs/telemetry.html)",
          "[오프라인 환경](https://docs.axolotl.ai/docs/airgapped.html)",
          "[저장소와 README](https://github.com/axolotl-ai-cloud/axolotl)",
          "[0.22.0 릴리스](https://github.com/axolotl-ai-cloud/axolotl/releases/tag/v0.22.0)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[LLaMA Factory 리뷰](/ko/power-local-llm/llama-factory-review) — 웹 화면을 쓰는 미세 조정",
          "[H2O LLM Studio 리뷰](/ko/power-local-llm/h2o-llm-studio-review) — 코드 없는 미세 조정",
          "[Kiln 리뷰](/ko/power-local-llm/kiln-review) — 데스크톱 평가와 미세 조정",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록"
        ]
      }
    }
  },
}
