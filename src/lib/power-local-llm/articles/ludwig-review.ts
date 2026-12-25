// Ludwig Review: Local Training, Cloud Config Generator
// Slug: ludwig-review
// Sources (read 2026-12-25, no hands-on testing): github.com/ludwig-ai/ludwig (README, release v0.18.5, ludwig/config_generation.py), ludwig.ai docs. No prices.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://ludwig.ai",
    "nugget": {
      "angle": "cloud config generator",
      "fact": "The source of ludwig generate_config sends the task description and Ludwig schema to Anthropic by default, or OpenAI, using the user’s API key.",
      "sourceUrl": "https://github.com/ludwig-ai/ludwig/blob/main/ludwig/config_generation.py",
      "readDate": "2026-12-25"
    },
    "title": "Ludwig Review: Local Training, Cloud Config Generator",
    "seoTitle": "Ludwig Review: Local Training, Cloud Config Generator",
    "intro": "[Ludwig](https://ludwig.ai) is an Apache-2.0 framework that trains, fine-tunes and serves models from a YAML file. This review rests on the repository, the documentation, the 0.18.5 release notes and part of the source code, read on 25 December 2026. PromptQuorum has not installed or tested Ludwig.",
    "metaDescription": "Ludwig trains and fine-tunes models on your own hardware, but its config generator calls a cloud model. Requirements, security fixes and alternatives.",
    "twitterDescription": "Ludwig review: a YAML-driven framework for training on your own machine. Its generate_config command is the part that calls a cloud model.",
    "audience": "Developers and data teams who want to fine-tune language models or train tabular and multimodal models without writing a training loop.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ludwig Review",
    "targetKeywords": [
      "ludwig review",
      "ludwig ai framework",
      "ludwig llm fine tuning",
      "ludwig yaml training"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA T4",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Ludwig lets you fine-tune language models and train other neural networks on your own hardware from one config file.** **Its `generate_config` command is different: it sends your task description to a cloud model from Anthropic or OpenAI.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Ludwig send my data to the cloud?",
        "answer": "Training with a local backend runs on your machine. The exceptions are features that call outside services, such as `generate_config`, Hugging Face downloads and uploads, or an experiment tracker you switch on.",
        "bullets": [
          "Needs Python 3.12 or newer.",
          "The LLM example asks for a GPU with at least 12 GiB of VRAM.",
          "Apple Metal support is marked experimental."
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
        "label": "What Is Ludwig?",
        "anchor": "what-is-ludwig"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "What the Sources Confirm",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Care Points",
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
            "text": "Ludwig is a declarative deep-learning framework: you describe inputs, outputs and training in YAML, and it runs the training."
          },
          {
            "type": "plain-terms",
            "text": "Instead of writing Python training code, you fill in a settings file, point it at your data and let your own computer or cluster train the model."
          }
        ],
        "items": [
          "Maintenance: version 0.18.5 was released on 25 December 2026, the same day as the latest commits read.",
          "Methods: supervised fine-tuning, DPO, KTO, ORPO, GRPO and LoRA-type adapters, plus tabular and multimodal models.",
          "Serving: a REST API, an OpenAI-compatible vLLM option and model export.",
          "Project: hosted by the Linux Foundation AI & Data; the FAQ says it began at Uber AI in 2019."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the project’s own repository, docs and source, read on 25 December 2026. PromptQuorum ran no training job, so speed and model quality are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Upgrade to 0.18.5 or newer.** Its notes list six security fixes, including Parquet and Feather files that could run code and storage credentials reaching MLflow or Aim.",
          "**Retrain some Ray models.** The same notes say workers did not synchronise, so models trained on Ray with more than one worker learned from only part of the data.",
          "**Budget for the GPU.** The documented Llama-2-7b QLoRA example asks for at least 12 GiB of VRAM and gated model access on Hugging Face.",
          "**Keep `generate_config` for harmless descriptions.** Do not put confidential details in the sentence you give it."
        ]
      },
      "overview": {
        "id": "what-is-ludwig",
        "title": "What Is Ludwig?",
        "content": [
          "**Ludwig is a Python library and command line for building models declaratively.** A config names the input features, the output features and the trainer; `ludwig train`, `predict` and `serve` do the rest.",
          "It covers LLM fine-tuning with LoRA and 4-bit QLoRA, and also classification, forecasting and other tasks on text, numbers, images and audio. The same config can move from one GPU to a Ray cluster by changing the backend."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "pip",
            "How to get it": "`pip install ludwig`"
          },
          {
            "Option": "LLM extras",
            "How to get it": "`pip install \"ludwig[llm]\"`"
          },
          {
            "Option": "All extras",
            "How to get it": "`pip install \"ludwig[full]\"`"
          },
          {
            "Option": "Docker",
            "How to get it": "[ludwigai](https://hub.docker.com/u/ludwigai): `ludwigai/ludwig`, `ludwigai/ludwig-gpu`"
          },
          {
            "Option": "Documentation",
            "How to get it": "[ludwig.ai](https://ludwig.ai/latest/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[ludwig-ai/ludwig](https://github.com/ludwig-ai/ludwig), Apache-2.0"
          }
        ],
        "note": "Ludwig is free under Apache-2.0. Base models downloaded through it have their own licences; check them before using a fine-tuned result."
      },
      "features": {
        "id": "key-features",
        "title": "What the Sources Confirm",
        "items": [
          "**Adapters.** LoRA, DoRA, VeRA and others, with 8-bit and 4-bit quantised training.",
          "**Alignment training.** DPO, KTO, ORPO and GRPO through the trainer type.",
          "**Hyperparameter search.** Ray Tune or Optuna.",
          "**Export.** SafeTensors, `torch.export`, ONNX and upload to the Hugging Face Hub."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Care Points",
        "content": [
          "**With `backend: local`, training runs on your own machine.** Base models and built-in datasets are downloaded, and uploading to the Hugging Face Hub is a command you run yourself.",
          "The source of `generate_config` builds a prompt from your task description and Ludwig’s schema and sends it to Anthropic by default, or to OpenAI, with your API key. That prompt does not read your dataset."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum read this function but did not inspect network traffic or audit the rest of the code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers who want repeatable fine-tuning** from a file they can version.",
          "**Data teams with mixed tabular and text data** who want one tool for both.",
          "**Users with a CUDA GPU or a cluster**; Mac users should treat Metal support as experimental."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Unsloth](/power-local-llm/unsloth-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0 core, AGPL-3.0 Studio",
            "Key difference": "Fine-tuning tool with a desktop-style Studio interface"
          },
          {
            "App": "[LLaMA Factory](/power-local-llm/llama-factory-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "LLM fine-tuning through a web interface or command line"
          },
          {
            "App": "[H2O LLM Studio](/power-local-llm/h2o-llm-studio-review)",
            "Platforms": "Linux, Windows via WSL2",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "No-code web app; its setup guide asks for 128 GB of RAM"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does Ludwig have a graphical interface?",
            "a": "The sources we read describe a config file, a command line, a Python API and a REST server, not a training web app."
          },
          {
            "q": "Can Ludwig run on a Mac?",
            "a": "The GPU guide calls Apple Metal support experimental and enables it with `LUDWIG_ENABLE_MPS=1`; it also notes that not all operations are supported."
          },
          {
            "q": "Who maintains Ludwig?",
            "a": "The documentation FAQ says the maintainers are mostly staff at Predibase, plus community contributors."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Ludwig suits people who prefer a config file to training code and have suitable hardware. It moves quickly: several releases appeared within days, and 0.18.5 fixed serious problems, so pin and update deliberately. For a web interface, look at the alternatives."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Ludwig repository and README](https://github.com/ludwig-ai/ludwig)",
          "[Release notes 0.18.5](https://github.com/ludwig-ai/ludwig/releases/tag/v0.18.5)",
          "[Source: config_generation.py](https://github.com/ludwig-ai/ludwig/blob/main/ludwig/config_generation.py)",
          "[LLM fine-tuning guide](https://ludwig.ai/latest/getting_started/llm_finetuning/)",
          "[GPU guide](https://ludwig.ai/latest/user_guide/gpus/)",
          "[Ludwig FAQ](https://ludwig.ai/latest/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Unsloth Review](/power-local-llm/unsloth-review): Fine-tuning tool with a desktop-style Studio interface",
          "[LLaMA Factory Review](/power-local-llm/llama-factory-review): LLM fine-tuning through a web interface or command line",
          "[H2O LLM Studio Review](/power-local-llm/h2o-llm-studio-review): No-code web app; its setup guide asks for 128 GB of RAM",
          "[Local AI App Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Ludwig Review: Local Training, Cloud Config Generator",
      "description": "Ludwig trains and fine-tunes models on your own hardware, but its config generator calls a cloud model. Requirements, security fixes and alternatives.",
      "url": "https://www.promptquorum.com/power-local-llm/ludwig-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Ludwig"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ludwig-review"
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
          "name": "Ludwig Review",
          "item": "https://www.promptquorum.com/power-local-llm/ludwig-review"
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
    "title": "Ludwig-Rezension: Lokales Training, Cloud-Konfiguration",
    "seoTitle": "Ludwig-Rezension: Lokales Training, Cloud-Konfiguration",
    "intro": "[Ludwig](https://ludwig.ai) ist ein Framework unter Apache-2.0, das Modelle aus einer YAML-Datei trainiert, feinabstimmt und bereitstellt. Grundlage sind Repository, Dokumentation, die Release-Notes zu 0.18.5 und Teile des Quellcodes, gelesen am 25. Dezember 2026. PromptQuorum hat Ludwig weder installiert noch getestet.",
    "metaDescription": "Ludwig trainiert Modelle auf eigener Hardware, doch sein Konfigurationsgenerator ruft ein Cloud-Modell auf. Anforderungen, Sicherheit, Alternativen.",
    "twitterDescription": "Ludwig-Rezension: Training per YAML auf dem eigenen Rechner. Der Befehl generate_config ist der Teil, der ein Cloud-Modell aufruft.",
    "audience": "Entwickler und Datenteams, die Sprachmodelle feinabstimmen oder Tabellen- und multimodale Modelle ohne eigene Trainingsschleife trainieren wollen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ludwig-Rezension",
    "targetKeywords": [
      "ludwig rezension",
      "ludwig ai framework",
      "ludwig llm fine-tuning",
      "ludwig yaml training"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA T4",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Mit Ludwig stimmen Sie Sprachmodelle fein und trainieren andere neuronale Netze aus einer Konfigurationsdatei auf eigener Hardware.** **Der Befehl `generate_config` ist anders: Er sendet Ihre Aufgabenbeschreibung an ein Cloud-Modell von Anthropic oder OpenAI.**",
    "quickAnswerTop": {
      "de": {
        "question": "Sendet Ludwig meine Daten in die Cloud?",
        "answer": "Training mit lokalem Backend läuft auf Ihrem Rechner. Ausnahmen sind Funktionen, die externe Dienste aufrufen, etwa `generate_config`, Downloads und Uploads bei Hugging Face oder ein von Ihnen aktivierter Experiment-Tracker.",
        "bullets": [
          "Benötigt Python 3.12 oder neuer.",
          "Das LLM-Beispiel verlangt eine GPU mit mindestens 12 GiB VRAM.",
          "Die Unterstützung für Apple Metal gilt als experimentell."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Ludwig?",
        "anchor": "what-is-ludwig"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Was die Quellen belegen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Vorsichtspunkte",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
            "text": "Ludwig ist ein deklaratives Deep-Learning-Framework: Sie beschreiben Eingaben, Ausgaben und Training in YAML, und es führt das Training aus."
          },
          {
            "type": "plain-terms",
            "text": "Statt Python-Trainingscode zu schreiben, füllen Sie eine Einstellungsdatei aus, verweisen auf Ihre Daten und lassen Ihren Rechner oder Cluster trainieren."
          }
        ],
        "items": [
          "Pflege: Version 0.18.5 erschien am 25. Dezember 2026, am selben Tag wie die zuletzt gelesenen Commits.",
          "Verfahren: überwachtes Fine-Tuning, DPO, KTO, ORPO, GRPO und Adapter wie LoRA, dazu Tabellen- und multimodale Modelle.",
          "Bereitstellung: REST-API, OpenAI-kompatibler Betrieb mit vLLM und Modellexport.",
          "Projekt: gehostet von der Linux Foundation AI & Data; laut FAQ 2019 bei Uber AI gestartet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Dokumentation und Quellcode des Projekts, gelesen am 25. Dezember 2026. PromptQuorum hat nichts trainiert; Tempo und Modellqualität sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Nutzen Sie mindestens 0.18.5.** Die Notes nennen sechs Sicherheitskorrekturen, darunter Parquet- und Feather-Dateien, die Code ausführen konnten, und Speicher-Zugangsdaten, die bei MLflow oder Aim landeten.",
          "**Trainieren Sie manche Ray-Modelle neu.** Laut denselben Notes synchronisierten die Worker nicht; Modelle aus Ray mit mehreren Workern lernten nur aus einem Teil der Daten.",
          "**Planen Sie die GPU ein.** Das dokumentierte QLoRA-Beispiel mit Llama-2-7b verlangt mindestens 12 GiB VRAM und Zugriffsfreigabe bei Hugging Face.",
          "**Geben Sie `generate_config` nur Unverfängliches.** Schreiben Sie keine vertraulichen Details in die Beschreibung."
        ]
      },
      "overview": {
        "id": "what-is-ludwig",
        "title": "Was ist Ludwig?",
        "content": [
          "**Ludwig ist eine Python-Bibliothek mit Kommandozeile, um Modelle deklarativ zu bauen.** Die Konfiguration nennt Eingaben, Ausgaben und Trainer; `ludwig train`, `predict` und `serve` erledigen den Rest.",
          "Es deckt LLM-Fine-Tuning mit LoRA und 4-Bit-QLoRA ab, außerdem Klassifikation, Prognosen und weitere Aufgaben mit Text, Zahlen, Bildern und Audio. Vom einzelnen Rechner zum Ray-Cluster wechselt man über das Backend."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "pip",
            "So bekommen Sie es": "`pip install ludwig`"
          },
          {
            "Option": "LLM-Zusätze",
            "So bekommen Sie es": "`pip install \"ludwig[llm]\"`"
          },
          {
            "Option": "Alle Zusätze",
            "So bekommen Sie es": "`pip install \"ludwig[full]\"`"
          },
          {
            "Option": "Docker",
            "So bekommen Sie es": "[ludwigai](https://hub.docker.com/u/ludwigai): `ludwigai/ludwig`, `ludwigai/ludwig-gpu`"
          },
          {
            "Option": "Dokumentation",
            "So bekommen Sie es": "[ludwig.ai](https://ludwig.ai/latest/)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[ludwig-ai/ludwig](https://github.com/ludwig-ai/ludwig), Apache-2.0"
          }
        ],
        "note": "Ludwig ist unter Apache-2.0 kostenlos. Heruntergeladene Basismodelle haben eigene Lizenzen; prüfen Sie diese vor der Nutzung eines feinabgestimmten Modells."
      },
      "features": {
        "id": "key-features",
        "title": "Was die Quellen belegen",
        "items": [
          "**Adapter.** LoRA, DoRA, VeRA und weitere, mit 8-Bit- und 4-Bit-Training.",
          "**Alignment.** DPO, KTO, ORPO und GRPO über den Trainertyp.",
          "**Hyperparametersuche.** Ray Tune oder Optuna.",
          "**Export.** SafeTensors, `torch.export`, ONNX und Upload zum Hugging Face Hub."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Vorsichtspunkte",
        "content": [
          "**Mit `backend: local` läuft das Training auf Ihrem Rechner.** Basismodelle und eingebaute Datensätze werden heruntergeladen; den Upload zum Hugging Face Hub starten Sie selbst.",
          "Der Quellcode von `generate_config` baut aus Ihrer Aufgabenbeschreibung und Ludwigs Schema einen Prompt und sendet ihn mit Ihrem API-Schlüssel standardmäßig an Anthropic, alternativ an OpenAI. Dieser Prompt liest Ihren Datensatz nicht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat diese Funktion gelesen, aber weder den Netzwerkverkehr noch den übrigen Code geprüft."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Entwickler, die wiederholbares Fine-Tuning** aus einer versionierbaren Datei wollen.",
          "**Datenteams mit Tabellen- und Textdaten**, die ein Werkzeug für beides suchen.",
          "**Nutzer mit CUDA-GPU oder Cluster**; auf dem Mac gilt Metal als experimentell."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Konkurrenten und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Unsloth](/de/power-local-llm/unsloth-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Kern Apache-2.0, Studio AGPL-3.0",
            "Wichtigster Unterschied": "Fine-Tuning-Werkzeug mit grafischem Studio"
          },
          {
            "App": "[LLaMA Factory](/de/power-local-llm/llama-factory-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "LLM-Fine-Tuning per Weboberfläche oder Kommandozeile"
          },
          {
            "App": "[H2O LLM Studio](/de/power-local-llm/h2o-llm-studio-review)",
            "Plattformen": "Linux, Windows über WSL2",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Web-App ohne Code; die Anleitung verlangt 128 GB RAM"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Hat Ludwig eine grafische Oberfläche?",
            "a": "Die gelesenen Quellen beschreiben Konfigurationsdatei, Kommandozeile, Python-API und REST-Server, keine Web-App zum Trainieren."
          },
          {
            "q": "Läuft Ludwig auf dem Mac?",
            "a": "Der GPU-Leitfaden nennt Apple Metal experimentell, aktiviert per `LUDWIG_ENABLE_MPS=1`, und weist darauf hin, dass nicht alle Operationen unterstützt werden."
          },
          {
            "q": "Wer pflegt Ludwig?",
            "a": "Laut FAQ der Dokumentation überwiegend Mitarbeitende von Predibase sowie Beitragende aus der Community."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Ludwig passt zu allen, die lieber eine Konfigurationsdatei als Trainingscode pflegen und passende Hardware haben. Die Entwicklung ist schnell: Binnen weniger Tage erschienen mehrere Releases, und 0.18.5 behob ernste Probleme, also gezielt festschreiben und aktualisieren. Für eine Weboberfläche siehe die Alternativen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Ludwig-Repository mit README](https://github.com/ludwig-ai/ludwig)",
          "[Release-Notes 0.18.5](https://github.com/ludwig-ai/ludwig/releases/tag/v0.18.5)",
          "[Quellcode: config_generation.py](https://github.com/ludwig-ai/ludwig/blob/main/ludwig/config_generation.py)",
          "[Anleitung zum LLM-Fine-Tuning](https://ludwig.ai/latest/getting_started/llm_finetuning/)",
          "[GPU-Leitfaden](https://ludwig.ai/latest/user_guide/gpus/)",
          "[Ludwig-FAQ](https://ludwig.ai/latest/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Unsloth-Rezension](/de/power-local-llm/unsloth-review): Fine-Tuning-Werkzeug mit grafischem Studio",
          "[LLaMA Factory-Rezension](/de/power-local-llm/llama-factory-review): LLM-Fine-Tuning per Weboberfläche oder Kommandozeile",
          "[H2O LLM Studio-Rezension](/de/power-local-llm/h2o-llm-studio-review): Web-App ohne Code; die Anleitung verlangt 128 GB RAM",
          "[Verzeichnis lokaler KI-Apps](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Análisis de Ludwig: entreno local, configurador en la nube",
    "seoTitle": "Análisis de Ludwig: entreno local, configurador en la nube",
    "intro": "[Ludwig](https://ludwig.ai) es un framework Apache-2.0 que entrena, ajusta y sirve modelos a partir de un archivo YAML. Este análisis se basa en el repositorio, la documentación, las notas de la versión 0.18.5 y parte del código fuente, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Ludwig.",
    "metaDescription": "Ludwig entrena modelos en tu propio hardware, pero su generador de configuración llama a un modelo en la nube. Requisitos, seguridad y alternativas.",
    "twitterDescription": "Análisis de Ludwig: entrenamiento por YAML en tu máquina. El comando generate_config es la parte que llama a un modelo en la nube.",
    "audience": "Desarrolladores y equipos de datos que quieren ajustar modelos de lenguaje o entrenar modelos tabulares y multimodales sin escribir el bucle.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análisis de Ludwig",
    "targetKeywords": [
      "análisis ludwig",
      "ludwig ai framework",
      "ludwig fine tuning llm",
      "entrenar con yaml ludwig"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA T4",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Con Ludwig puedes ajustar modelos de lenguaje y entrenar otras redes neuronales en tu hardware a partir de un archivo de configuración.** **El comando `generate_config` es distinto: envía la descripción de tu tarea a un modelo en la nube de Anthropic u OpenAI.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Ludwig envía mis datos a la nube?",
        "answer": "El entrenamiento con backend local ocurre en tu máquina. Las excepciones son las funciones que llaman a servicios externos, como `generate_config`, las descargas y subidas a Hugging Face o un registro de experimentos que actives.",
        "bullets": [
          "Requiere Python 3.12 o posterior.",
          "El ejemplo de LLM pide una GPU con al menos 12 GiB de VRAM.",
          "El soporte de Apple Metal es experimental."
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
        "label": "¿Qué es Ludwig?",
        "anchor": "what-is-ludwig"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Lo que confirman las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y precauciones",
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
            "text": "Ludwig es un framework declarativo de aprendizaje profundo: describes entradas, salidas y entrenamiento en YAML y él entrena."
          },
          {
            "type": "plain-terms",
            "text": "En lugar de programar el entrenamiento en Python, rellenas un archivo de ajustes, señalas tus datos y tu ordenador o clúster entrena el modelo."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.18.5 salió el 25 de diciembre de 2026, el mismo día que los últimos commits leídos.",
          "Métodos: ajuste supervisado, DPO, KTO, ORPO, GRPO y adaptadores tipo LoRA, además de modelos tabulares y multimodales.",
          "Servicio: API REST, opción vLLM compatible con OpenAI y exportación de modelos.",
          "Proyecto: alojado por Linux Foundation AI & Data; según sus preguntas frecuentes, nació en Uber AI en 2019."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, la documentación y el código del proyecto, leídos el 25 de diciembre de 2026. PromptQuorum no entrenó nada; la velocidad y la calidad no están evaluadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Usa la 0.18.5 o posterior.** Sus notas enumeran seis correcciones de seguridad, entre ellas archivos Parquet y Feather que podían ejecutar código y credenciales de almacenamiento que llegaban a MLflow o Aim.",
          "**Vuelve a entrenar algunos modelos de Ray.** Las mismas notas dicen que los workers no se sincronizaban, así que los modelos con varios workers aprendían solo de parte de los datos.",
          "**Cuenta con la GPU.** El ejemplo documentado de QLoRA con Llama-2-7b pide al menos 12 GiB de VRAM y acceso autorizado en Hugging Face.",
          "**Usa `generate_config` solo con descripciones inocuas.** No escribas datos confidenciales en ellas."
        ]
      },
      "overview": {
        "id": "what-is-ludwig",
        "title": "¿Qué es Ludwig?",
        "content": [
          "**Ludwig es una biblioteca de Python con línea de comandos para crear modelos de forma declarativa.** La configuración indica entradas, salidas y entrenador; `ludwig train`, `predict` y `serve` hacen el resto.",
          "Cubre el ajuste de LLM con LoRA y QLoRA de 4 bits, además de clasificación, previsión y otras tareas con texto, números, imágenes y audio. Para pasar a un clúster Ray se cambia el backend."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "pip",
            "Cómo obtenerlo": "`pip install ludwig`"
          },
          {
            "Opción": "Extras para LLM",
            "Cómo obtenerlo": "`pip install \"ludwig[llm]\"`"
          },
          {
            "Opción": "Todos los extras",
            "Cómo obtenerlo": "`pip install \"ludwig[full]\"`"
          },
          {
            "Opción": "Docker",
            "Cómo obtenerlo": "[ludwigai](https://hub.docker.com/u/ludwigai): `ludwigai/ludwig`, `ludwigai/ludwig-gpu`"
          },
          {
            "Opción": "Documentación",
            "Cómo obtenerlo": "[ludwig.ai](https://ludwig.ai/latest/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[ludwig-ai/ludwig](https://github.com/ludwig-ai/ludwig), Apache-2.0"
          }
        ],
        "note": "Ludwig es gratuito bajo Apache-2.0. Los modelos base descargados tienen sus propias licencias; revísalas antes de usar el resultado."
      },
      "features": {
        "id": "key-features",
        "title": "Lo que confirman las fuentes",
        "items": [
          "**Adaptadores.** LoRA, DoRA, VeRA y otros, con entrenamiento cuantizado de 8 y 4 bits.",
          "**Alineamiento.** DPO, KTO, ORPO y GRPO según el tipo de entrenador.",
          "**Búsqueda de hiperparámetros.** Ray Tune u Optuna.",
          "**Exportación.** SafeTensors, `torch.export`, ONNX y subida a Hugging Face Hub."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y precauciones",
        "content": [
          "**Con `backend: local`, el entrenamiento ocurre en tu máquina.** Los modelos base y los conjuntos de datos incluidos se descargan, y la subida a Hugging Face Hub la ejecutas tú.",
          "El código de `generate_config` compone un prompt con tu descripción y el esquema de Ludwig y lo envía con tu clave de API a Anthropic por defecto, o a OpenAI. Ese prompt no lee tu conjunto de datos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum leyó esta función, pero no inspeccionó el tráfico de red ni auditó el resto del código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores que quieren ajustes repetibles** desde un archivo versionable.",
          "**Equipos de datos con tablas y texto** que buscan una sola herramienta.",
          "**Usuarios con GPU CUDA o clúster**; en Mac, Metal es experimental."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[Unsloth](/es/power-local-llm/unsloth-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / núcleo Apache-2.0, Studio AGPL-3.0",
            "Diferencia principal": "Herramienta de ajuste con interfaz gráfica Studio"
          },
          {
            "App": "[LLaMA Factory](/es/power-local-llm/llama-factory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Ajuste de LLM por interfaz web o línea de comandos"
          },
          {
            "App": "[H2O LLM Studio](/es/power-local-llm/h2o-llm-studio-review)",
            "Plataformas": "Linux, Windows con WSL2",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "App web sin código; su guía pide 128 GB de RAM"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Tiene Ludwig interfaz gráfica?",
            "a": "Las fuentes leídas describen archivo de configuración, línea de comandos, API de Python y servidor REST, no una app web de entrenamiento."
          },
          {
            "q": "¿Funciona en Mac?",
            "a": "La guía de GPU califica Apple Metal de experimental, se activa con `LUDWIG_ENABLE_MPS=1` y advierte que no todas las operaciones están soportadas."
          },
          {
            "q": "¿Quién mantiene Ludwig?",
            "a": "Según las preguntas frecuentes de la documentación, sobre todo personal de Predibase y colaboradores de la comunidad."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Ludwig encaja con quien prefiere un archivo de configuración al código de entrenamiento y tiene hardware adecuado. Avanza deprisa: hubo varias versiones en pocos días y la 0.18.5 corrigió problemas serios, así que fija versiones y actualiza con criterio. Si quieres interfaz web, mira las alternativas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README de Ludwig](https://github.com/ludwig-ai/ludwig)",
          "[Notas de la versión 0.18.5](https://github.com/ludwig-ai/ludwig/releases/tag/v0.18.5)",
          "[Código: config_generation.py](https://github.com/ludwig-ai/ludwig/blob/main/ludwig/config_generation.py)",
          "[Guía de ajuste de LLM](https://ludwig.ai/latest/getting_started/llm_finetuning/)",
          "[Guía de GPU](https://ludwig.ai/latest/user_guide/gpus/)",
          "[Preguntas frecuentes](https://ludwig.ai/latest/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Unsloth](/es/power-local-llm/unsloth-review): Herramienta de ajuste con interfaz gráfica Studio",
          "[Análisis de LLaMA Factory](/es/power-local-llm/llama-factory-review): Ajuste de LLM por interfaz web o línea de comandos",
          "[Análisis de H2O LLM Studio](/es/power-local-llm/h2o-llm-studio-review): App web sin código; su guía pide 128 GB de RAM",
          "[Directorio de apps de IA local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "title": "Test de Ludwig : entraînement local, configurateur cloud",
    "seoTitle": "Test de Ludwig : entraînement local, configurateur cloud",
    "intro": "[Ludwig](https://ludwig.ai) est un framework Apache-2.0 qui entraîne, affine et sert des modèles à partir d’un fichier YAML. Ce test s’appuie sur le dépôt, la documentation, les notes de la version 0.18.5 et une partie du code source, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Ludwig.",
    "metaDescription": "Ludwig entraîne des modèles sur votre matériel, mais son générateur de configuration appelle un modèle en ligne. Prérequis, sécurité et alternatives.",
    "twitterDescription": "Test de Ludwig : entraînement par YAML sur votre machine. La commande generate_config est la partie qui appelle un modèle en ligne.",
    "audience": "Développeurs et équipes data qui veulent affiner des modèles de langage ou entraîner des modèles tabulaires et multimodaux sans écrire la boucle.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Test de Ludwig",
    "targetKeywords": [
      "test ludwig",
      "ludwig ai framework",
      "ludwig fine-tuning llm",
      "entraînement yaml ludwig"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA T4",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Ludwig permet d’affiner des modèles de langage et d’entraîner d’autres réseaux sur votre matériel à partir d’un fichier de configuration.** **La commande `generate_config` fait exception : elle envoie la description de votre tâche à un modèle en ligne d’Anthropic ou d’OpenAI.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Ludwig envoie-t-il mes données dans le cloud ?",
        "answer": "L’entraînement avec un backend local se fait sur votre machine. Les exceptions sont les fonctions qui appellent un service externe, comme `generate_config`, les téléchargements et envois Hugging Face ou un suivi d’expériences que vous activez.",
        "bullets": [
          "Nécessite Python 3.12 ou plus récent.",
          "L’exemple LLM demande un GPU d’au moins 12 Gio de VRAM.",
          "La prise en charge d’Apple Metal est expérimentale."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Ludwig ?",
        "anchor": "what-is-ludwig"
      },
      {
        "label": "Où le trouver",
        "anchor": "get-it"
      },
      {
        "label": "Ce que confirment les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et points de vigilance",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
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
        "label": "Pour aller plus loin",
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
            "text": "Ludwig est un framework déclaratif d’apprentissage profond : vous décrivez entrées, sorties et entraînement en YAML, et il entraîne."
          },
          {
            "type": "plain-terms",
            "text": "Au lieu de coder l’entraînement en Python, vous remplissez un fichier de réglages, indiquez vos données et laissez votre machine ou grappe entraîner le modèle."
          }
        ],
        "items": [
          "Maintenance : la version 0.18.5 est sortie le 25 décembre 2026, le même jour que les derniers commits lus.",
          "Méthodes : affinage supervisé, DPO, KTO, ORPO, GRPO et adaptateurs de type LoRA, plus des modèles tabulaires et multimodaux.",
          "Mise à disposition : API REST, option vLLM compatible OpenAI et export des modèles.",
          "Projet : hébergé par la Linux Foundation AI & Data ; selon la FAQ, né chez Uber AI en 2019."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le dépôt, la documentation et le code du projet, lus le 25 décembre 2026. PromptQuorum n’a rien entraîné ; vitesse et qualité ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Passez au moins à la 0.18.5.** Ses notes citent six correctifs de sécurité, dont des fichiers Parquet et Feather pouvant exécuter du code et des identifiants de stockage transmis à MLflow ou Aim.",
          "**Réentraînez certains modèles Ray.** Les mêmes notes indiquent que les workers ne se synchronisaient pas : avec plusieurs workers, le modèle n’apprenait que sur une partie des données.",
          "**Prévoyez le GPU.** L’exemple QLoRA documenté avec Llama-2-7b demande au moins 12 Gio de VRAM et un accès autorisé sur Hugging Face.",
          "**Ne donnez à `generate_config` que des descriptions anodines.** N’y écrivez rien de confidentiel."
        ]
      },
      "overview": {
        "id": "what-is-ludwig",
        "title": "Qu’est-ce que Ludwig ?",
        "content": [
          "**Ludwig est une bibliothèque Python avec ligne de commande pour créer des modèles de façon déclarative.** La configuration indique entrées, sorties et entraîneur ; `ludwig train`, `predict` et `serve` font le reste.",
          "Il couvre l’affinage de LLM avec LoRA et QLoRA 4 bits, ainsi que la classification, la prévision et d’autres tâches sur texte, nombres, images et audio. Pour passer à une grappe Ray, on change le backend."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le trouver",
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "pip",
            "Comment l’obtenir": "`pip install ludwig`"
          },
          {
            "Option": "Extras LLM",
            "Comment l’obtenir": "`pip install \"ludwig[llm]\"`"
          },
          {
            "Option": "Tous les extras",
            "Comment l’obtenir": "`pip install \"ludwig[full]\"`"
          },
          {
            "Option": "Docker",
            "Comment l’obtenir": "[ludwigai](https://hub.docker.com/u/ludwigai): `ludwigai/ludwig`, `ludwigai/ludwig-gpu`"
          },
          {
            "Option": "Documentation",
            "Comment l’obtenir": "[ludwig.ai](https://ludwig.ai/latest/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[ludwig-ai/ludwig](https://github.com/ludwig-ai/ludwig), Apache-2.0"
          }
        ],
        "note": "Ludwig est gratuit sous Apache-2.0. Les modèles de base téléchargés ont leurs propres licences ; vérifiez-les avant d’utiliser le résultat."
      },
      "features": {
        "id": "key-features",
        "title": "Ce que confirment les sources",
        "items": [
          "**Adaptateurs.** LoRA, DoRA, VeRA et d’autres, avec entraînement quantifié en 8 et 4 bits.",
          "**Alignement.** DPO, KTO, ORPO et GRPO selon le type d’entraîneur.",
          "**Recherche d’hyperparamètres.** Ray Tune ou Optuna.",
          "**Export.** SafeTensors, `torch.export`, ONNX et envoi vers le Hugging Face Hub."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et points de vigilance",
        "content": [
          "**Avec `backend: local`, l’entraînement se déroule sur votre machine.** Les modèles de base et les jeux de données intégrés sont téléchargés, et l’envoi vers le Hub est une commande que vous lancez.",
          "Le code de `generate_config` compose une requête avec votre description et le schéma de Ludwig, puis l’envoie avec votre clé d’API à Anthropic par défaut, ou à OpenAI. Cette requête ne lit pas votre jeu de données."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum a lu cette fonction, sans inspecter le trafic réseau ni auditer le reste du code."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les développeurs qui veulent un affinage reproductible** depuis un fichier versionné.",
          "**Les équipes data mêlant tableaux et texte** qui cherchent un seul outil.",
          "**Les détenteurs d’un GPU CUDA ou d’une grappe** ; sur Mac, Metal reste expérimental."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Principale différence"
        ],
        "rows": [
          {
            "Application": "[Unsloth](/fr/power-local-llm/unsloth-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / cœur Apache-2.0, Studio AGPL-3.0",
            "Principale différence": "Outil d’affinage avec une interface graphique Studio"
          },
          {
            "Application": "[LLaMA Factory](/fr/power-local-llm/llama-factory-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Principale différence": "Affinage de LLM par interface web ou ligne de commande"
          },
          {
            "Application": "[H2O LLM Studio](/fr/power-local-llm/h2o-llm-studio-review)",
            "Plateformes": "Linux, Windows via WSL2",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Principale différence": "Application web sans code ; son guide demande 128 Go de RAM"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Ludwig a-t-il une interface graphique ?",
            "a": "Les sources lues décrivent un fichier de configuration, une ligne de commande, une API Python et un serveur REST, pas d’application web d’entraînement."
          },
          {
            "q": "Fonctionne-t-il sur Mac ?",
            "a": "Le guide GPU qualifie Apple Metal d’expérimental, activé par `LUDWIG_ENABLE_MPS=1`, et précise que toutes les opérations ne sont pas prises en charge."
          },
          {
            "q": "Qui maintient Ludwig ?",
            "a": "Selon la FAQ de la documentation, surtout des salariés de Predibase et des contributeurs de la communauté."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Ludwig convient à qui préfère un fichier de configuration au code d’entraînement et dispose du matériel adapté. Il évolue vite : plusieurs versions en quelques jours, et la 0.18.5 a corrigé des problèmes sérieux ; figez et mettez à jour avec méthode. Pour une interface web, voyez les alternatives."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README de Ludwig](https://github.com/ludwig-ai/ludwig)",
          "[Notes de version 0.18.5](https://github.com/ludwig-ai/ludwig/releases/tag/v0.18.5)",
          "[Code : config_generation.py](https://github.com/ludwig-ai/ludwig/blob/main/ludwig/config_generation.py)",
          "[Guide d’affinage de LLM](https://ludwig.ai/latest/getting_started/llm_finetuning/)",
          "[Guide GPU](https://ludwig.ai/latest/user_guide/gpus/)",
          "[FAQ de Ludwig](https://ludwig.ai/latest/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Test de Unsloth](/fr/power-local-llm/unsloth-review): Outil d’affinage avec une interface graphique Studio",
          "[Test de LLaMA Factory](/fr/power-local-llm/llama-factory-review): Affinage de LLM par interface web ou ligne de commande",
          "[Test de H2O LLM Studio](/fr/power-local-llm/h2o-llm-studio-review): Application web sans code ; son guide demande 128 Go de RAM",
          "[Annuaire des applications d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    "title": "Ludwigレビュー：学習はローカル、設定生成はクラウド",
    "seoTitle": "Ludwigレビュー：学習はローカル、設定生成はクラウド",
    "intro": "[Ludwig](https://ludwig.ai)は、YAMLファイルからモデルの学習・微調整・配信を行うApache-2.0のフレームワークです。リポジトリ、ドキュメント、0.18.5のリリースノート、ソースの一部を2026年12月25日に確認して書いています。PromptQuorumはインストールも動作確認もしていません。",
    "metaDescription": "Ludwigは手元の環境でモデルを学習・微調整できますが、設定生成コマンドはクラウドのモデルを呼び出します。必要環境、セキュリティ修正、代替を解説。",
    "twitterDescription": "Ludwigレビュー：YAMLで自分のマシンを使って学習できます。ただし generate_config はクラウドのモデルを呼び出します。",
    "audience": "学習ループを書かずに言語モデルの微調整や表形式・マルチモーダルモデルの学習をしたい開発者やデータチーム。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ludwigレビュー",
    "targetKeywords": [
      "ludwig レビュー",
      "ludwig ai フレームワーク",
      "ludwig llm ファインチューニング",
      "ludwig yaml 学習"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA T4",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Ludwigは1つの設定ファイルから、手元のハードウェアで言語モデルの微調整やほかのニューラルネットの学習ができます。** **ただし `generate_config` は別で、課題の説明文をAnthropicまたはOpenAIのクラウドモデルに送ります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Ludwigはデータをクラウドに送りますか？",
        "answer": "ローカルバックエンドでの学習は手元で実行されます。例外は `generate_config`、Hugging Faceのダウンロードやアップロード、自分で有効にした実験管理ツールなど、外部サービスを呼ぶ機能です。",
        "bullets": [
          "Python 3.12以上が必要です。",
          "LLMの例は12 GiB以上のVRAMを持つGPUを求めています。",
          "Apple Metal対応は実験的とされています。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Ludwigとは",
        "anchor": "what-is-ludwig"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "資料で確認できること",
        "anchor": "key-features"
      },
      {
        "label": "データの流れと注意点",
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
            "text": "Ludwigは宣言型の深層学習フレームワークで、入力・出力・学習内容をYAMLに書けば学習を実行します。"
          },
          {
            "type": "plain-terms",
            "text": "Pythonで学習コードを書く代わりに設定ファイルを用意し、データを指定すれば、手元のPCやクラスタがモデルを学習します。"
          }
        ],
        "items": [
          "更新状況：0.18.5は2026年12月25日公開で、確認した最新コミットと同じ日です。",
          "手法：教師あり微調整、DPO、KTO、ORPO、GRPO、LoRA系アダプタに加え、表形式やマルチモーダルにも対応。",
          "配信：REST API、OpenAI互換のvLLM構成、モデルの書き出し。",
          "プロジェクト：Linux Foundation AI & Dataがホストし、FAQによれば2019年にUber AIで始まりました。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認したリポジトリ、ドキュメント、ソースに基づきます。学習は実行しておらず、速度や品質は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "items": [
          "**0.18.5以上を使ってください。** リリースノートは6件のセキュリティ修正を挙げています。ParquetやFeatherのファイルでコードが実行される問題や、ストレージ認証情報がMLflowやAimに渡る問題を含みます。",
          "**Rayで学習した一部のモデルは再学習が必要です。** 同ノートによれば、ワーカーが同期されておらず、複数ワーカーで学習したモデルはデータの一部しか学んでいませんでした。",
          "**GPUを用意してください。** Llama-2-7bのQLoRAの例は12 GiB以上のVRAMとHugging Faceでのアクセス承認を求めます。",
          "**`generate_config` には差し支えない説明だけを渡してください。** 機密情報は書かないでください。"
        ]
      },
      "overview": {
        "id": "what-is-ludwig",
        "title": "Ludwigとは",
        "content": [
          "**LudwigはモデルをYAMLで宣言的に作るPythonライブラリとCLIです。** 設定に入力、出力、トレーナーを書くと、`ludwig train`、`predict`、`serve` が処理します。",
          "LoRAや4ビットQLoRAによるLLM微調整のほか、テキスト・数値・画像・音声を使う分類や予測にも対応します。バックエンドを変えればRayクラスタにも移れます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "pip",
            "入手方法": "`pip install ludwig`"
          },
          {
            "項目": "LLM用追加",
            "入手方法": "`pip install \"ludwig[llm]\"`"
          },
          {
            "項目": "全機能",
            "入手方法": "`pip install \"ludwig[full]\"`"
          },
          {
            "項目": "Docker",
            "入手方法": "[ludwigai](https://hub.docker.com/u/ludwigai): `ludwigai/ludwig`, `ludwigai/ludwig-gpu`"
          },
          {
            "項目": "ドキュメント",
            "入手方法": "[ludwig.ai](https://ludwig.ai/latest/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[ludwig-ai/ludwig](https://github.com/ludwig-ai/ludwig), Apache-2.0"
          }
        ],
        "note": "LudwigはApache-2.0で無料です。取得する基盤モデルには別のライセンスがあるため、微調整結果を使う前に確認してください。"
      },
      "features": {
        "id": "key-features",
        "title": "資料で確認できること",
        "items": [
          "**アダプタ。** LoRA、DoRA、VeRAなど。8ビット・4ビット量子化学習に対応。",
          "**アライメント学習。** トレーナー種別でDPO、KTO、ORPO、GRPOを選択。",
          "**ハイパーパラメータ探索。** Ray TuneまたはOptuna。",
          "**書き出し。** SafeTensors、`torch.export`、ONNX、Hugging Face Hubへのアップロード。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れと注意点",
        "content": [
          "**`backend: local` なら学習は手元で実行されます。** 基盤モデルや内蔵データセットはダウンロードされ、Hubへのアップロードは自分で実行するコマンドです。",
          "`generate_config` のソースは、課題の説明とLudwigのスキーマからプロンプトを組み、APIキーを使って既定ではAnthropic、指定すればOpenAIに送ります。このプロンプトはデータセットを読み込みません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはこの関数を読みましたが、通信内容や他のコードは監査していません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**バージョン管理できる設定ファイル**で再現性のある微調整をしたい開発者。",
          "**表データと文章が混在する**データチーム。",
          "**CUDA対応GPUやクラスタを持つ人**。MacのMetal対応は実験的です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Unsloth](/ja/power-local-llm/unsloth-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／本体Apache-2.0、StudioはAGPL-3.0",
            "主な違い": "Studioの画面を持つ微調整ツール"
          },
          {
            "アプリ": "[LLaMA Factory](/ja/power-local-llm/llama-factory-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "WebまたはCLIでLLMを微調整"
          },
          {
            "アプリ": "[H2O LLM Studio](/ja/power-local-llm/h2o-llm-studio-review)",
            "対応環境": "Linux、WindowsはWSL2",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "コード不要のWebアプリ。導入ガイドはRAM 128GBを要求"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "グラフィカルな画面はありますか？",
            "a": "確認した資料にあるのは設定ファイル、CLI、Python API、RESTサーバーで、学習用Webアプリはありません。"
          },
          {
            "q": "Macで動きますか？",
            "a": "GPUガイドはApple Metalを実験的とし、`LUDWIG_ENABLE_MPS=1` で有効化します。未対応の演算もあると注記しています。"
          },
          {
            "q": "誰が保守していますか？",
            "a": "ドキュメントのFAQによれば、主にPredibaseの社員とコミュニティの貢献者です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "学習コードより設定ファイルを好み、適した機材がある人に向いています。開発は速く、数日で複数のリリースがあり、0.18.5は重大な問題を修正しました。版を固定し、計画的に更新してください。Web画面が必要なら代替ツールを検討してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Ludwigリポジトリ（README）](https://github.com/ludwig-ai/ludwig)",
          "[0.18.5リリースノート](https://github.com/ludwig-ai/ludwig/releases/tag/v0.18.5)",
          "[ソース：config_generation.py](https://github.com/ludwig-ai/ludwig/blob/main/ludwig/config_generation.py)",
          "[LLM微調整ガイド](https://ludwig.ai/latest/getting_started/llm_finetuning/)",
          "[GPUガイド](https://ludwig.ai/latest/user_guide/gpus/)",
          "[Ludwig FAQ](https://ludwig.ai/latest/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Unslothレビュー](/ja/power-local-llm/unsloth-review): Studioの画面を持つ微調整ツール",
          "[LLaMA Factoryレビュー](/ja/power-local-llm/llama-factory-review): WebまたはCLIでLLMを微調整",
          "[H2O LLM Studioレビュー](/ja/power-local-llm/h2o-llm-studio-review): コード不要のWebアプリ。導入ガイドはRAM 128GBを要求",
          "[ローカルAIアプリ一覧](/ja/directory)：ローカルAIツールの総合カタログです。"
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
    "title": "Análise do Ludwig: treino local, configurador na nuvem",
    "seoTitle": "Análise do Ludwig: treino local, configurador na nuvem",
    "intro": "O [Ludwig](https://ludwig.ai) é um framework Apache-2.0 que treina, ajusta e serve modelos a partir de um arquivo YAML. Esta análise se baseia no repositório, na documentação, nas notas da versão 0.18.5 e em parte do código-fonte, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Ludwig.",
    "metaDescription": "O Ludwig treina modelos no seu próprio hardware, mas o gerador de configuração chama um modelo na nuvem. Requisitos, segurança e alternativas.",
    "twitterDescription": "Análise do Ludwig: treinamento por YAML na sua máquina. O comando generate_config é a parte que chama um modelo na nuvem.",
    "audience": "Desenvolvedores e equipes de dados que querem ajustar modelos de linguagem ou treinar modelos tabulares e multimodais sem escrever o laço.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Ludwig",
    "targetKeywords": [
      "análise ludwig",
      "ludwig ai framework",
      "ludwig fine-tuning llm",
      "treinar com yaml ludwig"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA T4",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Com o Ludwig você ajusta modelos de linguagem e treina outras redes neurais no seu hardware a partir de um arquivo de configuração.** **O comando `generate_config` é diferente: ele envia a descrição da tarefa a um modelo na nuvem da Anthropic ou da OpenAI.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Ludwig envia meus dados para a nuvem?",
        "answer": "O treinamento com backend local roda na sua máquina. As exceções são funções que chamam serviços externos, como `generate_config`, downloads e uploads no Hugging Face ou um registro de experimentos que você ativar.",
        "bullets": [
          "Exige Python 3.12 ou mais recente.",
          "O exemplo de LLM pede GPU com pelo menos 12 GiB de VRAM.",
          "O suporte a Apple Metal é experimental."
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
        "label": "O que é Ludwig?",
        "anchor": "what-is-ludwig"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "O que as fontes confirmam",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e cuidados",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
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
            "text": "O Ludwig é um framework declarativo de aprendizado profundo: você descreve entradas, saídas e treino em YAML e ele treina."
          },
          {
            "type": "plain-terms",
            "text": "Em vez de programar o treino em Python, você preenche um arquivo de ajustes, aponta os dados e deixa o computador ou cluster treinar o modelo."
          }
        ],
        "items": [
          "Manutenção: a versão 0.18.5 saiu em 25 de dezembro de 2026, mesmo dia dos últimos commits lidos.",
          "Métodos: ajuste supervisionado, DPO, KTO, ORPO, GRPO e adaptadores do tipo LoRA, além de modelos tabulares e multimodais.",
          "Disponibilização: API REST, opção vLLM compatível com OpenAI e exportação de modelos.",
          "Projeto: hospedado pela Linux Foundation AI & Data; segundo o FAQ, começou na Uber AI em 2019."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório, na documentação e no código do projeto, lidos em 25 de dezembro de 2026. A PromptQuorum não treinou nada; velocidade e qualidade não foram avaliadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Use a 0.18.5 ou mais nova.** As notas listam seis correções de segurança, entre elas arquivos Parquet e Feather capazes de executar código e credenciais de armazenamento que chegavam ao MLflow ou Aim.",
          "**Retreine alguns modelos do Ray.** As mesmas notas dizem que os workers não se sincronizavam; com vários workers, o modelo aprendia só parte dos dados.",
          "**Planeje a GPU.** O exemplo documentado de QLoRA com Llama-2-7b pede pelo menos 12 GiB de VRAM e acesso liberado no Hugging Face.",
          "**Dê ao `generate_config` apenas descrições inofensivas.** Não escreva nada confidencial nelas."
        ]
      },
      "overview": {
        "id": "what-is-ludwig",
        "title": "O que é Ludwig?",
        "content": [
          "**O Ludwig é uma biblioteca Python com linha de comando para criar modelos de forma declarativa.** A configuração define entradas, saídas e treinador; `ludwig train`, `predict` e `serve` fazem o resto.",
          "Ele cobre ajuste de LLM com LoRA e QLoRA de 4 bits, além de classificação, previsão e outras tarefas com texto, números, imagens e áudio. Para ir a um cluster Ray, basta mudar o backend."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "pip",
            "Como obter": "`pip install ludwig`"
          },
          {
            "Opção": "Extras de LLM",
            "Como obter": "`pip install \"ludwig[llm]\"`"
          },
          {
            "Opção": "Todos os extras",
            "Como obter": "`pip install \"ludwig[full]\"`"
          },
          {
            "Opção": "Docker",
            "Como obter": "[ludwigai](https://hub.docker.com/u/ludwigai): `ludwigai/ludwig`, `ludwigai/ludwig-gpu`"
          },
          {
            "Opção": "Documentação",
            "Como obter": "[ludwig.ai](https://ludwig.ai/latest/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[ludwig-ai/ludwig](https://github.com/ludwig-ai/ludwig), Apache-2.0"
          }
        ],
        "note": "O Ludwig é gratuito sob Apache-2.0. Os modelos base baixados têm licenças próprias; confira antes de usar o resultado."
      },
      "features": {
        "id": "key-features",
        "title": "O que as fontes confirmam",
        "items": [
          "**Adaptadores.** LoRA, DoRA, VeRA e outros, com treino quantizado em 8 e 4 bits.",
          "**Alinhamento.** DPO, KTO, ORPO e GRPO pelo tipo de treinador.",
          "**Busca de hiperparâmetros.** Ray Tune ou Optuna.",
          "**Exportação.** SafeTensors, `torch.export`, ONNX e envio ao Hugging Face Hub."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e cuidados",
        "content": [
          "**Com `backend: local`, o treino roda na sua máquina.** Modelos base e conjuntos de dados embutidos são baixados, e o envio ao Hub é um comando que você executa.",
          "O código de `generate_config` monta um prompt com a sua descrição e o esquema do Ludwig e o envia com sua chave de API à Anthropic por padrão, ou à OpenAI. Esse prompt não lê seu conjunto de dados."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum leu essa função, mas não inspecionou o tráfego de rede nem auditou o restante do código."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores que querem ajustes reproduzíveis** a partir de um arquivo versionável.",
          "**Equipes de dados com tabelas e texto** que buscam uma só ferramenta.",
          "**Quem tem GPU CUDA ou cluster**; no Mac, o Metal é experimental."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Unsloth](/pt/power-local-llm/unsloth-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / núcleo Apache-2.0, Studio AGPL-3.0",
            "Principal diferença": "Ferramenta de ajuste com interface gráfica Studio"
          },
          {
            "App": "[LLaMA Factory](/pt/power-local-llm/llama-factory-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Ajuste de LLM por interface web ou linha de comando"
          },
          {
            "App": "[H2O LLM Studio](/pt/power-local-llm/h2o-llm-studio-review)",
            "Plataformas": "Linux, Windows via WSL2",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "App web sem código; o guia pede 128 GB de RAM"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Ludwig tem interface gráfica?",
            "a": "As fontes lidas descrevem arquivo de configuração, linha de comando, API Python e servidor REST, não um app web de treinamento."
          },
          {
            "q": "Funciona no Mac?",
            "a": "O guia de GPU chama o Apple Metal de experimental, ativado com `LUDWIG_ENABLE_MPS=1`, e avisa que nem todas as operações são suportadas."
          },
          {
            "q": "Quem mantém o Ludwig?",
            "a": "Segundo o FAQ da documentação, principalmente funcionários da Predibase e colaboradores da comunidade."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Ludwig serve a quem prefere um arquivo de configuração a código de treino e tem o hardware adequado. Ele muda rápido: houve várias versões em poucos dias e a 0.18.5 corrigiu problemas sérios, então fixe versões e atualize com critério. Para interface web, veja as alternativas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README do Ludwig](https://github.com/ludwig-ai/ludwig)",
          "[Notas da versão 0.18.5](https://github.com/ludwig-ai/ludwig/releases/tag/v0.18.5)",
          "[Código: config_generation.py](https://github.com/ludwig-ai/ludwig/blob/main/ludwig/config_generation.py)",
          "[Guia de ajuste de LLM](https://ludwig.ai/latest/getting_started/llm_finetuning/)",
          "[Guia de GPU](https://ludwig.ai/latest/user_guide/gpus/)",
          "[FAQ do Ludwig](https://ludwig.ai/latest/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Unsloth](/pt/power-local-llm/unsloth-review): Ferramenta de ajuste com interface gráfica Studio",
          "[Análise do LLaMA Factory](/pt/power-local-llm/llama-factory-review): Ajuste de LLM por interface web ou linha de comando",
          "[Análise do H2O LLM Studio](/pt/power-local-llm/h2o-llm-studio-review): App web sem código; o guia pede 128 GB de RAM",
          "[Diretório de apps de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "title": "مراجعة Ludwig: التدريب محلي ومولّد الإعدادات سحابي",
    "seoTitle": "مراجعة Ludwig: التدريب محلي ومولّد الإعدادات سحابي",
    "intro": "[Ludwig](https://ludwig.ai) إطار عمل برخصة Apache-2.0 يدرّب النماذج ويضبطها ويقدّمها انطلاقاً من ملف YAML. تستند المراجعة إلى المستودع والتوثيق وملاحظات الإصدار 0.18.5 وجزء من الشيفرة المصدرية، وقد قُرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum أداة Ludwig ولم يختبرها.",
    "metaDescription": "يدرّب Ludwig النماذج على عتادك، لكن مولّد الإعدادات فيه يستدعي نموذجاً سحابياً. نعرض المتطلبات وإصلاحات الأمان والبدائل المتاحة.",
    "twitterDescription": "مراجعة Ludwig: تدريب عبر ملف YAML على جهازك، أما الأمر generate_config فهو الجزء الذي يستدعي نموذجاً سحابياً.",
    "audience": "المطورون وفرق البيانات الراغبون في ضبط النماذج اللغوية أو تدريب نماذج جدولية ومتعددة الوسائط دون كتابة حلقة التدريب.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Ludwig",
    "targetKeywords": [
      "مراجعة ludwig",
      "إطار ludwig ai",
      "ضبط llm باستخدام ludwig",
      "تدريب yaml ludwig"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA T4",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**يتيح Ludwig ضبط النماذج اللغوية وتدريب شبكات عصبية أخرى على عتادك من ملف إعداد واحد.** **لكن الأمر `generate_config` مختلف: فهو يرسل وصف مهمتك إلى نموذج سحابي من Anthropic أو OpenAI.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Ludwig بياناتي إلى السحابة؟",
        "answer": "التدريب بخلفية محلية يجري على جهازك. والاستثناءات هي الميزات التي تستدعي خدمات خارجية، مثل `generate_config` والتنزيل والرفع عبر Hugging Face أو أداة تتبع تجارب تفعّلها بنفسك.",
        "bullets": [
          "يتطلب Python 3.12 أو أحدث.",
          "يطلب مثال النماذج اللغوية معالج رسوميات بذاكرة 12 GiB على الأقل.",
          "دعم Apple Metal موصوف بأنه تجريبي."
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
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Ludwig؟",
        "anchor": "what-is-ludwig"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ما تؤكده المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات ونقاط الحذر",
        "anchor": "privacy"
      },
      {
        "label": "لمن يصلح",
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
            "text": "Ludwig إطار تعلّم عميق تصريحي: تصف المدخلات والمخرجات والتدريب في ملف YAML فينفّذ التدريب."
          },
          {
            "type": "plain-terms",
            "text": "بدلاً من كتابة شيفرة تدريب بلغة Python تملأ ملف إعدادات وتحدد بياناتك، فيدرّب حاسوبك أو عنقودك النموذج."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.18.5 في 25 ديسمبر 2026، وهو يوم أحدث التعديلات التي قرأناها.",
          "الأساليب: الضبط الخاضع للإشراف و DPO و KTO و ORPO و GRPO ومهايئات من نوع LoRA، إضافة إلى النماذج الجدولية ومتعددة الوسائط.",
          "التقديم: واجهة REST وخيار vLLM متوافق مع OpenAI وتصدير النماذج.",
          "المشروع: تستضيفه Linux Foundation AI & Data، وتقول الأسئلة الشائعة إنه بدأ في Uber AI عام 2019."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند المعلومات إلى مستودع المشروع وتوثيقه وشيفرته، وقد قُرئت في 25 ديسمبر 2026. لم يُجرِ PromptQuorum أي تدريب، لذا لم تُقيَّم السرعة أو الجودة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**استخدم 0.18.5 أو أحدث.** تذكر ملاحظاته ستة إصلاحات أمنية، منها ملفات Parquet و Feather القادرة على تنفيذ شيفرة، وبيانات اعتماد التخزين التي كانت تصل إلى MLflow أو Aim.",
          "**أعد تدريب بعض نماذج Ray.** تقول الملاحظات نفسها إن العمّال لم يكونوا متزامنين، فالنماذج المدرّبة بأكثر من عامل تعلّمت من جزء من البيانات فقط.",
          "**جهّز معالج الرسوميات.** يطلب مثال QLoRA الموثق مع Llama-2-7b ذاكرة 12 GiB على الأقل وإذن وصول على Hugging Face.",
          "**لا تعطِ `generate_config` إلا أوصافاً غير حساسة.** لا تكتب فيها تفاصيل سرية."
        ]
      },
      "overview": {
        "id": "what-is-ludwig",
        "title": "ما هو Ludwig؟",
        "content": [
          "**Ludwig مكتبة Python مع سطر أوامر لبناء النماذج تصريحياً.** يحدد ملف الإعداد المدخلات والمخرجات والمدرّب، وتتولى الأوامر `ludwig train` و `predict` و `serve` الباقي.",
          "يغطي ضبط النماذج اللغوية باستخدام LoRA و QLoRA بأربع بتّات، إضافة إلى التصنيف والتنبؤ ومهام أخرى على النص والأرقام والصور والصوت. وللانتقال إلى عنقود Ray يكفي تغيير الخلفية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "pip",
            "طريقة الحصول عليه": "`pip install ludwig`"
          },
          {
            "الخيار": "إضافات النماذج اللغوية",
            "طريقة الحصول عليه": "`pip install \"ludwig[llm]\"`"
          },
          {
            "الخيار": "جميع الإضافات",
            "طريقة الحصول عليه": "`pip install \"ludwig[full]\"`"
          },
          {
            "الخيار": "Docker",
            "طريقة الحصول عليه": "[ludwigai](https://hub.docker.com/u/ludwigai): `ludwigai/ludwig`, `ludwigai/ludwig-gpu`"
          },
          {
            "الخيار": "التوثيق",
            "طريقة الحصول عليه": "[ludwig.ai](https://ludwig.ai/latest/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[ludwig-ai/ludwig](https://github.com/ludwig-ai/ludwig), Apache-2.0"
          }
        ],
        "note": "Ludwig مجاني برخصة Apache-2.0. للنماذج الأساسية التي تنزّلها تراخيصها الخاصة، فراجعها قبل استخدام النموذج المضبوط."
      },
      "features": {
        "id": "key-features",
        "title": "ما تؤكده المصادر",
        "items": [
          "**المهايئات.** LoRA و DoRA و VeRA وغيرها مع تدريب مكمّم بثماني أو أربع بتّات.",
          "**تدريب المواءمة.** DPO و KTO و ORPO و GRPO بحسب نوع المدرّب.",
          "**البحث عن المعاملات الفائقة.** عبر Ray Tune أو Optuna.",
          "**التصدير.** SafeTensors و `torch.export` و ONNX والرفع إلى Hugging Face Hub."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات ونقاط الحذر",
        "content": [
          "**مع `backend: local` يجري التدريب على جهازك.** تُنزَّل النماذج الأساسية ومجموعات البيانات المدمجة، أما الرفع إلى Hub فأمر تنفذه بنفسك.",
          "تبني شيفرة `generate_config` طلباً من وصف مهمتك ومخطط Ludwig وترسله بمفتاح API الخاص بك إلى Anthropic افتراضياً أو إلى OpenAI. ولا يقرأ هذا الطلب مجموعة بياناتك."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "قرأ PromptQuorum هذه الدالة، لكنه لم يفحص حركة الشبكة ولم يدقق بقية الشيفرة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يصلح",
        "items": [
          "**المطورون الراغبون في ضبط قابل للتكرار** من ملف يمكن حفظ إصداراته.",
          "**فرق البيانات التي تجمع الجداول والنصوص** وتريد أداة واحدة.",
          "**من لديهم معالج CUDA أو عنقود**، أما دعم Metal على Mac فتجريبي."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Unsloth](/ar/power-local-llm/unsloth-review)",
            "المنصات": "Mac و Windows و Linux",
            "السعر / الترخيص": "مجاني / النواة Apache-2.0 و Studio برخصة AGPL-3.0",
            "الفرق الرئيسي": "أداة ضبط بواجهة Studio رسومية"
          },
          {
            "التطبيق": "[LLaMA Factory](/ar/power-local-llm/llama-factory-review)",
            "المنصات": "Mac و Windows و Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "ضبط النماذج عبر واجهة ويب أو سطر الأوامر"
          },
          {
            "التطبيق": "[H2O LLM Studio](/ar/power-local-llm/h2o-llm-studio-review)",
            "المنصات": "Linux و Windows عبر WSL2",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "تطبيق ويب دون برمجة، ويطلب دليله 128 GB من الذاكرة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل لدى Ludwig واجهة رسومية؟",
            "a": "تصف المصادر التي قرأناها ملف إعداد وسطر أوامر وواجهة Python وخادم REST، لا تطبيق ويب للتدريب."
          },
          {
            "q": "هل يعمل على Mac؟",
            "a": "يصف دليل GPU دعم Apple Metal بأنه تجريبي ويُفعَّل عبر `LUDWIG_ENABLE_MPS=1`، ويشير إلى أن بعض العمليات غير مدعومة."
          },
          {
            "q": "من يتولى صيانة Ludwig؟",
            "a": "تقول الأسئلة الشائعة في التوثيق إن معظمهم موظفون في Predibase إضافة إلى مساهمين من المجتمع."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Ludwig من يفضّل ملف الإعداد على شيفرة التدريب ويملك العتاد المناسب. تطوره سريع، فقد صدرت عدة إصدارات خلال أيام وأصلح 0.18.5 مشكلات جدية، لذا ثبّت الإصدار وحدّثه بتروٍّ. ولمن يريد واجهة ويب، البدائل أعلاه أنسب."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع Ludwig وملف README](https://github.com/ludwig-ai/ludwig)",
          "[ملاحظات الإصدار 0.18.5](https://github.com/ludwig-ai/ludwig/releases/tag/v0.18.5)",
          "[الشيفرة: config_generation.py](https://github.com/ludwig-ai/ludwig/blob/main/ludwig/config_generation.py)",
          "[دليل ضبط النماذج اللغوية](https://ludwig.ai/latest/getting_started/llm_finetuning/)",
          "[دليل GPU](https://ludwig.ai/latest/user_guide/gpus/)",
          "[الأسئلة الشائعة](https://ludwig.ai/latest/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Unsloth](/ar/power-local-llm/unsloth-review): أداة ضبط بواجهة Studio رسومية",
          "[مراجعة LLaMA Factory](/ar/power-local-llm/llama-factory-review): ضبط النماذج عبر واجهة ويب أو سطر الأوامر",
          "[مراجعة H2O LLM Studio](/ar/power-local-llm/h2o-llm-studio-review): تطبيق ويب دون برمجة، ويطلب دليله 128 GB من الذاكرة",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "Ludwig 评测：训练在本地，配置生成却走云端",
    "seoTitle": "Ludwig 评测：训练在本地，配置生成却走云端",
    "intro": "[Ludwig](https://ludwig.ai) 是一个 Apache-2.0 框架，通过 YAML 文件完成模型训练、微调和部署。本文依据 2026年12月25日查阅的仓库、文档、0.18.5 版本说明和部分源代码撰写。PromptQuorum 未安装或测试过 Ludwig。",
    "metaDescription": "Ludwig 可在自有硬件上训练和微调模型，但它的配置生成命令会调用云端模型。本文介绍运行环境要求、0.18.5 版本的安全修复内容和可选的替代工具。",
    "twitterDescription": "Ludwig 评测：用 YAML 在自己的机器上训练；generate_config 命令则会调用云端模型。",
    "audience": "希望不写训练循环就能微调语言模型，或训练表格与多模态模型的开发者和数据团队。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ludwig 评测",
    "targetKeywords": [
      "ludwig 评测",
      "ludwig ai 框架",
      "ludwig 大模型微调",
      "ludwig yaml 训练"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA T4",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Ludwig 让你用一个配置文件，在自己的硬件上微调语言模型、训练其他神经网络。** **但 `generate_config` 命令不同：它会把你的任务描述发送给 Anthropic 或 OpenAI 的云端模型。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Ludwig 会把我的数据发到云端吗？",
        "answer": "使用本地后端训练时，计算在你的机器上完成。例外是调用外部服务的功能，例如 `generate_config`、Hugging Face 下载与上传，或你自行启用的实验追踪工具。",
        "bullets": [
          "需要 Python 3.12 或更高版本。",
          "大模型示例要求显存至少 12 GiB 的 GPU。",
          "Apple Metal 支持被标注为实验性。"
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
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "Ludwig 是什么？",
        "anchor": "what-is-ludwig"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料可确认的内容",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与注意事项",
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
            "text": "Ludwig 是声明式深度学习框架：用 YAML 描述输入、输出和训练方式，它来执行训练。"
          },
          {
            "type": "plain-terms",
            "text": "不必用 Python 写训练代码，只需填写配置文件、指定数据，让自己的电脑或集群训练模型。"
          }
        ],
        "items": [
          "维护情况：0.18.5 版本发布于 2026年12月25日，与查阅到的最新提交同一天。",
          "方法：监督微调、DPO、KTO、ORPO、GRPO 及 LoRA 类适配器，也支持表格和多模态模型。",
          "部署：REST API、兼容 OpenAI 的 vLLM 方案和模型导出。",
          "项目：由 Linux Foundation AI & Data 托管；常见问题称其 2019 年起源于 Uber AI。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2026年12月25日查阅的项目仓库、文档和源码。PromptQuorum 没有运行训练任务，未评估速度和模型质量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**请使用 0.18.5 或更新版本。** 版本说明列出六项安全修复，包括 Parquet 和 Feather 文件可执行代码、存储凭据被传给 MLflow 或 Aim 等问题。",
          "**部分 Ray 模型需要重训。** 同一说明称各 worker 未做同步，用多个 worker 训练的模型只学到了部分数据。",
          "**准备好 GPU。** 文档中 Llama-2-7b 的 QLoRA 示例要求至少 12 GiB 显存，并需在 Hugging Face 获得访问权限。",
          "**只给 `generate_config` 无敏感内容的描述。** 不要写入机密信息。"
        ]
      },
      "overview": {
        "id": "what-is-ludwig",
        "title": "Ludwig 是什么？",
        "content": [
          "**Ludwig 是以声明方式构建模型的 Python 库和命令行工具。** 配置中写明输入、输出和训练器，`ludwig train`、`predict`、`serve` 完成其余工作。",
          "它支持用 LoRA 和 4 位 QLoRA 微调大模型，也能处理文本、数值、图像和音频上的分类、预测等任务。改一下后端即可从单机转到 Ray 集群。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "columns": [
          "项目",
          "获取方法"
        ],
        "rows": [
          {
            "项目": "pip",
            "获取方法": "`pip install ludwig`"
          },
          {
            "项目": "大模型扩展",
            "获取方法": "`pip install \"ludwig[llm]\"`"
          },
          {
            "项目": "全部扩展",
            "获取方法": "`pip install \"ludwig[full]\"`"
          },
          {
            "项目": "Docker",
            "获取方法": "[ludwigai](https://hub.docker.com/u/ludwigai): `ludwigai/ludwig`, `ludwigai/ludwig-gpu`"
          },
          {
            "项目": "文档",
            "获取方法": "[ludwig.ai](https://ludwig.ai/latest/)"
          },
          {
            "项目": "源代码",
            "获取方法": "[ludwig-ai/ludwig](https://github.com/ludwig-ai/ludwig), Apache-2.0"
          }
        ],
        "note": "Ludwig 以 Apache-2.0 免费提供。下载的基础模型有各自的许可，使用微调结果前请核对。"
      },
      "features": {
        "id": "key-features",
        "title": "资料可确认的内容",
        "items": [
          "**适配器。** LoRA、DoRA、VeRA 等，支持 8 位和 4 位量化训练。",
          "**对齐训练。** 通过训练器类型选择 DPO、KTO、ORPO、GRPO。",
          "**超参数搜索。** Ray Tune 或 Optuna。",
          "**导出。** SafeTensors、`torch.export`、ONNX，以及上传到 Hugging Face Hub。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与注意事项",
        "content": [
          "**设置 `backend: local` 时，训练在本机进行。** 基础模型和内置数据集需要下载，上传到 Hub 则是你主动执行的命令。",
          "`generate_config` 的源码用你的任务描述和 Ludwig 的 schema 组成提示词，用你的 API 密钥默认发给 Anthropic，或发给 OpenAI。该提示词不会读取你的数据集。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 阅读了这一函数，但未检查网络流量，也未审计其余代码。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**希望用可版本管理的文件做可复现微调**的开发者。",
          "**同时处理表格与文本数据**、想用一个工具的数据团队。",
          "**拥有 CUDA GPU 或集群的用户**；Mac 上的 Metal 支持仍是实验性的。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Unsloth](/zh/power-local-llm/unsloth-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / 核心 Apache-2.0，Studio 为 AGPL-3.0",
            "主要区别": "带 Studio 图形界面的微调工具"
          },
          {
            "应用": "[LLaMA Factory](/zh/power-local-llm/llama-factory-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "通过网页界面或命令行微调大模型"
          },
          {
            "应用": "[H2O LLM Studio](/zh/power-local-llm/h2o-llm-studio-review)",
            "平台": "Linux、Windows（WSL2）",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要区别": "无代码网页应用；安装指南要求 128GB 内存"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Ludwig 有图形界面吗？",
            "a": "查阅的资料只提到配置文件、命令行、Python API 和 REST 服务器，没有训练用的网页应用。"
          },
          {
            "q": "能在 Mac 上运行吗？",
            "a": "GPU 指南称 Apple Metal 支持为实验性，用 `LUDWIG_ENABLE_MPS=1` 启用，并说明并非所有运算都受支持。"
          },
          {
            "q": "谁在维护 Ludwig？",
            "a": "文档常见问题称维护者主要是 Predibase 的员工以及社区贡献者。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你宁愿维护配置文件而不是训练代码，并且硬件合适，Ludwig 值得一试。它更新很快，几天内发布了多个版本，0.18.5 修复了严重问题，请固定版本并有计划地升级。需要网页界面可看上面的替代工具。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Ludwig 仓库与 README](https://github.com/ludwig-ai/ludwig)",
          "[0.18.5 版本说明](https://github.com/ludwig-ai/ludwig/releases/tag/v0.18.5)",
          "[源码：config_generation.py](https://github.com/ludwig-ai/ludwig/blob/main/ludwig/config_generation.py)",
          "[大模型微调指南](https://ludwig.ai/latest/getting_started/llm_finetuning/)",
          "[GPU 指南](https://ludwig.ai/latest/user_guide/gpus/)",
          "[Ludwig 常见问题](https://ludwig.ai/latest/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Unsloth 评测](/zh/power-local-llm/unsloth-review): 带 Studio 图形界面的微调工具",
          "[LLaMA Factory 评测](/zh/power-local-llm/llama-factory-review): 通过网页界面或命令行微调大模型",
          "[H2O LLM Studio 评测](/zh/power-local-llm/h2o-llm-studio-review): 无代码网页应用；安装指南要求 128GB 内存",
          "[本地 AI 应用目录](/zh/directory)：本地 AI 工具的完整清单。"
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
    "title": "Ludwig 리뷰: 학습은 로컬, 설정 생성은 클라우드",
    "seoTitle": "Ludwig 리뷰: 학습은 로컬, 설정 생성은 클라우드",
    "intro": "[Ludwig](https://ludwig.ai)는 YAML 파일로 모델을 학습, 파인튜닝, 서빙하는 Apache-2.0 프레임워크입니다. 2026년 12월 25일에 확인한 저장소, 문서, 0.18.5 릴리스 노트, 소스 코드 일부를 바탕으로 작성했습니다. PromptQuorum은 Ludwig를 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Ludwig는 내 하드웨어에서 모델을 학습·파인튜닝하지만 설정 생성 명령은 클라우드 모델을 호출합니다. 요구 사항, 보안 수정, 대안을 정리합니다.",
    "twitterDescription": "Ludwig 리뷰: YAML로 내 컴퓨터에서 학습합니다. 다만 generate_config 명령은 클라우드 모델을 호출합니다.",
    "audience": "학습 루프를 직접 짜지 않고 언어 모델을 파인튜닝하거나 표·멀티모달 모델을 학습하려는 개발자와 데이터 팀.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Ludwig 리뷰",
    "targetKeywords": [
      "ludwig 리뷰",
      "ludwig ai 프레임워크",
      "ludwig llm 파인튜닝",
      "ludwig yaml 학습"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [
      "NVIDIA T4",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Ludwig는 설정 파일 하나로 내 하드웨어에서 언어 모델을 파인튜닝하고 다른 신경망을 학습합니다.** **다만 `generate_config` 명령은 작업 설명을 Anthropic 또는 OpenAI의 클라우드 모델로 보냅니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Ludwig가 내 데이터를 클라우드로 보냅니까?",
        "answer": "로컬 백엔드 학습은 내 컴퓨터에서 실행됩니다. 예외는 `generate_config`, Hugging Face 다운로드·업로드, 직접 켠 실험 추적 도구처럼 외부 서비스를 부르는 기능입니다.",
        "bullets": [
          "Python 3.12 이상이 필요합니다.",
          "LLM 예제는 VRAM 12 GiB 이상의 GPU를 요구합니다.",
          "Apple Metal 지원은 실험적이라고 안내합니다."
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
        "label": "설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "Ludwig란?",
        "anchor": "what-is-ludwig"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료로 확인되는 내용",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 주의점",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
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
            "text": "Ludwig는 선언형 딥러닝 프레임워크로, 입력·출력·학습 방식을 YAML로 쓰면 학습을 실행합니다."
          },
          {
            "type": "plain-terms",
            "text": "Python 학습 코드를 짜는 대신 설정 파일을 채우고 데이터를 지정하면 내 컴퓨터나 클러스터가 모델을 학습합니다."
          }
        ],
        "items": [
          "유지 상태: 0.18.5가 2026년 12월 25일에 나왔으며 확인한 최신 커밋과 같은 날입니다.",
          "기법: 지도 파인튜닝, DPO, KTO, ORPO, GRPO, LoRA 계열 어댑터와 표·멀티모달 모델.",
          "서빙: REST API, OpenAI 호환 vLLM 옵션, 모델 내보내기.",
          "프로젝트: Linux Foundation AI & Data가 호스팅하며, FAQ에 따르면 2019년 Uber AI에서 시작했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 저장소, 문서, 소스를 바탕으로 합니다. 학습을 실행하지 않아 속도와 품질은 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전에 확인할 것",
        "items": [
          "**0.18.5 이상을 쓰십시오.** 릴리스 노트는 보안 수정 여섯 건을 밝힙니다. Parquet·Feather 파일이 코드를 실행할 수 있던 문제, 저장소 자격 증명이 MLflow나 Aim으로 전달되던 문제가 포함됩니다.",
          "**일부 Ray 모델은 다시 학습해야 합니다.** 같은 노트에 따르면 워커가 동기화되지 않아, 워커를 여럿 쓴 모델은 데이터 일부만 학습했습니다.",
          "**GPU를 준비하십시오.** 문서의 Llama-2-7b QLoRA 예제는 VRAM 12 GiB 이상과 Hugging Face 접근 승인을 요구합니다.",
          "**`generate_config`에는 민감하지 않은 설명만 넣으십시오.** 기밀 정보는 쓰지 마십시오."
        ]
      },
      "overview": {
        "id": "what-is-ludwig",
        "title": "Ludwig란?",
        "content": [
          "**Ludwig는 모델을 선언형으로 만드는 Python 라이브러리이자 명령줄 도구입니다.** 설정에 입력, 출력, 트레이너를 적으면 `ludwig train`, `predict`, `serve`가 나머지를 처리합니다.",
          "LoRA와 4비트 QLoRA를 이용한 LLM 파인튜닝뿐 아니라 텍스트, 숫자, 이미지, 음성의 분류와 예측도 다룹니다. 백엔드를 바꾸면 Ray 클러스터로 옮길 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "pip",
            "받는 방법": "`pip install ludwig`"
          },
          {
            "항목": "LLM 추가 구성",
            "받는 방법": "`pip install \"ludwig[llm]\"`"
          },
          {
            "항목": "전체 구성",
            "받는 방법": "`pip install \"ludwig[full]\"`"
          },
          {
            "항목": "Docker",
            "받는 방법": "[ludwigai](https://hub.docker.com/u/ludwigai): `ludwigai/ludwig`, `ludwigai/ludwig-gpu`"
          },
          {
            "항목": "문서",
            "받는 방법": "[ludwig.ai](https://ludwig.ai/latest/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[ludwig-ai/ludwig](https://github.com/ludwig-ai/ludwig), Apache-2.0"
          }
        ],
        "note": "Ludwig는 Apache-2.0으로 무료입니다. 내려받는 기반 모델은 별도 라이선스가 있으므로 결과물을 쓰기 전에 확인하십시오."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인되는 내용",
        "items": [
          "**어댑터.** LoRA, DoRA, VeRA 등이며 8비트·4비트 양자화 학습을 지원합니다.",
          "**정렬 학습.** 트레이너 유형으로 DPO, KTO, ORPO, GRPO를 선택합니다.",
          "**하이퍼파라미터 탐색.** Ray Tune 또는 Optuna.",
          "**내보내기.** SafeTensors, `torch.export`, ONNX, Hugging Face Hub 업로드."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 주의점",
        "content": [
          "**`backend: local`이면 학습은 내 컴퓨터에서 진행됩니다.** 기반 모델과 내장 데이터셋은 내려받으며, Hub 업로드는 직접 실행하는 명령입니다.",
          "`generate_config` 소스는 작업 설명과 Ludwig 스키마로 프롬프트를 만들어 내 API 키로 기본은 Anthropic, 또는 OpenAI에 보냅니다. 이 프롬프트는 데이터셋을 읽지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 이 함수를 읽었지만 네트워크 트래픽이나 나머지 코드는 점검하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**버전 관리가 되는 파일로 재현 가능한 파인튜닝**을 원하는 개발자.",
          "**표와 텍스트 데이터를 함께 다루며** 도구 하나를 원하는 데이터 팀.",
          "**CUDA GPU나 클러스터가 있는 사용자**. Mac의 Metal 지원은 실험적입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Unsloth](/ko/power-local-llm/unsloth-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / 코어 Apache-2.0, Studio는 AGPL-3.0",
            "주요 차이": "Studio 화면을 갖춘 파인튜닝 도구"
          },
          {
            "앱": "[LLaMA Factory](/ko/power-local-llm/llama-factory-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "웹 화면이나 명령줄로 LLM 파인튜닝"
          },
          {
            "앱": "[H2O LLM Studio](/ko/power-local-llm/h2o-llm-studio-review)",
            "플랫폼": "Linux, Windows(WSL2)",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "코드 없는 웹 앱이며 설치 가이드가 RAM 128GB를 요구"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Ludwig에 그래픽 화면이 있습니까?",
            "a": "읽은 자료는 설정 파일, 명령줄, Python API, REST 서버를 설명하며 학습용 웹 앱은 없습니다."
          },
          {
            "q": "Mac에서 실행됩니까?",
            "a": "GPU 가이드는 Apple Metal을 실험적이라고 하며 `LUDWIG_ENABLE_MPS=1`로 켭니다. 지원되지 않는 연산도 있다고 적었습니다."
          },
          {
            "q": "누가 유지보수합니까?",
            "a": "문서 FAQ에 따르면 주로 Predibase 직원과 커뮤니티 기여자입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "학습 코드보다 설정 파일을 선호하고 하드웨어가 갖춰져 있다면 Ludwig가 잘 맞습니다. 변화가 빨라 며칠 사이에 여러 버전이 나왔고 0.18.5가 심각한 문제를 고쳤으니, 버전을 고정하고 계획적으로 업데이트하십시오. 웹 화면이 필요하면 위의 대안을 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Ludwig 저장소와 README](https://github.com/ludwig-ai/ludwig)",
          "[0.18.5 릴리스 노트](https://github.com/ludwig-ai/ludwig/releases/tag/v0.18.5)",
          "[소스: config_generation.py](https://github.com/ludwig-ai/ludwig/blob/main/ludwig/config_generation.py)",
          "[LLM 파인튜닝 가이드](https://ludwig.ai/latest/getting_started/llm_finetuning/)",
          "[GPU 가이드](https://ludwig.ai/latest/user_guide/gpus/)",
          "[Ludwig FAQ](https://ludwig.ai/latest/faq/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Unsloth 리뷰](/ko/power-local-llm/unsloth-review): Studio 화면을 갖춘 파인튜닝 도구",
          "[LLaMA Factory 리뷰](/ko/power-local-llm/llama-factory-review): 웹 화면이나 명령줄로 LLM 파인튜닝",
          "[H2O LLM Studio 리뷰](/ko/power-local-llm/h2o-llm-studio-review): 코드 없는 웹 앱이며 설치 가이드가 RAM 128GB를 요구",
          "[로컬 AI 앱 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
