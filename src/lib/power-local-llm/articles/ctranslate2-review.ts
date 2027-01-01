// CTranslate2 Review (OpenNMT / SYSTRAN)
// Slug: ctranslate2-review. Sources read 2026-12-25 (no hands-on testing): github.com/OpenNMT/CTranslate2 (README, LICENSE, docs/installation.md,
// releases, commits, issues 1933 and 2219), opennmt.net/CTranslate2 (installation, hardware support, quantization, conversion, FAQ), pypi.org/project/ctranslate2.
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
    originalSource: "https://opennmt.net/CTranslate2",
    nugget: {
      angle: "The engine behind faster-whisper",
      fact: "The README lists faster-whisper as fast speech-to-text transcription with Whisper and CTranslate2.",
      sourceUrl: "https://github.com/OpenNMT/CTranslate2#readme",
      readDate: "2027-01-01"
    },
    theme: "Overview & Reference",
    title: "CTranslate2 Review: The Engine Behind faster-whisper",
    seoTitle: "CTranslate2 Review: The Engine Behind faster-whisper",
    intro: "CTranslate2 is an MIT-licensed C++ and Python library that runs Transformer models on your own CPU or GPU, maintained under the OpenNMT project. It is an inference engine for developers. This review covers setup, hardware, local models, usage, common mistakes and alternatives.",
    metaDescription: "CTranslate2 is the free MIT engine behind faster-whisper. It runs converted Transformer models on your CPU or GPU. Setup, hardware and common mistakes.",
    twitterDescription: "CTranslate2 review: the free MIT engine behind faster-whisper, with setup steps, hardware requirements, local models and common mistakes.",
    audience: "Developers who want to run translation, transcription or language models inside their own program and need to know the hardware and setup limits first.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CTranslate2 review",
    targetKeywords: [
      "ctranslate2 review",
      "ctranslate2",
      "ctranslate2 install",
      "ctranslate2 apple silicon",
      "ctranslate2 cuda",
      "ctranslate2 quantization",
      "opennmt ctranslate2"
    ],
    current_models_mentioned: [
      "Whisper",
      "NLLB",
      "Llama",
      "Qwen",
      "Gemma",
      "Mistral"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD ROCm",
      "Apple Silicon",
      "x86-64",
      "AArch64"
    ],
    leadAnswerBlock: "**CTranslate2 is the free engine behind faster-whisper: it runs converted Transformer models on your own CPU or GPU, with quantized weights down to 4 bits on supported GPUs.** It also handles translation models such as NLLB and text generators such as Llama. On a Mac, name `device=\"mps\"` to use the Apple GPU (experimental).",
    quickAnswerTop: {
      en: {
        question: "What is CTranslate2?",
        answer: "A free, MIT-licensed C++ and Python inference engine for Transformer models, and the engine behind faster-whisper. You convert a model once, then call it from your own program on a CPU or GPU.",
        bullets: [
          "Runs translation, Whisper speech recognition, text generation and encoder models.",
          "The ready-made packages need CUDA 12.x for NVIDIA GPUs.",
          "AMD GPU wheels are a separate download on GitHub."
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
        label: "What Is CTranslate2?",
        anchor: "what-is-ctranslate2"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "How to Set Up CTranslate2",
        anchor: "setup"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Which Models Run Locally",
        anchor: "local-models"
      },
      {
        label: "Features",
        anchor: "key-features"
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
        label: "Limits and Open Points",
        anchor: "who-should-not-use"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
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
            text: "CTranslate2 is a library that runs a converted AI model faster and with less memory than a general training framework, according to the project."
          },
          {
            type: "plain-terms",
            text: "You add it to your own program; there is no window to type into."
          }
        ],
        items: [
          "Version: release [4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5) of December 24, 2026; the [latest commit](https://github.com/OpenNMT/CTranslate2/commits/master) dates from December 30, 2026.",
          "Model types: translation, speech recognition with Whisper, text generation and text encoders.",
          "Smaller models: 8-bit, 16-bit and 4-bit AWQ weight formats are supported.",
          "Price: free, MIT license."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested by PromptQuorum. Based on the official documentation and repository, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install CTranslate2",
        content: "**Check which device your code will really use, and whether your model is on the supported list.**",
        items: [
          "Mac: the [README](https://github.com/OpenNMT/CTranslate2#readme) calls the Apple Metal backend experimental; you select it with `device=\"mps\"`, while `auto` stays on the CPU.",
          "NVIDIA: the [repository install guide](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md) asks for CUDA 12.x and says cuDNN is not needed; the [documentation site](https://opennmt.net/CTranslate2/installation.html) still mentioned cuDNN 8 for speech models when read.",
          "Jetson: the ready-made ARM wheels on PyPI are CPU-only, so GPU use means building from source.",
          "CUDA 13: support is an [open request](https://github.com/OpenNMT/CTranslate2/issues/1933).",
          "No API server is built in. The README points to a [separate web server project](https://github.com/jordimas/ctranslate2-web-server) with an OpenAI-compatible API."
        ],
        note: "Read on 1 January 2027."
      },
      overview: {
        id: "what-is-ctranslate2",
        title: "What Is CTranslate2?",
        content: [
          "**CTranslate2 is a custom runtime for Transformer models that applies weight quantization, layer fusion and batch reordering to cut memory use and time.** SYSTRAN and the OpenNMT authors hold the copyright.",
          "The project covers encoder-decoder models such as NLLB, T5 and Whisper, text generators such as Llama, Mistral, Gemma and Qwen, and encoders such as BERT. Text-to-speech support is marked experimental. It also sits underneath tools like [faster-whisper](/power-local-llm/faster-whisper-review). The README also lists the Silero voice activity detection model (VAD v6)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**One pip command installs the Python package on Linux, macOS and Windows.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Python",
            "How to get it": "`pip install ctranslate2`"
          },
          {
            Option: "Docker",
            "How to get it": "[Images on the GitHub registry](https://github.com/OpenNMT/CTranslate2/pkgs/container/ctranslate2)"
          },
          {
            Option: "AMD GPU",
            "How to get it": "[ROCm wheels on the release page](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)"
          },
          {
            Option: "Website",
            "How to get it": "[opennmt.net/CTranslate2](https://opennmt.net/CTranslate2)"
          },
          {
            Option: "Source code",
            "How to get it": "[OpenNMT/CTranslate2](https://github.com/OpenNMT/CTranslate2)"
          },
          {
            Option: "Price",
            "How to get it": "Free, MIT"
          }
        ],
        note: "A terminal and a programming environment are required. No privacy policy page was found on the documentation site."
      },
      requirements: {
        id: "requirements",
        title: "Requirements",
        itemHeadings: true,
        content: [
          "**The CPU path has modest requirements; each GPU path adds its own.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Python",
            "What the sources say": "3.9 or newer"
          },
          {
            Item: "Processor",
            "What the sources say": "x86-64 with SSE 4.1, or ARM64"
          },
          {
            Item: "NVIDIA GPU",
            "What the sources say": "Compute capability 3.5+, CUDA 12.x"
          },
          {
            Item: "AMD GPU",
            "What the sources say": "RDNA 2 or RDNA 3 (RX 6000 / 7000)"
          },
          {
            Item: "Apple GPU",
            "What the sources say": "Apple Silicon, macOS 11+, experimental"
          }
        ],
        note: "This applies to the prebuilt packages; see the [hardware support page](https://opennmt.net/CTranslate2/hardware_support.html). Memory needs depend on the model."
      },
      setup: {
        id: "setup",
        title: "How to Set Up CTranslate2",
        content: [
          "**Install the package, convert a model once, then load the converted folder.**"
        ],
        numberedItems: [
          "Install the library and converter requirements: `pip install ctranslate2 \"transformers[torch]\" sentencepiece`.",
          "Convert a model, for example the OPUS-MT English to German translator: `ct2-transformers-converter --model Helsinki-NLP/opus-mt-en-de --output_dir opus-mt-en-de`.",
          "Load the converted folder in Python: `translator = ctranslate2.Translator(\"opus-mt-en-de\", device=\"cpu\")`.",
          "Turn your text into tokens with the model's Hugging Face tokenizer, call `translate_batch`, then decode the output tokens ([Transformers guide](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Translation.** `translator.translate_batch([tokens])` returns the translated tokens; tokenizing happens outside the library ([quickstart](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)).",
          "**Text generation.** `ctranslate2.Generator(model_dir).generate_batch([start_tokens])`.",
          "**NVIDIA or AMD GPU.** Pass `device=\"cuda\"`; ROCm wheels use the same name.",
          "**CPU threads.** `intra_threads` sets threads per batch (default 4), `inter_threads` the number of parallel workers ([parallel guide](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md))."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Which Models Run Locally",
        content: [
          "**Supported models run entirely on your machine after conversion.**"
        ],
        items: [
          "Translation: NLLB, M2M-100, OPUS-MT, MarianMT, T5 and BART.",
          "Text generation: Llama, Mistral, Gemma, Qwen and Phi families.",
          "Speech: Whisper, for example `openai/whisper-tiny` as the smallest example in the guide.",
          "Size: the project's [example table](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quantization.md) shows a base Transformer shrinking from 364 MB in float32 to 100 MB in int8.",
          "Model licences are separate from the engine's licence."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**The features below are the ones the project documents.**"
        ],
        items: [
          "Quantization at conversion time or when the model is loaded.",
          "Automatic choice of CPU instruction set and math backend on x86-64.",
          "Parallel batches across CPU cores or several GPUs.",
          "Tensor parallelism to split a large model over multiple GPUs, using Open MPI.",
          "Converters for Transformers, Fairseq, Marian, OPUS-MT, OpenNMT-py, OpenNMT-tf and Eole."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "CTranslate2 runs inside your own process and works on a model folder on your disk. The converters can download a model from the Hugging Face Hub, so that step needs a network connection.",
          "The README and installation guide describe no telemetry. That is not an audit of the code."
        ],
        callouts: [
          {
            type: "note",
            text: "Model licenses are separate from the MIT license of the engine. Check the license of every model you convert."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "Developers who embed translation or transcription in a Python or C++ application.",
          "Teams that need to lower memory use on CPU servers with 8-bit weights.",
          "Anyone who already has a supported model and wants to control threads and batching."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limits and Open Points",
        items: [
          "You want a ready chat window: this is a library.",
          "Your model architecture is not in the supported list; the [FAQ](https://opennmt.net/CTranslate2/faq.html) says graphs are redefined in code, so unsupported designs will not convert.",
          "You rely on the published benchmarks: the README table was measured with version 3.6.0, and refreshing it is on the roadmap.",
          "Planned changes: the [5.0 roadmap](https://github.com/OpenNMT/CTranslate2/issues/2219) proposes dropping AVX and SSE4.1 and selecting the Apple GPU automatically. These are plans, not current behavior."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting `auto` to use the Mac GPU.** On Apple Silicon it selects the CPU.",
          "**Passing plain text.** The library works on tokens, so tokenize and detokenize yourself ([quickstart](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)).",
          "**Missing special tokens.** If you do not use the Hugging Face tokenizer, add the end tokens a Transformers model expects ([guide](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)).",
          "**Missing runtime on Windows.** The Visual C++ runtime is required ([install guide](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Focus",
          "License",
          "Key difference"
        ],
        rows: [
          {
            App: "[OpenVINO](/power-local-llm/openvino-review)",
            Focus: "Intel CPUs, GPUs and NPUs",
            License: "Apache-2.0",
            "Key difference": "Toolkit for many model types"
          },
          {
            App: "[LMDeploy](/power-local-llm/lmdeploy-review)",
            Focus: "Linux with CUDA",
            License: "Apache-2.0",
            "Key difference": "LLM serving toolkit"
          },
          {
            App: "[candle-vllm](/power-local-llm/candle-vllm-review)",
            Focus: "CUDA or Apple Metal",
            License: "MIT",
            "Key difference": "OpenAI-compatible server"
          }
        ],
        note: "Choose CTranslate2 when translation or Whisper-style models matter and you want a small dependency set."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Can CTranslate2 run GGUF files?",
            a: "The documented route is conversion from the listed training and model frameworks; GGUF is not among the converters."
          },
          {
            q: "Do old converted models keep working?",
            a: "The project states backward compatibility for converted models. A model converted by a newer version may not load on an older one."
          },
          {
            q: "Is there an official web API?",
            a: "Not in the library itself. The documentation mentions the OpenNMT-py REST server, and the README links a separate server project."
          },
          {
            q: "Does int8 reduce quality?",
            a: "The project says quantization has little to no loss of accuracy."
          },
          {
            q: "Does CTranslate2 work with CUDA 13?",
            a: "The ready-made packages use CUDA 12.x. CUDA 13 support is an [open request](https://github.com/OpenNMT/CTranslate2/issues/1933); the [5.0 roadmap](https://github.com/OpenNMT/CTranslate2/issues/2219) plans source builds with CUDA 13 while official wheels stay on CUDA 12.8."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "CTranslate2 suits developers who want to run a supported Transformer model inside their own software with low memory use. Set the device explicitly on a Mac and check the CUDA version on NVIDIA systems. If you want a server or a chat app out of the box, pick something else."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[CTranslate2 documentation](https://opennmt.net/CTranslate2)",
          "[Installation page](https://opennmt.net/CTranslate2/installation.html)",
          "[Hardware support page](https://opennmt.net/CTranslate2/hardware_support.html)",
          "[Quantization page](https://opennmt.net/CTranslate2/quantization.html)",
          "[README on GitHub](https://github.com/OpenNMT/CTranslate2#readme)",
          "[Install guide in the repository](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md)",
          "[Release 4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)",
          "[Version 5.0 roadmap](https://github.com/OpenNMT/CTranslate2/issues/2219)",
          "[CUDA 13 request](https://github.com/OpenNMT/CTranslate2/issues/1933)",
          "[Transformers guide](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)",
          "[Quickstart](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)",
          "[Parallel execution guide](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md)",
          "[faster-whisper](https://github.com/SYSTRAN/faster-whisper)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[faster-whisper Review](/power-local-llm/faster-whisper-review) — speech-to-text built on CTranslate2.",
          "[Argos Translate Review](/power-local-llm/argos-translate-review) — offline translation.",
          "[OpenVINO Review](/power-local-llm/openvino-review) — Intel toolkit.",
          "[Local AI app directory](/directory) — all tools in one place."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "CTranslate2 Review: The Engine Behind faster-whisper",
      description: "CTranslate2 is the free MIT engine behind faster-whisper. It runs converted Transformer models on your CPU or GPU. Setup, hardware and common mistakes.",
      url: "https://www.promptquorum.com/power-local-llm/ctranslate2-review",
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
        audienceType: "Developers who want to run translation, transcription or language models inside their own program and need to know the hardware and setup limits first."
      },
      about: [
        {
          "@type": "Thing",
          name: "CTranslate2"
        },
        {
          "@type": "Thing",
          name: "Transformer inference"
        },
        {
          "@type": "Thing",
          name: "Model quantization"
        },
        {
          "@type": "Thing",
          name: "Machine translation"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ctranslate2-review"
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
          name: "CTranslate2 Review",
          item: "https://www.promptquorum.com/power-local-llm/ctranslate2-review"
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
    theme: "Overview & Reference",
    title: "CTranslate2 Review: die Engine hinter faster-whisper",
    seoTitle: "CTranslate2 Review: die Engine hinter faster-whisper",
    intro: "CTranslate2 ist eine C++- und Python-Bibliothek unter MIT-Lizenz, die Transformer-Modelle auf Ihrer eigenen CPU oder GPU ausführt und im OpenNMT-Projekt gepflegt wird. Sie ist eine Inferenz-Engine für Entwickler. Dieses Review behandelt Einrichtung, Hardware, lokale Modelle, Nutzung, häufige Fehler und Alternativen.",
    metaDescription: "CTranslate2 ist die freie MIT-Engine hinter faster-whisper und führt konvertierte Transformer-Modelle auf CPU oder GPU aus. Einrichtung, Hardware, Fehler.",
    twitterDescription: "CTranslate2 Review: die freie MIT-Engine hinter faster-whisper, mit Einrichtung, Hardware, lokalen Modellen und häufigen Fehlern.",
    audience: "Entwickler, die Übersetzungs-, Transkriptions- oder Sprachmodelle in eigene Programme einbauen wollen und vorher die Hardware- und Einrichtungsgrenzen kennen müssen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CTranslate2 review",
    targetKeywords: [
      "ctranslate2 review",
      "ctranslate2",
      "ctranslate2 installieren",
      "ctranslate2 apple silicon",
      "ctranslate2 cuda",
      "ctranslate2 quantisierung",
      "opennmt ctranslate2"
    ],
    current_models_mentioned: [
      "Whisper",
      "NLLB",
      "Llama",
      "Qwen",
      "Gemma",
      "Mistral"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD ROCm",
      "Apple Silicon",
      "x86-64",
      "AArch64"
    ],
    leadAnswerBlock: "**CTranslate2 ist die kostenlose Engine hinter faster-whisper: Sie führt konvertierte Transformer-Modelle auf Ihrer eigenen CPU oder GPU aus, mit quantisierten Gewichten bis hinunter zu 4 Bit auf unterstützten GPUs.** Sie verarbeitet auch Übersetzungsmodelle wie NLLB und Textgeneratoren wie Llama. Auf dem Mac nutzen Sie die Apple-GPU (experimentell) mit `device=\"mps\"`.",
    quickAnswerTop: {
      de: {
        question: "Was ist CTranslate2?",
        answer: "Eine kostenlose Inferenz-Engine in C++ und Python unter MIT-Lizenz für Transformer-Modelle und die Engine hinter faster-whisper. Sie konvertieren ein Modell einmal und rufen es dann in Ihrem Programm auf CPU oder GPU auf.",
        bullets: [
          "Für Übersetzung, Whisper-Spracherkennung, Textgenerierung und Encoder-Modelle.",
          "Die fertigen Pakete benötigen für NVIDIA-GPUs CUDA 12.x.",
          "Wheels für AMD-GPUs laden Sie separat von GitHub."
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
        label: "Was ist CTranslate2?",
        anchor: "what-is-ctranslate2"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "CTranslate2 einrichten",
        anchor: "setup"
      },
      {
        label: "Beispiele für die Nutzung",
        anchor: "usage-examples"
      },
      {
        label: "Welche Modelle lokal laufen",
        anchor: "local-models"
      },
      {
        label: "Funktionen",
        anchor: "key-features"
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
        label: "Grenzen und offene Punkte",
        anchor: "who-should-not-use"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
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
        label: "Weiterlesen",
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
            text: "CTranslate2 ist eine Bibliothek, die ein konvertiertes KI-Modell laut Projekt schneller und speichersparender ausführt als ein allgemeines Trainings-Framework."
          },
          {
            type: "plain-terms",
            text: "Sie binden sie in Ihr eigenes Programm ein; ein Eingabefenster gibt es nicht."
          }
        ],
        items: [
          "Version: Release [4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5) vom 24. Dezember 2026; der [letzte Commit](https://github.com/OpenNMT/CTranslate2/commits/master) stammt vom 30. Dezember 2026.",
          "Modelltypen: Übersetzung, Spracherkennung mit Whisper, Textgenerierung und Text-Encoder.",
          "Kleinere Modelle: 8-Bit-, 16-Bit- und 4-Bit-AWQ-Gewichte werden unterstützt.",
          "Preis: kostenlos, MIT-Lizenz."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht von PromptQuorum praktisch getestet. Grundlage sind die offizielle Dokumentation und das Repository, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von CTranslate2",
        content: "**Prüfen Sie, welches Gerät Ihr Code wirklich nutzt und ob Ihr Modell unterstützt wird.**",
        items: [
          "Mac: Das [README](https://github.com/OpenNMT/CTranslate2#readme) nennt das Apple-Metal-Backend experimentell; Sie wählen es mit `device=\"mps\"`, `auto` bleibt auf der CPU.",
          "NVIDIA: Die [Installationsanleitung im Repository](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md) verlangt CUDA 12.x und hält cuDNN für unnötig; die [Dokumentationsseite](https://opennmt.net/CTranslate2/installation.html) nannte beim Lesen noch cuDNN 8 für Sprachmodelle.",
          "Jetson: Die fertigen ARM-Pakete auf PyPI nutzen nur die CPU, für die GPU müssen Sie selbst kompilieren.",
          "CUDA 13: Die Unterstützung ist ein [offener Wunsch](https://github.com/OpenNMT/CTranslate2/issues/1933).",
          "Ein API-Server ist nicht enthalten. Das README verweist auf ein [separates Webserver-Projekt](https://github.com/jordimas/ctranslate2-web-server) mit OpenAI-kompatibler API."
        ],
        note: "Gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is-ctranslate2",
        title: "Was ist CTranslate2?",
        content: [
          "**CTranslate2 ist eine eigene Laufzeit für Transformer-Modelle, die mit Gewichtsquantisierung, Layer-Fusion und Batch-Umsortierung Speicher und Zeit spart.** Das Copyright liegt bei SYSTRAN und den OpenNMT-Autoren.",
          "Abgedeckt sind Encoder-Decoder-Modelle wie NLLB, T5 und Whisper, Textgeneratoren wie Llama, Mistral, Gemma und Qwen sowie Encoder wie BERT. Sprachsynthese gilt als experimentell. Auch Werkzeuge wie [faster-whisper](/de/power-local-llm/faster-whisper-review) bauen darauf auf. Die README führt außerdem das Modell Silero VAD v6 zur Sprachaktivitätserkennung auf."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Ein pip-Befehl installiert das Python-Paket unter Linux, macOS und Windows.**"
        ],
        columns: [
          "Option",
          "So geht es"
        ],
        rows: [
          {
            Option: "Python",
            "So geht es": "`pip install ctranslate2`"
          },
          {
            Option: "Docker",
            "So geht es": "[Images in der GitHub-Registry](https://github.com/OpenNMT/CTranslate2/pkgs/container/ctranslate2)"
          },
          {
            Option: "AMD-GPU",
            "So geht es": "[ROCm-Pakete auf der Release-Seite](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)"
          },
          {
            Option: "Website",
            "So geht es": "[opennmt.net/CTranslate2](https://opennmt.net/CTranslate2)"
          },
          {
            Option: "Quellcode",
            "So geht es": "[OpenNMT/CTranslate2](https://github.com/OpenNMT/CTranslate2)"
          },
          {
            Option: "Preis",
            "So geht es": "Kostenlos, MIT"
          }
        ],
        note: "Ein Terminal und eine Programmierumgebung sind nötig. Eine Datenschutzerklärung wurde auf der Dokumentationsseite nicht gefunden."
      },
      requirements: {
        id: "requirements",
        title: "Anforderungen",
        itemHeadings: true,
        content: [
          "**Für die CPU genügt wenig; jeder GPU-Weg hat zusätzliche Bedingungen.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "Python",
            "Laut Quellen": "3.9 oder neuer"
          },
          {
            Punkt: "Prozessor",
            "Laut Quellen": "x86-64 mit SSE 4.1 oder ARM64"
          },
          {
            Punkt: "NVIDIA-GPU",
            "Laut Quellen": "Compute Capability ab 3.5, CUDA 12.x"
          },
          {
            Punkt: "AMD-GPU",
            "Laut Quellen": "RDNA 2 oder RDNA 3 (RX 6000 / 7000)"
          },
          {
            Punkt: "Apple-GPU",
            "Laut Quellen": "Apple Silicon, ab macOS 11, experimentell"
          }
        ],
        note: "Das gilt für die fertigen Pakete; siehe [Hardwareseite](https://opennmt.net/CTranslate2/hardware_support.html). Der Speicherbedarf hängt vom Modell ab."
      },
      setup: {
        id: "setup",
        title: "CTranslate2 einrichten",
        content: [
          "**Paket installieren, Modell einmal konvertieren, dann den konvertierten Ordner laden.**"
        ],
        numberedItems: [
          "Installieren Sie die Bibliothek und die Voraussetzungen des Konverters: `pip install ctranslate2 \"transformers[torch]\" sentencepiece`.",
          "Konvertieren Sie ein Modell, zum Beispiel den OPUS-MT-Übersetzer Englisch–Deutsch: `ct2-transformers-converter --model Helsinki-NLP/opus-mt-en-de --output_dir opus-mt-en-de`.",
          "Laden Sie den konvertierten Ordner in Python: `translator = ctranslate2.Translator(\"opus-mt-en-de\", device=\"cpu\")`.",
          "Zerlegen Sie den Text mit dem Hugging-Face-Tokenizer des Modells in Tokens, rufen Sie `translate_batch` auf und dekodieren Sie die Ausgabe ([Transformers-Anleitung](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Beispiele für die Nutzung",
        items: [
          "**Übersetzung.** `translator.translate_batch([tokens])` liefert die übersetzten Tokens; die Tokenisierung läuft außerhalb der Bibliothek ([Quickstart](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)).",
          "**Textgenerierung.** `ctranslate2.Generator(model_dir).generate_batch([start_tokens])`.",
          "**NVIDIA- oder AMD-GPU.** Übergeben Sie `device=\"cuda\"`; ROCm-Wheels verwenden denselben Namen.",
          "**CPU-Threads.** `intra_threads` legt die Threads pro Batch fest (Standard 4), `inter_threads` die Zahl paralleler Worker ([Anleitung zur Parallelisierung](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md))."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Welche Modelle lokal laufen",
        content: [
          "**Unterstützte Modelle laufen nach der Konvertierung vollständig auf Ihrem Rechner.**"
        ],
        items: [
          "Übersetzung: NLLB, M2M-100, OPUS-MT, MarianMT, T5 und BART.",
          "Textgenerierung: die Familien Llama, Mistral, Gemma, Qwen und Phi.",
          "Sprache: Whisper, etwa `openai/whisper-tiny` als kleinstes Beispiel der Anleitung.",
          "Größe: Die [Beispieltabelle](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quantization.md) des Projekts zeigt, dass ein Basis-Transformer von 364 MB in float32 auf 100 MB in int8 schrumpft.",
          "Die Modelllizenzen sind von der Lizenz der Engine getrennt."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Die folgenden Funktionen sind vom Projekt dokumentiert.**"
        ],
        items: [
          "Quantisierung bei der Konvertierung oder beim Laden des Modells.",
          "Automatische Wahl von CPU-Befehlssatz und Rechen-Backend auf x86-64.",
          "Parallele Batches über CPU-Kerne oder mehrere GPUs.",
          "Tensor-Parallelismus, um ein großes Modell per Open MPI auf mehrere GPUs zu verteilen.",
          "Konverter für Transformers, Fairseq, Marian, OPUS-MT, OpenNMT-py, OpenNMT-tf und Eole."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "CTranslate2 läuft in Ihrem eigenen Prozess und arbeitet mit einem Modellordner auf Ihrer Festplatte. Die Konverter können Modelle vom Hugging Face Hub laden; dafür ist eine Netzwerkverbindung nötig.",
          "README und Installationsanleitung beschreiben keine Telemetrie. Das ist keine Prüfung des Codes."
        ],
        callouts: [
          {
            type: "note",
            text: "Modelllizenzen sind von der MIT-Lizenz der Engine getrennt. Prüfen Sie die Lizenz jedes konvertierten Modells."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es passt",
        items: [
          "Entwickler, die Übersetzung oder Transkription in Python- oder C++-Anwendungen einbauen.",
          "Teams, die den Speicherbedarf auf CPU-Servern mit 8-Bit-Gewichten senken müssen.",
          "Alle, die ein unterstütztes Modell haben und Threads und Batches selbst steuern wollen."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Grenzen und offene Punkte",
        items: [
          "Sie wollen ein fertiges Chatfenster: Dies ist eine Bibliothek.",
          "Ihre Modellarchitektur steht nicht auf der Liste; laut [FAQ](https://opennmt.net/CTranslate2/faq.html) wird der Rechengraph im Code nachgebaut, nicht unterstützte Bauarten lassen sich nicht konvertieren.",
          "Sie verlassen sich auf die Benchmarks: Die README-Tabelle wurde mit Version 3.6.0 gemessen, die Aktualisierung steht auf der Roadmap.",
          "Geplante Änderungen: Die [Roadmap zu 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219) schlägt vor, AVX und SSE4.1 zu streichen und die Apple-GPU automatisch zu wählen. Das sind Pläne, nicht der heutige Stand."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Erwarten, dass `auto` die Mac-GPU nutzt.** Auf Apple Silicon wählt es die CPU.",
          "**Klartext übergeben.** Die Bibliothek arbeitet mit Tokens; Tokenisieren und Zurückwandeln übernehmen Sie selbst ([Quickstart](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)).",
          "**Fehlende Spezial-Tokens.** Ohne den Hugging-Face-Tokenizer müssen Sie die Endtokens ergänzen, die ein Transformers-Modell erwartet ([Anleitung](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)).",
          "**Fehlende Laufzeit unter Windows.** Die Visual-C++-Laufzeit ist erforderlich ([Installationsanleitung](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativen",
        itemHeadings: true,
        columns: [
          "App",
          "Schwerpunkt",
          "Lizenz",
          "Hauptunterschied"
        ],
        rows: [
          {
            App: "[OpenVINO](/de/power-local-llm/openvino-review)",
            Schwerpunkt: "Intel-CPUs, GPUs und NPUs",
            Lizenz: "Apache-2.0",
            Hauptunterschied: "Toolkit für viele Modelltypen"
          },
          {
            App: "[LMDeploy](/de/power-local-llm/lmdeploy-review)",
            Schwerpunkt: "Linux mit CUDA",
            Lizenz: "Apache-2.0",
            Hauptunterschied: "Toolkit zum Bereitstellen von LLMs"
          },
          {
            App: "[candle-vllm](/de/power-local-llm/candle-vllm-review)",
            Schwerpunkt: "CUDA oder Apple Metal",
            Lizenz: "MIT",
            Hauptunterschied: "OpenAI-kompatibler Server"
          }
        ],
        note: "CTranslate2 passt, wenn Übersetzungs- oder Whisper-Modelle zählen und Sie wenige Abhängigkeiten wollen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Kann CTranslate2 GGUF-Dateien ausführen?",
            a: "Dokumentiert ist die Konvertierung aus den genannten Frameworks; GGUF gehört nicht zu den Konvertern."
          },
          {
            q: "Funktionieren alte konvertierte Modelle weiter?",
            a: "Das Projekt sichert Abwärtskompatibilität zu. Ein mit neuerer Version konvertiertes Modell lädt in einer älteren eventuell nicht."
          },
          {
            q: "Gibt es eine offizielle Web-API?",
            a: "Nicht in der Bibliothek selbst. Die Dokumentation nennt den REST-Server von OpenNMT-py, das README ein separates Serverprojekt."
          },
          {
            q: "Verschlechtert int8 die Qualität?",
            a: "Laut Projekt geht durch Quantisierung wenig bis keine Genauigkeit verloren."
          },
          {
            q: "Funktioniert CTranslate2 mit CUDA 13?",
            a: "Die fertigen Pakete nutzen CUDA 12.x. Die Unterstützung für CUDA 13 ist eine [offene Anfrage](https://github.com/OpenNMT/CTranslate2/issues/1933); die [Roadmap für 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219) plant Builds aus dem Quellcode mit CUDA 13, während die offiziellen Wheels bei CUDA 12.8 bleiben."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "CTranslate2 eignet sich für Entwickler, die ein unterstütztes Transformer-Modell speichersparend in eigener Software betreiben wollen. Setzen Sie am Mac das Gerät ausdrücklich und prüfen Sie bei NVIDIA die CUDA-Version. Wer direkt einen Server oder eine Chat-App sucht, nimmt etwas anderes."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[CTranslate2-Dokumentation](https://opennmt.net/CTranslate2)",
          "[Installationsseite](https://opennmt.net/CTranslate2/installation.html)",
          "[Seite zur Hardwareunterstützung](https://opennmt.net/CTranslate2/hardware_support.html)",
          "[Seite zur Quantisierung](https://opennmt.net/CTranslate2/quantization.html)",
          "[README auf GitHub](https://github.com/OpenNMT/CTranslate2#readme)",
          "[Installationsanleitung im Repository](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md)",
          "[Release 4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)",
          "[Roadmap zu Version 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219)",
          "[Anfrage zu CUDA 13](https://github.com/OpenNMT/CTranslate2/issues/1933)",
          "[Transformers-Anleitung](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)",
          "[Quickstart](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)",
          "[Anleitung zur Parallelisierung](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md)",
          "[faster-whisper](https://github.com/SYSTRAN/faster-whisper)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[faster-whisper Review](/de/power-local-llm/faster-whisper-review) — Spracherkennung auf Basis von CTranslate2.",
          "[Argos Translate Review](/de/power-local-llm/argos-translate-review) — Offline-Übersetzung.",
          "[OpenVINO Review](/de/power-local-llm/openvino-review) — Toolkit von Intel.",
          "[Verzeichnis für lokale KI-Apps](/de/directory) — alle Werkzeuge an einem Ort."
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
    theme: "Overview & Reference",
    title: "CTranslate2 Avis : le moteur derrière faster-whisper",
    seoTitle: "CTranslate2 Avis : le moteur derrière faster-whisper",
    intro: "CTranslate2 est une bibliothèque C++ et Python sous licence MIT qui exécute des modèles Transformer sur votre propre CPU ou GPU, maintenue dans le projet OpenNMT. C’est un moteur d’inférence pour les développeurs. Cet avis couvre l’installation, le matériel, les modèles locaux, l’utilisation, les erreurs courantes et les alternatives.",
    metaDescription: "CTranslate2 est le moteur MIT derrière faster-whisper. Il exécute des modèles Transformer convertis sur CPU ou GPU. Installation, matériel, erreurs.",
    twitterDescription: "Avis CTranslate2 : le moteur MIT gratuit derrière faster-whisper, avec installation, matériel requis, modèles locaux et erreurs courantes.",
    audience: "Développeurs qui veulent intégrer des modèles de traduction, de transcription ou de langage dans leur programme et connaître d'abord les limites matérielles.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CTranslate2 review",
    targetKeywords: [
      "avis ctranslate2",
      "ctranslate2",
      "installer ctranslate2",
      "ctranslate2 apple silicon",
      "ctranslate2 cuda",
      "quantification ctranslate2",
      "opennmt ctranslate2"
    ],
    current_models_mentioned: [
      "Whisper",
      "NLLB",
      "Llama",
      "Qwen",
      "Gemma",
      "Mistral"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD ROCm",
      "Apple Silicon",
      "x86-64",
      "AArch64"
    ],
    leadAnswerBlock: "**CTranslate2 est le moteur gratuit derrière faster-whisper : il exécute des modèles Transformer convertis sur votre propre CPU ou GPU, avec des poids quantifiés jusqu’à 4 bits sur les GPU compatibles.** Il traite aussi des modèles de traduction comme NLLB et des générateurs de texte comme Llama. Sur Mac, indiquez `device=\"mps\"` pour utiliser le GPU Apple (expérimental).",
    quickAnswerTop: {
      fr: {
        question: "Qu’est-ce que CTranslate2 ?",
        answer: "Un moteur d’inférence C++ et Python gratuit, sous licence MIT, pour les modèles Transformer, et le moteur derrière faster-whisper. Vous convertissez un modèle une fois, puis l’appelez depuis votre programme sur CPU ou GPU.",
        bullets: [
          "Traduction, reconnaissance vocale Whisper, génération de texte et encodeurs.",
          "Les paquets prêts à l’emploi exigent CUDA 12.x pour les GPU NVIDIA.",
          "Les paquets pour GPU AMD se téléchargent à part sur GitHub."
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
        label: "Avant d'installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce que CTranslate2 ?",
        anchor: "what-is-ctranslate2"
      },
      {
        label: "Obtenir",
        anchor: "get-it"
      },
      {
        label: "Prérequis",
        anchor: "requirements"
      },
      {
        label: "Installer et configurer CTranslate2",
        anchor: "setup"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Les modèles exécutables en local",
        anchor: "local-models"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "À qui il convient",
        anchor: "who-should-use"
      },
      {
        label: "Limites et points ouverts",
        anchor: "who-should-not-use"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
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
            text: "CTranslate2 est une bibliothèque qui, selon le projet, exécute un modèle d'IA converti plus vite et avec moins de mémoire qu'un framework d'entraînement généraliste."
          },
          {
            type: "plain-terms",
            text: "Vous l'ajoutez à votre programme ; il n'y a pas de fenêtre de saisie."
          }
        ],
        items: [
          "Version : la [4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5) du 24 décembre 2026 ; le [dernier commit](https://github.com/OpenNMT/CTranslate2/commits/master) date du 30 décembre 2026.",
          "Types de modèles : traduction, reconnaissance vocale avec Whisper, génération de texte et encodeurs.",
          "Modèles plus légers : poids en 8 bits, 16 bits et AWQ 4 bits.",
          "Prix : gratuit, licence MIT."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé en pratique par PromptQuorum. Fondé sur la documentation officielle et le dépôt, consultés le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer CTranslate2",
        content: "**Vérifiez quel matériel votre code utilisera réellement et si votre modèle est pris en charge.**",
        items: [
          "Mac : le [README](https://github.com/OpenNMT/CTranslate2#readme) qualifie le backend Apple Metal d'expérimental ; il se choisit avec `device=\"mps\"`, tandis que `auto` reste sur le CPU.",
          "NVIDIA : le [guide d'installation du dépôt](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md) demande CUDA 12.x et juge cuDNN inutile ; le [site de documentation](https://opennmt.net/CTranslate2/installation.html) mentionnait encore cuDNN 8 pour les modèles vocaux lors de la lecture.",
          "Jetson : les paquets ARM de PyPI fonctionnent sur CPU seulement ; pour le GPU, il faut compiler.",
          "CUDA 13 : la prise en charge est une [demande ouverte](https://github.com/OpenNMT/CTranslate2/issues/1933).",
          "Aucun serveur d'API intégré. Le README renvoie vers un [projet de serveur web séparé](https://github.com/jordimas/ctranslate2-web-server) avec une API compatible OpenAI."
        ],
        note: "Consulté le 1er janvier 2027."
      },
      overview: {
        id: "what-is-ctranslate2",
        title: "Qu'est-ce que CTranslate2 ?",
        content: [
          "**CTranslate2 est un moteur d'exécution dédié aux modèles Transformer qui utilise la quantification, la fusion de couches et le réordonnancement des lots pour économiser mémoire et temps.** Le copyright appartient à SYSTRAN et aux auteurs d'OpenNMT.",
          "Il couvre des modèles encodeur-décodeur comme NLLB, T5 et Whisper, des générateurs comme Llama, Mistral, Gemma et Qwen, et des encodeurs comme BERT. La synthèse vocale est marquée expérimentale. Des outils tels que [faster-whisper](/fr/power-local-llm/faster-whisper-review) reposent dessus. Le README cite aussi le modèle de détection d’activité vocale Silero VAD v6."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir",
        content: [
          "**Une commande pip installe le paquet Python sous Linux, macOS et Windows.**"
        ],
        columns: [
          "Option",
          "Comment l'obtenir"
        ],
        rows: [
          {
            Option: "Python",
            "Comment l'obtenir": "`pip install ctranslate2`"
          },
          {
            Option: "Docker",
            "Comment l'obtenir": "[Images sur le registre GitHub](https://github.com/OpenNMT/CTranslate2/pkgs/container/ctranslate2)"
          },
          {
            Option: "GPU AMD",
            "Comment l'obtenir": "[Paquets ROCm sur la page de release](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)"
          },
          {
            Option: "Site",
            "Comment l'obtenir": "[opennmt.net/CTranslate2](https://opennmt.net/CTranslate2)"
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[OpenNMT/CTranslate2](https://github.com/OpenNMT/CTranslate2)"
          },
          {
            Option: "Prix",
            "Comment l'obtenir": "Gratuit, MIT"
          }
        ],
        note: "Un terminal et un environnement de développement sont nécessaires. Aucune politique de confidentialité n'a été trouvée sur le site de documentation."
      },
      requirements: {
        id: "requirements",
        title: "Prérequis",
        itemHeadings: true,
        content: [
          "**La voie CPU demande peu ; chaque voie GPU ajoute ses conditions.**"
        ],
        columns: [
          "Élément",
          "Selon les sources"
        ],
        rows: [
          {
            "Élément": "Python",
            "Selon les sources": "3.9 ou plus récent"
          },
          {
            "Élément": "Processeur",
            "Selon les sources": "x86-64 avec SSE 4.1, ou ARM64"
          },
          {
            "Élément": "GPU NVIDIA",
            "Selon les sources": "Compute capability 3.5+, CUDA 12.x"
          },
          {
            "Élément": "GPU AMD",
            "Selon les sources": "RDNA 2 ou RDNA 3 (RX 6000 / 7000)"
          },
          {
            "Élément": "GPU Apple",
            "Selon les sources": "Apple Silicon, macOS 11+, expérimental"
          }
        ],
        note: "Cela vaut pour les paquets précompilés ; voir la [page matériel](https://opennmt.net/CTranslate2/hardware_support.html). La mémoire requise dépend du modèle."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer CTranslate2",
        content: [
          "**Installez le paquet, convertissez un modèle une fois, puis chargez le dossier converti.**"
        ],
        numberedItems: [
          "Installez la bibliothèque et les dépendances du convertisseur : `pip install ctranslate2 \"transformers[torch]\" sentencepiece`.",
          "Convertissez un modèle, par exemple le traducteur OPUS-MT anglais–allemand : `ct2-transformers-converter --model Helsinki-NLP/opus-mt-en-de --output_dir opus-mt-en-de`.",
          "Chargez le dossier converti en Python : `translator = ctranslate2.Translator(\"opus-mt-en-de\", device=\"cpu\")`.",
          "Découpez le texte en tokens avec le tokenizer Hugging Face du modèle, appelez `translate_batch`, puis décodez la sortie ([guide Transformers](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Traduction.** `translator.translate_batch([tokens])` renvoie les tokens traduits ; la tokenisation se fait hors de la bibliothèque ([démarrage rapide](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)).",
          "**Génération de texte.** `ctranslate2.Generator(model_dir).generate_batch([start_tokens])`.",
          "**GPU NVIDIA ou AMD.** Passez `device=\"cuda\"` ; les wheels ROCm utilisent le même nom.",
          "**Threads CPU.** `intra_threads` fixe les threads par lot (4 par défaut), `inter_threads` le nombre de workers parallèles ([guide du parallélisme](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md))."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Les modèles exécutables en local",
        content: [
          "**Les modèles pris en charge tournent entièrement sur votre machine après conversion.**"
        ],
        items: [
          "Traduction : NLLB, M2M-100, OPUS-MT, MarianMT, T5 et BART.",
          "Génération de texte : familles Llama, Mistral, Gemma, Qwen et Phi.",
          "Voix : Whisper, par exemple `openai/whisper-tiny`, le plus petit exemple du guide.",
          "Taille : le [tableau d’exemple](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quantization.md) du projet montre un Transformer de base passant de 364 Mo en float32 à 100 Mo en int8.",
          "Les licences des modèles sont distinctes de celle du moteur."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Voici les fonctions documentées par le projet.**"
        ],
        items: [
          "Quantification à la conversion ou au chargement du modèle.",
          "Choix automatique du jeu d'instructions CPU et du backend de calcul en x86-64.",
          "Lots traités en parallèle sur les cœurs CPU ou plusieurs GPU.",
          "Parallélisme de tenseurs pour répartir un grand modèle sur plusieurs GPU, avec Open MPI.",
          "Convertisseurs pour Transformers, Fairseq, Marian, OPUS-MT, OpenNMT-py, OpenNMT-tf et Eole."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "CTranslate2 s'exécute dans votre propre processus et lit un dossier de modèle sur votre disque. Les convertisseurs peuvent télécharger un modèle depuis le Hugging Face Hub, ce qui demande une connexion.",
          "Le README et le guide d’installation ne décrivent aucune télémétrie. Ce n’est pas un audit du code."
        ],
        callouts: [
          {
            type: "note",
            text: "Les licences des modèles sont distinctes de la licence MIT du moteur. Vérifiez celle de chaque modèle converti."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il convient",
        items: [
          "Développeurs qui intègrent traduction ou transcription dans une application Python ou C++.",
          "Équipes qui doivent réduire la mémoire sur des serveurs CPU avec des poids 8 bits.",
          "Ceux qui disposent d'un modèle pris en charge et veulent régler threads et lots."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites et points ouverts",
        items: [
          "Vous voulez une fenêtre de discussion prête à l'emploi : c'est une bibliothèque.",
          "Votre architecture ne figure pas dans la liste ; la [FAQ](https://opennmt.net/CTranslate2/faq.html) explique que le graphe est redéfini dans le code, les modèles non pris en charge ne se convertissent donc pas.",
          "Vous comptez sur les benchmarks : le tableau du README a été mesuré avec la version 3.6.0, et sa mise à jour figure sur la feuille de route.",
          "Changements prévus : la [feuille de route 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219) propose d'abandonner AVX et SSE4.1 et de choisir automatiquement le GPU Apple. Ce sont des projets, pas le comportement actuel."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Croire que `auto` utilise le GPU du Mac.** Sur Apple Silicon, il choisit le CPU.",
          "**Transmettre du texte brut.** La bibliothèque travaille sur des tokens : tokenisez et détokenisez vous-même ([démarrage rapide](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)).",
          "**Oublier les tokens spéciaux.** Sans le tokenizer Hugging Face, ajoutez les tokens de fin attendus par un modèle Transformers ([guide](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)).",
          "**Oublier l’environnement d’exécution sous Windows.** Le runtime Visual C++ est requis ([guide d’installation](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternatives",
        itemHeadings: true,
        columns: [
          "Outil",
          "Orientation",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Outil: "[OpenVINO](/fr/power-local-llm/openvino-review)",
            Orientation: "CPU, GPU et NPU Intel",
            Licence: "Apache-2.0",
            "Différence principale": "Boîte à outils pour de nombreux modèles"
          },
          {
            Outil: "[LMDeploy](/fr/power-local-llm/lmdeploy-review)",
            Orientation: "Linux avec CUDA",
            Licence: "Apache-2.0",
            "Différence principale": "Boîte à outils de service LLM"
          },
          {
            Outil: "[candle-vllm](/fr/power-local-llm/candle-vllm-review)",
            Orientation: "CUDA ou Apple Metal",
            Licence: "MIT",
            "Différence principale": "Serveur compatible OpenAI"
          }
        ],
        note: "Choisissez CTranslate2 si les modèles de traduction ou Whisper comptent et si vous voulez peu de dépendances."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "CTranslate2 lit-il les fichiers GGUF ?",
            a: "La voie documentée est la conversion depuis les frameworks cités ; GGUF ne fait pas partie des convertisseurs."
          },
          {
            q: "Les anciens modèles convertis restent-ils utilisables ?",
            a: "Le projet annonce la rétrocompatibilité. Un modèle converti avec une version plus récente peut ne pas se charger dans une plus ancienne."
          },
          {
            q: "Existe-t-il une API web officielle ?",
            a: "Pas dans la bibliothèque. La documentation cite le serveur REST d'OpenNMT-py et le README un projet de serveur séparé."
          },
          {
            q: "La précision int8 dégrade-t-elle la qualité ?",
            a: "Selon le projet, la quantification fait perdre peu ou pas de précision."
          },
          {
            q: "CTranslate2 fonctionne-t-il avec CUDA 13 ?",
            a: "Les paquets prêts à l’emploi utilisent CUDA 12.x. La prise en charge de CUDA 13 est une [demande ouverte](https://github.com/OpenNMT/CTranslate2/issues/1933) ; la [feuille de route 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219) prévoit la compilation depuis les sources avec CUDA 13, les wheels officielles restant sur CUDA 12.8."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "CTranslate2 convient aux développeurs qui veulent exécuter un modèle Transformer pris en charge dans leur logiciel avec peu de mémoire. Sur Mac, désignez explicitement le matériel ; sur NVIDIA, vérifiez la version de CUDA. Pour un serveur ou une application de discussion clé en main, prenez autre chose."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Documentation CTranslate2](https://opennmt.net/CTranslate2)",
          "[Page d'installation](https://opennmt.net/CTranslate2/installation.html)",
          "[Page sur le matériel](https://opennmt.net/CTranslate2/hardware_support.html)",
          "[Page sur la quantification](https://opennmt.net/CTranslate2/quantization.html)",
          "[README sur GitHub](https://github.com/OpenNMT/CTranslate2#readme)",
          "[Guide d'installation du dépôt](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md)",
          "[Release 4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)",
          "[Feuille de route 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219)",
          "[Demande CUDA 13](https://github.com/OpenNMT/CTranslate2/issues/1933)",
          "[Guide Transformers](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)",
          "[Démarrage rapide](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)",
          "[Guide du parallélisme](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md)",
          "[faster-whisper](https://github.com/SYSTRAN/faster-whisper)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis faster-whisper](/fr/power-local-llm/faster-whisper-review) — reconnaissance vocale basée sur CTranslate2.",
          "[Avis Argos Translate](/fr/power-local-llm/argos-translate-review) — traduction hors ligne.",
          "[Avis OpenVINO](/fr/power-local-llm/openvino-review) — boîte à outils Intel.",
          "[Annuaire des applications d'IA locale](/fr/directory) — tous les outils réunis."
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
    theme: "Overview & Reference",
    title: "CTranslate2 Reseña: el motor detrás de faster-whisper",
    seoTitle: "CTranslate2 Reseña: el motor detrás de faster-whisper",
    intro: "CTranslate2 es una biblioteca C++ y Python con licencia MIT que ejecuta modelos Transformer en tu propia CPU o GPU, mantenida dentro del proyecto OpenNMT. Es un motor de inferencia para desarrolladores. Esta reseña cubre instalación, hardware, modelos locales, uso, errores comunes y alternativas.",
    metaDescription: "CTranslate2 es el motor MIT gratuito detrás de faster-whisper. Ejecuta modelos Transformer convertidos en CPU o GPU. Instalación, hardware y errores.",
    twitterDescription: "Reseña de CTranslate2: el motor MIT gratuito detrás de faster-whisper, con instalación, hardware, modelos locales y errores comunes.",
    audience: "Desarrolladores que quieren integrar modelos de traducción, transcripción o lenguaje en su programa y conocer antes los límites de hardware.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CTranslate2 review",
    targetKeywords: [
      "ctranslate2 análisis",
      "ctranslate2",
      "instalar ctranslate2",
      "ctranslate2 apple silicon",
      "ctranslate2 cuda",
      "cuantización ctranslate2",
      "opennmt ctranslate2"
    ],
    current_models_mentioned: [
      "Whisper",
      "NLLB",
      "Llama",
      "Qwen",
      "Gemma",
      "Mistral"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD ROCm",
      "Apple Silicon",
      "x86-64",
      "AArch64"
    ],
    leadAnswerBlock: "**CTranslate2 es el motor gratuito detrás de faster-whisper: ejecuta modelos Transformer convertidos en tu propia CPU o GPU, con pesos cuantizados de hasta 4 bits en las GPU compatibles.** También maneja modelos de traducción como NLLB y generadores de texto como Llama. En un Mac, indica `device=\"mps\"` para usar la GPU de Apple (experimental).",
    quickAnswerTop: {
      es: {
        question: "¿Qué es CTranslate2?",
        answer: "Un motor de inferencia en C++ y Python, gratuito y con licencia MIT, para modelos Transformer, y el motor detrás de faster-whisper. Conviertes un modelo una vez y luego lo llamas desde tu programa en CPU o GPU.",
        bullets: [
          "Traducción, reconocimiento de voz con Whisper, generación de texto y codificadores.",
          "Los paquetes listos necesitan CUDA 12.x para GPU NVIDIA.",
          "Los paquetes para GPU AMD se descargan aparte en GitHub."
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
        label: "¿Qué es CTranslate2?",
        anchor: "what-is-ctranslate2"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo configurar CTranslate2",
        anchor: "setup"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Qué modelos funcionan en local",
        anchor: "local-models"
      },
      {
        label: "Funciones",
        anchor: "key-features"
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
        label: "Límites y puntos abiertos",
        anchor: "who-should-not-use"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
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
            text: "CTranslate2 es una biblioteca que, según el proyecto, ejecuta un modelo de IA convertido más rápido y con menos memoria que un framework de entrenamiento general."
          },
          {
            type: "plain-terms",
            text: "Se añade a tu propio programa; no hay una ventana donde escribir."
          }
        ],
        items: [
          "Versión: la [4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5) del 24 de diciembre de 2026; el [último commit](https://github.com/OpenNMT/CTranslate2/commits/master) es del 30 de diciembre de 2026.",
          "Tipos de modelo: traducción, reconocimiento de voz con Whisper, generación de texto y codificadores.",
          "Modelos más ligeros: pesos de 8 bits, 16 bits y AWQ de 4 bits.",
          "Precio: gratis, licencia MIT."
        ],
        callouts: [
          {
            type: "note",
            text: "No probado en la práctica por PromptQuorum. Basado en la documentación oficial y el repositorio, consultados el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar CTranslate2",
        content: "**Comprueba qué dispositivo usará de verdad tu código y si tu modelo está admitido.**",
        items: [
          "Mac: el [README](https://github.com/OpenNMT/CTranslate2#readme) califica de experimental el backend Apple Metal; se elige con `device=\"mps\"`, mientras que `auto` se queda en la CPU.",
          "NVIDIA: la [guía de instalación del repositorio](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md) pide CUDA 12.x y dice que cuDNN no hace falta; el [sitio de documentación](https://opennmt.net/CTranslate2/installation.html) aún mencionaba cuDNN 8 para modelos de voz al leerlo.",
          "Jetson: los paquetes ARM de PyPI solo usan la CPU; para la GPU hay que compilar.",
          "CUDA 13: el soporte es una [petición abierta](https://github.com/OpenNMT/CTranslate2/issues/1933).",
          "No incluye servidor de API. El README remite a un [proyecto de servidor web aparte](https://github.com/jordimas/ctranslate2-web-server) con API compatible con OpenAI."
        ],
        note: "Consultado el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-ctranslate2",
        title: "¿Qué es CTranslate2?",
        content: [
          "**CTranslate2 es un motor propio para modelos Transformer que usa cuantización de pesos, fusión de capas y reordenación de lotes para ahorrar memoria y tiempo.** El copyright es de SYSTRAN y los autores de OpenNMT.",
          "Cubre modelos codificador-decodificador como NLLB, T5 y Whisper, generadores como Llama, Mistral, Gemma y Qwen, y codificadores como BERT. La síntesis de voz figura como experimental. Herramientas como [faster-whisper](/es/power-local-llm/faster-whisper-review) se apoyan en él. El README también incluye el modelo de detección de actividad de voz Silero VAD v6."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Un comando pip instala el paquete de Python en Linux, macOS y Windows.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Python",
            "Cómo conseguirlo": "`pip install ctranslate2`"
          },
          {
            "Opción": "Docker",
            "Cómo conseguirlo": "[Imágenes en el registro de GitHub](https://github.com/OpenNMT/CTranslate2/pkgs/container/ctranslate2)"
          },
          {
            "Opción": "GPU AMD",
            "Cómo conseguirlo": "[Paquetes ROCm en la página de la versión](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)"
          },
          {
            "Opción": "Web",
            "Cómo conseguirlo": "[opennmt.net/CTranslate2](https://opennmt.net/CTranslate2)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[OpenNMT/CTranslate2](https://github.com/OpenNMT/CTranslate2)"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Gratis, MIT"
          }
        ],
        note: "Hacen falta un terminal y un entorno de programación. No se encontró política de privacidad en el sitio de documentación."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        itemHeadings: true,
        content: [
          "**La vía por CPU pide poco; cada vía por GPU añade condiciones.**"
        ],
        columns: [
          "Aspecto",
          "Según las fuentes"
        ],
        rows: [
          {
            Aspecto: "Python",
            "Según las fuentes": "3.9 o superior"
          },
          {
            Aspecto: "Procesador",
            "Según las fuentes": "x86-64 con SSE 4.1, o ARM64"
          },
          {
            Aspecto: "GPU NVIDIA",
            "Según las fuentes": "Compute capability 3.5+, CUDA 12.x"
          },
          {
            Aspecto: "GPU AMD",
            "Según las fuentes": "RDNA 2 o RDNA 3 (RX 6000 / 7000)"
          },
          {
            Aspecto: "GPU Apple",
            "Según las fuentes": "Apple Silicon, macOS 11+, experimental"
          }
        ],
        note: "Vale para los paquetes precompilados; consulta la [página de hardware](https://opennmt.net/CTranslate2/hardware_support.html). La memoria depende del modelo."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar CTranslate2",
        content: [
          "**Instala el paquete, convierte un modelo una vez y carga la carpeta convertida.**"
        ],
        numberedItems: [
          "Instala la biblioteca y los requisitos del conversor: `pip install ctranslate2 \"transformers[torch]\" sentencepiece`.",
          "Convierte un modelo, por ejemplo el traductor OPUS-MT de inglés a alemán: `ct2-transformers-converter --model Helsinki-NLP/opus-mt-en-de --output_dir opus-mt-en-de`.",
          "Carga la carpeta convertida en Python: `translator = ctranslate2.Translator(\"opus-mt-en-de\", device=\"cpu\")`.",
          "Divide el texto en tokens con el tokenizador de Hugging Face del modelo, llama a `translate_batch` y decodifica la salida ([guía de Transformers](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Traducción.** `translator.translate_batch([tokens])` devuelve los tokens traducidos; la tokenización se hace fuera de la biblioteca ([inicio rápido](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)).",
          "**Generación de texto.** `ctranslate2.Generator(model_dir).generate_batch([start_tokens])`.",
          "**GPU NVIDIA o AMD.** Usa `device=\"cuda\"`; las wheels ROCm emplean el mismo nombre.",
          "**Hilos de CPU.** `intra_threads` fija los hilos por lote (4 por defecto) e `inter_threads` el número de workers en paralelo ([guía de paralelismo](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md))."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Qué modelos funcionan en local",
        content: [
          "**Los modelos compatibles funcionan por completo en tu equipo tras convertirlos.**"
        ],
        items: [
          "Traducción: NLLB, M2M-100, OPUS-MT, MarianMT, T5 y BART.",
          "Generación de texto: familias Llama, Mistral, Gemma, Qwen y Phi.",
          "Voz: Whisper, por ejemplo `openai/whisper-tiny`, el ejemplo más pequeño de la guía.",
          "Tamaño: la [tabla de ejemplo](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quantization.md) del proyecto muestra un Transformer base que pasa de 364 MB en float32 a 100 MB en int8.",
          "Las licencias de los modelos son independientes de la del motor."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Estas son las funciones que documenta el proyecto.**"
        ],
        items: [
          "Cuantización al convertir o al cargar el modelo.",
          "Elección automática de instrucciones de CPU y backend de cálculo en x86-64.",
          "Lotes en paralelo entre núcleos de CPU o varias GPU.",
          "Paralelismo de tensores para repartir un modelo grande entre GPU, con Open MPI.",
          "Conversores para Transformers, Fairseq, Marian, OPUS-MT, OpenNMT-py, OpenNMT-tf y Eole."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "CTranslate2 se ejecuta dentro de tu propio proceso y trabaja con una carpeta de modelo en tu disco. Los conversores pueden descargar un modelo del Hugging Face Hub, y ese paso necesita conexión.",
          "El README y la guía de instalación no describen telemetría. Esto no es una auditoría del código."
        ],
        callouts: [
          {
            type: "note",
            text: "Las licencias de los modelos son independientes de la licencia MIT del motor. Revisa la de cada modelo que conviertas."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "Desarrolladores que integran traducción o transcripción en una aplicación Python o C++.",
          "Equipos que necesitan reducir memoria en servidores de CPU con pesos de 8 bits.",
          "Quien ya tiene un modelo admitido y quiere controlar hilos y lotes."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Límites y puntos abiertos",
        items: [
          "Quieres una ventana de chat lista: esto es una biblioteca.",
          "Tu arquitectura no está en la lista; las [preguntas frecuentes](https://opennmt.net/CTranslate2/faq.html) explican que el grafo se redefine en el código, así que los diseños no admitidos no se convierten.",
          "Te fías de los benchmarks: la tabla del README se midió con la versión 3.6.0 y actualizarla está en la hoja de ruta.",
          "Cambios previstos: la [hoja de ruta 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219) propone quitar AVX y SSE4.1 y elegir la GPU de Apple automáticamente. Son planes, no el comportamiento actual."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Esperar que `auto` use la GPU del Mac.** En Apple Silicon elige la CPU.",
          "**Pasar texto sin procesar.** La biblioteca trabaja con tokens: tokeniza y destokeniza tú ([inicio rápido](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)).",
          "**Omitir tokens especiales.** Sin el tokenizador de Hugging Face, añade los tokens finales que espera un modelo Transformers ([guía](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)).",
          "**Falta el runtime en Windows.** Se necesita el runtime de Visual C++ ([guía de instalación](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativas",
        itemHeadings: true,
        columns: [
          "Herramienta",
          "Enfoque",
          "Licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            Herramienta: "[OpenVINO](/es/power-local-llm/openvino-review)",
            Enfoque: "CPU, GPU y NPU de Intel",
            Licencia: "Apache-2.0",
            "Diferencia principal": "Toolkit para muchos tipos de modelo"
          },
          {
            Herramienta: "[LMDeploy](/es/power-local-llm/lmdeploy-review)",
            Enfoque: "Linux con CUDA",
            Licencia: "Apache-2.0",
            "Diferencia principal": "Toolkit para servir LLM"
          },
          {
            Herramienta: "[candle-vllm](/es/power-local-llm/candle-vllm-review)",
            Enfoque: "CUDA o Apple Metal",
            Licencia: "MIT",
            "Diferencia principal": "Servidor compatible con OpenAI"
          }
        ],
        note: "Elige CTranslate2 si importan los modelos de traducción o Whisper y quieres pocas dependencias."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Puede CTranslate2 ejecutar archivos GGUF?",
            a: "La vía documentada es convertir desde los frameworks citados; GGUF no está entre los conversores."
          },
          {
            q: "¿Siguen funcionando los modelos convertidos antiguos?",
            a: "El proyecto declara compatibilidad hacia atrás. Un modelo convertido con una versión más nueva puede no cargar en una anterior."
          },
          {
            q: "¿Hay una API web oficial?",
            a: "No en la biblioteca. La documentación menciona el servidor REST de OpenNMT-py y el README un proyecto de servidor aparte."
          },
          {
            q: "¿Reduce int8 la calidad?",
            a: "Según el proyecto, la cuantización pierde poca o ninguna precisión."
          },
          {
            q: "¿CTranslate2 funciona con CUDA 13?",
            a: "Los paquetes listos usan CUDA 12.x. El soporte de CUDA 13 es una [petición abierta](https://github.com/OpenNMT/CTranslate2/issues/1933); la [hoja de ruta 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219) prevé compilar desde el código fuente con CUDA 13 mientras las wheels oficiales siguen en CUDA 12.8."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "CTranslate2 encaja con desarrolladores que quieren ejecutar un modelo Transformer admitido dentro de su software con poca memoria. En Mac, indica el dispositivo; en NVIDIA, revisa la versión de CUDA. Si buscas un servidor o una app de chat listos, elige otra cosa."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Documentación de CTranslate2](https://opennmt.net/CTranslate2)",
          "[Página de instalación](https://opennmt.net/CTranslate2/installation.html)",
          "[Página de hardware](https://opennmt.net/CTranslate2/hardware_support.html)",
          "[Página de cuantización](https://opennmt.net/CTranslate2/quantization.html)",
          "[README en GitHub](https://github.com/OpenNMT/CTranslate2#readme)",
          "[Guía de instalación del repositorio](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md)",
          "[Versión 4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)",
          "[Hoja de ruta 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219)",
          "[Petición de CUDA 13](https://github.com/OpenNMT/CTranslate2/issues/1933)",
          "[Guía de Transformers](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)",
          "[Inicio rápido](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)",
          "[Guía de ejecución paralela](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md)",
          "[faster-whisper](https://github.com/SYSTRAN/faster-whisper)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de faster-whisper](/es/power-local-llm/faster-whisper-review) — voz a texto basado en CTranslate2.",
          "[Análisis de Argos Translate](/es/power-local-llm/argos-translate-review) — traducción sin conexión.",
          "[Análisis de OpenVINO](/es/power-local-llm/openvino-review) — toolkit de Intel.",
          "[Directorio de apps de IA local](/es/directory) — todas las herramientas."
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
    theme: "Overview & Reference",
    title: "CTranslate2 Análise: o motor por trás do faster-whisper",
    seoTitle: "CTranslate2 Análise: o motor por trás do faster-whisper",
    intro: "O CTranslate2 é uma biblioteca C++ e Python com licença MIT que roda modelos Transformer na sua própria CPU ou GPU, mantida no projeto OpenNMT. É um motor de inferência para desenvolvedores. Esta análise cobre instalação, hardware, modelos locais, uso, erros comuns e alternativas.",
    metaDescription: "O CTranslate2 é o motor MIT gratuito por trás do faster-whisper. Roda modelos Transformer convertidos em CPU ou GPU. Instalação, hardware e erros comuns.",
    twitterDescription: "Análise do CTranslate2: o motor MIT gratuito por trás do faster-whisper, com instalação, hardware, modelos locais e erros comuns.",
    audience: "Desenvolvedores que querem embutir modelos de tradução, transcrição ou linguagem no próprio programa e conhecer antes os limites de hardware.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CTranslate2 review",
    targetKeywords: [
      "ctranslate2 análise",
      "ctranslate2",
      "instalar ctranslate2",
      "ctranslate2 apple silicon",
      "ctranslate2 cuda",
      "quantização ctranslate2",
      "opennmt ctranslate2"
    ],
    current_models_mentioned: [
      "Whisper",
      "NLLB",
      "Llama",
      "Qwen",
      "Gemma",
      "Mistral"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD ROCm",
      "Apple Silicon",
      "x86-64",
      "AArch64"
    ],
    leadAnswerBlock: "**O CTranslate2 é o motor gratuito por trás do faster-whisper: ele roda modelos Transformer convertidos na sua própria CPU ou GPU, com pesos quantizados de até 4 bits nas GPUs compatíveis.** Também trabalha com modelos de tradução como o NLLB e geradores de texto como o Llama. No Mac, informe `device=\"mps\"` para usar a GPU da Apple (experimental).",
    quickAnswerTop: {
      pt: {
        question: "O que é o CTranslate2?",
        answer: "Um motor de inferência em C++ e Python, gratuito e com licença MIT, para modelos Transformer, e o motor por trás do faster-whisper. Você converte o modelo uma vez e depois o chama no seu programa, em CPU ou GPU.",
        bullets: [
          "Tradução, reconhecimento de fala com Whisper, geração de texto e codificadores.",
          "Os pacotes prontos exigem CUDA 12.x para GPUs NVIDIA.",
          "Os pacotes para GPU AMD são baixados à parte no GitHub."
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
        label: "O que é o CTranslate2?",
        anchor: "what-is-ctranslate2"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como configurar o CTranslate2",
        anchor: "setup"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Quais modelos rodam localmente",
        anchor: "local-models"
      },
      {
        label: "Recursos",
        anchor: "key-features"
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
        label: "Limites e pontos em aberto",
        anchor: "who-should-not-use"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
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
            text: "O CTranslate2 é uma biblioteca que, segundo o projeto, roda um modelo de IA convertido mais rápido e com menos memória que um framework de treinamento geral."
          },
          {
            type: "plain-terms",
            text: "Você o adiciona ao seu programa; não há uma janela para digitar."
          }
        ],
        items: [
          "Versão: a [4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5) de 24 de dezembro de 2026; o [commit mais recente](https://github.com/OpenNMT/CTranslate2/commits/master) é de 30 de dezembro de 2026.",
          "Tipos de modelo: tradução, reconhecimento de fala com Whisper, geração de texto e codificadores.",
          "Modelos menores: pesos de 8 bits, 16 bits e AWQ de 4 bits.",
          "Preço: gratuito, licença MIT."
        ],
        callouts: [
          {
            type: "note",
            text: "Não testado na prática pela PromptQuorum. Baseado na documentação oficial e no repositório, lidos em 1 de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o CTranslate2",
        content: "**Confira qual dispositivo seu código vai usar de fato e se o seu modelo é suportado.**",
        items: [
          "Mac: o [README](https://github.com/OpenNMT/CTranslate2#readme) chama o backend Apple Metal de experimental; ele é escolhido com `device=\"mps\"`, enquanto `auto` fica na CPU.",
          "NVIDIA: o [guia de instalação do repositório](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md) pede CUDA 12.x e diz que o cuDNN não é necessário; o [site de documentação](https://opennmt.net/CTranslate2/installation.html) ainda citava cuDNN 8 para modelos de fala na leitura.",
          "Jetson: os pacotes ARM do PyPI usam só a CPU; para a GPU é preciso compilar.",
          "CUDA 13: o suporte é um [pedido em aberto](https://github.com/OpenNMT/CTranslate2/issues/1933).",
          "Não há servidor de API embutido. O README indica um [projeto de servidor web à parte](https://github.com/jordimas/ctranslate2-web-server) com API compatível com a OpenAI."
        ],
        note: "Lido em 1 de janeiro de 2027."
      },
      overview: {
        id: "what-is-ctranslate2",
        title: "O que é o CTranslate2?",
        content: [
          "**O CTranslate2 é um motor próprio para modelos Transformer que usa quantização de pesos, fusão de camadas e reordenação de lotes para economizar memória e tempo.** O copyright é da SYSTRAN e dos autores do OpenNMT.",
          "Cobre modelos codificador-decodificador como NLLB, T5 e Whisper, geradores como Llama, Mistral, Gemma e Qwen, e codificadores como BERT. A síntese de voz é marcada como experimental. Ferramentas como o [faster-whisper](/pt/power-local-llm/faster-whisper-review) são construídas sobre ele. O README também lista o modelo de detecção de atividade de voz Silero VAD v6."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Um comando pip instala o pacote Python no Linux, macOS e Windows.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Python",
            "Como obter": "`pip install ctranslate2`"
          },
          {
            "Opção": "Docker",
            "Como obter": "[Imagens no registro do GitHub](https://github.com/OpenNMT/CTranslate2/pkgs/container/ctranslate2)"
          },
          {
            "Opção": "GPU AMD",
            "Como obter": "[Pacotes ROCm na página da versão](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)"
          },
          {
            "Opção": "Site",
            "Como obter": "[opennmt.net/CTranslate2](https://opennmt.net/CTranslate2)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[OpenNMT/CTranslate2](https://github.com/OpenNMT/CTranslate2)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito, MIT"
          }
        ],
        note: "É preciso um terminal e um ambiente de programação. Não encontramos política de privacidade no site de documentação."
      },
      requirements: {
        id: "requirements",
        title: "Requisitos",
        itemHeadings: true,
        content: [
          "**O caminho por CPU pede pouco; cada caminho por GPU acrescenta condições.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Python",
            "O que dizem as fontes": "3.9 ou mais recente"
          },
          {
            Item: "Processador",
            "O que dizem as fontes": "x86-64 com SSE 4.1, ou ARM64"
          },
          {
            Item: "GPU NVIDIA",
            "O que dizem as fontes": "Compute capability 3.5+, CUDA 12.x"
          },
          {
            Item: "GPU AMD",
            "O que dizem as fontes": "RDNA 2 ou RDNA 3 (RX 6000 / 7000)"
          },
          {
            Item: "GPU Apple",
            "O que dizem as fontes": "Apple Silicon, macOS 11+, experimental"
          }
        ],
        note: "Vale para os pacotes prontos; veja a [página de hardware](https://opennmt.net/CTranslate2/hardware_support.html). A memória depende do modelo."
      },
      setup: {
        id: "setup",
        title: "Como configurar o CTranslate2",
        content: [
          "**Instale o pacote, converta o modelo uma vez e carregue a pasta convertida.**"
        ],
        numberedItems: [
          "Instale a biblioteca e os requisitos do conversor: `pip install ctranslate2 \"transformers[torch]\" sentencepiece`.",
          "Converta um modelo, por exemplo o tradutor OPUS-MT de inglês para alemão: `ct2-transformers-converter --model Helsinki-NLP/opus-mt-en-de --output_dir opus-mt-en-de`.",
          "Carregue a pasta convertida no Python: `translator = ctranslate2.Translator(\"opus-mt-en-de\", device=\"cpu\")`.",
          "Transforme o texto em tokens com o tokenizador do Hugging Face do modelo, chame `translate_batch` e decodifique a saída ([guia de Transformers](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Tradução.** `translator.translate_batch([tokens])` devolve os tokens traduzidos; a tokenização acontece fora da biblioteca ([início rápido](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)).",
          "**Geração de texto.** `ctranslate2.Generator(model_dir).generate_batch([start_tokens])`.",
          "**GPU NVIDIA ou AMD.** Use `device=\"cuda\"`; as wheels ROCm usam o mesmo nome.",
          "**Threads de CPU.** `intra_threads` define as threads por lote (padrão 4) e `inter_threads` o número de workers paralelos ([guia de paralelismo](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md))."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Quais modelos rodam localmente",
        content: [
          "**Os modelos suportados rodam inteiramente no seu computador após a conversão.**"
        ],
        items: [
          "Tradução: NLLB, M2M-100, OPUS-MT, MarianMT, T5 e BART.",
          "Geração de texto: famílias Llama, Mistral, Gemma, Qwen e Phi.",
          "Fala: Whisper, por exemplo `openai/whisper-tiny`, o menor exemplo do guia.",
          "Tamanho: a [tabela de exemplo](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quantization.md) do projeto mostra um Transformer básico passando de 364 MB em float32 para 100 MB em int8.",
          "As licenças dos modelos são separadas da licença do motor."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Estes são os recursos documentados pelo projeto.**"
        ],
        items: [
          "Quantização na conversão ou no carregamento do modelo.",
          "Escolha automática das instruções de CPU e do backend de cálculo em x86-64.",
          "Lotes em paralelo entre núcleos de CPU ou várias GPUs.",
          "Paralelismo de tensores para dividir um modelo grande entre GPUs, com Open MPI.",
          "Conversores para Transformers, Fairseq, Marian, OPUS-MT, OpenNMT-py, OpenNMT-tf e Eole."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "O CTranslate2 roda dentro do seu próprio processo e trabalha com uma pasta de modelo no seu disco. Os conversores podem baixar um modelo do Hugging Face Hub, e essa etapa precisa de rede.",
          "O README e o guia de instalação não descrevem telemetria. Isso não é uma auditoria do código."
        ],
        callouts: [
          {
            type: "note",
            text: "As licenças dos modelos são separadas da licença MIT do motor. Confira a de cada modelo convertido."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "Desenvolvedores que embutem tradução ou transcrição em aplicações Python ou C++.",
          "Equipes que precisam reduzir memória em servidores de CPU com pesos de 8 bits.",
          "Quem já tem um modelo suportado e quer controlar threads e lotes."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Limites e pontos em aberto",
        items: [
          "Você quer uma janela de chat pronta: isto é uma biblioteca.",
          "Sua arquitetura não está na lista; o [FAQ](https://opennmt.net/CTranslate2/faq.html) explica que o grafo é redefinido no código, então projetos não suportados não são convertidos.",
          "Você confia nos benchmarks: a tabela do README foi medida com a versão 3.6.0, e atualizá-la está no roadmap.",
          "Mudanças previstas: o [roadmap 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219) propõe remover AVX e SSE4.1 e escolher a GPU da Apple automaticamente. São planos, não o comportamento atual."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar que `auto` use a GPU do Mac.** No Apple Silicon ele escolhe a CPU.",
          "**Passar texto puro.** A biblioteca trabalha com tokens: tokenize e destokenize você ([início rápido](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)).",
          "**Esquecer tokens especiais.** Sem o tokenizador do Hugging Face, adicione os tokens finais que um modelo Transformers espera ([guia](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)).",
          "**Falta o runtime no Windows.** O runtime do Visual C++ é necessário ([guia de instalação](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativas",
        itemHeadings: true,
        columns: [
          "Ferramenta",
          "Foco",
          "Licença",
          "Diferença principal"
        ],
        rows: [
          {
            Ferramenta: "[OpenVINO](/pt/power-local-llm/openvino-review)",
            Foco: "CPUs, GPUs e NPUs Intel",
            "Licença": "Apache-2.0",
            "Diferença principal": "Toolkit para muitos tipos de modelo"
          },
          {
            Ferramenta: "[LMDeploy](/pt/power-local-llm/lmdeploy-review)",
            Foco: "Linux com CUDA",
            "Licença": "Apache-2.0",
            "Diferença principal": "Toolkit para servir LLMs"
          },
          {
            Ferramenta: "[candle-vllm](/pt/power-local-llm/candle-vllm-review)",
            Foco: "CUDA ou Apple Metal",
            "Licença": "MIT",
            "Diferença principal": "Servidor compatível com OpenAI"
          }
        ],
        note: "Escolha o CTranslate2 quando modelos de tradução ou Whisper importam e você quer poucas dependências."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O CTranslate2 roda arquivos GGUF?",
            a: "O caminho documentado é converter a partir dos frameworks listados; GGUF não está entre os conversores."
          },
          {
            q: "Modelos convertidos antigos continuam funcionando?",
            a: "O projeto declara retrocompatibilidade. Um modelo convertido por versão mais nova pode não carregar em uma antiga."
          },
          {
            q: "Existe uma API web oficial?",
            a: "Não na biblioteca. A documentação cita o servidor REST do OpenNMT-py e o README um projeto de servidor à parte."
          },
          {
            q: "int8 reduz a qualidade?",
            a: "Segundo o projeto, a quantização perde pouca ou nenhuma precisão."
          },
          {
            q: "O CTranslate2 funciona com CUDA 13?",
            a: "Os pacotes prontos usam CUDA 12.x. O suporte ao CUDA 13 é um [pedido em aberto](https://github.com/OpenNMT/CTranslate2/issues/1933); o [roadmap 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219) prevê compilar a partir do código-fonte com CUDA 13, enquanto as wheels oficiais continuam no CUDA 12.8."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O CTranslate2 serve a desenvolvedores que querem rodar um modelo Transformer suportado dentro do próprio software com pouca memória. No Mac, indique o dispositivo; em NVIDIA, confira a versão do CUDA. Se você quer servidor ou chat prontos, escolha outra opção."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Documentação do CTranslate2](https://opennmt.net/CTranslate2)",
          "[Página de instalação](https://opennmt.net/CTranslate2/installation.html)",
          "[Página de suporte de hardware](https://opennmt.net/CTranslate2/hardware_support.html)",
          "[Página de quantização](https://opennmt.net/CTranslate2/quantization.html)",
          "[README no GitHub](https://github.com/OpenNMT/CTranslate2#readme)",
          "[Guia de instalação do repositório](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md)",
          "[Versão 4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)",
          "[Roadmap 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219)",
          "[Pedido de CUDA 13](https://github.com/OpenNMT/CTranslate2/issues/1933)",
          "[Guia de Transformers](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)",
          "[Início rápido](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)",
          "[Guia de execução paralela](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md)",
          "[faster-whisper](https://github.com/SYSTRAN/faster-whisper)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do faster-whisper](/pt/power-local-llm/faster-whisper-review) — fala para texto sobre CTranslate2.",
          "[Análise do Argos Translate](/pt/power-local-llm/argos-translate-review) — tradução offline.",
          "[Análise do OpenVINO](/pt/power-local-llm/openvino-review) — toolkit da Intel.",
          "[Diretório de apps de IA local](/pt/directory) — todas as ferramentas."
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
    theme: "Overview & Reference",
    title: "CTranslate2レビュー：faster-whisper基盤",
    seoTitle: "CTranslate2レビュー：faster-whisper基盤",
    intro: "CTranslate2は、Transformerモデルを手元のCPUやGPUで実行するMITライセンスのC++/Pythonライブラリで、OpenNMTプロジェクトで保守されています。開発者向けの推論エンジンです。このレビューでは導入、ハードウェア、ローカルモデル、使い方、よくある間違い、代替ツールを扱います。",
    metaDescription: "CTranslate2はfaster-whisperを支える無料のMITライセンスのエンジン。変換したTransformerモデルをCPUやGPUで実行します。導入、対応ハードウェア、よくある間違いを解説。",
    twitterDescription: "CTranslate2レビュー：faster-whisperを支える無料のMITエンジン。導入手順、必要なハードウェア、ローカルモデルを解説。",
    audience: "翻訳、文字起こし、言語モデルを自分のプログラムに組み込みたく、先にハードウェアと設定の制限を知りたい開発者向けです。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CTranslate2 review",
    targetKeywords: [
      "ctranslate2 評価",
      "ctranslate2",
      "ctranslate2 インストール",
      "ctranslate2 apple silicon",
      "ctranslate2 cuda",
      "ctranslate2 量子化",
      "opennmt ctranslate2"
    ],
    current_models_mentioned: [
      "Whisper",
      "NLLB",
      "Llama",
      "Qwen",
      "Gemma",
      "Mistral"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD ROCm",
      "Apple Silicon",
      "x86-64",
      "AArch64"
    ],
    leadAnswerBlock: "**CTranslate2はfaster-whisperを支える無料のエンジンで、変換したTransformerモデルを手元のCPUやGPUで実行します。対応GPUでは4ビットまで量子化できます。** NLLBなどの翻訳モデルやLlamaなどの文章生成モデルも扱えます。MacでApple GPU（実験的）を使うには `device=\"mps\"` を指定します。",
    quickAnswerTop: {
      ja: {
        question: "CTranslate2とは何ですか？",
        answer: "Transformerモデル向けの、無料でMITライセンスのC++/Python推論エンジンで、faster-whisperの基盤です。モデルを一度変換し、自分のプログラムからCPUやGPUで呼び出します。",
        bullets: [
          "翻訳、Whisperの音声認識、文章生成、エンコーダーモデルに対応します。",
          "ビルド済みパッケージのNVIDIA GPU利用にはCUDA 12.xが必要です。",
          "AMD GPU用パッケージはGitHubから別に入手します。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "要点回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "CTranslate2とは?",
        anchor: "what-is-ctranslate2"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "CTranslate2の導入手順",
        anchor: "setup"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "ローカルで動くモデル",
        anchor: "local-models"
      },
      {
        label: "主な機能",
        anchor: "key-features"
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
        label: "制限と未確認の点",
        anchor: "who-should-not-use"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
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
            text: "CTranslate2は、変換したAIモデルを汎用の学習フレームワークより速く少ないメモリで動かすとプロジェクトが説明するライブラリです。"
          },
          {
            type: "plain-terms",
            text: "自分のプログラムに組み込んで使います。入力用の画面はありません。"
          }
        ],
        items: [
          "バージョン：[4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)は2026年12月24日公開、[最新のコミット](https://github.com/OpenNMT/CTranslate2/commits/master)は2026年12月30日です。",
          "モデルの種類:翻訳、Whisperによる音声認識、テキスト生成、テキストエンコーダー。",
          "軽量化:8ビット、16ビット、4ビットAWQの重みに対応します。",
          "価格:無料、MITライセンス。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumによる実機テストは行っていません。2027年1月1日に読んだ公式ドキュメントとリポジトリに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "CTranslate2をインストールする前に",
        content: "**コードが実際にどのデバイスを使うか、モデルが対応一覧にあるかを確認してください。**",
        items: [
          "Mac:[README](https://github.com/OpenNMT/CTranslate2#readme)はApple Metalバックエンドを実験的としています。`device=\"mps\"`で指定し、`auto`はCPUのままです。",
          "NVIDIA:[リポジトリの導入手順](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md)はCUDA 12.xを求め、cuDNNは不要としています。[ドキュメントサイト](https://opennmt.net/CTranslate2/installation.html)には、読んだ時点で音声モデル向けのcuDNN 8の記載が残っていました。",
          "Jetson:PyPIのARM版パッケージはCPU専用です。GPUを使うにはソースからビルドします。",
          "CUDA 13:対応は[未解決の要望](https://github.com/OpenNMT/CTranslate2/issues/1933)です。",
          "APIサーバーは内蔵していません。READMEはOpenAI互換APIを持つ[別のWebサーバープロジェクト](https://github.com/jordimas/ctranslate2-web-server)を紹介しています。"
        ],
        note: "2027年1月1日に確認。"
      },
      overview: {
        id: "what-is-ctranslate2",
        title: "CTranslate2とは?",
        content: [
          "**CTranslate2は、重みの量子化、レイヤー融合、バッチ並べ替えでメモリと時間を節約するTransformer専用の実行環境です。** 著作権はSYSTRANとOpenNMTの作者にあります。",
          "NLLB、T5、Whisperなどのエンコーダー・デコーダー、Llama、Mistral、Gemma、Qwenなどの生成モデル、BERTなどのエンコーダーに対応します。音声合成は実験的とされています。[faster-whisper](/ja/power-local-llm/faster-whisper-review)などのツールの土台にもなっています。READMEには音声区間検出モデルSilero VAD v6も掲載されています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**pipコマンド1つでLinux、macOS、WindowsにPythonパッケージを導入できます。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "Python",
            "入手方法": "`pip install ctranslate2`"
          },
          {
            "項目": "Docker",
            "入手方法": "[GitHubレジストリのイメージ](https://github.com/OpenNMT/CTranslate2/pkgs/container/ctranslate2)"
          },
          {
            "項目": "AMD GPU",
            "入手方法": "[リリースページのROCmパッケージ](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[opennmt.net/CTranslate2](https://opennmt.net/CTranslate2)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[OpenNMT/CTranslate2](https://github.com/OpenNMT/CTranslate2)"
          },
          {
            "項目": "価格",
            "入手方法": "無料、MIT"
          }
        ],
        note: "ターミナルと開発環境が必要です。ドキュメントサイトにプライバシーポリシーは見つかりませんでした。"
      },
      requirements: {
        id: "requirements",
        title: "動作要件",
        itemHeadings: true,
        content: [
          "**CPUで使う条件は軽く、GPUでは経路ごとに条件が加わります。**"
        ],
        columns: [
          "要件",
          "出典の記載"
        ],
        rows: [
          {
            "要件": "Python",
            "出典の記載": "3.9以降"
          },
          {
            "要件": "プロセッサ",
            "出典の記載": "SSE 4.1対応のx86-64、またはARM64"
          },
          {
            "要件": "NVIDIA GPU",
            "出典の記載": "Compute Capability 3.5以上、CUDA 12.x"
          },
          {
            "要件": "AMD GPU",
            "出典の記載": "RDNA 2またはRDNA 3(RX 6000 / 7000)"
          },
          {
            "要件": "Apple GPU",
            "出典の記載": "Apple Silicon、macOS 11以降、実験的"
          }
        ],
        note: "ビルド済みパッケージの条件です。[ハードウェア対応ページ](https://opennmt.net/CTranslate2/hardware_support.html)を参照してください。必要メモリはモデル次第です。"
      },
      setup: {
        id: "setup",
        title: "CTranslate2の導入手順",
        content: [
          "**パッケージを入れ、モデルを一度変換し、変換後のフォルダーを読み込みます。**"
        ],
        numberedItems: [
          "ライブラリと変換に必要なものをインストールします：`pip install ctranslate2 \"transformers[torch]\" sentencepiece`。",
          "モデルを変換します。例はOPUS-MTの英独翻訳モデルです：`ct2-transformers-converter --model Helsinki-NLP/opus-mt-en-de --output_dir opus-mt-en-de`。",
          "変換後のフォルダーをPythonで読み込みます：`translator = ctranslate2.Translator(\"opus-mt-en-de\", device=\"cpu\")`。",
          "モデルのHugging Faceトークナイザーで文章をトークンにし、`translate_batch` を呼んで出力を復号します（[Transformersガイド](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)）。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**翻訳。** `translator.translate_batch([tokens])` は翻訳後のトークンを返します。トークン化はライブラリの外で行います（[クイックスタート](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)）。",
          "**文章生成。** `ctranslate2.Generator(model_dir).generate_batch([start_tokens])`。",
          "**NVIDIAまたはAMD GPU。** `device=\"cuda\"` を指定します。ROCm版wheelも同じ名前を使います。",
          "**CPUスレッド。** `intra_threads` はバッチごとのスレッド数（既定は4）、`inter_threads` は並列ワーカー数です（[並列実行ガイド](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md)）。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルで動くモデル",
        content: [
          "**対応モデルは変換後、すべて手元のマシンで動きます。**"
        ],
        items: [
          "翻訳：NLLB、M2M-100、OPUS-MT、MarianMT、T5、BART。",
          "文章生成：Llama、Mistral、Gemma、Qwen、Phiの各系列。",
          "音声：Whisper。ガイドの最小の例は `openai/whisper-tiny` です。",
          "サイズ：プロジェクトの[例の表](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quantization.md)では、基本的なTransformerがfloat32の364MBからint8の100MBになります。",
          "モデルのライセンスはエンジンのライセンスとは別です。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**以下はプロジェクトが文書化している機能です。**"
        ],
        items: [
          "変換時またはモデル読み込み時の量子化。",
          "x86-64でのCPU命令セットと演算バックエンドの自動選択。",
          "CPUコアや複数GPUでのバッチ並列処理。",
          "Open MPIを使い、大きなモデルを複数GPUに分割するテンソル並列。",
          "Transformers、Fairseq、Marian、OPUS-MT、OpenNMT-py、OpenNMT-tf、Eole用の変換ツール。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "CTranslate2は自分のプロセス内で動き、ディスク上のモデルフォルダーを使います。変換ツールはHugging Face Hubからモデルを取得できるため、その手順には通信が必要です。",
          "READMEと導入手順にテレメトリの記載はありません。コードの監査ではありません。"
        ],
        callouts: [
          {
            type: "note",
            text: "モデルのライセンスはエンジンのMITライセンスとは別です。変換する各モデルの条件を確認してください。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "翻訳や文字起こしをPythonやC++のアプリに組み込む開発者。",
          "8ビットの重みでCPUサーバーのメモリを減らしたいチーム。",
          "対応モデルを持ち、スレッドやバッチを制御したい人。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "制限と未確認の点",
        items: [
          "完成したチャット画面が欲しい場合:これはライブラリです。",
          "モデル構造が一覧にない場合:[FAQ](https://opennmt.net/CTranslate2/faq.html)によると計算グラフをコード側で定義し直すため、未対応の構造は変換できません。",
          "ベンチマークを当てにする場合:READMEの表はバージョン3.6.0で測定されたもので、更新はロードマップに載っています。",
          "予定されている変更:[5.0のロードマップ](https://github.com/OpenNMT/CTranslate2/issues/2219)はAVXとSSE4.1の廃止と、Apple GPUの自動選択を提案しています。現状の動作ではなく計画です。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**`auto` でMacのGPUが使われると考える。** Apple SiliconではCPUが選ばれます。",
          "**生の文章を渡す。** ライブラリはトークンを扱います。トークン化と復元は自分で行います（[クイックスタート](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)）。",
          "**特殊トークンを忘れる。** Hugging Faceのトークナイザーを使わない場合は、Transformersモデルが期待する終了トークンを追加します（[ガイド](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)）。",
          "**Windowsのランタイム不足。** Visual C++ランタイムが必要です（[導入手順](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md)）。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "代替ツール",
        itemHeadings: true,
        columns: [
          "ツール",
          "重点",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "ツール": "[OpenVINO](/ja/power-local-llm/openvino-review)",
            "重点": "IntelのCPU・GPU・NPU",
            "ライセンス": "Apache-2.0",
            "主な違い": "多様なモデル向けツールキット"
          },
          {
            "ツール": "[LMDeploy](/ja/power-local-llm/lmdeploy-review)",
            "重点": "CUDA搭載Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "LLM提供ツールキット"
          },
          {
            "ツール": "[candle-vllm](/ja/power-local-llm/candle-vllm-review)",
            "重点": "CUDAまたはApple Metal",
            "ライセンス": "MIT",
            "主な違い": "OpenAI互換サーバー"
          }
        ],
        note: "翻訳やWhisper系モデルが中心で、依存を少なくしたいならCTranslate2が向きます。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "GGUFファイルは実行できますか?",
            a: "文書化された方法は対応フレームワークからの変換で、GGUFは変換ツールの対象にありません。"
          },
          {
            q: "以前変換したモデルは使い続けられますか?",
            a: "後方互換性があるとされています。新しい版で変換したモデルは古い版で読めないことがあります。"
          },
          {
            q: "公式のWeb APIはありますか?",
            a: "ライブラリ自体にはありません。ドキュメントはOpenNMT-pyのRESTサーバーに、READMEは別のサーバープロジェクトに触れています。"
          },
          {
            q: "int8で品質は落ちますか?",
            a: "プロジェクトは、量子化による精度の低下はほとんどないとしています。"
          },
          {
            q: "CTranslate2はCUDA 13で使えますか？",
            a: "ビルド済みパッケージはCUDA 12.xを使います。CUDA 13対応は[未解決の要望](https://github.com/OpenNMT/CTranslate2/issues/1933)です。[5.0ロードマップ](https://github.com/OpenNMT/CTranslate2/issues/2219)ではCUDA 13でのソースビルドを予定し、公式wheelはCUDA 12.8のままです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "CTranslate2は、対応するTransformerモデルを少ないメモリで自分のソフトに組み込みたい開発者に向きます。Macではデバイスを明示し、NVIDIAではCUDAの版を確認してください。すぐ使えるサーバーやチャットアプリが欲しいなら別の選択肢にします。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[CTranslate2ドキュメント](https://opennmt.net/CTranslate2)",
          "[インストールのページ](https://opennmt.net/CTranslate2/installation.html)",
          "[ハードウェア対応のページ](https://opennmt.net/CTranslate2/hardware_support.html)",
          "[量子化のページ](https://opennmt.net/CTranslate2/quantization.html)",
          "[GitHubのREADME](https://github.com/OpenNMT/CTranslate2#readme)",
          "[リポジトリの導入手順](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md)",
          "[リリース4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)",
          "[バージョン5.0のロードマップ](https://github.com/OpenNMT/CTranslate2/issues/2219)",
          "[CUDA 13対応の要望](https://github.com/OpenNMT/CTranslate2/issues/1933)",
          "[Transformersガイド](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)",
          "[クイックスタート](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)",
          "[並列実行ガイド](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md)",
          "[faster-whisper](https://github.com/SYSTRAN/faster-whisper)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[faster-whisperレビュー](/ja/power-local-llm/faster-whisper-review):CTranslate2を使う音声認識。",
          "[Argos Translateレビュー](/ja/power-local-llm/argos-translate-review):オフライン翻訳。",
          "[OpenVINOレビュー](/ja/power-local-llm/openvino-review):Intelのツールキット。",
          "[ローカルAIアプリ一覧](/ja/directory):ツールをまとめて確認できます。"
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
    theme: "Overview & Reference",
    title: "CTranslate2 评测：faster-whisper引擎",
    seoTitle: "CTranslate2 评测：faster-whisper引擎",
    intro: "CTranslate2 是一个 MIT 许可的 C++ 与 Python 库，用你自己的 CPU 或 GPU 运行 Transformer 模型，由 OpenNMT 项目维护。它是面向开发者的推理引擎。本评测涵盖安装、硬件、本地模型、用法、常见错误和替代方案。",
    metaDescription: "CTranslate2 是 faster-whisper 背后的免费 MIT 引擎，在你的 CPU 或 GPU 上运行转换后的 Transformer 模型。本文介绍安装步骤、硬件要求、本地模型和常见错误。",
    twitterDescription: "CTranslate2 评测：faster-whisper 背后的免费 MIT 引擎，附安装步骤、硬件要求和本地模型。",
    audience: "想把翻译、语音转写或语言模型嵌入自己程序,并需要事先了解硬件与配置限制的开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CTranslate2 review",
    targetKeywords: [
      "ctranslate2 评测",
      "ctranslate2",
      "ctranslate2 安装",
      "ctranslate2 apple silicon",
      "ctranslate2 cuda",
      "ctranslate2 量化",
      "opennmt ctranslate2"
    ],
    current_models_mentioned: [
      "Whisper",
      "NLLB",
      "Llama",
      "Qwen",
      "Gemma",
      "Mistral"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD ROCm",
      "Apple Silicon",
      "x86-64",
      "AArch64"
    ],
    leadAnswerBlock: "**CTranslate2 是 faster-whisper 背后的免费引擎，在你自己的 CPU 或 GPU 上运行转换后的 Transformer 模型，在支持的 GPU 上权重可量化到 4 位。** 它也能处理 NLLB 等翻译模型和 Llama 等文本生成模型。在 Mac 上，用 `device=\"mps\"` 指定 Apple GPU（实验功能）。",
    quickAnswerTop: {
      zh: {
        question: "CTranslate2 是什么？",
        answer: "一个免费、MIT 许可的 C++ 与 Python 推理引擎，用于 Transformer 模型，也是 faster-whisper 背后的引擎。模型转换一次后，即可从自己的程序中在 CPU 或 GPU 上调用。",
        bullets: [
          "支持翻译、Whisper 语音识别、文本生成和编码器模型。",
          "预编译安装包使用 NVIDIA GPU 需要 CUDA 12.x。",
          "AMD GPU 安装包需从 GitHub 单独下载。"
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
        label: "安装之前",
        anchor: "before-you-install"
      },
      {
        label: "什么是CTranslate2?",
        anchor: "what-is-ctranslate2"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "如何安装并使用 CTranslate2",
        anchor: "setup"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "哪些模型可在本地运行",
        anchor: "local-models"
      },
      {
        label: "主要功能",
        anchor: "key-features"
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
        label: "局限与未确认事项",
        anchor: "who-should-not-use"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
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
        label: "来源",
        anchor: "sources"
      },
      {
        label: "延伸阅读",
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
            text: "按项目介绍,CTranslate2是一个库,运行转换后的AI模型时比通用训练框架更快、更省内存。"
          },
          {
            type: "plain-terms",
            text: "把它加进自己的程序里使用,它没有可以输入文字的界面。"
          }
        ],
        items: [
          "版本：[4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5) 发布于 2026 年 12 月 24 日；[最新提交](https://github.com/OpenNMT/CTranslate2/commits/master)为 2026 年 12 月 30 日。",
          "模型类型:翻译、Whisper语音识别、文本生成和文本编码器。",
          "更小的模型:支持8位、16位以及4位AWQ权重。",
          "价格:免费,MIT许可。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未进行实机测试。内容依据 2027 年 1 月 1 日阅读的官方文档和代码仓库。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装CTranslate2之前",
        content: "**先确认代码实际使用哪个设备,以及模型是否在支持列表中。**",
        items: [
          "Mac:[README](https://github.com/OpenNMT/CTranslate2#readme)称Apple Metal后端为实验功能,需用`device=\"mps\"`指定,`auto`仍使用CPU。",
          "NVIDIA:[仓库中的安装说明](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md)要求CUDA 12.x,并称不需要cuDNN;查阅时[文档网站](https://opennmt.net/CTranslate2/installation.html)仍提到语音模型需安装cuDNN 8。",
          "Jetson:PyPI上的ARM安装包只支持CPU,用GPU需从源码编译。",
          "CUDA 13:支持仍是一个[未关闭的请求](https://github.com/OpenNMT/CTranslate2/issues/1933)。",
          "没有内置API服务器。README指向一个[独立的Web服务器项目](https://github.com/jordimas/ctranslate2-web-server),提供兼容OpenAI的API。"
        ],
        note: "查阅日期：2027 年 1 月 1 日。"
      },
      overview: {
        id: "what-is-ctranslate2",
        title: "什么是CTranslate2?",
        content: [
          "**CTranslate2是专门运行Transformer模型的引擎,通过权重量化、层融合和批次重排来节省内存和时间。** 版权归SYSTRAN和OpenNMT作者所有。",
          "支持NLLB、T5、Whisper等编码器-解码器模型,Llama、Mistral、Gemma、Qwen等生成模型,以及BERT等编码器。语音合成标注为实验功能。[faster-whisper](/zh/power-local-llm/faster-whisper-review)等工具也建立在它之上。README 还列出了语音活动检测模型 Silero VAD v6。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**一条pip命令即可在Linux、macOS和Windows上安装Python包。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "Python",
            "获取方式": "`pip install ctranslate2`"
          },
          {
            "项目": "Docker",
            "获取方式": "[GitHub镜像仓库](https://github.com/OpenNMT/CTranslate2/pkgs/container/ctranslate2)"
          },
          {
            "项目": "AMD GPU",
            "获取方式": "[发布页上的ROCm安装包](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)"
          },
          {
            "项目": "官网",
            "获取方式": "[opennmt.net/CTranslate2](https://opennmt.net/CTranslate2)"
          },
          {
            "项目": "源代码",
            "获取方式": "[OpenNMT/CTranslate2](https://github.com/OpenNMT/CTranslate2)"
          },
          {
            "项目": "价格",
            "获取方式": "免费,MIT"
          }
        ],
        note: "需要终端和编程环境。文档网站上未找到隐私政策页面。"
      },
      requirements: {
        id: "requirements",
        title: "系统要求",
        itemHeadings: true,
        content: [
          "**用CPU要求不高,每种GPU方式都有额外条件。**"
        ],
        columns: [
          "条件",
          "来源说明"
        ],
        rows: [
          {
            "条件": "Python",
            "来源说明": "3.9或更高"
          },
          {
            "条件": "处理器",
            "来源说明": "支持SSE 4.1的x86-64,或ARM64"
          },
          {
            "条件": "NVIDIA GPU",
            "来源说明": "Compute Capability 3.5以上,CUDA 12.x"
          },
          {
            "条件": "AMD GPU",
            "来源说明": "RDNA 2或RDNA 3(RX 6000 / 7000)"
          },
          {
            "条件": "Apple GPU",
            "来源说明": "Apple Silicon,macOS 11以上,实验性"
          }
        ],
        note: "以上针对预编译安装包,详见[硬件支持页面](https://opennmt.net/CTranslate2/hardware_support.html)。内存需求取决于模型。"
      },
      setup: {
        id: "setup",
        title: "如何安装并使用 CTranslate2",
        content: [
          "**安装软件包，把模型转换一次，再加载转换后的文件夹。**"
        ],
        numberedItems: [
          "安装库和转换工具所需的依赖：`pip install ctranslate2 \"transformers[torch]\" sentencepiece`。",
          "转换一个模型，例如 OPUS-MT 英译德模型：`ct2-transformers-converter --model Helsinki-NLP/opus-mt-en-de --output_dir opus-mt-en-de`。",
          "在 Python 中加载转换后的文件夹：`translator = ctranslate2.Translator(\"opus-mt-en-de\", device=\"cpu\")`。",
          "用模型的 Hugging Face 分词器把文本切成 token，调用 `translate_batch`，再解码输出（[Transformers 指南](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)）。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**翻译。** `translator.translate_batch([tokens])` 返回翻译后的 token；分词在库之外完成（[快速入门](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)）。",
          "**文本生成。** `ctranslate2.Generator(model_dir).generate_batch([start_tokens])`。",
          "**NVIDIA 或 AMD GPU。** 传入 `device=\"cuda\"`；ROCm 版 wheel 使用同一名称。",
          "**CPU 线程。** `intra_threads` 设置每个批次的线程数（默认 4），`inter_threads` 设置并行 worker 数（[并行指南](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md)）。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "哪些模型可在本地运行",
        content: [
          "**受支持的模型转换后完全在你的电脑上运行。**"
        ],
        items: [
          "翻译：NLLB、M2M-100、OPUS-MT、MarianMT、T5 和 BART。",
          "文本生成：Llama、Mistral、Gemma、Qwen 和 Phi 系列。",
          "语音：Whisper，指南中最小的示例是 `openai/whisper-tiny`。",
          "体积：项目的[示例表格](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quantization.md)显示，一个基础 Transformer 从 float32 的 364MB 缩小到 int8 的 100MB。",
          "模型许可与引擎许可是分开的。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下是项目文档列出的功能。**"
        ],
        items: [
          "在转换时或加载模型时进行量化。",
          "在x86-64上自动选择CPU指令集和计算后端。",
          "在多个CPU核心或多块GPU上并行处理批次。",
          "通过Open MPI做张量并行,把大模型分到多块GPU。",
          "提供Transformers、Fairseq、Marian、OPUS-MT、OpenNMT-py、OpenNMT-tf和Eole的转换工具。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "CTranslate2在您自己的进程中运行,读取磁盘上的模型文件夹。转换工具可以从Hugging Face Hub下载模型,这一步需要联网。",
          "README 和安装说明没有提到遥测。这并不等于代码审计。"
        ],
        callouts: [
          {
            type: "note",
            text: "模型许可与引擎的MIT许可是分开的。请检查每个转换模型的许可。"
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "在Python或C++应用中嵌入翻译或转写功能的开发者。",
          "需要用8位权重降低CPU服务器内存占用的团队。",
          "已有受支持模型、想自己控制线程和批次的用户。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "局限与未确认事项",
        items: [
          "想要现成的聊天窗口:它只是一个库。",
          "模型架构不在列表中:[常见问题](https://opennmt.net/CTranslate2/faq.html)说明计算图是在代码中重新定义的,不支持的结构无法转换。",
          "依赖公开的基准数据:README表格用3.6.0版测得,更新它已列入路线图。",
          "计划中的变化:[5.0路线图](https://github.com/OpenNMT/CTranslate2/issues/2219)提议放弃AVX和SSE4.1,并自动选择Apple GPU。这些是计划,不是当前行为。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**以为 `auto` 会使用 Mac 的 GPU。** 在 Apple Silicon 上它选择 CPU。",
          "**直接传入原始文本。** 该库处理 token，分词和还原需要自己完成（[快速入门](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)）。",
          "**漏掉特殊 token。** 不使用 Hugging Face 分词器时，要加上 Transformers 模型所需的结束 token（[指南](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)）。",
          "**Windows 缺少运行库。** 需要 Visual C++ 运行库（[安装说明](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md)）。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "替代工具",
        itemHeadings: true,
        columns: [
          "工具",
          "侧重点",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "工具": "[OpenVINO](/zh/power-local-llm/openvino-review)",
            "侧重点": "Intel的CPU、GPU和NPU",
            "许可证": "Apache-2.0",
            "主要区别": "面向多类模型的工具包"
          },
          {
            "工具": "[LMDeploy](/zh/power-local-llm/lmdeploy-review)",
            "侧重点": "带CUDA的Linux",
            "许可证": "Apache-2.0",
            "主要区别": "LLM服务工具包"
          },
          {
            "工具": "[candle-vllm](/zh/power-local-llm/candle-vllm-review)",
            "侧重点": "CUDA或Apple Metal",
            "许可证": "MIT",
            "主要区别": "兼容OpenAI的服务器"
          }
        ],
        note: "如果看重翻译或Whisper类模型,又希望依赖少,可以选CTranslate2。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "CTranslate2能运行GGUF文件吗?",
            a: "文档给出的方式是从所列框架转换,转换工具中没有GGUF。"
          },
          {
            q: "以前转换的模型还能用吗?",
            a: "项目承诺向后兼容。用新版本转换的模型,旧版本可能无法加载。"
          },
          {
            q: "有官方Web API吗?",
            a: "库本身没有。文档提到OpenNMT-py的REST服务器,README链接了一个独立项目。"
          },
          {
            q: "int8会降低质量吗?",
            a: "项目称量化几乎不损失精度。"
          },
          {
            q: "CTranslate2 支持 CUDA 13 吗？",
            a: "预编译安装包使用 CUDA 12.x。CUDA 13 支持仍是一个[未关闭的请求](https://github.com/OpenNMT/CTranslate2/issues/1933)；[5.0 路线图](https://github.com/OpenNMT/CTranslate2/issues/2219)计划支持用 CUDA 13 从源码编译，官方 wheel 仍使用 CUDA 12.8。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "CTranslate2适合想在自己的软件里以较低内存运行受支持Transformer模型的开发者。在Mac上要明确指定设备,在NVIDIA系统上要核对CUDA版本。如果想要开箱即用的服务器或聊天应用,请另选。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[CTranslate2文档](https://opennmt.net/CTranslate2)",
          "[安装页面](https://opennmt.net/CTranslate2/installation.html)",
          "[硬件支持页面](https://opennmt.net/CTranslate2/hardware_support.html)",
          "[量化页面](https://opennmt.net/CTranslate2/quantization.html)",
          "[GitHub上的README](https://github.com/OpenNMT/CTranslate2#readme)",
          "[仓库中的安装说明](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md)",
          "[4.9.5版本发布页](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)",
          "[5.0版本路线图](https://github.com/OpenNMT/CTranslate2/issues/2219)",
          "[CUDA 13支持请求](https://github.com/OpenNMT/CTranslate2/issues/1933)",
          "[Transformers 指南](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)",
          "[快速入门](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)",
          "[并行执行指南](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md)",
          "[faster-whisper](https://github.com/SYSTRAN/faster-whisper)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[faster-whisper评测](/zh/power-local-llm/faster-whisper-review):基于CTranslate2的语音识别。",
          "[Argos Translate评测](/zh/power-local-llm/argos-translate-review):离线翻译。",
          "[OpenVINO评测](/zh/power-local-llm/openvino-review):Intel工具包。",
          "[本地AI应用目录](/zh/directory):集中查看所有工具。"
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
    theme: "Overview & Reference",
    title: "مراجعة CTranslate2: المحرك خلف faster-whisper",
    seoTitle: "مراجعة CTranslate2: المحرك خلف faster-whisper",
    intro: "CTranslate2 مكتبة C++ وPython برخصة MIT تشغّل نماذج Transformer على المعالج أو بطاقة الرسوميات لديك، ويجري صيانتها ضمن مشروع OpenNMT. وهي محرك استدلال للمطورين. تغطي هذه المراجعة الإعداد والعتاد والنماذج المحلية والاستخدام والأخطاء الشائعة والبدائل.",
    metaDescription: "CTranslate2 محرك مجاني برخصة MIT يعمل خلف faster-whisper، ويشغّل نماذج Transformer المحوَّلة على CPU أو GPU لديك. الإعداد والعتاد والأخطاء.",
    twitterDescription: "مراجعة CTranslate2: المحرك المجاني خلف faster-whisper، مع خطوات الإعداد ومتطلبات العتاد والنماذج المحلية.",
    audience: "المطورون الذين يريدون دمج نماذج الترجمة أو التفريغ الصوتي أو اللغة في برامجهم ومعرفة حدود العتاد والإعداد أولاً.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CTranslate2 review",
    targetKeywords: [
      "مراجعة ctranslate2",
      "ctranslate2",
      "تثبيت ctranslate2",
      "ctranslate2 apple silicon",
      "ctranslate2 cuda",
      "تكميم ctranslate2",
      "opennmt ctranslate2"
    ],
    current_models_mentioned: [
      "Whisper",
      "NLLB",
      "Llama",
      "Qwen",
      "Gemma",
      "Mistral"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD ROCm",
      "Apple Silicon",
      "x86-64",
      "AArch64"
    ],
    leadAnswerBlock: "**CTranslate2 هو المحرك المجاني خلف faster-whisper: يشغّل نماذج Transformer المحوَّلة على CPU أو GPU لديك، بأوزان مكمّمة تصل إلى 4 بتات على البطاقات المدعومة.** ويتعامل أيضاً مع نماذج الترجمة مثل NLLB ومولّدات النص مثل Llama. وعلى Mac حدّد `device=\"mps\"` لاستخدام معالج رسوميات Apple (تجريبي).",
    quickAnswerTop: {
      ar: {
        question: "ما هو CTranslate2؟",
        answer: "محرك استدلال مجاني برخصة MIT بلغتي C++ وPython لنماذج Transformer، وهو المحرك خلف faster-whisper. تحوّل النموذج مرة واحدة ثم تستدعيه من برنامجك على CPU أو GPU.",
        bullets: [
          "يدعم الترجمة والتعرف على الكلام بنموذج Whisper وتوليد النصوص ونماذج الترميز.",
          "تحتاج الحزم الجاهزة إلى CUDA 12.x لبطاقات NVIDIA.",
          "تُنزَّل حزم بطاقات AMD بشكل منفصل من GitHub."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "الإجابة السريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو CTranslate2؟",
        anchor: "what-is-ctranslate2"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "كيفية إعداد CTranslate2",
        anchor: "setup"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "النماذج التي تعمل محلياً",
        anchor: "local-models"
      },
      {
        label: "الميزات",
        anchor: "key-features"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "الحدود والنقاط المفتوحة",
        anchor: "who-should-not-use"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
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
            text: "CTranslate2 مكتبة تقول المشروع إنها تشغّل نموذج ذكاء اصطناعي محوَّلاً أسرع وبذاكرة أقل من أطر التدريب العامة."
          },
          {
            type: "plain-terms",
            text: "تضيفها إلى برنامجك الخاص؛ لا توجد نافذة للكتابة فيها."
          }
        ],
        items: [
          "الإصدار: [4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5) بتاريخ 24 ديسمبر 2026؛ و[آخر commit](https://github.com/OpenNMT/CTranslate2/commits/master) بتاريخ 30 ديسمبر 2026.",
          "أنواع النماذج: الترجمة والتعرف على الكلام بنموذج Whisper وتوليد النصوص ومرمّزات النص.",
          "نماذج أصغر: أوزان 8 بت و16 بت وAWQ بأربعة بتات.",
          "السعر: مجاني برخصة MIT."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبره PromptQuorum عملياً. يستند إلى التوثيق الرسمي والمستودع كما قُرئا في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت CTranslate2",
        content: "**تحقّق من الجهاز الذي سيستخدمه كودك فعلاً ومن أن نموذجك مدعوم.**",
        items: [
          "Mac: يصف ملف [README](https://github.com/OpenNMT/CTranslate2#readme) واجهة Apple Metal بأنها تجريبية؛ تختارها عبر `device=\"mps\"` بينما يبقى `auto` على المعالج المركزي.",
          "NVIDIA: يطلب [دليل التثبيت في المستودع](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md) CUDA 12.x ويقول إن cuDNN غير مطلوب؛ وكان [موقع التوثيق](https://opennmt.net/CTranslate2/installation.html) عند قراءته لا يزال يذكر cuDNN 8 لنماذج الكلام.",
          "Jetson: حزم ARM الجاهزة على PyPI تعمل بالمعالج فقط، واستخدام GPU يتطلب البناء من المصدر.",
          "CUDA 13: دعمه [طلب لا يزال مفتوحاً](https://github.com/OpenNMT/CTranslate2/issues/1933).",
          "لا يوجد خادم API مدمج. يشير README إلى [مشروع خادم ويب منفصل](https://github.com/jordimas/ctranslate2-web-server) بواجهة متوافقة مع OpenAI."
        ],
        note: "قُرئت المصادر في 1 يناير 2027."
      },
      overview: {
        id: "what-is-ctranslate2",
        title: "ما هو CTranslate2؟",
        content: [
          "**CTranslate2 بيئة تشغيل خاصة بنماذج Transformer توفّر الذاكرة والوقت عبر تكميم الأوزان ودمج الطبقات وإعادة ترتيب الدفعات.** حقوق النشر لشركة SYSTRAN ومؤلفي OpenNMT.",
          "تشمل نماذج الترميز وفك الترميز مثل NLLB وT5 وWhisper، ونماذج التوليد مثل Llama وMistral وGemma وQwen، والمرمّزات مثل BERT. ودعم تحويل النص إلى كلام موصوف بأنه تجريبي. وتبنى أدوات مثل [faster-whisper](/ar/power-local-llm/faster-whisper-review) فوقها. ويذكر README أيضاً نموذج Silero VAD v6 لكشف النشاط الصوتي."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**أمر pip واحد يثبّت حزمة Python على Linux وmacOS وWindows.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "Python",
            "طريقة الحصول": "`pip install ctranslate2`"
          },
          {
            "الخيار": "Docker",
            "طريقة الحصول": "[الصور في سجل GitHub](https://github.com/OpenNMT/CTranslate2/pkgs/container/ctranslate2)"
          },
          {
            "الخيار": "بطاقة AMD",
            "طريقة الحصول": "[حزم ROCm في صفحة الإصدار](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[opennmt.net/CTranslate2](https://opennmt.net/CTranslate2)"
          },
          {
            "الخيار": "الكود المصدري",
            "طريقة الحصول": "[OpenNMT/CTranslate2](https://github.com/OpenNMT/CTranslate2)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني، MIT"
          }
        ],
        note: "يلزم طرفية وبيئة برمجة. ولم نعثر على صفحة سياسة خصوصية في موقع التوثيق."
      },
      requirements: {
        id: "requirements",
        title: "المتطلبات",
        itemHeadings: true,
        content: [
          "**متطلبات المعالج المركزي متواضعة، ولكل مسار GPU شروط إضافية.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "Python",
            "ما تقوله المصادر": "3.9 أو أحدث"
          },
          {
            "البند": "المعالج",
            "ما تقوله المصادر": "x86-64 مع SSE 4.1 أو ARM64"
          },
          {
            "البند": "بطاقة NVIDIA",
            "ما تقوله المصادر": "Compute Capability 3.5 فأعلى وCUDA 12.x"
          },
          {
            "البند": "بطاقة AMD",
            "ما تقوله المصادر": "RDNA 2 أو RDNA 3 (RX 6000 / 7000)"
          },
          {
            "البند": "GPU من Apple",
            "ما تقوله المصادر": "Apple Silicon وmacOS 11 فأحدث، تجريبي"
          }
        ],
        note: "ينطبق ذلك على الحزم الجاهزة؛ راجع [صفحة دعم العتاد](https://opennmt.net/CTranslate2/hardware_support.html). وتعتمد الذاكرة المطلوبة على النموذج."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد CTranslate2",
        content: [
          "**ثبّت الحزمة، وحوّل النموذج مرة واحدة، ثم حمّل المجلد المحوَّل.**"
        ],
        numberedItems: [
          "ثبّت المكتبة ومتطلبات أداة التحويل: `pip install ctranslate2 \"transformers[torch]\" sentencepiece`.",
          "حوّل نموذجاً، مثل مترجم OPUS-MT من الإنجليزية إلى الألمانية: `ct2-transformers-converter --model Helsinki-NLP/opus-mt-en-de --output_dir opus-mt-en-de`.",
          "حمّل المجلد المحوَّل في Python: `translator = ctranslate2.Translator(\"opus-mt-en-de\", device=\"cpu\")`.",
          "حوّل النص إلى رموز بمُجزّئ Hugging Face الخاص بالنموذج، واستدعِ `translate_batch`، ثم فكّ ترميز الناتج ([دليل Transformers](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**الترجمة.** تعيد `translator.translate_batch([tokens])` الرموز المترجمة؛ وتجزئة النص تتم خارج المكتبة ([البدء السريع](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)).",
          "**توليد النص.** `ctranslate2.Generator(model_dir).generate_batch([start_tokens])`.",
          "**بطاقة NVIDIA أو AMD.** مرّر `device=\"cuda\"`؛ وتستخدم حزم ROCm الاسم نفسه.",
          "**خيوط المعالج.** يحدد `intra_threads` عدد الخيوط لكل دفعة (الافتراضي 4)، و`inter_threads` عدد العمال المتوازين ([دليل التوازي](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md))."
        ]
      },
      localModels: {
        id: "local-models",
        title: "النماذج التي تعمل محلياً",
        content: [
          "**تعمل النماذج المدعومة بالكامل على جهازك بعد تحويلها.**"
        ],
        items: [
          "الترجمة: NLLB وM2M-100 وOPUS-MT وMarianMT وT5 وBART.",
          "توليد النص: عائلات Llama وMistral وGemma وQwen وPhi.",
          "الكلام: Whisper، وأصغر مثال في الدليل هو `openai/whisper-tiny`.",
          "الحجم: يبيّن [جدول المثال](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quantization.md) في المشروع أن Transformer أساسياً يتقلص من 364 ميجابايت بصيغة float32 إلى 100 ميجابايت بصيغة int8.",
          "تراخيص النماذج منفصلة عن رخصة المحرك."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**الميزات التالية موثّقة من المشروع.**"
        ],
        items: [
          "التكميم عند التحويل أو عند تحميل النموذج.",
          "اختيار تلقائي لتعليمات المعالج وواجهة الحساب على x86-64.",
          "معالجة الدفعات بالتوازي على أنوية المعالج أو عدة بطاقات.",
          "توازي الموترات لتقسيم نموذج كبير على عدة بطاقات عبر Open MPI.",
          "أدوات تحويل لكل من Transformers وFairseq وMarian وOPUS-MT وOpenNMT-py وOpenNMT-tf وEole."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "تعمل CTranslate2 داخل عملية برنامجك وتقرأ مجلد نموذج على قرصك. وبإمكان أدوات التحويل تنزيل نموذج من Hugging Face Hub، وتلك الخطوة تحتاج إلى اتصال.",
          "لا يصف README ولا دليل التثبيت أي قياس عن بُعد. وهذا ليس تدقيقاً للكود."
        ],
        callouts: [
          {
            type: "note",
            text: "تراخيص النماذج منفصلة عن رخصة MIT للمحرك. راجع ترخيص كل نموذج تحوّله."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "المطورون الذين يدمجون الترجمة أو التفريغ في تطبيقات Python أو C++.",
          "الفرق التي تحتاج إلى خفض الذاكرة على خوادم المعالج بأوزان 8 بت.",
          "من لديه نموذج مدعوم ويريد التحكم في الخيوط والدفعات."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "الحدود والنقاط المفتوحة",
        items: [
          "إذا أردت نافذة محادثة جاهزة: فهذه مكتبة.",
          "إذا لم تكن بنية نموذجك في القائمة: توضّح [الأسئلة الشائعة](https://opennmt.net/CTranslate2/faq.html) أن المخطط الحسابي يُعاد تعريفه في الكود، فلا تتحول البنى غير المدعومة.",
          "إذا اعتمدت على المقاييس المنشورة: جدول README قيس بالإصدار 3.6.0، وتحديثه مدرج في خارطة الطريق.",
          "تغييرات مخطط لها: تقترح [خارطة طريق 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219) إسقاط AVX وSSE4.1 واختيار GPU من Apple تلقائياً. هذه خطط وليست السلوك الحالي."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقع أن يستخدم `auto` معالج رسوميات Mac.** على Apple Silicon يختار المعالج المركزي.",
          "**تمرير نص خام.** تعمل المكتبة على الرموز، فعليك تجزئة النص وإعادته بنفسك ([البدء السريع](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)).",
          "**إغفال الرموز الخاصة.** إن لم تستخدم مُجزّئ Hugging Face فأضف رموز النهاية التي يتوقعها نموذج Transformers ([الدليل](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)).",
          "**غياب بيئة التشغيل على Windows.** يلزم Visual C++ runtime ([دليل التثبيت](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "البدائل",
        itemHeadings: true,
        columns: [
          "الأداة",
          "التركيز",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "الأداة": "[OpenVINO](/ar/power-local-llm/openvino-review)",
            "التركيز": "معالجات وبطاقات وNPU من Intel",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "حزمة أدوات لأنواع نماذج عديدة"
          },
          {
            "الأداة": "[LMDeploy](/ar/power-local-llm/lmdeploy-review)",
            "التركيز": "Linux مع CUDA",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "حزمة أدوات لتقديم النماذج اللغوية"
          },
          {
            "الأداة": "[candle-vllm](/ar/power-local-llm/candle-vllm-review)",
            "التركيز": "CUDA أو Apple Metal",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "خادم متوافق مع OpenAI"
          }
        ],
        note: "اختر CTranslate2 إذا كانت نماذج الترجمة أو Whisper مهمة وأردت اعتماديات قليلة."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل تشغّل CTranslate2 ملفات GGUF؟",
            a: "المسار الموثّق هو التحويل من الأطر المذكورة؛ وGGUF ليس ضمن أدوات التحويل."
          },
          {
            q: "هل تبقى النماذج المحوَّلة القديمة صالحة؟",
            a: "يعلن المشروع التوافق مع الإصدارات السابقة. وقد لا يُحمَّل في إصدار أقدم نموذج حُوِّل بإصدار أحدث."
          },
          {
            q: "هل توجد واجهة ويب رسمية؟",
            a: "ليست ضمن المكتبة. يذكر التوثيق خادم REST الخاص بـ OpenNMT-py ويربط README بمشروع خادم منفصل."
          },
          {
            q: "هل يقلّل int8 الجودة؟",
            a: "يقول المشروع إن التكميم يفقد القليل من الدقة أو لا يفقد شيئاً."
          },
          {
            q: "هل يعمل CTranslate2 مع CUDA 13؟",
            a: "تستخدم الحزم الجاهزة CUDA 12.x. ودعم CUDA 13 [طلب لا يزال مفتوحاً](https://github.com/OpenNMT/CTranslate2/issues/1933)؛ وتخطط [خارطة طريق 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219) للبناء من المصدر مع CUDA 13 بينما تبقى حزم wheel الرسمية على CUDA 12.8."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "تناسب CTranslate2 المطورين الذين يريدون تشغيل نموذج Transformer مدعوم داخل برنامجهم بذاكرة قليلة. حدّد الجهاز صراحة على Mac وتحقّق من إصدار CUDA على أنظمة NVIDIA. وإن أردت خادماً أو تطبيق محادثة جاهزاً فاختر غيرها."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[توثيق CTranslate2](https://opennmt.net/CTranslate2)",
          "[صفحة التثبيت](https://opennmt.net/CTranslate2/installation.html)",
          "[صفحة دعم العتاد](https://opennmt.net/CTranslate2/hardware_support.html)",
          "[صفحة التكميم](https://opennmt.net/CTranslate2/quantization.html)",
          "[ملف README على GitHub](https://github.com/OpenNMT/CTranslate2#readme)",
          "[دليل التثبيت في المستودع](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md)",
          "[الإصدار 4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)",
          "[خارطة طريق الإصدار 5.0](https://github.com/OpenNMT/CTranslate2/issues/2219)",
          "[طلب دعم CUDA 13](https://github.com/OpenNMT/CTranslate2/issues/1933)",
          "[دليل Transformers](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)",
          "[البدء السريع](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)",
          "[دليل التنفيذ المتوازي](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md)",
          "[faster-whisper](https://github.com/SYSTRAN/faster-whisper)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة faster-whisper](/ar/power-local-llm/faster-whisper-review) — تحويل الكلام إلى نص مبني على CTranslate2.",
          "[مراجعة Argos Translate](/ar/power-local-llm/argos-translate-review) — ترجمة دون اتصال.",
          "[مراجعة OpenVINO](/ar/power-local-llm/openvino-review) — حزمة أدوات Intel.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — كل الأدوات في مكان واحد."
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
    theme: "Overview & Reference",
    title: "CTranslate2 리뷰: faster-whisper의 엔진",
    seoTitle: "CTranslate2 리뷰: faster-whisper의 엔진",
    intro: "CTranslate2는 자신의 CPU나 GPU에서 Transformer 모델을 실행하는 MIT 라이선스의 C++/Python 라이브러리이며 OpenNMT 프로젝트에서 관리합니다. 개발자용 추론 엔진입니다. 이 리뷰에서는 설치, 하드웨어, 로컬 모델, 사용법, 흔한 실수, 대안을 다룹니다.",
    metaDescription: "CTranslate2는 faster-whisper를 움직이는 무료 MIT 엔진으로, 변환한 Transformer 모델을 CPU나 GPU에서 실행합니다. 설치, 하드웨어, 흔한 실수 안내.",
    twitterDescription: "CTranslate2 리뷰: faster-whisper를 움직이는 무료 MIT 엔진. 설치 방법, 하드웨어 요구 사항, 로컬 모델을 설명합니다.",
    audience: "번역, 음성 전사, 언어 모델을 자신의 프로그램에 넣으려 하며 하드웨어와 설정 제한을 먼저 알아야 하는 개발자를 위한 글입니다.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "CTranslate2 review",
    targetKeywords: [
      "ctranslate2 리뷰",
      "ctranslate2",
      "ctranslate2 설치",
      "ctranslate2 apple silicon",
      "ctranslate2 cuda",
      "ctranslate2 양자화",
      "opennmt ctranslate2"
    ],
    current_models_mentioned: [
      "Whisper",
      "NLLB",
      "Llama",
      "Qwen",
      "Gemma",
      "Mistral"
    ],
    current_hardware_mentioned: [
      "NVIDIA GPU",
      "AMD ROCm",
      "Apple Silicon",
      "x86-64",
      "AArch64"
    ],
    leadAnswerBlock: "**CTranslate2는 faster-whisper를 움직이는 무료 엔진으로, 변환한 Transformer 모델을 내 CPU나 GPU에서 실행하며 지원 GPU에서는 4비트 가중치까지 지원합니다.** NLLB 같은 번역 모델과 Llama 같은 텍스트 생성 모델도 다룹니다. Mac에서 Apple GPU(실험 기능)를 쓰려면 `device=\"mps\"`를 지정합니다.",
    quickAnswerTop: {
      ko: {
        question: "CTranslate2란 무엇입니까?",
        answer: "Transformer 모델용 무료 MIT 라이선스 C++/Python 추론 엔진이며 faster-whisper의 기반입니다. 모델을 한 번 변환한 뒤 자신의 프로그램에서 CPU나 GPU로 호출합니다.",
        bullets: [
          "번역, Whisper 음성 인식, 텍스트 생성, 인코더 모델을 지원합니다.",
          "미리 빌드된 패키지로 NVIDIA GPU를 쓰려면 CUDA 12.x가 필요합니다.",
          "AMD GPU용 패키지는 GitHub에서 따로 받습니다."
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
        label: "설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "CTranslate2란?",
        anchor: "what-is-ctranslate2"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "요구 사항",
        anchor: "requirements"
      },
      {
        label: "CTranslate2 설치와 설정 방법",
        anchor: "setup"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "로컬에서 실행되는 모델",
        anchor: "local-models"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "누구에게 맞나",
        anchor: "who-should-use"
      },
      {
        label: "한계와 미확인 사항",
        anchor: "who-should-not-use"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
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
            text: "CTranslate2는 변환한 AI 모델을 일반 학습 프레임워크보다 빠르고 적은 메모리로 실행한다고 프로젝트가 설명하는 라이브러리입니다."
          },
          {
            type: "plain-terms",
            text: "자신의 프로그램에 넣어 쓰며, 글을 입력하는 화면은 없습니다."
          }
        ],
        items: [
          "버전: [4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)는 2026년 12월 24일에 나왔고, [최근 커밋](https://github.com/OpenNMT/CTranslate2/commits/master)은 2026년 12월 30일입니다.",
          "모델 유형: 번역, Whisper 음성 인식, 텍스트 생성, 텍스트 인코더.",
          "경량화: 8비트, 16비트, 4비트 AWQ 가중치를 지원합니다.",
          "가격: 무료, MIT 라이선스."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum이 직접 테스트하지 않았습니다. 2027년 1월 1일에 읽은 공식 문서와 저장소를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "CTranslate2 설치 전에",
        content: "**코드가 실제로 어떤 장치를 쓰는지, 모델이 지원 목록에 있는지 확인하십시오.**",
        items: [
          "Mac: [README](https://github.com/OpenNMT/CTranslate2#readme)는 Apple Metal 백엔드를 실험 기능이라고 설명합니다. `device=\"mps\"`로 선택하며 `auto`는 CPU에 머뭅니다.",
          "NVIDIA: [저장소의 설치 안내](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md)는 CUDA 12.x를 요구하고 cuDNN은 필요 없다고 합니다. 읽을 당시 [문서 사이트](https://opennmt.net/CTranslate2/installation.html)에는 음성 모델용 cuDNN 8 안내가 남아 있었습니다.",
          "Jetson: PyPI의 ARM용 패키지는 CPU 전용이며 GPU를 쓰려면 소스에서 빌드해야 합니다.",
          "CUDA 13: 지원은 [아직 열려 있는 요청](https://github.com/OpenNMT/CTranslate2/issues/1933)입니다.",
          "API 서버는 내장되어 있지 않습니다. README는 OpenAI 호환 API를 갖춘 [별도 웹 서버 프로젝트](https://github.com/jordimas/ctranslate2-web-server)를 안내합니다."
        ],
        note: "2027년 1월 1일에 확인했습니다."
      },
      overview: {
        id: "what-is-ctranslate2",
        title: "CTranslate2란?",
        content: [
          "**CTranslate2는 가중치 양자화, 레이어 융합, 배치 재정렬로 메모리와 시간을 아끼는 Transformer 전용 실행 환경입니다.** 저작권은 SYSTRAN과 OpenNMT 저자에게 있습니다.",
          "NLLB, T5, Whisper 같은 인코더-디코더 모델과 Llama, Mistral, Gemma, Qwen 같은 생성 모델, BERT 같은 인코더를 지원합니다. 음성 합성은 실험 기능으로 표시되어 있습니다. [faster-whisper](/ko/power-local-llm/faster-whisper-review) 같은 도구도 이 위에서 동작합니다. README에는 음성 활동 감지 모델 Silero VAD v6도 올라 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**pip 명령 하나로 Linux, macOS, Windows에 Python 패키지를 설치합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "Python",
            "받는 방법": "`pip install ctranslate2`"
          },
          {
            "항목": "Docker",
            "받는 방법": "[GitHub 레지스트리 이미지](https://github.com/OpenNMT/CTranslate2/pkgs/container/ctranslate2)"
          },
          {
            "항목": "AMD GPU",
            "받는 방법": "[릴리스 페이지의 ROCm 패키지](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[opennmt.net/CTranslate2](https://opennmt.net/CTranslate2)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[OpenNMT/CTranslate2](https://github.com/OpenNMT/CTranslate2)"
          },
          {
            "항목": "가격",
            "받는 방법": "무료, MIT"
          }
        ],
        note: "터미널과 개발 환경이 필요합니다. 문서 사이트에서 개인정보처리방침은 찾지 못했습니다."
      },
      requirements: {
        id: "requirements",
        title: "요구 사항",
        itemHeadings: true,
        content: [
          "**CPU 조건은 가볍고, GPU는 방식마다 조건이 추가됩니다.**"
        ],
        columns: [
          "구분",
          "출처 내용"
        ],
        rows: [
          {
            "구분": "Python",
            "출처 내용": "3.9 이상"
          },
          {
            "구분": "프로세서",
            "출처 내용": "SSE 4.1 지원 x86-64 또는 ARM64"
          },
          {
            "구분": "NVIDIA GPU",
            "출처 내용": "Compute Capability 3.5 이상, CUDA 12.x"
          },
          {
            "구분": "AMD GPU",
            "출처 내용": "RDNA 2 또는 RDNA 3 (RX 6000 / 7000)"
          },
          {
            "구분": "Apple GPU",
            "출처 내용": "Apple Silicon, macOS 11 이상, 실험 기능"
          }
        ],
        note: "미리 빌드된 패키지 기준입니다. [하드웨어 지원 페이지](https://opennmt.net/CTranslate2/hardware_support.html)를 참고하십시오. 필요한 메모리는 모델에 따라 다릅니다."
      },
      setup: {
        id: "setup",
        title: "CTranslate2 설치와 설정 방법",
        content: [
          "**패키지를 설치하고 모델을 한 번 변환한 뒤 변환된 폴더를 불러옵니다.**"
        ],
        numberedItems: [
          "라이브러리와 변환 도구에 필요한 항목을 설치합니다: `pip install ctranslate2 \"transformers[torch]\" sentencepiece`.",
          "모델을 변환합니다. 예로 OPUS-MT 영어-독일어 번역 모델입니다: `ct2-transformers-converter --model Helsinki-NLP/opus-mt-en-de --output_dir opus-mt-en-de`.",
          "변환된 폴더를 Python에서 불러옵니다: `translator = ctranslate2.Translator(\"opus-mt-en-de\", device=\"cpu\")`.",
          "모델의 Hugging Face 토크나이저로 문장을 토큰으로 바꾸고 `translate_batch`를 호출한 뒤 출력을 디코딩합니다([Transformers 안내](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md))."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        items: [
          "**번역.** `translator.translate_batch([tokens])`는 번역된 토큰을 돌려줍니다. 토큰화는 라이브러리 밖에서 합니다([빠른 시작](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)).",
          "**텍스트 생성.** `ctranslate2.Generator(model_dir).generate_batch([start_tokens])`.",
          "**NVIDIA 또는 AMD GPU.** `device=\"cuda\"`를 지정합니다. ROCm wheel도 같은 이름을 씁니다.",
          "**CPU 스레드.** `intra_threads`는 배치당 스레드 수(기본 4), `inter_threads`는 병렬 워커 수입니다([병렬 실행 안내](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md))."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬에서 실행되는 모델",
        content: [
          "**지원 모델은 변환 후 전부 내 컴퓨터에서 실행됩니다.**"
        ],
        items: [
          "번역: NLLB, M2M-100, OPUS-MT, MarianMT, T5, BART.",
          "텍스트 생성: Llama, Mistral, Gemma, Qwen, Phi 계열.",
          "음성: Whisper. 안내의 가장 작은 예는 `openai/whisper-tiny`입니다.",
          "크기: 프로젝트의 [예시 표](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quantization.md)에서 기본 Transformer는 float32 364MB에서 int8 100MB로 줄어듭니다.",
          "모델 라이선스는 엔진 라이선스와 별개입니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**다음은 프로젝트가 문서화한 기능입니다.**"
        ],
        items: [
          "변환할 때 또는 모델을 불러올 때 양자화합니다.",
          "x86-64에서 CPU 명령어 집합과 연산 백엔드를 자동으로 고릅니다.",
          "CPU 코어나 여러 GPU에서 배치를 병렬 처리합니다.",
          "Open MPI를 이용한 텐서 병렬로 큰 모델을 여러 GPU에 나눕니다.",
          "Transformers, Fairseq, Marian, OPUS-MT, OpenNMT-py, OpenNMT-tf, Eole용 변환 도구가 있습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "CTranslate2는 자신의 프로세스 안에서 실행되며 디스크의 모델 폴더를 사용합니다. 변환 도구는 Hugging Face Hub에서 모델을 내려받을 수 있어 이 단계에는 네트워크가 필요합니다.",
          "README와 설치 안내에는 원격 측정에 대한 설명이 없습니다. 코드를 감사한 것은 아닙니다."
        ],
        callouts: [
          {
            type: "note",
            text: "모델 라이선스는 엔진의 MIT 라이선스와 별개입니다. 변환하는 모델마다 라이선스를 확인하십시오."
          }
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "누구에게 맞나",
        items: [
          "Python이나 C++ 애플리케이션에 번역 또는 전사 기능을 넣는 개발자.",
          "8비트 가중치로 CPU 서버의 메모리를 줄여야 하는 팀.",
          "지원되는 모델을 갖고 있고 스레드와 배치를 직접 조절하려는 사용자."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "한계와 미확인 사항",
        items: [
          "바로 쓰는 채팅 창이 필요한 경우: 이것은 라이브러리입니다.",
          "모델 구조가 목록에 없는 경우: [FAQ](https://opennmt.net/CTranslate2/faq.html)에 따르면 계산 그래프를 코드에서 다시 정의하므로 지원되지 않는 구조는 변환할 수 없습니다.",
          "공개 벤치마크에 의존하는 경우: README 표는 3.6.0 버전으로 측정했고 갱신은 로드맵에 있습니다.",
          "예정된 변화: [5.0 로드맵](https://github.com/OpenNMT/CTranslate2/issues/2219)은 AVX와 SSE4.1 지원을 없애고 Apple GPU를 자동 선택하자고 제안합니다. 현재 동작이 아니라 계획입니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**`auto`가 Mac GPU를 쓴다고 생각하기.** Apple Silicon에서는 CPU를 선택합니다.",
          "**원문 텍스트를 그대로 넘기기.** 라이브러리는 토큰을 다루므로 토큰화와 복원은 직접 합니다([빠른 시작](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)).",
          "**특수 토큰 누락.** Hugging Face 토크나이저를 쓰지 않으면 Transformers 모델이 기대하는 종료 토큰을 추가해야 합니다([안내](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)).",
          "**Windows 런타임 누락.** Visual C++ 런타임이 필요합니다([설치 안내](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md))."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "대안",
        itemHeadings: true,
        columns: [
          "도구",
          "중점",
          "라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "도구": "[OpenVINO](/ko/power-local-llm/openvino-review)",
            "중점": "Intel CPU, GPU, NPU",
            "라이선스": "Apache-2.0",
            "주요 차이": "다양한 모델용 툴킷"
          },
          {
            "도구": "[LMDeploy](/ko/power-local-llm/lmdeploy-review)",
            "중점": "CUDA가 있는 Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "LLM 서빙 툴킷"
          },
          {
            "도구": "[candle-vllm](/ko/power-local-llm/candle-vllm-review)",
            "중점": "CUDA 또는 Apple Metal",
            "라이선스": "MIT",
            "주요 차이": "OpenAI 호환 서버"
          }
        ],
        note: "번역이나 Whisper 계열 모델이 중요하고 의존성을 줄이고 싶다면 CTranslate2가 맞습니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "GGUF 파일을 실행할 수 있습니까?",
            a: "문서화된 방법은 안내된 프레임워크에서 변환하는 것이며 GGUF는 변환 도구에 없습니다."
          },
          {
            q: "예전에 변환한 모델도 계속 작동합니까?",
            a: "프로젝트는 하위 호환성을 밝힙니다. 새 버전으로 변환한 모델은 이전 버전에서 열리지 않을 수 있습니다."
          },
          {
            q: "공식 웹 API가 있습니까?",
            a: "라이브러리 자체에는 없습니다. 문서는 OpenNMT-py REST 서버를, README는 별도 서버 프로젝트를 언급합니다."
          },
          {
            q: "int8을 쓰면 품질이 떨어집니까?",
            a: "프로젝트는 양자화에 따른 정확도 손실이 거의 없다고 설명합니다."
          },
          {
            q: "CTranslate2는 CUDA 13에서 작동합니까?",
            a: "미리 빌드된 패키지는 CUDA 12.x를 사용합니다. CUDA 13 지원은 [아직 열려 있는 요청](https://github.com/OpenNMT/CTranslate2/issues/1933)입니다. [5.0 로드맵](https://github.com/OpenNMT/CTranslate2/issues/2219)은 CUDA 13 소스 빌드를 계획하며 공식 wheel은 CUDA 12.8을 유지합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "CTranslate2는 지원되는 Transformer 모델을 적은 메모리로 자신의 소프트웨어에서 실행하려는 개발자에게 맞습니다. Mac에서는 장치를 명시하고 NVIDIA 시스템에서는 CUDA 버전을 확인하십시오. 바로 쓰는 서버나 채팅 앱이 필요하면 다른 도구를 고르십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[CTranslate2 문서](https://opennmt.net/CTranslate2)",
          "[설치 페이지](https://opennmt.net/CTranslate2/installation.html)",
          "[하드웨어 지원 페이지](https://opennmt.net/CTranslate2/hardware_support.html)",
          "[양자화 페이지](https://opennmt.net/CTranslate2/quantization.html)",
          "[GitHub README](https://github.com/OpenNMT/CTranslate2#readme)",
          "[저장소의 설치 안내](https://github.com/OpenNMT/CTranslate2/blob/master/docs/installation.md)",
          "[릴리스 4.9.5](https://github.com/OpenNMT/CTranslate2/releases/tag/v4.9.5)",
          "[5.0 버전 로드맵](https://github.com/OpenNMT/CTranslate2/issues/2219)",
          "[CUDA 13 지원 요청](https://github.com/OpenNMT/CTranslate2/issues/1933)",
          "[Transformers 안내](https://github.com/OpenNMT/CTranslate2/blob/master/docs/guides/transformers.md)",
          "[빠른 시작](https://github.com/OpenNMT/CTranslate2/blob/master/docs/quickstart.md)",
          "[병렬 실행 안내](https://github.com/OpenNMT/CTranslate2/blob/master/docs/parallel.md)",
          "[faster-whisper](https://github.com/SYSTRAN/faster-whisper)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[faster-whisper 리뷰](/ko/power-local-llm/faster-whisper-review) — CTranslate2 기반 음성 인식.",
          "[Argos Translate 리뷰](/ko/power-local-llm/argos-translate-review) — 오프라인 번역.",
          "[OpenVINO 리뷰](/ko/power-local-llm/openvino-review) — Intel 툴킷.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 모든 도구를 한곳에서."
        ]
      }
    }
  }
}
