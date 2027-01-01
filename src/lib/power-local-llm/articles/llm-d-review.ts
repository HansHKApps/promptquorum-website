// Power Local LLM — FeatureAppPost review: llm-d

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
    "title": "llm-d Review: Kubernetes LLM Serving Across Accelerators",
    "seoTitle": "llm-d Review: Kubernetes LLM Serving Across Accelerators",
    "intro": "llm-d is an Apache-2.0 stack for distributed LLM inference on Kubernetes, a Cloud Native Computing Foundation sandbox project. This review draws on the [project website](https://llm-d.ai), its documentation, repository and releases.",
    "metaDescription": "llm-d review: open-source LLM serving on Kubernetes with prefix-cache-aware routing across NVIDIA, AMD, Intel and more. Setup and hardware needs.",
    "twitterDescription": "llm-d: cache-aware request routing and operations above vLLM and SGLang, on your own Kubernetes cluster.",
    "audience": "Platform engineers who want to serve local AI models at scale and need to know the hardware and operating requirements first.",
    "readTime": "6 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "llm-d review",
    "targetKeywords": [
      "llm-d review",
      "llm-d requirements",
      "llm-d quickstart",
      "llm-d kubernetes",
      "llm-d vllm",
      "distributed llm inference"
    ],
    "current_models_mentioned": [
      "Qwen3-32B",
      "Qwen3-1.7B"
    ],
    "current_hardware_mentioned": [
      "H100 80 GB",
      "Kubernetes cluster"
    ],
    "originalSource": "https://llm-d.ai",
    "nugget": {
      "angle": "cache- and load-aware routing across accelerator vendors",
      "fact": "The README describes prefix-cache and load-aware routing above vLLM and SGLang, and the accelerator page lists NVIDIA, AMD, Intel XPU, Google TPU, CPU and others.",
      "sourceUrl": "https://github.com/llm-d/llm-d",
      "readDate": "2027-01-01"
    },
    "leadAnswerBlock": "**llm-d routes model requests by prefix cache and load across your Kubernetes cluster, on accelerators from NVIDIA, AMD, Intel, Google and others, according to the project.** It is cluster software that sits above vLLM or SGLang; its default quickstart expects 4 NVIDIA GPUs.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes llm-d worth trying?",
        "answer": "Cache-aware and load-aware routing on your own cluster, with tested deployment recipes and support for several accelerator vendors. It is built for teams running Kubernetes, not for a single desktop.",
        "bullets": [
          "You can reduce replicas and tensor parallelism for a smaller NVIDIA setup.",
          "A CPU configuration with the smaller Qwen3-1.7B model is also documented.",
          "You need kubectl, Helm and a Hugging Face token stored as a secret."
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
        "label": "Before You Install llm-d",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is llm-d?",
        "anchor": "what-is-llm-d"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up llm-d",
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
        "label": "Who Should Use It and Who Should Not",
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
            "text": "llm-d is an open source layer above vLLM and SGLang that routes, scales and operates LLM serving on Kubernetes."
          },
          {
            "type": "plain-terms",
            "text": "You already have a cluster with accelerators; llm-d spreads model requests across it and keeps the service running."
          }
        ],
        "items": [
          "Current version: 1.1.0, released 7 December 2026; last repository change seen 30 December 2026.",
          "Licence: Apache 2.0; CNCF sandbox project.",
          "Model servers: vLLM and SGLang.",
          "Founders named by the project: Red Hat, Google Cloud, IBM Research, CoreWeave and NVIDIA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested llm-d. This review rests on the project’s own documentation, repository and releases."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install llm-d",
        "content": "**Check these points before you choose it.**",
        "items": [
          "Hardware: the default [quickstart](https://llm-d.ai/docs/getting-started/quickstart) needs 4 NVIDIA GPUs and 96 GiB memory per replica.",
          "Drivers: the [accelerator page](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) says the default images use CUDA 13.0, which needs driver R580 or newer in the normal case.",
          "Macs: the accelerator table has no Apple Silicon entry.",
          "Security: [advisories](https://github.com/llm-d/llm-d/security/advisories) of 10 December 2026 include a critical one for the batch gateway, listed as fixed in 1.1.0."
        ]
      },
      "overview": {
        "id": "what-is-llm-d",
        "title": "What Is llm-d?",
        "content": [
          "**llm-d describes itself as a distributed inference serving stack for production deployments on Kubernetes.** It adds routing and operations above model servers such as vLLM and SGLang.",
          "The project publishes tested deployment recipes, which it calls well-lit paths, as guides and Helm charts."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Clone the repository at the release branch and follow the quickstart with kubectl and Helm.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Website",
            "Details": "[llm-d.ai](https://llm-d.ai)"
          },
          {
            "Item": "Source",
            "Details": "[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d), branch release-1.1"
          },
          {
            "Item": "Tools",
            "Details": "kubectl and helm"
          },
          {
            "Item": "Guide",
            "Details": "[Quickstart](https://llm-d.ai/docs/getting-started/quickstart)"
          },
          {
            "Item": "Price",
            "Details": "Free; Apache 2.0"
          },
          {
            "Item": "Privacy policy",
            "Details": "[Privacy policy](https://www.redhat.com/en/about/privacy-policy)"
          }
        ],
        "note": "This is a multi-step setup for people who operate Kubernetes; there is no installer."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up llm-d",
        "content": [
          "**The order follows the [official quickstart](https://llm-d.ai/docs/getting-started/quickstart).**"
        ],
        "numberedItems": [
          "Check that `kubectl` and `helm` are installed and that your cluster exposes enough accelerators.",
          "Clone the repository and check out the branch `release-1.1`.",
          "Install the Gateway API Inference Extension CRDs and create a namespace.",
          "Create the secret `llm-d-hf-token` with the key `HF_TOKEN` from your Hugging Face account.",
          "Install the router with `helm install`, then apply the model server manifests for your hardware.",
          "Send a test request to the endpoint service with the model name your manifest serves."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Default setup:** 4 NVIDIA GPUs, with 2 per replica on one node, and 8 CPUs and 96 GiB of memory per replica; H100 80 GB is the reference.",
          "**Smaller setups:** reduce replicas and tensor parallelism and adjust the pod GPU request to match.",
          "**Driver:** the default CUDA 13.0 images normally need NVIDIA driver R580 or newer.",
          "**Other hardware:** AMD, Intel XPU, Google TPU and x86 CPU configurations are listed, some serving a different model."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "**Default model:** the quickstart deploys 2 replicas of `Qwen/Qwen3-32B` with vLLM.",
          "**CPU example:** a CPU configuration serves the smaller `Qwen/Qwen3-1.7B`.",
          "**Engines:** models run in vLLM or SGLang; weights are downloaded from Hugging Face."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These features come from the project documentation and repository.**"
        ],
        "items": [
          "Prefix-cache and load-aware request routing.",
          "Tiered KV cache offloading to CPU memory or disk.",
          "Prefill and decode disaggregation and wide expert parallelism for large models.",
          "Autoscaling, priority and fairness controls and OpenAI-compatible batch processing."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Chat traffic with shared prompts.** Prefix-cache-aware routing sends requests to replicas that already hold the prefix.",
          "**Offline jobs.** Process large batches through an OpenAI-compatible batch API.",
          "**Large models.** Split prefill and decode work across accelerators."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Pod stays in Pending.** The quickstart says `Insufficient nvidia.com/gpu` means the request exceeds the free GPUs on eligible nodes.",
          "**Replicas split across nodes.** The default needs each replica’s 2 GPUs on the same node.",
          "**Old driver with new images.** Check the CUDA version of the image against your driver."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": "**Models and requests run on the cluster you operate.** The quickstart downloads model weights from Hugging Face with your token; where the cluster runs, your own hardware or a cloud, decides where prompts are processed."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It and Who Should Not",
        "items": [
          "**Good fit:** platform teams serving many users on a multi-GPU cluster.",
          "**Good fit:** organisations standardised on Kubernetes and vLLM or SGLang.",
          "**Poor fit:** a single home PC or a Mac."
        ]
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
            "App": "[NVIDIA Dynamo](/power-local-llm/dynamo-review)",
            "Where it differs": "NVIDIA’s framework for datacenter-scale distributed inference."
          },
          {
            "App": "[KServe](/power-local-llm/kserve-review)",
            "Where it differs": "A general model-serving platform for Kubernetes."
          },
          {
            "App": "[LLMKube](/power-local-llm/llmkube-review)",
            "Where it differs": "A Kubernetes operator that also lists Apple Silicon."
          },
          {
            "App": "[GPUStack](/power-local-llm/gpustack-review)",
            "Where it differs": "A GPU cluster manager for on-premises local models."
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is llm-d a model?",
            "a": "No. It is serving software; the models, for example Qwen or gpt-oss, are downloaded separately."
          },
          {
            "q": "Does it need NVIDIA GPUs?",
            "a": "No. The accelerator page also lists AMD, Intel XPU, Google TPU, x86 CPU and several other vendors, with NVIDIA as the default in the guides."
          },
          {
            "q": "Can I try it without a large cluster?",
            "a": "The CPU configuration with a small model lowers the bar, but it still runs on Kubernetes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "llm-d is aimed at teams that already run Kubernetes and need to get more out of several accelerators. For one machine it is far more than you need; start with a runtime such as Ollama or a single vLLM server instead."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[llm-d.ai](https://llm-d.ai) — project website, read 25 December 2026.",
          "[llm-d/llm-d](https://github.com/llm-d/llm-d) — README, releases and licence.",
          "[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — hardware and setup steps.",
          "[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — supported accelerators and drivers.",
          "[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — released 7 December 2026.",
          "[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — published advisories."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[NVIDIA Dynamo](/power-local-llm/dynamo-review) — NVIDIA’s framework for datacenter-scale distributed inference.",
          "[KServe](/power-local-llm/kserve-review) — A general model-serving platform for Kubernetes.",
          "[LLMKube](/power-local-llm/llmkube-review) — A Kubernetes operator that also lists Apple Silicon.",
          "[GPUStack](/power-local-llm/gpustack-review) — A GPU cluster manager for on-premises local models.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "llm-d Review: Kubernetes LLM Serving Across Accelerators",
      "description": "llm-d review: open-source LLM serving on Kubernetes with prefix-cache-aware routing across NVIDIA, AMD, Intel and more. Setup and hardware needs.",
      "url": "https://www.promptquorum.com/power-local-llm/llm-d-review",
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
        "audienceType": "Platform engineers running local AI models on their own Kubernetes clusters"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "llm-d"
        },
        {
          "@type": "Thing",
          "name": "vLLM"
        },
        {
          "@type": "Thing",
          "name": "Kubernetes"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/llm-d-review"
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
          "name": "llm-d Review",
          "item": "https://www.promptquorum.com/power-local-llm/llm-d-review"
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
    "title": "llm-d Review: LLM-Serving auf Kubernetes, viele Chips",
    "seoTitle": "llm-d Review: LLM-Serving auf Kubernetes, viele Chips",
    "intro": "llm-d ist ein Apache-2.0-Stack für verteilte LLM-Inferenz auf Kubernetes und ein Sandbox-Projekt der Cloud Native Computing Foundation. Diese Rezension stützt sich auf die [Projektwebsite](https://llm-d.ai), Dokumentation, Repository und Releases.",
    "metaDescription": "llm-d: Open-Source-LLM-Serving auf Kubernetes mit Prefix-Cache-Routing auf Beschleunigern von NVIDIA, AMD, Intel und mehr. Einrichtung und Hardware.",
    "twitterDescription": "llm-d: cachebewusstes Routing und Betrieb oberhalb von vLLM und SGLang, auf Ihrem eigenen Kubernetes-Cluster.",
    "audience": "Plattform-Ingenieure, die lokale KI-Modelle skaliert bereitstellen und Hardware- und Betriebsanforderungen vorab kennen müssen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "llm-d Review",
    "targetKeywords": [
      "llm-d Test",
      "llm-d Anforderungen",
      "llm-d Schnellstart",
      "llm-d kubernetes",
      "llm-d vllm",
      "verteilte llm inferenz"
    ],
    "current_models_mentioned": [
      "Qwen3-32B",
      "Qwen3-1.7B"
    ],
    "current_hardware_mentioned": [
      "H100 80 GB",
      "Kubernetes cluster"
    ],
    "leadAnswerBlock": "**llm-d verteilt Modellanfragen nach Prefix-Cache und Last über Ihren Kubernetes-Cluster, laut Projekt auf Beschleunigern von NVIDIA, AMD, Intel, Google und weiteren.** Es ist Cluster-Software oberhalb von vLLM oder SGLang; der Standard-Quickstart erwartet 4 NVIDIA-GPUs.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum lohnt sich llm-d?",
        "answer": "Cache- und lastabhängiges Routing auf eigenem Cluster, mit geprüften Deployment-Rezepten und mehreren Beschleuniger-Anbietern. Gedacht für Teams mit Kubernetes, nicht für einen einzelnen Desktop-Rechner.",
        "bullets": [
          "Für kleinere NVIDIA-Setups lassen sich Repliken und Tensor-Parallelität reduzieren.",
          "Auch eine CPU-Konfiguration mit dem kleineren Qwen3-1.7B ist dokumentiert.",
          "Nötig sind kubectl, Helm und ein als Secret gespeichertes Hugging-Face-Token."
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
        "label": "Bevor Sie llm-d installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist llm-d?",
        "anchor": "what-is-llm-d"
      },
      {
        "label": "Bezug und Installation",
        "anchor": "get-it"
      },
      {
        "label": "llm-d einrichten",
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
        "label": "Für wen es passt und für wen nicht",
        "anchor": "who-should-use"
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
            "text": "llm-d ist eine Open-Source-Schicht über vLLM und SGLang, die LLM-Serving auf Kubernetes routet, skaliert und betreibt."
          },
          {
            "type": "plain-terms",
            "text": "Sie haben einen Cluster mit Beschleunigern; llm-d verteilt die Modellanfragen darauf und hält den Dienst am Laufen."
          }
        ],
        "items": [
          "Aktuelle Version: 1.1.0 vom 7. Dezember 2026; letzte gesehene Repository-Änderung am 30. Dezember 2026.",
          "Lizenz: Apache 2.0; CNCF-Sandbox-Projekt.",
          "Modellserver: vLLM und SGLang.",
          "Vom Projekt genannte Gründer: Red Hat, Google Cloud, IBM Research, CoreWeave und NVIDIA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat llm-d nicht selbst ausprobiert. Diese Rezension stützt sich auf Dokumentation, Repository und Releases des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie llm-d installieren",
        "content": "**Prüfen Sie diese Punkte vor der Wahl.**",
        "items": [
          "Hardware: Der Standard-[Schnellstart](https://llm-d.ai/docs/getting-started/quickstart) braucht 4 NVIDIA-GPUs und 96 GiB Speicher je Replik.",
          "Treiber: Laut [Beschleuniger-Seite](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) nutzen die Standard-Images CUDA 13.0, was im Normalfall Treiber R580 oder neuer verlangt.",
          "Mac: Die Beschleuniger-Tabelle enthält keinen Eintrag für Apple Silicon.",
          "Sicherheit: Die [Hinweise](https://github.com/llm-d/llm-d/security/advisories) vom 10. Dezember 2026 enthalten einen kritischen zum Batch-Gateway, laut Angabe in 1.1.0 behoben."
        ]
      },
      "overview": {
        "id": "what-is-llm-d",
        "title": "Was ist llm-d?",
        "content": [
          "**llm-d beschreibt sich als Stack für verteiltes Inferenz-Serving in produktiven Kubernetes-Umgebungen.** Er ergänzt Routing und Betrieb oberhalb von Modellservern wie vLLM und SGLang.",
          "Das Projekt veröffentlicht geprüfte Deployment-Rezepte, „Well-Lit Paths“ genannt, als Anleitungen und Helm-Charts."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**Klonen Sie das Repository im Release-Branch und folgen Sie dem Schnellstart mit kubectl und Helm.**"
        ],
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Website",
            "Angaben": "[llm-d.ai](https://llm-d.ai)"
          },
          {
            "Punkt": "Quelle",
            "Angaben": "[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d), Branch release-1.1"
          },
          {
            "Punkt": "Werkzeuge",
            "Angaben": "kubectl und helm"
          },
          {
            "Punkt": "Anleitung",
            "Angaben": "[Schnellstart](https://llm-d.ai/docs/getting-started/quickstart)"
          },
          {
            "Punkt": "Preis",
            "Angaben": "Kostenlos; Apache 2.0"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[Datenschutzerklärung](https://www.redhat.com/en/about/privacy-policy)"
          }
        ],
        "note": "Ein mehrstufiges Setup für Menschen, die Kubernetes betreiben; einen Installer gibt es nicht."
      },
      "setup": {
        "id": "setup",
        "title": "llm-d einrichten",
        "content": [
          "**Die Reihenfolge folgt dem [offiziellen Quickstart](https://llm-d.ai/docs/getting-started/quickstart).**"
        ],
        "numberedItems": [
          "Prüfen Sie, dass `kubectl` und `helm` installiert sind und der Cluster genug Beschleuniger meldet.",
          "Klonen Sie das Repository und wechseln Sie auf den Branch `release-1.1`.",
          "Installieren Sie die CRDs der Gateway API Inference Extension und legen Sie einen Namespace an.",
          "Legen Sie das Secret `llm-d-hf-token` mit dem Schlüssel `HF_TOKEN` aus Ihrem Hugging-Face-Konto an.",
          "Installieren Sie den Router mit `helm install` und wenden Sie die Model-Server-Manifeste für Ihre Hardware an.",
          "Senden Sie eine Testanfrage an den Endpunkt-Service mit dem Modellnamen aus Ihrem Manifest."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Standard:** 4 NVIDIA-GPUs, je 2 pro Replik auf einem Knoten, dazu 8 CPUs und 96 GiB Speicher je Replik; Referenz ist H100 80 GB.",
          "**Kleiner:** Repliken und Tensor-Parallelität senken und die GPU-Anforderung des Pods anpassen.",
          "**Treiber:** Die Standard-Images mit CUDA 13.0 brauchen im Normalfall NVIDIA-Treiber R580 oder neuer.",
          "**Andere Hardware:** Konfigurationen für AMD, Intel XPU, Google TPU und x86-CPU sind aufgeführt, teils mit anderem Modell."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "items": [
          "**Standardmodell:** Der Quickstart startet 2 Repliken von `Qwen/Qwen3-32B` mit vLLM.",
          "**CPU-Beispiel:** Eine CPU-Konfiguration bedient das kleinere `Qwen/Qwen3-1.7B`.",
          "**Engines:** Modelle laufen in vLLM oder SGLang; Gewichte kommen von Hugging Face."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut Quellen",
        "content": [
          "**Diese Funktionen stammen aus Dokumentation und Repository des Projekts.**"
        ],
        "items": [
          "Routing nach Präfix-Cache und Last.",
          "Gestuftes Auslagern des KV-Cache in CPU-Speicher oder auf Platte.",
          "Trennung von Prefill und Decode sowie breite Experten-Parallelität für große Modelle.",
          "Autoskalierung, Prioritäts- und Fairness-Regeln und OpenAI-kompatible Batch-Verarbeitung."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Chat mit gemeinsamen Prompts.** Prefix-Cache-Routing schickt Anfragen an Repliken, die den Anfang bereits kennen.",
          "**Offline-Aufträge.** Große Stapel über eine OpenAI-kompatible Batch-API verarbeiten.",
          "**Große Modelle.** Prefill und Decode auf verschiedene Beschleuniger aufteilen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Pod bleibt in Pending.** Laut Quickstart bedeutet `Insufficient nvidia.com/gpu`, dass die Anforderung die freien GPUs übersteigt.",
          "**Replik auf zwei Knoten.** Standardmäßig müssen die 2 GPUs einer Replik auf demselben Knoten liegen.",
          "**Alter Treiber, neues Image.** Vergleichen Sie die CUDA-Version des Images mit Ihrem Treiber."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": "**Modelle und Anfragen laufen auf dem Cluster, den Sie betreiben.** Der Schnellstart lädt Modellgewichte mit Ihrem Token von Hugging Face; ob der Cluster auf eigener Hardware oder in der Cloud läuft, bestimmt den Verarbeitungsort."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es passt und für wen nicht",
        "items": [
          "**Passt gut:** für Plattform-Teams, die viele Nutzer auf einem Multi-GPU-Cluster bedienen.",
          "**Passt gut:** für Organisationen mit Kubernetes und vLLM oder SGLang.",
          "**Passt schlecht:** für einen einzelnen Heim-PC oder Mac."
        ]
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
            "App": "[NVIDIA Dynamo](/de/power-local-llm/dynamo-review)",
            "Unterschied": "NVIDIAs Framework für verteilte Inferenz im Rechenzentrumsmaßstab."
          },
          {
            "App": "[KServe](/de/power-local-llm/kserve-review)",
            "Unterschied": "Eine allgemeine Model-Serving-Plattform für Kubernetes."
          },
          {
            "App": "[LLMKube](/de/power-local-llm/llmkube-review)",
            "Unterschied": "Ein Kubernetes-Operator, der auch Apple Silicon nennt."
          },
          {
            "App": "[GPUStack](/de/power-local-llm/gpustack-review)",
            "Unterschied": "Ein GPU-Cluster-Manager für lokale Modelle im eigenen Haus."
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist llm-d ein Modell?",
            "a": "Nein. Es ist Serving-Software; Modelle wie Qwen oder gpt-oss werden separat geladen."
          },
          {
            "q": "Braucht es NVIDIA-GPUs?",
            "a": "Nein. Die Beschleuniger-Seite nennt auch AMD, Intel XPU, Google TPU, x86-CPU und weitere Anbieter; NVIDIA ist Standard in den Anleitungen."
          },
          {
            "q": "Kann ich es ohne großen Cluster ausprobieren?",
            "a": "Die CPU-Konfiguration mit kleinem Modell senkt die Hürde, läuft aber weiterhin auf Kubernetes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "llm-d richtet sich an Teams, die schon Kubernetes betreiben und mehr aus mehreren Beschleunigern holen wollen. Für eine einzelne Maschine ist es weit überdimensioniert; dort genügt eine Laufzeit wie Ollama oder ein einzelner vLLM-Server."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[llm-d.ai](https://llm-d.ai) — Projektwebsite, gelesen am 25. Dezember 2026.",
          "[llm-d/llm-d](https://github.com/llm-d/llm-d) — README, Releases und Lizenz.",
          "[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — Hardware und Einrichtungsschritte.",
          "[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — unterstützte Beschleuniger und Treiber.",
          "[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — veröffentlicht am 7. Dezember 2026.",
          "[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — veröffentlichte Hinweise."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[NVIDIA Dynamo](/de/power-local-llm/dynamo-review) — NVIDIAs Framework für verteilte Inferenz im Rechenzentrumsmaßstab.",
          "[KServe](/de/power-local-llm/kserve-review) — Eine allgemeine Model-Serving-Plattform für Kubernetes.",
          "[LLMKube](/de/power-local-llm/llmkube-review) — Ein Kubernetes-Operator, der auch Apple Silicon nennt.",
          "[GPUStack](/de/power-local-llm/gpustack-review) — Ein GPU-Cluster-Manager für lokale Modelle im eigenen Haus.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Avis llm-d : des LLM sur Kubernetes, multi-puces",
    "seoTitle": "Avis llm-d : des LLM sur Kubernetes, multi-puces",
    "intro": "llm-d est une pile Apache-2.0 d’inférence distribuée de LLM sur Kubernetes, projet sandbox de la Cloud Native Computing Foundation. Cet avis s’appuie sur le [site du projet](https://llm-d.ai), sa documentation, son dépôt et ses versions.",
    "metaDescription": "Avis llm-d : service de LLM open source sur Kubernetes avec routage selon le cache de préfixe, sur NVIDIA, AMD, Intel et plus. Installation et matériel.",
    "twitterDescription": "llm-d : routage tenant compte du cache et exploitation au-dessus de vLLM et SGLang, sur votre cluster Kubernetes.",
    "audience": "Ingénieurs plateforme qui veulent servir des modèles d’IA locale à grande échelle et connaître d’abord les besoins matériels.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "avis llm-d",
    "targetKeywords": [
      "avis llm-d",
      "llm-d prérequis",
      "llm-d démarrage rapide",
      "llm-d kubernetes",
      "llm-d vllm",
      "inférence llm distribuée"
    ],
    "current_models_mentioned": [
      "Qwen3-32B",
      "Qwen3-1.7B"
    ],
    "current_hardware_mentioned": [
      "H100 80 GB",
      "Kubernetes cluster"
    ],
    "leadAnswerBlock": "**llm-d répartit les requêtes selon le cache de préfixe et la charge sur votre cluster Kubernetes, sur des accélérateurs NVIDIA, AMD, Intel, Google et autres, selon le projet.** C’est un logiciel de cluster au-dessus de vLLM ou SGLang ; le quickstart par défaut attend 4 GPU NVIDIA.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer llm-d ?",
        "answer": "Un routage tenant compte du cache et de la charge sur votre propre cluster, avec des recettes de déploiement éprouvées et plusieurs fabricants d’accélérateurs. Il vise les équipes Kubernetes, pas un poste isolé.",
        "bullets": [
          "On peut réduire répliques et parallélisme tensoriel pour une installation NVIDIA plus petite.",
          "Une configuration CPU avec le petit Qwen3-1.7B est aussi documentée.",
          "Il faut kubectl, Helm et un jeton Hugging Face enregistré comme secret."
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
        "label": "Avant d’installer llm-d",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que llm-d ?",
        "anchor": "what-is-llm-d"
      },
      {
        "label": "Obtenir l’application",
        "anchor": "get-it"
      },
      {
        "label": "Installer et configurer llm-d",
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
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Circulation des données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui, et pour qui non",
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
            "text": "llm-d est une couche open source au-dessus de vLLM et SGLang qui route, met à l’échelle et exploite le service de LLM sur Kubernetes."
          },
          {
            "type": "plain-terms",
            "text": "Vous disposez d’un cluster avec accélérateurs ; llm-d y répartit les requêtes et maintient le service."
          }
        ],
        "items": [
          "Version actuelle : 1.1.0, publiée le 7 décembre 2026 ; dernier changement vu le 30 décembre 2026.",
          "Licence : Apache 2.0 ; projet sandbox de la CNCF.",
          "Serveurs de modèles : vLLM et SGLang.",
          "Fondateurs cités par le projet : Red Hat, Google Cloud, IBM Research, CoreWeave et NVIDIA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas essayé llm-d en pratique. Cet avis repose sur la documentation, le dépôt et les versions publiées par le projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer llm-d",
        "content": "**Vérifiez ces points avant de le choisir.**",
        "items": [
          "Matériel : le [démarrage rapide](https://llm-d.ai/docs/getting-started/quickstart) par défaut demande 4 GPU NVIDIA et 96 Gio par réplique.",
          "Pilotes : la [page accélérateurs](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) indique des images par défaut en CUDA 13.0, soit en général un pilote R580 ou plus récent.",
          "Mac : le tableau des accélérateurs ne mentionne pas Apple Silicon.",
          "Sécurité : les [avis](https://github.com/llm-d/llm-d/security/advisories) du 10 décembre 2026 en comptent un critique pour la passerelle batch, indiqué corrigé dans la 1.1.0."
        ]
      },
      "overview": {
        "id": "what-is-llm-d",
        "title": "Qu’est-ce que llm-d ?",
        "content": [
          "**llm-d se présente comme une pile d’inférence distribuée pour la production sur Kubernetes.** Elle ajoute routage et exploitation au-dessus de serveurs comme vLLM et SGLang.",
          "Le projet publie des recettes de déploiement éprouvées, appelées « well-lit paths », sous forme de guides et de charts Helm."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l’application",
        "content": [
          "**Clonez le dépôt sur la branche de version et suivez le démarrage rapide avec kubectl et Helm.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Détails": "[llm-d.ai](https://llm-d.ai)"
          },
          {
            "Élément": "Source",
            "Détails": "[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d), branche release-1.1"
          },
          {
            "Élément": "Outils",
            "Détails": "kubectl et helm"
          },
          {
            "Élément": "Guide",
            "Détails": "[Démarrage rapide](https://llm-d.ai/docs/getting-started/quickstart)"
          },
          {
            "Élément": "Prix",
            "Détails": "Gratuit ; Apache 2.0"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[Politique de confidentialité](https://www.redhat.com/en/about/privacy-policy)"
          }
        ],
        "note": "Une installation en plusieurs étapes pour des équipes qui exploitent Kubernetes ; il n’y a pas d’installateur."
      },
      "setup": {
        "id": "setup",
        "title": "Installer et configurer llm-d",
        "content": [
          "**L’ordre suit le [quickstart officiel](https://llm-d.ai/docs/getting-started/quickstart).**"
        ],
        "numberedItems": [
          "Vérifiez que `kubectl` et `helm` sont installés et que le cluster expose assez d’accélérateurs.",
          "Clonez le dépôt et passez sur la branche `release-1.1`.",
          "Installez les CRD de Gateway API Inference Extension et créez un namespace.",
          "Créez le secret `llm-d-hf-token` avec la clé `HF_TOKEN` de votre compte Hugging Face.",
          "Installez le routeur avec `helm install`, puis appliquez les manifestes du serveur de modèles adaptés à votre matériel.",
          "Envoyez une requête de test au service de point d’accès avec le nom du modèle servi."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**Configuration par défaut :** 4 GPU NVIDIA, 2 par réplique sur un même nœud, avec 8 CPU et 96 Gio de mémoire par réplique ; référence H100 80 Go.",
          "**Plus petit :** réduisez répliques et parallélisme tensoriel et ajustez la demande de GPU du pod.",
          "**Pilote :** les images CUDA 13.0 par défaut demandent en principe le pilote NVIDIA R580 ou plus récent.",
          "**Autre matériel :** des configurations AMD, Intel XPU, Google TPU et CPU x86 sont listées, certaines avec un autre modèle."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "items": [
          "**Modèle par défaut :** le quickstart déploie 2 répliques de `Qwen/Qwen3-32B` avec vLLM.",
          "**Exemple CPU :** une configuration CPU sert le plus petit `Qwen/Qwen3-1.7B`.",
          "**Moteurs :** les modèles tournent dans vLLM ou SGLang ; les poids viennent de Hugging Face."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces fonctions viennent de la documentation et du dépôt du projet.**"
        ],
        "items": [
          "Routage selon le cache de préfixe et la charge.",
          "Déchargement hiérarchisé du cache KV vers la mémoire CPU ou le disque.",
          "Désagrégation prefill/decode et parallélisme d’experts étendu pour les grands modèles.",
          "Mise à l’échelle automatique, priorités et équité, traitement par lots compatible OpenAI."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Conversations aux préfixes communs.** Le routage par cache envoie la requête vers une réplique qui possède déjà le préfixe.",
          "**Traitements différés.** Traitez de gros lots via une API batch compatible OpenAI.",
          "**Grands modèles.** Répartissez prefill et decode entre accélérateurs."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Pod bloqué en Pending.** Selon le quickstart, `Insufficient nvidia.com/gpu` signifie que la demande dépasse les GPU libres.",
          "**Réplique sur deux nœuds.** Par défaut, les 2 GPU d’une réplique doivent être sur le même nœud.",
          "**Vieux pilote, image récente.** Comparez la version CUDA de l’image avec votre pilote."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Circulation des données et confidentialité",
        "content": "**Modèles et requêtes s’exécutent sur le cluster que vous exploitez.** Le démarrage rapide télécharge les poids depuis Hugging Face avec votre jeton ; l’emplacement du cluster, chez vous ou dans le cloud, détermine où les prompts sont traités."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui, et pour qui non",
        "items": [
          "**Adapté :** aux équipes plateforme servant de nombreux utilisateurs sur un cluster multi-GPU.",
          "**Adapté :** aux organisations sur Kubernetes avec vLLM ou SGLang.",
          "**Peu adapté :** à un PC personnel isolé ou à un Mac."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Ce qui change"
        ],
        "rows": [
          {
            "App": "[NVIDIA Dynamo](/fr/power-local-llm/dynamo-review)",
            "Ce qui change": "Le framework de NVIDIA pour l’inférence distribuée à l’échelle du centre de données."
          },
          {
            "App": "[KServe](/fr/power-local-llm/kserve-review)",
            "Ce qui change": "Une plateforme généraliste de service de modèles sur Kubernetes."
          },
          {
            "App": "[LLMKube](/fr/power-local-llm/llmkube-review)",
            "Ce qui change": "Un opérateur Kubernetes qui cite aussi Apple Silicon."
          },
          {
            "App": "[GPUStack](/fr/power-local-llm/gpustack-review)",
            "Ce qui change": "Un gestionnaire de cluster GPU pour modèles locaux sur site."
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "llm-d est-il un modèle ?",
            "a": "Non. C’est un logiciel de service ; les modèles comme Qwen ou gpt-oss se téléchargent à part."
          },
          {
            "q": "Faut-il des GPU NVIDIA ?",
            "a": "Non. La page accélérateurs cite aussi AMD, Intel XPU, Google TPU, CPU x86 et d’autres, NVIDIA étant le défaut des guides."
          },
          {
            "q": "Peut-on l’essayer sans gros cluster ?",
            "a": "La configuration CPU avec un petit modèle abaisse le seuil, mais elle tourne toujours sur Kubernetes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "llm-d vise les équipes qui exploitent déjà Kubernetes et veulent tirer plus de plusieurs accélérateurs. Pour une seule machine, c’est très surdimensionné : commencez par un moteur comme Ollama ou un unique serveur vLLM."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[llm-d.ai](https://llm-d.ai) — site du projet, lu le 25 décembre 2026.",
          "[llm-d/llm-d](https://github.com/llm-d/llm-d) — README, versions et licence.",
          "[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — matériel et étapes d’installation.",
          "[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — accélérateurs et pilotes pris en charge.",
          "[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — publiée le 7 décembre 2026.",
          "[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — avis publiés."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[NVIDIA Dynamo](/fr/power-local-llm/dynamo-review) — Le framework de NVIDIA pour l’inférence distribuée à l’échelle du centre de données.",
          "[KServe](/fr/power-local-llm/kserve-review) — Une plateforme généraliste de service de modèles sur Kubernetes.",
          "[LLMKube](/fr/power-local-llm/llmkube-review) — Un opérateur Kubernetes qui cite aussi Apple Silicon.",
          "[GPUStack](/fr/power-local-llm/gpustack-review) — Un gestionnaire de cluster GPU pour modèles locaux sur site.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "Reseña de llm-d: LLM en Kubernetes con varios aceleradores",
    "seoTitle": "Reseña de llm-d: LLM en Kubernetes con varios aceleradores",
    "intro": "llm-d es una pila Apache-2.0 de inferencia distribuida de LLM en Kubernetes, proyecto sandbox de la Cloud Native Computing Foundation. Esta reseña se basa en la [web del proyecto](https://llm-d.ai), su documentación, repositorio y versiones.",
    "metaDescription": "Reseña de llm-d: servicio de LLM de código abierto en Kubernetes con enrutado por caché de prefijo en NVIDIA, AMD, Intel y más. Instalación y hardware.",
    "twitterDescription": "llm-d: enrutado consciente de la caché y operación sobre vLLM y SGLang, en tu propio clúster Kubernetes.",
    "audience": "Ingenieros de plataforma que quieren servir modelos de IA local a escala y conocer antes los requisitos de hardware.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "llm-d análisis",
    "targetKeywords": [
      "llm-d análisis",
      "llm-d requisitos",
      "llm-d inicio rápido",
      "llm-d kubernetes",
      "llm-d vllm",
      "inferencia llm distribuida"
    ],
    "current_models_mentioned": [
      "Qwen3-32B",
      "Qwen3-1.7B"
    ],
    "current_hardware_mentioned": [
      "H100 80 GB",
      "Kubernetes cluster"
    ],
    "leadAnswerBlock": "**llm-d reparte las peticiones según la caché de prefijo y la carga en tu clúster Kubernetes, con aceleradores de NVIDIA, AMD, Intel, Google y otros, según el proyecto.** Es software de clúster sobre vLLM o SGLang; el inicio rápido por defecto espera 4 GPU NVIDIA.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué merece la pena probar llm-d?",
        "answer": "Enrutado según caché y carga en tu propio clúster, con recetas de despliegue probadas y varios fabricantes de aceleradores. Está pensado para equipos con Kubernetes, no para un solo ordenador.",
        "bullets": [
          "Se pueden reducir réplicas y paralelismo tensorial para un montaje NVIDIA menor.",
          "También se documenta una configuración de CPU con el pequeño Qwen3-1.7B.",
          "Hacen falta kubectl, Helm y un token de Hugging Face guardado como secreto."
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
        "label": "Antes de instalar llm-d",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es llm-d?",
        "anchor": "what-is-llm-d"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar llm-d",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Soporte de modelos locales",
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
        "label": "Para quién es y para quién no",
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
            "text": "llm-d es una capa de código abierto sobre vLLM y SGLang que enruta, escala y opera el servicio de LLM en Kubernetes."
          },
          {
            "type": "plain-terms",
            "text": "Ya tienes un clúster con aceleradores; llm-d reparte las peticiones entre ellos y mantiene el servicio."
          }
        ],
        "items": [
          "Versión actual: 1.1.0, del 7 de diciembre de 2026; último cambio visto en el repositorio el 30 de diciembre de 2026.",
          "Licencia: Apache 2.0; proyecto sandbox de la CNCF.",
          "Servidores de modelos: vLLM y SGLang.",
          "Fundadores que cita el proyecto: Red Hat, Google Cloud, IBM Research, CoreWeave y NVIDIA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado llm-d de forma práctica. Esta reseña se basa en la documentación, el repositorio y las versiones publicadas del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar llm-d",
        "content": "**Revisa estos puntos antes de elegirlo.**",
        "items": [
          "Hardware: el [inicio rápido](https://llm-d.ai/docs/getting-started/quickstart) por defecto necesita 4 GPU NVIDIA y 96 GiB por réplica.",
          "Controladores: la [página de aceleradores](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) indica imágenes por defecto con CUDA 13.0, que normalmente requiere controlador R580 o posterior.",
          "Mac: la tabla de aceleradores no incluye Apple Silicon.",
          "Seguridad: los [avisos](https://github.com/llm-d/llm-d/security/advisories) del 10 de diciembre de 2026 incluyen uno crítico sobre la pasarela batch, indicado como corregido en la 1.1.0."
        ]
      },
      "overview": {
        "id": "what-is-llm-d",
        "title": "¿Qué es llm-d?",
        "content": [
          "**llm-d se describe como una pila de inferencia distribuida para producción en Kubernetes.** Añade enrutado y operación por encima de servidores como vLLM y SGLang.",
          "El proyecto publica recetas de despliegue probadas, que llama «well-lit paths», como guías y charts de Helm."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Clona el repositorio en la rama de la versión y sigue el inicio rápido con kubectl y Helm.**"
        ],
        "columns": [
          "Elemento",
          "Detalle"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Detalle": "[llm-d.ai](https://llm-d.ai)"
          },
          {
            "Elemento": "Origen",
            "Detalle": "[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d), rama release-1.1"
          },
          {
            "Elemento": "Herramientas",
            "Detalle": "kubectl y helm"
          },
          {
            "Elemento": "Guía",
            "Detalle": "[Inicio rápido](https://llm-d.ai/docs/getting-started/quickstart)"
          },
          {
            "Elemento": "Precio",
            "Detalle": "Gratis; Apache 2.0"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalle": "[Política de privacidad](https://www.redhat.com/en/about/privacy-policy)"
          }
        ],
        "note": "Es una instalación de varios pasos para quien opera Kubernetes; no hay instalador."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar llm-d",
        "content": [
          "**El orden sigue el [inicio rápido oficial](https://llm-d.ai/docs/getting-started/quickstart).**"
        ],
        "numberedItems": [
          "Comprueba que `kubectl` y `helm` estén instalados y que el clúster exponga suficientes aceleradores.",
          "Clona el repositorio y cambia a la rama `release-1.1`.",
          "Instala los CRD de Gateway API Inference Extension y crea un namespace.",
          "Crea el secreto `llm-d-hf-token` con la clave `HF_TOKEN` de tu cuenta de Hugging Face.",
          "Instala el router con `helm install` y aplica los manifiestos del servidor de modelos para tu hardware.",
          "Envía una petición de prueba al servicio del punto de acceso con el nombre del modelo desplegado."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Por defecto:** 4 GPU NVIDIA, 2 por réplica en el mismo nodo, con 8 CPU y 96 GiB de memoria por réplica; la referencia es H100 80 GB.",
          "**Más pequeño:** reduce réplicas y paralelismo de tensores y ajusta las GPU que pide el pod.",
          "**Controlador:** las imágenes CUDA 13.0 por defecto necesitan normalmente el driver NVIDIA R580 o posterior.",
          "**Otro hardware:** hay configuraciones para AMD, Intel XPU, Google TPU y CPU x86, algunas con otro modelo."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Soporte de modelos locales",
        "items": [
          "**Modelo por defecto:** el inicio rápido despliega 2 réplicas de `Qwen/Qwen3-32B` con vLLM.",
          "**Ejemplo en CPU:** una configuración CPU sirve el modelo más pequeño `Qwen/Qwen3-1.7B`.",
          "**Motores:** los modelos corren en vLLM o SGLang; los pesos se descargan de Hugging Face."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Estas funciones proceden de la documentación y el repositorio del proyecto.**"
        ],
        "items": [
          "Enrutado según la caché de prefijos y la carga.",
          "Descarga por niveles de la caché KV a memoria CPU o disco.",
          "Separación de prefill y decode y paralelismo amplio de expertos para modelos grandes.",
          "Autoescalado, control de prioridad y equidad y procesamiento por lotes compatible con OpenAI."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Chats con prefijos comunes.** El enrutado por caché envía la petición a una réplica que ya tiene el prefijo.",
          "**Trabajos diferidos.** Procesa grandes lotes con una API batch compatible con OpenAI.",
          "**Modelos grandes.** Separa prefill y decode entre aceleradores."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Pod en Pending.** Según el inicio rápido, `Insufficient nvidia.com/gpu` indica que la petición supera las GPU libres.",
          "**Réplica en dos nodos.** Por defecto, las 2 GPU de cada réplica deben estar en el mismo nodo.",
          "**Driver antiguo con imagen nueva.** Compara la versión CUDA de la imagen con tu driver."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": "**Los modelos y las peticiones se ejecutan en el clúster que tú operas.** El inicio rápido descarga los pesos de Hugging Face con tu token; dónde está el clúster, en tu hardware o en la nube, decide dónde se procesan los prompts."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es y para quién no",
        "items": [
          "**Encaja:** equipos de plataforma que atienden a muchos usuarios en un clúster multi-GPU.",
          "**Encaja:** organizaciones con Kubernetes y vLLM o SGLang.",
          "**No encaja:** un único PC doméstico o un Mac."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "En qué se diferencia"
        ],
        "rows": [
          {
            "App": "[NVIDIA Dynamo](/es/power-local-llm/dynamo-review)",
            "En qué se diferencia": "El framework de NVIDIA para inferencia distribuida a escala de centro de datos."
          },
          {
            "App": "[KServe](/es/power-local-llm/kserve-review)",
            "En qué se diferencia": "Una plataforma general de servicio de modelos para Kubernetes."
          },
          {
            "App": "[LLMKube](/es/power-local-llm/llmkube-review)",
            "En qué se diferencia": "Un operador de Kubernetes que también cita Apple Silicon."
          },
          {
            "App": "[GPUStack](/es/power-local-llm/gpustack-review)",
            "En qué se diferencia": "Un gestor de clústeres GPU para modelos locales en tus instalaciones."
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿llm-d es un modelo?",
            "a": "No. Es software de servicio; los modelos como Qwen o gpt-oss se descargan aparte."
          },
          {
            "q": "¿Necesita GPU NVIDIA?",
            "a": "No. La página de aceleradores cita también AMD, Intel XPU, Google TPU, CPU x86 y otros, con NVIDIA por defecto en las guías."
          },
          {
            "q": "¿Se puede probar sin un clúster grande?",
            "a": "La configuración de CPU con un modelo pequeño baja el listón, pero sigue funcionando sobre Kubernetes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "llm-d es para equipos que ya usan Kubernetes y quieren sacar más partido a varios aceleradores. Para una sola máquina es muchísimo más de lo necesario: empieza con un motor como Ollama o un único servidor vLLM."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[llm-d.ai](https://llm-d.ai) — web del proyecto, leída el 25 de diciembre de 2026.",
          "[llm-d/llm-d](https://github.com/llm-d/llm-d) — README, versiones y licencia.",
          "[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — hardware y pasos de instalación.",
          "[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — aceleradores y controladores admitidos.",
          "[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — publicada el 7 de diciembre de 2026.",
          "[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — avisos publicados."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[NVIDIA Dynamo](/es/power-local-llm/dynamo-review) — El framework de NVIDIA para inferencia distribuida a escala de centro de datos.",
          "[KServe](/es/power-local-llm/kserve-review) — Una plataforma general de servicio de modelos para Kubernetes.",
          "[LLMKube](/es/power-local-llm/llmkube-review) — Un operador de Kubernetes que también cita Apple Silicon.",
          "[GPUStack](/es/power-local-llm/gpustack-review) — Un gestor de clústeres GPU para modelos locales en tus instalaciones.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "title": "Análise do llm-d: LLMs no Kubernetes em várias GPUs",
    "seoTitle": "Análise do llm-d: LLMs no Kubernetes em várias GPUs",
    "intro": "O llm-d é uma pilha Apache-2.0 de inferência distribuída de LLMs no Kubernetes, projeto sandbox da Cloud Native Computing Foundation. Esta análise se baseia no [site do projeto](https://llm-d.ai), na documentação, no repositório e nas versões.",
    "metaDescription": "Análise do llm-d: serviço de LLMs de código aberto no Kubernetes com roteamento por cache de prefixo em NVIDIA, AMD, Intel e mais. Instalação e hardware.",
    "twitterDescription": "llm-d: roteamento ciente de cache e operação acima de vLLM e SGLang, no seu próprio cluster Kubernetes.",
    "audience": "Engenheiros de plataforma que querem servir modelos de IA local em escala e saber antes os requisitos de hardware.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "llm-d análise",
    "targetKeywords": [
      "llm-d análise",
      "llm-d requisitos",
      "llm-d início rápido",
      "llm-d kubernetes",
      "llm-d vllm",
      "inferência distribuída llm"
    ],
    "current_models_mentioned": [
      "Qwen3-32B",
      "Qwen3-1.7B"
    ],
    "current_hardware_mentioned": [
      "H100 80 GB",
      "Kubernetes cluster"
    ],
    "leadAnswerBlock": "**O llm-d distribui as requisições conforme o cache de prefixo e a carga no seu cluster Kubernetes, em aceleradores NVIDIA, AMD, Intel, Google e outros, segundo o projeto.** É um software de cluster acima de vLLM ou SGLang; o quickstart padrão espera 4 GPUs NVIDIA.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que vale a pena testar o llm-d?",
        "answer": "Roteamento ciente de cache e de carga no seu próprio cluster, com receitas de implantação testadas e vários fabricantes de aceleradores. É voltado a equipes com Kubernetes, não a um único computador.",
        "bullets": [
          "Dá para reduzir réplicas e paralelismo de tensores para uma montagem NVIDIA menor.",
          "Também há uma configuração em CPU com o pequeno Qwen3-1.7B.",
          "São necessários kubectl, Helm e um token do Hugging Face salvo como secret."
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
        "label": "Antes de instalar o llm-d",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o llm-d?",
        "anchor": "what-is-llm-d"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o llm-d",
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
        "label": "Para quem serve e para quem não serve",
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
            "text": "O llm-d é uma camada de código aberto sobre vLLM e SGLang que roteia, escala e opera o serviço de LLMs no Kubernetes."
          },
          {
            "type": "plain-terms",
            "text": "Você já tem um cluster com aceleradores; o llm-d distribui os pedidos entre eles e mantém o serviço no ar."
          }
        ],
        "items": [
          "Versão atual: 1.1.0, de 7 de dezembro de 2026; última mudança vista no repositório em 30 de dezembro de 2026.",
          "Licença: Apache 2.0; projeto sandbox da CNCF.",
          "Servidores de modelos: vLLM e SGLang.",
          "Fundadores citados pelo projeto: Red Hat, Google Cloud, IBM Research, CoreWeave e NVIDIA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não testou o llm-d na prática. Esta análise se baseia na documentação, no repositório e nas versões publicadas pelo projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o llm-d",
        "content": "**Confira estes pontos antes de escolher.**",
        "items": [
          "Hardware: o [início rápido](https://llm-d.ai/docs/getting-started/quickstart) padrão precisa de 4 GPUs NVIDIA e 96 GiB por réplica.",
          "Drivers: a [página de aceleradores](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) informa imagens padrão com CUDA 13.0, o que em geral exige driver R580 ou mais novo.",
          "Mac: a tabela de aceleradores não traz Apple Silicon.",
          "Segurança: os [avisos](https://github.com/llm-d/llm-d/security/advisories) de 10 de dezembro de 2026 incluem um crítico sobre o gateway de lotes, indicado como corrigido na 1.1.0."
        ]
      },
      "overview": {
        "id": "what-is-llm-d",
        "title": "O que é o llm-d?",
        "content": [
          "**O llm-d se descreve como uma pilha de inferência distribuída para produção no Kubernetes.** Ele acrescenta roteamento e operação acima de servidores como vLLM e SGLang.",
          "O projeto publica receitas de implantação testadas, chamadas de \"well-lit paths\", como guias e charts Helm."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Clone o repositório no branch da versão e siga o início rápido com kubectl e Helm.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Site",
            "Detalhes": "[llm-d.ai](https://llm-d.ai)"
          },
          {
            "Item": "Fonte",
            "Detalhes": "[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d), branch release-1.1"
          },
          {
            "Item": "Ferramentas",
            "Detalhes": "kubectl e helm"
          },
          {
            "Item": "Guia",
            "Detalhes": "[Início rápido](https://llm-d.ai/docs/getting-started/quickstart)"
          },
          {
            "Item": "Preço",
            "Detalhes": "Gratuito; Apache 2.0"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[Política de privacidade](https://www.redhat.com/en/about/privacy-policy)"
          }
        ],
        "note": "É uma instalação em várias etapas para quem opera Kubernetes; não há instalador."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o llm-d",
        "content": [
          "**A ordem segue o [quickstart oficial](https://llm-d.ai/docs/getting-started/quickstart).**"
        ],
        "numberedItems": [
          "Confira se `kubectl` e `helm` estão instalados e se o cluster expõe aceleradores suficientes.",
          "Clone o repositório e mude para a branch `release-1.1`.",
          "Instale as CRDs do Gateway API Inference Extension e crie um namespace.",
          "Crie o secret `llm-d-hf-token` com a chave `HF_TOKEN` da sua conta Hugging Face.",
          "Instale o roteador com `helm install` e aplique os manifestos do servidor de modelos para o seu hardware.",
          "Envie uma requisição de teste ao serviço do endpoint com o nome do modelo implantado."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Padrão:** 4 GPUs NVIDIA, 2 por réplica no mesmo nó, com 8 CPUs e 96 GiB de memória por réplica; referência H100 80 GB.",
          "**Menor:** reduza réplicas e paralelismo de tensores e ajuste o pedido de GPU do pod.",
          "**Driver:** as imagens CUDA 13.0 padrão normalmente exigem o driver NVIDIA R580 ou mais recente.",
          "**Outro hardware:** há configurações para AMD, Intel XPU, Google TPU e CPU x86, algumas com outro modelo."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "**Modelo padrão:** o quickstart implanta 2 réplicas de `Qwen/Qwen3-32B` com vLLM.",
          "**Exemplo em CPU:** uma configuração de CPU serve o menor `Qwen/Qwen3-1.7B`.",
          "**Motores:** os modelos rodam em vLLM ou SGLang; os pesos vêm do Hugging Face."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Estes recursos vêm da documentação e do repositório do projeto.**"
        ],
        "items": [
          "Roteamento conforme cache de prefixo e carga.",
          "Descarregamento em camadas do cache KV para memória da CPU ou disco.",
          "Separação de prefill e decode e paralelismo amplo de especialistas para modelos grandes.",
          "Autoescalonamento, prioridade e justiça e processamento em lote compatível com OpenAI."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Conversas com prefixos em comum.** O roteamento por cache manda a requisição a uma réplica que já tem o prefixo.",
          "**Tarefas em lote.** Processe grandes lotes por uma API batch compatível com OpenAI.",
          "**Modelos grandes.** Separe prefill e decode entre aceleradores."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Pod preso em Pending.** Segundo o quickstart, `Insufficient nvidia.com/gpu` indica que o pedido passa das GPUs livres.",
          "**Réplica em dois nós.** Por padrão, as 2 GPUs de cada réplica precisam estar no mesmo nó.",
          "**Driver antigo com imagem nova.** Compare a versão CUDA da imagem com o seu driver."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": "**Modelos e pedidos rodam no cluster que você opera.** O início rápido baixa os pesos do Hugging Face com seu token; onde o cluster está, no seu hardware ou na nuvem, define onde os prompts são processados."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve e para quem não serve",
        "items": [
          "**Serve bem:** equipes de plataforma que atendem muitos usuários em um cluster com várias GPUs.",
          "**Serve bem:** organizações com Kubernetes e vLLM ou SGLang.",
          "**Serve mal:** um único PC em casa ou um Mac."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Em que difere"
        ],
        "rows": [
          {
            "App": "[NVIDIA Dynamo](/pt/power-local-llm/dynamo-review)",
            "Em que difere": "O framework da NVIDIA para inferência distribuída em escala de datacenter."
          },
          {
            "App": "[KServe](/pt/power-local-llm/kserve-review)",
            "Em que difere": "Uma plataforma geral de serviço de modelos para Kubernetes."
          },
          {
            "App": "[LLMKube](/pt/power-local-llm/llmkube-review)",
            "Em que difere": "Um operador Kubernetes que também cita Apple Silicon."
          },
          {
            "App": "[GPUStack](/pt/power-local-llm/gpustack-review)",
            "Em que difere": "Um gerenciador de clusters de GPU para modelos locais na própria empresa."
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O llm-d é um modelo?",
            "a": "Não. É software de serviço; modelos como Qwen ou gpt-oss são baixados à parte."
          },
          {
            "q": "Precisa de GPUs NVIDIA?",
            "a": "Não. A página de aceleradores cita também AMD, Intel XPU, Google TPU, CPU x86 e outros, com NVIDIA como padrão nos guias."
          },
          {
            "q": "Dá para testar sem um cluster grande?",
            "a": "A configuração em CPU com um modelo pequeno reduz a barreira, mas continua rodando em Kubernetes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O llm-d é para equipes que já operam Kubernetes e querem extrair mais de vários aceleradores. Para uma única máquina é muito mais do que o necessário: comece com um runtime como o Ollama ou um único servidor vLLM."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[llm-d.ai](https://llm-d.ai) — site do projeto, lido em 25 de dezembro de 2026.",
          "[llm-d/llm-d](https://github.com/llm-d/llm-d) — README, versões e licença.",
          "[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — hardware e etapas de instalação.",
          "[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — aceleradores e drivers suportados.",
          "[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — publicada em 7 de dezembro de 2026.",
          "[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — avisos publicados."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[NVIDIA Dynamo](/pt/power-local-llm/dynamo-review) — O framework da NVIDIA para inferência distribuída em escala de datacenter.",
          "[KServe](/pt/power-local-llm/kserve-review) — Uma plataforma geral de serviço de modelos para Kubernetes.",
          "[LLMKube](/pt/power-local-llm/llmkube-review) — Um operador Kubernetes que também cita Apple Silicon.",
          "[GPUStack](/pt/power-local-llm/gpustack-review) — Um gerenciador de clusters de GPU para modelos locais na própria empresa.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "title": "llm-dレビュー：KubernetesでのLLM配信",
    "seoTitle": "llm-dレビュー：KubernetesでのLLM配信",
    "intro": "llm-dはKubernetesで分散LLM推論を行うApache-2.0のスタックで、Cloud Native Computing Foundationのサンドボックスプロジェクトです。本レビューは[公式サイト](https://llm-d.ai)、ドキュメント、リポジトリ、リリース情報に基づきます。",
    "metaDescription": "llm-dレビュー：NVIDIA、AMD、Intelなどに対応し、プレフィックスキャッシュを考慮して振り分けるKubernetes向けのオープンソースLLM配信基盤。",
    "twitterDescription": "llm-d：vLLMとSGLangの上で、キャッシュを考慮した振り分けと運用を自分のKubernetesクラスタで。",
    "audience": "ローカルAIのモデルを大規模に提供したく、ハードウェアと運用の要件を先に知りたいプラットフォーム担当者。",
    "readTime": "6分で読める",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "llm-d レビュー",
    "targetKeywords": [
      "llm-d レビュー",
      "llm-d 要件",
      "llm-d クイックスタート",
      "llm-d kubernetes",
      "llm-d vllm",
      "分散LLM推論"
    ],
    "current_models_mentioned": [
      "Qwen3-32B",
      "Qwen3-1.7B"
    ],
    "current_hardware_mentioned": [
      "H100 80 GB",
      "Kubernetes cluster"
    ],
    "leadAnswerBlock": "**llm-dはプレフィックスキャッシュと負荷に応じてリクエストをKubernetesクラスタ内で振り分けます。開発プロジェクトによるとNVIDIA、AMD、Intel、Googleなどのアクセラレータに対応します。** vLLMやSGLangの上で動くクラスタ向けソフトで、標準のクイックスタートはNVIDIA GPU 4基を想定します。",
    "quickAnswerTop": {
      "ja": {
        "question": "llm-dを試す理由は？",
        "answer": "自前クラスタでキャッシュと負荷を考慮した振り分けができ、検証済みの導入手順と複数ベンダーのアクセラレータ対応があります。1台のPCではなくKubernetesを運用するチーム向けです。",
        "bullets": [
          "レプリカ数とテンソル並列を減らせば、より小さいNVIDIA構成にできます。",
          "小型のQwen3-1.7BをCPUで動かす構成も文書化されています。",
          "kubectl、Helm、シークレットに保存したHugging Faceトークンが必要です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "llm-dをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "llm-dとは",
        "anchor": "what-is-llm-d"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "llm-dのセットアップ手順",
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
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人・向いていない人",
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
            "text": "llm-dは、vLLMやSGLangの上でLLM配信のルーティング、拡張、運用を担うオープンソースの層です。"
          },
          {
            "type": "plain-terms",
            "text": "アクセラレータ付きのクラスターがある前提で、llm-dがリクエストを振り分け、サービスを維持します。"
          }
        ],
        "items": [
          "現行版は2026年12月7日公開の1.1.0。リポジトリで確認した最後の変更は2026年12月30日。",
          "ライセンス：Apache 2.0。CNCFサンドボックス。",
          "モデルサーバー：vLLMとSGLang。",
          "プロジェクトが挙げる創設者：Red Hat、Google Cloud、IBM Research、CoreWeave、NVIDIA。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはllm-dを実機で検証していません。本レビューは公式ドキュメント、リポジトリ、リリース情報に基づいています。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "llm-dをインストールする前に",
        "content": "**選ぶ前に次の点を確認してください。**",
        "items": [
          "ハードウェア：標準の[クイックスタート](https://llm-d.ai/docs/getting-started/quickstart)にはNVIDIA GPU4基と、レプリカごとに96 GiBが必要です。",
          "ドライバー：[アクセラレータのページ](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md)によると既定イメージはCUDA 13.0で、通常はR580以降のドライバーが必要です。",
          "Mac：アクセラレータ一覧にAppleシリコンはありません。",
          "セキュリティ：2026年12月10日の[勧告](https://github.com/llm-d/llm-d/security/advisories)にはバッチゲートウェイの重大なものがあり、1.1.0で修正済みとされています。"
        ]
      },
      "overview": {
        "id": "what-is-llm-d",
        "title": "llm-dとは",
        "content": [
          "**llm-dは、Kubernetes上の本番運用向け分散推論配信スタックと説明されています。** vLLMやSGLangなどのモデルサーバーの上にルーティングと運用機能を加えます。",
          "検証済みの構成手順を「well-lit paths」として、ガイドとHelmチャートで公開しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**リリースブランチをクローンし、kubectlとHelmでクイックスタートを進めます。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "内容": "[llm-d.ai](https://llm-d.ai)"
          },
          {
            "項目": "ソース",
            "内容": "[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d)、ブランチrelease-1.1"
          },
          {
            "項目": "必要ツール",
            "内容": "kubectlとhelm"
          },
          {
            "項目": "手順",
            "内容": "[クイックスタート](https://llm-d.ai/docs/getting-started/quickstart)"
          },
          {
            "項目": "価格",
            "内容": "無料（Apache 2.0）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[プライバシーポリシー](https://www.redhat.com/en/about/privacy-policy)"
          }
        ],
        "note": "Kubernetesを運用する人向けの複数手順の導入で、インストーラーはありません。"
      },
      "setup": {
        "id": "setup",
        "title": "llm-dのセットアップ手順",
        "content": [
          "**手順は[公式クイックスタート](https://llm-d.ai/docs/getting-started/quickstart)に沿っています。**"
        ],
        "numberedItems": [
          "`kubectl`と`helm`があり、クラスタに十分なアクセラレータがあることを確認します。",
          "リポジトリを取得し、`release-1.1`ブランチに切り替えます。",
          "Gateway API Inference ExtensionのCRDを入れ、名前空間を作ります。",
          "Hugging Faceのトークンを`HF_TOKEN`キーに持つシークレット`llm-d-hf-token`を作ります。",
          "`helm install`でルーターを入れ、使うハードウェア向けのモデルサーバー定義を適用します。",
          "エンドポイントのサービスへ、配信中のモデル名でテストリクエストを送ります。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**標準構成：** NVIDIA GPU 4基（1レプリカの2基は同一ノード）、レプリカごとに8 CPUと96 GiBメモリ。参照機はH100 80 GB。",
          "**小規模化：** レプリカ数とテンソル並列を下げ、PodのGPU要求も合わせます。",
          "**ドライバー：** 標準のCUDA 13.0イメージは通常R580以降が必要です。",
          "**他のハードウェア：** AMD、Intel XPU、Google TPU、x86 CPUの構成があり、別モデルを使うものもあります。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "items": [
          "**標準モデル：** クイックスタートは`Qwen/Qwen3-32B`の2レプリカをvLLMで配置します。",
          "**CPU例：** CPU構成では小型の`Qwen/Qwen3-1.7B`を配信します。",
          "**エンジン：** モデルはvLLMかSGLangで動き、重みはHugging Faceから取得します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "content": [
          "**以下の機能はプロジェクトのドキュメントとリポジトリに基づきます。**"
        ],
        "items": [
          "プレフィックスキャッシュと負荷を考慮したルーティング。",
          "KVキャッシュをCPUメモリやディスクへ階層的に退避。",
          "大型モデル向けのprefill/decode分離と大規模エキスパート並列。",
          "自動スケール、優先度・公平性の制御、OpenAI互換のバッチ処理。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**共通の前置きがある会話。** キャッシュを考慮し、前置きを保持するレプリカへ送ります。",
          "**オフライン処理。** OpenAI互換のバッチAPIで大量処理します。",
          "**大型モデル。** prefillとdecodeをアクセラレータ間で分担します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**PodがPendingのまま。** クイックスタートによると`Insufficient nvidia.com/gpu`は空きGPUを超える要求を意味します。",
          "**レプリカがノードをまたぐ。** 標準では1レプリカの2 GPUは同じノードに必要です。",
          "**古いドライバーと新しいイメージ。** イメージのCUDA版とドライバーを確認します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": "**モデルとリクエストは、運用するクラスター上で処理されます。** クイックスタートは自分のトークンでHugging Faceから重みを取得します。クラスターが自社機かクラウドかで、プロンプトの処理場所が決まります。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人・向いていない人",
        "items": [
          "**向いている：**複数GPUのクラスターで多くの利用者に提供するチーム。",
          "**向いている：**KubernetesとvLLMやSGLangを標準にしている組織。",
          "**向いていない：**家庭用PC1台やMac。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替ツール",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "違い"
        ],
        "rows": [
          {
            "アプリ": "[NVIDIA Dynamo](/ja/power-local-llm/dynamo-review)",
            "違い": "データセンター規模の分散推論向けのNVIDIAのフレームワーク。"
          },
          {
            "アプリ": "[KServe](/ja/power-local-llm/kserve-review)",
            "違い": "Kubernetes向けの汎用モデル配信基盤。"
          },
          {
            "アプリ": "[LLMKube](/ja/power-local-llm/llmkube-review)",
            "違い": "Appleシリコンにも対応を挙げるKubernetesオペレーター。"
          },
          {
            "アプリ": "[GPUStack](/ja/power-local-llm/gpustack-review)",
            "違い": "オンプレミスのローカルモデル向けGPUクラスター管理ツール。"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "llm-dはモデルですか？",
            "a": "いいえ。配信ソフトで、Qwenやgpt-ossなどのモデルは別途ダウンロードします。"
          },
          {
            "q": "NVIDIA GPUが必須ですか？",
            "a": "いいえ。AMD、Intel XPU、Google TPU、x86 CPUなども挙げられています。ガイドの既定はNVIDIAです。"
          },
          {
            "q": "大きなクラスターなしで試せますか？",
            "a": "小型モデルのCPU構成で敷居は下がりますが、Kubernetesは必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "llm-dは、すでにKubernetesを運用し、複数のアクセラレータをより活かしたいチーム向けです。1台のマシンには過剰なので、Ollamaや単体のvLLMサーバーから始めましょう。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[llm-d.ai](https://llm-d.ai) — 公式サイト（2026年12月25日確認）。",
          "[llm-d/llm-d](https://github.com/llm-d/llm-d) — README、リリース、ライセンス。",
          "[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — ハードウェアと導入手順。",
          "[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — 対応アクセラレータとドライバー。",
          "[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — 2026年12月7日公開。",
          "[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — 公開された勧告。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[NVIDIA Dynamo](/ja/power-local-llm/dynamo-review) — データセンター規模の分散推論向けのNVIDIAのフレームワーク。",
          "[KServe](/ja/power-local-llm/kserve-review) — Kubernetes向けの汎用モデル配信基盤。",
          "[LLMKube](/ja/power-local-llm/llmkube-review) — Appleシリコンにも対応を挙げるKubernetesオペレーター。",
          "[GPUStack](/ja/power-local-llm/gpustack-review) — オンプレミスのローカルモデル向けGPUクラスター管理ツール。",
          "[ローカルAIソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "llm-d 评测：Kubernetes 上的大模型服务",
    "seoTitle": "llm-d 评测：Kubernetes 上的大模型服务",
    "intro": "llm-d 是在 Kubernetes 上做分布式大模型推理的 Apache-2.0 软件栈，也是云原生计算基金会的沙箱项目。本文依据[项目官网](https://llm-d.ai)、文档、代码仓库和版本发布信息。",
    "metaDescription": "llm-d 评测：开源的 Kubernetes 大模型推理服务，按前缀缓存路由请求，支持 NVIDIA、AMD、Intel 等。含部署步骤与硬件要求。",
    "twitterDescription": "llm-d：在 vLLM 和 SGLang 之上提供缓存感知路由与运维，运行在你自己的 Kubernetes 集群。",
    "audience": "希望大规模提供本地AI模型服务、并想事先了解硬件与运维要求的平台工程师。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "llm-d 评测",
    "targetKeywords": [
      "llm-d 评测",
      "llm-d 硬件要求",
      "llm-d 快速上手",
      "llm-d kubernetes",
      "llm-d vllm",
      "分布式LLM推理"
    ],
    "current_models_mentioned": [
      "Qwen3-32B",
      "Qwen3-1.7B"
    ],
    "current_hardware_mentioned": [
      "H100 80 GB",
      "Kubernetes cluster"
    ],
    "leadAnswerBlock": "**据项目方介绍，llm-d 按前缀缓存和负载在你的 Kubernetes 集群中分发模型请求，支持 NVIDIA、AMD、Intel、Google 等加速器。** 它是运行在 vLLM 或 SGLang 之上的集群软件；默认快速入门需要 4 块 NVIDIA GPU。",
    "quickAnswerTop": {
      "zh": {
        "question": "llm-d 为什么值得一试？",
        "answer": "可在自有集群上做缓存与负载感知路由，有经过验证的部署方案，并支持多家加速器。它面向运维 Kubernetes 的团队，而非单台电脑。",
        "bullets": [
          "可减少副本数和张量并行度，以缩小NVIDIA部署规模。",
          "文档也提供用较小的Qwen3-1.7B在CPU上运行的配置。",
          "需要kubectl、Helm，以及保存为Secret的Hugging Face令牌。"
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
        "label": "安装llm-d之前",
        "anchor": "before-you-install"
      },
      {
        "label": "llm-d是什么？",
        "anchor": "what-is-llm-d"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "llm-d 设置步骤",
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
        "label": "来源可确认的功能",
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
        "label": "适合与不适合的人群",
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
            "text": "llm-d是运行在vLLM和SGLang之上的开源层，负责在Kubernetes上路由、扩缩和运维LLM服务。"
          },
          {
            "type": "plain-terms",
            "text": "你已有带加速器的集群，llm-d把请求分配到上面并维持服务运行。"
          }
        ],
        "items": [
          "当前版本为2026年12月7日发布的1.1.0；仓库最近一次变更见于2026年12月30日。",
          "许可证：Apache 2.0；CNCF沙箱项目。",
          "模型服务器：vLLM和SGLang。",
          "项目列出的发起方：Red Hat、Google Cloud、IBM Research、CoreWeave和NVIDIA。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 llm-d 进行实机测试。本文依据该项目的官方文档、代码仓库和版本发布信息。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装llm-d之前",
        "content": "**选用前请先核对以下几点。**",
        "items": [
          "硬件：默认[快速上手](https://llm-d.ai/docs/getting-started/quickstart)需要4块NVIDIA GPU，每个副本96 GiB内存。",
          "驱动：[加速器页面](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md)称默认镜像基于CUDA 13.0，一般需要R580或更新的驱动。",
          "Mac：加速器列表中没有Apple芯片。",
          "安全：2026年12月10日的[安全公告](https://github.com/llm-d/llm-d/security/advisories)中有一条针对批处理网关的严重问题，标注已在1.1.0修复。"
        ]
      },
      "overview": {
        "id": "what-is-llm-d",
        "title": "llm-d是什么？",
        "content": [
          "**llm-d自称是面向Kubernetes生产部署的分布式推理服务栈。** 它在vLLM、SGLang等模型服务器之上增加路由和运维能力。",
          "项目把经过测试的部署方案称为“well-lit paths”，以指南和Helm chart形式发布。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**克隆发布分支的仓库，使用kubectl和Helm按快速上手操作。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "官网",
            "说明": "[llm-d.ai](https://llm-d.ai)"
          },
          {
            "项目": "源码",
            "说明": "[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d)，release-1.1分支"
          },
          {
            "项目": "工具",
            "说明": "kubectl和helm"
          },
          {
            "项目": "指南",
            "说明": "[快速上手](https://llm-d.ai/docs/getting-started/quickstart)"
          },
          {
            "项目": "价格",
            "说明": "免费；Apache 2.0"
          },
          {
            "项目": "隐私政策",
            "说明": "[隐私政策](https://www.redhat.com/en/about/privacy-policy)"
          }
        ],
        "note": "这是面向Kubernetes运维人员的多步部署，没有安装程序。"
      },
      "setup": {
        "id": "setup",
        "title": "llm-d 设置步骤",
        "content": [
          "**步骤依据[官方快速入门](https://llm-d.ai/docs/getting-started/quickstart)。**"
        ],
        "numberedItems": [
          "确认已安装 `kubectl` 和 `helm`，且集群提供足够的加速器。",
          "克隆仓库并切换到 `release-1.1` 分支。",
          "安装 Gateway API Inference Extension 的 CRD 并创建命名空间。",
          "创建名为 `llm-d-hf-token` 的 Secret，键 `HF_TOKEN` 填你的 Hugging Face 令牌。",
          "用 `helm install` 安装路由器，再应用适合你硬件的模型服务清单。",
          "用清单中的模型名向端点服务发送测试请求。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**默认配置：**4 块 NVIDIA GPU（每个副本的 2 块须在同一节点），每副本 8 核 CPU、96 GiB 内存；参考硬件 H100 80 GB。",
          "**缩小规模：**减少副本和张量并行度，并相应修改 Pod 的 GPU 请求。",
          "**驱动：**默认的 CUDA 13.0 镜像通常需要 R580 或更新的 NVIDIA 驱动。",
          "**其他硬件：**提供 AMD、Intel XPU、Google TPU 和 x86 CPU 配置，部分使用不同模型。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "**默认模型：**快速入门用 vLLM 部署 2 个 `Qwen/Qwen3-32B` 副本。",
          "**CPU 示例：**CPU 配置运行较小的 `Qwen/Qwen3-1.7B`。",
          "**引擎：**模型在 vLLM 或 SGLang 中运行，权重从 Hugging Face 下载。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "来源可确认的功能",
        "content": [
          "**以下功能来自项目文档和代码仓库。**"
        ],
        "items": [
          "按前缀缓存和负载做请求路由。",
          "KV缓存分层卸载到CPU内存或磁盘。",
          "面向大模型的prefill/decode分离和大规模专家并行。",
          "自动扩缩、优先级与公平性控制，以及兼容OpenAI的批处理。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**带公共前缀的对话。**缓存感知路由把请求发给已持有该前缀的副本。",
          "**离线任务。**通过兼容 OpenAI 的批处理 API 处理大批量请求。",
          "**大模型。**将 prefill 与 decode 分到不同加速器。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**Pod 一直 Pending。**快速入门指出，`Insufficient nvidia.com/gpu` 表示请求超过可用 GPU。",
          "**副本跨节点。**默认每个副本的 2 块 GPU 须在同一节点。",
          "**旧驱动配新镜像。**核对镜像的 CUDA 版本与驱动。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": "**模型和请求在你运营的集群上处理。** 快速上手用你的令牌从Hugging Face下载权重；集群在自有硬件还是云上，决定提示词在哪里处理。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合与不适合的人群",
        "items": [
          "**适合：**在多GPU集群上服务大量用户的平台团队。",
          "**适合：**以Kubernetes和vLLM或SGLang为标准的组织。",
          "**不适合：**单台家用电脑或Mac。"
        ]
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
            "应用": "[NVIDIA Dynamo](/zh/power-local-llm/dynamo-review)",
            "区别": "NVIDIA面向数据中心规模分布式推理的框架。"
          },
          {
            "应用": "[KServe](/zh/power-local-llm/kserve-review)",
            "区别": "面向Kubernetes的通用模型服务平台。"
          },
          {
            "应用": "[LLMKube](/zh/power-local-llm/llmkube-review)",
            "区别": "同时列出Apple芯片的Kubernetes Operator。"
          },
          {
            "应用": "[GPUStack](/zh/power-local-llm/gpustack-review)",
            "区别": "面向本地部署模型的GPU集群管理器。"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "llm-d是模型吗？",
            "a": "不是。它是服务软件，Qwen、gpt-oss等模型需另外下载。"
          },
          {
            "q": "必须用NVIDIA GPU吗？",
            "a": "不必。加速器页面还列出AMD、Intel XPU、Google TPU、x86 CPU等，指南默认使用NVIDIA。"
          },
          {
            "q": "没有大集群能试用吗？",
            "a": "用小模型的CPU配置可降低门槛，但仍需运行在Kubernetes上。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "llm-d面向已在运行Kubernetes、希望更好利用多块加速器的团队。对单台机器来说远超所需，建议先从Ollama或单个vLLM服务器开始。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[llm-d.ai](https://llm-d.ai) — 项目官网，查阅于2026年12月25日。",
          "[llm-d/llm-d](https://github.com/llm-d/llm-d) — README、发布记录与许可证。",
          "[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — 硬件与部署步骤。",
          "[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — 支持的加速器与驱动。",
          "[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — 2026年12月7日发布。",
          "[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — 已发布的公告。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[NVIDIA Dynamo](/zh/power-local-llm/dynamo-review) — NVIDIA面向数据中心规模分布式推理的框架。",
          "[KServe](/zh/power-local-llm/kserve-review) — 面向Kubernetes的通用模型服务平台。",
          "[LLMKube](/zh/power-local-llm/llmkube-review) — 同时列出Apple芯片的Kubernetes Operator。",
          "[GPUStack](/zh/power-local-llm/gpustack-review) — 面向本地部署模型的GPU集群管理器。",
          "[本地AI软件目录](/zh/directory) — 完整的本地AI工具清单。"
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
    "title": "مراجعة llm-d: تقديم النماذج على Kubernetes",
    "seoTitle": "مراجعة llm-d: تقديم النماذج على Kubernetes",
    "intro": "llm-d حزمة برخصة Apache-2.0 للاستدلال الموزّع للنماذج على Kubernetes، وهو مشروع sandbox لدى Cloud Native Computing Foundation. تستند هذه المراجعة إلى [موقع المشروع](https://llm-d.ai) ووثائقه ومستودعه وإصداراته.",
    "metaDescription": "مراجعة llm-d: خدمة نماذج لغوية مفتوحة المصدر على Kubernetes توجّه الطلبات حسب ذاكرة البادئة على NVIDIA وAMD وIntel وغيرها.",
    "twitterDescription": "llm-d: توجيه يراعي الذاكرة المؤقتة وتشغيل فوق vLLM وSGLang على عنقود Kubernetes الخاص بك.",
    "audience": "مهندسو المنصات الراغبون بتقديم نماذج ذكاء اصطناعي محلي على نطاق واسع ومعرفة متطلبات العتاد مسبقاً.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة llm-d",
    "targetKeywords": [
      "مراجعة llm-d",
      "متطلبات llm-d",
      "البدء السريع llm-d",
      "llm-d kubernetes",
      "llm-d vllm",
      "استدلال موزع للنماذج"
    ],
    "current_models_mentioned": [
      "Qwen3-32B",
      "Qwen3-1.7B"
    ],
    "current_hardware_mentioned": [
      "H100 80 GB",
      "Kubernetes cluster"
    ],
    "leadAnswerBlock": "**يوزّع llm-d طلبات النماذج على عنقود Kubernetes حسب ذاكرة البادئة والحِمل، على مسرّعات من NVIDIA وAMD وIntel وGoogle وغيرها وفق المشروع.** وهو برنامج عناقيد يعمل فوق vLLM أو SGLang؛ ويتوقع دليل البدء الافتراضي 4 معالجات NVIDIA رسومية.",
    "quickAnswerTop": {
      "ar": {
        "question": "لماذا يستحق llm-d التجربة؟",
        "answer": "توجيه يراعي الذاكرة المؤقتة والحِمل على عنقودك، مع وصفات نشر مجرّبة ودعم عدة مصنّعين للمسرّعات. وهو موجّه لفرق تشغّل Kubernetes لا لحاسوب واحد.",
        "bullets": [
          "يمكن تقليل عدد النسخ والتوازي لإعداد NVIDIA أصغر.",
          "يوجد أيضاً إعداد يعمل على CPU بالنموذج الأصغر Qwen3-1.7B.",
          "تحتاج kubectl وHelm ورمز Hugging Face محفوظاً كسرّ."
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
        "label": "قبل تثبيت llm-d",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو llm-d؟",
        "anchor": "what-is-llm-d"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "خطوات إعداد llm-d",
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
        "label": "أمثلة على الاستخدام",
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
        "label": "لمن يصلح ولمن لا يصلح",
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
            "text": "llm-d طبقة مفتوحة المصدر فوق vLLM وSGLang توجّه خدمة النماذج وتوسّعها وتشغّلها على Kubernetes."
          },
          {
            "type": "plain-terms",
            "text": "لديك عنقود بمسرّعات، فيوزّع llm-d الطلبات عليه ويُبقي الخدمة تعمل."
          }
        ],
        "items": [
          "الإصدار الحالي 1.1.0 بتاريخ 7 ديسمبر 2026؛ وآخر تغيير في المستودع رُصد في 30 ديسمبر 2026.",
          "الرخصة: Apache 2.0؛ مشروع sandbox في CNCF.",
          "خوادم النماذج: vLLM وSGLang.",
          "الجهات المؤسِّسة كما يذكرها المشروع: Red Hat وGoogle Cloud وIBM Research وCoreWeave وNVIDIA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تختبر PromptQuorum llm-d عملياً. تستند هذه المراجعة إلى وثائق المشروع ومستودعه وإصداراته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت llm-d",
        "content": "**تحقّق من هذه النقاط قبل اختياره.**",
        "items": [
          "العتاد: يحتاج [البدء السريع](https://llm-d.ai/docs/getting-started/quickstart) الافتراضي 4 بطاقات NVIDIA و96 GiB لكل نسخة.",
          "التعريفات: تذكر [صفحة المسرّعات](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) أن الصور الافتراضية تعتمد CUDA 13.0، ما يتطلب عادةً تعريف R580 أو أحدث.",
          "أجهزة Mac: لا يرد Apple Silicon في جدول المسرّعات.",
          "الأمان: تتضمن [تنبيهات](https://github.com/llm-d/llm-d/security/advisories) 10 ديسمبر 2026 تنبيهاً حرجاً لبوابة المعالجة الدفعية، ويُذكر أنه أُصلح في 1.1.0."
        ]
      },
      "overview": {
        "id": "what-is-llm-d",
        "title": "ما هو llm-d؟",
        "content": [
          "**يصف llm-d نفسه بأنه حزمة لخدمة الاستدلال الموزّع في بيئات الإنتاج على Kubernetes.** ويضيف التوجيه والتشغيل فوق خوادم مثل vLLM وSGLang.",
          "ينشر المشروع وصفات نشر مجرَّبة يسمّيها «well-lit paths» على شكل أدلة ومخططات Helm."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**انسخ المستودع من فرع الإصدار واتبع البدء السريع باستخدام kubectl وHelm.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "الموقع الرسمي",
            "التفاصيل": "[llm-d.ai](https://llm-d.ai)"
          },
          {
            "البند": "المصدر",
            "التفاصيل": "[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d)، الفرع release-1.1"
          },
          {
            "البند": "الأدوات",
            "التفاصيل": "kubectl وhelm"
          },
          {
            "البند": "الدليل",
            "التفاصيل": "[البدء السريع](https://llm-d.ai/docs/getting-started/quickstart)"
          },
          {
            "البند": "السعر",
            "التفاصيل": "مجاني؛ Apache 2.0"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[سياسة الخصوصية](https://www.redhat.com/en/about/privacy-policy)"
          }
        ],
        "note": "إعداد متعدد الخطوات لمن يشغّل Kubernetes، ولا يوجد برنامج تثبيت."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد llm-d",
        "content": [
          "**يتبع الترتيب [دليل البدء الرسمي](https://llm-d.ai/docs/getting-started/quickstart).**"
        ],
        "numberedItems": [
          "تأكد من تثبيت `kubectl` و`helm` ومن أن العنقود يوفّر مسرّعات كافية.",
          "انسخ المستودع وانتقل إلى الفرع `release-1.1`.",
          "ثبّت تعريفات CRD الخاصة بـ Gateway API Inference Extension وأنشئ namespace.",
          "أنشئ السر `llm-d-hf-token` بالمفتاح `HF_TOKEN` من حسابك في Hugging Face.",
          "ثبّت الموجّه بـ `helm install` ثم طبّق ملفات خادم النماذج المناسبة لعتادك.",
          "أرسل طلباً تجريبياً إلى خدمة نقطة الوصول باسم النموذج المنشور."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**الإعداد الافتراضي:** 4 معالجات NVIDIA، اثنان لكل نسخة على العقدة نفسها، مع 8 أنوية و96 GiB ذاكرة لكل نسخة؛ والعتاد المرجعي H100 80 GB.",
          "**إعداد أصغر:** قلّل النسخ والتوازي وعدّل طلب المعالجات في الـ pod.",
          "**التعريف:** صور CUDA 13.0 الافتراضية تتطلب عادةً تعريف NVIDIA R580 أو أحدث.",
          "**عتاد آخر:** توجد إعدادات AMD وIntel XPU وGoogle TPU ومعالج x86، وبعضها يخدم نموذجاً مختلفاً."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "**النموذج الافتراضي:** ينشر دليل البدء نسختين من `Qwen/Qwen3-32B` عبر vLLM.",
          "**مثال على المعالج:** إعداد CPU يخدم النموذج الأصغر `Qwen/Qwen3-1.7B`.",
          "**المحركات:** تعمل النماذج في vLLM أو SGLang، وتُنزَّل الأوزان من Hugging Face."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**هذه الميزات مأخوذة من وثائق المشروع ومستودعه.**"
        ],
        "items": [
          "توجيه يراعي ذاكرة البادئة والحمل.",
          "تفريغ متدرّج لذاكرة KV إلى ذاكرة المعالج أو القرص.",
          "فصل مرحلتي prefill وdecode وتوازي خبراء واسع للنماذج الكبيرة.",
          "توسّع تلقائي، وضبط للأولوية والإنصاف، ومعالجة دفعية متوافقة مع OpenAI."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**محادثات ببادئات مشتركة.** يرسل التوجيه الطلب إلى نسخة تحتفظ بالبادئة أصلاً.",
          "**مهام دفعية.** عالج دفعات كبيرة عبر واجهة batch متوافقة مع OpenAI.",
          "**نماذج كبيرة.** وزّع مرحلتي prefill وdecode على المسرّعات."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**الـ pod يبقى في Pending.** يوضح دليل البدء أن `Insufficient nvidia.com/gpu` يعني أن الطلب يتجاوز المعالجات المتاحة.",
          "**نسخة موزعة على عقدتين.** يلزم افتراضياً أن يكون معالجا النسخة في العقدة نفسها.",
          "**تعريف قديم مع صورة جديدة.** قارن إصدار CUDA في الصورة بتعريفك."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": "**تُعالَج النماذج والطلبات على العنقود الذي تشغّله.** يُنزّل البدء السريع الأوزان من Hugging Face برمزك؛ وموقع العنقود، على عتادك أو في السحابة، يحدد مكان معالجة الأوامر النصية."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يصلح ولمن لا يصلح",
        "items": [
          "**مناسب:** لفرق المنصات التي تخدم مستخدمين كثيرين على عنقود متعدد البطاقات.",
          "**مناسب:** للجهات المعتمدة على Kubernetes مع vLLM أو SGLang.",
          "**غير مناسب:** لحاسوب منزلي واحد أو جهاز Mac."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "أوجه الاختلاف"
        ],
        "rows": [
          {
            "التطبيق": "[NVIDIA Dynamo](/ar/power-local-llm/dynamo-review)",
            "أوجه الاختلاف": "إطار NVIDIA للاستدلال الموزّع على نطاق مراكز البيانات."
          },
          {
            "التطبيق": "[KServe](/ar/power-local-llm/kserve-review)",
            "أوجه الاختلاف": "منصة عامة لخدمة النماذج على Kubernetes."
          },
          {
            "التطبيق": "[LLMKube](/ar/power-local-llm/llmkube-review)",
            "أوجه الاختلاف": "مشغّل Kubernetes يذكر أيضاً دعم Apple Silicon."
          },
          {
            "التطبيق": "[GPUStack](/ar/power-local-llm/gpustack-review)",
            "أوجه الاختلاف": "مدير عناقيد GPU للنماذج المحلية داخل المؤسسة."
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل llm-d نموذج؟",
            "a": "لا. هو برنامج لخدمة النماذج، وتُنزَّل نماذج مثل Qwen أو gpt-oss منفصلة."
          },
          {
            "q": "هل يشترط بطاقات NVIDIA؟",
            "a": "لا. تذكر صفحة المسرّعات أيضاً AMD وIntel XPU وGoogle TPU ومعالجات x86 وغيرها، وNVIDIA هي الافتراضية في الأدلة."
          },
          {
            "q": "هل يمكن تجربته دون عنقود كبير؟",
            "a": "إعداد المعالج بنموذج صغير يخفض العتبة، لكنه يظل يعمل على Kubernetes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "llm-d موجّه للفرق التي تشغّل Kubernetes وتريد استثماراً أفضل لعدة مسرّعات. أما لجهاز واحد فهو أكبر بكثير من الحاجة، فابدأ ببيئة مثل Ollama أو خادم vLLM واحد."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[llm-d.ai](https://llm-d.ai) — موقع المشروع، اطُّلع عليه في 25 ديسمبر 2026.",
          "[llm-d/llm-d](https://github.com/llm-d/llm-d) — ملف README والإصدارات والرخصة.",
          "[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — العتاد وخطوات الإعداد.",
          "[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — المسرّعات والتعريفات المدعومة.",
          "[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — صدر في 7 ديسمبر 2026.",
          "[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — التنبيهات المنشورة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[NVIDIA Dynamo](/ar/power-local-llm/dynamo-review) — إطار NVIDIA للاستدلال الموزّع على نطاق مراكز البيانات.",
          "[KServe](/ar/power-local-llm/kserve-review) — منصة عامة لخدمة النماذج على Kubernetes.",
          "[LLMKube](/ar/power-local-llm/llmkube-review) — مشغّل Kubernetes يذكر أيضاً دعم Apple Silicon.",
          "[GPUStack](/ar/power-local-llm/gpustack-review) — مدير عناقيد GPU للنماذج المحلية داخل المؤسسة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "llm-d 리뷰: Kubernetes용 LLM 서빙 스택",
    "seoTitle": "llm-d 리뷰: Kubernetes용 LLM 서빙 스택",
    "intro": "llm-d는 Kubernetes에서 분산 LLM 추론을 위한 Apache-2.0 스택으로, Cloud Native Computing Foundation의 샌드박스 프로젝트입니다. 이 리뷰는 [프로젝트 웹사이트](https://llm-d.ai), 문서, 저장소, 릴리스를 바탕으로 합니다.",
    "metaDescription": "llm-d 리뷰: 프리픽스 캐시를 고려해 요청을 분배하는 오픈소스 Kubernetes LLM 서빙. NVIDIA, AMD, Intel 등 지원.",
    "twitterDescription": "llm-d: vLLM·SGLang 위에서 캐시를 고려한 라우팅과 운영을 내 Kubernetes 클러스터에서.",
    "audience": "로컬 AI 모델을 대규모로 제공하려 하며 하드웨어와 운영 요구 사항을 먼저 알아야 하는 플랫폼 엔지니어.",
    "readTime": "6분 읽기",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "llm-d 리뷰",
    "targetKeywords": [
      "llm-d 리뷰",
      "llm-d 요구 사항",
      "llm-d 퀵스타트",
      "llm-d kubernetes",
      "llm-d vllm",
      "분산 LLM 추론"
    ],
    "current_models_mentioned": [
      "Qwen3-32B",
      "Qwen3-1.7B"
    ],
    "current_hardware_mentioned": [
      "H100 80 GB",
      "Kubernetes cluster"
    ],
    "leadAnswerBlock": "**llm-d는 프리픽스 캐시와 부하에 따라 Kubernetes 클러스터 안에서 모델 요청을 분배하며, 프로젝트에 따르면 NVIDIA, AMD, Intel, Google 등의 가속기를 지원합니다.** vLLM이나 SGLang 위에서 동작하는 클러스터 소프트웨어이고 기본 퀵스타트는 NVIDIA GPU 4개를 전제로 합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "llm-d를 써 볼 이유는?",
        "answer": "내 클러스터에서 캐시와 부하를 고려해 라우팅하며, 검증된 배포 구성과 여러 가속기 업체를 지원합니다. 데스크톱 한 대가 아니라 Kubernetes를 운영하는 팀을 위한 것입니다.",
        "bullets": [
          "복제본 수와 텐서 병렬도를 줄이면 더 작은 NVIDIA 구성이 가능합니다.",
          "작은 Qwen3-1.7B를 CPU에서 돌리는 구성도 문서에 있습니다.",
          "kubectl, Helm, 시크릿으로 저장한 Hugging Face 토큰이 필요합니다."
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
        "label": "llm-d 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "llm-d란?",
        "anchor": "what-is-llm-d"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "llm-d 설정 방법",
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
        "label": "출처로 확인되는 기능",
        "anchor": "key-features"
      },
      {
        "label": "활용 예시",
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
        "label": "적합한 사용자와 부적합한 사용자",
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
            "text": "llm-d는 vLLM과 SGLang 위에서 Kubernetes의 LLM 서빙을 라우팅, 확장, 운영하는 오픈소스 계층입니다."
          },
          {
            "type": "plain-terms",
            "text": "가속기가 있는 클러스터가 있으면 llm-d가 요청을 나눠 보내고 서비스를 유지합니다."
          }
        ],
        "items": [
          "현재 버전은 2026년 12월 7일 공개된 1.1.0이며, 저장소에서 확인한 마지막 변경일은 2026년 12월 30일입니다.",
          "라이선스: Apache 2.0, CNCF 샌드박스 프로젝트.",
          "모델 서버: vLLM과 SGLang.",
          "프로젝트가 밝힌 설립 참여사: Red Hat, Google Cloud, IBM Research, CoreWeave, NVIDIA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 llm-d를 직접 사용해 검증하지 않았습니다. 이 리뷰는 프로젝트의 공식 문서, 저장소, 릴리스를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "llm-d 설치 전에",
        "content": "**선택하기 전에 다음 항목을 확인해야 합니다.**",
        "items": [
          "하드웨어: 기본 [퀵스타트](https://llm-d.ai/docs/getting-started/quickstart)에는 NVIDIA GPU 4개와 복제본당 96 GiB가 필요합니다.",
          "드라이버: [가속기 페이지](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md)에 따르면 기본 이미지는 CUDA 13.0 기반이라 보통 R580 이상 드라이버가 필요합니다.",
          "Mac: 가속기 표에 Apple Silicon 항목이 없습니다.",
          "보안: 2026년 12월 10일 [권고](https://github.com/llm-d/llm-d/security/advisories)에는 배치 게이트웨이의 치명적 항목이 있으며 1.1.0에서 수정됐다고 표시돼 있습니다."
        ]
      },
      "overview": {
        "id": "what-is-llm-d",
        "title": "llm-d란?",
        "content": [
          "**llm-d는 Kubernetes 운영 환경용 분산 추론 서빙 스택이라고 설명합니다.** vLLM, SGLang 같은 모델 서버 위에 라우팅과 운영 기능을 더합니다.",
          "검증된 배포 방법을 \"well-lit paths\"라는 이름으로 가이드와 Helm 차트로 제공합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**릴리스 브랜치를 클론하고 kubectl과 Helm으로 퀵스타트를 따라갑니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "내용": "[llm-d.ai](https://llm-d.ai)"
          },
          {
            "항목": "소스",
            "내용": "[github.com/llm-d/llm-d](https://github.com/llm-d/llm-d), release-1.1 브랜치"
          },
          {
            "항목": "도구",
            "내용": "kubectl, helm"
          },
          {
            "항목": "가이드",
            "내용": "[퀵스타트](https://llm-d.ai/docs/getting-started/quickstart)"
          },
          {
            "항목": "가격",
            "내용": "무료, Apache 2.0"
          },
          {
            "항목": "개인정보처리방침",
            "내용": "[개인정보처리방침](https://www.redhat.com/en/about/privacy-policy)"
          }
        ],
        "note": "Kubernetes를 운영하는 사람을 위한 여러 단계의 설치이며, 설치 프로그램은 없습니다."
      },
      "setup": {
        "id": "setup",
        "title": "llm-d 설정 방법",
        "content": [
          "**순서는 [공식 퀵스타트](https://llm-d.ai/docs/getting-started/quickstart)를 따릅니다.**"
        ],
        "numberedItems": [
          "`kubectl`과 `helm`이 설치되어 있고 클러스터에 가속기가 충분한지 확인합니다.",
          "저장소를 받아 `release-1.1` 브랜치로 전환합니다.",
          "Gateway API Inference Extension CRD를 설치하고 네임스페이스를 만듭니다.",
          "Hugging Face 토큰을 `HF_TOKEN` 키에 담은 `llm-d-hf-token` 시크릿을 만듭니다.",
          "`helm install`로 라우터를 설치하고 하드웨어에 맞는 모델 서버 매니페스트를 적용합니다.",
          "배포한 모델 이름으로 엔드포인트 서비스에 테스트 요청을 보냅니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**기본 구성:** NVIDIA GPU 4개(복제본당 2개는 같은 노드), 복제본당 CPU 8개와 메모리 96 GiB. 기준 하드웨어는 H100 80 GB.",
          "**작은 구성:** 복제본 수와 텐서 병렬도를 줄이고 Pod의 GPU 요청도 맞춥니다.",
          "**드라이버:** 기본 CUDA 13.0 이미지는 보통 NVIDIA 드라이버 R580 이상이 필요합니다.",
          "**다른 하드웨어:** AMD, Intel XPU, Google TPU, x86 CPU 구성이 있으며 일부는 다른 모델을 씁니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "**기본 모델:** 퀵스타트는 vLLM으로 `Qwen/Qwen3-32B` 복제본 2개를 배포합니다.",
          "**CPU 예시:** CPU 구성은 더 작은 `Qwen/Qwen3-1.7B`를 서빙합니다.",
          "**엔진:** 모델은 vLLM 또는 SGLang에서 실행되고 가중치는 Hugging Face에서 받습니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인되는 기능",
        "content": [
          "**아래 기능은 프로젝트 문서와 저장소에 근거합니다.**"
        ],
        "items": [
          "프리픽스 캐시와 부하를 고려한 요청 라우팅.",
          "KV 캐시를 CPU 메모리나 디스크로 계층 오프로딩.",
          "대형 모델을 위한 prefill/decode 분리와 대규모 전문가 병렬화.",
          "자동 확장, 우선순위·공정성 제어, OpenAI 호환 배치 처리."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "활용 예시",
        "items": [
          "**접두부가 같은 대화.** 캐시를 고려한 라우팅이 접두부를 이미 가진 복제본으로 보냅니다.",
          "**오프라인 작업.** OpenAI 호환 배치 API로 대량 처리합니다.",
          "**대형 모델.** prefill과 decode를 가속기에 나눠 처리합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Pod가 Pending 상태.** 퀵스타트에 따르면 `Insufficient nvidia.com/gpu`는 남은 GPU보다 많이 요청했다는 뜻입니다.",
          "**복제본이 두 노드에 걸침.** 기본값은 복제본의 GPU 2개가 같은 노드에 있어야 합니다.",
          "**오래된 드라이버와 새 이미지.** 이미지의 CUDA 버전과 드라이버를 확인하세요."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": "**모델과 요청은 직접 운영하는 클러스터에서 처리됩니다.** 퀵스타트는 사용자의 토큰으로 Hugging Face에서 가중치를 내려받으며, 클러스터가 자체 장비인지 클라우드인지에 따라 프롬프트 처리 위치가 정해집니다."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자와 부적합한 사용자",
        "items": [
          "**적합:** 다중 GPU 클러스터에서 많은 사용자를 지원하는 플랫폼 팀.",
          "**적합:** Kubernetes와 vLLM 또는 SGLang을 표준으로 쓰는 조직.",
          "**부적합:** 가정용 PC 한 대나 Mac."
        ]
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
            "앱": "[NVIDIA Dynamo](/ko/power-local-llm/dynamo-review)",
            "차이점": "데이터센터 규모 분산 추론을 위한 NVIDIA 프레임워크."
          },
          {
            "앱": "[KServe](/ko/power-local-llm/kserve-review)",
            "차이점": "Kubernetes용 범용 모델 서빙 플랫폼."
          },
          {
            "앱": "[LLMKube](/ko/power-local-llm/llmkube-review)",
            "차이점": "Apple Silicon도 지원 대상으로 적는 Kubernetes 오퍼레이터."
          },
          {
            "앱": "[GPUStack](/ko/power-local-llm/gpustack-review)",
            "차이점": "사내 로컬 모델용 GPU 클러스터 관리자."
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "llm-d는 모델입니까?",
            "a": "아닙니다. 서빙 소프트웨어이며 Qwen, gpt-oss 같은 모델은 따로 내려받습니다."
          },
          {
            "q": "NVIDIA GPU가 꼭 필요합니까?",
            "a": "아닙니다. AMD, Intel XPU, Google TPU, x86 CPU 등도 안내되며 가이드의 기본값이 NVIDIA입니다."
          },
          {
            "q": "큰 클러스터 없이 시험할 수 있습니까?",
            "a": "작은 모델의 CPU 구성으로 문턱은 낮아지지만 Kubernetes에서 실행해야 합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "llm-d는 이미 Kubernetes를 운영하며 여러 가속기를 더 잘 활용하려는 팀을 위한 도구입니다. 장비 한 대에는 과하므로 Ollama나 단일 vLLM 서버부터 시작하는 편이 좋습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[llm-d.ai](https://llm-d.ai) — 프로젝트 웹사이트, 2026년 12월 25일 확인.",
          "[llm-d/llm-d](https://github.com/llm-d/llm-d) — README, 릴리스, 라이선스.",
          "[Quickstart](https://llm-d.ai/docs/getting-started/quickstart) — 하드웨어와 설치 절차.",
          "[Accelerators](https://github.com/llm-d/llm-d/blob/main/docs/getting-started/accelerators.md) — 지원 가속기와 드라이버.",
          "[Release v1.1.0](https://github.com/llm-d/llm-d/releases/tag/v1.1.0) — 2026년 12월 7일 공개.",
          "[Security advisories](https://github.com/llm-d/llm-d/security/advisories) — 게시된 권고."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[NVIDIA Dynamo](/ko/power-local-llm/dynamo-review) — 데이터센터 규모 분산 추론을 위한 NVIDIA 프레임워크.",
          "[KServe](/ko/power-local-llm/kserve-review) — Kubernetes용 범용 모델 서빙 플랫폼.",
          "[LLMKube](/ko/power-local-llm/llmkube-review) — Apple Silicon도 지원 대상으로 적는 Kubernetes 오퍼레이터.",
          "[GPUStack](/ko/power-local-llm/gpustack-review) — 사내 로컬 모델용 GPU 클러스터 관리자.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
