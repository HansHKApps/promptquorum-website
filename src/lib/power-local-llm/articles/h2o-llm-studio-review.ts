// H2O LLM Studio review (no-code LLM fine-tuning app by H2O.ai)
// Slug: h2o-llm-studio-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/h2oai/h2o-llmstudio (README, docs, source at v1.15.7+),
// docs.h2o.ai setup guide, Docker Hub tag API, docs.docker.com port publishing, h2o.ai terms/privacy and the H2O Cascade page.
// Facts: docs/name-search-facts/h2o-llm-studio.md. Free: no storefront prices, so no currency localisation.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    originalSource: "https://docs.h2o.ai/h2o-llmstudio/",
    nugget: {
      angle: "fine-tune LLMs in a graphical interface without coding",
      fact: "H2O says LLM Studio lets you fine-tune LLMs without any coding experience, in a GUI built for the job, with LoRA, DPO, IPO and KTO and visual comparison of experiments.",
      sourceUrl: "https://github.com/h2oai/h2o-llmstudio",
      readDate: "2027-01-01"
    },
    heroImage: "/images/h2o-llm-studio-review-hero-en.webp",
    title: "H2O LLM Studio Review: No-Code LLM Fine-Tuning App",
    seoTitle: "H2O LLM Studio Review: No-Code LLM Fine-Tuning App",
    intro: "H2O LLM Studio is a free, open-source app from H2O.ai for fine-tuning large language models through a browser interface, without writing code. Check your machine first: this is a tool for an NVIDIA workstation or server. The sources are the [README](https://github.com/h2oai/h2o-llmstudio), the [official documentation](https://docs.h2o.ai/h2o-llmstudio/), the source code and the image registry, read on 1 January 2027.",
    metaDescription: "H2O LLM Studio review: free no-code fine-tuning with LoRA and DPO in a web GUI. Setup needs, data flow, Docker image tags and two alternatives.",
    twitterDescription: "H2O LLM Studio review: free no-code fine-tuning with LoRA and DPO in a web GUI. Setup needs, data flow, Docker image tags and two alternatives.",
    audience: "People who want to fine-tune a language model on their own NVIDIA hardware and need to know the requirements, the install paths and what can leave the machine before they start.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "H2O LLM Studio",
    targetKeywords: [
      "h2o llm studio",
      "h2o llm studio requirements",
      "h2o llmstudio install",
      "h2o llm studio docker",
      "no-code llm fine-tuning",
      "h2o llm studio review"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA"
    ],
    leadAnswerBlock: "**H2O LLM Studio lets you fine-tune language models through a graphical interface, without writing code, using methods such as LoRA and DPO and comparing experiments side by side.** **Plan the hardware first: the [setup guide](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) lists at least 128 GB of system RAM, Ubuntu and a recent NVIDIA GPU.**",
    quickAnswerTop: {
      en: {
        question: "Can I fine-tune a model without writing code?",
        answer: "Yes, through the graphical interface: load a table of examples, pick a base model and train. The documented machine is an Ubuntu system with an NVIDIA GPU and at least 128 GB of system RAM; Windows users go through WSL2, and we found no macOS instructions.",
        bullets: [
          "Free under the Apache 2.0 license.",
          "Runs in your browser at a local address after you start the server.",
          "H2O recommends 24 GB of GPU memory or more for larger models.",
          "Finished models can be downloaded or pushed to Hugging Face."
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
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is H2O LLM Studio?",
        anchor: "what-is-h2o-llm-studio"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up H2O LLM Studio",
        anchor: "setup"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "What It Can Do",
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
        label: "Data Flow and Access",
        anchor: "privacy"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "Alternatives",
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
            text: "H2O LLM Studio is a browser-based app from H2O.ai that fine-tunes language models on your own NVIDIA machine."
          },
          {
            type: "plain-terms",
            text: "You load a table of example questions and answers, pick a base model and settings, and the app trains an adapted version of that model."
          }
        ],
        items: [
          "Maker: H2O.ai, with its address in Mountain View, California.",
          "Current release: v1.15.7, published 21 December 2026; latest commit 25 December 2026.",
          "Interface: a graphical web app, plus a command line driven by configuration files.",
          "Price: the open-source app costs nothing; the hardware is the real cost.",
          "Not the same product as H2O Cascade, the commercial platform now shown on the old h2o.ai product page."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: this review is based on the project's documentation and source code."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install H2O LLM Studio",
        content: "**Check four things first: memory, the age of the Docker image, where evaluation data goes and who can reach the web page.**",
        items: [
          "Hardware: compare your machine with the [documented minimum](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio); the table under Requirements lists each item.",
          "Docker: the `latest` tag named in the README is [much older than the current release](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags); see Get It.",
          "Data: the default quality metric can call an outside AI service; see Data Flow and Access.",
          "Access: a published Docker port is [reachable beyond your own computer by default](https://docs.docker.com/engine/network/port-publishing/).",
          "Alternatives: [LLaMA-Factory](/power-local-llm/llama-factory-review) or [Unsloth](/power-local-llm/unsloth-review) if your hardware is smaller or you do not run Linux."
        ],
        note: "Read on 1 January 2027 from the README, documentation, source code and Docker Hub."
      },
      overview: {
        id: "what-is-h2o-llm-studio",
        title: "What Is H2O LLM Studio?",
        content: [
          "**H2O LLM Studio is a framework and graphical interface for fine-tuning large language models, published by H2O.ai in the [h2oai/h2o-llmstudio](https://github.com/h2oai/h2o-llmstudio) repository.** Fine-tuning means training an existing model further on your own examples so that it answers in the way your data shows.",
          "The h2o.ai address that used to present LLM Studio now [shows H2O Cascade](https://h2o.ai/platform/ai-cloud/make/llm-studio), described there as the successor to H2O Enterprise LLM Studio, a sales-led platform for companies. The open-source project reviewed here is separate and still receives releases."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The shortest documented route is one Docker command on a Linux machine with the NVIDIA Container Toolkit; the project recommends installing from source with uv.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Docker",
            "How to get it": "Official image; command below, [image tags](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags)"
          },
          {
            Option: "From source",
            "How to get it": "Python 3.12 and uv, then `make setup` and `make llmstudio`"
          },
          {
            Option: "Windows",
            "How to get it": "Through WSL2, per the [setup guide](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)"
          },
          {
            Option: "Website",
            "How to get it": "[H2O LLM Studio documentation](https://docs.h2o.ai/h2o-llmstudio/)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub repository](https://github.com/h2oai/h2o-llmstudio)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[H2O.ai privacy policy](https://h2o.ai/legal/privacy/)"
          }
        ],
        codeBlock: "mkdir -p llmstudio_mnt\nchmod 777 llmstudio_mnt\ndocker run --runtime=nvidia --shm-size=64g --init --rm -it \\\n  -u $(id -u):$(id -g) -p 127.0.0.1:10101:10101 \\\n  -v $(pwd)/llmstudio_mnt:/mount \\\n  h2oairelease/h2oai-llmstudio-app:latest",
        codeLanguage: "bash",
        note: "On 25 December 2026, Docker Hub showed `latest` as last pushed on 18 September 2025 and v1.15.4 (18 November 2026) as the newest version tag, while GitHub was at v1.15.7. An image pushed in 2025 cannot contain later fixes, so ask for a version tag or build from source. The command above binds the port to your own computer with `127.0.0.1:`; the README version omits that."
      },
      setup: {
        id: "setup",
        title: "How to Set Up H2O LLM Studio",
        content: [
          "**The order follows the README for installing from source on Linux.**"
        ],
        numberedItems: [
          "Check for Ubuntu 16.04 or later, a recent NVIDIA GPU and its driver; on Windows, use WSL2.",
          "Clone the [repository](https://github.com/h2oai/h2o-llmstudio) and install Python 3.12 and uv.",
          "Run `make setup` to create the environment.",
          "Run `make llmstudio` to start the server.",
          "Open http://localhost:10101/ in your browser; the README recommends Chrome.",
          "Import a dataset, create an experiment and start training."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**The documentation is written for Ubuntu servers and workstations with NVIDIA graphics cards.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Operating system",
            "What the sources say": "Ubuntu 16.04 or later; Windows via WSL2"
          },
          {
            Item: "Graphics card",
            "What the sources say": "At least one recent NVIDIA GPU"
          },
          {
            Item: "System memory",
            "What the sources say": "128 GB or more; 256 GB+ for large models"
          },
          {
            Item: "GPU memory",
            "What the sources say": "24 GB or more advised for larger models"
          },
          {
            Item: "NVIDIA driver",
            "What the sources say": "README: 580 or later; docs page: 470.57.02"
          },
          {
            Item: "Network",
            "What the sources say": "Needs PyPI, Hugging Face, PyTorch, NVIDIA"
          }
        ],
        note: "The two driver figures disagree; the higher one in the README matches the current CUDA 13 build. No RAM figure for small models is given."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        columns: [
          "Task",
          "Option",
          "Where it runs"
        ],
        rows: [
          {
            Task: "Base model",
            Option: "Models from Hugging Face",
            "Where it runs": "Downloaded to your machine"
          },
          {
            Task: "Training",
            Option: "LoRA, 8-bit or 4-bit loading",
            "Where it runs": "Your NVIDIA GPU or GPUs"
          },
          {
            Task: "Trying the result",
            Option: "Chat tab or `prompt.py`",
            "Where it runs": "Your machine"
          },
          {
            Task: "Evaluation",
            Option: "BLEU or Perplexity",
            "Where it runs": "Your machine"
          },
          {
            Task: "Evaluation (AI judge)",
            Option: "OpenAI, or a local LLM via `OPENAI_API_BASE`",
            "Where it runs": "The service you point it at"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "What It Can Do",
        content: [
          "**These functions come from the README and documentation.**"
        ],
        items: [
          "**Low-memory training.** LoRA adapters, plus 8-bit and 4-bit precision for the base model; the FAQ suggests them for models of 7B and up on consumer cards.",
          "**Training methods.** Standard fine-tuning, preference methods such as DPO, IPO and KTO, classification and regression, and an experimental reinforcement learning option.",
          "**Data.** CSV, Parquet or ZIP files by upload, or from S3, Azure Datalake, H2O Drive, Kaggle and Hugging Face.",
          "**Comparing runs.** Charts, metrics, side-by-side experiments and a chat tab to try the trained model.",
          "**Output.** Download the model or just the LoRA adapter, or push to Hugging Face. We found no GGUF export in the documentation.",
          "**Scale.** Several GPUs through distributed training, from the command line."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Compare runs.** Train the same data with different settings and compare the charts side by side.",
          "**Preference data.** Use DPO with a chosen and a rejected answer for each prompt.",
          "**Command line.** Run `uv run python llm_studio/train.py -Y config.yaml` with a configuration file.",
          "**Share the model.** Export a finished experiment to Hugging Face, or download only the LoRA adapter."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**These come from the project's README and FAQ.**"
        ],
        items: [
          "**Out of GPU memory.** Load the base model in 8-bit or 4-bit, enable LoRA, and lower the batch size or maximum length.",
          "**Too little data.** The FAQ calls at least 1,000 records imperative.",
          "**Timeouts on a remote server.** Raise the `H2O_WAVE_APP_*_TIMEOUT` variables from their 5-second default.",
          "**Wildcard origins.** `H2O_WAVE_ALLOWED_ORIGINS=\"*\"` accepts any origin; set it only where a cloud proxy needs it.",
          "**Upgrading mid-project.** Pin the version you used, since backward compatibility is not guaranteed."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Access",
        content: [
          "**Training runs on your own hardware, but check one default.** In the [current source](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py), the validation metric for text generation is GPT. If an OpenAI API key is set, predictions go to the OpenAI API or to the address in `OPENAI_API_BASE`; without a key the code switches to BLEU, and it also does so with more than 100 validation records. If your data must stay on the machine, choose BLEU or Perplexity, or point the address at your own server.",
          "The code also contains [Heap web analytics](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/app_utils/sections/common.py), which is off unless `H2O_LLM_STUDIO_ENABLE_HEAP` is set to `True`; the configuration for H2O's own cloud platform switches it on. The Dockerfile turns Hugging Face telemetry off.",
          "The setup guide describes no login or HTTPS step for the local web page, and a [request for an HTTPS guide](https://github.com/h2oai/h2o-llmstudio/issues/314) has been open since 2023. Keep the port on your own computer or put an authenticating proxy in front of it."
        ],
        callouts: [
          {
            type: "note",
            text: "These points come from reading the code and documentation, not from watching network traffic. Behaviour in the older Docker image may differ."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Teams with a well-equipped NVIDIA server** who want to fine-tune through forms and charts instead of scripts.",
          "**Data scientists** who run many experiments and want them compared in one place.",
          "**Single users:** the [FAQ](https://docs.h2o.ai/h2o-llmstudio/faqs) says the tool was designed for one user at a time."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternatives",
        columns: [
          "Tool",
          "Platforms",
          "License",
          "Choose it when"
        ],
        rows: [
          {
            Tool: "[LLaMA-Factory](/power-local-llm/llama-factory-review)",
            Platforms: "Mac, Windows, Linux",
            License: "Apache-2.0",
            "Choose it when": "You need GGUF or Ollama export"
          },
          {
            Tool: "[Unsloth](/power-local-llm/unsloth-review)",
            Platforms: "Mac, Windows, Linux",
            License: "Apache-2.0 / AGPL-3.0",
            "Choose it when": "You want to fine-tune on one consumer card"
          }
        ],
        note: "H2O LLM Studio remains the better fit when a form-based experiment manager on a large NVIDIA machine is what you want."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is H2O LLM Studio the same as h2oGPT?",
            a: "No. h2oGPT is a separate H2O.ai project; LLM Studio is the training tool, and its documentation describes how to move a trained model into h2oGPT."
          },
          {
            q: "Do I need to know Python to use it?",
            a: "Not for the graphical interface. Installing from source and using the command line still assume comfort with a Linux terminal."
          },
          {
            q: "What should my training data look like?",
            a: "A table with at least two columns, one with instructions and one with the expected answers. The FAQ suggests at least 1,000 records."
          },
          {
            q: "Can I try it without my own GPU?",
            a: "The README links a paid cloud template and notebooks for the command line. Your data then sits on that provider's machines."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "H2O LLM Studio offers a broad, actively maintained fine-tuning workflow without code, under a permissive license. The price of entry is hardware: the documentation asks for far more system memory than an ordinary desktop has, and the ready-made Docker tag lags well behind the source. It suits people who already run a large NVIDIA machine. On a single consumer card or a Mac, start with one of the alternatives."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/h2oai/h2o-llmstudio) — features, install commands and driver version, read 25 December 2026.",
          "[Set up H2O LLM Studio](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) — prerequisites and WSL2 steps.",
          "[Docker Hub tags](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags) — push dates read 25 December 2026.",
          "[Configuration source](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py) — default validation metric.",
          "[Docker port publishing](https://docs.docker.com/engine/network/port-publishing/) — default reachability of published ports.",
          "[H2O Cascade page](https://h2o.ai/platform/ai-cloud/make/llm-studio) — successor to the Enterprise product."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[LLaMA-Factory Review](/power-local-llm/llama-factory-review) — fine-tuning with a web UI and command line.",
          "[Unsloth Review](/power-local-llm/unsloth-review) — memory-saving fine-tuning on consumer GPUs.",
          "[Kiln Review](/power-local-llm/kiln-review) — datasets, evaluation and fine-tuning in a desktop app.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "H2O LLM Studio Review: No-Code LLM Fine-Tuning App",
      description: "H2O LLM Studio review: free no-code fine-tuning with LoRA and DPO in a web GUI. Setup needs, data flow, Docker image tags and two alternatives.",
      url: "https://www.promptquorum.com/power-local-llm/h2o-llm-studio-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "People fine-tuning language models on their own hardware"
      },
      about: [
        {
          "@type": "Thing",
          name: "H2O LLM Studio"
        },
        {
          "@type": "Thing",
          name: "H2O.ai"
        },
        {
          "@type": "Thing",
          name: "LLM fine-tuning"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/h2o-llm-studio-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "H2O LLM Studio Review",
          item: "https://www.promptquorum.com/power-local-llm/h2o-llm-studio-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/h2o-llm-studio-review-hero-de.webp",
    title: "H2O LLM Studio Rezension: LLM-Finetuning ohne Code",
    seoTitle: "H2O LLM Studio Rezension: LLM-Finetuning ohne Code",
    intro: "H2O LLM Studio ist eine kostenlose, quelloffene App von H2O.ai, mit der Sie große Sprachmodelle im Browser ohne Programmieren nachtrainieren. Prüfen Sie zuerst Ihren Rechner: Das Werkzeug ist für eine NVIDIA-Workstation oder einen Server gedacht. Grundlage sind die [README](https://github.com/h2oai/h2o-llmstudio), die [offizielle Dokumentation](https://docs.h2o.ai/h2o-llmstudio/), der Quellcode und die Image-Registry, gelesen am 1. Januar 2027.",
    metaDescription: "H2O LLM Studio Review: kostenloses No-Code-Fine-Tuning mit LoRA und DPO im Browser. Voraussetzungen, Datenfluss, Docker-Image-Tags, Alternativen.",
    twitterDescription: "H2O LLM Studio Review: kostenloses No-Code-Fine-Tuning mit LoRA und DPO im Browser. Voraussetzungen, Datenfluss, Docker-Image-Tags, Alternativen.",
    audience: "Für alle, die ein Sprachmodell auf eigener NVIDIA-Hardware feinabstimmen wollen und vorab Anforderungen, Installationswege und mögliche Datenabflüsse kennen müssen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "H2O LLM Studio",
    targetKeywords: [
      "h2o llm studio",
      "h2o llm studio anforderungen",
      "h2o llm studio installieren",
      "h2o llm studio docker",
      "llm fine-tuning ohne code",
      "h2o llm studio test"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA"
    ],
    leadAnswerBlock: "**Mit H2O LLM Studio trainieren Sie Sprachmodelle über eine grafische Oberfläche nach, ohne Code zu schreiben, etwa mit LoRA und DPO, und vergleichen Experimente nebeneinander.** **Planen Sie zuerst die Hardware: Die [Einrichtungsanleitung](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) nennt mindestens 128 GB Arbeitsspeicher, Ubuntu und eine aktuelle NVIDIA-GPU.**",
    quickAnswerTop: {
      de: {
        question: "Kann ich ein Modell ohne Programmieren nachtrainieren?",
        answer: "Ja, über die grafische Oberfläche: Beispieltabelle laden, Basismodell wählen und trainieren. Dokumentiert ist ein Ubuntu-System mit NVIDIA-GPU und mindestens 128 GB Arbeitsspeicher; unter Windows läuft es über WSL2, eine macOS-Anleitung haben wir nicht gefunden.",
        bullets: [
          "Kostenlos unter der Apache-2.0-Lizenz.",
          "Nach dem Serverstart im Browser unter einer lokalen Adresse nutzbar.",
          "H2O empfiehlt für größere Modelle 24 GB Grafikspeicher oder mehr.",
          "Fertige Modelle lassen sich herunterladen oder zu Hugging Face hochladen."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist H2O LLM Studio?",
        anchor: "what-is-h2o-llm-studio"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "So richten Sie H2O LLM Studio ein",
        anchor: "setup"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Was die App kann",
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
        label: "Datenfluss und Zugriff",
        anchor: "privacy"
      },
      {
        label: "Für wen sie sich eignet",
        anchor: "who-should-use"
      },
      {
        label: "Alternativen",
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
            text: "H2O LLM Studio ist eine browserbasierte App von H2O.ai, die Sprachmodelle auf Ihrem eigenen NVIDIA-Rechner feinabstimmt."
          },
          {
            type: "plain-terms",
            text: "Sie laden eine Tabelle mit Beispielfragen und -antworten, wählen Basismodell und Einstellungen, und die App trainiert eine angepasste Version dieses Modells."
          }
        ],
        items: [
          "Anbieter: H2O.ai mit Anschrift in Mountain View, Kalifornien.",
          "Aktuelle Version: v1.15.7 vom 21. Dezember 2026; letzter Commit am 25. Dezember 2026.",
          "Bedienung: grafische Web-App sowie Kommandozeile mit Konfigurationsdateien.",
          "Preis: Die Open-Source-App kostet nichts, der eigentliche Aufwand ist die Hardware.",
          "Nicht dasselbe Produkt wie H2O Cascade, die kommerzielle Plattform auf der früheren Produktseite von h2o.ai."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: Diese Rezension beruht auf der Dokumentation und dem Quellcode des Projekts."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von H2O LLM Studio",
        content: "**Prüfen Sie vier Dinge: Arbeitsspeicher, Alter des Docker-Images, Weg der Bewertungsdaten und Erreichbarkeit der Weboberfläche.**",
        items: [
          "Hardware: Vergleichen Sie Ihren Rechner mit den [dokumentierten Mindestwerten](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio); die Tabelle unter Anforderungen listet jeden Punkt.",
          "Docker: Das in der README genannte Tag `latest` ist [deutlich älter als das aktuelle Release](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags); siehe Bezugsquelle.",
          "Daten: Die voreingestellte Qualitätsmetrik kann einen externen KI-Dienst aufrufen; siehe Datenfluss und Zugriff.",
          "Zugriff: Ein veröffentlichter Docker-Port ist [standardmäßig auch außerhalb Ihres Rechners erreichbar](https://docs.docker.com/engine/network/port-publishing/).",
          "Alternativen: [LLaMA-Factory](/de/power-local-llm/llama-factory-review) oder [Unsloth](/de/power-local-llm/unsloth-review), wenn Ihre Hardware kleiner ist oder Sie kein Linux nutzen."
        ],
        note: "Gelesen am 1. Januar 2027 in README, Dokumentation, Quellcode und Docker Hub."
      },
      overview: {
        id: "what-is-h2o-llm-studio",
        title: "Was ist H2O LLM Studio?",
        content: [
          "**H2O LLM Studio ist ein Framework mit grafischer Oberfläche zum Fine-Tuning großer Sprachmodelle, veröffentlicht von H2O.ai im Repository [h2oai/h2o-llmstudio](https://github.com/h2oai/h2o-llmstudio).** Fine-Tuning heißt, ein vorhandenes Modell mit eigenen Beispielen weiterzutrainieren, sodass es so antwortet, wie Ihre Daten es zeigen.",
          "Die Adresse bei h2o.ai, die früher LLM Studio vorstellte, [zeigt heute H2O Cascade](https://h2o.ai/platform/ai-cloud/make/llm-studio), dort als Nachfolger von H2O Enterprise LLM Studio beschrieben, eine über den Vertrieb verkaufte Unternehmensplattform. Das hier besprochene Open-Source-Projekt ist davon getrennt und erhält weiter Releases."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Der kürzeste dokumentierte Weg ist ein Docker-Befehl auf einem Linux-Rechner mit NVIDIA Container Toolkit; das Projekt empfiehlt die Installation aus dem Quellcode mit uv.**"
        ],
        columns: [
          "Weg",
          "So geht es"
        ],
        rows: [
          {
            Weg: "Docker",
            "So geht es": "Offizielles Image; Befehl unten, [Image-Tags](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags)"
          },
          {
            Weg: "Aus dem Quellcode",
            "So geht es": "Python 3.12 und uv, dann `make setup` und `make llmstudio`"
          },
          {
            Weg: "Windows",
            "So geht es": "Über WSL2 laut [Installationsanleitung](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)"
          },
          {
            Weg: "Website",
            "So geht es": "[Dokumentation zu H2O LLM Studio](https://docs.h2o.ai/h2o-llmstudio/)"
          },
          {
            Weg: "Quellcode",
            "So geht es": "[GitHub-Repository](https://github.com/h2oai/h2o-llmstudio)"
          },
          {
            Weg: "Datenschutz",
            "So geht es": "[Datenschutzerklärung von H2O.ai](https://h2o.ai/legal/privacy/)"
          }
        ],
        codeBlock: "mkdir -p llmstudio_mnt\nchmod 777 llmstudio_mnt\ndocker run --runtime=nvidia --shm-size=64g --init --rm -it \\\n  -u $(id -u):$(id -g) -p 127.0.0.1:10101:10101 \\\n  -v $(pwd)/llmstudio_mnt:/mount \\\n  h2oairelease/h2oai-llmstudio-app:latest",
        codeLanguage: "bash",
        note: "Am 25. Dezember 2026 zeigte Docker Hub für `latest` den 18. September 2025 als letzten Upload und v1.15.4 (18. November 2026) als neuestes Versions-Tag, GitHub stand bei v1.15.7. Ein 2025 hochgeladenes Image kann spätere Korrekturen nicht enthalten; wählen Sie ein Versions-Tag oder bauen Sie aus dem Quellcode. Der Befehl oben bindet den Port mit `127.0.0.1:` an Ihren eigenen Rechner; in der README fehlt das."
      },
      setup: {
        id: "setup",
        title: "So richten Sie H2O LLM Studio ein",
        content: [
          "**Die Reihenfolge folgt der README für die Installation aus dem Quellcode unter Linux.**"
        ],
        numberedItems: [
          "Prüfen Sie: Ubuntu 16.04 oder neuer, eine aktuelle NVIDIA-GPU samt Treiber; unter Windows nutzen Sie WSL2.",
          "Klonen Sie das [Repository](https://github.com/h2oai/h2o-llmstudio) und installieren Sie Python 3.12 und uv.",
          "Führen Sie `make setup` aus, um die Umgebung anzulegen.",
          "Starten Sie den Server mit `make llmstudio`.",
          "Öffnen Sie http://localhost:10101/ im Browser; die README empfiehlt Chrome.",
          "Importieren Sie einen Datensatz, legen Sie ein Experiment an und starten Sie das Training."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Die Dokumentation richtet sich an Ubuntu-Server und -Workstations mit NVIDIA-Grafikkarten.**"
        ],
        columns: [
          "Punkt",
          "Angaben der Quellen"
        ],
        rows: [
          {
            Punkt: "Betriebssystem",
            "Angaben der Quellen": "Ubuntu ab 16.04; Windows über WSL2"
          },
          {
            Punkt: "Grafikkarte",
            "Angaben der Quellen": "Mindestens eine aktuelle NVIDIA-GPU"
          },
          {
            Punkt: "Arbeitsspeicher",
            "Angaben der Quellen": "Ab 128 GB; 256 GB+ bei großen Modellen"
          },
          {
            Punkt: "Grafikspeicher",
            "Angaben der Quellen": "Ab 24 GB für größere Modelle empfohlen"
          },
          {
            Punkt: "NVIDIA-Treiber",
            "Angaben der Quellen": "README: ab 580; Doku-Seite: 470.57.02"
          },
          {
            Punkt: "Netzwerk",
            "Angaben der Quellen": "PyPI, Hugging Face, PyTorch, NVIDIA"
          }
        ],
        note: "Die beiden Treiberangaben widersprechen sich; die höhere aus der README passt zum aktuellen Build mit CUDA 13. Eine RAM-Angabe für kleine Modelle fehlt."
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        columns: [
          "Aufgabe",
          "Option",
          "Wo es läuft"
        ],
        rows: [
          {
            Aufgabe: "Basismodell",
            Option: "Modelle von Hugging Face",
            "Wo es läuft": "Auf Ihren Rechner geladen"
          },
          {
            Aufgabe: "Training",
            Option: "LoRA, Laden in 8 oder 4 Bit",
            "Wo es läuft": "Ihre NVIDIA-GPU(s)"
          },
          {
            Aufgabe: "Ergebnis ausprobieren",
            Option: "Chat-Tab oder `prompt.py`",
            "Wo es läuft": "Ihr Rechner"
          },
          {
            Aufgabe: "Bewertung",
            Option: "BLEU oder Perplexity",
            "Wo es läuft": "Ihr Rechner"
          },
          {
            Aufgabe: "Bewertung (KI-Richter)",
            Option: "OpenAI oder ein lokales LLM über `OPENAI_API_BASE`",
            "Wo es läuft": "Der Dienst, auf den Sie zeigen"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Was die App kann",
        content: [
          "**Diese Funktionen stammen aus README und Dokumentation.**"
        ],
        items: [
          "**Sparsames Training.** LoRA-Adapter sowie 8-Bit- und 4-Bit-Präzision für das Basismodell; die FAQ rät dazu bei Modellen ab 7B auf Consumer-Karten.",
          "**Trainingsverfahren.** Normales Fine-Tuning, Präferenzverfahren wie DPO, IPO und KTO, Klassifikation und Regression sowie eine experimentelle Reinforcement-Learning-Option.",
          "**Daten.** CSV-, Parquet- oder ZIP-Dateien per Upload oder aus S3, Azure Datalake, H2O Drive, Kaggle und Hugging Face.",
          "**Läufe vergleichen.** Diagramme, Metriken, Experimente nebeneinander und ein Chat-Tab zum Ausprobieren des trainierten Modells.",
          "**Ergebnis.** Modell oder nur den LoRA-Adapter herunterladen oder zu Hugging Face hochladen. Einen GGUF-Export haben wir in der Dokumentation nicht gefunden.",
          "**Skalierung.** Mehrere GPUs durch verteiltes Training über die Kommandozeile."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Läufe vergleichen.** Trainieren Sie dieselben Daten mit anderen Einstellungen und vergleichen Sie die Diagramme nebeneinander.",
          "**Präferenzdaten.** Nutzen Sie DPO mit je einer gewählten und einer abgelehnten Antwort.",
          "**Kommandozeile.** Starten Sie `uv run python llm_studio/train.py -Y config.yaml` mit einer Konfigurationsdatei.",
          "**Modell weitergeben.** Exportieren Sie ein fertiges Experiment zu Hugging Face oder laden Sie nur den LoRA-Adapter herunter."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Diese Punkte stammen aus README und FAQ des Projekts.**"
        ],
        items: [
          "**Zu wenig GPU-Speicher.** Laden Sie das Basismodell in 8 oder 4 Bit, aktivieren Sie LoRA und verringern Sie Batch-Größe oder maximale Länge.",
          "**Zu wenig Daten.** Laut FAQ sind mindestens 1.000 Datensätze unverzichtbar.",
          "**Zeitüberschreitungen auf einem entfernten Server.** Erhöhen Sie die Variablen `H2O_WAVE_APP_*_TIMEOUT` (Standard: 5 Sekunden).",
          "**Alle Ursprünge erlaubt.** `H2O_WAVE_ALLOWED_ORIGINS=\"*\"` akzeptiert jeden Ursprung; setzen Sie es nur, wo ein Cloud-Proxy es braucht.",
          "**Update mitten im Projekt.** Halten Sie die genutzte Version fest, da Abwärtskompatibilität nicht garantiert ist."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Zugriff",
        content: [
          "**Das Training läuft auf Ihrer eigenen Hardware, aber prüfen Sie eine Voreinstellung.** Im [aktuellen Quellcode](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py) ist die Validierungsmetrik für Textgenerierung GPT. Ist ein OpenAI-API-Schlüssel gesetzt, gehen die Vorhersagen an die OpenAI-API oder an die Adresse in `OPENAI_API_BASE`; ohne Schlüssel wechselt der Code zu BLEU, ebenso bei mehr als 100 Validierungsdatensätzen. Müssen Ihre Daten auf dem Rechner bleiben, wählen Sie BLEU oder Perplexity oder richten Sie die Adresse auf Ihren eigenen Server.",
          "Der Code enthält außerdem die [Webanalyse Heap](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/app_utils/sections/common.py). Sie ist aus, solange `H2O_LLM_STUDIO_ENABLE_HEAP` nicht auf `True` steht; die Konfiguration für die hauseigene Cloud-Plattform von H2O schaltet sie ein. Das Dockerfile deaktiviert die Telemetrie von Hugging Face.",
          "Die Installationsanleitung beschreibt für die lokale Weboberfläche weder Anmeldung noch HTTPS, und ein [Wunsch nach einer HTTPS-Anleitung](https://github.com/h2oai/h2o-llmstudio/issues/314) ist seit 2023 offen. Lassen Sie den Port nur auf dem eigenen Rechner oder setzen Sie einen Proxy mit Anmeldung davor."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Punkte stammen aus der Lektüre von Code und Dokumentation, nicht aus einer Messung des Netzwerkverkehrs. Das ältere Docker-Image kann sich anders verhalten."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sie sich eignet",
        items: [
          "**Teams mit einem gut ausgestatteten NVIDIA-Server**, die per Formular und Diagramm statt per Skript feinabstimmen wollen.",
          "**Data Scientists**, die viele Experimente fahren und sie an einem Ort vergleichen möchten.",
          "**Einzelnutzer:** Laut [FAQ](https://docs.h2o.ai/h2o-llmstudio/faqs) wurde das Werkzeug für jeweils eine Person entworfen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen",
        columns: [
          "Werkzeug",
          "Plattformen",
          "Lizenz",
          "Sinnvoll, wenn"
        ],
        rows: [
          {
            Werkzeug: "[LLaMA-Factory](/de/power-local-llm/llama-factory-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "Apache-2.0",
            "Sinnvoll, wenn": "Sie GGUF- oder Ollama-Export brauchen"
          },
          {
            Werkzeug: "[Unsloth](/de/power-local-llm/unsloth-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "Apache-2.0 / AGPL-3.0",
            "Sinnvoll, wenn": "Sie auf einer Consumer-Karte trainieren"
          }
        ],
        note: "H2O LLM Studio bleibt die passendere Wahl, wenn Sie auf einem großen NVIDIA-Rechner Experimente per Formular verwalten wollen."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist H2O LLM Studio dasselbe wie h2oGPT?",
            a: "Nein. h2oGPT ist ein eigenes Projekt von H2O.ai; LLM Studio ist das Trainingswerkzeug, und die Dokumentation beschreibt, wie ein trainiertes Modell in h2oGPT übernommen wird."
          },
          {
            q: "Muss ich Python können?",
            a: "Für die grafische Oberfläche nicht. Die Installation aus dem Quellcode und die Kommandozeile setzen Übung im Linux-Terminal voraus."
          },
          {
            q: "Wie müssen die Trainingsdaten aussehen?",
            a: "Eine Tabelle mit mindestens zwei Spalten: Anweisungen und erwartete Antworten. Die FAQ rät zu mindestens 1.000 Datensätzen."
          },
          {
            q: "Kann ich es ohne eigene GPU ausprobieren?",
            a: "Die README verlinkt eine kostenpflichtige Cloud-Vorlage und Notebooks für die Kommandozeile. Ihre Daten liegen dann auf den Rechnern dieses Anbieters."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "H2O LLM Studio bietet einen breiten, aktiv gepflegten Fine-Tuning-Ablauf ohne Code unter einer freizügigen Lizenz. Die Eintrittshürde ist die Hardware: Die Dokumentation verlangt weit mehr Arbeitsspeicher, als ein üblicher Desktop hat, und das fertige Docker-Tag liegt deutlich hinter dem Quellcode. Geeignet ist die App für alle, die schon einen großen NVIDIA-Rechner betreiben. Mit einer einzelnen Consumer-Karte oder einem Mac beginnen Sie besser mit einer der Alternativen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README](https://github.com/h2oai/h2o-llmstudio) — Funktionen, Installationsbefehle und Treiberversion, gelesen am 25. Dezember 2026.",
          "[Einrichtung von H2O LLM Studio](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) — Voraussetzungen und WSL2-Schritte.",
          "[Tags bei Docker Hub](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags) — Upload-Daten, gelesen am 25. Dezember 2026.",
          "[Konfiguration im Quellcode](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py) — voreingestellte Validierungsmetrik.",
          "[Docker: Ports veröffentlichen](https://docs.docker.com/engine/network/port-publishing/) — Erreichbarkeit veröffentlichter Ports.",
          "[Seite zu H2O Cascade](https://h2o.ai/platform/ai-cloud/make/llm-studio) — Nachfolger des Enterprise-Produkts."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[LLaMA-Factory-Rezension](/de/power-local-llm/llama-factory-review) — Fine-Tuning mit Web-Oberfläche und Kommandozeile.",
          "[Unsloth-Rezension](/de/power-local-llm/unsloth-review) — speichersparendes Fine-Tuning auf Consumer-GPUs.",
          "[Kiln-Rezension](/de/power-local-llm/kiln-review) — Datensätze, Bewertung und Fine-Tuning in einer Desktop-App.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — alle Werkzeuge für lokale KI."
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
    heroImage: "/images/h2o-llm-studio-review-hero-fr.webp",
    title: "Avis H2O LLM Studio : fine-tuning de LLM sans code",
    seoTitle: "Avis H2O LLM Studio : fine-tuning de LLM sans code",
    intro: "H2O LLM Studio est une application gratuite et open source de H2O.ai pour affiner de grands modèles de langage dans le navigateur, sans écrire de code. Vérifiez d’abord votre machine : l’outil vise une station de travail ou un serveur NVIDIA. Les sources sont le [README](https://github.com/h2oai/h2o-llmstudio), la [documentation officielle](https://docs.h2o.ai/h2o-llmstudio/), le code source et le registre d’images, consultés le 1er janvier 2027.",
    metaDescription: "Avis H2O LLM Studio : fine-tuning sans code gratuit avec LoRA et DPO dans le navigateur. Prérequis, flux de données, tags Docker et alternatives.",
    twitterDescription: "Avis H2O LLM Studio : fine-tuning sans code gratuit avec LoRA et DPO dans le navigateur. Prérequis, flux de données, tags Docker et alternatives.",
    audience: "Pour qui veut affiner un modèle sur son propre matériel NVIDIA et doit connaître les prérequis, les voies d’installation et les données qui peuvent sortir de la machine.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "H2O LLM Studio",
    targetKeywords: [
      "h2o llm studio",
      "h2o llm studio configuration requise",
      "installer h2o llm studio",
      "h2o llm studio docker",
      "fine-tuning llm sans code",
      "avis h2o llm studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA"
    ],
    leadAnswerBlock: "**H2O LLM Studio permet d’affiner des modèles de langage dans une interface graphique, sans écrire de code, avec des méthodes comme LoRA et DPO et une comparaison des expériences côte à côte.** **Prévoyez d’abord le matériel : le [guide d’installation](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) indique au moins 128 Go de RAM, Ubuntu et un GPU NVIDIA récent.**",
    quickAnswerTop: {
      fr: {
        question: "Puis-je affiner un modèle sans écrire de code ?",
        answer: "Oui, dans l’interface graphique : chargez un tableau d’exemples, choisissez un modèle de base et entraînez. La machine documentée est un système Ubuntu avec un GPU NVIDIA et au moins 128 Go de RAM ; sous Windows il faut passer par WSL2, et nous n’avons trouvé aucune instruction pour macOS.",
        bullets: [
          "Gratuit sous licence Apache 2.0.",
          "S’utilise dans le navigateur à une adresse locale, une fois le serveur lancé.",
          "H2O recommande au moins 24 Go de mémoire GPU pour les grands modèles.",
          "Les modèles obtenus se téléchargent ou s’envoient sur Hugging Face."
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
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que H2O LLM Studio ?",
        anchor: "what-is-h2o-llm-studio"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Comment installer H2O LLM Studio",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Ce qu’il sait faire",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Données et accès",
        anchor: "privacy"
      },
      {
        label: "À qui il convient",
        anchor: "who-should-use"
      },
      {
        label: "Alternatives",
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
            text: "H2O LLM Studio est une application web de H2O.ai qui affine des modèles de langage sur votre propre machine NVIDIA."
          },
          {
            type: "plain-terms",
            text: "Vous chargez un tableau de questions et réponses d’exemple, choisissez un modèle de base et des réglages, et l’application entraîne une version adaptée de ce modèle."
          }
        ],
        items: [
          "Éditeur : H2O.ai, dont l’adresse est à Mountain View, en Californie.",
          "Version actuelle : v1.15.7, publiée le 21 décembre 2026 ; dernier commit le 25 décembre 2026.",
          "Interface : une application web graphique et une ligne de commande pilotée par fichiers de configuration.",
          "Prix : l’application open source est gratuite ; le vrai coût est le matériel.",
          "À ne pas confondre avec H2O Cascade, la plateforme commerciale désormais présentée sur l’ancienne page produit de h2o.ai."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nos soins : cet article repose sur la documentation et le code source du projet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer H2O LLM Studio",
        content: "**Vérifiez quatre points : la mémoire, l’âge de l’image Docker, la destination des données d’évaluation et l’accès à la page web.**",
        items: [
          "Matériel : comparez votre machine au [minimum documenté](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) ; le tableau de configuration détaille chaque point.",
          "Docker : le tag `latest` cité dans le README est [bien plus ancien que la version actuelle](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags) ; voir Où l’obtenir.",
          "Données : la métrique de qualité par défaut peut appeler un service d’IA externe ; voir Données et accès.",
          "Accès : un port Docker publié est [joignable au-delà de votre ordinateur par défaut](https://docs.docker.com/engine/network/port-publishing/).",
          "Alternatives : [LLaMA-Factory](/fr/power-local-llm/llama-factory-review) ou [Unsloth](/fr/power-local-llm/unsloth-review) si votre matériel est plus modeste ou si vous n’utilisez pas Linux."
        ],
        note: "Consulté le 1er janvier 2027 : README, documentation, code source et Docker Hub."
      },
      overview: {
        id: "what-is-h2o-llm-studio",
        title: "Qu’est-ce que H2O LLM Studio ?",
        content: [
          "**H2O LLM Studio est un framework doté d’une interface graphique pour l’affinage de grands modèles de langage, publié par H2O.ai dans le dépôt [h2oai/h2o-llmstudio](https://github.com/h2oai/h2o-llmstudio).** Affiner un modèle, c’est poursuivre son entraînement sur vos exemples pour qu’il réponde comme vos données le montrent.",
          "L’adresse h2o.ai qui présentait LLM Studio [affiche désormais H2O Cascade](https://h2o.ai/platform/ai-cloud/make/llm-studio), décrit comme le successeur de H2O Enterprise LLM Studio, une plateforme d’entreprise vendue sur devis. Le projet open source examiné ici est distinct et continue de publier des versions."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**La voie documentée la plus courte est une commande Docker sur une machine Linux dotée du NVIDIA Container Toolkit ; le projet recommande l’installation depuis les sources avec uv.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Docker",
            "Comment l’obtenir": "Image officielle ; commande ci-dessous, [tags](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags)"
          },
          {
            Option: "Depuis les sources",
            "Comment l’obtenir": "Python 3.12 et uv, puis `make setup` et `make llmstudio`"
          },
          {
            Option: "Windows",
            "Comment l’obtenir": "Via WSL2, selon le [guide](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[Documentation de H2O LLM Studio](https://docs.h2o.ai/h2o-llmstudio/)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[Dépôt GitHub](https://github.com/h2oai/h2o-llmstudio)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[Politique de H2O.ai](https://h2o.ai/legal/privacy/)"
          }
        ],
        codeBlock: "mkdir -p llmstudio_mnt\nchmod 777 llmstudio_mnt\ndocker run --runtime=nvidia --shm-size=64g --init --rm -it \\\n  -u $(id -u):$(id -g) -p 127.0.0.1:10101:10101 \\\n  -v $(pwd)/llmstudio_mnt:/mount \\\n  h2oairelease/h2oai-llmstudio-app:latest",
        codeLanguage: "bash",
        note: "Le 25 décembre 2026, Docker Hub indiquait un dernier envoi de `latest` le 18 septembre 2025 et v1.15.4 (18 novembre 2026) comme tag de version le plus récent, alors que GitHub en était à v1.15.7. Une image envoyée en 2025 ne peut pas contenir les correctifs ultérieurs : demandez un tag de version ou compilez depuis les sources. La commande ci-dessus lie le port à votre ordinateur avec `127.0.0.1:` ; celle du README ne le fait pas."
      },
      setup: {
        id: "setup",
        title: "Comment installer H2O LLM Studio",
        content: [
          "**L’ordre suit le README pour une installation depuis les sources sous Linux.**"
        ],
        numberedItems: [
          "Vérifiez : Ubuntu 16.04 ou plus récent, un GPU NVIDIA récent et son pilote ; sous Windows, utilisez WSL2.",
          "Clonez le [dépôt](https://github.com/h2oai/h2o-llmstudio) et installez Python 3.12 et uv.",
          "Lancez `make setup` pour créer l’environnement.",
          "Lancez `make llmstudio` pour démarrer le serveur.",
          "Ouvrez http://localhost:10101/ dans le navigateur ; le README recommande Chrome.",
          "Importez un jeu de données, créez une expérience et lancez l’entraînement."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**La documentation s’adresse à des serveurs et stations Ubuntu équipés de cartes NVIDIA.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Système",
            "Ce que disent les sources": "Ubuntu 16.04 ou plus ; Windows via WSL2"
          },
          {
            "Élément": "Carte graphique",
            "Ce que disent les sources": "Au moins un GPU NVIDIA récent"
          },
          {
            "Élément": "Mémoire vive",
            "Ce que disent les sources": "128 Go ou plus ; 256 Go+ pour les grands"
          },
          {
            "Élément": "Mémoire GPU",
            "Ce que disent les sources": "24 Go ou plus conseillés (grands modèles)"
          },
          {
            "Élément": "Pilote NVIDIA",
            "Ce que disent les sources": "README : 580+ ; page de doc : 470.57.02"
          },
          {
            "Élément": "Réseau",
            "Ce que disent les sources": "PyPI, Hugging Face, PyTorch, NVIDIA"
          }
        ],
        note: "Les deux chiffres de pilote divergent ; le plus élevé, celui du README, correspond à la version actuelle avec CUDA 13. Aucun chiffre de RAM n’est donné pour les petits modèles."
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        columns: [
          "Tâche",
          "Option",
          "Où elle s’exécute"
        ],
        rows: [
          {
            "Tâche": "Modèle de base",
            Option: "Modèles de Hugging Face",
            "Où elle s’exécute": "Téléchargés sur votre machine"
          },
          {
            "Tâche": "Entraînement",
            Option: "LoRA, chargement en 8 ou 4 bits",
            "Où elle s’exécute": "Votre ou vos GPU NVIDIA"
          },
          {
            "Tâche": "Essayer le résultat",
            Option: "Onglet Chat ou `prompt.py`",
            "Où elle s’exécute": "Votre machine"
          },
          {
            "Tâche": "Évaluation",
            Option: "BLEU ou Perplexity",
            "Où elle s’exécute": "Votre machine"
          },
          {
            "Tâche": "Évaluation (juge IA)",
            Option: "OpenAI, ou un LLM local via `OPENAI_API_BASE`",
            "Où elle s’exécute": "Le service vers lequel vous pointez"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Ce qu’il sait faire",
        content: [
          "**Ces fonctions sont tirées du README et de la documentation.**"
        ],
        items: [
          "**Entraînement économe.** Adaptateurs LoRA, plus précision 8 bits ou 4 bits pour le modèle de base ; la FAQ les conseille dès 7B sur des cartes grand public.",
          "**Méthodes.** Affinage classique, méthodes de préférence DPO, IPO et KTO, classification et régression, et une option expérimentale d’apprentissage par renforcement.",
          "**Données.** Fichiers CSV, Parquet ou ZIP téléversés, ou issus de S3, Azure Datalake, H2O Drive, Kaggle et Hugging Face.",
          "**Comparaison.** Graphiques, métriques, expériences côte à côte et un onglet de discussion pour essayer le modèle entraîné.",
          "**Sorties.** Télécharger le modèle ou seulement l’adaptateur LoRA, ou l’envoyer sur Hugging Face. Nous n’avons trouvé aucun export GGUF dans la documentation.",
          "**Passage à l’échelle.** Plusieurs GPU par entraînement distribué, en ligne de commande."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Comparer des essais.** Entraînez les mêmes données avec d’autres réglages et comparez les graphiques côte à côte.",
          "**Données de préférence.** Utilisez DPO avec une réponse retenue et une réponse rejetée par requête.",
          "**Ligne de commande.** Lancez `uv run python llm_studio/train.py -Y config.yaml` avec un fichier de configuration.",
          "**Partager le modèle.** Exportez une expérience terminée vers Hugging Face, ou téléchargez seulement l’adaptateur LoRA."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: [
          "**Ces points viennent du README et de la FAQ du projet.**"
        ],
        items: [
          "**Mémoire GPU insuffisante.** Chargez le modèle de base en 8 ou 4 bits, activez LoRA et réduisez la taille de lot ou la longueur maximale.",
          "**Trop peu de données.** La FAQ juge au moins 1 000 enregistrements indispensables.",
          "**Délais dépassés sur un serveur distant.** Augmentez les variables `H2O_WAVE_APP_*_TIMEOUT` (5 secondes par défaut).",
          "**Toutes origines acceptées.** `H2O_WAVE_ALLOWED_ORIGINS=\"*\"` accepte n’importe quelle origine ; ne le définissez que si un proxy cloud l’exige.",
          "**Mettre à jour en cours de projet.** Figez la version utilisée, la rétrocompatibilité n’étant pas garantie."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Données et accès",
        content: [
          "**L’entraînement tourne sur votre propre matériel, mais vérifiez un réglage par défaut.** Dans le [code source actuel](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py), la métrique de validation pour la génération de texte est GPT. Si une clé d’API OpenAI est définie, les prédictions partent vers l’API OpenAI ou vers l’adresse de `OPENAI_API_BASE` ; sans clé, le code passe à BLEU, et aussi au-delà de 100 enregistrements de validation. Si vos données doivent rester sur la machine, choisissez BLEU ou Perplexity, ou dirigez l’adresse vers votre propre serveur.",
          "Le code contient aussi [l’analyse web Heap](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/app_utils/sections/common.py), désactivée tant que `H2O_LLM_STUDIO_ENABLE_HEAP` ne vaut pas `True` ; la configuration destinée à la plateforme cloud de H2O l’active. Le Dockerfile coupe la télémétrie de Hugging Face.",
          "Le guide ne décrit ni connexion ni HTTPS pour la page web locale, et une [demande de guide HTTPS](https://github.com/h2oai/h2o-llmstudio/issues/314) est ouverte depuis 2023. Gardez le port sur votre ordinateur ou placez devant lui un proxy avec authentification."
        ],
        callouts: [
          {
            type: "note",
            text: "Ces points viennent de la lecture du code et de la documentation, pas d’une observation du trafic réseau. L’image Docker plus ancienne peut se comporter autrement."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il convient",
        items: [
          "**Les équipes disposant d’un serveur NVIDIA bien doté** qui veulent affiner par formulaires et graphiques plutôt que par scripts.",
          "**Les data scientists** qui multiplient les expériences et veulent les comparer au même endroit.",
          "**Un utilisateur à la fois :** la [FAQ](https://docs.h2o.ai/h2o-llmstudio/faqs) indique que l’outil a été conçu ainsi."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternatives",
        columns: [
          "Outil",
          "Plateformes",
          "Licence",
          "À choisir si"
        ],
        rows: [
          {
            Outil: "[LLaMA-Factory](/fr/power-local-llm/llama-factory-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "Apache-2.0",
            "À choisir si": "Vous voulez un export GGUF ou Ollama"
          },
          {
            Outil: "[Unsloth](/fr/power-local-llm/unsloth-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "Apache-2.0 / AGPL-3.0",
            "À choisir si": "Vous affinez sur une seule carte grand public"
          }
        ],
        note: "H2O LLM Studio reste mieux adapté si vous voulez gérer des expériences par formulaires sur une grosse machine NVIDIA."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "H2O LLM Studio est-il la même chose que h2oGPT ?",
            a: "Non. h2oGPT est un autre projet de H2O.ai ; LLM Studio sert à entraîner, et sa documentation explique comment importer un modèle entraîné dans h2oGPT."
          },
          {
            q: "Faut-il connaître Python ?",
            a: "Pas pour l’interface graphique. L’installation depuis les sources et la ligne de commande supposent d’être à l’aise avec un terminal Linux."
          },
          {
            q: "À quoi doivent ressembler les données ?",
            a: "Un tableau d’au moins deux colonnes : les consignes et les réponses attendues. La FAQ conseille au moins 1 000 exemples."
          },
          {
            q: "Peut-on l’essayer sans GPU personnel ?",
            a: "Le README propose un modèle cloud payant et des notebooks en ligne de commande. Vos données se trouvent alors sur les machines de ce fournisseur."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "H2O LLM Studio offre un parcours d’affinage sans code, large et activement maintenu, sous une licence permissive. Le ticket d’entrée est matériel : la documentation demande bien plus de mémoire vive que n’en a un ordinateur de bureau courant, et le tag Docker prêt à l’emploi est loin derrière le code source. Il convient à ceux qui exploitent déjà une grosse machine NVIDIA. Avec une seule carte grand public ou un Mac, commencez par une alternative."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README](https://github.com/h2oai/h2o-llmstudio) — fonctions, commandes d’installation et version du pilote, consulté le 25 décembre 2026.",
          "[Installer H2O LLM Studio](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) — prérequis et étapes WSL2.",
          "[Tags Docker Hub](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags) — dates d’envoi relevées le 25 décembre 2026.",
          "[Fichier de configuration](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py) — métrique de validation par défaut.",
          "[Publication de ports Docker](https://docs.docker.com/engine/network/port-publishing/) — accessibilité des ports publiés.",
          "[Page H2O Cascade](https://h2o.ai/platform/ai-cloud/make/llm-studio) — successeur du produit Enterprise."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur LLaMA-Factory](/fr/power-local-llm/llama-factory-review) — affinage avec interface web et ligne de commande.",
          "[Avis sur Unsloth](/fr/power-local-llm/unsloth-review) — affinage économe en mémoire sur GPU grand public.",
          "[Avis sur Kiln](/fr/power-local-llm/kiln-review) — jeux de données, évaluation et affinage dans une application de bureau.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — tous les outils d’IA locale."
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
    heroImage: "/images/h2o-llm-studio-review-hero-es.webp",
    title: "Reseña de H2O LLM Studio: ajuste fino de LLM sin código",
    seoTitle: "Reseña de H2O LLM Studio: ajuste fino de LLM sin código",
    intro: "H2O LLM Studio es una app gratuita y de código abierto de H2O.ai para ajustar grandes modelos de lenguaje desde el navegador, sin escribir código. Comprueba antes tu equipo: es una herramienta para una estación o un servidor NVIDIA. Las fuentes son el [README](https://github.com/h2oai/h2o-llmstudio), la [documentación oficial](https://docs.h2o.ai/h2o-llmstudio/), el código fuente y el registro de imágenes, consultados el 1 de enero de 2027.",
    metaDescription: "Reseña de H2O LLM Studio: ajuste fino gratis sin código con LoRA y DPO en el navegador. Requisitos, flujo de datos, etiquetas Docker y alternativas.",
    twitterDescription: "Reseña de H2O LLM Studio: ajuste fino gratis sin código con LoRA y DPO en el navegador. Requisitos, flujo de datos, etiquetas Docker y alternativas.",
    audience: "Para quien quiere ajustar un modelo en su propio hardware NVIDIA y necesita conocer antes los requisitos, las vías de instalación y qué datos pueden salir del equipo.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "H2O LLM Studio",
    targetKeywords: [
      "h2o llm studio",
      "h2o llm studio requisitos",
      "instalar h2o llm studio",
      "h2o llm studio docker",
      "fine-tuning de llm sin código",
      "reseña h2o llm studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA"
    ],
    leadAnswerBlock: "**H2O LLM Studio permite ajustar modelos de lenguaje desde una interfaz gráfica, sin escribir código, con métodos como LoRA y DPO y comparando experimentos en paralelo.** **Planifica primero el hardware: la [guía de instalación](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) pide al menos 128 GB de RAM, Ubuntu y una GPU NVIDIA reciente.**",
    quickAnswerTop: {
      es: {
        question: "¿Puedo ajustar un modelo sin escribir código?",
        answer: "Sí, desde la interfaz gráfica: carga una tabla de ejemplos, elige un modelo base y entrena. El equipo documentado es un sistema Ubuntu con GPU NVIDIA y al menos 128 GB de RAM; en Windows se usa WSL2, y no encontramos instrucciones para macOS.",
        bullets: [
          "Gratis bajo la licencia Apache 2.0.",
          "Se usa en el navegador en una dirección local tras arrancar el servidor.",
          "H2O recomienda 24 GB de memoria gráfica o más para modelos grandes.",
          "Los modelos resultantes se descargan o se suben a Hugging Face."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es H2O LLM Studio?",
        anchor: "what-is-h2o-llm-studio"
      },
      {
        label: "Dónde conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar H2O LLM Studio",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Qué puede hacer",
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
        label: "Datos y acceso",
        anchor: "privacy"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Alternativas",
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
            text: "H2O LLM Studio es una aplicación web de H2O.ai que ajusta modelos de lenguaje en tu propio equipo NVIDIA."
          },
          {
            type: "plain-terms",
            text: "Cargas una tabla de preguntas y respuestas de ejemplo, eliges un modelo base y unos ajustes, y la aplicación entrena una versión adaptada de ese modelo."
          }
        ],
        items: [
          "Creador: H2O.ai, con dirección en Mountain View, California.",
          "Versión actual: v1.15.7, publicada el 21 de diciembre de 2026; último cambio de código el 25 de diciembre de 2026.",
          "Interfaz: aplicación web gráfica y línea de comandos con archivos de configuración.",
          "Precio: la aplicación de código abierto no cuesta nada; el coste real es el hardware.",
          "No es lo mismo que H2O Cascade, la plataforma comercial que ahora muestra la antigua página de producto de h2o.ai."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba práctica: esta reseña se basa en la documentación y el código fuente del proyecto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar H2O LLM Studio",
        content: "**Comprueba cuatro cosas: la memoria, la antigüedad de la imagen Docker, a dónde van los datos de evaluación y quién puede abrir la página web.**",
        items: [
          "Hardware: compara tu equipo con el [mínimo documentado](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio); la tabla de requisitos detalla cada punto.",
          "Docker: la etiqueta `latest` que cita el README es [mucho más antigua que la versión actual](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags); consulta Dónde conseguirlo.",
          "Datos: la métrica de calidad predeterminada puede llamar a un servicio de IA externo; consulta Datos y acceso.",
          "Acceso: un puerto publicado por Docker es [accesible desde fuera de tu equipo por defecto](https://docs.docker.com/engine/network/port-publishing/).",
          "Alternativas: [LLaMA-Factory](/es/power-local-llm/llama-factory-review) o [Unsloth](/es/power-local-llm/unsloth-review) si tu hardware es menor o no usas Linux."
        ],
        note: "Leído el 1 de enero de 2027 en el README, la documentación, el código y Docker Hub."
      },
      overview: {
        id: "what-is-h2o-llm-studio",
        title: "¿Qué es H2O LLM Studio?",
        content: [
          "**H2O LLM Studio es un framework con interfaz gráfica para ajustar modelos de lenguaje grandes, publicado por H2O.ai en el repositorio [h2oai/h2o-llmstudio](https://github.com/h2oai/h2o-llmstudio).** Ajustar un modelo significa seguir entrenándolo con tus ejemplos para que responda como muestran tus datos.",
          "La dirección de h2o.ai que presentaba LLM Studio [muestra ahora H2O Cascade](https://h2o.ai/platform/ai-cloud/make/llm-studio), descrito como sucesor de H2O Enterprise LLM Studio, una plataforma para empresas que se contrata con ventas. El proyecto de código abierto que reseñamos es independiente y sigue publicando versiones."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Dónde conseguirlo",
        content: [
          "**La vía documentada más corta es un comando de Docker en un equipo Linux con NVIDIA Container Toolkit; el proyecto recomienda instalar desde el código con uv.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Docker",
            "Cómo conseguirlo": "Imagen oficial; comando abajo, [etiquetas](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags)"
          },
          {
            "Opción": "Desde el código",
            "Cómo conseguirlo": "Python 3.12 y uv, luego `make setup` y `make llmstudio`"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "Con WSL2, según la [guía](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[Documentación de H2O LLM Studio](https://docs.h2o.ai/h2o-llmstudio/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[Repositorio en GitHub](https://github.com/h2oai/h2o-llmstudio)"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[Política de privacidad de H2O.ai](https://h2o.ai/legal/privacy/)"
          }
        ],
        codeBlock: "mkdir -p llmstudio_mnt\nchmod 777 llmstudio_mnt\ndocker run --runtime=nvidia --shm-size=64g --init --rm -it \\\n  -u $(id -u):$(id -g) -p 127.0.0.1:10101:10101 \\\n  -v $(pwd)/llmstudio_mnt:/mount \\\n  h2oairelease/h2oai-llmstudio-app:latest",
        codeLanguage: "bash",
        note: "El 25 de diciembre de 2026, Docker Hub mostraba que `latest` se subió por última vez el 18 de septiembre de 2025 y que v1.15.4 (18 de noviembre de 2026) era la etiqueta de versión más nueva, mientras GitHub iba por v1.15.7. Una imagen subida en 2025 no puede incluir correcciones posteriores: pide una etiqueta de versión o compila desde el código. El comando de arriba limita el puerto a tu equipo con `127.0.0.1:`; el del README no lo hace."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar H2O LLM Studio",
        content: [
          "**El orden sigue el README para instalar desde el código fuente en Linux.**"
        ],
        numberedItems: [
          "Comprueba: Ubuntu 16.04 o posterior, una GPU NVIDIA reciente y su controlador; en Windows usa WSL2.",
          "Clona el [repositorio](https://github.com/h2oai/h2o-llmstudio) e instala Python 3.12 y uv.",
          "Ejecuta `make setup` para crear el entorno.",
          "Ejecuta `make llmstudio` para arrancar el servidor.",
          "Abre http://localhost:10101/ en el navegador; el README recomienda Chrome.",
          "Importa un conjunto de datos, crea un experimento e inicia el entrenamiento."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**La documentación está escrita para servidores y estaciones Ubuntu con tarjetas NVIDIA.**"
        ],
        columns: [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Sistema operativo",
            "Lo que dicen las fuentes": "Ubuntu 16.04 o posterior; Windows con WSL2"
          },
          {
            Elemento: "Tarjeta gráfica",
            "Lo que dicen las fuentes": "Al menos una GPU NVIDIA reciente"
          },
          {
            Elemento: "Memoria RAM",
            "Lo que dicen las fuentes": "128 GB o más; 256 GB+ en modelos grandes"
          },
          {
            Elemento: "Memoria gráfica",
            "Lo que dicen las fuentes": "24 GB o más para modelos grandes"
          },
          {
            Elemento: "Controlador NVIDIA",
            "Lo que dicen las fuentes": "README: 580+; página de docs: 470.57.02"
          },
          {
            Elemento: "Red",
            "Lo que dicen las fuentes": "PyPI, Hugging Face, PyTorch, NVIDIA"
          }
        ],
        note: "Las dos cifras del controlador no coinciden; la más alta, del README, encaja con la compilación actual con CUDA 13. No se da una cifra de RAM para modelos pequeños."
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        columns: [
          "Tarea",
          "Opción",
          "Dónde se ejecuta"
        ],
        rows: [
          {
            Tarea: "Modelo base",
            "Opción": "Modelos de Hugging Face",
            "Dónde se ejecuta": "Descargados en tu equipo"
          },
          {
            Tarea: "Entrenamiento",
            "Opción": "LoRA, carga en 8 o 4 bits",
            "Dónde se ejecuta": "Tu GPU o GPUs NVIDIA"
          },
          {
            Tarea: "Probar el resultado",
            "Opción": "Pestaña Chat o `prompt.py`",
            "Dónde se ejecuta": "Tu equipo"
          },
          {
            Tarea: "Evaluación",
            "Opción": "BLEU o Perplexity",
            "Dónde se ejecuta": "Tu equipo"
          },
          {
            Tarea: "Evaluación (juez de IA)",
            "Opción": "OpenAI o un LLM local mediante `OPENAI_API_BASE`",
            "Dónde se ejecuta": "El servicio al que lo apuntes"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "Qué puede hacer",
        content: [
          "**Estas funciones proceden del README y la documentación.**"
        ],
        items: [
          "**Entrenar con poca memoria gráfica.** Adaptadores LoRA y precisión de 8 o 4 bits para el modelo base; las preguntas frecuentes lo aconsejan desde 7B en tarjetas de consumo.",
          "**Métodos.** Ajuste estándar, métodos de preferencia como DPO, IPO y KTO, clasificación y regresión, y una opción experimental de aprendizaje por refuerzo.",
          "**Datos.** Archivos CSV, Parquet o ZIP subidos, o desde S3, Azure Datalake, H2O Drive, Kaggle y Hugging Face.",
          "**Comparar pruebas.** Gráficos, métricas, experimentos lado a lado y una pestaña de chat para probar el modelo entrenado.",
          "**Resultado.** Descargar el modelo o solo el adaptador LoRA, o subirlo a Hugging Face. No encontramos exportación a GGUF en la documentación.",
          "**Escala.** Varias GPU con entrenamiento distribuido desde la línea de comandos."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Comparar ejecuciones.** Entrena los mismos datos con otros ajustes y compara las gráficas en paralelo.",
          "**Datos de preferencia.** Usa DPO con una respuesta elegida y otra rechazada por cada prompt.",
          "**Línea de comandos.** Ejecuta `uv run python llm_studio/train.py -Y config.yaml` con un archivo de configuración.",
          "**Compartir el modelo.** Exporta un experimento terminado a Hugging Face o descarga solo el adaptador LoRA."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: [
          "**Proceden del README y las preguntas frecuentes del proyecto.**"
        ],
        items: [
          "**Falta de memoria en la GPU.** Carga el modelo base en 8 o 4 bits, activa LoRA y reduce el tamaño de lote o la longitud máxima.",
          "**Muy pocos datos.** Las preguntas frecuentes consideran imprescindibles al menos 1000 registros.",
          "**Tiempos de espera en un servidor remoto.** Sube las variables `H2O_WAVE_APP_*_TIMEOUT`, que por defecto son 5 segundos.",
          "**Aceptar cualquier origen.** `H2O_WAVE_ALLOWED_ORIGINS=\"*\"` admite cualquier origen; úsalo solo donde lo exija un proxy en la nube.",
          "**Actualizar a mitad de proyecto.** Fija la versión que usaste, porque no se garantiza la compatibilidad hacia atrás."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datos y acceso",
        content: [
          "**El entrenamiento se ejecuta en tu propio hardware, pero revisa un valor por defecto.** En el [código actual](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py), la métrica de validación para generación de texto es GPT. Si hay una clave de API de OpenAI configurada, las predicciones van a la API de OpenAI o a la dirección de `OPENAI_API_BASE`; sin clave, el código cambia a BLEU, y también con más de 100 registros de validación. Si tus datos deben quedarse en el equipo, elige BLEU o Perplexity, o apunta la dirección a tu propio servidor.",
          "El código incluye además la [analítica web Heap](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/app_utils/sections/common.py), desactivada salvo que `H2O_LLM_STUDIO_ENABLE_HEAP` valga `True`; la configuración para la plataforma en la nube de H2O la activa. El Dockerfile desactiva la telemetría de Hugging Face.",
          "La guía no describe inicio de sesión ni HTTPS para la página web local, y una [petición de guía para HTTPS](https://github.com/h2oai/h2o-llmstudio/issues/314) sigue abierta desde 2023. Deja el puerto solo en tu equipo o pon delante un proxy con autenticación."
        ],
        callouts: [
          {
            type: "note",
            text: "Estos puntos salen de leer el código y la documentación, no de observar el tráfico de red. La imagen Docker más antigua puede comportarse de otro modo."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Equipos con un servidor NVIDIA bien dotado** que quieren ajustar modelos con formularios y gráficos en lugar de scripts.",
          "**Científicos de datos** que lanzan muchos experimentos y quieren compararlos en un solo sitio.",
          "**Un usuario cada vez:** las [preguntas frecuentes](https://docs.h2o.ai/h2o-llmstudio/faqs) dicen que la herramienta se diseñó así."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Elígela si"
        ],
        rows: [
          {
            Herramienta: "[LLaMA-Factory](/es/power-local-llm/llama-factory-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "Apache-2.0",
            "Elígela si": "Necesitas exportar a GGUF u Ollama"
          },
          {
            Herramienta: "[Unsloth](/es/power-local-llm/unsloth-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "Apache-2.0 / AGPL-3.0",
            "Elígela si": "Entrenas con una sola tarjeta de consumo"
          }
        ],
        note: "H2O LLM Studio sigue siendo mejor opción si quieres gestionar experimentos con formularios en un equipo NVIDIA grande."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Es H2O LLM Studio lo mismo que h2oGPT?",
            a: "No. h2oGPT es otro proyecto de H2O.ai; LLM Studio es la herramienta de entrenamiento y su documentación explica cómo llevar un modelo entrenado a h2oGPT."
          },
          {
            q: "¿Hay que saber Python?",
            a: "Para la interfaz gráfica, no. Instalar desde el código y usar la línea de comandos exige soltura con un terminal Linux."
          },
          {
            q: "¿Cómo deben ser los datos de entrenamiento?",
            a: "Una tabla con al menos dos columnas: instrucciones y respuestas esperadas. Las preguntas frecuentes aconsejan un mínimo de 1.000 registros."
          },
          {
            q: "¿Puedo probarlo sin GPU propia?",
            a: "El README enlaza una plantilla de nube de pago y cuadernos para la línea de comandos. Tus datos quedan entonces en las máquinas de ese proveedor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "H2O LLM Studio ofrece un flujo de fine-tuning sin código amplio y mantenido activamente, con una licencia permisiva. La barrera de entrada es el hardware: la documentación pide mucha más RAM de la que tiene un sobremesa corriente, y la etiqueta de Docker lista para usar va muy por detrás del código. Encaja en quien ya dispone de un equipo NVIDIA grande. Con una sola tarjeta de consumo o un Mac, empieza por una alternativa."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README](https://github.com/h2oai/h2o-llmstudio) — funciones, comandos de instalación y versión del controlador, leído el 25 de diciembre de 2026.",
          "[Instalar H2O LLM Studio](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) — requisitos y pasos para WSL2.",
          "[Etiquetas en Docker Hub](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags) — fechas de subida leídas el 25 de diciembre de 2026.",
          "[Archivo de configuración](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py) — métrica de validación predeterminada.",
          "[Publicación de puertos en Docker](https://docs.docker.com/engine/network/port-publishing/) — alcance de los puertos publicados.",
          "[Página de H2O Cascade](https://h2o.ai/platform/ai-cloud/make/llm-studio) — sucesor del producto Enterprise."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de LLaMA-Factory](/es/power-local-llm/llama-factory-review) — fine-tuning con interfaz web y línea de comandos.",
          "[Reseña de Unsloth](/es/power-local-llm/unsloth-review) — fine-tuning con poca memoria en GPU de consumo.",
          "[Reseña de Kiln](/es/power-local-llm/kiln-review) — datos, evaluación y ajuste en una aplicación de escritorio.",
          "[Directorio de software para LLM locales](/es/directory) — todas las herramientas de IA local."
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
    heroImage: "/images/h2o-llm-studio-review-hero-pt.webp",
    title: "Análise do H2O LLM Studio: fine-tuning de LLM sem código",
    seoTitle: "Análise do H2O LLM Studio: fine-tuning de LLM sem código",
    intro: "O H2O LLM Studio é um app gratuito e de código aberto da H2O.ai para ajustar grandes modelos de linguagem pelo navegador, sem escrever código. Confira antes a sua máquina: é uma ferramenta para uma estação ou um servidor NVIDIA. As fontes são o [README](https://github.com/h2oai/h2o-llmstudio), a [documentação oficial](https://docs.h2o.ai/h2o-llmstudio/), o código-fonte e o registro de imagens, consultados em 1º de janeiro de 2027.",
    metaDescription: "Análise do H2O LLM Studio: fine-tuning gratuito sem código com LoRA e DPO no navegador. Requisitos, fluxo de dados, tags do Docker e alternativas.",
    twitterDescription: "Análise do H2O LLM Studio: fine-tuning gratuito sem código com LoRA e DPO no navegador. Requisitos, fluxo de dados, tags do Docker e alternativas.",
    audience: "Para quem quer ajustar um modelo no próprio hardware NVIDIA e precisa saber antes os requisitos, as formas de instalação e o que pode sair do computador.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "H2O LLM Studio",
    targetKeywords: [
      "h2o llm studio",
      "h2o llm studio requisitos",
      "instalar h2o llm studio",
      "h2o llm studio docker",
      "fine-tuning de llm sem código",
      "análise h2o llm studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA"
    ],
    leadAnswerBlock: "**O H2O LLM Studio permite ajustar modelos de linguagem por uma interface gráfica, sem escrever código, com métodos como LoRA e DPO e comparando experimentos lado a lado.** **Planeje o hardware antes: o [guia de instalação](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) pede pelo menos 128 GB de RAM, Ubuntu e uma GPU NVIDIA recente.**",
    quickAnswerTop: {
      pt: {
        question: "Dá para ajustar um modelo sem escrever código?",
        answer: "Sim, pela interface gráfica: carregue uma tabela de exemplos, escolha um modelo base e treine. A máquina documentada é um sistema Ubuntu com GPU NVIDIA e pelo menos 128 GB de RAM; no Windows usa-se o WSL2, e não encontramos instruções para macOS.",
        bullets: [
          "Gratuito sob a licença Apache 2.0.",
          "É usado no navegador, em um endereço local, depois de iniciar o servidor.",
          "A H2O recomenda 24 GB de memória de vídeo ou mais para modelos grandes.",
          "Os modelos prontos podem ser baixados ou enviados ao Hugging Face."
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
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o H2O LLM Studio?",
        anchor: "what-is-h2o-llm-studio"
      },
      {
        label: "Onde obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o H2O LLM Studio",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "O que ele faz",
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
        label: "Dados e acesso",
        anchor: "privacy"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "Alternativas",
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
        label: "Leia também",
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
            text: "O H2O LLM Studio é um aplicativo web da H2O.ai que ajusta modelos de linguagem na sua própria máquina NVIDIA."
          },
          {
            type: "plain-terms",
            text: "Você carrega uma tabela com perguntas e respostas de exemplo, escolhe um modelo base e os parâmetros, e o aplicativo treina uma versão adaptada desse modelo."
          }
        ],
        items: [
          "Desenvolvedor: H2O.ai, com endereço em Mountain View, na Califórnia.",
          "Versão atual: v1.15.7, publicada em 21 de dezembro de 2026; último commit em 25 de dezembro de 2026.",
          "Interface: aplicativo web gráfico e linha de comando com arquivos de configuração.",
          "Preço: o aplicativo de código aberto não custa nada; o custo real é o hardware.",
          "Não é o mesmo produto que o H2O Cascade, a plataforma comercial hoje mostrada na antiga página de produto da h2o.ai."
        ],
        callouts: [
          {
            type: "note",
            text: "Não testado na prática: esta análise se baseia na documentação e no código-fonte do projeto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o H2O LLM Studio",
        content: "**Verifique quatro pontos: memória, idade da imagem Docker, destino dos dados de avaliação e quem consegue abrir a página web.**",
        items: [
          "Hardware: compare sua máquina com o [mínimo documentado](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio); a tabela de requisitos mostra cada item.",
          "Docker: a tag `latest` citada no README é [bem mais antiga que a versão atual](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags); veja Onde obter.",
          "Dados: a métrica de qualidade padrão pode chamar um serviço de IA externo; veja Dados e acesso.",
          "Acesso: uma porta publicada pelo Docker fica [acessível fora do seu computador por padrão](https://docs.docker.com/engine/network/port-publishing/).",
          "Alternativas: [LLaMA-Factory](/pt/power-local-llm/llama-factory-review) ou [Unsloth](/pt/power-local-llm/unsloth-review) se o seu hardware for menor ou você não usar Linux."
        ],
        note: "Lido em 1º de janeiro de 2027 no README, na documentação, no código e no Docker Hub."
      },
      overview: {
        id: "what-is-h2o-llm-studio",
        title: "O que é o H2O LLM Studio?",
        content: [
          "**O H2O LLM Studio é um framework com interface gráfica para fine-tuning de grandes modelos de linguagem, publicado pela H2O.ai no repositório [h2oai/h2o-llmstudio](https://github.com/h2oai/h2o-llmstudio).** Fazer fine-tuning é continuar treinando um modelo com os seus exemplos para que ele responda como os seus dados mostram.",
          "O endereço da h2o.ai que apresentava o LLM Studio [agora mostra o H2O Cascade](https://h2o.ai/platform/ai-cloud/make/llm-studio), descrito como sucessor do H2O Enterprise LLM Studio, uma plataforma corporativa vendida por equipe comercial. O projeto de código aberto analisado aqui é separado e continua lançando versões."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Onde obter",
        content: [
          "**O caminho documentado mais curto é um comando Docker em uma máquina Linux com o NVIDIA Container Toolkit; o projeto recomenda instalar a partir do código com uv.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Docker",
            "Como obter": "Imagem oficial; comando abaixo, [tags](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags)"
          },
          {
            "Opção": "Pelo código-fonte",
            "Como obter": "Python 3.12 e uv, depois `make setup` e `make llmstudio`"
          },
          {
            "Opção": "Windows",
            "Como obter": "Via WSL2, segundo o [guia](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)"
          },
          {
            "Opção": "Site",
            "Como obter": "[Documentação do H2O LLM Studio](https://docs.h2o.ai/h2o-llmstudio/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[Repositório no GitHub](https://github.com/h2oai/h2o-llmstudio)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[Política de privacidade da H2O.ai](https://h2o.ai/legal/privacy/)"
          }
        ],
        codeBlock: "mkdir -p llmstudio_mnt\nchmod 777 llmstudio_mnt\ndocker run --runtime=nvidia --shm-size=64g --init --rm -it \\\n  -u $(id -u):$(id -g) -p 127.0.0.1:10101:10101 \\\n  -v $(pwd)/llmstudio_mnt:/mount \\\n  h2oairelease/h2oai-llmstudio-app:latest",
        codeLanguage: "bash",
        note: "Em 25 de dezembro de 2026, o Docker Hub mostrava que `latest` foi enviada pela última vez em 18 de setembro de 2025 e que v1.15.4 (18 de novembro de 2026) era a tag de versão mais nova, enquanto o GitHub estava na v1.15.7. Uma imagem enviada em 2025 não pode conter correções posteriores: peça uma tag de versão ou compile pelo código. O comando acima prende a porta ao seu computador com `127.0.0.1:`; o do README não faz isso."
      },
      setup: {
        id: "setup",
        title: "Como instalar o H2O LLM Studio",
        content: [
          "**A ordem segue o README para instalar a partir do código-fonte no Linux.**"
        ],
        numberedItems: [
          "Confira: Ubuntu 16.04 ou mais novo, uma GPU NVIDIA recente e o driver; no Windows, use o WSL2.",
          "Clone o [repositório](https://github.com/h2oai/h2o-llmstudio) e instale Python 3.12 e uv.",
          "Execute `make setup` para criar o ambiente.",
          "Execute `make llmstudio` para iniciar o servidor.",
          "Abra http://localhost:10101/ no navegador; o README recomenda o Chrome.",
          "Importe um conjunto de dados, crie um experimento e inicie o treinamento."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**A documentação foi escrita para servidores e estações Ubuntu com placas NVIDIA.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Sistema operacional",
            "O que dizem as fontes": "Ubuntu 16.04 ou superior; Windows via WSL2"
          },
          {
            Item: "Placa de vídeo",
            "O que dizem as fontes": "Ao menos uma GPU NVIDIA recente"
          },
          {
            Item: "Memória RAM",
            "O que dizem as fontes": "128 GB ou mais; 256 GB+ em modelos grandes"
          },
          {
            Item: "Memória de vídeo",
            "O que dizem as fontes": "24 GB ou mais para modelos maiores"
          },
          {
            Item: "Driver NVIDIA",
            "O que dizem as fontes": "README: 580+; página da doc: 470.57.02"
          },
          {
            Item: "Rede",
            "O que dizem as fontes": "PyPI, Hugging Face, PyTorch, NVIDIA"
          }
        ],
        note: "Os dois números de driver divergem; o maior, do README, combina com a versão atual com CUDA 13. Não há valor de RAM para modelos pequenos."
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        columns: [
          "Tarefa",
          "Opção",
          "Onde roda"
        ],
        rows: [
          {
            Tarefa: "Modelo base",
            "Opção": "Modelos do Hugging Face",
            "Onde roda": "Baixados para a sua máquina"
          },
          {
            Tarefa: "Treinamento",
            "Opção": "LoRA, carregamento em 8 ou 4 bits",
            "Onde roda": "Sua GPU ou GPUs NVIDIA"
          },
          {
            Tarefa: "Testar o resultado",
            "Opção": "Aba Chat ou `prompt.py`",
            "Onde roda": "Sua máquina"
          },
          {
            Tarefa: "Avaliação",
            "Opção": "BLEU ou Perplexity",
            "Onde roda": "Sua máquina"
          },
          {
            Tarefa: "Avaliação (juiz de IA)",
            "Opção": "OpenAI ou um LLM local via `OPENAI_API_BASE`",
            "Onde roda": "O serviço que você indicar"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "O que ele faz",
        content: [
          "**Estas funções vêm do README e da documentação.**"
        ],
        items: [
          "**Treino com pouca memória de vídeo.** Adaptadores LoRA e precisão de 8 ou 4 bits no modelo base; o FAQ recomenda isso a partir de 7B em placas de consumo.",
          "**Métodos.** Fine-tuning padrão, métodos de preferência como DPO, IPO e KTO, classificação e regressão, e uma opção experimental de aprendizado por reforço.",
          "**Dados.** Arquivos CSV, Parquet ou ZIP por upload, ou de S3, Azure Datalake, H2O Drive, Kaggle e Hugging Face.",
          "**Comparação.** Gráficos, métricas, experimentos lado a lado e uma aba de chat para experimentar o modelo treinado.",
          "**Saída.** Baixar o modelo ou só o adaptador LoRA, ou enviar ao Hugging Face. Não encontramos exportação GGUF na documentação.",
          "**Escala.** Várias GPUs com treinamento distribuído pela linha de comando."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Comparar execuções.** Treine os mesmos dados com outros ajustes e compare os gráficos lado a lado.",
          "**Dados de preferência.** Use DPO com uma resposta escolhida e uma rejeitada para cada prompt.",
          "**Linha de comando.** Execute `uv run python llm_studio/train.py -Y config.yaml` com um arquivo de configuração.",
          "**Compartilhar o modelo.** Exporte um experimento concluído para o Hugging Face ou baixe só o adaptador LoRA."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Vêm do README e das perguntas frequentes do projeto.**"
        ],
        items: [
          "**Falta de memória na GPU.** Carregue o modelo base em 8 ou 4 bits, ative o LoRA e reduza o tamanho do lote ou o comprimento máximo.",
          "**Poucos dados.** As perguntas frequentes consideram indispensáveis pelo menos 1.000 registros.",
          "**Tempo esgotado em servidor remoto.** Aumente as variáveis `H2O_WAVE_APP_*_TIMEOUT`, que por padrão são 5 segundos.",
          "**Aceitar qualquer origem.** `H2O_WAVE_ALLOWED_ORIGINS=\"*\"` aceita qualquer origem; use só onde um proxy na nuvem exigir.",
          "**Atualizar no meio do projeto.** Fixe a versão que você usou, pois a retrocompatibilidade não é garantida."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Dados e acesso",
        content: [
          "**O treinamento roda no seu próprio hardware, mas confira um padrão.** No [código atual](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py), a métrica de validação para geração de texto é GPT. Se houver uma chave de API da OpenAI configurada, as previsões vão para a API da OpenAI ou para o endereço em `OPENAI_API_BASE`; sem chave, o código troca para BLEU, e também com mais de 100 registros de validação. Se os seus dados precisam ficar na máquina, escolha BLEU ou Perplexity, ou aponte o endereço para o seu próprio servidor.",
          "O código também traz a [análise web Heap](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/app_utils/sections/common.py), desligada a menos que `H2O_LLM_STUDIO_ENABLE_HEAP` seja `True`; a configuração para a plataforma em nuvem da H2O a liga. O Dockerfile desativa a telemetria do Hugging Face.",
          "O guia não descreve login nem HTTPS para a página web local, e um [pedido de guia de HTTPS](https://github.com/h2oai/h2o-llmstudio/issues/314) está aberto desde 2023. Mantenha a porta só no seu computador ou coloque um proxy com autenticação na frente."
        ],
        callouts: [
          {
            type: "note",
            text: "Esses pontos vêm da leitura do código e da documentação, não da observação do tráfego de rede. A imagem Docker mais antiga pode se comportar de outra forma."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Equipes com um servidor NVIDIA bem equipado** que querem ajustar modelos com formulários e gráficos em vez de scripts.",
          "**Cientistas de dados** que rodam muitos experimentos e querem compará-los em um só lugar.",
          "**Um usuário por vez:** o [FAQ](https://docs.h2o.ai/h2o-llmstudio/faqs) diz que a ferramenta foi criada assim."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativas",
        columns: [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Escolha se"
        ],
        rows: [
          {
            Ferramenta: "[LLaMA-Factory](/pt/power-local-llm/llama-factory-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "Apache-2.0",
            "Escolha se": "Precisa exportar para GGUF ou Ollama"
          },
          {
            Ferramenta: "[Unsloth](/pt/power-local-llm/unsloth-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "Apache-2.0 / AGPL-3.0",
            "Escolha se": "Treina em uma única placa de consumo"
          }
        ],
        note: "O H2O LLM Studio continua sendo mais adequado para gerenciar experimentos por formulários em uma máquina NVIDIA grande."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O H2O LLM Studio é o mesmo que o h2oGPT?",
            a: "Não. O h2oGPT é outro projeto da H2O.ai; o LLM Studio é a ferramenta de treino, e a documentação explica como levar um modelo treinado para o h2oGPT."
          },
          {
            q: "Preciso saber Python?",
            a: "Para a interface gráfica, não. Instalar pelo código e usar a linha de comando exige familiaridade com o terminal Linux."
          },
          {
            q: "Como devem ser os dados de treino?",
            a: "Uma tabela com pelo menos duas colunas: instruções e respostas esperadas. O FAQ sugere no mínimo 1.000 registros."
          },
          {
            q: "Dá para experimentar sem GPU própria?",
            a: "O README indica um modelo de nuvem pago e notebooks para a linha de comando. Nesse caso os seus dados ficam nas máquinas do provedor."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O H2O LLM Studio oferece um fluxo de fine-tuning sem código amplo, com manutenção ativa e licença permissiva. A barreira é o hardware: a documentação pede muito mais RAM do que um desktop comum tem, e a tag Docker pronta está bem atrás do código. Serve para quem já opera uma máquina NVIDIA grande. Com uma única placa de consumo ou um Mac, comece por uma alternativa."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README](https://github.com/h2oai/h2o-llmstudio) — funções, comandos de instalação e versão do driver, lido em 25 de dezembro de 2026.",
          "[Instalação do H2O LLM Studio](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) — requisitos e passos para WSL2.",
          "[Tags no Docker Hub](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags) — datas de envio lidas em 25 de dezembro de 2026.",
          "[Arquivo de configuração](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py) — métrica de validação padrão.",
          "[Publicação de portas no Docker](https://docs.docker.com/engine/network/port-publishing/) — alcance das portas publicadas.",
          "[Página do H2O Cascade](https://h2o.ai/platform/ai-cloud/make/llm-studio) — sucessor do produto Enterprise."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do LLaMA-Factory](/pt/power-local-llm/llama-factory-review) — fine-tuning com interface web e linha de comando.",
          "[Análise do Unsloth](/pt/power-local-llm/unsloth-review) — fine-tuning econômico em GPUs de consumo.",
          "[Análise do Kiln](/pt/power-local-llm/kiln-review) — dados, avaliação e ajuste em um aplicativo de desktop.",
          "[Diretório de software para LLM local](/pt/directory) — todas as ferramentas de IA local."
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
    heroImage: "/images/h2o-llm-studio-review-hero-ja.webp",
    title: "H2O LLM Studioレビュー：ノーコード微調整",
    seoTitle: "H2O LLM Studioレビュー：ノーコード微調整",
    intro: "H2O LLM Studioは、コードを書かずにブラウザで大規模言語モデルを微調整できる、H2O.aiの無料オープンソースアプリです。まず手元の環境を確認してください。NVIDIAのワークステーションやサーバー向けのツールです。出典は[README](https://github.com/h2oai/h2o-llmstudio)、[公式ドキュメント](https://docs.h2o.ai/h2o-llmstudio/)、ソースコード、イメージレジストリで、2027年1月1日に確認しました。",
    metaDescription: "H2O LLM Studioレビュー：ブラウザ上でLoRAやDPOを使える無料のノーコード微調整ツール。必要な環境、データの流れ、Dockerイメージのタグ、代替案を解説します。",
    twitterDescription: "H2O LLM Studioレビュー：ブラウザ上でLoRAやDPOを使える無料のノーコード微調整ツール。必要な環境、データの流れ、Dockerイメージのタグ、代替案を解説します。",
    audience: "自分のNVIDIA環境でモデルを調整したい方で、要件、導入方法、外に出る可能性のあるデータを事前に知りたい方向けです。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "H2O LLM Studio",
    targetKeywords: [
      "h2o llm studio",
      "h2o llm studio 要件",
      "h2o llm studio インストール",
      "h2o llm studio docker",
      "ノーコード ファインチューニング",
      "h2o llm studio レビュー"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA"
    ],
    leadAnswerBlock: "**H2O LLM Studioは、コードを書かずにグラフィカルな画面で言語モデルを微調整でき、LoRAやDPOなどの手法を使って実験を並べて比較できます。** **まずハードウェアを確認してください。[セットアップガイド](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)は128GB以上のシステムメモリ、Ubuntu、最近のNVIDIA GPUを挙げています。**",
    quickAnswerTop: {
      ja: {
        question: "コードを書かずにモデルを微調整できますか？",
        answer: "はい。グラフィカルな画面で、例をまとめた表を読み込み、ベースモデルを選んで学習させます。資料が想定するのはNVIDIA GPUと128GB以上のメモリを持つUbuntuマシンです。WindowsではWSL2を使います。macOS向けの手順は見つかりませんでした。",
        bullets: [
          "Apache 2.0ライセンスで無料です。",
          "サーバー起動後、ローカルのアドレスをブラウザで開いて使います。",
          "大きなモデルには24GB以上のGPUメモリが推奨されています。",
          "完成したモデルはダウンロードするか、Hugging Faceへ公開できます。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "要点の回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前の確認",
        anchor: "before-you-install"
      },
      {
        label: "H2O LLM Studioとは",
        anchor: "what-is-h2o-llm-studio"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "H2O LLM Studioのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "ローカルモデルの対応",
        anchor: "local-models"
      },
      {
        label: "できること",
        anchor: "key-features"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとアクセス",
        anchor: "privacy"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "代替ツール",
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
        label: "出典",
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
            text: "H2O LLM Studioは、自分のNVIDIAマシンで言語モデルを調整できるH2O.aiのWebアプリです。"
          },
          {
            type: "plain-terms",
            text: "質問と回答の例を並べた表を読み込み、ベースモデルと設定を選ぶと、そのモデルを自分のデータ向けに追加学習します。"
          }
        ],
        items: [
          "開発元：米カリフォルニア州マウンテンビューに所在地を置くH2O.aiです。",
          "最新リリースはv1.15.7（2026年12月21日公開）、最新コミットは2026年12月25日。",
          "操作：グラフィカルなWebアプリと、設定ファイルを使うコマンドラインがあります。",
          "価格：オープンソース版は無料で、実質的な費用はハードウェアです。",
          "h2o.aiの旧製品ページに掲載中の商用基盤H2O Cascadeとは別の製品です。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機テストはしていません。本稿はプロジェクトのドキュメントとソースコードに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前に確認すること",
        content: "**確認すべきは、メモリ、Dockerイメージの古さ、評価データの送り先、Web画面にアクセスできる範囲の4点です。**",
        items: [
          "ハードウェア：お使いのマシンを[公式の最低要件](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)と比べてください。項目は「動作要件」の表にまとめました。",
          "Docker：READMEが案内する`latest`タグは[現行版よりかなり古い](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags)状態です。「入手方法」を参照してください。",
          "データ：初期設定の品質指標は外部のAIサービスを呼び出す場合があります。「データの流れとアクセス」を参照してください。",
          "アクセス：Dockerで公開したポートは[初期設定では外部からも到達できます](https://docs.docker.com/engine/network/port-publishing/)。",
          "代替：マシンが小さい場合やLinuxを使わない場合は[LLaMA-Factory](/ja/power-local-llm/llama-factory-review)か[Unsloth](/ja/power-local-llm/unsloth-review)が候補です。"
        ],
        note: "2027年1月1日にREADME、ドキュメント、ソースコード、Docker Hubで確認しました。"
      },
      overview: {
        id: "what-is-h2o-llm-studio",
        title: "H2O LLM Studioとは",
        content: [
          "**H2O LLM Studioは、大規模言語モデルをファインチューニングするためのフレームワーク兼GUIで、H2O.aiが[h2oai/h2o-llmstudio](https://github.com/h2oai/h2o-llmstudio)で公開しています。** ファインチューニングとは、既存のモデルに自分の例を追加学習させ、データに沿った答え方に近づけることです。",
          "以前LLM Studioを紹介していたh2o.aiのページは、現在[H2O Cascadeを掲載](https://h2o.ai/platform/ai-cloud/make/llm-studio)しています。H2O Enterprise LLM Studioの後継と説明される、営業窓口経由の企業向け基盤です。本稿のオープンソース版はこれとは別で、リリースが続いています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**手順が最も短いのは、NVIDIA Container Toolkitを入れたLinuxでDockerコマンドを実行する方法です。プロジェクトはuvを使ったソースからの導入を推奨しています。**"
        ],
        columns: [
          "方法",
          "手順"
        ],
        rows: [
          {
            "方法": "Docker",
            "手順": "公式イメージ。コマンドは下記、[タグ一覧](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags)"
          },
          {
            "方法": "ソースから",
            "手順": "Python 3.12とuvを用意し`make setup`、`make llmstudio`"
          },
          {
            "方法": "Windows",
            "手順": "[導入ガイド](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)に沿ってWSL2を使用"
          },
          {
            "方法": "Webサイト",
            "手順": "[H2O LLM Studioドキュメント](https://docs.h2o.ai/h2o-llmstudio/)"
          },
          {
            "方法": "ソースコード",
            "手順": "[GitHubリポジトリ](https://github.com/h2oai/h2o-llmstudio)"
          },
          {
            "方法": "プライバシー",
            "手順": "[H2O.aiのプライバシーポリシー](https://h2o.ai/legal/privacy/)"
          }
        ],
        codeBlock: "mkdir -p llmstudio_mnt\nchmod 777 llmstudio_mnt\ndocker run --runtime=nvidia --shm-size=64g --init --rm -it \\\n  -u $(id -u):$(id -g) -p 127.0.0.1:10101:10101 \\\n  -v $(pwd)/llmstudio_mnt:/mount \\\n  h2oairelease/h2oai-llmstudio-app:latest",
        codeLanguage: "bash",
        note: "2026年12月25日時点で、Docker Hubの`latest`の最終プッシュは2025年9月18日、最新のバージョンタグはv1.15.4（2026年11月18日）でした。GitHubはv1.15.7です。2025年に公開されたイメージにはその後の修正は含まれないため、バージョンタグを指定するかソースからビルドしてください。上のコマンドは`127.0.0.1:`で自分のPCだけに公開します。READMEの記載にはこの指定がありません。"
      },
      setup: {
        id: "setup",
        title: "H2O LLM Studioのセットアップ手順",
        content: [
          "**手順はLinuxでソースから導入するREADMEに沿っています。**"
        ],
        numberedItems: [
          "Ubuntu 16.04以降、最近のNVIDIA GPUとドライバーを確認します。WindowsではWSL2を使います。",
          "[リポジトリ](https://github.com/h2oai/h2o-llmstudio)をクローンし、Python 3.12とuvを入れます。",
          "`make setup`で環境を作ります。",
          "`make llmstudio`でサーバーを起動します。",
          "ブラウザでhttp://localhost:10101/を開きます。READMEはChromeを推奨しています。",
          "データセットを取り込み、実験を作成して学習を始めます。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**ドキュメントはNVIDIA GPUを搭載したUbuntuのサーバーやワークステーションを前提にしています。**"
        ],
        columns: [
          "項目",
          "資料の記載"
        ],
        rows: [
          {
            "項目": "OS",
            "資料の記載": "Ubuntu 16.04以降。WindowsはWSL2経由"
          },
          {
            "項目": "GPU",
            "資料の記載": "比較的新しいNVIDIA GPUが1基以上"
          },
          {
            "項目": "システムRAM",
            "資料の記載": "128GB以上。大型モデルは256GB以上"
          },
          {
            "項目": "GPUメモリ",
            "資料の記載": "大きなモデルには24GB以上を推奨"
          },
          {
            "項目": "NVIDIAドライバー",
            "資料の記載": "READMEは580以降、ガイドは470.57.02"
          },
          {
            "項目": "ネットワーク",
            "資料の記載": "PyPI、Hugging Faceなどへの接続"
          }
        ],
        note: "ドライバーの数値は資料間で食い違います。READMEの高い方がCUDA 13を使う現行ビルドに合っています。小さなモデル向けのRAM量は示されていません。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルの対応",
        columns: [
          "用途",
          "選択肢",
          "実行場所"
        ],
        rows: [
          {
            "用途": "ベースモデル",
            "選択肢": "Hugging Faceのモデル",
            "実行場所": "手元のマシンにダウンロード"
          },
          {
            "用途": "学習",
            "選択肢": "LoRA、8ビット・4ビット読み込み",
            "実行場所": "NVIDIA GPU"
          },
          {
            "用途": "結果を試す",
            "選択肢": "Chatタブまたは`prompt.py`",
            "実行場所": "手元のマシン"
          },
          {
            "用途": "評価",
            "選択肢": "BLEUまたはPerplexity",
            "実行場所": "手元のマシン"
          },
          {
            "用途": "評価（AI審査）",
            "選択肢": "OpenAI、または`OPENAI_API_BASE`経由のローカルLLM",
            "実行場所": "指定したサービス"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "できること",
        content: [
          "**以下の機能はREADMEとドキュメントに基づきます。**"
        ],
        items: [
          "**省メモリ学習。** LoRAアダプターと、ベースモデルの8ビット・4ビット精度に対応します。FAQは民生向けGPUで7B以上を扱う場合に推奨しています。",
          "**学習手法。** 通常のファインチューニング、DPO・IPO・KTOなどの選好学習、分類と回帰、実験的な強化学習があります。",
          "**データ。** CSV、Parquet、ZIPのアップロードのほか、S3、Azure Datalake、H2O Drive、Kaggle、Hugging Faceから取り込めます。",
          "**比較。** グラフ、指標、実験の並列比較、学習後のモデルを試すチャットタブがあります。",
          "**出力。** モデル全体かLoRAアダプターのみをダウンロードするか、Hugging Faceへ公開します。GGUF出力はドキュメントに見当たりませんでした。",
          "**拡張。** コマンドラインから分散学習で複数GPUを使えます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**実行の比較。** 同じデータを別の設定で学習させ、グラフを並べて比較します。",
          "**選好データ。** 各プロンプトに採用回答と却下回答を用意してDPOを使います。",
          "**コマンドライン。** 設定ファイルを指定して`uv run python llm_studio/train.py -Y config.yaml`を実行します。",
          "**モデルの共有。** 完了した実験をHugging Faceに書き出すか、LoRAアダプターだけをダウンロードします。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**プロジェクトのREADMEとFAQに基づきます。**"
        ],
        items: [
          "**GPUメモリ不足。** ベースモデルを8ビットか4ビットで読み込み、LoRAを有効にし、バッチサイズや最大長を下げます。",
          "**データ不足。** FAQは少なくとも1,000件が不可欠としています。",
          "**リモートサーバーでのタイムアウト。** 初期値5秒の`H2O_WAVE_APP_*_TIMEOUT`を増やします。",
          "**全オリジン許可。** `H2O_WAVE_ALLOWED_ORIGINS=\"*\"`はどのオリジンも受け付けます。クラウドのプロキシで必要な場合に限って設定してください。",
          "**途中でのアップグレード。** 後方互換性は保証されないため、使ったバージョンを固定します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとアクセス",
        content: [
          "**学習は手元のハードウェアで行われますが、初期設定を1つ確認してください。**[現行のソース](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py)では、テキスト生成の検証指標がGPTになっています。OpenAIのAPIキーが設定されていると、予測結果はOpenAI APIまたは`OPENAI_API_BASE`のアドレスに送られます。キーがなければBLEUに切り替わり、検証データが100件を超える場合も同様です。データを外に出せない場合は、BLEUかPerplexityを選ぶか、アドレスを自分のサーバーに向けてください。",
          "コードには[Web解析のHeap](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/app_utils/sections/common.py)も含まれます。`H2O_LLM_STUDIO_ENABLE_HEAP`を`True`にしない限り無効で、H2Oのクラウド基盤向け設定では有効になっています。DockerfileはHugging Faceのテレメトリを無効にしています。",
          "導入ガイドにはローカルのWeb画面のログインやHTTPSの手順がなく、[HTTPSの手順を求める要望](https://github.com/h2oai/h2o-llmstudio/issues/314)は2023年から未解決です。ポートは自分のPC内にとどめるか、認証付きプロキシを前に置いてください。"
        ],
        callouts: [
          {
            type: "note",
            text: "これはコードと文書を読んで確認した内容で、通信の実測ではありません。古いDockerイメージは挙動が異なる可能性があります。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**十分なNVIDIAサーバーを持つチーム**で、スクリプトではなく画面の入力欄とグラフで調整したい場合。",
          "**データサイエンティスト**で、多数の実験を一か所で比較したい場合。",
          "**1人で使う場合。** [FAQ](https://docs.h2o.ai/h2o-llmstudio/faqs)によると、同時に1人が使う前提で設計されています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "代替ツール",
        columns: [
          "ツール",
          "対応OS",
          "ライセンス",
          "選ぶ場面"
        ],
        rows: [
          {
            "ツール": "[LLaMA-Factory](/ja/power-local-llm/llama-factory-review)",
            "対応OS": "Mac、Windows、Linux",
            "ライセンス": "Apache-2.0",
            "選ぶ場面": "GGUFやOllama向けに出力したい"
          },
          {
            "ツール": "[Unsloth](/ja/power-local-llm/unsloth-review)",
            "対応OS": "Mac、Windows、Linux",
            "ライセンス": "Apache-2.0 / AGPL-3.0",
            "選ぶ場面": "民生向けGPU1枚で学習したい"
          }
        ],
        note: "大型のNVIDIAマシンで実験を画面から管理したい場合は、H2O LLM Studioが引き続き有力です。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "H2O LLM Studioはh2oGPTと同じものですか？",
            a: "いいえ。h2oGPTはH2O.aiの別プロジェクトです。LLM Studioは学習用で、学習したモデルをh2oGPTに取り込む方法がドキュメントにあります。"
          },
          {
            q: "Pythonの知識は必要ですか？",
            a: "GUIの操作には不要です。ソースからの導入やコマンドラインの利用にはLinuxの端末操作に慣れている必要があります。"
          },
          {
            q: "学習データはどんな形式ですか？",
            a: "指示文と期待する回答の2列以上を持つ表です。FAQは1,000件以上を勧めています。"
          },
          {
            q: "GPUがなくても試せますか？",
            a: "READMEには有料クラウドのテンプレートと、コマンドライン用のノートブックが案内されています。その場合データは提供元のマシンに置かれます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "H2O LLM Studioは、コード不要で幅広い機能を持ち、活発に保守されている寛容ライセンスのファインチューニング環境です。ハードルはハードウェアです。一般的なデスクトップをはるかに超えるRAMが求められ、配布済みのDockerタグはソースより大きく遅れています。大型のNVIDIAマシンをすでに運用している方に向いています。民生向けGPU1枚やMacの場合は代替ツールから始めるのが現実的です。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[README](https://github.com/h2oai/h2o-llmstudio) — 機能、導入コマンド、ドライバー版（2026年12月25日確認）。",
          "[H2O LLM Studioの導入ガイド](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) — 前提条件とWSL2の手順。",
          "[Docker Hubのタグ](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags) — プッシュ日（2026年12月25日確認）。",
          "[設定のソースコード](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py) — 検証指標の初期値。",
          "[Dockerのポート公開](https://docs.docker.com/engine/network/port-publishing/) — 公開ポートの到達範囲。",
          "[H2O Cascadeのページ](https://h2o.ai/platform/ai-cloud/make/llm-studio) — Enterprise製品の後継。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[LLaMA-Factoryレビュー](/ja/power-local-llm/llama-factory-review) — Web UIとコマンドラインでのファインチューニング。",
          "[Unslothレビュー](/ja/power-local-llm/unsloth-review) — 民生向けGPUでの省メモリ学習。",
          "[Kilnレビュー](/ja/power-local-llm/kiln-review) — データ作成、評価、調整ができるデスクトップアプリ。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総覧。"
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
    heroImage: "/images/h2o-llm-studio-review-hero-zh.webp",
    title: "H2O LLM Studio 评测：无代码微调大模型",
    seoTitle: "H2O LLM Studio 评测：无代码微调大模型",
    intro: "H2O LLM Studio 是 H2O.ai 推出的免费开源应用，无需写代码即可在浏览器中微调大语言模型。请先确认机器配置：它面向 NVIDIA 工作站或服务器。资料来源为 [README](https://github.com/h2oai/h2o-llmstudio)、[官方文档](https://docs.h2o.ai/h2o-llmstudio/)、源代码和镜像仓库，于 2027年1月1日查阅。",
    metaDescription: "H2O LLM Studio 评测：免费的无代码微调工具，网页界面支持 LoRA 和 DPO。涵盖硬件要求、数据流向、Docker 镜像标签和替代方案。",
    twitterDescription: "H2O LLM Studio 评测：免费的无代码微调工具，网页界面支持 LoRA 和 DPO。涵盖硬件要求、数据流向、Docker 镜像标签和替代方案。",
    audience: "适合想在自有 NVIDIA 硬件上微调模型、并希望事先了解要求、安装方式和哪些数据可能离开本机的读者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "H2O LLM Studio",
    targetKeywords: [
      "h2o llm studio",
      "h2o llm studio 配置要求",
      "h2o llm studio 安装",
      "h2o llm studio docker",
      "无代码大模型微调",
      "h2o llm studio 评测"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA"
    ],
    leadAnswerBlock: "**H2O LLM Studio 让你无需写代码，就能在图形界面里微调语言模型，支持 LoRA、DPO 等方法，并可并排比较实验。** **先确认硬件：[安装指南](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)列出至少 128 GB 系统内存、Ubuntu 和较新的 NVIDIA GPU。**",
    quickAnswerTop: {
      zh: {
        question: "不写代码能微调模型吗？",
        answer: "可以，通过图形界面完成：载入示例表格，选择基础模型，开始训练。文档设定的机器是带 NVIDIA GPU、至少 128 GB 系统内存的 Ubuntu 系统；Windows 需通过 WSL2，未找到 macOS 安装说明。",
        bullets: [
          "Apache 2.0 许可，免费使用。",
          "启动服务后在浏览器中打开本地地址操作。",
          "较大模型建议配备 24GB 或更多显存。",
          "训练好的模型可下载，也可推送到 Hugging Face。"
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
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "H2O LLM Studio 是什么",
        anchor: "what-is-h2o-llm-studio"
      },
      {
        label: "如何获取",
        anchor: "get-it"
      },
      {
        label: "如何安装 H2O LLM Studio",
        anchor: "setup"
      },
      {
        label: "硬件与系统要求",
        anchor: "requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "主要功能",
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
        label: "数据去向与访问",
        anchor: "privacy"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "替代工具",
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
        label: "资料来源",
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
            text: "H2O LLM Studio 是 H2O.ai 的网页应用，可在你自己的 NVIDIA 机器上微调语言模型。"
          },
          {
            type: "plain-terms",
            text: "你导入一张示例问答表，选好基础模型和参数，应用就会训练出适配你数据的模型版本。"
          }
        ],
        items: [
          "开发方：H2O.ai，地址位于美国加州山景城。",
          "当前版本：v1.15.7，2026年12月21日发布；最近一次提交为 2026年12月25日。",
          "操作方式：图形网页界面，也可用配置文件在命令行运行。",
          "价格：开源应用免费，真正的成本在硬件。",
          "与 h2o.ai 旧产品页现在展示的商业平台 H2O Cascade 不是同一产品。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实际测试：本文依据该项目的文档和源代码。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 H2O LLM Studio 前须知",
        content: "**先核对四件事：内存、Docker 镜像的新旧、评估数据发往何处、谁能打开网页界面。**",
        items: [
          "硬件：对照[文档最低要求](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)核查你的机器，各项见下方要求表。",
          "Docker：README 所用的 `latest` 标签[明显落后于当前版本](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags)，见“如何获取”。",
          "数据：默认质量指标可能调用外部 AI 服务，见“数据去向与访问”。",
          "访问：Docker 发布的端口[默认可从本机以外访问](https://docs.docker.com/engine/network/port-publishing/)。",
          "替代方案：硬件较小或不用 Linux 时，可考虑 [LLaMA-Factory](/zh/power-local-llm/llama-factory-review) 或 [Unsloth](/zh/power-local-llm/unsloth-review)。"
        ],
        note: "2027 年 1 月 1 日查阅自 README、文档、源代码和 Docker Hub。"
      },
      overview: {
        id: "what-is-h2o-llm-studio",
        title: "H2O LLM Studio 是什么",
        content: [
          "**H2O LLM Studio 是用于微调大语言模型的框架和图形界面，由 H2O.ai 发布在 [h2oai/h2o-llmstudio](https://github.com/h2oai/h2o-llmstudio) 仓库。** 微调是指用你自己的示例继续训练现有模型，让它按数据中展示的方式回答。",
          "原先介绍 LLM Studio 的 h2o.ai 网址[现在展示的是 H2O Cascade](https://h2o.ai/platform/ai-cloud/make/llm-studio)，页面称其为 H2O Enterprise LLM Studio 的继任者，是需联系销售的企业平台。本文评测的开源项目与之独立，仍在持续发布版本。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "如何获取",
        content: [
          "**文档中最短的途径是在装有 NVIDIA Container Toolkit 的 Linux 上执行一条 Docker 命令；项目推荐用 uv 从源码安装。**"
        ],
        columns: [
          "方式",
          "获取方法"
        ],
        rows: [
          {
            "方式": "Docker",
            "获取方法": "官方镜像，命令见下，[标签列表](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags)"
          },
          {
            "方式": "源码安装",
            "获取方法": "准备 Python 3.12 和 uv，运行 `make setup`、`make llmstudio`"
          },
          {
            "方式": "Windows",
            "获取方法": "按[安装指南](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)使用 WSL2"
          },
          {
            "方式": "网站",
            "获取方法": "[H2O LLM Studio 文档](https://docs.h2o.ai/h2o-llmstudio/)"
          },
          {
            "方式": "源代码",
            "获取方法": "[GitHub 仓库](https://github.com/h2oai/h2o-llmstudio)"
          },
          {
            "方式": "隐私政策",
            "获取方法": "[H2O.ai 隐私政策](https://h2o.ai/legal/privacy/)"
          }
        ],
        codeBlock: "mkdir -p llmstudio_mnt\nchmod 777 llmstudio_mnt\ndocker run --runtime=nvidia --shm-size=64g --init --rm -it \\\n  -u $(id -u):$(id -g) -p 127.0.0.1:10101:10101 \\\n  -v $(pwd)/llmstudio_mnt:/mount \\\n  h2oairelease/h2oai-llmstudio-app:latest",
        codeLanguage: "bash",
        note: "2026 年 12 月 25 日，Docker Hub 显示 `latest` 最后推送于 2025 年 9 月 18 日，最新版本标签为 v1.15.4（2026 年 11 月 18 日），而 GitHub 已到 v1.15.7。2025 年推送的镜像不可能包含之后的修复，请指定版本标签或从源码构建。上面的命令用 `127.0.0.1:` 把端口限制在本机，README 中的写法没有这一项。"
      },
      setup: {
        id: "setup",
        title: "如何安装 H2O LLM Studio",
        content: [
          "**步骤依据 README 中 Linux 源码安装说明。**"
        ],
        numberedItems: [
          "确认系统为 Ubuntu 16.04 或更高版本，有较新的 NVIDIA GPU 及驱动；Windows 请用 WSL2。",
          "克隆[代码仓库](https://github.com/h2oai/h2o-llmstudio)，安装 Python 3.12 和 uv。",
          "运行 `make setup` 创建环境。",
          "运行 `make llmstudio` 启动服务。",
          "在浏览器打开 http://localhost:10101/，README 建议使用 Chrome。",
          "导入数据集，创建实验并开始训练。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "硬件与系统要求",
        content: [
          "**文档面向配备 NVIDIA 显卡的 Ubuntu 服务器和工作站。**"
        ],
        columns: [
          "项目",
          "资料说明"
        ],
        rows: [
          {
            "项目": "操作系统",
            "资料说明": "Ubuntu 16.04 及以上；Windows 经 WSL2"
          },
          {
            "项目": "显卡",
            "资料说明": "至少一块较新的 NVIDIA 显卡"
          },
          {
            "项目": "系统内存",
            "资料说明": "128GB 以上；大模型需 256GB 以上"
          },
          {
            "项目": "显存",
            "资料说明": "较大模型建议 24GB 以上"
          },
          {
            "项目": "NVIDIA 驱动",
            "资料说明": "README 要求 580+，文档页写 470.57.02"
          },
          {
            "项目": "网络",
            "资料说明": "需访问 PyPI、Hugging Face 等"
          }
        ],
        note: "两处驱动版本不一致；README 中较高的数值与当前基于 CUDA 13 的构建相符。小模型所需内存未给出。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        columns: [
          "任务",
          "选项",
          "运行位置"
        ],
        rows: [
          {
            "任务": "基础模型",
            "选项": "Hugging Face 上的模型",
            "运行位置": "下载到你的机器"
          },
          {
            "任务": "训练",
            "选项": "LoRA、8 位或 4 位加载",
            "运行位置": "你的 NVIDIA GPU"
          },
          {
            "任务": "试用结果",
            "选项": "Chat 标签页或 `prompt.py`",
            "运行位置": "你的机器"
          },
          {
            "任务": "评估",
            "选项": "BLEU 或 Perplexity",
            "运行位置": "你的机器"
          },
          {
            "任务": "评估（AI 评审）",
            "选项": "OpenAI，或通过 `OPENAI_API_BASE` 使用本地 LLM",
            "运行位置": "你指向的服务"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下功能来自 README 和官方文档。**"
        ],
        items: [
          "**省显存训练。** 支持 LoRA 适配器，基础模型可用 8 位或 4 位精度；FAQ 建议在消费级显卡上训练 7B 及以上模型时使用。",
          "**训练方法。** 常规微调，DPO、IPO、KTO 等偏好优化，分类与回归，以及实验性的强化学习。",
          "**数据。** 上传 CSV、Parquet 或 ZIP，或从 S3、Azure Datalake、H2O Drive、Kaggle、Hugging Face 导入。",
          "**实验对比。** 图表、指标、实验并排比较，并有聊天页试用训练后的模型。",
          "**输出。** 下载模型或仅下载 LoRA 适配器，或推送到 Hugging Face。文档中未见 GGUF 导出。",
          "**扩展。** 可通过命令行做分布式训练，使用多块显卡。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**比较实验。**用不同设置训练同一份数据，并排查看图表。",
          "**偏好数据。**为每条提示提供一个选中回答和一个拒绝回答，使用 DPO。",
          "**命令行。**用配置文件运行 `uv run python llm_studio/train.py -Y config.yaml`。",
          "**分享模型。**把完成的实验导出到 Hugging Face，或只下载 LoRA 适配器。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**以下内容来自项目的 README 和常见问题。**"
        ],
        items: [
          "**GPU 显存不足。**以 8 位或 4 位加载基础模型，启用 LoRA，并降低批大小或最大长度。",
          "**数据太少。**常见问题称至少 1000 条记录是必需的。",
          "**远程服务器超时。**调高 `H2O_WAVE_APP_*_TIMEOUT` 变量（默认 5 秒）。",
          "**放开所有来源。**`H2O_WAVE_ALLOWED_ORIGINS=\"*\"` 接受任何来源，只应在云端代理确有需要时设置。",
          "**项目中途升级。**不保证向后兼容，请固定你用过的版本。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据去向与访问",
        content: [
          "**训练在你自己的硬件上运行，但请检查一项默认设置。**在[当前源代码](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py)中，文本生成的验证指标默认为 GPT。如果设置了 OpenAI API 密钥，预测结果会发送到 OpenAI API 或 `OPENAI_API_BASE` 指定的地址；没有密钥时代码会改用 BLEU，验证数据超过 100 条时也会如此。若数据不能离开本机，请选择 BLEU 或 Perplexity，或将该地址指向你自己的服务器。",
          "代码中还包含 [Heap 网页分析](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/app_utils/sections/common.py)，只有当 `H2O_LLM_STUDIO_ENABLE_HEAP` 设为 `True` 时才启用；面向 H2O 自家云平台的配置会打开它。Dockerfile 关闭了 Hugging Face 遥测。",
          "安装指南未说明本地网页的登录或 HTTPS 设置，一项[请求提供 HTTPS 指南的议题](https://github.com/h2oai/h2o-llmstudio/issues/314)自 2023 年起仍未关闭。请让端口只在本机开放，或在前面加带认证的代理。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上来自阅读代码和文档，并非抓包观察。较旧的 Docker 镜像行为可能不同。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**拥有配置充足的 NVIDIA 服务器的团队**，希望用表单和图表而不是脚本来微调。",
          "**数据科学从业者**，需要大量实验并在一处比较。",
          "**单人使用场景。** [FAQ](https://docs.h2o.ai/h2o-llmstudio/faqs) 称该工具按一次一位用户设计。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "替代工具",
        columns: [
          "工具",
          "支持平台",
          "许可证",
          "适合情形"
        ],
        rows: [
          {
            "工具": "[LLaMA-Factory](/zh/power-local-llm/llama-factory-review)",
            "支持平台": "Mac、Windows、Linux",
            "许可证": "Apache-2.0",
            "适合情形": "需要导出 GGUF 或给 Ollama 用"
          },
          {
            "工具": "[Unsloth](/zh/power-local-llm/unsloth-review)",
            "支持平台": "Mac、Windows、Linux",
            "许可证": "Apache-2.0 / AGPL-3.0",
            "适合情形": "只用一块消费级显卡训练"
          }
        ],
        note: "如果你要在大型 NVIDIA 机器上用界面管理实验，H2O LLM Studio 仍然更合适。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "H2O LLM Studio 和 h2oGPT 是一回事吗？",
            a: "不是。h2oGPT 是 H2O.ai 的另一个项目；LLM Studio 用于训练，文档说明了如何把训练好的模型导入 h2oGPT。"
          },
          {
            q: "需要会 Python 吗？",
            a: "使用图形界面不需要。从源码安装和使用命令行则需要熟悉 Linux 终端。"
          },
          {
            q: "训练数据应是什么格式？",
            a: "至少两列的表格：指令和期望回答。FAQ 建议至少 1,000 条。"
          },
          {
            q: "没有自己的显卡能试用吗？",
            a: "README 提供付费云端模板和命令行笔记本链接。此时数据位于该服务商的机器上。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "H2O LLM Studio 提供功能较全、维护活跃、许可宽松的无代码微调流程。门槛在硬件：文档要求的内存远超普通台式机，现成的 Docker 标签也明显落后于源码。它适合已经在运行大型 NVIDIA 机器的用户。只有一块消费级显卡或使用 Mac 时，建议从替代工具开始。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[README](https://github.com/h2oai/h2o-llmstudio) — 功能、安装命令和驱动版本，2026 年 12 月 25 日查阅。",
          "[H2O LLM Studio 安装指南](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) — 前置条件和 WSL2 步骤。",
          "[Docker Hub 标签](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags) — 推送日期，2026 年 12 月 25 日查阅。",
          "[配置源代码](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py) — 默认验证指标。",
          "[Docker 端口发布说明](https://docs.docker.com/engine/network/port-publishing/) — 已发布端口的可达范围。",
          "[H2O Cascade 页面](https://h2o.ai/platform/ai-cloud/make/llm-studio) — 企业版产品的继任者。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[LLaMA-Factory 评测](/zh/power-local-llm/llama-factory-review) — 带网页界面和命令行的微调工具。",
          "[Unsloth 评测](/zh/power-local-llm/unsloth-review) — 在消费级显卡上省显存微调。",
          "[Kiln 评测](/zh/power-local-llm/kiln-review) — 在桌面应用中做数据集、评估和微调。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具总览。"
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
    heroImage: "/images/h2o-llm-studio-review-hero-ar.webp",
    title: "مراجعة H2O LLM Studio: ضبط النماذج اللغوية بلا برمجة",
    seoTitle: "مراجعة H2O LLM Studio: ضبط النماذج اللغوية بلا برمجة",
    intro: "H2O LLM Studio تطبيق مجاني مفتوح المصدر من H2O.ai لضبط النماذج اللغوية الكبيرة من المتصفح دون كتابة شيفرة. تحقّق من جهازك أولاً: فالأداة موجهة لمحطة عمل أو خادم بمعالج NVIDIA. المصادر هي [README](https://github.com/h2oai/h2o-llmstudio) و[الوثائق الرسمية](https://docs.h2o.ai/h2o-llmstudio/) والشيفرة المصدرية وسجل الصور، وقد قُرئت في 1 يناير 2027.",
    metaDescription: "مراجعة H2O LLM Studio: ضبط دقيق مجاني دون برمجة مع LoRA وDPO من المتصفح. المتطلبات وتدفّق البيانات ووسوم صور Docker والبدائل.",
    twitterDescription: "مراجعة H2O LLM Studio: ضبط دقيق مجاني دون برمجة مع LoRA وDPO من المتصفح. المتطلبات وتدفّق البيانات ووسوم صور Docker والبدائل.",
    audience: "لمن يريد ضبط نموذج على عتاد NVIDIA خاص به ويحتاج إلى معرفة المتطلبات وطرق التثبيت وما قد يغادر جهازه قبل أن يبدأ.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "H2O LLM Studio",
    targetKeywords: [
      "h2o llm studio",
      "متطلبات h2o llm studio",
      "تثبيت h2o llm studio",
      "h2o llm studio docker",
      "ضبط النماذج دون برمجة",
      "مراجعة h2o llm studio"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA"
    ],
    leadAnswerBlock: "**يتيح لك H2O LLM Studio ضبط النماذج اللغوية ضبطاً دقيقاً عبر واجهة رسومية دون كتابة شيفرة، بأساليب مثل LoRA وDPO، مع مقارنة التجارب جنباً إلى جنب.** **خطّط للعتاد أولاً: [دليل الإعداد](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) يذكر ذاكرة نظام لا تقل عن 128 GB ونظام Ubuntu ومعالج رسومات NVIDIA حديثاً.**",
    quickAnswerTop: {
      ar: {
        question: "هل يمكنني ضبط نموذج دون كتابة شيفرة؟",
        answer: "نعم، عبر الواجهة الرسومية: حمّل جدول أمثلة واختر نموذجاً أساسياً ثم ابدأ التدريب. الجهاز الموثّق هو نظام Ubuntu بمعالج رسومات NVIDIA وذاكرة نظام لا تقل عن 128 GB؛ ويمرّ مستخدمو Windows عبر WSL2، ولم نجد تعليمات لنظام macOS.",
        bullets: [
          "مجاني بموجب ترخيص Apache 2.0.",
          "يُستخدم في المتصفح على عنوان محلي بعد تشغيل الخادم.",
          "توصي H2O بذاكرة رسومية 24 GB أو أكثر للنماذج الكبيرة.",
          "يمكن تنزيل النماذج الناتجة أو رفعها إلى Hugging Face."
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
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو H2O LLM Studio؟",
        anchor: "what-is-h2o-llm-studio"
      },
      {
        label: "كيف تحصل عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد H2O LLM Studio",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "ماذا يفعل",
        anchor: "key-features"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "مسار البيانات والوصول",
        anchor: "privacy"
      },
      {
        label: "لمن يصلح",
        anchor: "who-should-use"
      },
      {
        label: "البدائل",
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
            text: "H2O LLM Studio تطبيق ويب من H2O.ai يضبط النماذج اللغوية على جهاز NVIDIA الخاص بك."
          },
          {
            type: "plain-terms",
            text: "تحمّل جدولاً من أمثلة الأسئلة والأجوبة، وتختار نموذجاً أساسياً وإعدادات، فيدرّب التطبيق نسخة مكيّفة من ذلك النموذج."
          }
        ],
        items: [
          "المطوّر: H2O.ai، وعنوانها في Mountain View بولاية كاليفورنيا.",
          "الإصدار الحالي: v1.15.7 بتاريخ 21 ديسمبر 2026؛ وآخر تغيير في الشيفرة في 25 ديسمبر 2026.",
          "الواجهة: تطبيق ويب رسومي، وسطر أوامر يعتمد على ملفات إعداد.",
          "السعر: التطبيق مفتوح المصدر مجاني، والتكلفة الفعلية في العتاد.",
          "ليس هو منتج H2O Cascade، المنصة التجارية المعروضة الآن في صفحة المنتج القديمة على h2o.ai."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عملياً: تستند هذه المراجعة إلى وثائق المشروع وشيفرته المصدرية."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت H2O LLM Studio",
        content: "**تحقّق من أربعة أمور: الذاكرة، وعمر صورة Docker، ووجهة بيانات التقييم، ومن يستطيع فتح صفحة الويب.**",
        items: [
          "العتاد: قارن جهازك [بالحد الأدنى الموثّق](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)، ويسرد جدول المتطلبات كل بند.",
          "Docker: الوسم `latest` المذكور في README [أقدم كثيراً من الإصدار الحالي](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags)، انظر قسم كيف تحصل عليه.",
          "البيانات: مقياس الجودة الافتراضي قد يستدعي خدمة ذكاء اصطناعي خارجية، انظر مسار البيانات والوصول.",
          "الوصول: المنفذ الذي ينشره Docker [يمكن بلوغه من خارج جهازك افتراضياً](https://docs.docker.com/engine/network/port-publishing/).",
          "البدائل: [LLaMA-Factory](/ar/power-local-llm/llama-factory-review) أو [Unsloth](/ar/power-local-llm/unsloth-review) إذا كان عتادك أصغر أو لا تستخدم Linux."
        ],
        note: "قُرئ في 1 يناير 2027 من README والتوثيق والشيفرة وDocker Hub."
      },
      overview: {
        id: "what-is-h2o-llm-studio",
        title: "ما هو H2O LLM Studio؟",
        content: [
          "**H2O LLM Studio إطار عمل بواجهة رسومية لضبط النماذج اللغوية الكبيرة، تنشره H2O.ai في المستودع [h2oai/h2o-llmstudio](https://github.com/h2oai/h2o-llmstudio).** والضبط هو متابعة تدريب نموذج قائم على أمثلتك حتى يجيب بالطريقة التي تُظهرها بياناتك.",
          "عنوان h2o.ai الذي كان يعرض LLM Studio [يعرض الآن H2O Cascade](https://h2o.ai/platform/ai-cloud/make/llm-studio)، الموصوف بأنه خليفة H2O Enterprise LLM Studio، وهي منصة للشركات تُباع عبر فريق المبيعات. أما المشروع مفتوح المصدر الذي نراجعه هنا فمنفصل وما زال يصدر إصدارات."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليه",
        content: [
          "**أقصر طريق موثّق أمر Docker واحد على جهاز Linux مزوّد بـ NVIDIA Container Toolkit، ويوصي المشروع بالتثبيت من المصدر باستخدام uv.**"
        ],
        columns: [
          "الطريقة",
          "كيف"
        ],
        rows: [
          {
            "الطريقة": "Docker",
            "كيف": "الصورة الرسمية، الأمر أدناه، [الوسوم](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags)"
          },
          {
            "الطريقة": "من المصدر",
            "كيف": "Python 3.12 وuv ثم `make setup` و`make llmstudio`"
          },
          {
            "الطريقة": "Windows",
            "كيف": "عبر WSL2 وفق [دليل التثبيت](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)"
          },
          {
            "الطريقة": "الموقع",
            "كيف": "[توثيق H2O LLM Studio](https://docs.h2o.ai/h2o-llmstudio/)"
          },
          {
            "الطريقة": "الشيفرة المصدرية",
            "كيف": "[مستودع GitHub](https://github.com/h2oai/h2o-llmstudio)"
          },
          {
            "الطريقة": "الخصوصية",
            "كيف": "[سياسة خصوصية H2O.ai](https://h2o.ai/legal/privacy/)"
          }
        ],
        codeBlock: "mkdir -p llmstudio_mnt\nchmod 777 llmstudio_mnt\ndocker run --runtime=nvidia --shm-size=64g --init --rm -it \\\n  -u $(id -u):$(id -g) -p 127.0.0.1:10101:10101 \\\n  -v $(pwd)/llmstudio_mnt:/mount \\\n  h2oairelease/h2oai-llmstudio-app:latest",
        codeLanguage: "bash",
        note: "في 25 ديسمبر 2026 أظهر Docker Hub أن الوسم `latest` رُفع آخر مرة في 18 سبتمبر 2025، وأن أحدث وسم إصدار هو v1.15.4 (18 نوفمبر 2026)، بينما بلغ GitHub الإصدار v1.15.7. الصورة المرفوعة في 2025 لا يمكن أن تتضمن الإصلاحات اللاحقة، فاطلب وسم إصدار محدداً أو ابنِ من المصدر. الأمر أعلاه يقصر المنفذ على جهازك عبر `127.0.0.1:`، وصيغة README تخلو من ذلك."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد H2O LLM Studio",
        content: [
          "**يتبع الترتيب ملف README للتثبيت من المصدر على Linux.**"
        ],
        numberedItems: [
          "تحقّق من وجود Ubuntu 16.04 أو أحدث ومعالج رسومات NVIDIA حديث وتعريفه؛ وعلى Windows استخدم WSL2.",
          "انسخ [المستودع](https://github.com/h2oai/h2o-llmstudio) وثبّت Python 3.12 وuv.",
          "شغّل `make setup` لإنشاء البيئة.",
          "شغّل `make llmstudio` لبدء الخادم.",
          "افتح http://localhost:10101/ في المتصفح؛ ويوصي README بمتصفح Chrome.",
          "استورد مجموعة بيانات وأنشئ تجربة وابدأ التدريب."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**كُتب التوثيق لخوادم ومحطات Ubuntu المزوّدة ببطاقات NVIDIA.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "Ubuntu 16.04 أو أحدث، وWindows عبر WSL2"
          },
          {
            "البند": "البطاقة الرسومية",
            "ما تقوله المصادر": "بطاقة NVIDIA حديثة واحدة على الأقل"
          },
          {
            "البند": "ذاكرة النظام",
            "ما تقوله المصادر": "128 GB أو أكثر، و256 GB+ للنماذج الكبيرة"
          },
          {
            "البند": "الذاكرة الرسومية",
            "ما تقوله المصادر": "24 GB أو أكثر للنماذج الأكبر"
          },
          {
            "البند": "تعريف NVIDIA",
            "ما تقوله المصادر": "README: 580+، صفحة التوثيق: 470.57.02"
          },
          {
            "البند": "الشبكة",
            "ما تقوله المصادر": "PyPI وHugging Face وPyTorch وNVIDIA"
          }
        ],
        note: "رقما التعريف متعارضان، والأعلى الوارد في README يوافق البناء الحالي بـ CUDA 13. لا يُذكر رقم للذاكرة للنماذج الصغيرة."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        columns: [
          "المهمة",
          "الخيار",
          "مكان التشغيل"
        ],
        rows: [
          {
            "المهمة": "النموذج الأساسي",
            "الخيار": "نماذج من Hugging Face",
            "مكان التشغيل": "تُنزَّل إلى جهازك"
          },
          {
            "المهمة": "التدريب",
            "الخيار": "LoRA وتحميل بدقة 8 أو 4 بت",
            "مكان التشغيل": "معالج رسومات NVIDIA لديك"
          },
          {
            "المهمة": "تجربة النتيجة",
            "الخيار": "تبويب Chat أو `prompt.py`",
            "مكان التشغيل": "جهازك"
          },
          {
            "المهمة": "التقييم",
            "الخيار": "BLEU أو Perplexity",
            "مكان التشغيل": "جهازك"
          },
          {
            "المهمة": "التقييم (حَكَم ذكاء اصطناعي)",
            "الخيار": "OpenAI أو نموذج محلي عبر `OPENAI_API_BASE`",
            "مكان التشغيل": "الخدمة التي توجّهه إليها"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "ماذا يفعل",
        content: [
          "**هذه الوظائف مأخوذة من README والوثائق.**"
        ],
        items: [
          "**تدريب بذاكرة أقل.** محوّلات LoRA ودقة 8 بت أو 4 بت للنموذج الأساسي، وتنصح الأسئلة الشائعة بذلك للنماذج من 7B فأكثر على البطاقات المنزلية.",
          "**طرق التدريب.** الضبط المعتاد، وطرق التفضيل مثل DPO وIPO وKTO، والتصنيف والانحدار، وخيار تجريبي للتعلّم المعزز.",
          "**البيانات.** رفع ملفات CSV أو Parquet أو ZIP، أو الجلب من S3 وAzure Datalake وH2O Drive وKaggle وHugging Face.",
          "**مقارنة التجارب.** رسوم ومقاييس وتجارب جنباً إلى جنب وتبويب محادثة لتجربة النموذج المدرّب.",
          "**المخرجات.** تنزيل النموذج أو محوّل LoRA وحده، أو رفعه إلى Hugging Face. ولم نجد تصديراً بصيغة GGUF في التوثيق.",
          "**التوسّع.** استخدام عدة بطاقات بالتدريب الموزّع من سطر الأوامر."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**مقارنة التشغيلات.** درّب البيانات نفسها بإعدادات مختلفة وقارن المخططات جنباً إلى جنب.",
          "**بيانات التفضيل.** استخدم DPO مع إجابة مختارة وأخرى مرفوضة لكل مطالبة.",
          "**سطر الأوامر.** شغّل `uv run python llm_studio/train.py -Y config.yaml` مع ملف إعدادات.",
          "**مشاركة النموذج.** صدّر تجربة منتهية إلى Hugging Face، أو نزّل محوّل LoRA وحده."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**هذه النقاط من ملف README والأسئلة الشائعة للمشروع.**"
        ],
        items: [
          "**نفاد ذاكرة معالج الرسومات.** حمّل النموذج الأساسي بدقة 8 أو 4 بت وفعّل LoRA وقلّل حجم الدفعة أو الطول الأقصى.",
          "**بيانات قليلة.** تعدّ الأسئلة الشائعة 1000 سجل على الأقل أمراً لا غنى عنه.",
          "**انتهاء المهلة على خادم بعيد.** ارفع متغيرات `H2O_WAVE_APP_*_TIMEOUT` وقيمتها الافتراضية 5 ثوانٍ.",
          "**قبول أي مصدر.** يقبل `H2O_WAVE_ALLOWED_ORIGINS=\"*\"` أي مصدر؛ لا تضبطه إلا إذا احتاجه وكيل سحابي.",
          "**الترقية أثناء المشروع.** ثبّت الإصدار الذي استخدمته، فالتوافق مع الإصدارات السابقة غير مضمون."
        ]
      },
      privacy: {
        id: "privacy",
        title: "مسار البيانات والوصول",
        content: [
          "**يجري التدريب على عتادك الخاص، لكن راجع إعداداً افتراضياً واحداً.** في [الشيفرة الحالية](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py) يكون مقياس التحقق لتوليد النص هو GPT. فإذا كان مفتاح OpenAI API مضبوطاً تُرسَل التنبؤات إلى واجهة OpenAI أو إلى العنوان في `OPENAI_API_BASE`؛ ومن دون مفتاح تتحول الشيفرة إلى BLEU، وكذلك عند تجاوز 100 سجل تحقق. وإن وجب أن تبقى بياناتك على الجهاز فاختر BLEU أو Perplexity، أو وجّه العنوان إلى خادمك.",
          "تتضمن الشيفرة أيضاً [تحليلات الويب Heap](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/app_utils/sections/common.py)، وهي معطّلة ما لم يُضبط `H2O_LLM_STUDIO_ENABLE_HEAP` على `True`، وإعداد منصة H2O السحابية يفعّلها. ويعطّل Dockerfile قياسات Hugging Face عن بُعد.",
          "لا يصف دليل التثبيت تسجيل دخول أو HTTPS لصفحة الويب المحلية، و[طلب دليل لـ HTTPS](https://github.com/h2oai/h2o-llmstudio/issues/314) مفتوح منذ 2023. أبقِ المنفذ على جهازك أو ضع أمامه وسيطاً يتطلب المصادقة."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه النقاط مستخلصة من قراءة الشيفرة والتوثيق لا من مراقبة حركة الشبكة، وقد يختلف سلوك صورة Docker الأقدم."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يصلح",
        items: [
          "**الفرق التي لديها خادم NVIDIA جيد التجهيز** وتريد الضبط بالنماذج والرسوم بدل السكربتات.",
          "**علماء البيانات** الذين يجرون تجارب كثيرة ويريدون مقارنتها في مكان واحد.",
          "**مستخدم واحد:** تقول [الأسئلة الشائعة](https://docs.h2o.ai/h2o-llmstudio/faqs) إن الأداة صُممت لمستخدم واحد في كل مرة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "البدائل",
        columns: [
          "الأداة",
          "المنصات",
          "الترخيص",
          "اخترها إذا"
        ],
        rows: [
          {
            "الأداة": "[LLaMA-Factory](/ar/power-local-llm/llama-factory-review)",
            "المنصات": "Mac وWindows وLinux",
            "الترخيص": "Apache-2.0",
            "اخترها إذا": "احتجت إلى تصدير GGUF أو Ollama"
          },
          {
            "الأداة": "[Unsloth](/ar/power-local-llm/unsloth-review)",
            "المنصات": "Mac وWindows وLinux",
            "الترخيص": "Apache-2.0 / AGPL-3.0",
            "اخترها إذا": "كنت تدرّب على بطاقة منزلية واحدة"
          }
        ],
        note: "يبقى H2O LLM Studio الأنسب إذا أردت إدارة التجارب عبر واجهة على جهاز NVIDIA كبير."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل H2O LLM Studio هو h2oGPT نفسه؟",
            a: "لا. h2oGPT مشروع آخر من H2O.ai، أما LLM Studio فأداة التدريب، ويشرح توثيقه كيفية نقل نموذج مدرّب إلى h2oGPT."
          },
          {
            q: "هل يجب أن أعرف Python؟",
            a: "ليس للواجهة الرسومية. أما التثبيت من المصدر وسطر الأوامر فيتطلبان إلماماً بطرفية Linux."
          },
          {
            q: "كيف تكون بيانات التدريب؟",
            a: "جدول بعمودين على الأقل: التعليمات والأجوبة المتوقعة. وتقترح الأسئلة الشائعة 1,000 سجل على الأقل."
          },
          {
            q: "هل أستطيع تجربته دون بطاقة خاصة؟",
            a: "يربط README بقالب سحابي مدفوع وبدفاتر لسطر الأوامر. وعندها تكون بياناتك على أجهزة ذلك المزوّد."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يقدّم H2O LLM Studio مسار ضبط دون برمجة واسعاً وتجري صيانته بنشاط وبترخيص متساهل. العائق هو العتاد: يطلب التوثيق ذاكرة تفوق كثيراً ما في الحاسوب المكتبي المعتاد، ووسم Docker الجاهز متأخر كثيراً عن المصدر. يناسب من يشغّل بالفعل جهاز NVIDIA كبيراً. ومع بطاقة منزلية واحدة أو جهاز Mac ابدأ بأحد البدائل."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[README](https://github.com/h2oai/h2o-llmstudio) — الوظائف وأوامر التثبيت وإصدار التعريف، قُرئ في 25 ديسمبر 2026.",
          "[دليل تثبيت H2O LLM Studio](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) — المتطلبات وخطوات WSL2.",
          "[وسوم Docker Hub](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags) — تواريخ الرفع، قُرئت في 25 ديسمبر 2026.",
          "[ملف الإعداد في الشيفرة](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py) — مقياس التحقق الافتراضي.",
          "[نشر المنافذ في Docker](https://docs.docker.com/engine/network/port-publishing/) — نطاق الوصول إلى المنافذ المنشورة.",
          "[صفحة H2O Cascade](https://h2o.ai/platform/ai-cloud/make/llm-studio) — خليفة منتج Enterprise."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة LLaMA-Factory](/ar/power-local-llm/llama-factory-review) — ضبط بواجهة ويب وسطر أوامر.",
          "[مراجعة Unsloth](/ar/power-local-llm/unsloth-review) — ضبط موفّر للذاكرة على البطاقات المنزلية.",
          "[مراجعة Kiln](/ar/power-local-llm/kiln-review) — البيانات والتقييم والضبط في تطبيق مكتبي.",
          "[دليل برامج النماذج المحلية](/ar/directory) — كل أدوات الذكاء الاصطناعي المحلي."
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
    heroImage: "/images/h2o-llm-studio-review-hero-ko.webp",
    title: "H2O LLM Studio 리뷰: 코드 없이 LLM 파인튜닝",
    seoTitle: "H2O LLM Studio 리뷰: 코드 없이 LLM 파인튜닝",
    intro: "H2O LLM Studio는 코드를 작성하지 않고 브라우저에서 대규모 언어 모델을 파인튜닝하는 H2O.ai의 무료 오픈소스 앱입니다. 먼저 컴퓨터 사양을 확인하세요. NVIDIA 워크스테이션이나 서버용 도구입니다. 출처는 [README](https://github.com/h2oai/h2o-llmstudio), [공식 문서](https://docs.h2o.ai/h2o-llmstudio/), 소스 코드, 이미지 저장소이며 2027년 1월 1일에 확인했습니다.",
    metaDescription: "H2O LLM Studio 리뷰: 브라우저에서 LoRA와 DPO를 쓰는 무료 노코드 파인튜닝 도구. 필요 사양, 데이터 흐름, Docker 이미지 태그, 대안.",
    twitterDescription: "H2O LLM Studio 리뷰: 브라우저에서 LoRA와 DPO를 쓰는 무료 노코드 파인튜닝 도구. 필요 사양, 데이터 흐름, Docker 이미지 태그, 대안.",
    audience: "자체 NVIDIA 하드웨어에서 모델을 파인튜닝하려는 분 중 요구 사양, 설치 방법, 외부로 나갈 수 있는 데이터를 미리 알고 싶은 분을 위한 글입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "H2O LLM Studio",
    targetKeywords: [
      "h2o llm studio",
      "h2o llm studio 요구 사양",
      "h2o llm studio 설치",
      "h2o llm studio docker",
      "노코드 파인튜닝",
      "h2o llm studio 리뷰"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "NVIDIA"
    ],
    leadAnswerBlock: "**H2O LLM Studio를 쓰면 코드를 작성하지 않고 그래픽 화면에서 LoRA, DPO 같은 방법으로 언어 모델을 파인튜닝하고 실험을 나란히 비교할 수 있습니다.** **먼저 하드웨어를 확인하세요. [설치 가이드](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)는 최소 128GB 시스템 메모리, Ubuntu, 최신 NVIDIA GPU를 제시합니다.**",
    quickAnswerTop: {
      ko: {
        question: "코드를 작성하지 않고 모델을 파인튜닝할 수 있나요?",
        answer: "네. 그래픽 화면에서 예시 표를 불러오고 기본 모델을 골라 학습하면 됩니다. 문서가 전제하는 장비는 NVIDIA GPU와 최소 128GB 메모리를 갖춘 Ubuntu 시스템입니다. Windows에서는 WSL2를 사용하며, macOS 설치 안내는 찾지 못했습니다.",
        bullets: [
          "Apache 2.0 라이선스로 무료입니다.",
          "서버를 실행한 뒤 브라우저에서 로컬 주소로 접속합니다.",
          "큰 모델에는 GPU 메모리 24GB 이상이 권장됩니다.",
          "완성한 모델은 내려받거나 Hugging Face에 올릴 수 있습니다."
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
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "H2O LLM Studio란",
        anchor: "what-is-h2o-llm-studio"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "H2O LLM Studio 설치 방법",
        anchor: "setup"
      },
      {
        label: "요구 사양",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 접근",
        anchor: "privacy"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
      },
      {
        label: "대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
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
            text: "H2O LLM Studio는 자신의 NVIDIA 장비에서 언어 모델을 파인튜닝하는 H2O.ai의 웹 앱입니다."
          },
          {
            type: "plain-terms",
            text: "예시 질문과 답변을 담은 표를 불러오고 기본 모델과 설정을 고르면, 앱이 데이터에 맞춘 모델을 학습합니다."
          }
        ],
        items: [
          "개발사: 미국 캘리포니아 Mountain View에 주소를 둔 H2O.ai입니다.",
          "최신 릴리스는 v1.15.7(2026년 12월 21일), 최근 커밋은 2026년 12월 25일입니다.",
          "사용 방식: 그래픽 웹 앱과 설정 파일 기반 명령줄을 제공합니다.",
          "가격: 오픈소스 앱은 무료이며 실제 비용은 하드웨어입니다.",
          "h2o.ai의 옛 제품 페이지에 지금 소개되는 상용 플랫폼 H2O Cascade와는 다른 제품입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 테스트하지 않았습니다. 이 리뷰는 프로젝트 문서와 소스 코드를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "H2O LLM Studio 설치 전 확인",
        content: "**메모리, Docker 이미지의 최신 여부, 평가 데이터가 가는 곳, 웹 화면에 접속할 수 있는 범위 네 가지를 먼저 확인하십시오.**",
        items: [
          "하드웨어: 장비를 [문서상 최소 요건](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)과 비교하십시오. 항목은 요구 사양 표에 있습니다.",
          "Docker: README가 안내하는 `latest` 태그는 [현재 버전보다 훨씬 오래되었습니다](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags). 받는 방법을 참고하십시오.",
          "데이터: 기본 품질 지표가 외부 AI 서비스를 호출할 수 있습니다. 데이터 흐름과 접근을 참고하십시오.",
          "접근: Docker가 게시한 포트는 [기본적으로 내 컴퓨터 밖에서도 접근됩니다](https://docs.docker.com/engine/network/port-publishing/).",
          "대안: 장비가 작거나 Linux를 쓰지 않는다면 [LLaMA-Factory](/ko/power-local-llm/llama-factory-review) 또는 [Unsloth](/ko/power-local-llm/unsloth-review)를 살펴보십시오."
        ],
        note: "2027년 1월 1일 README, 문서, 소스 코드, Docker Hub에서 확인했습니다."
      },
      overview: {
        id: "what-is-h2o-llm-studio",
        title: "H2O LLM Studio란",
        content: [
          "**H2O LLM Studio는 대규모 언어 모델을 파인튜닝하는 프레임워크이자 그래픽 인터페이스로, H2O.ai가 [h2oai/h2o-llmstudio](https://github.com/h2oai/h2o-llmstudio) 저장소에 공개합니다.** 파인튜닝은 기존 모델을 자신의 예시로 추가 학습시켜 데이터에 맞게 답하도록 만드는 작업입니다.",
          "예전에 LLM Studio를 소개하던 h2o.ai 주소는 [지금 H2O Cascade를 보여 줍니다](https://h2o.ai/platform/ai-cloud/make/llm-studio). H2O Enterprise LLM Studio의 후속이라고 설명하는, 영업 문의 방식의 기업용 플랫폼입니다. 여기서 다루는 오픈소스 프로젝트는 별개이며 계속 릴리스가 나옵니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**문서상 가장 짧은 방법은 NVIDIA Container Toolkit이 설치된 Linux에서 Docker 명령 하나를 실행하는 것이며, 프로젝트는 uv를 이용한 소스 설치를 권장합니다.**"
        ],
        columns: [
          "방법",
          "받는 법"
        ],
        rows: [
          {
            "방법": "Docker",
            "받는 법": "공식 이미지, 명령은 아래, [태그 목록](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags)"
          },
          {
            "방법": "소스 설치",
            "받는 법": "Python 3.12와 uv 준비 후 `make setup`, `make llmstudio`"
          },
          {
            "방법": "Windows",
            "받는 법": "[설치 가이드](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio)에 따라 WSL2 사용"
          },
          {
            "방법": "웹사이트",
            "받는 법": "[H2O LLM Studio 문서](https://docs.h2o.ai/h2o-llmstudio/)"
          },
          {
            "방법": "소스 코드",
            "받는 법": "[GitHub 저장소](https://github.com/h2oai/h2o-llmstudio)"
          },
          {
            "방법": "개인정보",
            "받는 법": "[H2O.ai 개인정보 처리방침](https://h2o.ai/legal/privacy/)"
          }
        ],
        codeBlock: "mkdir -p llmstudio_mnt\nchmod 777 llmstudio_mnt\ndocker run --runtime=nvidia --shm-size=64g --init --rm -it \\\n  -u $(id -u):$(id -g) -p 127.0.0.1:10101:10101 \\\n  -v $(pwd)/llmstudio_mnt:/mount \\\n  h2oairelease/h2oai-llmstudio-app:latest",
        codeLanguage: "bash",
        note: "2026년 12월 25일 기준 Docker Hub의 `latest`는 2025년 9월 18일이 마지막 업로드였고, 가장 새로운 버전 태그는 v1.15.4(2026년 11월 18일)였습니다. GitHub는 v1.15.7입니다. 2025년에 올라온 이미지에는 이후 수정이 들어 있을 수 없으므로 버전 태그를 지정하거나 소스에서 빌드하십시오. 위 명령은 `127.0.0.1:`로 포트를 내 컴퓨터에만 엽니다. README의 명령에는 이 설정이 없습니다."
      },
      setup: {
        id: "setup",
        title: "H2O LLM Studio 설치 방법",
        content: [
          "**순서는 Linux 소스 설치에 관한 README를 따릅니다.**"
        ],
        numberedItems: [
          "Ubuntu 16.04 이상, 최신 NVIDIA GPU와 드라이버를 확인합니다. Windows에서는 WSL2를 사용합니다.",
          "[저장소](https://github.com/h2oai/h2o-llmstudio)를 복제하고 Python 3.12와 uv를 설치합니다.",
          "`make setup`으로 환경을 만듭니다.",
          "`make llmstudio`로 서버를 시작합니다.",
          "브라우저에서 http://localhost:10101/ 을 엽니다. README는 Chrome을 권장합니다.",
          "데이터셋을 가져오고 실험을 만들어 학습을 시작합니다."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사양",
        content: [
          "**문서는 NVIDIA 그래픽 카드를 갖춘 Ubuntu 서버와 워크스테이션을 기준으로 작성되었습니다.**"
        ],
        columns: [
          "항목",
          "자료 내용"
        ],
        rows: [
          {
            "항목": "운영체제",
            "자료 내용": "Ubuntu 16.04 이상, Windows는 WSL2"
          },
          {
            "항목": "그래픽 카드",
            "자료 내용": "최신 NVIDIA GPU 1개 이상"
          },
          {
            "항목": "시스템 RAM",
            "자료 내용": "128GB 이상, 큰 모델은 256GB 이상"
          },
          {
            "항목": "GPU 메모리",
            "자료 내용": "큰 모델에는 24GB 이상 권장"
          },
          {
            "항목": "NVIDIA 드라이버",
            "자료 내용": "README 580 이상, 문서 페이지 470.57.02"
          },
          {
            "항목": "네트워크",
            "자료 내용": "PyPI, Hugging Face 등 접속 필요"
          }
        ],
        note: "드라이버 수치가 서로 다릅니다. README의 높은 값이 CUDA 13 기반 현재 빌드와 맞습니다. 작은 모델용 RAM 수치는 없습니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        columns: [
          "작업",
          "선택지",
          "실행 위치"
        ],
        rows: [
          {
            "작업": "기본 모델",
            "선택지": "Hugging Face 모델",
            "실행 위치": "내 컴퓨터에 다운로드"
          },
          {
            "작업": "학습",
            "선택지": "LoRA, 8비트·4비트 로딩",
            "실행 위치": "내 NVIDIA GPU"
          },
          {
            "작업": "결과 확인",
            "선택지": "Chat 탭 또는 `prompt.py`",
            "실행 위치": "내 컴퓨터"
          },
          {
            "작업": "평가",
            "선택지": "BLEU 또는 Perplexity",
            "실행 위치": "내 컴퓨터"
          },
          {
            "작업": "평가(AI 심사)",
            "선택지": "OpenAI 또는 `OPENAI_API_BASE`를 통한 로컬 LLM",
            "실행 위치": "지정한 서비스"
          }
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**다음 기능은 README와 문서에 나온 내용입니다.**"
        ],
        items: [
          "**메모리 절약 학습.** LoRA 어댑터와 기본 모델의 8비트·4비트 정밀도를 지원하며, FAQ는 일반 소비자용 GPU에서 7B 이상을 다룰 때 권합니다.",
          "**학습 방식.** 일반 파인튜닝, DPO·IPO·KTO 선호 최적화, 분류와 회귀, 실험적 강화 학습이 있습니다.",
          "**데이터.** CSV, Parquet, ZIP 업로드 또는 S3, Azure Datalake, H2O Drive, Kaggle, Hugging Face에서 가져옵니다.",
          "**실험 비교.** 차트, 지표, 실험 나란히 보기, 학습한 모델을 써 보는 채팅 탭이 있습니다.",
          "**결과물.** 모델 전체나 LoRA 어댑터만 내려받거나 Hugging Face에 올립니다. 문서에서 GGUF 내보내기는 찾지 못했습니다.",
          "**확장.** 명령줄에서 분산 학습으로 여러 GPU를 씁니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**실행 비교.** 같은 데이터를 다른 설정으로 학습해 차트를 나란히 비교합니다.",
          "**선호 데이터.** 프롬프트마다 선택 답변과 거절 답변을 준비해 DPO를 사용합니다.",
          "**명령줄.** 설정 파일을 지정해 `uv run python llm_studio/train.py -Y config.yaml`을 실행합니다.",
          "**모델 공유.** 완료한 실험을 Hugging Face로 내보내거나 LoRA 어댑터만 내려받습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: [
          "**프로젝트의 README와 FAQ에서 가져온 내용입니다.**"
        ],
        items: [
          "**GPU 메모리 부족.** 기본 모델을 8비트나 4비트로 불러오고 LoRA를 켠 뒤 배치 크기나 최대 길이를 줄입니다.",
          "**데이터 부족.** FAQ는 최소 1,000건이 반드시 필요하다고 합니다.",
          "**원격 서버의 시간 초과.** 기본값 5초인 `H2O_WAVE_APP_*_TIMEOUT` 변수를 늘립니다.",
          "**모든 출처 허용.** `H2O_WAVE_ALLOWED_ORIGINS=\"*\"`는 어떤 출처든 받아들입니다. 클라우드 프록시에 필요할 때만 설정하세요.",
          "**프로젝트 도중 업그레이드.** 하위 호환이 보장되지 않으므로 사용한 버전을 고정하세요."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 접근",
        content: [
          "**학습은 내 하드웨어에서 실행되지만 기본값 하나를 확인하세요.** [현재 소스](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py)에서 텍스트 생성의 검증 지표 기본값은 GPT입니다. OpenAI API 키가 설정되어 있으면 예측 결과가 OpenAI API 또는 `OPENAI_API_BASE` 주소로 전송됩니다. 키가 없으면 BLEU로 바뀌며, 검증 데이터가 100건을 넘어도 마찬가지입니다. 데이터가 컴퓨터를 벗어나면 안 된다면 BLEU나 Perplexity를 선택하거나 주소를 자체 서버로 지정하세요.",
          "코드에는 [웹 분석 도구 Heap](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/app_utils/sections/common.py)도 있습니다. `H2O_LLM_STUDIO_ENABLE_HEAP`을 `True`로 설정하지 않으면 꺼져 있으며, H2O 자체 클라우드용 설정은 켭니다. Dockerfile은 Hugging Face 원격 측정을 끕니다.",
          "설치 가이드에는 로컬 웹 화면의 로그인이나 HTTPS 절차가 없고, [HTTPS 안내 요청](https://github.com/h2oai/h2o-llmstudio/issues/314)은 2023년부터 열려 있습니다. 포트는 내 컴퓨터에만 열거나 인증 프록시를 앞에 두십시오."
        ],
        callouts: [
          {
            type: "note",
            text: "코드와 문서를 읽고 정리한 내용이며 네트워크 트래픽을 관찰한 것은 아닙니다. 오래된 Docker 이미지는 다르게 동작할 수 있습니다."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**사양이 충분한 NVIDIA 서버를 가진 팀**이 스크립트 대신 입력 양식과 차트로 파인튜닝하려는 경우.",
          "**데이터 과학자**가 많은 실험을 한곳에서 비교하려는 경우.",
          "**1인 사용:** [FAQ](https://docs.h2o.ai/h2o-llmstudio/faqs)는 한 번에 한 사용자를 기준으로 설계했다고 밝힙니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "대안",
        columns: [
          "도구",
          "플랫폼",
          "라이선스",
          "이럴 때 선택"
        ],
        rows: [
          {
            "도구": "[LLaMA-Factory](/ko/power-local-llm/llama-factory-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "Apache-2.0",
            "이럴 때 선택": "GGUF나 Ollama 내보내기가 필요할 때"
          },
          {
            "도구": "[Unsloth](/ko/power-local-llm/unsloth-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "Apache-2.0 / AGPL-3.0",
            "이럴 때 선택": "소비자용 GPU 한 장으로 학습할 때"
          }
        ],
        note: "큰 NVIDIA 장비에서 화면으로 실험을 관리하려면 H2O LLM Studio가 여전히 더 적합합니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "H2O LLM Studio와 h2oGPT는 같은 것입니까?",
            a: "아닙니다. h2oGPT는 H2O.ai의 다른 프로젝트입니다. LLM Studio는 학습 도구이며, 문서에 학습한 모델을 h2oGPT로 가져가는 방법이 있습니다."
          },
          {
            q: "Python을 알아야 합니까?",
            a: "그래픽 화면 사용에는 필요 없습니다. 소스 설치와 명령줄 사용에는 Linux 터미널 경험이 필요합니다."
          },
          {
            q: "학습 데이터는 어떤 형태여야 합니까?",
            a: "지시문과 기대 답변, 최소 두 열의 표입니다. FAQ는 1,000건 이상을 권합니다."
          },
          {
            q: "자체 GPU 없이 써 볼 수 있습니까?",
            a: "README는 유료 클라우드 템플릿과 명령줄용 노트북을 안내합니다. 이 경우 데이터는 해당 업체의 장비에 놓입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "H2O LLM Studio는 코드 없이 쓰는 폭넓고 활발히 관리되는 파인튜닝 환경이며 라이선스도 관대합니다. 진입 장벽은 하드웨어입니다. 문서가 요구하는 RAM은 일반 데스크톱을 크게 넘고, 바로 쓰는 Docker 태그는 소스보다 많이 뒤처져 있습니다. 이미 큰 NVIDIA 장비를 운영하는 분께 맞습니다. 소비자용 GPU 한 장이나 Mac이라면 대안부터 시작하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[README](https://github.com/h2oai/h2o-llmstudio) — 기능, 설치 명령, 드라이버 버전(2026년 12월 25일 확인).",
          "[H2O LLM Studio 설치 가이드](https://docs.h2o.ai/h2o-llmstudio/get-started/set-up-llm-studio) — 사전 요건과 WSL2 단계.",
          "[Docker Hub 태그](https://hub.docker.com/r/h2oairelease/h2oai-llmstudio-app/tags) — 업로드 날짜(2026년 12월 25일 확인).",
          "[설정 소스 코드](https://github.com/h2oai/h2o-llmstudio/blob/main/llm_studio/python_configs/text_causal_language_modeling_config.py) — 기본 검증 지표.",
          "[Docker 포트 게시](https://docs.docker.com/engine/network/port-publishing/) — 게시한 포트의 접근 범위.",
          "[H2O Cascade 페이지](https://h2o.ai/platform/ai-cloud/make/llm-studio) — 기업용 제품의 후속."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[LLaMA-Factory 리뷰](/ko/power-local-llm/llama-factory-review) — 웹 UI와 명령줄을 갖춘 파인튜닝.",
          "[Unsloth 리뷰](/ko/power-local-llm/unsloth-review) — 소비자용 GPU에서의 메모리 절약 학습.",
          "[Kiln 리뷰](/ko/power-local-llm/kiln-review) — 데이터셋, 평가, 튜닝을 다루는 데스크톱 앱.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
