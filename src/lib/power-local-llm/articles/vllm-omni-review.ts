// Power Local LLM — FeatureAppPost review: vLLM-Omni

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
    "theme": "Overview & Reference",
    "title": "vLLM-Omni Review: Serve Image, Audio and Video Models",
    "seoTitle": "vLLM-Omni Review: Serve Image, Audio and Video Models",
    "intro": "vLLM-Omni is an Apache-2.0 framework that extends vLLM to serve models that handle text, images, audio, video and robot actions. This review draws on the [project documentation](https://docs.vllm.ai/projects/vllm-omni/en/latest/), repository and releases.",
    "metaDescription": "vLLM-Omni review: one OpenAI-compatible server for image, audio, video and omni models on your own GPUs. Setup, version pairing and hardware.",
    "twitterDescription": "vLLM-Omni review: serve image, audio and video models on your own GPUs with an OpenAI-compatible server.",
    "audience": "Developers who want to serve local AI models for images, audio or video and need the setup limits first.",
    "readTime": "6 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM-Omni Review",
    "targetKeywords": [
      "vLLM-Omni review",
      "vLLM-Omni install",
      "vLLM-Omni requirements",
      "vLLM-Omni Windows",
      "vLLM omni modality",
      "multimodal model serving"
    ],
    "current_models_mentioned": [
      "Qwen3-Omni-30B",
      "Z-Image-Turbo"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "H100"
    ],
    "originalSource": "https://docs.vllm.ai/projects/vllm-omni/en/latest/",
    "nugget": {
      "angle": "Image, audio and video models",
      "fact": "vLLM-Omni extends vLLM to diffusion and other non-autoregressive models and serves them through an OpenAI-compatible API server.",
      "sourceUrl": "https://github.com/vllm-project/vllm-omni",
      "readDate": "2027-01-01"
    },
    "leadAnswerBlock": "**vLLM-Omni serves image, audio, video and omni models on your own Linux GPU servers through an OpenAI-compatible API.** It extends vLLM to diffusion and other non-autoregressive models, per the project. Install release 0.36.0 together with vLLM 0.36.0.",
    "quickAnswerTop": {
      "en": {
        "question": "Which vLLM version does vLLM-Omni need?",
        "answer": "The one with the same major and minor number. The [quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) pairs vLLM 0.36.0 with vLLM-Omni 0.36.0; a mismatch triggers a warning on import.",
        "bullets": [
          "The quickstart lists Linux and Python 3.12.",
          "The GPU guide says Windows is not natively supported.",
          "[0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0) was released on 31 December 2026."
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
        "label": "Before You Install vLLM-Omni",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is vLLM-Omni?",
        "anchor": "what-is-vllm-omni"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up vLLM-Omni",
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
      },
      {
        "label": "Who Should Use It and Who Should Not",
        "anchor": "who-should-use"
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
            "text": "vLLM-Omni adds multimodal and diffusion model serving to vLLM, with an OpenAI-compatible server."
          },
          {
            "type": "plain-terms",
            "text": "It lets one server run models that make pictures, speech or video, as well as text."
          }
        ],
        "items": [
          "Current version: 0.36.0, released 31 December 2026 and paired with vLLM 0.36.0.",
          "Licence: Apache 2.0, under the vLLM project.",
          "Platforms named in the docs include NVIDIA, AMD ROCm, Intel XPU and several NPUs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review rests on the project’s documentation, repository and releases."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install vLLM-Omni",
        "content": "**Check these points before you choose it.**",
        "items": [
          "Versions: keep vLLM and vLLM-Omni on the same major and minor release ([quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)).",
          "Platform: Linux only in the [GPU guide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/), with NVIDIA compute capability 7.5 or higher for CUDA.",
          "Memory: the docs say the Qwen3-Omni-30B example was verified on two H100 cards and needs significant GPU memory.",
          "Upgrades: [release 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0) removes the `/v1/duplex` alias and the V1 model runner option, so check older deployment files.",
          "Telemetry: the underlying vLLM collects anonymous usage data by default; its [docs](https://docs.vllm.ai/en/stable/usage/usage_stats.html) name `VLLM_NO_USAGE_STATS=1` as the opt-out."
        ]
      },
      "overview": {
        "id": "what-is-vllm-omni",
        "title": "What Is vLLM-Omni?",
        "content": [
          "**vLLM-Omni describes itself as a framework for omni-modality model inference and serving.** It covers Diffusion Transformers and other parallel generation models as well as autoregressive ones.",
          "The documentation lists omni models, text-to-speech, image and video diffusion, and robot-policy models."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Use a fresh virtual environment or the official Docker image.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Website",
            "Details": "[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)"
          },
          {
            "Item": "Source",
            "Details": "[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)"
          },
          {
            "Item": "Install",
            "Details": "`uv pip install vllm-omni==0.36.0`"
          },
          {
            "Item": "Docker",
            "Details": "[Docker](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
          },
          {
            "Item": "Guide",
            "Details": "[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)"
          },
          {
            "Item": "Price",
            "Details": "Free; Apache 2.0"
          }
        ],
        "note": "This needs a terminal and a supported GPU; there is no desktop installer. No privacy policy page was found for the project."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up vLLM-Omni",
        "content": [
          "**These steps follow the [quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) for NVIDIA CUDA.**"
        ],
        "numberedItems": [
          "Create a fresh environment: `uv venv --python 3.12 --seed`, then activate it.",
          "Install `vllm==0.36.0` from the PyTorch cu132 index, as the quickstart shows.",
          "Run `uv pip install vllm-omni==0.36.0`.",
          "Check the environment with `uv pip check`.",
          "Start a server: `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**The [GPU guide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) names supported accelerators but no general memory minimum.**"
        ],
        "items": [
          "**NVIDIA:** compute capability 7.5 or higher, for example T4, RTX 20 series, L4 or H100.",
          "**AMD:** validated on gfx942; the guide expects other GPUs supported by vLLM to work.",
          "**Intel:** validated on Arc B-Series; Moore Threads needs the MUSA SDK.",
          "**Note:** the guide says runtime acceptance for ROCm, XPU and MUSA on 0.36.0 is still pending."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Models run on your own hardware; the repository lists these families.**"
        ],
        "items": [
          "**Omni:** Qwen3-Omni, MiniCPM-o, Cosmos3, BAGEL.",
          "**Speech:** Qwen3-TTS, CosyVoice3, Chatterbox.",
          "**Image, video and audio diffusion:** Wan2.2, LTX-2.5, MiniMax H3.",
          "**Robot policy:** π0.5, GR00T-N1.7."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**The following comes from the project’s own sources.**"
        ],
        "items": [
          "OpenAI-compatible API server with image, audio, video and realtime endpoints.",
          "Streaming output and full-duplex realtime audio.",
          "Tensor, pipeline, data and expert parallelism.",
          "Disaggregated stages with connectors between them."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Image server:** start `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091` and send a prompt to `/v1/images/generations`.",
          "**Offline script:** import `Omni` from `vllm_omni.entrypoints.omni` and call `generate`.",
          "**Realtime voice:** connect to `/v1/realtime?duplex=1` for full-duplex audio with a supporting model."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Mixing versions.** A version warning on import means vLLM and vLLM-Omni differ in major or minor number.",
          "**`--omni` not recognised.** The quickstart says to check that both packages are in the same environment.",
          "**Docker run without a command.** The guide says the CUDA image has no default entrypoint; add `vllm serve ... --omni`.",
          "**Keeping `/v1/duplex` in a client.** That alias was removed in 0.36.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": "**Models and requests run on the servers you set up.** Model weights are downloaded from Hugging Face, and the Docker examples pass a Hugging Face token."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Where it differs"
        ],
        "rows": [
          {
            "App": "[vLLM](/power-local-llm/vllm-explained)",
            "Where it differs": "The base engine, for text-focused serving."
          },
          {
            "App": "[SGLang](/power-local-llm/sglang-explained)",
            "Where it differs": "A serving engine for language and vision-language models."
          },
          {
            "App": "[LMDeploy](/power-local-llm/lmdeploy-review)",
            "Where it differs": "A deployment toolkit with its own engines."
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can one server host several models?",
            "a": "The serving guide says each server instance hosts one model."
          },
          {
            "q": "Which port does the example use?",
            "a": "The quickstart starts the server on port 8091 with the --omni flag."
          },
          {
            "q": "Is there a nightly build?",
            "a": "Yes, nightly CUDA Docker images are built from the main branch."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "vLLM-Omni is worth a look if you already run vLLM and now need speech, image or video models behind one API. Pin both packages, plan for large GPU memory and read the breaking changes before each upgrade."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — documentation, read 25 December 2026.",
          "[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — README and licence.",
          "[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — versions and install steps.",
          "[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — platforms and requirements.",
          "[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — data collection by vLLM and opt-out.",
          "[Release 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0)",
          "[GPU installation guide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[vLLM](/power-local-llm/vllm-explained) — The base engine, for text-focused serving.",
          "[SGLang](/power-local-llm/sglang-explained) — A serving engine for language and vision-language models.",
          "[LMDeploy](/power-local-llm/lmdeploy-review) — A deployment toolkit with its own engines.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It and Who Should Not",
        "items": [
          "**Good fit:** teams serving multimodal models on Linux GPU servers.",
          "**Good fit:** developers who already run vLLM and want images or speech too.",
          "**Poor fit:** Windows laptops, Macs and people who only need text chat."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "vLLM-Omni Review: Serve Image, Audio and Video Models",
      "description": "vLLM-Omni review: one OpenAI-compatible server for image, audio, video and omni models on your own GPUs. Setup, version pairing and hardware.",
      "url": "https://www.promptquorum.com/power-local-llm/vllm-omni-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Advanced",
      "proficiencyLevel": "Advanced",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers serving local multimodal AI models on their own GPUs"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "vLLM-Omni"
        },
        {
          "@type": "Thing",
          "name": "vLLM"
        },
        {
          "@type": "Thing",
          "name": "multimodal inference"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/vllm-omni-review"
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
          "name": "vLLM-Omni Review",
          "item": "https://www.promptquorum.com/power-local-llm/vllm-omni-review"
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
    "title": "vLLM-Omni Review: Bild-, Audio- und Videomodelle bedienen",
    "seoTitle": "vLLM-Omni Review: Bild-, Audio- und Videomodelle bedienen",
    "intro": "vLLM-Omni ist ein Framework unter Apache 2.0, das vLLM für Modelle mit Text, Bildern, Audio, Video und Roboteraktionen erweitert. Diese Rezension stützt sich auf [Projektdokumentation](https://docs.vllm.ai/projects/vllm-omni/en/latest/), Repository und Releases.",
    "metaDescription": "vLLM-Omni-Review: ein OpenAI-kompatibler Server für Bild-, Audio-, Video- und Omni-Modelle auf eigenen GPUs. Einrichtung, Versionen, Hardware.",
    "twitterDescription": "vLLM-Omni: Bild-, Audio- und Videomodelle auf eigenen GPUs mit OpenAI-kompatiblem Server bereitstellen.",
    "audience": "Entwickler, die lokale KI-Modelle für Bild, Audio oder Video bereitstellen und vorab die Grenzen kennen müssen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM-Omni Review",
    "targetKeywords": [
      "vLLM-Omni Review",
      "vLLM-Omni installieren",
      "vLLM-Omni Anforderungen",
      "vLLM-Omni Windows",
      "vLLM Omni Multimodal",
      "multimodale Modelle bereitstellen"
    ],
    "current_models_mentioned": [
      "Qwen3-Omni-30B",
      "Z-Image-Turbo"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "H100"
    ],
    "leadAnswerBlock": "**vLLM-Omni stellt Bild-, Audio-, Video- und Omni-Modelle auf eigenen Linux-GPU-Servern über eine OpenAI-kompatible API bereit.** Laut Projekt erweitert es vLLM um Diffusions- und andere nicht autoregressive Modelle. Installieren Sie Version 0.36.0 zusammen mit vLLM 0.36.0.",
    "quickAnswerTop": {
      "de": {
        "question": "Welche vLLM-Version braucht vLLM-Omni?",
        "answer": "Die mit derselben Haupt- und Nebenversion. Der [Schnellstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) kombiniert vLLM 0.36.0 mit vLLM-Omni 0.36.0; bei Abweichung erscheint beim Import eine Warnung.",
        "bullets": [
          "Der Schnellstart nennt Linux und Python 3.12.",
          "Laut GPU-Anleitung wird Windows nicht nativ unterstützt.",
          "[0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0) erschien am 31. Dezember 2026."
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
        "label": "Was ist vLLM-Omni?",
        "anchor": "what-is-vllm-omni"
      },
      {
        "label": "Bezug und Installation",
        "anchor": "get-it"
      },
      {
        "label": "vLLM-Omni einrichten",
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
        "label": "Funktionen laut Quellen",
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
        "label": "Wettbewerber und Alternativen",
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
      },
      {
        "label": "Für wen es passt und für wen nicht",
        "anchor": "who-should-use"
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
            "text": "vLLM-Omni ergänzt vLLM um Serving für multimodale und Diffusionsmodelle mit OpenAI-kompatiblem Server."
          },
          {
            "type": "plain-terms",
            "text": "Ein Server kann damit Modelle ausführen, die neben Text auch Bilder, Sprache oder Video erzeugen."
          }
        ],
        "items": [
          "Aktuelle Version: 0.36.0 vom 31. Dezember 2026, passend zu vLLM 0.36.0.",
          "Lizenz: Apache 2.0, im vLLM-Projekt.",
          "Die Doku nennt NVIDIA, AMD ROCm, Intel XPU und mehrere NPUs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Diese Rezension beruht auf Dokumentation, Repository und Releases des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "content": "**Prüfen Sie diese Punkte vor der Wahl.**",
        "items": [
          "Versionen: Halten Sie vLLM und vLLM-Omni auf gleicher Haupt- und Nebenversion ([Schnellstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)).",
          "Plattform: Laut [GPU-Anleitung](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) nur Linux, für CUDA mit NVIDIA Compute Capability 7.5 oder höher.",
          "Speicher: Laut Doku wurde das Beispiel mit Qwen3-Omni-30B auf zwei H100 geprüft und braucht viel GPU-Speicher.",
          "Upgrades: [Release 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0) entfernt den Alias `/v1/duplex` und die V1-Option des Model Runners; prüfen Sie ältere Deployment-Dateien.",
          "Telemetrie: Das zugrunde liegende vLLM erfasst standardmäßig anonyme Nutzungsdaten; die [Doku](https://docs.vllm.ai/en/stable/usage/usage_stats.html) nennt `VLLM_NO_USAGE_STATS=1` zum Abschalten."
        ]
      },
      "overview": {
        "id": "what-is-vllm-omni",
        "title": "Was ist vLLM-Omni?",
        "content": [
          "**vLLM-Omni beschreibt sich als Framework für Inferenz und Serving von Omni-Modalitäts-Modellen.** Es deckt neben autoregressiven auch Diffusion-Transformer und andere parallel erzeugende Modelle ab.",
          "Die Dokumentation listet Omni-Modelle, Text-to-Speech, Bild- und Videodiffusion sowie Robot-Policy-Modelle."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**Nutzen Sie eine frische virtuelle Umgebung oder das offizielle Docker-Image.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Website",
            "Angaben": "[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)"
          },
          {
            "Punkt": "Quelle",
            "Angaben": "[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)"
          },
          {
            "Punkt": "Installation",
            "Angaben": "`uv pip install vllm-omni==0.36.0`"
          },
          {
            "Punkt": "Docker",
            "Angaben": "[Docker](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
          },
          {
            "Punkt": "Anleitung",
            "Angaben": "[Schnellstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)"
          },
          {
            "Punkt": "Preis",
            "Angaben": "Kostenlos; Apache 2.0"
          }
        ],
        "note": "Nötig sind ein Terminal und eine unterstützte GPU; einen Desktop-Installer gibt es nicht. Eine Datenschutzerklärung des Projekts fand sich nicht."
      },
      "setup": {
        "id": "setup",
        "title": "vLLM-Omni einrichten",
        "content": [
          "**Die Schritte folgen dem [Schnellstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) für NVIDIA CUDA.**"
        ],
        "numberedItems": [
          "Frische Umgebung anlegen: `uv venv --python 3.12 --seed`, dann aktivieren.",
          "`vllm==0.36.0` wie im Schnellstart aus dem PyTorch-Index cu132 installieren.",
          "`uv pip install vllm-omni==0.36.0` ausführen.",
          "Umgebung mit `uv pip check` prüfen.",
          "Server starten: `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Die [GPU-Anleitung](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) nennt unterstützte Beschleuniger, aber keinen allgemeinen Mindestspeicher.**"
        ],
        "items": [
          "**NVIDIA:** Compute Capability 7.5 oder höher, etwa T4, RTX-20-Serie, L4 oder H100.",
          "**AMD:** auf gfx942 validiert; andere von vLLM unterstützte GPUs sollen laut Anleitung funktionieren.",
          "**Intel:** auf Arc B-Series validiert; Moore Threads braucht das MUSA SDK.",
          "**Hinweis:** Für ROCm, XPU und MUSA steht laut Anleitung die Laufzeitabnahme für 0.36.0 noch aus."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "content": [
          "**Die Modelle laufen auf eigener Hardware; das Repository nennt diese Familien.**"
        ],
        "items": [
          "**Omni:** Qwen3-Omni, MiniCPM-o, Cosmos3, BAGEL.",
          "**Sprache:** Qwen3-TTS, CosyVoice3, Chatterbox.",
          "**Bild-, Video- und Audio-Diffusion:** Wan2.2, LTX-2.5, MiniMax H3.",
          "**Robotersteuerung:** π0.5, GR00T-N1.7."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Quellen",
        "content": [
          "**Das Folgende stammt aus den Quellen des Projekts.**"
        ],
        "items": [
          "OpenAI-kompatibler API-Server mit Endpunkten für Bild, Audio, Video und Realtime.",
          "Streaming-Ausgabe und Full-Duplex-Audio in Echtzeit.",
          "Tensor-, Pipeline-, Daten- und Experten-Parallelität.",
          "Getrennte Stufen mit Verbindern dazwischen."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Bildserver:** `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091` starten und einen Prompt an `/v1/images/generations` senden.",
          "**Offline-Skript:** `Omni` aus `vllm_omni.entrypoints.omni` importieren und `generate` aufrufen.",
          "**Echtzeit-Sprache:** für Vollduplex-Audio mit passendem Modell `/v1/realtime?duplex=1` verwenden."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Versionen mischen.** Eine Warnung beim Import heißt: Haupt- oder Nebenversion von vLLM und vLLM-Omni weichen ab.",
          "**`--omni` wird nicht erkannt.** Laut Schnellstart müssen beide Pakete in derselben Umgebung liegen.",
          "**Docker ohne Befehl starten.** Das CUDA-Image hat laut Anleitung keinen Standard-Entrypoint; `vllm serve ... --omni` anhängen.",
          "**`/v1/duplex` im Client behalten.** Der Alias wurde in 0.36.0 entfernt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": "**Modelle und Anfragen laufen auf Ihren Servern.** Modellgewichte kommen von Hugging Face; die Docker-Beispiele übergeben ein Hugging-Face-Token."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Wettbewerber und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Unterschied"
        ],
        "rows": [
          {
            "App": "[vLLM](/de/power-local-llm/vllm-explained)",
            "Unterschied": "Die Basis-Engine für textorientiertes Serving."
          },
          {
            "App": "[SGLang](/de/power-local-llm/sglang-explained)",
            "Unterschied": "Eine Serving-Engine für Sprach- und Vision-Language-Modelle."
          },
          {
            "App": "[LMDeploy](/de/power-local-llm/lmdeploy-review)",
            "Unterschied": "Ein Deployment-Toolkit mit eigenen Engines."
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann ein Server mehrere Modelle bedienen?",
            "a": "Laut Serving-Anleitung hostet jede Serverinstanz ein Modell."
          },
          {
            "q": "Welchen Port nutzt das Beispiel?",
            "a": "Der Schnellstart startet den Server auf Port 8091 mit dem Flag --omni."
          },
          {
            "q": "Gibt es Nightly-Builds?",
            "a": "Ja, Nightly-CUDA-Docker-Images werden aus dem Hauptzweig gebaut."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "vLLM-Omni lohnt einen Blick, wenn Sie bereits vLLM betreiben und jetzt Sprach-, Bild- oder Videomodelle hinter einer API brauchen. Beide Pakete fest versionieren, viel GPU-Speicher einplanen und vor jedem Upgrade die Breaking Changes lesen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — Dokumentation, gelesen am 25. Dezember 2026.",
          "[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — README und Lizenz.",
          "[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — Versionen und Installationsschritte.",
          "[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — Plattformen und Anforderungen.",
          "[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — Datenerfassung von vLLM und Abschalten.",
          "[Release 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0)",
          "[GPU installation guide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[vLLM](/de/power-local-llm/vllm-explained) — Die Basis-Engine für textorientiertes Serving.",
          "[SGLang](/de/power-local-llm/sglang-explained) — Eine Serving-Engine für Sprach- und Vision-Language-Modelle.",
          "[LMDeploy](/de/power-local-llm/lmdeploy-review) — Ein Deployment-Toolkit mit eigenen Engines.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt und für wen nicht",
        "items": [
          "**Passt gut:** für Teams, die multimodale Modelle auf Linux-GPU-Servern bereitstellen.",
          "**Passt gut:** für Entwickler mit vLLM, die auch Bild oder Sprache brauchen.",
          "**Passt schlecht:** für Windows-Laptops, Macs und reinen Textchat."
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
    "title": "vLLM-Omni Review : servir images, audio et vidéo",
    "seoTitle": "vLLM-Omni Review : servir images, audio et vidéo",
    "intro": "vLLM-Omni est un framework sous licence Apache 2.0 qui étend vLLM aux modèles traitant texte, images, audio, vidéo et actions robotiques. Cet avis s'appuie sur la [documentation du projet](https://docs.vllm.ai/projects/vllm-omni/en/latest/), le dépôt et les versions publiées.",
    "metaDescription": "Avis vLLM-Omni : un serveur compatible OpenAI pour les modèles image, audio, vidéo et omni sur vos GPU. Installation, versions et matériel.",
    "twitterDescription": "vLLM-Omni : servez des modèles image, audio et vidéo sur vos GPU avec un serveur compatible OpenAI.",
    "audience": "Développeurs qui veulent servir des modèles d’IA locale pour l’image, l’audio ou la vidéo et connaître les limites.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM-Omni Avis",
    "targetKeywords": [
      "avis vLLM-Omni",
      "installer vLLM-Omni",
      "vLLM-Omni prérequis",
      "vLLM-Omni Windows",
      "vLLM Omni multimodal",
      "servir des modèles multimodaux"
    ],
    "current_models_mentioned": [
      "Qwen3-Omni-30B",
      "Z-Image-Turbo"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "H100"
    ],
    "leadAnswerBlock": "**vLLM-Omni sert des modèles image, audio, vidéo et omni sur vos propres serveurs GPU Linux via une API compatible OpenAI.** Selon le projet, il étend vLLM aux modèles de diffusion et autres modèles non autorégressifs. Installez la version 0.36.0 avec vLLM 0.36.0.",
    "quickAnswerTop": {
      "fr": {
        "question": "Quelle version de vLLM faut-il pour vLLM-Omni ?",
        "answer": "Celle qui a le même numéro majeur et mineur. Le [démarrage rapide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) associe vLLM 0.36.0 à vLLM-Omni 0.36.0 ; un écart déclenche un avertissement à l'import.",
        "bullets": [
          "Le démarrage rapide indique Linux et Python 3.12.",
          "Selon le guide GPU, Windows n'est pas pris en charge nativement.",
          "La [0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0) est sortie le 31 décembre 2026."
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
        "label": "Qu’est-ce que vLLM-Omni ?",
        "anchor": "what-is-vllm-omni"
      },
      {
        "label": "Obtenir et installer",
        "anchor": "get-it"
      },
      {
        "label": "Comment installer vLLM-Omni",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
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
        "label": "Exemples d'utilisation",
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
      },
      {
        "label": "Pour qui, et pour qui pas",
        "anchor": "who-should-use"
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
            "text": "vLLM-Omni ajoute à vLLM le service de modèles multimodaux et de diffusion, avec un serveur compatible OpenAI."
          },
          {
            "type": "plain-terms",
            "text": "Un serveur peut ainsi exécuter des modèles produisant des images, de la parole ou de la vidéo, en plus du texte."
          }
        ],
        "items": [
          "Version actuelle : 0.36.0, publiée le 31 décembre 2026 et associée à vLLM 0.36.0.",
          "Licence : Apache 2.0, au sein du projet vLLM.",
          "La documentation cite NVIDIA, AMD ROCm, Intel XPU et plusieurs NPU."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testé en pratique : cet avis repose sur la documentation, le dépôt et les versions du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "content": "**Vérifiez ces points avant de choisir.**",
        "items": [
          "Versions : gardez vLLM et vLLM-Omni sur le même numéro majeur et mineur ([démarrage rapide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)).",
          "Plateforme : Linux uniquement dans le [guide GPU](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/), avec une capacité de calcul NVIDIA 7.5 ou plus pour CUDA.",
          "Mémoire : la documentation dit avoir vérifié l’exemple Qwen3-Omni-30B sur deux H100 et qu’il demande beaucoup de mémoire GPU.",
          "Mises à jour : la [version 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0) retire l'alias `/v1/duplex` et l'option V1 du model runner ; vérifiez vos anciens fichiers de déploiement.",
          "Télémétrie : le vLLM sous-jacent collecte des données anonymes par défaut ; sa [documentation](https://docs.vllm.ai/en/stable/usage/usage_stats.html) indique `VLLM_NO_USAGE_STATS=1` pour refuser."
        ]
      },
      "overview": {
        "id": "what-is-vllm-omni",
        "title": "Qu’est-ce que vLLM-Omni ?",
        "content": [
          "**vLLM-Omni se présente comme un framework d’inférence et de service pour modèles omni-modaux.** Il couvre les Diffusion Transformers et autres modèles à génération parallèle en plus des modèles autorégressifs.",
          "La documentation liste des modèles omni, de synthèse vocale, de diffusion image et vidéo et de contrôle robotique."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir et installer",
        "content": [
          "**Utilisez un environnement virtuel neuf ou l’image Docker officielle.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Détails": "[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)"
          },
          {
            "Élément": "Source",
            "Détails": "[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)"
          },
          {
            "Élément": "Installation",
            "Détails": "`uv pip install vllm-omni==0.36.0`"
          },
          {
            "Élément": "Docker",
            "Détails": "[Docker](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
          },
          {
            "Élément": "Guide",
            "Détails": "[Démarrage rapide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)"
          },
          {
            "Élément": "Prix",
            "Détails": "Gratuit ; Apache 2.0"
          }
        ],
        "note": "Il faut un terminal et un GPU pris en charge ; pas d’installateur de bureau. Aucune politique de confidentialité du projet n’a été trouvée."
      },
      "setup": {
        "id": "setup",
        "title": "Comment installer vLLM-Omni",
        "content": [
          "**Ces étapes suivent le [démarrage rapide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) pour NVIDIA CUDA.**"
        ],
        "numberedItems": [
          "Créez un environnement neuf : `uv venv --python 3.12 --seed`, puis activez-le.",
          "Installez `vllm==0.36.0` depuis l'index PyTorch cu132, comme indiqué dans le guide.",
          "Lancez `uv pip install vllm-omni==0.36.0`.",
          "Vérifiez avec `uv pip check`.",
          "Démarrez un serveur : `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "content": [
          "**Le [guide GPU](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) liste les accélérateurs, sans minimum de mémoire général.**"
        ],
        "items": [
          "**NVIDIA :** capacité de calcul 7.5 ou plus, par exemple T4, série RTX 20, L4 ou H100.",
          "**AMD :** validé sur gfx942 ; le guide s'attend à ce que les autres GPU pris en charge par vLLM fonctionnent.",
          "**Intel :** validé sur Arc série B ; Moore Threads exige le SDK MUSA.",
          "**Remarque :** selon le guide, la validation à l'exécution de ROCm, XPU et MUSA pour la 0.36.0 est encore en attente."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "content": [
          "**Les modèles tournent sur votre matériel ; le dépôt cite ces familles.**"
        ],
        "items": [
          "**Omni :** Qwen3-Omni, MiniCPM-o, Cosmos3, BAGEL.",
          "**Voix :** Qwen3-TTS, CosyVoice3, Chatterbox.",
          "**Diffusion image, vidéo, audio :** Wan2.2, LTX-2.5, MiniMax H3.",
          "**Politique robotique :** π0.5, GR00T-N1.7."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Les points suivants viennent des sources du projet.**"
        ],
        "items": [
          "Serveur API compatible OpenAI avec points d’accès image, audio, vidéo et temps réel.",
          "Sortie en flux et audio temps réel en duplex intégral.",
          "Parallélisme de tenseurs, de pipeline, de données et d’experts.",
          "Étapes désagrégées reliées par des connecteurs."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d'utilisation",
        "items": [
          "**Serveur d'images :** lancez `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091` et envoyez un prompt à `/v1/images/generations`.",
          "**Script hors ligne :** importez `Omni` depuis `vllm_omni.entrypoints.omni` et appelez `generate`.",
          "**Voix en temps réel :** utilisez `/v1/realtime?duplex=1` pour l'audio en duplex avec un modèle compatible."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Mélanger les versions.** Un avertissement à l'import signale un écart de numéro majeur ou mineur.",
          "**`--omni` non reconnu.** Selon le guide, les deux paquets doivent être dans le même environnement.",
          "**Lancer Docker sans commande.** L'image CUDA n'a pas de point d'entrée par défaut ; ajoutez `vllm serve ... --omni`.",
          "**Garder `/v1/duplex` côté client.** Cet alias a été retiré en 0.36.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": "**Modèles et requêtes tournent sur vos serveurs.** Les poids viennent de Hugging Face, et les exemples Docker transmettent un jeton Hugging Face."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Différence"
        ],
        "rows": [
          {
            "Application": "[vLLM](/fr/power-local-llm/vllm-explained)",
            "Différence": "Le moteur de base, centré sur le texte."
          },
          {
            "Application": "[SGLang](/fr/power-local-llm/sglang-explained)",
            "Différence": "Un moteur de service pour modèles de langage et de vision."
          },
          {
            "Application": "[LMDeploy](/fr/power-local-llm/lmdeploy-review)",
            "Différence": "Une boîte à outils de déploiement avec ses moteurs."
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Un serveur peut-il héberger plusieurs modèles ?",
            "a": "Selon le guide de service, chaque instance héberge un seul modèle."
          },
          {
            "q": "Quel port utilise l’exemple ?",
            "a": "Le démarrage rapide lance le serveur sur le port 8091 avec l’option --omni."
          },
          {
            "q": "Existe-t-il des versions nocturnes ?",
            "a": "Oui, des images Docker CUDA nocturnes sont construites depuis la branche principale."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "vLLM-Omni mérite l'attention si vous exploitez déjà vLLM et avez besoin de modèles de voix, d'image ou de vidéo derrière une seule API. Figez les deux paquets, prévoyez beaucoup de mémoire GPU et lisez les changements incompatibles avant chaque mise à jour."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — documentation, lue le 25 décembre 2026.",
          "[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — README et licence.",
          "[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — versions et étapes d’installation.",
          "[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — plateformes et prérequis.",
          "[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — collecte de données par vLLM et refus.",
          "[Release 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0)",
          "[GPU installation guide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[vLLM](/fr/power-local-llm/vllm-explained) — Le moteur de base, centré sur le texte.",
          "[SGLang](/fr/power-local-llm/sglang-explained) — Un moteur de service pour modèles de langage et de vision.",
          "[LMDeploy](/fr/power-local-llm/lmdeploy-review) — Une boîte à outils de déploiement avec ses moteurs.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui, et pour qui pas",
        "items": [
          "**Bon choix :** équipes servant des modèles multimodaux sur serveurs GPU Linux.",
          "**Bon choix :** utilisateurs de vLLM qui veulent aussi images ou parole.",
          "**Mauvais choix :** portables Windows, Mac et simple chat textuel."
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
    "title": "vLLM-Omni Review: sirve modelos de imagen, audio y vídeo",
    "seoTitle": "vLLM-Omni Review: sirve modelos de imagen, audio y vídeo",
    "intro": "vLLM-Omni es un framework con licencia Apache 2.0 que amplía vLLM a modelos de texto, imagen, audio, vídeo y acciones robóticas. Esta reseña se basa en la [documentación del proyecto](https://docs.vllm.ai/projects/vllm-omni/en/latest/), el repositorio y las versiones publicadas.",
    "metaDescription": "Reseña de vLLM-Omni: un servidor compatible con OpenAI para modelos de imagen, audio, vídeo y omni en tus GPU. Instalación, versiones y hardware.",
    "twitterDescription": "vLLM-Omni: sirve modelos de imagen, audio y vídeo en tus GPU con un servidor compatible con OpenAI.",
    "audience": "Desarrolladores que quieren servir modelos de IA local de imagen, audio o vídeo y conocer antes los límites.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM-Omni Reseña",
    "targetKeywords": [
      "reseña vLLM-Omni",
      "instalar vLLM-Omni",
      "vLLM-Omni requisitos",
      "vLLM-Omni Windows",
      "vLLM Omni multimodal",
      "servir modelos multimodales"
    ],
    "current_models_mentioned": [
      "Qwen3-Omni-30B",
      "Z-Image-Turbo"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "H100"
    ],
    "leadAnswerBlock": "**vLLM-Omni sirve modelos de imagen, audio, vídeo y omni en tus propios servidores GPU con Linux mediante una API compatible con OpenAI.** Según el proyecto, amplía vLLM a modelos de difusión y otros no autorregresivos. Instala la 0.36.0 junto con vLLM 0.36.0.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué versión de vLLM necesita vLLM-Omni?",
        "answer": "La que tenga el mismo número mayor y menor. La [guía rápida](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) empareja vLLM 0.36.0 con vLLM-Omni 0.36.0; si no coinciden, aparece un aviso al importar.",
        "bullets": [
          "La guía rápida indica Linux y Python 3.12.",
          "La guía de GPU dice que Windows no está soportado de forma nativa.",
          "La [0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0) se publicó el 31 de diciembre de 2026."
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
        "label": "¿Qué es vLLM-Omni?",
        "anchor": "what-is-vllm-omni"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar vLLM-Omni",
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
      },
      {
        "label": "Para quién es y para quién no",
        "anchor": "who-should-use"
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
            "text": "vLLM-Omni añade a vLLM el servicio de modelos multimodales y de difusión, con un servidor compatible con OpenAI."
          },
          {
            "type": "plain-terms",
            "text": "Un servidor puede ejecutar así modelos que generan imágenes, voz o vídeo además de texto."
          }
        ],
        "items": [
          "Versión actual: 0.36.0, publicada el 31 de diciembre de 2026 y emparejada con vLLM 0.36.0.",
          "Licencia: Apache 2.0, dentro del proyecto vLLM.",
          "La documentación cita NVIDIA, AMD ROCm, Intel XPU y varias NPU."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No probado de forma práctica: esta reseña se basa en la documentación, el repositorio y las versiones del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Revisa estos puntos antes de elegirlo.**",
        "items": [
          "Versiones: mantén vLLM y vLLM-Omni en el mismo número mayor y menor ([inicio rápido](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)).",
          "Plataforma: solo Linux en la [guía de GPU](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/), con capacidad de cómputo NVIDIA 7.5 o superior para CUDA.",
          "Memoria: la documentación dice que el ejemplo Qwen3-Omni-30B se verificó en dos H100 y necesita mucha memoria de GPU.",
          "Actualizaciones: la [versión 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0) elimina el alias `/v1/duplex` y la opción V1 del model runner; revisa tus archivos de despliegue antiguos.",
          "Telemetría: el vLLM de base recoge datos anónimos por defecto; su [documentación](https://docs.vllm.ai/en/stable/usage/usage_stats.html) indica `VLLM_NO_USAGE_STATS=1` para evitarlo."
        ]
      },
      "overview": {
        "id": "what-is-vllm-omni",
        "title": "¿Qué es vLLM-Omni?",
        "content": [
          "**vLLM-Omni se define como un framework de inferencia y servicio para modelos omnimodales.** Cubre Diffusion Transformers y otros modelos de generación paralela además de los autorregresivos.",
          "La documentación enumera modelos omni, de texto a voz, de difusión de imagen y vídeo y de políticas robóticas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Usa un entorno virtual limpio o la imagen oficial de Docker.**"
        ],
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Detalles": "[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)"
          },
          {
            "Elemento": "Código",
            "Detalles": "[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)"
          },
          {
            "Elemento": "Instalación",
            "Detalles": "`uv pip install vllm-omni==0.36.0`"
          },
          {
            "Elemento": "Docker",
            "Detalles": "[Docker](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
          },
          {
            "Elemento": "Guía",
            "Detalles": "[Inicio rápido](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)"
          },
          {
            "Elemento": "Precio",
            "Detalles": "Gratis; Apache 2.0"
          }
        ],
        "note": "Hace falta un terminal y una GPU compatible; no hay instalador de escritorio. No se encontró política de privacidad del proyecto."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar vLLM-Omni",
        "content": [
          "**Los pasos siguen la [guía rápida](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) para NVIDIA CUDA.**"
        ],
        "numberedItems": [
          "Crea un entorno nuevo: `uv venv --python 3.12 --seed` y actívalo.",
          "Instala `vllm==0.36.0` desde el índice cu132 de PyTorch, como indica la guía.",
          "Ejecuta `uv pip install vllm-omni==0.36.0`.",
          "Comprueba el entorno con `uv pip check`.",
          "Arranca un servidor: `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**La [guía de GPU](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) nombra aceleradores compatibles, sin un mínimo general de memoria.**"
        ],
        "items": [
          "**NVIDIA:** capacidad de cómputo 7.5 o superior, por ejemplo T4, serie RTX 20, L4 o H100.",
          "**AMD:** validado en gfx942; la guía espera que funcionen otras GPU que vLLM admite.",
          "**Intel:** validado en Arc serie B; Moore Threads requiere el SDK MUSA.",
          "**Nota:** según la guía, la validación de ejecución de ROCm, XPU y MUSA para 0.36.0 sigue pendiente."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "content": [
          "**Los modelos corren en tu hardware; el repositorio cita estas familias.**"
        ],
        "items": [
          "**Omni:** Qwen3-Omni, MiniCPM-o, Cosmos3, BAGEL.",
          "**Voz:** Qwen3-TTS, CosyVoice3, Chatterbox.",
          "**Difusión de imagen, vídeo y audio:** Wan2.2, LTX-2.5, MiniMax H3.",
          "**Control robótico:** π0.5, GR00T-N1.7."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Lo siguiente procede de las fuentes del propio proyecto.**"
        ],
        "items": [
          "Servidor API compatible con OpenAI con rutas de imagen, audio, vídeo y tiempo real.",
          "Salida en streaming y audio en tiempo real en dúplex completo.",
          "Paralelismo de tensores, pipeline, datos y expertos.",
          "Etapas desagregadas unidas por conectores."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Servidor de imágenes:** arranca `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091` y envía un prompt a `/v1/images/generations`.",
          "**Script sin conexión:** importa `Omni` de `vllm_omni.entrypoints.omni` y llama a `generate`.",
          "**Voz en tiempo real:** usa `/v1/realtime?duplex=1` para audio full-duplex con un modelo compatible."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Mezclar versiones.** Un aviso al importar indica que difiere el número mayor o menor.",
          "**`--omni` no se reconoce.** La guía pide que ambos paquetes estén en el mismo entorno.",
          "**Ejecutar Docker sin comando.** La imagen CUDA no tiene punto de entrada por defecto; añade `vllm serve ... --omni`.",
          "**Mantener `/v1/duplex` en el cliente.** Ese alias se eliminó en 0.36.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": "**Los modelos y las peticiones se ejecutan en tus servidores.** Los pesos vienen de Hugging Face, y los ejemplos de Docker pasan un token de Hugging Face."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "Aplicación",
          "En qué se diferencia"
        ],
        "rows": [
          {
            "Aplicación": "[vLLM](/es/power-local-llm/vllm-explained)",
            "En qué se diferencia": "El motor base, centrado en texto."
          },
          {
            "Aplicación": "[SGLang](/es/power-local-llm/sglang-explained)",
            "En qué se diferencia": "Un motor de inferencia para modelos de lenguaje y visión."
          },
          {
            "Aplicación": "[LMDeploy](/es/power-local-llm/lmdeploy-review)",
            "En qué se diferencia": "Un conjunto de herramientas de despliegue con motores propios."
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Un servidor puede alojar varios modelos?",
            "a": "Según la guía de servicio, cada instancia aloja un modelo."
          },
          {
            "q": "¿Qué puerto usa el ejemplo?",
            "a": "El inicio rápido arranca el servidor en el puerto 8091 con la opción --omni."
          },
          {
            "q": "¿Hay versiones nocturnas?",
            "a": "Sí, se crean imágenes Docker CUDA nocturnas desde la rama principal."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "vLLM-Omni merece atención si ya usas vLLM y ahora necesitas modelos de voz, imagen o vídeo detrás de una sola API. Fija ambos paquetes, prevé mucha memoria de GPU y lee los cambios incompatibles antes de cada actualización."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — documentación, leída el 25 de diciembre de 2026.",
          "[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — README y licencia.",
          "[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — versiones y pasos de instalación.",
          "[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — plataformas y requisitos.",
          "[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — recogida de datos de vLLM y cómo evitarla.",
          "[Release 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0)",
          "[GPU installation guide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[vLLM](/es/power-local-llm/vllm-explained) — El motor base, centrado en texto.",
          "[SGLang](/es/power-local-llm/sglang-explained) — Un motor de inferencia para modelos de lenguaje y visión.",
          "[LMDeploy](/es/power-local-llm/lmdeploy-review) — Un conjunto de herramientas de despliegue con motores propios.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es y para quién no",
        "items": [
          "**Encaja:** equipos que sirven modelos multimodales en servidores Linux con GPU.",
          "**Encaja:** quien ya usa vLLM y quiere también imagen o voz.",
          "**No encaja:** portátiles con Windows, Mac o un simple chat de texto."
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
    "title": "vLLM-Omni Review: sirva modelos de imagem, áudio e vídeo",
    "seoTitle": "vLLM-Omni Review: sirva modelos de imagem, áudio e vídeo",
    "intro": "O vLLM-Omni é um framework sob Apache 2.0 que estende o vLLM para modelos de texto, imagem, áudio, vídeo e ações robóticas. Esta análise se baseia na [documentação do projeto](https://docs.vllm.ai/projects/vllm-omni/en/latest/), no repositório e nas versões publicadas.",
    "metaDescription": "Análise do vLLM-Omni: um servidor compatível com OpenAI para modelos de imagem, áudio, vídeo e omni nas suas GPUs. Instalação, versões e hardware.",
    "twitterDescription": "vLLM-Omni: sirva modelos de imagem, áudio e vídeo nas suas GPUs com servidor compatível com OpenAI.",
    "audience": "Desenvolvedores que querem servir modelos de IA local de imagem, áudio ou vídeo e conhecer os limites antes.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM-Omni Análise",
    "targetKeywords": [
      "análise vLLM-Omni",
      "instalar vLLM-Omni",
      "vLLM-Omni requisitos",
      "vLLM-Omni Windows",
      "vLLM Omni multimodal",
      "servir modelos multimodais"
    ],
    "current_models_mentioned": [
      "Qwen3-Omni-30B",
      "Z-Image-Turbo"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "H100"
    ],
    "leadAnswerBlock": "**O vLLM-Omni serve modelos de imagem, áudio, vídeo e omni em seus próprios servidores Linux com GPU por uma API compatível com OpenAI.** Segundo o projeto, ele estende o vLLM a modelos de difusão e outros não autorregressivos. Instale a 0.36.0 junto com o vLLM 0.36.0.",
    "quickAnswerTop": {
      "pt": {
        "question": "Qual versão do vLLM o vLLM-Omni exige?",
        "answer": "A que tiver o mesmo número principal e secundário. O [início rápido](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) combina vLLM 0.36.0 com vLLM-Omni 0.36.0; se diferirem, aparece um aviso na importação.",
        "bullets": [
          "O início rápido indica Linux e Python 3.12.",
          "Segundo o guia de GPU, o Windows não é suportado nativamente.",
          "A [0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0) saiu em 31 de dezembro de 2026."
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
        "label": "O que é o vLLM-Omni?",
        "anchor": "what-is-vllm-omni"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o vLLM-Omni",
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
      },
      {
        "label": "Para quem serve e para quem não",
        "anchor": "who-should-use"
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
            "text": "O vLLM-Omni acrescenta ao vLLM o serviço de modelos multimodais e de difusão, com servidor compatível com OpenAI."
          },
          {
            "type": "plain-terms",
            "text": "Um servidor passa a executar modelos que geram imagens, fala ou vídeo, além de texto."
          }
        ],
        "items": [
          "Versão atual: 0.36.0, lançada em 31 de dezembro de 2026 e pareada com o vLLM 0.36.0.",
          "Licença: Apache 2.0, no projeto vLLM.",
          "A documentação cita NVIDIA, AMD ROCm, Intel XPU e várias NPUs."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sem teste prático: esta análise se baseia na documentação, no repositório e nas versões do projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Confira estes pontos antes de escolher.**",
        "items": [
          "Versões: mantenha vLLM e vLLM-Omni no mesmo número principal e secundário ([início rápido](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)).",
          "Plataforma: apenas Linux no [guia de GPU](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/), com capacidade de computação NVIDIA 7.5 ou superior para CUDA.",
          "Memória: a documentação diz que o exemplo Qwen3-Omni-30B foi verificado em duas H100 e exige muita memória de GPU.",
          "Atualizações: a [versão 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0) remove o alias `/v1/duplex` e a opção V1 do model runner; revise arquivos de implantação antigos.",
          "Telemetria: o vLLM de base coleta dados anônimos por padrão; a [documentação](https://docs.vllm.ai/en/stable/usage/usage_stats.html) indica `VLLM_NO_USAGE_STATS=1` para desativar."
        ]
      },
      "overview": {
        "id": "what-is-vllm-omni",
        "title": "O que é o vLLM-Omni?",
        "content": [
          "**O vLLM-Omni se descreve como um framework de inferência e serviço para modelos omnimodais.** Abrange Diffusion Transformers e outros modelos de geração paralela, além dos autorregressivos.",
          "A documentação lista modelos omni, de texto para fala, de difusão de imagem e vídeo e de políticas robóticas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Use um ambiente virtual limpo ou a imagem oficial do Docker.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Site",
            "Detalhes": "[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)"
          },
          {
            "Item": "Instalação",
            "Detalhes": "`uv pip install vllm-omni==0.36.0`"
          },
          {
            "Item": "Docker",
            "Detalhes": "[Docker](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
          },
          {
            "Item": "Guia",
            "Detalhes": "[Início rápido](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)"
          },
          {
            "Item": "Preço",
            "Detalhes": "Grátis; Apache 2.0"
          }
        ],
        "note": "É preciso um terminal e uma GPU compatível; não há instalador de desktop. Não encontramos política de privacidade do projeto."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o vLLM-Omni",
        "content": [
          "**Os passos seguem o [início rápido](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) para NVIDIA CUDA.**"
        ],
        "numberedItems": [
          "Crie um ambiente novo: `uv venv --python 3.12 --seed` e ative-o.",
          "Instale `vllm==0.36.0` pelo índice cu132 do PyTorch, como mostra o guia.",
          "Execute `uv pip install vllm-omni==0.36.0`.",
          "Confira o ambiente com `uv pip check`.",
          "Inicie um servidor: `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**O [guia de GPU](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) cita aceleradores suportados, sem um mínimo geral de memória.**"
        ],
        "items": [
          "**NVIDIA:** capacidade de computação 7.5 ou superior, como T4, série RTX 20, L4 ou H100.",
          "**AMD:** validado em gfx942; o guia espera que outras GPUs suportadas pelo vLLM funcionem.",
          "**Intel:** validado em Arc série B; Moore Threads exige o SDK MUSA.",
          "**Observação:** segundo o guia, a validação de execução de ROCm, XPU e MUSA na 0.36.0 ainda está pendente."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "content": [
          "**Os modelos rodam no seu hardware; o repositório cita estas famílias.**"
        ],
        "items": [
          "**Omni:** Qwen3-Omni, MiniCPM-o, Cosmos3, BAGEL.",
          "**Fala:** Qwen3-TTS, CosyVoice3, Chatterbox.",
          "**Difusão de imagem, vídeo e áudio:** Wan2.2, LTX-2.5, MiniMax H3.",
          "**Controle robótico:** π0.5, GR00T-N1.7."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**O que segue vem das fontes do próprio projeto.**"
        ],
        "items": [
          "Servidor de API compatível com OpenAI com rotas de imagem, áudio, vídeo e tempo real.",
          "Saída em streaming e áudio em tempo real em full-duplex.",
          "Paralelismo de tensores, pipeline, dados e especialistas.",
          "Estágios desagregados ligados por conectores."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Servidor de imagens:** inicie `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091` e envie um prompt para `/v1/images/generations`.",
          "**Script offline:** importe `Omni` de `vllm_omni.entrypoints.omni` e chame `generate`.",
          "**Voz em tempo real:** use `/v1/realtime?duplex=1` para áudio full-duplex com um modelo compatível."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Misturar versões.** Um aviso na importação indica número principal ou secundário diferente.",
          "**`--omni` não reconhecido.** O guia pede os dois pacotes no mesmo ambiente.",
          "**Rodar o Docker sem comando.** A imagem CUDA não tem ponto de entrada padrão; acrescente `vllm serve ... --omni`.",
          "**Manter `/v1/duplex` no cliente.** Esse alias foi removido na 0.36.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": "**Modelos e solicitações rodam nos seus servidores.** Os pesos vêm do Hugging Face, e os exemplos de Docker passam um token do Hugging Face."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "Aplicativo",
          "Em que difere"
        ],
        "rows": [
          {
            "Aplicativo": "[vLLM](/pt/power-local-llm/vllm-explained)",
            "Em que difere": "O motor de base, focado em texto."
          },
          {
            "Aplicativo": "[SGLang](/pt/power-local-llm/sglang-explained)",
            "Em que difere": "Um motor de inferência para modelos de linguagem e visão."
          },
          {
            "Aplicativo": "[LMDeploy](/pt/power-local-llm/lmdeploy-review)",
            "Em que difere": "Um kit de implantação com motores próprios."
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Um servidor pode hospedar vários modelos?",
            "a": "Segundo o guia de serviço, cada instância hospeda um modelo."
          },
          {
            "q": "Qual porta o exemplo usa?",
            "a": "O início rápido sobe o servidor na porta 8091 com a opção --omni."
          },
          {
            "q": "Há builds noturnos?",
            "a": "Sim, imagens Docker CUDA noturnas são geradas do ramo principal."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O vLLM-Omni vale a pena se você já usa o vLLM e agora precisa de modelos de voz, imagem ou vídeo em uma só API. Fixe os dois pacotes, planeje bastante memória de GPU e leia as mudanças incompatíveis antes de cada atualização."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — documentação, lida em 25 de dezembro de 2026.",
          "[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — README e licença.",
          "[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — versões e passos de instalação.",
          "[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — plataformas e requisitos.",
          "[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — coleta de dados pelo vLLM e desativação.",
          "[Release 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0)",
          "[GPU installation guide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[vLLM](/pt/power-local-llm/vllm-explained) — O motor de base, focado em texto.",
          "[SGLang](/pt/power-local-llm/sglang-explained) — Um motor de inferência para modelos de linguagem e visão.",
          "[LMDeploy](/pt/power-local-llm/lmdeploy-review) — Um kit de implantação com motores próprios.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve e para quem não",
        "items": [
          "**Serve bem:** equipes que servem modelos multimodais em servidores Linux com GPU.",
          "**Serve bem:** quem já usa vLLM e quer também imagem ou fala.",
          "**Serve mal:** notebooks Windows, Macs e um simples chat de texto."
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
    "title": "vLLM-Omni レビュー：画像・音声・動画を配信",
    "seoTitle": "vLLM-Omni レビュー：画像・音声・動画を配信",
    "intro": "vLLM-OmniはApache 2.0のフレームワークで、vLLMをテキスト、画像、音声、動画、ロボット動作を扱うモデルに拡張します。本レビューは[公式ドキュメント](https://docs.vllm.ai/projects/vllm-omni/en/latest/)、リポジトリ、リリースに基づきます。",
    "metaDescription": "vLLM-Omniのレビュー。画像・音声・動画・オムニモデルを自前のGPUで配信できるOpenAI互換サーバー。導入手順、バージョンの組み合わせ、必要な機材。",
    "twitterDescription": "vLLM-Omni：画像・音声・動画モデルを自前のGPUで配信するOpenAI互換サーバー。",
    "audience": "画像・音声・動画向けのローカルAIモデルを配信し、導入上の制限を先に知りたい開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM-Omni レビュー",
    "targetKeywords": [
      "vLLM-Omni レビュー",
      "vLLM-Omni インストール",
      "vLLM-Omni 要件",
      "vLLM-Omni Windows",
      "vLLM マルチモーダル",
      "マルチモーダル推論"
    ],
    "current_models_mentioned": [
      "Qwen3-Omni-30B",
      "Z-Image-Turbo"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "H100"
    ],
    "leadAnswerBlock": "**vLLM-Omniは画像・音声・動画・オムニモデルを自前のLinux GPUサーバーでOpenAI互換APIとして配信します。** プロジェクトによれば、拡散モデルなど非自己回帰型にもvLLMを広げます。0.36.0はvLLM 0.36.0と組み合わせて入れます。",
    "quickAnswerTop": {
      "ja": {
        "question": "vLLM-OmniにはどのvLLMが必要？",
        "answer": "メジャーとマイナー番号が同じ版です。[クイックスタート](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)はvLLM 0.36.0とvLLM-Omni 0.36.0を組み合わせており、ずれると読み込み時に警告が出ます。",
        "bullets": [
          "クイックスタートはLinuxとPython 3.12を挙げています。",
          "GPUガイドはWindowsをネイティブ非対応としています。",
          "[0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0)は2026年12月31日公開です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "vLLM-Omniとは",
        "anchor": "what-is-vllm-omni"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "vLLM-Omniの導入方法",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデルへの対応",
        "anchor": "local-models"
      },
      {
        "label": "出典で確認できる機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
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
        "label": "競合と代替",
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
      },
      {
        "label": "向いている人、向かない人",
        "anchor": "who-should-use"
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
            "text": "vLLM-OmniはvLLMにマルチモーダルと拡散モデルの配信を加え、OpenAI互換サーバーを備えます。"
          },
          {
            "type": "plain-terms",
            "text": "テキストだけでなく、画像や音声、動画を作るモデルも1つのサーバーで動かせます。"
          }
        ],
        "items": [
          "最新版は0.36.0（2026年12月31日公開）で、vLLM 0.36.0と対になります。",
          "ライセンス：Apache 2.0、vLLMプロジェクト内。",
          "文書はNVIDIA、AMD ROCm、Intel XPU、複数のNPUを挙げています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機テストはしていません。本レビューはプロジェクトのドキュメント、リポジトリ、リリースに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "content": "**選ぶ前に次の点を確認してください。**",
        "items": [
          "版：vLLMとvLLM-Omniはメジャー・マイナーをそろえてください（[クイックスタート](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)）。",
          "対応環境：[GPUガイド](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)ではLinuxのみで、CUDAはNVIDIAの計算能力7.5以上です。",
          "メモリ：文書によるとQwen3-Omni-30Bの例はH100 2枚で確認され、大量のGPUメモリが必要です。",
          "更新時の注意：[0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0)は`/v1/duplex`の別名とmodel runnerのV1指定を廃止しました。古い構成ファイルを確認してください。",
          "テレメトリ：基盤のvLLMは初期状態で匿名の利用データを収集します。[文書](https://docs.vllm.ai/en/stable/usage/usage_stats.html)は`VLLM_NO_USAGE_STATS=1`で停止できるとしています。"
        ]
      },
      "overview": {
        "id": "what-is-vllm-omni",
        "title": "vLLM-Omniとは",
        "content": [
          "**vLLM-Omniはオムニモーダルモデルの推論と配信のためのフレームワークを名乗っています。** 自己回帰型に加え、Diffusion Transformerなどの並列生成モデルも対象です。",
          "文書にはオムニモデル、音声合成、画像・動画の拡散モデル、ロボット制御モデルが並びます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**新しい仮想環境か公式のDockerイメージを使ってください。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "内容": "[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)"
          },
          {
            "項目": "ソース",
            "内容": "[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)"
          },
          {
            "項目": "インストール",
            "内容": "`uv pip install vllm-omni==0.36.0`"
          },
          {
            "項目": "Docker",
            "内容": "[Docker](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
          },
          {
            "項目": "ガイド",
            "内容": "[クイックスタート](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)"
          },
          {
            "項目": "価格",
            "内容": "無料（Apache 2.0）"
          }
        ],
        "note": "ターミナルと対応GPUが必要で、デスクトップ用インストーラーはありません。プロジェクトのプライバシーポリシーは見当たりませんでした。"
      },
      "setup": {
        "id": "setup",
        "title": "vLLM-Omniの導入方法",
        "content": [
          "**NVIDIA CUDA向けの[クイックスタート](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)に沿った手順です。**"
        ],
        "numberedItems": [
          "新しい環境を作る：`uv venv --python 3.12 --seed`のあと有効化。",
          "ガイドのとおりPyTorchのcu132インデックスから`vllm==0.36.0`を入れる。",
          "`uv pip install vllm-omni==0.36.0`を実行する。",
          "`uv pip check`で確認する。",
          "サーバーを起動する：`vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091`。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**[GPUガイド](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)は対応アクセラレーターを示しますが、一律の最小メモリはありません。**"
        ],
        "items": [
          "**NVIDIA：** compute capability 7.5以上（T4、RTX 20系、L4、H100など）。",
          "**AMD：** gfx942で検証。vLLMが対応する他のGPUも動く見込みとされています。",
          "**Intel：** Arc Bシリーズで検証。Moore ThreadsはMUSA SDKが必要。",
          "**補足：** ガイドによれば0.36.0のROCm・XPU・MUSAの実行検証は保留中です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデルへの対応",
        "content": [
          "**モデルは手元の機材で動きます。リポジトリが挙げる系列は次のとおりです。**"
        ],
        "items": [
          "**オムニ：** Qwen3-Omni、MiniCPM-o、Cosmos3、BAGEL。",
          "**音声合成：** Qwen3-TTS、CosyVoice3、Chatterbox。",
          "**画像・動画・音声の拡散：** Wan2.2、LTX-2.5、MiniMax H3。",
          "**ロボット制御：** π0.5、GR00T-N1.7。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "出典で確認できる機能",
        "content": [
          "**以下はプロジェクト自身の情報に基づきます。**"
        ],
        "items": [
          "画像・音声・動画・リアルタイムに対応するOpenAI互換APIサーバー。",
          "ストリーミング出力と全二重のリアルタイム音声。",
          "テンソル、パイプライン、データ、エキスパートの並列化。",
          "コネクタでつなぐ段階分離構成。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**画像サーバー：** `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091`を起動し、`/v1/images/generations`にプロンプトを送る。",
          "**オフラインのスクリプト：** `vllm_omni.entrypoints.omni`の`Omni`を読み込み`generate`を呼ぶ。",
          "**リアルタイム音声：** 対応モデルで`/v1/realtime?duplex=1`に接続して全二重音声を使う。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**版を混在させる。** 読み込み時の警告はメジャーかマイナー番号の不一致を示します。",
          "**`--omni`が認識されない。** 両パッケージが同じ環境にあるか確認します。",
          "**コマンドなしでDockerを実行。** CUDAイメージには既定のエントリーポイントがないため`vllm serve ... --omni`を付けます。",
          "**クライアントに`/v1/duplex`を残す。** この別名は0.36.0で廃止されました。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": "**モデルとリクエストは自分のサーバー上で処理されます。** 重みはHugging Faceから取得し、Dockerの例ではHugging Faceのトークンを渡します。"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "違い"
        ],
        "rows": [
          {
            "アプリ": "[vLLM](/ja/power-local-llm/vllm-explained)",
            "違い": "テキスト中心の基盤エンジン。"
          },
          {
            "アプリ": "[SGLang](/ja/power-local-llm/sglang-explained)",
            "違い": "言語モデルと視覚言語モデル向けの配信エンジン。"
          },
          {
            "アプリ": "[LMDeploy](/ja/power-local-llm/lmdeploy-review)",
            "違い": "独自エンジンを持つ配備ツールキット。"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "1台のサーバーで複数モデルを動かせますか？",
            "a": "配信ガイドによると、1インスタンスにつき1モデルです。"
          },
          {
            "q": "例ではどのポートを使いますか？",
            "a": "クイックスタートは--omniを付けてポート8091で起動します。"
          },
          {
            "q": "ナイトリー版はありますか？",
            "a": "はい。mainブランチから夜間ビルドのCUDA Dockerイメージが作られます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "すでにvLLMを運用していて、音声・画像・動画モデルも一つのAPIで扱いたい場合に検討する価値があります。両パッケージの版を固定し、GPUメモリを多めに見込み、更新前に破壊的変更を読みましょう。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — 公式文書（2026年12月25日確認）。",
          "[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — READMEとライセンス。",
          "[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — 版と導入手順。",
          "[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — 対応環境と要件。",
          "[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — vLLMのデータ収集と停止方法。",
          "[Release 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0)",
          "[GPU installation guide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[vLLM](/ja/power-local-llm/vllm-explained) — テキスト中心の基盤エンジン。",
          "[SGLang](/ja/power-local-llm/sglang-explained) — 言語モデルと視覚言語モデル向けの配信エンジン。",
          "[LMDeploy](/ja/power-local-llm/lmdeploy-review) — 独自エンジンを持つ配備ツールキット。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人、向かない人",
        "items": [
          "**向いている：**Linux GPUサーバーでマルチモーダルを配信するチーム。",
          "**向いている：**vLLMを使っていて画像や音声も必要な開発者。",
          "**向かない：**WindowsノートやMac、テキストチャットだけの用途。"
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
    "title": "vLLM-Omni 评测：部署图像、音频和视频模型",
    "seoTitle": "vLLM-Omni 评测：部署图像、音频和视频模型",
    "intro": "vLLM-Omni 是 Apache 2.0 框架，把 vLLM 扩展到处理文本、图像、音频、视频和机器人动作的模型。本评测依据[项目文档](https://docs.vllm.ai/projects/vllm-omni/en/latest/)、代码仓库和版本发布。",
    "metaDescription": "vLLM-Omni 评测：用一个兼容 OpenAI 的服务器在自有 GPU 上提供图像、音频、视频和全模态模型。安装步骤、版本搭配与硬件要求。",
    "twitterDescription": "vLLM-Omni：用兼容 OpenAI 的服务器在自有 GPU 上部署图像、音频和视频模型。",
    "audience": "想部署图像、音频或视频类本地AI模型、需要先了解安装限制的开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM-Omni 评测",
    "targetKeywords": [
      "vLLM-Omni 评测",
      "vLLM-Omni 安装",
      "vLLM-Omni 要求",
      "vLLM-Omni Windows",
      "vLLM 多模态",
      "多模态模型服务"
    ],
    "current_models_mentioned": [
      "Qwen3-Omni-30B",
      "Z-Image-Turbo"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "H100"
    ],
    "leadAnswerBlock": "**vLLM-Omni 通过兼容 OpenAI 的 API，在你自己的 Linux GPU 服务器上提供图像、音频、视频和全模态模型。** 项目称它把 vLLM 扩展到扩散等非自回归模型。安装 0.36.0 时需搭配 vLLM 0.36.0。",
    "quickAnswerTop": {
      "zh": {
        "question": "vLLM-Omni 需要哪个 vLLM 版本？",
        "answer": "主版本号和次版本号相同的版本。[快速入门](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)将 vLLM 0.36.0 与 vLLM-Omni 0.36.0 搭配；不一致时导入会发出警告。",
        "bullets": [
          "快速入门列出 Linux 和 Python 3.12。",
          "GPU 指南称不原生支持 Windows。",
          "[0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0) 于 2026 年 12 月 31 日发布。"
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
        "label": "什么是 vLLM-Omni？",
        "anchor": "what-is-vllm-omni"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 vLLM-Omni",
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
        "label": "延伸阅读",
        "anchor": "related-reading"
      },
      {
        "label": "适合谁，不适合谁",
        "anchor": "who-should-use"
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
            "text": "vLLM-Omni 为 vLLM 增加多模态和扩散模型服务，提供兼容 OpenAI 的服务器。"
          },
          {
            "type": "plain-terms",
            "text": "一台服务器因此既能处理文本，也能运行生成图片、语音或视频的模型。"
          }
        ],
        "items": [
          "当前版本 0.36.0，2026 年 12 月 31 日发布，与 vLLM 0.36.0 配套。",
          "许可证：Apache 2.0，隶属 vLLM 项目。",
          "文档列出 NVIDIA、AMD ROCm、Intel XPU 和多种 NPU。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未经实机测试：本评测依据项目文档、代码仓库和版本发布。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "content": "**选择之前请先核对以下几点。**",
        "items": [
          "版本：让 vLLM 与 vLLM-Omni 保持相同的主次版本号（[快速开始](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)）。",
          "平台：[GPU 指南](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)仅列出 Linux，CUDA 需要 NVIDIA 计算能力 7.5 及以上。",
          "显存：文档称 Qwen3-Omni-30B 示例在两块 H100 上验证过，需要大量显存。",
          "升级注意：[0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0) 移除了 `/v1/duplex` 别名和 model runner 的 V1 选项，请检查旧的部署文件。",
          "遥测：底层的 vLLM 默认收集匿名使用数据；其[文档](https://docs.vllm.ai/en/stable/usage/usage_stats.html)给出 `VLLM_NO_USAGE_STATS=1` 用于关闭。"
        ]
      },
      "overview": {
        "id": "what-is-vllm-omni",
        "title": "什么是 vLLM-Omni？",
        "content": [
          "**vLLM-Omni 自称是全模态模型的推理与服务框架。** 除自回归模型外，还覆盖 Diffusion Transformer 等并行生成模型。",
          "文档列出全模态模型、语音合成、图像与视频扩散以及机器人策略模型。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**使用全新的虚拟环境或官方 Docker 镜像。**"
        ],
        "columns": [
          "项目",
          "详情"
        ],
        "rows": [
          {
            "项目": "官网",
            "详情": "[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)"
          },
          {
            "项目": "源代码",
            "详情": "[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)"
          },
          {
            "项目": "安装",
            "详情": "`uv pip install vllm-omni==0.36.0`"
          },
          {
            "项目": "Docker",
            "详情": "[Docker](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
          },
          {
            "项目": "指南",
            "详情": "[快速开始](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)"
          },
          {
            "项目": "价格",
            "详情": "免费；Apache 2.0"
          }
        ],
        "note": "需要终端和受支持的 GPU，没有桌面安装程序。未找到该项目的隐私政策页面。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 vLLM-Omni",
        "content": [
          "**步骤依据面向 NVIDIA CUDA 的[快速入门](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)。**"
        ],
        "numberedItems": [
          "新建环境：`uv venv --python 3.12 --seed` 并激活。",
          "按指南从 PyTorch cu132 索引安装 `vllm==0.36.0`。",
          "执行 `uv pip install vllm-omni==0.36.0`。",
          "用 `uv pip check` 检查环境。",
          "启动服务器：`vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091`。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**[GPU 指南](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)列出支持的加速器，但没有统一的最低显存。**"
        ],
        "items": [
          "**NVIDIA：** compute capability 7.5 及以上，如 T4、RTX 20 系列、L4、H100。",
          "**AMD：** 在 gfx942 上验证；指南预期 vLLM 支持的其他 GPU 也可用。",
          "**Intel：** 在 Arc B 系列上验证；Moore Threads 需要 MUSA SDK。",
          "**说明：** 指南称 0.36.0 在 ROCm、XPU 和 MUSA 上的运行验收尚未完成。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**模型在自有硬件上运行，仓库列出以下系列。**"
        ],
        "items": [
          "**全模态：** Qwen3-Omni、MiniCPM-o、Cosmos3、BAGEL。",
          "**语音合成：** Qwen3-TTS、CosyVoice3、Chatterbox。",
          "**图像、视频、音频扩散：** Wan2.2、LTX-2.5、MiniMax H3。",
          "**机器人策略：** π0.5、GR00T-N1.7。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源确认的功能",
        "content": [
          "**以下内容来自项目自身的资料。**"
        ],
        "items": [
          "兼容 OpenAI 的 API 服务器，提供图像、音频、视频和实时接口。",
          "流式输出和全双工实时音频。",
          "张量、流水线、数据和专家并行。",
          "通过连接器串联的分离式阶段。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**图像服务：** 启动 `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091`，向 `/v1/images/generations` 发送提示词。",
          "**离线脚本：** 从 `vllm_omni.entrypoints.omni` 导入 `Omni` 并调用 `generate`。",
          "**实时语音：** 用支持的模型连接 `/v1/realtime?duplex=1` 进行全双工音频。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**混用版本。** 导入时的版本警告表示主或次版本号不一致。",
          "**无法识别 `--omni`。** 指南要求两个包安装在同一环境。",
          "**Docker 运行时不带命令。** CUDA 镜像没有默认入口，需加上 `vllm serve ... --omni`。",
          "**客户端仍用 `/v1/duplex`。** 该别名已在 0.36.0 移除。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": "**模型和请求在你搭建的服务器上运行。** 权重从 Hugging Face 下载，Docker 示例中需要传入 Hugging Face 令牌。"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "区别"
        ],
        "rows": [
          {
            "应用": "[vLLM](/zh/power-local-llm/vllm-explained)",
            "区别": "以文本为主的基础引擎。"
          },
          {
            "应用": "[SGLang](/zh/power-local-llm/sglang-explained)",
            "区别": "面向语言与视觉语言模型的服务引擎。"
          },
          {
            "应用": "[LMDeploy](/zh/power-local-llm/lmdeploy-review)",
            "区别": "带自有引擎的部署工具包。"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "一台服务器能托管多个模型吗？",
            "a": "服务指南称每个服务实例只托管一个模型。"
          },
          {
            "q": "示例使用哪个端口？",
            "a": "快速开始用 --omni 参数在 8091 端口启动服务器。"
          },
          {
            "q": "有每夜构建吗？",
            "a": "有，每夜从主分支构建 CUDA Docker 镜像。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "如果你已经在运行 vLLM，现在需要在同一 API 后提供语音、图像或视频模型，vLLM-Omni 值得考虑。固定两个包的版本，预留充足显存，每次升级前阅读不兼容变更。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — 项目文档，2026年12月25日查阅。",
          "[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — README 与许可证。",
          "[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — 版本与安装步骤。",
          "[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — 平台与要求。",
          "[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — vLLM 的数据收集与关闭方法。",
          "[Release 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0)",
          "[GPU installation guide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[vLLM](/zh/power-local-llm/vllm-explained) — 以文本为主的基础引擎。",
          "[SGLang](/zh/power-local-llm/sglang-explained) — 面向语言与视觉语言模型的服务引擎。",
          "[LMDeploy](/zh/power-local-llm/lmdeploy-review) — 带自有引擎的部署工具包。",
          "[本地AI软件目录](/zh/directory) — 本地AI工具完整目录。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁，不适合谁",
        "items": [
          "**适合：**在 Linux GPU 服务器上提供多模态模型服务的团队。",
          "**适合：**已在用 vLLM、还需要图像或语音的开发者。",
          "**不适合：**Windows 笔记本、Mac，或只需要文字聊天。"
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
    "title": "vLLM-Omni مراجعة: تشغيل نماذج الصور والصوت والفيديو",
    "seoTitle": "vLLM-Omni مراجعة: تشغيل نماذج الصور والصوت والفيديو",
    "intro": "vLLM-Omni إطار عمل برخصة Apache 2.0 يوسّع vLLM ليخدم نماذج النص والصور والصوت والفيديو وحركات الروبوت. تستند هذه المراجعة إلى [توثيق المشروع](https://docs.vllm.ai/projects/vllm-omni/en/latest/) ومستودعه وإصداراته.",
    "metaDescription": "مراجعة vLLM-Omni: خادم واحد متوافق مع OpenAI لنماذج الصور والصوت والفيديو على بطاقاتك. التثبيت وتوافق الإصدارات ومتطلبات العتاد.",
    "twitterDescription": "vLLM-Omni: شغّل نماذج الصور والصوت والفيديو على بطاقاتك بخادم متوافق مع OpenAI.",
    "audience": "المطورون الذين يريدون تشغيل نماذج ذكاء اصطناعي محلي للصورة أو الصوت أو الفيديو ومعرفة القيود أولًا.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM-Omni مراجعة",
    "targetKeywords": [
      "مراجعة vLLM-Omni",
      "تثبيت vLLM-Omni",
      "متطلبات vLLM-Omni",
      "vLLM-Omni على Windows",
      "vLLM متعدد الوسائط",
      "خدمة النماذج متعددة الوسائط"
    ],
    "current_models_mentioned": [
      "Qwen3-Omni-30B",
      "Z-Image-Turbo"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "H100"
    ],
    "leadAnswerBlock": "**يقدّم vLLM-Omni نماذج الصور والصوت والفيديو والنماذج متعددة الوسائط على خوادم Linux ببطاقات رسومية تملكها عبر واجهة متوافقة مع OpenAI.** ويقول المشروع إنه يوسّع vLLM إلى نماذج الانتشار وغيرها من النماذج غير الارتدادية. ثبّت الإصدار 0.36.0 مع vLLM 0.36.0.",
    "quickAnswerTop": {
      "ar": {
        "question": "ما إصدار vLLM الذي يحتاجه vLLM-Omni؟",
        "answer": "الإصدار المطابق في الرقم الرئيسي والفرعي. يقرن [دليل البدء السريع](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) بين vLLM 0.36.0 وvLLM-Omni 0.36.0، ويظهر تحذير عند الاستيراد إن اختلفا.",
        "bullets": [
          "يذكر دليل البدء Linux وPython 3.12.",
          "يقول دليل بطاقات الرسومات إن Windows غير مدعوم أصلاً.",
          "صدر [الإصدار 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0) في 31 ديسمبر 2026."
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
        "label": "ما هو vLLM-Omni؟",
        "anchor": "what-is-vllm-omni"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيفية تثبيت vLLM-Omni",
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
        "label": "ميزات تؤكدها المصادر",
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
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
      },
      {
        "label": "لمن يناسب ولمن لا يناسب",
        "anchor": "who-should-use"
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
            "text": "يضيف vLLM-Omni إلى vLLM خدمة النماذج متعددة الوسائط ونماذج الانتشار مع خادم متوافق مع OpenAI."
          },
          {
            "type": "plain-terms",
            "text": "يتيح لخادم واحد تشغيل نماذج تنتج الصور أو الكلام أو الفيديو إلى جانب النص."
          }
        ],
        "items": [
          "الإصدار الحالي 0.36.0 الصادر في 31 ديسمبر 2026 ويقترن بـ vLLM 0.36.0.",
          "الرخصة: Apache 2.0 ضمن مشروع vLLM.",
          "تذكر الوثائق NVIDIA وAMD ROCm وIntel XPU وعدة وحدات NPU."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يُختبر عملياً: تستند هذه المراجعة إلى توثيق المشروع ومستودعه وإصداراته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "content": "**تحقق من هذه النقاط قبل الاختيار.**",
        "items": [
          "الإصدارات: أبقِ vLLM وvLLM-Omni على الرقمين الرئيسي والفرعي نفسيهما ([البدء السريع](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)).",
          "المنصة: Linux فقط في [دليل GPU](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)، مع قدرة حوسبة NVIDIA 7.5 أو أعلى لـ CUDA.",
          "الذاكرة: تقول الوثائق إن مثال Qwen3-Omni-30B جُرّب على بطاقتي H100 ويحتاج ذاكرة GPU كبيرة.",
          "الترقيات: يزيل [الإصدار 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0) الاسم البديل `/v1/duplex` وخيار V1 لمشغّل النموذج، فافحص ملفات النشر القديمة.",
          "القياسات عن بُعد: يجمع vLLM الأساسي بيانات استخدام مجهولة افتراضيًا، وتذكر [وثائقه](https://docs.vllm.ai/en/stable/usage/usage_stats.html) `VLLM_NO_USAGE_STATS=1` للإيقاف."
        ]
      },
      "overview": {
        "id": "what-is-vllm-omni",
        "title": "ما هو vLLM-Omni؟",
        "content": [
          "**يصف vLLM-Omni نفسه بأنه إطار لاستدلال وخدمة النماذج متعددة الوسائط.** ويشمل محوّلات الانتشار ونماذج التوليد المتوازي الأخرى إلى جانب النماذج ذاتية الانحدار.",
          "تسرد الوثائق نماذج شاملة وتحويل النص إلى كلام وانتشار الصورة والفيديو ونماذج سياسات الروبوت."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**استخدم بيئة افتراضية جديدة أو صورة Docker الرسمية.**"
        ],
        "columns": [
          "العنصر",
          "التفاصيل"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "التفاصيل": "[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)"
          },
          {
            "العنصر": "المصدر",
            "التفاصيل": "[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)"
          },
          {
            "العنصر": "التثبيت",
            "التفاصيل": "`uv pip install vllm-omni==0.36.0`"
          },
          {
            "العنصر": "Docker",
            "التفاصيل": "[Docker](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
          },
          {
            "العنصر": "الدليل",
            "التفاصيل": "[البدء السريع](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)"
          },
          {
            "العنصر": "السعر",
            "التفاصيل": "مجاني؛ Apache 2.0"
          }
        ],
        "note": "يحتاج إلى طرفية ومعالج رسوميات مدعوم، ولا يوجد مثبّت لسطح المكتب. ولم نعثر على صفحة سياسة خصوصية للمشروع."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت vLLM-Omni",
        "content": [
          "**تتبع الخطوات [دليل البدء السريع](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) لبطاقات NVIDIA CUDA.**"
        ],
        "numberedItems": [
          "أنشئ بيئة جديدة: `uv venv --python 3.12 --seed` ثم فعّلها.",
          "ثبّت `vllm==0.36.0` من فهرس PyTorch cu132 كما في الدليل.",
          "نفّذ `uv pip install vllm-omni==0.36.0`.",
          "افحص البيئة بالأمر `uv pip check`.",
          "شغّل خادماً: `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**يسمّي [دليل بطاقات الرسومات](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) المسرّعات المدعومة دون حد أدنى عام للذاكرة.**"
        ],
        "items": [
          "**NVIDIA:** قدرة حوسبة 7.5 أو أعلى مثل T4 وسلسلة RTX 20 وL4 وH100.",
          "**AMD:** جرى التحقق على gfx942، ويتوقع الدليل عمل البطاقات الأخرى التي يدعمها vLLM.",
          "**Intel:** جرى التحقق على Arc B، وتحتاج Moore Threads إلى MUSA SDK.",
          "**ملاحظة:** يذكر الدليل أن قبول التشغيل لـ ROCm وXPU وMUSA في 0.36.0 لم يكتمل."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**تعمل النماذج على عتادك، ويذكر المستودع هذه العائلات.**"
        ],
        "items": [
          "**متعددة الوسائط:** Qwen3-Omni وMiniCPM-o وCosmos3 وBAGEL.",
          "**توليد الكلام:** Qwen3-TTS وCosyVoice3 وChatterbox.",
          "**انتشار الصور والفيديو والصوت:** Wan2.2 وLTX-2.5 وMiniMax H3.",
          "**سياسات الروبوت:** π0.5 وGR00T-N1.7."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**ما يلي مأخوذ من مصادر المشروع نفسه.**"
        ],
        "items": [
          "خادم API متوافق مع OpenAI بنقاط للصورة والصوت والفيديو والوقت الفعلي.",
          "إخراج متدفق وصوت فوري ثنائي الاتجاه.",
          "توازٍ على مستوى الموترات وخط المعالجة والبيانات والخبراء.",
          "مراحل منفصلة تربطها موصلات."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**خادم صور:** شغّل `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091` وأرسل الموجّه إلى `/v1/images/generations`.",
          "**نص برمجي دون خادم:** استورد `Omni` من `vllm_omni.entrypoints.omni` واستدعِ `generate`.",
          "**صوت فوري:** اتصل بـ `/v1/realtime?duplex=1` لصوت ثنائي الاتجاه مع نموذج داعم."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**خلط الإصدارات.** تحذير الاستيراد يعني اختلاف الرقم الرئيسي أو الفرعي.",
          "**عدم التعرف على `--omni`.** يطلب الدليل وجود الحزمتين في البيئة نفسها.",
          "**تشغيل Docker دون أمر.** صورة CUDA بلا نقطة دخول افتراضية، فأضف `vllm serve ... --omni`.",
          "**إبقاء `/v1/duplex` في العميل.** أُزيل هذا الاسم في 0.36.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": "**تعمل النماذج والطلبات على خوادمك.** تأتي الأوزان من Hugging Face، وتمرر أمثلة Docker رمز Hugging Face."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "وجه الاختلاف"
        ],
        "rows": [
          {
            "التطبيق": "[vLLM](/ar/power-local-llm/vllm-explained)",
            "وجه الاختلاف": "المحرك الأساسي الموجه للنص."
          },
          {
            "التطبيق": "[SGLang](/ar/power-local-llm/sglang-explained)",
            "وجه الاختلاف": "محرك خدمة لنماذج اللغة ونماذج الرؤية واللغة."
          },
          {
            "التطبيق": "[LMDeploy](/ar/power-local-llm/lmdeploy-review)",
            "وجه الاختلاف": "مجموعة أدوات نشر لها محركاتها."
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يستضيف خادم واحد عدة نماذج؟",
            "a": "وفق دليل الخدمة يستضيف كل خادم نموذجًا واحدًا."
          },
          {
            "q": "أي منفذ يستخدمه المثال؟",
            "a": "يشغّل البدء السريع الخادم على المنفذ 8091 مع الخيار --omni."
          },
          {
            "q": "هل توجد نسخ ليلية؟",
            "a": "نعم، تُبنى صور Docker ليلية لـ CUDA من الفرع الرئيسي."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق vLLM-Omni النظر إن كنت تشغّل vLLM وتحتاج الآن إلى نماذج صوت أو صور أو فيديو خلف واجهة واحدة. ثبّت إصداري الحزمتين وخطّط لذاكرة رسومية كبيرة واقرأ التغييرات غير المتوافقة قبل كل ترقية."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — الوثائق، قُرئت في 25 ديسمبر 2026.",
          "[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — ملف README والرخصة.",
          "[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — الإصدارات وخطوات التثبيت.",
          "[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — المنصات والمتطلبات.",
          "[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — جمع البيانات في vLLM وطريقة الإيقاف.",
          "[Release 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0)",
          "[GPU installation guide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[vLLM](/ar/power-local-llm/vllm-explained) — المحرك الأساسي الموجه للنص.",
          "[SGLang](/ar/power-local-llm/sglang-explained) — محرك خدمة لنماذج اللغة ونماذج الرؤية واللغة.",
          "[LMDeploy](/ar/power-local-llm/lmdeploy-review) — مجموعة أدوات نشر لها محركاتها.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب ولمن لا يناسب",
        "items": [
          "**مناسب:** للفرق التي تخدم نماذج متعددة الوسائط على خوادم Linux.",
          "**مناسب:** لمستخدمي vLLM الذين يريدون الصورة أو الكلام أيضًا.",
          "**غير مناسب:** لحواسيب Windows المحمولة وأجهزة Mac أو للدردشة النصية فقط."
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
    "title": "vLLM-Omni 리뷰: 이미지·오디오·영상 모델 서빙",
    "seoTitle": "vLLM-Omni 리뷰: 이미지·오디오·영상 모델 서빙",
    "intro": "vLLM-Omni는 vLLM을 텍스트, 이미지, 오디오, 영상, 로봇 동작 모델로 확장하는 Apache 2.0 프레임워크입니다. 이 리뷰는 [프로젝트 문서](https://docs.vllm.ai/projects/vllm-omni/en/latest/), 저장소, 릴리스를 바탕으로 합니다.",
    "metaDescription": "vLLM-Omni 리뷰: 이미지, 오디오, 영상, 옴니 모델을 내 GPU에서 OpenAI 호환 서버로 제공합니다. 설치 순서, 버전 조합, 하드웨어 요건.",
    "twitterDescription": "vLLM-Omni: 이미지·오디오·영상 모델을 내 GPU에서 OpenAI 호환 서버로 서빙.",
    "audience": "이미지·음성·영상용 로컬 AI 모델을 서빙하며 설치 제한을 먼저 알아야 하는 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM-Omni 리뷰",
    "targetKeywords": [
      "vLLM-Omni 리뷰",
      "vLLM-Omni 설치",
      "vLLM-Omni 요구 사양",
      "vLLM-Omni Windows",
      "vLLM 멀티모달",
      "멀티모달 모델 서빙"
    ],
    "current_models_mentioned": [
      "Qwen3-Omni-30B",
      "Z-Image-Turbo"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU",
      "H100"
    ],
    "leadAnswerBlock": "**vLLM-Omni는 이미지, 오디오, 영상, 옴니 모델을 내 Linux GPU 서버에서 OpenAI 호환 API로 제공합니다.** 프로젝트에 따르면 확산 모델 등 비자기회귀 모델까지 vLLM을 확장합니다. 0.36.0은 vLLM 0.36.0과 함께 설치합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "vLLM-Omni에는 어떤 vLLM 버전이 필요한가요?",
        "answer": "주 버전과 부 버전이 같은 버전입니다. [빠른 시작](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)은 vLLM 0.36.0과 vLLM-Omni 0.36.0을 짝지으며, 어긋나면 불러올 때 경고가 납니다.",
        "bullets": [
          "빠른 시작은 Linux와 Python 3.12를 명시합니다.",
          "GPU 안내서는 Windows를 기본 지원하지 않는다고 합니다.",
          "[0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0)은 2026년 12월 31일에 출시됐습니다."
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
        "label": "설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "vLLM-Omni란 무엇입니까?",
        "anchor": "what-is-vllm-omni"
      },
      {
        "label": "구하는 방법",
        "anchor": "get-it"
      },
      {
        "label": "vLLM-Omni 설치 방법",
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
        "label": "사용 예시",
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
      },
      {
        "label": "적합한 사용자와 적합하지 않은 사용자",
        "anchor": "who-should-use"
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
            "text": "vLLM-Omni는 vLLM에 멀티모달·확산 모델 서빙을 더하고 OpenAI 호환 서버를 제공합니다."
          },
          {
            "type": "plain-terms",
            "text": "한 서버에서 텍스트뿐 아니라 이미지, 음성, 영상을 만드는 모델도 실행할 수 있습니다."
          }
        ],
        "items": [
          "현재 버전은 2026년 12월 31일 출시된 0.36.0이며 vLLM 0.36.0과 짝을 이룹니다.",
          "라이선스: Apache 2.0, vLLM 프로젝트 소속.",
          "문서는 NVIDIA, AMD ROCm, Intel XPU, 여러 NPU를 명시합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 사용해 보고 쓴 글이 아닙니다. 프로젝트 문서, 저장소, 릴리스를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인 사항",
        "content": "**선택하기 전에 다음 사항을 확인하십시오.**",
        "items": [
          "버전: vLLM과 vLLM-Omni의 주·부 버전을 같게 유지하십시오([빠른 시작](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)).",
          "플랫폼: [GPU 안내](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)는 Linux만 명시하며 CUDA는 NVIDIA 연산 능력 7.5 이상입니다.",
          "메모리: 문서에 따르면 Qwen3-Omni-30B 예제는 H100 2장에서 확인했으며 GPU 메모리가 많이 필요합니다.",
          "업그레이드: [0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0)은 `/v1/duplex` 별칭과 model runner의 V1 선택을 없앴으니 기존 배포 파일을 확인하세요.",
          "텔레메트리: 기반인 vLLM은 기본으로 익명 사용 데이터를 수집합니다. [문서](https://docs.vllm.ai/en/stable/usage/usage_stats.html)는 `VLLM_NO_USAGE_STATS=1`로 끄는 방법을 안내합니다."
        ]
      },
      "overview": {
        "id": "what-is-vllm-omni",
        "title": "vLLM-Omni란 무엇입니까?",
        "content": [
          "**vLLM-Omni는 스스로를 옴니 모달리티 모델의 추론·서빙 프레임워크라고 설명합니다.** 자기회귀 모델 외에 Diffusion Transformer 같은 병렬 생성 모델도 다룹니다.",
          "문서에는 옴니 모델, 음성 합성, 이미지·영상 확산, 로봇 정책 모델이 나열되어 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "구하는 방법",
        "content": [
          "**새 가상 환경이나 공식 Docker 이미지를 사용하십시오.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "내용": "[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)"
          },
          {
            "항목": "소스",
            "내용": "[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)"
          },
          {
            "항목": "설치",
            "내용": "`uv pip install vllm-omni==0.36.0`"
          },
          {
            "항목": "Docker",
            "내용": "[Docker](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
          },
          {
            "항목": "안내",
            "내용": "[빠른 시작](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)"
          },
          {
            "항목": "가격",
            "내용": "무료, Apache 2.0"
          }
        ],
        "note": "터미널과 지원되는 GPU가 필요하며 데스크톱 설치 프로그램은 없습니다. 프로젝트의 개인정보처리방침 페이지를 찾지 못했습니다."
      },
      "setup": {
        "id": "setup",
        "title": "vLLM-Omni 설치 방법",
        "content": [
          "**NVIDIA CUDA용 [빠른 시작](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)을 따른 순서입니다.**"
        ],
        "numberedItems": [
          "새 환경을 만듭니다: `uv venv --python 3.12 --seed` 후 활성화.",
          "안내대로 PyTorch cu132 인덱스에서 `vllm==0.36.0`을 설치합니다.",
          "`uv pip install vllm-omni==0.36.0`을 실행합니다.",
          "`uv pip check`로 확인합니다.",
          "서버를 시작합니다: `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**[GPU 안내서](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)는 지원 가속기를 명시하지만 공통 최소 메모리는 없습니다.**"
        ],
        "items": [
          "**NVIDIA:** compute capability 7.5 이상(T4, RTX 20 시리즈, L4, H100 등).",
          "**AMD:** gfx942에서 검증. vLLM이 지원하는 다른 GPU도 동작할 것으로 안내합니다.",
          "**Intel:** Arc B 시리즈에서 검증. Moore Threads는 MUSA SDK가 필요합니다.",
          "**참고:** 안내서에 따르면 0.36.0의 ROCm, XPU, MUSA 실행 검증은 아직 남아 있습니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**모델은 내 장비에서 실행되며 저장소는 다음 계열을 나열합니다.**"
        ],
        "items": [
          "**옴니:** Qwen3-Omni, MiniCPM-o, Cosmos3, BAGEL.",
          "**음성 합성:** Qwen3-TTS, CosyVoice3, Chatterbox.",
          "**이미지·영상·오디오 확산:** Wan2.2, LTX-2.5, MiniMax H3.",
          "**로봇 정책:** π0.5, GR00T-N1.7."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인된 기능",
        "content": [
          "**다음 내용은 프로젝트 자체 자료에서 가져왔습니다.**"
        ],
        "items": [
          "이미지·음성·영상·실시간 엔드포인트를 갖춘 OpenAI 호환 API 서버.",
          "스트리밍 출력과 전이중 실시간 음성.",
          "텐서·파이프라인·데이터·전문가 병렬 처리.",
          "커넥터로 연결하는 분리형 단계 구성."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**이미지 서버:** `vllm serve Tongyi-MAI/Z-Image-Turbo --omni --port 8091`를 실행하고 `/v1/images/generations`에 프롬프트를 보냅니다.",
          "**오프라인 스크립트:** `vllm_omni.entrypoints.omni`에서 `Omni`를 불러와 `generate`를 호출합니다.",
          "**실시간 음성:** 지원 모델로 `/v1/realtime?duplex=1`에 연결해 전이중 오디오를 씁니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**버전 섞기.** 불러올 때의 경고는 주 또는 부 버전이 다르다는 뜻입니다.",
          "**`--omni` 인식 실패.** 두 패키지가 같은 환경에 있는지 확인하라고 안내합니다.",
          "**명령 없이 Docker 실행.** CUDA 이미지에는 기본 진입점이 없으니 `vllm serve ... --omni`를 붙입니다.",
          "**클라이언트에 `/v1/duplex` 유지.** 이 별칭은 0.36.0에서 제거됐습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": "**모델과 요청은 직접 구성한 서버에서 처리됩니다.** 가중치는 Hugging Face에서 받으며 Docker 예제는 Hugging Face 토큰을 전달합니다."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 도구와 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "차이점"
        ],
        "rows": [
          {
            "앱": "[vLLM](/ko/power-local-llm/vllm-explained)",
            "차이점": "텍스트 중심의 기본 엔진."
          },
          {
            "앱": "[SGLang](/ko/power-local-llm/sglang-explained)",
            "차이점": "언어·비전 언어 모델용 서빙 엔진."
          },
          {
            "앱": "[LMDeploy](/ko/power-local-llm/lmdeploy-review)",
            "차이점": "자체 엔진을 갖춘 배포 도구 모음."
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "서버 하나에 여러 모델을 올릴 수 있습니까?",
            "a": "서빙 안내에 따르면 서버 인스턴스마다 모델 하나를 호스팅합니다."
          },
          {
            "q": "예제는 어떤 포트를 씁니까?",
            "a": "빠른 시작은 --omni 옵션으로 8091 포트에서 서버를 띄웁니다."
          },
          {
            "q": "나이틀리 빌드가 있습니까?",
            "a": "네, main 브랜치에서 매일 CUDA Docker 이미지를 빌드합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "이미 vLLM을 운영하며 음성, 이미지, 영상 모델을 하나의 API 뒤에 두려는 경우 살펴볼 만합니다. 두 패키지 버전을 고정하고 GPU 메모리를 넉넉히 잡고 업그레이드 전에 호환성 변경을 읽으세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — 프로젝트 문서, 2026년 12월 25일 확인.",
          "[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — README와 라이선스.",
          "[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — 버전과 설치 단계.",
          "[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — 플랫폼과 요구 사항.",
          "[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — vLLM의 데이터 수집과 해제 방법.",
          "[Release 0.36.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.36.0)",
          "[GPU installation guide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[vLLM](/ko/power-local-llm/vllm-explained) — 텍스트 중심의 기본 엔진.",
          "[SGLang](/ko/power-local-llm/sglang-explained) — 언어·비전 언어 모델용 서빙 엔진.",
          "[LMDeploy](/ko/power-local-llm/lmdeploy-review) — 자체 엔진을 갖춘 배포 도구 모음.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자와 적합하지 않은 사용자",
        "items": [
          "**적합:** Linux GPU 서버에서 멀티모달 모델을 서빙하는 팀.",
          "**적합:** 이미 vLLM을 쓰며 이미지나 음성도 필요한 개발자.",
          "**부적합:** Windows 노트북, Mac, 텍스트 채팅만 필요한 경우."
        ]
      }
    }
  }
}
