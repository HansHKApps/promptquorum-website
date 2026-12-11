// Auto-generated from src/lib/local-llms/content.ts
// Slug: local-llm-developer-stack
// Generated: 2026-05-03T11:33:08.370Z

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "freshness_tier": "semi_annual",
    "designSkin": "hub",
    "theme": "Tools & Interfaces",
    "title": "Local LLM Developer Stack: Ollama, vLLM, llama.cpp and Continue",
    "heroImage": "/images/local-llm-developer-stack-overview-hero-en.webp",
    "dateModified": "2026-12-11",
    "seoTitle": "Local LLM Developer Stack",
    "intro": "A local LLM developer stack has three layers: a runtime that serves a model on your hardware, an API that your tools call, and an editor integration. This page walks through three setups from one laptop to a shared GPU server, with the tools, licences and latest releases each one relies on.",
    "metaDescription": "A three-tier local LLM developer stack: Ollama for one machine, vLLM for a shared server, plus Continue in the editor. Versions, licences and setup steps.",
    "twitterDescription": "A three-tier local LLM developer stack: Ollama for one machine, vLLM for a shared server, plus Continue in the editor. Versions, licences and setup steps.",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**Start with Ollama on one machine; move to vLLM when several developers need a shared OpenAI-compatible server on GPU hardware; connect an editor through an extension such as Continue. Each tool's licence and your model's licence are separate, so check both.**",
    "audience": "Engineers deploying local LLMs in production or enterprise environments",
    "readTime": "10 min",
    "educationalLevel": "Advanced",
    "primaryTerm": "Developer Stack",
    "toc": [
      {
        "label": "Key Takeaways",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Tools and licences",
        "anchor": "#tools"
      },
      {
        "label": "Tier 1: Ollama",
        "anchor": "#tier1"
      },
      {
        "label": "Tier 2: vLLM server",
        "anchor": "#tier2"
      },
      {
        "label": "Tier 3: team service",
        "anchor": "#tier3"
      },
      {
        "label": "Editor integration",
        "anchor": "#ide"
      },
      {
        "label": "Debugging and monitoring",
        "anchor": "#monitoring"
      },
      {
        "label": "Compliance",
        "anchor": "#compliance"
      },
      {
        "label": "Common mistakes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "#faq"
      },
      {
        "label": "Related Reading",
        "anchor": "#related-reading"
      },
      {
        "label": "Sources",
        "anchor": "#sources"
      }
    ],
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Local LLM Developer Stack",
      "description": "A three-tier local LLM developer stack: Ollama for one machine, vLLM for a shared server, plus Continue in the editor. Versions, licences and setup steps.",
      "url": "https://www.promptquorum.com/local-llms/local-llm-developer-stack",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "vLLM"
        },
        {
          "@type": "SoftwareApplication",
          "name": "FastAPI"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue.dev"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Local LLM Developer Stack",
      "totalTime": "PT120M",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Tier 1: Ollama on one machine",
          "text": "Install Ollama from [ollama.com/download](https://ollama.com/download) and confirm with `ollama --version`. Pick a model from the [Ollama library](https://ollama.com/library) that fits your VRAM, then run `ollama run qwen2.5-coder:7b`. The first run downloads the weights. Check the API with `curl http://localhost:11434/api/tags`. The OpenAI-compatible base URL is `http://localhost:11434/v1`. See what is loaded and whether it runs on GPU or CPU with `ollama ps`."
        },
        {
          "@type": "HowToStep",
          "name": "Tier 2: a vLLM server for one developer or a small team",
          "text": "Create a virtual environment and install vLLM: `python -m venv .venv && source .venv/bin/activate && pip install vllm`. Define a token for the server: `export TOKEN=\"$(openssl rand -hex 32)\"`. Start the server on the loopback interface: `vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`. The model's licence is listed on its Hugging Face model card. List models: `curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`. Send a chat request: `curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`. Chat requests need a chat template. If a model ships none, pass one with `--chat-template <file>`."
        },
        {
          "@type": "HowToStep",
          "name": "Tier 3: a shared service for a team",
          "text": "Run one vLLM instance per GPU group. To split one model across N GPUs, set `--tensor-parallel-size N`; vLLM does not do this automatically. Put a reverse proxy such as nginx in front with TLS, authentication and per-user rate limits (for example `limit_req`). Scrape each instance's `/metrics` endpoint with Prometheus from the internal network only; `--api-key` does not protect it. Bind the instances to private interfaces so that only the proxy is reachable. Pin tool and model versions, and keep the previous version available for rollback."
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Should I use Ollama or vLLM?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama suits one person on one machine. vLLM suits a shared GPU server that several people call. Both offer OpenAI-compatible endpoints for the supported request types."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need FastAPI in front of vLLM?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. vLLM serves OpenAI-compatible endpoints itself. Add a wrapper only if you need custom logic."
          }
        },
        {
          "@type": "Question",
          "name": "What is Ollama's default context length?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on VRAM: 4k tokens under 24 GiB, 32k from 24 GiB and 256k from 48 GiB, according to the Ollama docs. Change it with OLLAMA_CONTEXT_LENGTH."
          }
        },
        {
          "@type": "Question",
          "name": "Can I expose the server to my team?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Only behind authentication and TLS, for example a reverse proxy. A server bound to 0.0.0.0 has no authentication by default."
          }
        },
        {
          "@type": "Question",
          "name": "Which licences do these tools use?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama and llama.cpp use MIT; vLLM and Continue use Apache-2.0; Open WebUI uses a BSD-3-Clause-style licence with a branding clause. Models carry their own licences."
          }
        },
        {
          "@type": "Question",
          "name": "Does a local stack make our company code compliant?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not by itself. It can remove a separate model vendor from the path, but lawful basis, security and documentation still apply. See our compliance page; this is not legal advice."
          }
        }
      ]
    },
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "A local developer stack usually starts with Ollama on one machine, moves to vLLM when a team needs a shared OpenAI-compatible server, and connects to the editor through an extension such as Continue."
          },
          {
            "type": "plain-terms",
            "text": "Pick a program that runs the model (Ollama for one person, vLLM for a team server), point your editor extension at its local address, and keep the server private unless you add authentication."
          }
        ],
        "items": [
          "**Tier 1, one machine:** Ollama (MIT licence) runs a model with `ollama run <model>` and serves an API on `http://localhost:11434`.",
          "**Tier 2, shared server:** vLLM (Apache-2.0) serves OpenAI-compatible endpoints such as `/v1/chat/completions` with `vllm serve <model>`; a FastAPI wrapper is only needed for custom logic.",
          "**Tier 3, team service:** several vLLM instances behind a reverse proxy with TLS, authentication, rate limits and Prometheus metrics from `/metrics`.",
          "**Editor:** Continue (Apache-2.0) connects VS Code or JetBrains to Ollama or any OpenAI-compatible endpoint through `config.yaml`.",
          "**Security:** an API bound to 0.0.0.0 has no authentication unless you add it; put authentication and TLS in front of any server other people can reach. `--api-key` does not cover every endpoint (for example `/metrics`).",
          "**Licences:** tool licences and model licences differ; the Llama community licence, for example, is not Apache-2.0. Read each model card."
        ]
      },
      "tools": {
        "id": "tools",
        "title": "Which tools does the stack use, and under which licences?",
        "content": "Versions and dates are the latest GitHub releases on 2026-12-11: [Ollama](https://github.com/ollama/ollama/releases), [vLLM](https://github.com/vllm-project/vllm/releases), [llama.cpp](https://github.com/ggml-org/llama.cpp/releases), [Open WebUI](https://github.com/open-webui/open-webui/releases) and [Continue](https://github.com/continuedev/continue/releases). Continue's repository was last pushed to on 2026-12-09. No tool listed has gone more than three months without an upstream update, so no stale warning applies. Open WebUI's [licence](https://github.com/open-webui/open-webui/blob/main/LICENSE) is BSD-3-Clause-style with a clause that requires keeping the Open WebUI branding, with exceptions for deployments with 50 or fewer end users in a rolling 30 days, written permission or an enterprise licence. llama.cpp's `llama-server` is an alternative runtime with an OpenAI-compatible HTTP server.",
        "columns": [
          "Tool",
          "Licence",
          "Latest release",
          "Release date"
        ],
        "rows": [
          {
            "Tool": "Ollama",
            "Licence": "MIT",
            "Latest release": "v0.40.22",
            "Release date": "2026-12-05"
          },
          {
            "Tool": "vLLM",
            "Licence": "Apache-2.0",
            "Latest release": "v0.35.0",
            "Release date": "2026-12-08"
          },
          {
            "Tool": "llama.cpp",
            "Licence": "MIT",
            "Latest release": "v1.1.1",
            "Release date": "2026-12-04"
          },
          {
            "Tool": "Open WebUI",
            "Licence": "BSD-3-Clause + branding clause",
            "Latest release": "v0.14.0",
            "Release date": "2026-12-07"
          },
          {
            "Tool": "Continue",
            "Licence": "Apache-2.0",
            "Latest release": "v2.0.0-vscode",
            "Release date": "2026-06-19"
          },
          {
            "Tool": "FastAPI",
            "Licence": "MIT",
            "Latest release": "0.167.0",
            "Release date": "2026-12-10"
          },
          {
            "Tool": "nginx",
            "Licence": "BSD-2-Clause",
            "Latest release": "release-1.31.11",
            "Release date": "2026-12-09"
          },
          {
            "Tool": "Prometheus",
            "Licence": "Apache-2.0",
            "Latest release": "v3.17.0",
            "Release date": "2026-12-11"
          }
        ],
        "tableFormat": true
      },
      "tier1": {
        "id": "tier1",
        "title": "Tier 1: Ollama on one machine",
        "numberedItems": [
          "Install Ollama from [ollama.com/download](https://ollama.com/download) and confirm with `ollama --version`.",
          "Pick a model from the [Ollama library](https://ollama.com/library) that fits your VRAM, then run `ollama run qwen2.5-coder:7b`. The first run downloads the weights.",
          "Check the API with `curl http://localhost:11434/api/tags`. The OpenAI-compatible base URL is `http://localhost:11434/v1`.",
          "See what is loaded and whether it runs on GPU or CPU with `ollama ps`."
        ],
        "content": "Ollama's default context length depends on available VRAM: 4k tokens under 24 GiB, 32k from 24 GiB and 256k from 48 GiB ([Ollama docs](https://docs.ollama.com/context-length)). Change it with `OLLAMA_CONTEXT_LENGTH` when starting the server. Ollama listens on localhost by default; setting `OLLAMA_HOST=0.0.0.0` exposes an API with no authentication to your network."
      },
      "tier2": {
        "id": "tier2",
        "title": "Tier 2: a vLLM server for one developer or a small team",
        "numberedItems": [
          "Create a virtual environment and install vLLM: `python -m venv .venv && source .venv/bin/activate && pip install vllm`.",
          "Define a token for the server: `export TOKEN=\"$(openssl rand -hex 32)\"`.",
          "Start the server on the loopback interface: `vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`. The model's licence is listed on its Hugging Face model card.",
          "List models: `curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`.",
          "Send a chat request: `curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`.",
          "Chat requests need a chat template. If a model ships none, pass one with `--chat-template <file>`."
        ],
        "content": "vLLM already serves OpenAI-compatible endpoints, so no FastAPI wrapper is needed unless you add custom logic. Compatibility is for the supported endpoints (chat completions, completions, embeddings and others listed in the [vLLM docs](https://docs.vllm.ai/en/latest/serving/online_serving/)); client features beyond these may not work. Check the docs for supported hardware, Python and CUDA versions before installing. Use `--host 127.0.0.1` to keep the server local; if you bind to 0.0.0.0 for other machines, the API is reachable without authentication unless you set `--api-key` and put a reverse proxy with TLS in front. `--api-key` covers only paths under `/v1`, `/v2`, `/inference` and `/cohere`; `/metrics`, `/health`, `/tokenize` and other endpoints stay open ([vLLM security guide](https://docs.vllm.ai/en/latest/usage/security/)), so allow only the paths your users need."
      },
      "tier3": {
        "id": "tier3",
        "title": "Tier 3: a shared service for a team",
        "numberedItems": [
          "Run one vLLM instance per GPU group. To split one model across N GPUs, set `--tensor-parallel-size N`; vLLM does not do this automatically.",
          "Put a reverse proxy such as nginx in front with TLS, authentication and per-user rate limits (for example `limit_req`).",
          "Scrape each instance's `/metrics` endpoint with Prometheus from the internal network only; `--api-key` does not protect it.",
          "Bind the instances to private interfaces so that only the proxy is reachable.",
          "Pin tool and model versions, and keep the previous version available for rollback."
        ],
        "content": "Capacity depends on model, GPU, context length and concurrency. Measure it on your own hardware with your own prompts before promising a number to a team."
      },
      "ide": {
        "id": "ide",
        "title": "How do I connect the editor?",
        "content": [
          "Continue is an open-source extension for VS Code and JetBrains. Its `config.yaml` lists models and their roles; the format changes between versions, so check [docs.continue.dev](https://docs.continue.dev).",
          "For a vLLM server, add a model with `provider: openai`, `apiBase: http://127.0.0.1:8000/v1` and the token as `apiKey`. For other editors, read each vendor's documentation for custom model endpoints; support differs and some requests may still pass through the vendor's servers."
        ],
        "numberedItems": [
          "Install the Continue extension from your editor's marketplace.",
          "Open its `config.yaml` and add the model block below.",
          "Select the model for chat, edit and autocomplete.",
          "Test with a short prompt and watch `ollama ps` or the vLLM log to confirm the request arrives."
        ],
        "codeBlock": "name: Local developer stack\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen2.5-Coder 7B (Ollama)\n    provider: ollama\n    model: qwen2.5-coder:7b\n    roles:\n      - chat\n      - edit\n      - autocomplete",
        "codeLanguage": "yaml"
      },
      "monitoring": {
        "id": "monitoring",
        "title": "How do I debug and monitor the stack?",
        "items": [
          "**Logs:** vLLM writes to stdout (model loading, out-of-memory and CUDA errors). Ollama's server log location depends on the OS; see the [Ollama troubleshooting docs](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.md).",
          "**Metrics:** vLLM exposes Prometheus metrics at `/metrics`.",
          "**Token counts:** use the tokenizer that belongs to your model; counts from another vendor's tokenizer can differ.",
          "**Latency:** log timestamps before and after each request in your client to find where time goes."
        ]
      },
      "compliance": {
        "id": "compliance",
        "title": "Does a local stack meet our compliance needs?",
        "items": [
          "Running a model on hardware you control means prompts and code go to a server you operate rather than to a separate model vendor. That can simplify a compliance assessment, but it does not by itself satisfy GDPR, HIPAA, PIPL or other rules.",
          "Check telemetry, update checks, plugins and any editor features that route requests through a vendor service. See [Enterprise Compliance for Local LLMs](/local-llms/enterprise-compliance-local-llms) for what each framework asks. Not legal advice."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common setup mistakes",
        "items": [
          "Sharing one GPU with games or other heavy processes, which can cause out-of-memory errors.",
          "Sending client requests with no timeout; set one (for example `timeout=60` in Python `requests`).",
          "Assuming vLLM spreads a model over several GPUs by itself; it needs `--tensor-parallel-size`.",
          "Binding a server to 0.0.0.0 without authentication and TLS.",
          "Assuming Ollama's default context length is fixed; it depends on VRAM.",
          "Treating tool licences as model licences; each model has its own licence on its model card."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Should I use Ollama or vLLM?",
            "a": "Ollama suits one person on one machine. vLLM suits a shared GPU server that several people call. Both offer OpenAI-compatible endpoints for the supported request types."
          },
          {
            "q": "Do I need FastAPI in front of vLLM?",
            "a": "No. vLLM serves OpenAI-compatible endpoints itself. Add a wrapper only if you need custom logic."
          },
          {
            "q": "What is Ollama's default context length?",
            "a": "It depends on VRAM: 4k tokens under 24 GiB, 32k from 24 GiB and 256k from 48 GiB, according to the Ollama docs. Change it with OLLAMA_CONTEXT_LENGTH."
          },
          {
            "q": "Can I expose the server to my team?",
            "a": "Only behind authentication and TLS, for example a reverse proxy. A server bound to 0.0.0.0 has no authentication by default."
          },
          {
            "q": "Which licences do these tools use?",
            "a": "Ollama and llama.cpp use MIT; vLLM and Continue use Apache-2.0; Open WebUI uses a BSD-3-Clause-style licence with a branding clause. Models carry their own licences."
          },
          {
            "q": "Does a local stack make our company code compliant?",
            "a": "Not by itself. It can remove a separate model vendor from the path, but lawful basis, security and documentation still apply. See our compliance page; this is not legal advice."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Best AI Coding Assistant for Local LLM](/local-llms/best-ai-coding-assistant-local-llm)",
          "[OpenAI-Compatible API with Local LLMs](/local-llms/local-llm-openai-compatible-api)",
          "[Ollama installation and setup guide](/local-llms/how-to-install-ollama)",
          "[Local LLMs with VS Code & Cursor](/local-llms/local-llms-with-vscode-cursor)",
          "[Fine-Tuning Local LLMs with LoRA](/local-llms/fine-tuning-local-llms-lora)",
          "[Headless Local LLMs: Running Models Without a UI (2026)](/local-llms/headless-local-llms) -- headless local LLM deployment",
          "[Xinference: Run Llama, Qwen & ChatGLM Locally](/local-llms/xinference-llama-qwen-chatglm-mistral) -- Deploy open-source models via Xinference."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Ollama releases](https://github.com/ollama/ollama/releases)",
          "[Ollama context length](https://docs.ollama.com/context-length)",
          "[vLLM OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/)",
          "[vLLM releases](https://github.com/vllm-project/vllm/releases)",
          "[llama.cpp releases](https://github.com/ggml-org/llama.cpp/releases)",
          "[Open WebUI licence](https://github.com/open-webui/open-webui/blob/main/LICENSE)",
          "[Continue documentation](https://docs.continue.dev)",
          "[Continue repository](https://github.com/continuedev/continue)",
          "[vLLM security guide](https://docs.vllm.ai/en/latest/usage/security/)",
          "[FastAPI releases](https://github.com/fastapi/fastapi/releases)",
          "[nginx releases](https://github.com/nginx/nginx/releases)",
          "[Prometheus releases](https://github.com/prometheus/prometheus/releases)"
        ]
      }
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Local LLM Developer Stack",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Tier 1: Ollama on one machine",
          "description": "Ollama serves a model and an API on localhost."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Tier 2: vLLM server",
          "description": "vLLM serves OpenAI-compatible endpoints on GPU hardware."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Tier 3: shared team service",
          "description": "A reverse proxy, authentication and metrics turn vLLM into a team service."
        }
      ]
    },
    "next_refresh_due": "2027-06-11"
  },
  "es": {
    "freshness_tier": "semi_annual",
    "designSkin": "hub",
    "theme": "Tools & Interfaces",
    "title": "Stack de desarrollo con LLM local: Ollama, vLLM, llama.cpp y Continue",
    "heroImage": "/images/local-llm-developer-stack-overview-hero-es.webp",
    "seoTitle": "Stack de desarrollo con LLM local",
    "intro": "Un stack de desarrollo con LLM local tiene tres capas: un runtime que sirve un modelo en tu hardware, una API que llaman tus herramientas y una integración con el editor. Esta página recorre tres configuraciones, del portátil al servidor GPU compartido, con las herramientas, licencias y últimas versiones de cada una.",
    "metaDescription": "Un stack local de LLM en tres niveles: Ollama para un equipo, vLLM para un servidor compartido y Continue en el editor. Versiones, licencias y pasos.",
    "twitterDescription": "Un stack local de LLM en tres niveles: Ollama para un equipo, vLLM para un servidor compartido y Continue en el editor. Versiones, licencias y pasos.",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**Empieza con Ollama en una máquina; pasa a vLLM cuando varios desarrolladores necesiten un servidor compatible con OpenAI compartido en hardware GPU; conecta el editor con una extensión como Continue. La licencia de cada herramienta y la del modelo son independientes: revisa ambas.**",
    "audience": "Ingenieros que despliegan LLMs locales en entornos de producción o empresariales",
    "readTime": "10 min de lectura",
    "educationalLevel": "Advanced",
    "primaryTerm": "Developer Stack",
    "toc": [
      {
        "label": "Puntos clave",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Herramientas y licencias",
        "anchor": "#tools"
      },
      {
        "label": "Nivel 1: Ollama",
        "anchor": "#tier1"
      },
      {
        "label": "Nivel 2: servidor vLLM",
        "anchor": "#tier2"
      },
      {
        "label": "Nivel 3: servicio de equipo",
        "anchor": "#tier3"
      },
      {
        "label": "Integración con el editor",
        "anchor": "#ide"
      },
      {
        "label": "Depuración y monitorización",
        "anchor": "#monitoring"
      },
      {
        "label": "Cumplimiento",
        "anchor": "#compliance"
      },
      {
        "label": "Errores comunes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "#faq"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "#related-reading"
      },
      {
        "label": "Fuentes",
        "anchor": "#sources"
      }
    ],
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Stack de desarrollo con LLM local",
      "description": "Un stack local de LLM en tres niveles: Ollama para un equipo, vLLM para un servidor compartido y Continue en el editor. Versiones, licencias y pasos.",
      "url": "https://www.promptquorum.com/es/local-llms/local-llm-developer-stack",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "about": [
        {
          "@type": "Thing",
          "name": "vLLM"
        },
        {
          "@type": "Thing",
          "name": "FastAPI"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "Continue.dev"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "vLLM"
        },
        {
          "@type": "SoftwareApplication",
          "name": "FastAPI"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue.dev"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Stack de desarrollo con LLM local",
      "totalTime": "PT120M",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Nivel 1: Ollama en una máquina",
          "text": "Instala Ollama desde [ollama.com/download](https://ollama.com/download) y comprueba con `ollama --version`. Elige en la [biblioteca de Ollama](https://ollama.com/library) un modelo que quepa en tu VRAM y ejecuta `ollama run qwen2.5-coder:7b`. La primera ejecución descarga los pesos. Comprueba la API con `curl http://localhost:11434/api/tags`. La URL base compatible con OpenAI es `http://localhost:11434/v1`. Mira qué está cargado y si corre en GPU o CPU con `ollama ps`."
        },
        {
          "@type": "HowToStep",
          "name": "Nivel 2: un servidor vLLM para un desarrollador o un equipo pequeño",
          "text": "Crea un entorno virtual e instala vLLM: `python -m venv .venv && source .venv/bin/activate && pip install vllm`. Define un token para el servidor: `export TOKEN=\"$(openssl rand -hex 32)\"`. Inicia el servidor en la interfaz de loopback: `vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`. La licencia del modelo figura en su ficha de Hugging Face. Lista los modelos: `curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`. Envía una petición de chat: `curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`. Las peticiones de chat necesitan una plantilla de chat. Si un modelo no la incluye, pasa una con `--chat-template <file>`."
        },
        {
          "@type": "HowToStep",
          "name": "Nivel 3: un servicio compartido para un equipo",
          "text": "Ejecuta una instancia de vLLM por grupo de GPU. Para repartir un modelo entre N GPU, usa `--tensor-parallel-size N`; vLLM no lo hace automáticamente. Pon delante un proxy inverso como nginx con TLS, autenticación y límites de tasa por usuario (por ejemplo `limit_req`). Recoge el endpoint `/metrics` de cada instancia con Prometheus solo desde la red interna; `--api-key` no lo protege. Enlaza las instancias a interfaces privadas para que solo el proxy sea accesible. Fija las versiones de herramientas y modelos y conserva la anterior para poder volver atrás."
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "¿Ollama o vLLM?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama encaja con una persona en una máquina. vLLM encaja con un servidor GPU compartido al que llaman varias personas. Ambos ofrecen endpoints compatibles con OpenAI para los tipos de petición admitidos."
          }
        },
        {
          "@type": "Question",
          "name": "¿Necesito FastAPI delante de vLLM?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. vLLM sirve endpoints compatibles con OpenAI por sí mismo. Añade un wrapper solo para lógica propia."
          }
        },
        {
          "@type": "Question",
          "name": "¿Cuál es la longitud de contexto por defecto de Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende de la VRAM: 4k tokens por debajo de 24 GiB, 32k desde 24 GiB y 256k desde 48 GiB, según la documentación de Ollama. Cámbiala con OLLAMA_CONTEXT_LENGTH."
          }
        },
        {
          "@type": "Question",
          "name": "¿Puedo exponer el servidor a mi equipo?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Solo tras autenticación y TLS, por ejemplo con un proxy inverso. Un servidor enlazado a 0.0.0.0 no tiene autenticación por defecto."
          }
        },
        {
          "@type": "Question",
          "name": "¿Qué licencias usan estas herramientas?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama y llama.cpp usan MIT; vLLM y Continue Apache-2.0; Open WebUI una licencia de estilo BSD-3-Clause con cláusula de marca. Los modelos tienen sus propias licencias."
          }
        },
        {
          "@type": "Question",
          "name": "¿Un stack local hace que el código de nuestra empresa cumpla la normativa?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Por sí solo no. Puede quitar del camino a un proveedor de modelo aparte, pero la base jurídica, la seguridad y la documentación siguen aplicándose. Consulta nuestra página de cumplimiento; no es asesoría legal."
          }
        }
      ]
    },
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Un stack local suele empezar con Ollama en una máquina, pasar a vLLM cuando un equipo necesita un servidor compatible con OpenAI compartido y conectarse al editor con una extensión como Continue."
          },
          {
            "type": "plain-terms",
            "text": "Elige un programa que ejecute el modelo (Ollama para una persona, vLLM para un servidor de equipo), apunta la extensión del editor a su dirección local y mantén el servidor privado mientras no añadas autenticación."
          }
        ],
        "items": [
          "**Nivel 1, una máquina:** Ollama (licencia MIT) ejecuta un modelo con `ollama run <model>` y sirve una API en `http://localhost:11434`.",
          "**Nivel 2, servidor compartido:** vLLM (Apache-2.0) sirve endpoints compatibles con OpenAI como `/v1/chat/completions` con `vllm serve <model>`; un wrapper de FastAPI solo hace falta para lógica propia.",
          "**Nivel 3, servicio de equipo:** varias instancias de vLLM tras un proxy inverso con TLS, autenticación, límites de tasa y métricas de Prometheus en `/metrics`.",
          "**Editor:** Continue (Apache-2.0) conecta VS Code o JetBrains con Ollama o cualquier endpoint compatible con OpenAI mediante `config.yaml`.",
          "**Seguridad:** una API enlazada a 0.0.0.0 no tiene autenticación salvo que la añadas; pon autenticación y TLS delante de cualquier servidor al que accedan otras personas. `--api-key` no cubre todos los endpoints (por ejemplo `/metrics`).",
          "**Licencias:** las licencias de herramientas y modelos difieren; la licencia comunitaria de Llama, por ejemplo, no es Apache-2.0. Lee cada ficha de modelo."
        ]
      },
      "tools": {
        "id": "tools",
        "title": "¿Qué herramientas usa el stack y con qué licencias?",
        "content": "Las versiones y fechas son las últimas publicaciones de GitHub a 2026-12-11: [Ollama](https://github.com/ollama/ollama/releases), [vLLM](https://github.com/vllm-project/vllm/releases), [llama.cpp](https://github.com/ggml-org/llama.cpp/releases), [Open WebUI](https://github.com/open-webui/open-webui/releases) y [Continue](https://github.com/continuedev/continue/releases). El repositorio de Continue recibió su último push el 2026-12-09. Ninguna herramienta listada lleva más de tres meses sin actualización upstream, así que no se aplica aviso de obsolescencia. La [licencia](https://github.com/open-webui/open-webui/blob/main/LICENSE) de Open WebUI es de estilo BSD-3-Clause con una cláusula que exige conservar la marca Open WebUI, con excepciones para despliegues de 50 usuarios finales o menos en 30 días móviles, permiso escrito o licencia enterprise. `llama-server` de llama.cpp es un runtime alternativo con servidor HTTP compatible con OpenAI.",
        "columns": [
          "Herramienta",
          "Licencia",
          "Última versión",
          "Fecha de versión"
        ],
        "rows": [
          {
            "Herramienta": "Ollama",
            "Licencia": "MIT",
            "Última versión": "v0.40.22",
            "Fecha de versión": "2026-12-05"
          },
          {
            "Herramienta": "vLLM",
            "Licencia": "Apache-2.0",
            "Última versión": "v0.35.0",
            "Fecha de versión": "2026-12-08"
          },
          {
            "Herramienta": "llama.cpp",
            "Licencia": "MIT",
            "Última versión": "v1.1.1",
            "Fecha de versión": "2026-12-04"
          },
          {
            "Herramienta": "Open WebUI",
            "Licencia": "BSD-3-Clause + branding clause",
            "Última versión": "v0.14.0",
            "Fecha de versión": "2026-12-07"
          },
          {
            "Herramienta": "Continue",
            "Licencia": "Apache-2.0",
            "Última versión": "v2.0.0-vscode",
            "Fecha de versión": "2026-06-19"
          },
          {
            "Herramienta": "FastAPI",
            "Licencia": "MIT",
            "Última versión": "0.167.0",
            "Fecha de versión": "2026-12-10"
          },
          {
            "Herramienta": "nginx",
            "Licencia": "BSD-2-Clause",
            "Última versión": "release-1.31.11",
            "Fecha de versión": "2026-12-09"
          },
          {
            "Herramienta": "Prometheus",
            "Licencia": "Apache-2.0",
            "Última versión": "v3.17.0",
            "Fecha de versión": "2026-12-11"
          }
        ],
        "tableFormat": true
      },
      "tier1": {
        "id": "tier1",
        "title": "Nivel 1: Ollama en una máquina",
        "numberedItems": [
          "Instala Ollama desde [ollama.com/download](https://ollama.com/download) y comprueba con `ollama --version`.",
          "Elige en la [biblioteca de Ollama](https://ollama.com/library) un modelo que quepa en tu VRAM y ejecuta `ollama run qwen2.5-coder:7b`. La primera ejecución descarga los pesos.",
          "Comprueba la API con `curl http://localhost:11434/api/tags`. La URL base compatible con OpenAI es `http://localhost:11434/v1`.",
          "Mira qué está cargado y si corre en GPU o CPU con `ollama ps`."
        ],
        "content": "La longitud de contexto por defecto de Ollama depende de la VRAM disponible: 4k tokens por debajo de 24 GiB, 32k desde 24 GiB y 256k desde 48 GiB ([documentación de Ollama](https://docs.ollama.com/context-length)). Cámbiala con `OLLAMA_CONTEXT_LENGTH` al iniciar el servidor. Ollama escucha en localhost por defecto; `OLLAMA_HOST=0.0.0.0` expone en tu red una API sin autenticación."
      },
      "tier2": {
        "id": "tier2",
        "title": "Nivel 2: un servidor vLLM para un desarrollador o un equipo pequeño",
        "numberedItems": [
          "Crea un entorno virtual e instala vLLM: `python -m venv .venv && source .venv/bin/activate && pip install vllm`.",
          "Define un token para el servidor: `export TOKEN=\"$(openssl rand -hex 32)\"`.",
          "Inicia el servidor en la interfaz de loopback: `vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`. La licencia del modelo figura en su ficha de Hugging Face.",
          "Lista los modelos: `curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`.",
          "Envía una petición de chat: `curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`.",
          "Las peticiones de chat necesitan una plantilla de chat. Si un modelo no la incluye, pasa una con `--chat-template <file>`."
        ],
        "content": "vLLM ya sirve endpoints compatibles con OpenAI, así que un wrapper de FastAPI solo hace falta para lógica propia. La compatibilidad es para los endpoints admitidos (chat completions, completions, embeddings y otros de la [documentación de vLLM](https://docs.vllm.ai/en/latest/serving/online_serving/)); las funciones de cliente fuera de ellos pueden no funcionar. Antes de instalar, consulta la documentación sobre hardware y versiones de Python y CUDA admitidas. `--host 127.0.0.1` mantiene el servidor local; si enlazas a 0.0.0.0 para otras máquinas, la API es accesible sin autenticación salvo que definas `--api-key` y pongas delante un proxy inverso con TLS. `--api-key` solo cubre las rutas bajo `/v1`, `/v2`, `/inference` y `/cohere`; `/metrics`, `/health`, `/tokenize` y otros endpoints siguen abiertos ([guía de seguridad de vLLM](https://docs.vllm.ai/en/latest/usage/security/)), así que permite solo las rutas que tus usuarios necesitan."
      },
      "tier3": {
        "id": "tier3",
        "title": "Nivel 3: un servicio compartido para un equipo",
        "numberedItems": [
          "Ejecuta una instancia de vLLM por grupo de GPU. Para repartir un modelo entre N GPU, usa `--tensor-parallel-size N`; vLLM no lo hace automáticamente.",
          "Pon delante un proxy inverso como nginx con TLS, autenticación y límites de tasa por usuario (por ejemplo `limit_req`).",
          "Recoge el endpoint `/metrics` de cada instancia con Prometheus solo desde la red interna; `--api-key` no lo protege.",
          "Enlaza las instancias a interfaces privadas para que solo el proxy sea accesible.",
          "Fija las versiones de herramientas y modelos y conserva la anterior para poder volver atrás."
        ],
        "content": "La capacidad depende del modelo, la GPU, la longitud de contexto y la concurrencia. Mídela en tu hardware con tus propios prompts antes de prometer una cifra a un equipo."
      },
      "ide": {
        "id": "ide",
        "title": "¿Cómo conecto el editor?",
        "content": [
          "Continue es una extensión de código abierto para VS Code y JetBrains. Su `config.yaml` lista modelos y roles; el formato cambia entre versiones, consulta [docs.continue.dev](https://docs.continue.dev).",
          "Para un servidor vLLM, añade un modelo con `provider: openai`, `apiBase: http://127.0.0.1:8000/v1` y el token como `apiKey`. Para otros editores, lee la documentación de cada proveedor sobre endpoints de modelo personalizados; el soporte difiere y algunas peticiones pueden seguir pasando por los servidores del proveedor."
        ],
        "numberedItems": [
          "Instala la extensión Continue desde el marketplace de tu editor.",
          "Abre su `config.yaml` y añade el bloque de modelo de abajo.",
          "Selecciona el modelo para chat, edición y autocompletado.",
          "Prueba con un prompt corto y mira `ollama ps` o el registro de vLLM para confirmar que llega la petición."
        ],
        "codeBlock": "name: Local developer stack\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen2.5-Coder 7B (Ollama)\n    provider: ollama\n    model: qwen2.5-coder:7b\n    roles:\n      - chat\n      - edit\n      - autocomplete",
        "codeLanguage": "yaml"
      },
      "monitoring": {
        "id": "monitoring",
        "title": "¿Cómo depuro y monitorizo el stack?",
        "items": [
          "**Registros:** vLLM escribe en stdout (carga del modelo, errores de memoria y CUDA). La ubicación del registro del servidor de Ollama depende del sistema; consulta la [solución de problemas de Ollama](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.md).",
          "**Métricas:** vLLM expone métricas de Prometheus en `/metrics`.",
          "**Conteo de tokens:** usa el tokenizador propio de tu modelo; los conteos con el tokenizador de otro proveedor pueden diferir.",
          "**Latencia:** registra marcas de tiempo antes y después de cada petición en tu cliente para ver dónde se va el tiempo."
        ]
      },
      "compliance": {
        "id": "compliance",
        "title": "¿Un stack local cubre nuestras necesidades de cumplimiento?",
        "items": [
          "Ejecutar un modelo en hardware que controlas significa que prompts y código van a un servidor que operas tú en lugar de a un proveedor de modelo aparte. Eso puede simplificar una evaluación de cumplimiento, pero por sí solo no satisface el RGPD, HIPAA, la PIPL ni otras normas.",
          "Revisa la telemetría, las comprobaciones de actualización, los plugins y las funciones del editor que enrutan peticiones por un servicio del proveedor. Consulta [Cumplimiento empresarial con LLMs locales](/es/local-llms/enterprise-compliance-local-llms) para ver qué pide cada marco. No es asesoría legal."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores de configuración frecuentes",
        "items": [
          "Compartir una GPU con juegos u otros procesos pesados, lo que puede causar errores de memoria.",
          "Enviar peticiones de cliente sin tiempo de espera; define uno (por ejemplo `timeout=60` en Python `requests`).",
          "Suponer que vLLM reparte un modelo entre varias GPU por sí solo; necesita `--tensor-parallel-size`.",
          "Enlazar un servidor a 0.0.0.0 sin autenticación ni TLS.",
          "Suponer que la longitud de contexto por defecto de Ollama es fija; depende de la VRAM.",
          "Confundir licencias de herramientas con licencias de modelos; cada modelo tiene la suya en su ficha."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Ollama o vLLM?",
            "a": "Ollama encaja con una persona en una máquina. vLLM encaja con un servidor GPU compartido al que llaman varias personas. Ambos ofrecen endpoints compatibles con OpenAI para los tipos de petición admitidos."
          },
          {
            "q": "¿Necesito FastAPI delante de vLLM?",
            "a": "No. vLLM sirve endpoints compatibles con OpenAI por sí mismo. Añade un wrapper solo para lógica propia."
          },
          {
            "q": "¿Cuál es la longitud de contexto por defecto de Ollama?",
            "a": "Depende de la VRAM: 4k tokens por debajo de 24 GiB, 32k desde 24 GiB y 256k desde 48 GiB, según la documentación de Ollama. Cámbiala con OLLAMA_CONTEXT_LENGTH."
          },
          {
            "q": "¿Puedo exponer el servidor a mi equipo?",
            "a": "Solo tras autenticación y TLS, por ejemplo con un proxy inverso. Un servidor enlazado a 0.0.0.0 no tiene autenticación por defecto."
          },
          {
            "q": "¿Qué licencias usan estas herramientas?",
            "a": "Ollama y llama.cpp usan MIT; vLLM y Continue Apache-2.0; Open WebUI una licencia de estilo BSD-3-Clause con cláusula de marca. Los modelos tienen sus propias licencias."
          },
          {
            "q": "¿Un stack local hace que el código de nuestra empresa cumpla la normativa?",
            "a": "Por sí solo no. Puede quitar del camino a un proveedor de modelo aparte, pero la base jurídica, la seguridad y la documentación siguen aplicándose. Consulta nuestra página de cumplimiento; no es asesoría legal."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Mejor asistente de codificación con IA para LLM local](/es/local-llms/best-ai-coding-assistant-local-llm)",
          "[API compatible con OpenAI con LLMs locales](/es/local-llms/local-llm-openai-compatible-api)",
          "[Guía de instalación y configuración de Ollama](/es/local-llms/how-to-install-ollama)",
          "[LLMs locales con VS Code y Cursor](/es/local-llms/local-llms-with-vscode-cursor)",
          "[Fine-Tuning de LLMs locales con LoRA](/es/local-llms/fine-tuning-local-llms-lora)",
          "[LLMs locales headless: ejecutar modelos sin interfaz de usuario (2026)](/es/local-llms/headless-local-llms) -- despliegue headless de LLMs locales",
          "[Xinference: Llama, Qwen y ChatGLM localmente](/es/local-llms/xinference-llama-qwen-chatglm-mistral) -- Despliega modelos open-source con Xinference."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Ollama releases](https://github.com/ollama/ollama/releases)",
          "[Ollama context length](https://docs.ollama.com/context-length)",
          "[vLLM OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/)",
          "[vLLM releases](https://github.com/vllm-project/vllm/releases)",
          "[llama.cpp releases](https://github.com/ggml-org/llama.cpp/releases)",
          "[Open WebUI licence](https://github.com/open-webui/open-webui/blob/main/LICENSE)",
          "[Continue documentation](https://docs.continue.dev)",
          "[Continue repository](https://github.com/continuedev/continue)",
          "[vLLM security guide](https://docs.vllm.ai/en/latest/usage/security/)",
          "[FastAPI releases](https://github.com/fastapi/fastapi/releases)",
          "[nginx releases](https://github.com/nginx/nginx/releases)",
          "[Prometheus releases](https://github.com/prometheus/prometheus/releases)"
        ]
      }
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Stack de desarrollo con LLM local",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Nivel 1: Ollama en una máquina",
          "description": "Ollama sirve un modelo y una API en localhost."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Nivel 2: servidor vLLM",
          "description": "vLLM sirve endpoints compatibles con OpenAI en hardware GPU."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Nivel 3: servicio compartido de equipo",
          "description": "Un proxy inverso, autenticación y métricas convierten vLLM en un servicio de equipo."
        }
      ]
    },
    "dateModified": "2026-12-11"
  },
  "ar": {
    "freshness_tier": "semi_annual",
    "designSkin": "hub",
    "theme": "Tools & Interfaces",
    "title": "حزمة تطوير LLM المحلية: Ollama وvLLM وllama.cpp وContinue",
    "heroImage": "/images/local-llm-developer-stack-overview-hero-ar.webp",
    "seoTitle": "حزمة تطوير LLM المحلية",
    "intro": "لحزمة تطوير LLM المحلية ثلاث طبقات: بيئة تشغيل تقدّم النموذج على أجهزتك، وواجهة API تستدعيها أدواتك، وتكامل مع المحرر. تعرض هذه الصفحة ثلاثة إعدادات من حاسوب محمول واحد إلى خادم GPU مشترك، مع الأدوات والتراخيص وأحدث الإصدارات لكل منها.",
    "metaDescription": "حزمة تطوير LLM محلية بثلاث مراحل: Ollama لجهاز واحد وvLLM لخادم مشترك وContinue في المحرر. الإصدارات والتراخيص وخطوات الإعداد.",
    "twitterDescription": "حزمة تطوير LLM محلية بثلاث مراحل: Ollama لجهاز واحد وvLLM لخادم مشترك وContinue في المحرر. الإصدارات والتراخيص وخطوات الإعداد.",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**ابدأ بـ Ollama على جهاز واحد؛ وانتقل إلى vLLM عندما يحتاج عدة مطورين إلى خادم مشترك متوافق مع OpenAI على أجهزة GPU؛ واربط المحرر عبر إضافة مثل Continue. ترخيص كل أداة وترخيص النموذج منفصلان، فتحقق من الاثنين.**",
    "audience": "المهندسون الذين ينشرون نماذج LLM المحلية في بيئات الإنتاج أو المؤسسات",
    "readTime": "10 دقائق للقراءة",
    "educationalLevel": "Advanced",
    "primaryTerm": "Developer Stack",
    "toc": [
      {
        "label": "النقاط الرئيسية",
        "anchor": "#key-takeaways"
      },
      {
        "label": "الأدوات والتراخيص",
        "anchor": "#tools"
      },
      {
        "label": "المستوى 1: Ollama",
        "anchor": "#tier1"
      },
      {
        "label": "المستوى 2: خادم vLLM",
        "anchor": "#tier2"
      },
      {
        "label": "المستوى 3: خدمة الفريق",
        "anchor": "#tier3"
      },
      {
        "label": "تكامل المحرر",
        "anchor": "#ide"
      },
      {
        "label": "التصحيح والمراقبة",
        "anchor": "#monitoring"
      },
      {
        "label": "الامتثال",
        "anchor": "#compliance"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "#common-mistakes"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "#faq"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "#related-reading"
      },
      {
        "label": "المصادر",
        "anchor": "#sources"
      }
    ],
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "حزمة تطوير LLM المحلية",
      "description": "حزمة تطوير LLM محلية بثلاث مراحل: Ollama لجهاز واحد وvLLM لخادم مشترك وContinue في المحرر. الإصدارات والتراخيص وخطوات الإعداد.",
      "url": "https://www.promptquorum.com/ar/local-llms/local-llm-developer-stack",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "inLanguage": "ar",
      "proficiencyLevel": "Advanced",
      "about": [
        {
          "@type": "Thing",
          "name": "vLLM"
        },
        {
          "@type": "Thing",
          "name": "FastAPI"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "Continue.dev"
        }
      ],
      "mentions": [
        {
          "@type": "SoftwareApplication",
          "name": "vLLM"
        },
        {
          "@type": "SoftwareApplication",
          "name": "FastAPI"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue.dev"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "حزمة تطوير LLM المحلية",
      "totalTime": "PT120M",
      "step": [
        {
          "@type": "HowToStep",
          "name": "المستوى 1: Ollama على جهاز واحد",
          "text": "ثبّت Ollama من [ollama.com/download](https://ollama.com/download) وتأكد بالأمر `ollama --version`. اختر من [مكتبة Ollama](https://ollama.com/library) نموذجًا يناسب VRAM لديك ثم شغّل `ollama run qwen2.5-coder:7b`. يحمّل التشغيل الأول الأوزان. تحقق من الواجهة بالأمر `curl http://localhost:11434/api/tags`. عنوان URL الأساسي المتوافق مع OpenAI هو `http://localhost:11434/v1`. اعرف ما هو محمّل وهل يعمل على GPU أم CPU بالأمر `ollama ps`."
        },
        {
          "@type": "HowToStep",
          "name": "المستوى 2: خادم vLLM لمطوّر واحد أو فريق صغير",
          "text": "أنشئ بيئة افتراضية وثبّت vLLM: `python -m venv .venv && source .venv/bin/activate && pip install vllm`. عرّف رمزًا للخادم: `export TOKEN=\"$(openssl rand -hex 32)\"`. شغّل الخادم على واجهة الاسترجاع المحلي: `vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`. ترخيص النموذج مذكور في بطاقته على Hugging Face. اعرض النماذج: `curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`. أرسل طلب دردشة: `curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`. تحتاج طلبات الدردشة إلى قالب دردشة. إذا لم يأتِ النموذج بقالب، مرّر واحدًا بـ `--chat-template <file>`."
        },
        {
          "@type": "HowToStep",
          "name": "المستوى 3: خدمة مشتركة لفريق",
          "text": "شغّل نسخة vLLM واحدة لكل مجموعة GPU. ولتقسيم نموذج على N من وحدات GPU اضبط `--tensor-parallel-size N`؛ فلا يفعل vLLM ذلك تلقائيًا. ضع وكيلًا عكسيًا مثل nginx في المقدمة مع TLS ومصادقة وحدود معدّل لكل مستخدم (مثل `limit_req`). اجمع نقطة `/metrics` لكل نسخة عبر Prometheus من الشبكة الداخلية فقط؛ فـ `--api-key` لا يحميها. اربط النسخ بواجهات خاصة بحيث لا يصل إلا الوكيل. ثبّت إصدارات الأدوات والنماذج واحتفظ بالإصدار السابق للتراجع."
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "هل أستخدم Ollama أم vLLM؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يناسب Ollama شخصًا واحدًا على جهاز واحد. ويناسب vLLM خادم GPU مشتركًا يستدعيه عدة أشخاص. كلاهما يوفّر نقاط نهاية متوافقة مع OpenAI لأنواع الطلبات المدعومة."
          }
        },
        {
          "@type": "Question",
          "name": "هل أحتاج FastAPI أمام vLLM؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "لا. يقدّم vLLM نقاط نهاية متوافقة مع OpenAI بنفسه. أضف غلافًا فقط لمنطق مخصص."
          }
        },
        {
          "@type": "Question",
          "name": "ما طول السياق الافتراضي في Ollama؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يعتمد على VRAM: وفق وثائق Ollama، 4k رمز تحت 24 GiB و32k من 24 GiB و256k من 48 GiB. غيّره بـ OLLAMA_CONTEXT_LENGTH."
          }
        },
        {
          "@type": "Question",
          "name": "هل يمكنني فتح الخادم لفريقي؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "فقط خلف مصادقة وTLS، مثل وكيل عكسي. الخادم المرتبط بـ 0.0.0.0 لا مصادقة فيه افتراضيًا."
          }
        },
        {
          "@type": "Question",
          "name": "ما تراخيص هذه الأدوات؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "يستخدم Ollama وllama.cpp ترخيص MIT؛ وvLLM وContinue ترخيص Apache-2.0؛ وOpen WebUI ترخيصًا من نمط BSD-3-Clause مع بند العلامة. وللنماذج تراخيصها الخاصة."
          }
        },
        {
          "@type": "Question",
          "name": "هل تجعل الحزمة المحلية شيفرة شركتنا ممتثلة؟",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ليس بمفردها. قد تزيل مزوّد نموذج منفصلًا من المسار، لكن الأساس القانوني والأمان والتوثيق تبقى سارية. راجع صفحة الامتثال لدينا؛ وليست استشارة قانونية."
          }
        }
      ]
    },
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "تبدأ حزمة التطوير المحلية عادةً بـ Ollama على جهاز واحد، وتنتقل إلى vLLM عندما يحتاج فريق إلى خادم مشترك متوافق مع OpenAI، وتتصل بالمحرر عبر إضافة مثل Continue."
          },
          {
            "type": "plain-terms",
            "text": "اختر برنامجًا يشغّل النموذج (Ollama لشخص واحد وvLLM لخادم فريق)، ووجّه إضافة المحرر إلى عنوانه المحلي، وأبقِ الخادم خاصًا ما لم تضف مصادقة."
          }
        ],
        "items": [
          "**المستوى 1، جهاز واحد:** يشغّل Ollama (ترخيص MIT) نموذجًا بالأمر `ollama run <model>` ويقدّم API على `http://localhost:11434`.",
          "**المستوى 2، خادم مشترك:** يقدّم vLLM (Apache-2.0) نقاط نهاية متوافقة مع OpenAI مثل `/v1/chat/completions` بالأمر `vllm serve <model>`؛ ولا حاجة إلى غلاف FastAPI إلا لمنطق مخصص.",
          "**المستوى 3، خدمة فريق:** عدة نسخ من vLLM خلف وكيل عكسي مع TLS ومصادقة وحدود معدّل ومقاييس Prometheus من `/metrics`.",
          "**المحرر:** يربط Continue (Apache-2.0) محرري VS Code أو JetBrains بـ Ollama أو بأي نقطة نهاية متوافقة مع OpenAI عبر `config.yaml`.",
          "**الأمان:** واجهة API المرتبطة بـ 0.0.0.0 لا مصادقة فيها ما لم تضفها؛ ضع المصادقة وTLS أمام أي خادم يصل إليه آخرون. لا يغطي `--api-key` كل نقاط النهاية (مثل `/metrics`).",
          "**التراخيص:** تختلف تراخيص الأدوات عن تراخيص النماذج؛ فترخيص Llama المجتمعي مثلًا ليس Apache-2.0. اقرأ بطاقة كل نموذج."
        ]
      },
      "tools": {
        "id": "tools",
        "title": "ما الأدوات التي تستخدمها الحزمة وبأي تراخيص؟",
        "content": "الإصدارات والتواريخ هي أحدث إصدارات GitHub بتاريخ 2026-12-11: [Ollama](https://github.com/ollama/ollama/releases) و[vLLM](https://github.com/vllm-project/vllm/releases) و[llama.cpp](https://github.com/ggml-org/llama.cpp/releases) و[Open WebUI](https://github.com/open-webui/open-webui/releases) و[Continue](https://github.com/continuedev/continue/releases). آخر دفع إلى مستودع Continue كان في 2026-12-09. لا توجد أداة مدرجة مضى أكثر من ثلاثة أشهر دون تحديث من المصدر، لذا لا ينطبق تحذير التوقف. [ترخيص](https://github.com/open-webui/open-webui/blob/main/LICENSE) Open WebUI من نمط BSD-3-Clause مع بند يشترط الإبقاء على علامة Open WebUI، مع استثناءات للنشر الذي يضم 50 مستخدمًا نهائيًا أو أقل خلال 30 يومًا متتالية أو بإذن كتابي أو بترخيص مؤسسي. أما `llama-server` في llama.cpp فهو بيئة تشغيل بديلة بخادم HTTP متوافق مع OpenAI.",
        "columns": [
          "الأداة",
          "الترخيص",
          "أحدث إصدار",
          "تاريخ الإصدار"
        ],
        "rows": [
          {
            "الأداة": "Ollama",
            "الترخيص": "MIT",
            "أحدث إصدار": "v0.40.22",
            "تاريخ الإصدار": "2026-12-05"
          },
          {
            "الأداة": "vLLM",
            "الترخيص": "Apache-2.0",
            "أحدث إصدار": "v0.35.0",
            "تاريخ الإصدار": "2026-12-08"
          },
          {
            "الأداة": "llama.cpp",
            "الترخيص": "MIT",
            "أحدث إصدار": "v1.1.1",
            "تاريخ الإصدار": "2026-12-04"
          },
          {
            "الأداة": "Open WebUI",
            "الترخيص": "BSD-3-Clause + branding clause",
            "أحدث إصدار": "v0.14.0",
            "تاريخ الإصدار": "2026-12-07"
          },
          {
            "الأداة": "Continue",
            "الترخيص": "Apache-2.0",
            "أحدث إصدار": "v2.0.0-vscode",
            "تاريخ الإصدار": "2026-06-19"
          },
          {
            "الأداة": "FastAPI",
            "الترخيص": "MIT",
            "أحدث إصدار": "0.167.0",
            "تاريخ الإصدار": "2026-12-10"
          },
          {
            "الأداة": "nginx",
            "الترخيص": "BSD-2-Clause",
            "أحدث إصدار": "release-1.31.11",
            "تاريخ الإصدار": "2026-12-09"
          },
          {
            "الأداة": "Prometheus",
            "الترخيص": "Apache-2.0",
            "أحدث إصدار": "v3.17.0",
            "تاريخ الإصدار": "2026-12-11"
          }
        ],
        "tableFormat": true
      },
      "tier1": {
        "id": "tier1",
        "title": "المستوى 1: Ollama على جهاز واحد",
        "numberedItems": [
          "ثبّت Ollama من [ollama.com/download](https://ollama.com/download) وتأكد بالأمر `ollama --version`.",
          "اختر من [مكتبة Ollama](https://ollama.com/library) نموذجًا يناسب VRAM لديك ثم شغّل `ollama run qwen2.5-coder:7b`. يحمّل التشغيل الأول الأوزان.",
          "تحقق من الواجهة بالأمر `curl http://localhost:11434/api/tags`. عنوان URL الأساسي المتوافق مع OpenAI هو `http://localhost:11434/v1`.",
          "اعرف ما هو محمّل وهل يعمل على GPU أم CPU بالأمر `ollama ps`."
        ],
        "content": "يعتمد طول السياق الافتراضي في Ollama على VRAM المتاحة: 4k رمز تحت 24 GiB و32k من 24 GiB و256k من 48 GiB ([وثائق Ollama](https://docs.ollama.com/context-length)). غيّره بـ `OLLAMA_CONTEXT_LENGTH` عند تشغيل الخادم. يستمع Ollama إلى localhost افتراضيًا؛ وضبط `OLLAMA_HOST=0.0.0.0` يعرّض واجهة API بلا مصادقة على شبكتك."
      },
      "tier2": {
        "id": "tier2",
        "title": "المستوى 2: خادم vLLM لمطوّر واحد أو فريق صغير",
        "numberedItems": [
          "أنشئ بيئة افتراضية وثبّت vLLM: `python -m venv .venv && source .venv/bin/activate && pip install vllm`.",
          "عرّف رمزًا للخادم: `export TOKEN=\"$(openssl rand -hex 32)\"`.",
          "شغّل الخادم على واجهة الاسترجاع المحلي: `vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`. ترخيص النموذج مذكور في بطاقته على Hugging Face.",
          "اعرض النماذج: `curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`.",
          "أرسل طلب دردشة: `curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`.",
          "تحتاج طلبات الدردشة إلى قالب دردشة. إذا لم يأتِ النموذج بقالب، مرّر واحدًا بـ `--chat-template <file>`."
        ],
        "content": "يقدّم vLLM بنفسه نقاط نهاية متوافقة مع OpenAI، فلا حاجة إلى غلاف FastAPI إلا لمنطق مخصص. التوافق يخص نقاط النهاية المدعومة (chat completions وcompletions وembeddings وغيرها مما ورد في [وثائق vLLM](https://docs.vllm.ai/en/latest/serving/online_serving/))؛ وقد لا تعمل ميزات العميل خارجها. قبل التثبيت راجع الوثائق لمعرفة العتاد المدعوم وإصدارات Python وCUDA. يُبقي `--host 127.0.0.1` الخادم محليًا؛ وإذا ربطته بـ 0.0.0.0 لأجهزة أخرى فستكون الواجهة متاحة بلا مصادقة ما لم تضبط `--api-key` وتضع أمامها وكيلًا عكسيًا مع TLS. يغطي `--api-key` المسارات تحت `/v1` و`/v2` و`/inference` و`/cohere` فقط؛ أما `/metrics` و`/health` و`/tokenize` ونقاط نهاية أخرى فتبقى مفتوحة ([دليل أمان vLLM](https://docs.vllm.ai/en/latest/usage/security/))، لذا اسمح فقط بالمسارات التي يحتاجها مستخدموك."
      },
      "tier3": {
        "id": "tier3",
        "title": "المستوى 3: خدمة مشتركة لفريق",
        "numberedItems": [
          "شغّل نسخة vLLM واحدة لكل مجموعة GPU. ولتقسيم نموذج على N من وحدات GPU اضبط `--tensor-parallel-size N`؛ فلا يفعل vLLM ذلك تلقائيًا.",
          "ضع وكيلًا عكسيًا مثل nginx في المقدمة مع TLS ومصادقة وحدود معدّل لكل مستخدم (مثل `limit_req`).",
          "اجمع نقطة `/metrics` لكل نسخة عبر Prometheus من الشبكة الداخلية فقط؛ فـ `--api-key` لا يحميها.",
          "اربط النسخ بواجهات خاصة بحيث لا يصل إلا الوكيل.",
          "ثبّت إصدارات الأدوات والنماذج واحتفظ بالإصدار السابق للتراجع."
        ],
        "content": "تعتمد السعة على النموذج وGPU وطول السياق وعدد الطلبات المتزامنة. قِسها على أجهزتك وبمطالباتك قبل أن تعد فريقًا برقم."
      },
      "ide": {
        "id": "ide",
        "title": "كيف أربط المحرر؟",
        "content": [
          "Continue إضافة مفتوحة المصدر لـ VS Code وJetBrains. يسرد ملف `config.yaml` النماذج وأدوارها؛ ويتغير التنسيق بين الإصدارات، فراجع [docs.continue.dev](https://docs.continue.dev).",
          "لخادم vLLM أضف نموذجًا بـ `provider: openai` و`apiBase: http://127.0.0.1:8000/v1` والرمز كـ `apiKey`. أما المحررات الأخرى فاقرأ وثائق كل جهة بشأن نقاط نهاية النماذج المخصصة؛ يختلف الدعم وقد تمر بعض الطلبات عبر خوادم الجهة."
        ],
        "numberedItems": [
          "ثبّت إضافة Continue من متجر إضافات محررك.",
          "افتح ملف `config.yaml` الخاص بها وأضف كتلة النموذج أدناه.",
          "اختر النموذج للدردشة والتحرير والإكمال التلقائي.",
          "جرّب بمطالبة قصيرة وراقب `ollama ps` أو سجل vLLM للتأكد من وصول الطلب."
        ],
        "codeBlock": "name: Local developer stack\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen2.5-Coder 7B (Ollama)\n    provider: ollama\n    model: qwen2.5-coder:7b\n    roles:\n      - chat\n      - edit\n      - autocomplete",
        "codeLanguage": "yaml"
      },
      "monitoring": {
        "id": "monitoring",
        "title": "كيف أصحّح الأخطاء وأراقب الحزمة؟",
        "items": [
          "**السجلات:** يكتب vLLM إلى stdout (تحميل النموذج وأخطاء الذاكرة وCUDA). يختلف موقع سجل خادم Ollama بحسب نظام التشغيل؛ راجع [استكشاف أخطاء Ollama](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.md).",
          "**المقاييس:** يوفّر vLLM مقاييس Prometheus على `/metrics`.",
          "**عدّ الرموز:** استخدم المُجزّئ الخاص بنموذجك؛ فقد تختلف الأعداد عند استخدام مُجزّئ جهة أخرى.",
          "**التأخير:** سجّل الطوابع الزمنية قبل كل طلب وبعده في عميلك لمعرفة أين يذهب الوقت."
        ]
      },
      "compliance": {
        "id": "compliance",
        "title": "هل تلبي الحزمة المحلية احتياجات الامتثال لدينا؟",
        "items": [
          "تشغيل نموذج على أجهزة تتحكم بها يعني أن الطلبات والشيفرة تذهب إلى خادم تشغّله بنفسك لا إلى مزوّد نموذج منفصل. قد يبسّط ذلك تقييم الامتثال، لكنه لا يحقق بمفرده متطلبات GDPR أو HIPAA أو PIPL أو غيرها.",
          "افحص القياسات عن بُعد وفحص التحديثات والإضافات وميزات المحرر التي تمرّر الطلبات عبر خدمة جهة ما. راجع [الامتثال المؤسسي لنماذج LLM المحلية](/ar/local-llms/enterprise-compliance-local-llms) لمعرفة ما يطلبه كل إطار. ليست استشارة قانونية."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء إعداد شائعة",
        "items": [
          "مشاركة GPU مع الألعاب أو عمليات ثقيلة أخرى، مما قد يسبب أخطاء نفاد الذاكرة.",
          "إرسال طلبات العميل دون مهلة؛ اضبط مهلة (مثل `timeout=60` في Python `requests`).",
          "افتراض أن vLLM يوزع النموذج على عدة وحدات GPU بنفسه؛ فهذا يحتاج `--tensor-parallel-size`.",
          "ربط الخادم بـ 0.0.0.0 دون مصادقة وTLS.",
          "افتراض أن طول السياق الافتراضي في Ollama ثابت؛ فهو يعتمد على VRAM.",
          "الخلط بين ترخيص الأداة وترخيص النموذج؛ فلكل نموذج ترخيصه في بطاقته."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أستخدم Ollama أم vLLM؟",
            "a": "يناسب Ollama شخصًا واحدًا على جهاز واحد. ويناسب vLLM خادم GPU مشتركًا يستدعيه عدة أشخاص. كلاهما يوفّر نقاط نهاية متوافقة مع OpenAI لأنواع الطلبات المدعومة."
          },
          {
            "q": "هل أحتاج FastAPI أمام vLLM؟",
            "a": "لا. يقدّم vLLM نقاط نهاية متوافقة مع OpenAI بنفسه. أضف غلافًا فقط لمنطق مخصص."
          },
          {
            "q": "ما طول السياق الافتراضي في Ollama؟",
            "a": "يعتمد على VRAM: وفق وثائق Ollama، 4k رمز تحت 24 GiB و32k من 24 GiB و256k من 48 GiB. غيّره بـ OLLAMA_CONTEXT_LENGTH."
          },
          {
            "q": "هل يمكنني فتح الخادم لفريقي؟",
            "a": "فقط خلف مصادقة وTLS، مثل وكيل عكسي. الخادم المرتبط بـ 0.0.0.0 لا مصادقة فيه افتراضيًا."
          },
          {
            "q": "ما تراخيص هذه الأدوات؟",
            "a": "يستخدم Ollama وllama.cpp ترخيص MIT؛ وvLLM وContinue ترخيص Apache-2.0؛ وOpen WebUI ترخيصًا من نمط BSD-3-Clause مع بند العلامة. وللنماذج تراخيصها الخاصة."
          },
          {
            "q": "هل تجعل الحزمة المحلية شيفرة شركتنا ممتثلة؟",
            "a": "ليس بمفردها. قد تزيل مزوّد نموذج منفصلًا من المسار، لكن الأساس القانوني والأمان والتوثيق تبقى سارية. راجع صفحة الامتثال لدينا؛ وليست استشارة قانونية."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[أفضل مساعد برمجة بالذكاء الاصطناعي لـ LLM المحلي](/ar/local-llms/best-ai-coding-assistant-local-llm)",
          "[واجهة API متوافقة مع OpenAI باستخدام نماذج LLM المحلية](/ar/local-llms/local-llm-openai-compatible-api)",
          "[دليل تثبيت وإعداد Ollama](/ar/local-llms/how-to-install-ollama)",
          "[نماذج LLM المحلية مع VS Code وCursor](/ar/local-llms/local-llms-with-vscode-cursor)",
          "[الضبط الدقيق لنماذج LLM المحلية باستخدام LoRA](/ar/local-llms/fine-tuning-local-llms-lora)",
          "[نماذج LLM المحلية بلا واجهة (headless): تشغيل النماذج دون واجهة مستخدم (2026)](/ar/local-llms/headless-local-llms) -- نشر نماذج LLM المحلية بلا واجهة",
          "[Xinference: تشغيل Llama وQwen وChatGLM محلياً](/ar/local-llms/xinference-llama-qwen-chatglm-mistral) -- نشر النماذج مفتوحة المصدر عبر Xinference."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Ollama releases](https://github.com/ollama/ollama/releases)",
          "[Ollama context length](https://docs.ollama.com/context-length)",
          "[vLLM OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/)",
          "[vLLM releases](https://github.com/vllm-project/vllm/releases)",
          "[llama.cpp releases](https://github.com/ggml-org/llama.cpp/releases)",
          "[Open WebUI licence](https://github.com/open-webui/open-webui/blob/main/LICENSE)",
          "[Continue documentation](https://docs.continue.dev)",
          "[Continue repository](https://github.com/continuedev/continue)",
          "[vLLM security guide](https://docs.vllm.ai/en/latest/usage/security/)",
          "[FastAPI releases](https://github.com/fastapi/fastapi/releases)",
          "[nginx releases](https://github.com/nginx/nginx/releases)",
          "[Prometheus releases](https://github.com/prometheus/prometheus/releases)"
        ]
      }
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "حزمة تطوير LLM المحلية",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "المستوى 1: Ollama على جهاز واحد",
          "description": "يقدّم Ollama نموذجًا وواجهة API على localhost."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "المستوى 2: خادم vLLM",
          "description": "يقدّم vLLM نقاط نهاية متوافقة مع OpenAI على أجهزة GPU."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "المستوى 3: خدمة فريق مشتركة",
          "description": "الوكيل العكسي والمصادقة والمقاييس تجعل vLLM خدمة فريق."
        }
      ]
    },
    "dateModified": "2026-12-11"
  },
  "pt": {
    "freshness_tier": "semi_annual",
    "designSkin": "hub",
    "theme": "Tools & Interfaces",
    "title": "Stack de desenvolvimento com LLM local: Ollama, vLLM, llama.cpp e Continue",
    "heroImage": "/images/local-llm-developer-stack-overview-hero-pt.webp",
    "seoTitle": "Stack de desenvolvimento com LLM local",
    "intro": "Um stack de desenvolvimento com LLM local tem três camadas: um runtime que serve um modelo no seu hardware, uma API que suas ferramentas chamam e uma integração com o editor. Esta página percorre três configurações, do notebook ao servidor GPU compartilhado, com as ferramentas, licenças e últimas versões de cada uma.",
    "metaDescription": "Um stack local de LLM em três níveis: Ollama para uma máquina, vLLM para um servidor compartilhado e Continue no editor. Versões, licenças e passos.",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**Comece com o Ollama em uma máquina; passe para o vLLM quando vários desenvolvedores precisarem de um servidor compatível com OpenAI compartilhado em hardware GPU; conecte o editor com uma extensão como o Continue. A licença de cada ferramenta e a do modelo são separadas: confira as duas.**",
    "audience": "Desenvolvedores que querem integrar LLMs locais em seus fluxos de trabalho de desenvolvimento",
    "readTime": "10 min de leitura",
    "educationalLevel": "Intermediate",
    "primaryTerm": "Stack de LLM local",
    "toc": [
      {
        "label": "Pontos principais",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Ferramentas e licenças",
        "anchor": "#tools"
      },
      {
        "label": "Nível 1: Ollama",
        "anchor": "#tier1"
      },
      {
        "label": "Nível 2: servidor vLLM",
        "anchor": "#tier2"
      },
      {
        "label": "Nível 3: serviço de equipe",
        "anchor": "#tier3"
      },
      {
        "label": "Integração com o editor",
        "anchor": "#ide"
      },
      {
        "label": "Depuração e monitoramento",
        "anchor": "#monitoring"
      },
      {
        "label": "Conformidade",
        "anchor": "#compliance"
      },
      {
        "label": "Erros comuns",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Perguntas Frequentes",
        "anchor": "#faq"
      },
      {
        "label": "Leitura relacionada",
        "anchor": "#related-reading"
      },
      {
        "label": "Fontes",
        "anchor": "#sources"
      }
    ],
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Stack de desenvolvimento com LLM local",
      "description": "Um stack local de LLM em três níveis: Ollama para uma máquina, vLLM para um servidor compartilhado e Continue no editor. Versões, licenças e passos.",
      "url": "https://www.promptquorum.com/pt/local-llms/local-llm-developer-stack",
      "inLanguage": "pt-BR",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Intermediate",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Um stack local costuma começar com o Ollama em uma máquina, passar para o vLLM quando uma equipe precisa de um servidor compatível com OpenAI compartilhado e se conectar ao editor com uma extensão como o Continue."
          },
          {
            "type": "plain-terms",
            "text": "Escolha um programa que execute o modelo (Ollama para uma pessoa, vLLM para um servidor de equipe), aponte a extensão do editor para o endereço local dele e mantenha o servidor privado enquanto você não adicionar autenticação."
          }
        ],
        "items": [
          "**Nível 1, uma máquina:** o Ollama (licença MIT) executa um modelo com `ollama run <model>` e serve uma API em `http://localhost:11434`.",
          "**Nível 2, servidor compartilhado:** o vLLM (Apache-2.0) serve endpoints compatíveis com OpenAI como `/v1/chat/completions` com `vllm serve <model>`; um wrapper FastAPI só é necessário para lógica própria.",
          "**Nível 3, serviço de equipe:** várias instâncias do vLLM atrás de um proxy reverso com TLS, autenticação, limites de taxa e métricas do Prometheus em `/metrics`.",
          "**Editor:** o Continue (Apache-2.0) conecta o VS Code ou o JetBrains ao Ollama ou a qualquer endpoint compatível com OpenAI via `config.yaml`.",
          "**Segurança:** uma API ligada a 0.0.0.0 não tem autenticação a menos que você a adicione; coloque autenticação e TLS na frente de qualquer servidor que outras pessoas alcancem. `--api-key` não cobre todos os endpoints (por exemplo `/metrics`).",
          "**Licenças:** licenças de ferramentas e de modelos diferem; a licença comunitária do Llama, por exemplo, não é Apache-2.0. Leia cada model card."
        ]
      },
      "tools": {
        "id": "tools",
        "title": "Quais ferramentas o stack usa e com quais licenças?",
        "content": "Versões e datas são os últimos releases do GitHub em 2026-12-11: [Ollama](https://github.com/ollama/ollama/releases), [vLLM](https://github.com/vllm-project/vllm/releases), [llama.cpp](https://github.com/ggml-org/llama.cpp/releases), [Open WebUI](https://github.com/open-webui/open-webui/releases) e [Continue](https://github.com/continuedev/continue/releases). O repositório do Continue recebeu o último push em 2026-12-09. Nenhuma ferramenta listada passou mais de três meses sem atualização upstream, então não se aplica aviso de obsolescência. A [licença](https://github.com/open-webui/open-webui/blob/main/LICENSE) do Open WebUI é no estilo BSD-3-Clause com uma cláusula que exige manter a marca Open WebUI, com exceções para implantações de até 50 usuários finais em 30 dias corridos, permissão por escrito ou licença enterprise. O `llama-server` do llama.cpp é um runtime alternativo com servidor HTTP compatível com OpenAI.",
        "columns": [
          "Ferramenta",
          "Licença",
          "Última versão",
          "Data da versão"
        ],
        "rows": [
          {
            "Ferramenta": "Ollama",
            "Licença": "MIT",
            "Última versão": "v0.40.22",
            "Data da versão": "2026-12-05"
          },
          {
            "Ferramenta": "vLLM",
            "Licença": "Apache-2.0",
            "Última versão": "v0.35.0",
            "Data da versão": "2026-12-08"
          },
          {
            "Ferramenta": "llama.cpp",
            "Licença": "MIT",
            "Última versão": "v1.1.1",
            "Data da versão": "2026-12-04"
          },
          {
            "Ferramenta": "Open WebUI",
            "Licença": "BSD-3-Clause + branding clause",
            "Última versão": "v0.14.0",
            "Data da versão": "2026-12-07"
          },
          {
            "Ferramenta": "Continue",
            "Licença": "Apache-2.0",
            "Última versão": "v2.0.0-vscode",
            "Data da versão": "2026-06-19"
          },
          {
            "Ferramenta": "FastAPI",
            "Licença": "MIT",
            "Última versão": "0.167.0",
            "Data da versão": "2026-12-10"
          },
          {
            "Ferramenta": "nginx",
            "Licença": "BSD-2-Clause",
            "Última versão": "release-1.31.11",
            "Data da versão": "2026-12-09"
          },
          {
            "Ferramenta": "Prometheus",
            "Licença": "Apache-2.0",
            "Última versão": "v3.17.0",
            "Data da versão": "2026-12-11"
          }
        ],
        "tableFormat": true
      },
      "tier1": {
        "id": "tier1",
        "title": "Nível 1: Ollama em uma máquina",
        "numberedItems": [
          "Instale o Ollama em [ollama.com/download](https://ollama.com/download) e confirme com `ollama --version`.",
          "Escolha na [biblioteca do Ollama](https://ollama.com/library) um modelo que caiba na sua VRAM e execute `ollama run qwen2.5-coder:7b`. A primeira execução baixa os pesos.",
          "Verifique a API com `curl http://localhost:11434/api/tags`. A URL base compatível com OpenAI é `http://localhost:11434/v1`.",
          "Veja o que está carregado e se roda em GPU ou CPU com `ollama ps`."
        ],
        "content": "O comprimento de contexto padrão do Ollama depende da VRAM disponível: 4k tokens abaixo de 24 GiB, 32k a partir de 24 GiB e 256k a partir de 48 GiB ([documentação do Ollama](https://docs.ollama.com/context-length)). Altere com `OLLAMA_CONTEXT_LENGTH` ao iniciar o servidor. O Ollama escuta em localhost por padrão; `OLLAMA_HOST=0.0.0.0` expõe na sua rede uma API sem autenticação."
      },
      "tier2": {
        "id": "tier2",
        "title": "Nível 2: um servidor vLLM para um desenvolvedor ou uma equipe pequena",
        "numberedItems": [
          "Crie um ambiente virtual e instale o vLLM: `python -m venv .venv && source .venv/bin/activate && pip install vllm`.",
          "Defina um token para o servidor: `export TOKEN=\"$(openssl rand -hex 32)\"`.",
          "Inicie o servidor na interface de loopback: `vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`. A licença do modelo consta no model card do Hugging Face.",
          "Liste os modelos: `curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`.",
          "Envie uma requisição de chat: `curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`.",
          "Requisições de chat precisam de um chat template. Se o modelo não trouxer um, passe um com `--chat-template <file>`."
        ],
        "content": "O vLLM já serve endpoints compatíveis com OpenAI, então um wrapper FastAPI só é necessário para lógica própria. A compatibilidade vale para os endpoints suportados (chat completions, completions, embeddings e outros listados na [documentação do vLLM](https://docs.vllm.ai/en/latest/serving/online_serving/)); recursos de cliente além deles podem não funcionar. Antes de instalar, consulte a documentação sobre hardware e versões de Python e CUDA suportados. `--host 127.0.0.1` mantém o servidor local; se você ligar a 0.0.0.0 para outras máquinas, a API fica acessível sem autenticação, a menos que defina `--api-key` e coloque na frente um proxy reverso com TLS. `--api-key` cobre apenas os caminhos sob `/v1`, `/v2`, `/inference` e `/cohere`; `/metrics`, `/health`, `/tokenize` e outros endpoints continuam abertos ([guia de segurança do vLLM](https://docs.vllm.ai/en/latest/usage/security/)), então libere apenas os caminhos de que seus usuários precisam."
      },
      "tier3": {
        "id": "tier3",
        "title": "Nível 3: um serviço compartilhado para uma equipe",
        "numberedItems": [
          "Execute uma instância do vLLM por grupo de GPUs. Para dividir um modelo entre N GPUs, defina `--tensor-parallel-size N`; o vLLM não faz isso automaticamente.",
          "Coloque na frente um proxy reverso como o nginx com TLS, autenticação e limites de taxa por usuário (por exemplo `limit_req`).",
          "Colete o endpoint `/metrics` de cada instância com o Prometheus apenas a partir da rede interna; `--api-key` não o protege.",
          "Ligue as instâncias a interfaces privadas para que só o proxy seja alcançável.",
          "Fixe as versões de ferramentas e modelos e mantenha a anterior disponível para rollback."
        ],
        "content": "A capacidade depende do modelo, da GPU, do comprimento de contexto e da concorrência. Meça no seu hardware com seus próprios prompts antes de prometer um número a uma equipe."
      },
      "ide": {
        "id": "ide",
        "title": "Como conecto o editor?",
        "content": [
          "O Continue é uma extensão de código aberto para VS Code e JetBrains. O `config.yaml` lista modelos e papéis; o formato muda entre versões, consulte [docs.continue.dev](https://docs.continue.dev).",
          "Para um servidor vLLM, adicione um modelo com `provider: openai`, `apiBase: http://127.0.0.1:8000/v1` e o token como `apiKey`. Para outros editores, leia a documentação de cada fornecedor sobre endpoints de modelo personalizados; o suporte varia e algumas requisições podem continuar passando pelos servidores do fornecedor."
        ],
        "numberedItems": [
          "Instale a extensão Continue no marketplace do seu editor.",
          "Abra o `config.yaml` dela e adicione o bloco de modelo abaixo.",
          "Selecione o modelo para chat, edição e autocompletar.",
          "Teste com um prompt curto e observe `ollama ps` ou o log do vLLM para confirmar que a requisição chega."
        ],
        "codeBlock": "name: Local developer stack\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen2.5-Coder 7B (Ollama)\n    provider: ollama\n    model: qwen2.5-coder:7b\n    roles:\n      - chat\n      - edit\n      - autocomplete",
        "codeLanguage": "yaml"
      },
      "monitoring": {
        "id": "monitoring",
        "title": "Como depuro e monitoro o stack?",
        "items": [
          "**Logs:** o vLLM escreve em stdout (carregamento do modelo, erros de memória e CUDA). O local do log do servidor Ollama depende do sistema; veja a [solução de problemas do Ollama](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.md).",
          "**Métricas:** o vLLM expõe métricas do Prometheus em `/metrics`.",
          "**Contagem de tokens:** use o tokenizer do seu modelo; contagens com o tokenizer de outro fornecedor podem diferir.",
          "**Latência:** registre timestamps antes e depois de cada requisição no seu cliente para ver onde o tempo vai."
        ]
      },
      "compliance": {
        "id": "compliance",
        "title": "Um stack local atende às nossas necessidades de conformidade?",
        "items": [
          "Executar um modelo em hardware que você controla significa que prompts e código vão para um servidor que você opera, e não para um fornecedor de modelo separado. Isso pode simplificar uma avaliação de conformidade, mas por si só não atende à LGPD, ao GDPR, à HIPAA, à PIPL nem a outras normas.",
          "Verifique telemetria, verificações de atualização, plugins e recursos do editor que encaminham requisições por um serviço do fornecedor. Veja [Conformidade empresarial com LLMs locais](/pt/local-llms/enterprise-compliance-local-llms) para o que cada marco pede. Não é aconselhamento jurídico."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns de configuração",
        "items": [
          "Compartilhar uma GPU com jogos ou outros processos pesados, o que pode causar erros de memória.",
          "Enviar requisições de cliente sem timeout; defina um (por exemplo `timeout=60` no Python `requests`).",
          "Supor que o vLLM divide um modelo entre várias GPUs sozinho; é preciso `--tensor-parallel-size`.",
          "Ligar um servidor a 0.0.0.0 sem autenticação e TLS.",
          "Supor que o comprimento de contexto padrão do Ollama é fixo; ele depende da VRAM.",
          "Confundir licenças de ferramentas com licenças de modelos; cada modelo tem a sua no model card."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Perguntas Frequentes",
        "faqs": [
          {
            "q": "Devo usar Ollama ou vLLM?",
            "a": "O Ollama serve para uma pessoa em uma máquina. O vLLM serve para um servidor GPU compartilhado chamado por várias pessoas. Ambos oferecem endpoints compatíveis com OpenAI para os tipos de requisição suportados."
          },
          {
            "q": "Preciso do FastAPI na frente do vLLM?",
            "a": "Não. O vLLM serve endpoints compatíveis com OpenAI por conta própria. Adicione um wrapper só para lógica própria."
          },
          {
            "q": "Qual é o comprimento de contexto padrão do Ollama?",
            "a": "Depende da VRAM: 4k tokens abaixo de 24 GiB, 32k a partir de 24 GiB e 256k a partir de 48 GiB, segundo a documentação do Ollama. Altere com OLLAMA_CONTEXT_LENGTH."
          },
          {
            "q": "Posso expor o servidor para minha equipe?",
            "a": "Só atrás de autenticação e TLS, por exemplo com um proxy reverso. Um servidor ligado a 0.0.0.0 não tem autenticação por padrão."
          },
          {
            "q": "Quais licenças essas ferramentas usam?",
            "a": "Ollama e llama.cpp usam MIT; vLLM e Continue usam Apache-2.0; Open WebUI usa uma licença no estilo BSD-3-Clause com cláusula de marca. Os modelos têm licenças próprias."
          },
          {
            "q": "Um stack local deixa o código da nossa empresa em conformidade?",
            "a": "Por si só, não. Ele pode tirar do caminho um fornecedor de modelo separado, mas base legal, segurança e documentação continuam valendo. Veja nossa página de conformidade; não é aconselhamento jurídico."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Best AI Coding Assistant for Local LLM](/pt/local-llms/best-ai-coding-assistant-local-llm)",
          "[OpenAI-Compatible API with Local LLMs](/pt/local-llms/local-llm-openai-compatible-api)",
          "[Ollama installation and setup guide](/pt/local-llms/how-to-install-ollama)",
          "[Local LLMs with VS Code & Cursor](/pt/local-llms/local-llms-with-vscode-cursor)",
          "[Fine-Tuning Local LLMs with LoRA](/pt/local-llms/fine-tuning-local-llms-lora)",
          "[Headless Local LLMs: Running Models Without a UI (2026)](/pt/local-llms/headless-local-llms) -- headless local LLM deployment",
          "[Xinference: Run Llama, Qwen & ChatGLM Locally](/pt/local-llms/xinference-llama-qwen-chatglm-mistral) -- Deploy open-source models via Xinference."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Ollama releases](https://github.com/ollama/ollama/releases)",
          "[Ollama context length](https://docs.ollama.com/context-length)",
          "[vLLM OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/)",
          "[vLLM releases](https://github.com/vllm-project/vllm/releases)",
          "[llama.cpp releases](https://github.com/ggml-org/llama.cpp/releases)",
          "[Open WebUI licence](https://github.com/open-webui/open-webui/blob/main/LICENSE)",
          "[Continue documentation](https://docs.continue.dev)",
          "[Continue repository](https://github.com/continuedev/continue)",
          "[vLLM security guide](https://docs.vllm.ai/en/latest/usage/security/)",
          "[FastAPI releases](https://github.com/fastapi/fastapi/releases)",
          "[nginx releases](https://github.com/nginx/nginx/releases)",
          "[Prometheus releases](https://github.com/prometheus/prometheus/releases)"
        ]
      }
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Stack de desenvolvimento com LLM local",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Nível 1: Ollama em uma máquina",
          "description": "O Ollama serve um modelo e uma API em localhost."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Nível 2: servidor vLLM",
          "description": "O vLLM serve endpoints compatíveis com OpenAI em hardware GPU."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Nível 3: serviço compartilhado de equipe",
          "description": "Proxy reverso, autenticação e métricas transformam o vLLM em um serviço de equipe."
        }
      ]
    },
    "twitterDescription": "Um stack local de LLM em três níveis: Ollama para uma máquina, vLLM para um servidor compartilhado e Continue no editor. Versões, licenças e passos.",
    "dateModified": "2026-12-11",
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Devo usar Ollama ou vLLM?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O Ollama serve para uma pessoa em uma máquina. O vLLM serve para um servidor GPU compartilhado chamado por várias pessoas. Ambos oferecem endpoints compatíveis com OpenAI para os tipos de requisição suportados."
          }
        },
        {
          "@type": "Question",
          "name": "Preciso do FastAPI na frente do vLLM?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não. O vLLM serve endpoints compatíveis com OpenAI por conta própria. Adicione um wrapper só para lógica própria."
          }
        },
        {
          "@type": "Question",
          "name": "Qual é o comprimento de contexto padrão do Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depende da VRAM: 4k tokens abaixo de 24 GiB, 32k a partir de 24 GiB e 256k a partir de 48 GiB, segundo a documentação do Ollama. Altere com OLLAMA_CONTEXT_LENGTH."
          }
        },
        {
          "@type": "Question",
          "name": "Posso expor o servidor para minha equipe?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Só atrás de autenticação e TLS, por exemplo com um proxy reverso. Um servidor ligado a 0.0.0.0 não tem autenticação por padrão."
          }
        },
        {
          "@type": "Question",
          "name": "Quais licenças essas ferramentas usam?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama e llama.cpp usam MIT; vLLM e Continue usam Apache-2.0; Open WebUI usa uma licença no estilo BSD-3-Clause com cláusula de marca. Os modelos têm licenças próprias."
          }
        },
        {
          "@type": "Question",
          "name": "Um stack local deixa o código da nossa empresa em conformidade?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Por si só, não. Ele pode tirar do caminho um fornecedor de modelo separado, mas base legal, segurança e documentação continuam valendo. Veja nossa página de conformidade; não é aconselhamento jurídico."
          }
        }
      ]
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Stack de desenvolvimento com LLM local",
      "totalTime": "PT120M",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Nível 1: Ollama em uma máquina",
          "text": "Instale o Ollama em [ollama.com/download](https://ollama.com/download) e confirme com `ollama --version`. Escolha na [biblioteca do Ollama](https://ollama.com/library) um modelo que caiba na sua VRAM e execute `ollama run qwen2.5-coder:7b`. A primeira execução baixa os pesos. Verifique a API com `curl http://localhost:11434/api/tags`. A URL base compatível com OpenAI é `http://localhost:11434/v1`. Veja o que está carregado e se roda em GPU ou CPU com `ollama ps`."
        },
        {
          "@type": "HowToStep",
          "name": "Nível 2: um servidor vLLM para um desenvolvedor ou uma equipe pequena",
          "text": "Crie um ambiente virtual e instale o vLLM: `python -m venv .venv && source .venv/bin/activate && pip install vllm`. Defina um token para o servidor: `export TOKEN=\"$(openssl rand -hex 32)\"`. Inicie o servidor na interface de loopback: `vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`. A licença do modelo consta no model card do Hugging Face. Liste os modelos: `curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`. Envie uma requisição de chat: `curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`. Requisições de chat precisam de um chat template. Se o modelo não trouxer um, passe um com `--chat-template <file>`."
        },
        {
          "@type": "HowToStep",
          "name": "Nível 3: um serviço compartilhado para uma equipe",
          "text": "Execute uma instância do vLLM por grupo de GPUs. Para dividir um modelo entre N GPUs, defina `--tensor-parallel-size N`; o vLLM não faz isso automaticamente. Coloque na frente um proxy reverso como o nginx com TLS, autenticação e limites de taxa por usuário (por exemplo `limit_req`). Colete o endpoint `/metrics` de cada instância com o Prometheus apenas a partir da rede interna; `--api-key` não o protege. Ligue as instâncias a interfaces privadas para que só o proxy seja alcançável. Fixe as versões de ferramentas e modelos e mantenha a anterior disponível para rollback."
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "theme": "Tools & Oberflächen",
    "title": "Local-LLM-Entwicklerstack: Ollama, vLLM, llama.cpp und Continue",
    "heroImage": "/images/local-llm-developer-stack-overview-hero-de.webp",
    "seoTitle": "Local-LLM-Entwicklerstack",
    "intro": "Ein lokaler LLM-Entwicklerstack hat drei Schichten: eine Laufzeit, die ein Modell auf Ihrer Hardware bereitstellt, eine API, die Ihre Werkzeuge aufrufen, und eine Editor-Anbindung. Diese Seite führt durch drei Setups vom einzelnen Laptop bis zum gemeinsamen GPU-Server, mit den jeweils genutzten Werkzeugen, Lizenzen und aktuellen Releases.",
    "metaDescription": "Ein Local-LLM-Entwicklerstack in drei Stufen: Ollama für einen Rechner, vLLM für einen gemeinsamen Server, dazu Continue im Editor. Versionen, Lizenzen, Setup.",
    "twitterDescription": "Ein Local-LLM-Entwicklerstack in drei Stufen: Ollama für einen Rechner, vLLM für einen gemeinsamen Server, dazu Continue im Editor. Versionen, Lizenzen, Setup.",
    "publishDate": "2026-04-05",
    "readTime": "10 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "primaryTerm": "Developer Stack",
    "toc": [
      {
        "label": "Zusammenfassung",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Werkzeuge und Lizenzen",
        "anchor": "#tools"
      },
      {
        "label": "Stufe 1: Ollama",
        "anchor": "#tier1"
      },
      {
        "label": "Stufe 2: vLLM-Server",
        "anchor": "#tier2"
      },
      {
        "label": "Stufe 3: Team-Dienst",
        "anchor": "#tier3"
      },
      {
        "label": "Editor-Anbindung",
        "anchor": "#ide"
      },
      {
        "label": "Debugging und Monitoring",
        "anchor": "#monitoring"
      },
      {
        "label": "Compliance",
        "anchor": "#compliance"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Häufig gestellte Fragen",
        "anchor": "#faq"
      },
      {
        "label": "Weiterführende Lektüre",
        "anchor": "#related-reading"
      },
      {
        "label": "Quellen",
        "anchor": "#sources"
      }
    ],
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Local-LLM-Entwicklerstack",
      "description": "Ein Local-LLM-Entwicklerstack in drei Stufen: Ollama für einen Rechner, vLLM für einen gemeinsamen Server, dazu Continue im Editor. Versionen, Lizenzen, Setup.",
      "url": "https://www.promptquorum.com/de/local-llms/local-llm-developer-stack",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "vLLM"
        },
        {
          "@type": "SoftwareApplication",
          "name": "FastAPI"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue.dev"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Local-LLM-Entwicklerstack",
      "totalTime": "PT120M",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Stufe 1: Ollama auf einem Rechner",
          "text": "Installieren Sie Ollama von [ollama.com/download](https://ollama.com/download) und prüfen Sie mit `ollama --version`. Wählen Sie ein zu Ihrem VRAM passendes Modell aus der [Ollama-Bibliothek](https://ollama.com/library) und führen Sie `ollama run qwen2.5-coder:7b` aus. Beim ersten Lauf werden die Gewichte geladen. Prüfen Sie die API mit `curl http://localhost:11434/api/tags`. Die OpenAI-kompatible Basis-URL lautet `http://localhost:11434/v1`. Sehen Sie mit `ollama ps`, was geladen ist und ob es auf GPU oder CPU läuft."
        },
        {
          "@type": "HowToStep",
          "name": "Stufe 2: ein vLLM-Server für einen Entwickler oder ein kleines Team",
          "text": "Erstellen Sie eine virtuelle Umgebung und installieren Sie vLLM: `python -m venv .venv && source .venv/bin/activate && pip install vllm`. Definieren Sie ein Token für den Server: `export TOKEN=\"$(openssl rand -hex 32)\"`. Starten Sie den Server auf der Loopback-Schnittstelle: `vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`. Die Lizenz des Modells steht auf seiner Hugging-Face-Model-Card. Modelle auflisten: `curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`. Chat-Anfrage senden: `curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`. Chat-Anfragen brauchen ein Chat-Template. Liefert ein Modell keines mit, übergeben Sie eines mit `--chat-template <file>`."
        },
        {
          "@type": "HowToStep",
          "name": "Stufe 3: ein gemeinsamer Dienst für ein Team",
          "text": "Betreiben Sie eine vLLM-Instanz je GPU-Gruppe. Um ein Modell auf N GPUs zu verteilen, setzen Sie `--tensor-parallel-size N`; vLLM tut das nicht automatisch. Stellen Sie einen Reverse Proxy wie nginx davor, mit TLS, Authentifizierung und Rate Limits je Nutzer (zum Beispiel `limit_req`). Lesen Sie den Endpunkt `/metrics` jeder Instanz mit Prometheus nur aus dem internen Netz aus; `--api-key` schützt ihn nicht. Binden Sie die Instanzen an private Schnittstellen, sodass nur der Proxy erreichbar ist. Fixieren Sie Versionen von Werkzeugen und Modellen und halten Sie die vorherige Version für ein Rollback bereit."
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Ollama oder vLLM?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama passt für eine Person auf einem Rechner. vLLM passt für einen gemeinsamen GPU-Server, den mehrere Personen aufrufen. Beide bieten OpenAI-kompatible Endpunkte für die unterstützten Anfragetypen."
          }
        },
        {
          "@type": "Question",
          "name": "Brauche ich FastAPI vor vLLM?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nein. vLLM stellt OpenAI-kompatible Endpunkte selbst bereit. Ein Wrapper ist nur für eigene Logik nötig."
          }
        },
        {
          "@type": "Question",
          "name": "Wie lang ist der Standardkontext von Ollama?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Das hängt vom VRAM ab: laut Ollama-Dokumentation 4k Token unter 24 GiB, 32k ab 24 GiB und 256k ab 48 GiB. Ändern Sie ihn mit OLLAMA_CONTEXT_LENGTH."
          }
        },
        {
          "@type": "Question",
          "name": "Kann ich den Server für mein Team öffnen?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nur hinter Authentifizierung und TLS, zum Beispiel über einen Reverse Proxy. Ein an 0.0.0.0 gebundener Server hat standardmäßig keine Authentifizierung."
          }
        },
        {
          "@type": "Question",
          "name": "Welche Lizenzen haben diese Werkzeuge?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama und llama.cpp nutzen MIT; vLLM und Continue Apache-2.0; Open WebUI eine BSD-3-Clause-artige Lizenz mit Branding-Klausel. Modelle haben eigene Lizenzen."
          }
        },
        {
          "@type": "Question",
          "name": "Macht ein lokaler Stack unseren Firmencode konform?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nicht von selbst. Er kann einen separaten Modellanbieter aus dem Weg nehmen, aber Rechtsgrundlage, Sicherheit und Dokumentation gelten weiter. Siehe unsere Compliance-Seite; keine Rechtsberatung."
          }
        }
      ]
    },
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Ein lokaler Entwicklerstack beginnt meist mit Ollama auf einem Rechner, wechselt zu vLLM, wenn ein Team einen gemeinsamen OpenAI-kompatiblen Server braucht, und bindet den Editor über eine Erweiterung wie Continue an."
          },
          {
            "type": "plain-terms",
            "text": "Wählen Sie ein Programm, das das Modell ausführt (Ollama für eine Person, vLLM für einen Team-Server), richten Sie Ihre Editor-Erweiterung auf dessen lokale Adresse und halten Sie den Server privat, solange Sie keine Authentifizierung ergänzen."
          }
        ],
        "items": [
          "**Stufe 1, ein Rechner:** Ollama (MIT-Lizenz) führt ein Modell mit `ollama run <model>` aus und stellt eine API unter `http://localhost:11434` bereit.",
          "**Stufe 2, gemeinsamer Server:** vLLM (Apache-2.0) stellt mit `vllm serve <model>` OpenAI-kompatible Endpunkte wie `/v1/chat/completions` bereit; ein FastAPI-Wrapper ist nur für eigene Logik nötig.",
          "**Stufe 3, Team-Dienst:** mehrere vLLM-Instanzen hinter einem Reverse Proxy mit TLS, Authentifizierung, Rate Limits und Prometheus-Metriken unter `/metrics`.",
          "**Editor:** Continue (Apache-2.0) verbindet VS Code oder JetBrains über `config.yaml` mit Ollama oder jedem OpenAI-kompatiblen Endpunkt.",
          "**Sicherheit:** Eine an 0.0.0.0 gebundene API hat keine Authentifizierung, sofern Sie keine ergänzen; setzen Sie Authentifizierung und TLS vor jeden Server, den andere erreichen. `--api-key` deckt nicht jeden Endpunkt ab (zum Beispiel `/metrics`).",
          "**Lizenzen:** Lizenzen der Werkzeuge und der Modelle unterscheiden sich; die Llama Community License ist zum Beispiel nicht Apache-2.0. Lesen Sie jede Model Card."
        ]
      },
      "tools": {
        "id": "tools",
        "title": "Welche Werkzeuge nutzt der Stack und unter welchen Lizenzen?",
        "content": "Versionen und Daten sind die jeweils neuesten GitHub-Releases am 2026-12-11: [Ollama](https://github.com/ollama/ollama/releases), [vLLM](https://github.com/vllm-project/vllm/releases), [llama.cpp](https://github.com/ggml-org/llama.cpp/releases), [Open WebUI](https://github.com/open-webui/open-webui/releases) und [Continue](https://github.com/continuedev/continue/releases). Im Repository von Continue gab es den letzten Push am 2026-12-09. Bei keinem aufgeführten Werkzeug liegt das letzte Upstream-Update mehr als drei Monate zurück, daher gilt keine Veraltet-Warnung. Die [Lizenz](https://github.com/open-webui/open-webui/blob/main/LICENSE) von Open WebUI ist BSD-3-Clause-artig mit einer Klausel, die das Beibehalten des Open-WebUI-Brandings verlangt; Ausnahmen gelten für Einsätze mit höchstens 50 Endnutzern in 30 Tagen, bei schriftlicher Erlaubnis oder mit Enterprise-Lizenz. `llama-server` von llama.cpp ist eine alternative Laufzeit mit OpenAI-kompatiblem HTTP-Server.",
        "columns": [
          "Werkzeug",
          "Lizenz",
          "Letzte Version",
          "Release-Datum"
        ],
        "rows": [
          {
            "Werkzeug": "Ollama",
            "Lizenz": "MIT",
            "Letzte Version": "v0.40.22",
            "Release-Datum": "2026-12-05"
          },
          {
            "Werkzeug": "vLLM",
            "Lizenz": "Apache-2.0",
            "Letzte Version": "v0.35.0",
            "Release-Datum": "2026-12-08"
          },
          {
            "Werkzeug": "llama.cpp",
            "Lizenz": "MIT",
            "Letzte Version": "v1.1.1",
            "Release-Datum": "2026-12-04"
          },
          {
            "Werkzeug": "Open WebUI",
            "Lizenz": "BSD-3-Clause + branding clause",
            "Letzte Version": "v0.14.0",
            "Release-Datum": "2026-12-07"
          },
          {
            "Werkzeug": "Continue",
            "Lizenz": "Apache-2.0",
            "Letzte Version": "v2.0.0-vscode",
            "Release-Datum": "2026-06-19"
          },
          {
            "Werkzeug": "FastAPI",
            "Lizenz": "MIT",
            "Letzte Version": "0.167.0",
            "Release-Datum": "2026-12-10"
          },
          {
            "Werkzeug": "nginx",
            "Lizenz": "BSD-2-Clause",
            "Letzte Version": "release-1.31.11",
            "Release-Datum": "2026-12-09"
          },
          {
            "Werkzeug": "Prometheus",
            "Lizenz": "Apache-2.0",
            "Letzte Version": "v3.17.0",
            "Release-Datum": "2026-12-11"
          }
        ],
        "tableFormat": true
      },
      "tier1": {
        "id": "tier1",
        "title": "Stufe 1: Ollama auf einem Rechner",
        "numberedItems": [
          "Installieren Sie Ollama von [ollama.com/download](https://ollama.com/download) und prüfen Sie mit `ollama --version`.",
          "Wählen Sie ein zu Ihrem VRAM passendes Modell aus der [Ollama-Bibliothek](https://ollama.com/library) und führen Sie `ollama run qwen2.5-coder:7b` aus. Beim ersten Lauf werden die Gewichte geladen.",
          "Prüfen Sie die API mit `curl http://localhost:11434/api/tags`. Die OpenAI-kompatible Basis-URL lautet `http://localhost:11434/v1`.",
          "Sehen Sie mit `ollama ps`, was geladen ist und ob es auf GPU oder CPU läuft."
        ],
        "content": "Die Standard-Kontextlänge von Ollama hängt vom verfügbaren VRAM ab: 4k Token unter 24 GiB, 32k ab 24 GiB und 256k ab 48 GiB ([Ollama-Dokumentation](https://docs.ollama.com/context-length)). Ändern Sie sie beim Start des Servers mit `OLLAMA_CONTEXT_LENGTH`. Ollama lauscht standardmäßig auf localhost; mit `OLLAMA_HOST=0.0.0.0` machen Sie eine API ohne Authentifizierung im Netzwerk erreichbar."
      },
      "tier2": {
        "id": "tier2",
        "title": "Stufe 2: ein vLLM-Server für einen Entwickler oder ein kleines Team",
        "numberedItems": [
          "Erstellen Sie eine virtuelle Umgebung und installieren Sie vLLM: `python -m venv .venv && source .venv/bin/activate && pip install vllm`.",
          "Definieren Sie ein Token für den Server: `export TOKEN=\"$(openssl rand -hex 32)\"`.",
          "Starten Sie den Server auf der Loopback-Schnittstelle: `vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`. Die Lizenz des Modells steht auf seiner Hugging-Face-Model-Card.",
          "Modelle auflisten: `curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`.",
          "Chat-Anfrage senden: `curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`.",
          "Chat-Anfragen brauchen ein Chat-Template. Liefert ein Modell keines mit, übergeben Sie eines mit `--chat-template <file>`."
        ],
        "content": "vLLM stellt OpenAI-kompatible Endpunkte bereits selbst bereit, ein FastAPI-Wrapper ist nur für eigene Logik nötig. Die Kompatibilität gilt für die unterstützten Endpunkte (Chat Completions, Completions, Embeddings und weitere laut [vLLM-Dokumentation](https://docs.vllm.ai/en/latest/serving/online_serving/)); Client-Funktionen darüber hinaus funktionieren möglicherweise nicht. Prüfen Sie vor der Installation in der Dokumentation unterstützte Hardware sowie Python- und CUDA-Versionen. Mit `--host 127.0.0.1` bleibt der Server lokal; binden Sie für andere Rechner an 0.0.0.0, ist die API ohne Authentifizierung erreichbar, sofern Sie nicht `--api-key` setzen und einen Reverse Proxy mit TLS davorstellen. `--api-key` deckt nur Pfade unter `/v1`, `/v2`, `/inference` und `/cohere` ab; `/metrics`, `/health`, `/tokenize` und weitere Endpunkte bleiben offen ([vLLM-Sicherheitsleitfaden](https://docs.vllm.ai/en/latest/usage/security/)), geben Sie daher nur die Pfade frei, die Ihre Nutzer brauchen."
      },
      "tier3": {
        "id": "tier3",
        "title": "Stufe 3: ein gemeinsamer Dienst für ein Team",
        "numberedItems": [
          "Betreiben Sie eine vLLM-Instanz je GPU-Gruppe. Um ein Modell auf N GPUs zu verteilen, setzen Sie `--tensor-parallel-size N`; vLLM tut das nicht automatisch.",
          "Stellen Sie einen Reverse Proxy wie nginx davor, mit TLS, Authentifizierung und Rate Limits je Nutzer (zum Beispiel `limit_req`).",
          "Lesen Sie den Endpunkt `/metrics` jeder Instanz mit Prometheus nur aus dem internen Netz aus; `--api-key` schützt ihn nicht.",
          "Binden Sie die Instanzen an private Schnittstellen, sodass nur der Proxy erreichbar ist.",
          "Fixieren Sie Versionen von Werkzeugen und Modellen und halten Sie die vorherige Version für ein Rollback bereit."
        ],
        "content": "Die Kapazität hängt von Modell, GPU, Kontextlänge und Parallelität ab. Messen Sie sie mit eigener Hardware und eigenen Prompts, bevor Sie einem Team eine Zahl zusagen."
      },
      "ide": {
        "id": "ide",
        "title": "Wie binde ich den Editor an?",
        "content": [
          "Continue ist eine Open-Source-Erweiterung für VS Code und JetBrains. Ihre `config.yaml` listet Modelle und Rollen; das Format ändert sich zwischen Versionen, prüfen Sie [docs.continue.dev](https://docs.continue.dev).",
          "Für einen vLLM-Server fügen Sie ein Modell mit `provider: openai`, `apiBase: http://127.0.0.1:8000/v1` und dem Token als `apiKey` hinzu. Für andere Editoren lesen Sie die Dokumentation des Anbieters zu eigenen Modell-Endpunkten; die Unterstützung unterscheidet sich, und manche Anfragen laufen womöglich weiter über Server des Anbieters."
        ],
        "numberedItems": [
          "Installieren Sie die Continue-Erweiterung aus dem Marketplace Ihres Editors.",
          "Öffnen Sie deren `config.yaml` und fügen Sie den Modellblock unten hinzu.",
          "Wählen Sie das Modell für Chat, Bearbeiten und Autovervollständigung.",
          "Testen Sie mit einem kurzen Prompt und prüfen Sie über `ollama ps` oder das vLLM-Log, dass die Anfrage ankommt."
        ],
        "codeBlock": "name: Local developer stack\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen2.5-Coder 7B (Ollama)\n    provider: ollama\n    model: qwen2.5-coder:7b\n    roles:\n      - chat\n      - edit\n      - autocomplete",
        "codeLanguage": "yaml"
      },
      "monitoring": {
        "id": "monitoring",
        "title": "Wie debugge und überwache ich den Stack?",
        "items": [
          "**Logs:** vLLM schreibt auf stdout (Modellladen, Speicher- und CUDA-Fehler). Der Speicherort des Ollama-Server-Logs hängt vom Betriebssystem ab; siehe die [Ollama-Fehlerbehebung](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.md).",
          "**Metriken:** vLLM stellt Prometheus-Metriken unter `/metrics` bereit.",
          "**Token-Zählung:** Nutzen Sie den zu Ihrem Modell gehörenden Tokenizer; Zählungen mit dem Tokenizer eines anderen Anbieters können abweichen.",
          "**Latenz:** Protokollieren Sie in Ihrem Client Zeitstempel vor und nach jeder Anfrage, um zu sehen, wo die Zeit bleibt."
        ]
      },
      "compliance": {
        "id": "compliance",
        "title": "Erfüllt ein lokaler Stack unsere Compliance-Anforderungen?",
        "items": [
          "Läuft ein Modell auf Hardware, die Sie kontrollieren, gehen Prompts und Code an einen von Ihnen betriebenen Server statt an einen separaten Modellanbieter. Das kann eine Compliance-Bewertung vereinfachen, erfüllt aber nicht von selbst DSGVO, HIPAA, PIPL oder andere Regeln.",
          "Prüfen Sie Telemetrie, Update-Prüfungen, Plugins und Editor-Funktionen, die Anfragen über einen Anbieterdienst leiten. Was die einzelnen Rahmen verlangen, steht in [Enterprise Compliance für lokale LLMs](/de/local-llms/enterprise-compliance-local-llms). Keine Rechtsberatung."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Einrichtungsfehler",
        "items": [
          "Eine GPU mit Spielen oder anderen schweren Prozessen teilen, was zu Speicherfehlern führen kann.",
          "Client-Anfragen ohne Timeout senden; setzen Sie eines (zum Beispiel `timeout=60` bei Python `requests`).",
          "Annehmen, dass vLLM ein Modell von selbst auf mehrere GPUs verteilt; dafür ist `--tensor-parallel-size` nötig.",
          "Einen Server ohne Authentifizierung und TLS an 0.0.0.0 binden.",
          "Annehmen, dass die Standard-Kontextlänge von Ollama fest ist; sie hängt vom VRAM ab.",
          "Werkzeuglizenzen mit Modelllizenzen verwechseln; jedes Modell hat auf seiner Model Card eine eigene Lizenz."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ollama oder vLLM?",
            "a": "Ollama passt für eine Person auf einem Rechner. vLLM passt für einen gemeinsamen GPU-Server, den mehrere Personen aufrufen. Beide bieten OpenAI-kompatible Endpunkte für die unterstützten Anfragetypen."
          },
          {
            "q": "Brauche ich FastAPI vor vLLM?",
            "a": "Nein. vLLM stellt OpenAI-kompatible Endpunkte selbst bereit. Ein Wrapper ist nur für eigene Logik nötig."
          },
          {
            "q": "Wie lang ist der Standardkontext von Ollama?",
            "a": "Das hängt vom VRAM ab: laut Ollama-Dokumentation 4k Token unter 24 GiB, 32k ab 24 GiB und 256k ab 48 GiB. Ändern Sie ihn mit OLLAMA_CONTEXT_LENGTH."
          },
          {
            "q": "Kann ich den Server für mein Team öffnen?",
            "a": "Nur hinter Authentifizierung und TLS, zum Beispiel über einen Reverse Proxy. Ein an 0.0.0.0 gebundener Server hat standardmäßig keine Authentifizierung."
          },
          {
            "q": "Welche Lizenzen haben diese Werkzeuge?",
            "a": "Ollama und llama.cpp nutzen MIT; vLLM und Continue Apache-2.0; Open WebUI eine BSD-3-Clause-artige Lizenz mit Branding-Klausel. Modelle haben eigene Lizenzen."
          },
          {
            "q": "Macht ein lokaler Stack unseren Firmencode konform?",
            "a": "Nicht von selbst. Er kann einen separaten Modellanbieter aus dem Weg nehmen, aber Rechtsgrundlage, Sicherheit und Dokumentation gelten weiter. Siehe unsere Compliance-Seite; keine Rechtsberatung."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Lektüre",
        "items": [
          "[Beste KI-Coding-Assistenten für lokale LLM](/de/local-llms/best-ai-coding-assistant-local-llm)",
          "[OpenAI-kompatible API mit lokalen LLMs](/de/local-llms/local-llm-openai-compatible-api)",
          "[Ollama-Installations- und Einrichtungsanleitung](/de/local-llms/how-to-install-ollama)",
          "[Lokale LLMs mit VS Code & Cursor](/de/local-llms/local-llms-with-vscode-cursor)",
          "[Fine-Tuning lokaler LLMs mit LoRA](/de/local-llms/fine-tuning-local-llms-lora)",
          "[Headless Local LLMs: Modelle ohne Benutzeroberfläche ausführen (2026)](/de/local-llms/headless-local-llms) -- Headless lokale LLM Bereitstellung",
          "[Xinference: Llama, Qwen & ChatGLM Lokal Ausführen](/de/local-llms/xinference-llama-qwen-chatglm-mistral) -- Open-Source-Modelle mit Xinference bereitstellen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Ollama releases](https://github.com/ollama/ollama/releases)",
          "[Ollama context length](https://docs.ollama.com/context-length)",
          "[vLLM OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/)",
          "[vLLM releases](https://github.com/vllm-project/vllm/releases)",
          "[llama.cpp releases](https://github.com/ggml-org/llama.cpp/releases)",
          "[Open WebUI licence](https://github.com/open-webui/open-webui/blob/main/LICENSE)",
          "[Continue documentation](https://docs.continue.dev)",
          "[Continue repository](https://github.com/continuedev/continue)",
          "[vLLM security guide](https://docs.vllm.ai/en/latest/usage/security/)",
          "[FastAPI releases](https://github.com/fastapi/fastapi/releases)",
          "[nginx releases](https://github.com/nginx/nginx/releases)",
          "[Prometheus releases](https://github.com/prometheus/prometheus/releases)"
        ]
      }
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Local-LLM-Entwicklerstack",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Stufe 1: Ollama auf einem Rechner",
          "description": "Ollama stellt Modell und API auf localhost bereit."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Stufe 2: vLLM-Server",
          "description": "vLLM stellt OpenAI-kompatible Endpunkte auf GPU-Hardware bereit."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Stufe 3: gemeinsamer Team-Dienst",
          "description": "Reverse Proxy, Authentifizierung und Metriken machen aus vLLM einen Team-Dienst."
        }
      ]
    },
    "leadAnswerBlock": "**Beginnen Sie mit Ollama auf einem Rechner; wechseln Sie zu vLLM, wenn mehrere Entwickler einen gemeinsamen OpenAI-kompatiblen Server auf GPU-Hardware brauchen; binden Sie den Editor über eine Erweiterung wie Continue an. Lizenz des Werkzeugs und Lizenz des Modells sind getrennt, prüfen Sie beide.**",
    "dateModified": "2026-12-11",
    "freshness_tier": "semi_annual"
  },
  "fr": {
    "designSkin": "hub",
    "theme": "Outils & Interfaces",
    "title": "Pile de développement LLM locale : Ollama, vLLM, llama.cpp et Continue",
    "heroImage": "/images/local-llm-developer-stack-overview-hero-fr.webp",
    "seoTitle": "Pile de développement LLM locale",
    "intro": "Une pile de développement LLM locale comporte trois couches : un runtime qui sert un modèle sur votre matériel, une API appelée par vos outils et une intégration à l'éditeur. Cette page présente trois configurations, du portable au serveur GPU partagé, avec les outils, licences et dernières versions de chacune.",
    "metaDescription": "Une pile LLM locale en trois niveaux : Ollama pour une machine, vLLM pour un serveur partagé, Continue dans l'éditeur. Versions, licences, installation.",
    "twitterDescription": "Une pile LLM locale en trois niveaux : Ollama pour une machine, vLLM pour un serveur partagé, Continue dans l'éditeur. Versions, licences, installation.",
    "publishDate": "2026-04-05",
    "readTime": "10 min de lecture",
    "educationalLevel": "Advanced",
    "primaryTerm": "Developer Stack",
    "toc": [
      {
        "label": "Points clés",
        "anchor": "#key-takeaways"
      },
      {
        "label": "Outils et licences",
        "anchor": "#tools"
      },
      {
        "label": "Niveau 1 : Ollama",
        "anchor": "#tier1"
      },
      {
        "label": "Niveau 2 : serveur vLLM",
        "anchor": "#tier2"
      },
      {
        "label": "Niveau 3 : service d'équipe",
        "anchor": "#tier3"
      },
      {
        "label": "Intégration à l'éditeur",
        "anchor": "#ide"
      },
      {
        "label": "Débogage et surveillance",
        "anchor": "#monitoring"
      },
      {
        "label": "Conformité",
        "anchor": "#compliance"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "#common-mistakes"
      },
      {
        "label": "Questions fréquemment posées",
        "anchor": "#faq"
      },
      {
        "label": "Lectures associées",
        "anchor": "#related-reading"
      },
      {
        "label": "Sources",
        "anchor": "#sources"
      }
    ],
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Pile de développement LLM locale",
      "description": "Une pile LLM locale en trois niveaux : Ollama pour une machine, vLLM pour un serveur partagé, Continue dans l'éditeur. Versions, licences, installation.",
      "url": "https://www.promptquorum.com/fr/local-llms/local-llm-developer-stack",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "vLLM"
        },
        {
          "@type": "SoftwareApplication",
          "name": "FastAPI"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue.dev"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "Pile de développement LLM locale",
      "totalTime": "PT120M",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Niveau 1 : Ollama sur une machine",
          "text": "Installez Ollama depuis [ollama.com/download](https://ollama.com/download) et vérifiez avec `ollama --version`. Choisissez dans la [bibliothèque Ollama](https://ollama.com/library) un modèle adapté à votre VRAM, puis lancez `ollama run qwen2.5-coder:7b`. Le premier lancement télécharge les poids. Vérifiez l'API avec `curl http://localhost:11434/api/tags`. L'URL de base compatible OpenAI est `http://localhost:11434/v1`. Voyez ce qui est chargé et s'il tourne sur GPU ou CPU avec `ollama ps`."
        },
        {
          "@type": "HowToStep",
          "name": "Niveau 2 : un serveur vLLM pour un développeur ou une petite équipe",
          "text": "Créez un environnement virtuel et installez vLLM : `python -m venv .venv && source .venv/bin/activate && pip install vllm`. Définissez un jeton pour le serveur : `export TOKEN=\"$(openssl rand -hex 32)\"`. Démarrez le serveur sur l'interface loopback : `vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`. La licence du modèle figure sur sa fiche Hugging Face. Listez les modèles : `curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`. Envoyez une requête de chat : `curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`. Les requêtes de chat exigent un modèle de chat (chat template). Si un modèle n'en fournit pas, passez-en un avec `--chat-template <file>`."
        },
        {
          "@type": "HowToStep",
          "name": "Niveau 3 : un service partagé pour une équipe",
          "text": "Exécutez une instance vLLM par groupe de GPU. Pour répartir un modèle sur N GPU, définissez `--tensor-parallel-size N` ; vLLM ne le fait pas automatiquement. Placez devant un reverse proxy comme nginx avec TLS, authentification et limites de débit par utilisateur (par exemple `limit_req`). Collectez le point `/metrics` de chaque instance avec Prometheus depuis le réseau interne uniquement ; `--api-key` ne le protège pas. Liez les instances à des interfaces privées pour que seul le proxy soit accessible. Figez les versions des outils et des modèles et gardez la version précédente pour un retour arrière."
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Faut-il choisir Ollama ou vLLM ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama convient à une personne sur une machine. vLLM convient à un serveur GPU partagé appelé par plusieurs personnes. Les deux offrent des points d'accès compatibles OpenAI pour les types de requêtes pris en charge."
          }
        },
        {
          "@type": "Question",
          "name": "Faut-il FastAPI devant vLLM ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Non. vLLM sert lui-même des points d'accès compatibles OpenAI. N'ajoutez un wrapper que pour une logique spécifique."
          }
        },
        {
          "@type": "Question",
          "name": "Quelle est la longueur de contexte par défaut d'Ollama ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Elle dépend de la VRAM : 4k tokens sous 24 GiB, 32k à partir de 24 GiB et 256k à partir de 48 GiB selon la documentation Ollama. Modifiez-la avec OLLAMA_CONTEXT_LENGTH."
          }
        },
        {
          "@type": "Question",
          "name": "Puis-je exposer le serveur à mon équipe ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Seulement derrière authentification et TLS, par exemple un reverse proxy. Un serveur lié à 0.0.0.0 n'a pas d'authentification par défaut."
          }
        },
        {
          "@type": "Question",
          "name": "Quelles licences ces outils utilisent-ils ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama et llama.cpp utilisent MIT ; vLLM et Continue Apache-2.0 ; Open WebUI une licence de type BSD-3-Clause avec clause de marque. Les modèles ont leurs propres licences."
          }
        },
        {
          "@type": "Question",
          "name": "Une pile locale rend-elle notre code d'entreprise conforme ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Pas à elle seule. Elle peut retirer un fournisseur de modèle distinct du chemin, mais base légale, sécurité et documentation restent applicables. Voir notre page conformité ; pas un avis juridique."
          }
        }
      ]
    },
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Une pile locale commence généralement par Ollama sur une machine, passe à vLLM quand une équipe a besoin d'un serveur compatible OpenAI partagé, et se connecte à l'éditeur via une extension comme Continue."
          },
          {
            "type": "plain-terms",
            "text": "Choisissez un programme qui exécute le modèle (Ollama pour une personne, vLLM pour un serveur d'équipe), pointez l'extension de l'éditeur vers son adresse locale et gardez le serveur privé tant que vous n'ajoutez pas d'authentification."
          }
        ],
        "items": [
          "**Niveau 1, une machine :** Ollama (licence MIT) exécute un modèle avec `ollama run <model>` et sert une API sur `http://localhost:11434`.",
          "**Niveau 2, serveur partagé :** vLLM (Apache-2.0) sert des points d'accès compatibles OpenAI comme `/v1/chat/completions` avec `vllm serve <model>` ; un wrapper FastAPI n'est utile que pour une logique spécifique.",
          "**Niveau 3, service d'équipe :** plusieurs instances vLLM derrière un reverse proxy avec TLS, authentification, limites de débit et métriques Prometheus via `/metrics`.",
          "**Éditeur :** Continue (Apache-2.0) relie VS Code ou JetBrains à Ollama ou à tout point d'accès compatible OpenAI via `config.yaml`.",
          "**Sécurité :** une API liée à 0.0.0.0 n'a pas d'authentification sauf si vous l'ajoutez ; placez authentification et TLS devant tout serveur accessible à d'autres. `--api-key` ne couvre pas tous les points d'accès (par exemple `/metrics`).",
          "**Licences :** les licences des outils et des modèles diffèrent ; la licence communautaire Llama, par exemple, n'est pas Apache-2.0. Lisez chaque fiche de modèle."
        ]
      },
      "tools": {
        "id": "tools",
        "title": "Quels outils la pile utilise-t-elle, sous quelles licences ?",
        "content": "Les versions et dates sont les dernières publications GitHub au 2026-12-11 : [Ollama](https://github.com/ollama/ollama/releases), [vLLM](https://github.com/vllm-project/vllm/releases), [llama.cpp](https://github.com/ggml-org/llama.cpp/releases), [Open WebUI](https://github.com/open-webui/open-webui/releases) et [Continue](https://github.com/continuedev/continue/releases). Le dépôt de Continue a reçu son dernier push le 2026-12-09. Aucun outil listé n'a plus de trois mois sans mise à jour amont, donc aucun avertissement d'obsolescence ne s'applique. La [licence](https://github.com/open-webui/open-webui/blob/main/LICENSE) d'Open WebUI est de type BSD-3-Clause avec une clause imposant de conserver la marque Open WebUI, sauf pour les déploiements de 50 utilisateurs finaux ou moins sur 30 jours glissants, avec autorisation écrite ou licence entreprise. `llama-server` de llama.cpp est un runtime alternatif avec un serveur HTTP compatible OpenAI.",
        "columns": [
          "Outil",
          "Licence",
          "Dernière version",
          "Date de sortie"
        ],
        "rows": [
          {
            "Outil": "Ollama",
            "Licence": "MIT",
            "Dernière version": "v0.40.22",
            "Date de sortie": "2026-12-05"
          },
          {
            "Outil": "vLLM",
            "Licence": "Apache-2.0",
            "Dernière version": "v0.35.0",
            "Date de sortie": "2026-12-08"
          },
          {
            "Outil": "llama.cpp",
            "Licence": "MIT",
            "Dernière version": "v1.1.1",
            "Date de sortie": "2026-12-04"
          },
          {
            "Outil": "Open WebUI",
            "Licence": "BSD-3-Clause + branding clause",
            "Dernière version": "v0.14.0",
            "Date de sortie": "2026-12-07"
          },
          {
            "Outil": "Continue",
            "Licence": "Apache-2.0",
            "Dernière version": "v2.0.0-vscode",
            "Date de sortie": "2026-06-19"
          },
          {
            "Outil": "FastAPI",
            "Licence": "MIT",
            "Dernière version": "0.167.0",
            "Date de sortie": "2026-12-10"
          },
          {
            "Outil": "nginx",
            "Licence": "BSD-2-Clause",
            "Dernière version": "release-1.31.11",
            "Date de sortie": "2026-12-09"
          },
          {
            "Outil": "Prometheus",
            "Licence": "Apache-2.0",
            "Dernière version": "v3.17.0",
            "Date de sortie": "2026-12-11"
          }
        ],
        "tableFormat": true
      },
      "tier1": {
        "id": "tier1",
        "title": "Niveau 1 : Ollama sur une machine",
        "numberedItems": [
          "Installez Ollama depuis [ollama.com/download](https://ollama.com/download) et vérifiez avec `ollama --version`.",
          "Choisissez dans la [bibliothèque Ollama](https://ollama.com/library) un modèle adapté à votre VRAM, puis lancez `ollama run qwen2.5-coder:7b`. Le premier lancement télécharge les poids.",
          "Vérifiez l'API avec `curl http://localhost:11434/api/tags`. L'URL de base compatible OpenAI est `http://localhost:11434/v1`.",
          "Voyez ce qui est chargé et s'il tourne sur GPU ou CPU avec `ollama ps`."
        ],
        "content": "La longueur de contexte par défaut d'Ollama dépend de la VRAM disponible : 4k tokens sous 24 GiB, 32k à partir de 24 GiB et 256k à partir de 48 GiB ([documentation Ollama](https://docs.ollama.com/context-length)). Modifiez-la avec `OLLAMA_CONTEXT_LENGTH` au démarrage du serveur. Ollama écoute sur localhost par défaut ; `OLLAMA_HOST=0.0.0.0` expose sur votre réseau une API sans authentification."
      },
      "tier2": {
        "id": "tier2",
        "title": "Niveau 2 : un serveur vLLM pour un développeur ou une petite équipe",
        "numberedItems": [
          "Créez un environnement virtuel et installez vLLM : `python -m venv .venv && source .venv/bin/activate && pip install vllm`.",
          "Définissez un jeton pour le serveur : `export TOKEN=\"$(openssl rand -hex 32)\"`.",
          "Démarrez le serveur sur l'interface loopback : `vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`. La licence du modèle figure sur sa fiche Hugging Face.",
          "Listez les modèles : `curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`.",
          "Envoyez une requête de chat : `curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`.",
          "Les requêtes de chat exigent un modèle de chat (chat template). Si un modèle n'en fournit pas, passez-en un avec `--chat-template <file>`."
        ],
        "content": "vLLM sert déjà des points d'accès compatibles OpenAI : un wrapper FastAPI n'est utile que pour une logique spécifique. La compatibilité vaut pour les points d'accès pris en charge (chat completions, completions, embeddings et autres listés dans la [documentation vLLM](https://docs.vllm.ai/en/latest/serving/online_serving/)) ; les fonctions client au-delà peuvent ne pas fonctionner. Avant l'installation, consultez la documentation pour le matériel et les versions de Python et CUDA pris en charge. `--host 127.0.0.1` garde le serveur local ; si vous liez à 0.0.0.0 pour d'autres machines, l'API est accessible sans authentification sauf si vous définissez `--api-key` et placez devant un reverse proxy avec TLS. `--api-key` ne couvre que les chemins sous `/v1`, `/v2`, `/inference` et `/cohere` ; `/metrics`, `/health`, `/tokenize` et d'autres points d'accès restent ouverts ([guide de sécurité vLLM](https://docs.vllm.ai/en/latest/usage/security/)) : n'autorisez que les chemins dont vos utilisateurs ont besoin."
      },
      "tier3": {
        "id": "tier3",
        "title": "Niveau 3 : un service partagé pour une équipe",
        "numberedItems": [
          "Exécutez une instance vLLM par groupe de GPU. Pour répartir un modèle sur N GPU, définissez `--tensor-parallel-size N` ; vLLM ne le fait pas automatiquement.",
          "Placez devant un reverse proxy comme nginx avec TLS, authentification et limites de débit par utilisateur (par exemple `limit_req`).",
          "Collectez le point `/metrics` de chaque instance avec Prometheus depuis le réseau interne uniquement ; `--api-key` ne le protège pas.",
          "Liez les instances à des interfaces privées pour que seul le proxy soit accessible.",
          "Figez les versions des outils et des modèles et gardez la version précédente pour un retour arrière."
        ],
        "content": "La capacité dépend du modèle, du GPU, de la longueur de contexte et de la concurrence. Mesurez-la sur votre matériel avec vos propres prompts avant d'annoncer un chiffre à une équipe."
      },
      "ide": {
        "id": "ide",
        "title": "Comment connecter l'éditeur ?",
        "content": [
          "Continue est une extension open source pour VS Code et JetBrains. Son `config.yaml` liste les modèles et leurs rôles ; le format change selon les versions, consultez [docs.continue.dev](https://docs.continue.dev).",
          "Pour un serveur vLLM, ajoutez un modèle avec `provider: openai`, `apiBase: http://127.0.0.1:8000/v1` et le jeton comme `apiKey`. Pour d'autres éditeurs, lisez la documentation de chaque éditeur sur les points d'accès de modèle personnalisés ; la prise en charge varie et certaines requêtes peuvent encore transiter par les serveurs de l'éditeur."
        ],
        "numberedItems": [
          "Installez l'extension Continue depuis la place de marché de votre éditeur.",
          "Ouvrez son `config.yaml` et ajoutez le bloc de modèle ci-dessous.",
          "Sélectionnez le modèle pour le chat, l'édition et l'autocomplétion.",
          "Testez avec une courte requête et surveillez `ollama ps` ou le journal vLLM pour confirmer l'arrivée de la requête."
        ],
        "codeBlock": "name: Local developer stack\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen2.5-Coder 7B (Ollama)\n    provider: ollama\n    model: qwen2.5-coder:7b\n    roles:\n      - chat\n      - edit\n      - autocomplete",
        "codeLanguage": "yaml"
      },
      "monitoring": {
        "id": "monitoring",
        "title": "Comment déboguer et surveiller la pile ?",
        "items": [
          "**Journaux :** vLLM écrit sur stdout (chargement du modèle, erreurs de mémoire et CUDA). L'emplacement du journal du serveur Ollama dépend du système ; voir le [dépannage Ollama](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.md).",
          "**Métriques :** vLLM expose des métriques Prometheus sur `/metrics`.",
          "**Comptage de tokens :** utilisez le tokenizer propre à votre modèle ; les comptes d'un tokenizer d'un autre éditeur peuvent différer.",
          "**Latence :** journalisez des horodatages avant et après chaque requête dans votre client pour voir où passe le temps."
        ]
      },
      "compliance": {
        "id": "compliance",
        "title": "Une pile locale répond-elle à nos besoins de conformité ?",
        "items": [
          "Exécuter un modèle sur du matériel que vous contrôlez signifie que prompts et code vont vers un serveur que vous exploitez plutôt que vers un fournisseur de modèle distinct. Cela peut simplifier une évaluation de conformité, mais ne satisfait pas à lui seul le RGPD, HIPAA, la PIPL ou d'autres règles.",
          "Vérifiez la télémétrie, les contrôles de mise à jour, les plugins et les fonctions d'éditeur qui acheminent des requêtes via un service tiers. Voir [Conformité entreprise des LLM locaux](/fr/local-llms/enterprise-compliance-local-llms) pour ce que demande chaque cadre. Pas un avis juridique."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs d'installation fréquentes",
        "items": [
          "Partager un GPU avec des jeux ou d'autres processus lourds, ce qui peut provoquer des erreurs de mémoire.",
          "Envoyer des requêtes client sans délai d'expiration ; définissez-en un (par exemple `timeout=60` avec Python `requests`).",
          "Supposer que vLLM répartit seul un modèle sur plusieurs GPU ; il faut `--tensor-parallel-size`.",
          "Lier un serveur à 0.0.0.0 sans authentification ni TLS.",
          "Supposer que la longueur de contexte par défaut d'Ollama est fixe ; elle dépend de la VRAM.",
          "Confondre licence d'outil et licence de modèle ; chaque modèle a sa propre licence sur sa fiche."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "Questions fréquemment posées",
        "faqs": [
          {
            "q": "Faut-il choisir Ollama ou vLLM ?",
            "a": "Ollama convient à une personne sur une machine. vLLM convient à un serveur GPU partagé appelé par plusieurs personnes. Les deux offrent des points d'accès compatibles OpenAI pour les types de requêtes pris en charge."
          },
          {
            "q": "Faut-il FastAPI devant vLLM ?",
            "a": "Non. vLLM sert lui-même des points d'accès compatibles OpenAI. N'ajoutez un wrapper que pour une logique spécifique."
          },
          {
            "q": "Quelle est la longueur de contexte par défaut d'Ollama ?",
            "a": "Elle dépend de la VRAM : 4k tokens sous 24 GiB, 32k à partir de 24 GiB et 256k à partir de 48 GiB selon la documentation Ollama. Modifiez-la avec OLLAMA_CONTEXT_LENGTH."
          },
          {
            "q": "Puis-je exposer le serveur à mon équipe ?",
            "a": "Seulement derrière authentification et TLS, par exemple un reverse proxy. Un serveur lié à 0.0.0.0 n'a pas d'authentification par défaut."
          },
          {
            "q": "Quelles licences ces outils utilisent-ils ?",
            "a": "Ollama et llama.cpp utilisent MIT ; vLLM et Continue Apache-2.0 ; Open WebUI une licence de type BSD-3-Clause avec clause de marque. Les modèles ont leurs propres licences."
          },
          {
            "q": "Une pile locale rend-elle notre code d'entreprise conforme ?",
            "a": "Pas à elle seule. Elle peut retirer un fournisseur de modèle distinct du chemin, mais base légale, sécurité et documentation restent applicables. Voir notre page conformité ; pas un avis juridique."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures complémentaires",
        "items": [
          "[Meilleur assistant IA de code pour LLM local](/fr/local-llms/best-ai-coding-assistant-local-llm)",
          "[API compatible OpenAI avec LLMs locaux](/fr/local-llms/local-llm-openai-compatible-api)",
          "[Guide d'installation et de configuration d'Ollama](/fr/local-llms/how-to-install-ollama)",
          "[LLMs locaux avec VS Code & Cursor](/fr/local-llms/local-llms-with-vscode-cursor)",
          "[Fine-Tuning de LLMs locaux avec LoRA](/fr/local-llms/fine-tuning-local-llms-lora)",
          "[LLMs Headless locaux : exécuter des modèles sans interface utilisateur (2026)](/fr/local-llms/headless-local-llms) -- déploiement LLM local headless",
          "[Xinference: Exécuter Llama, Qwen et ChatGLM en Local](/fr/local-llms/xinference-llama-qwen-chatglm-mistral) -- Déployez des modèles open-source avec Xinference."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Ollama releases](https://github.com/ollama/ollama/releases)",
          "[Ollama context length](https://docs.ollama.com/context-length)",
          "[vLLM OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/)",
          "[vLLM releases](https://github.com/vllm-project/vllm/releases)",
          "[llama.cpp releases](https://github.com/ggml-org/llama.cpp/releases)",
          "[Open WebUI licence](https://github.com/open-webui/open-webui/blob/main/LICENSE)",
          "[Continue documentation](https://docs.continue.dev)",
          "[Continue repository](https://github.com/continuedev/continue)",
          "[vLLM security guide](https://docs.vllm.ai/en/latest/usage/security/)",
          "[FastAPI releases](https://github.com/fastapi/fastapi/releases)",
          "[nginx releases](https://github.com/nginx/nginx/releases)",
          "[Prometheus releases](https://github.com/prometheus/prometheus/releases)"
        ]
      }
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Pile de développement LLM locale",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Niveau 1 : Ollama sur une machine",
          "description": "Ollama sert un modèle et une API sur localhost."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Niveau 2 : serveur vLLM",
          "description": "vLLM sert des points d'accès compatibles OpenAI sur du matériel GPU."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Niveau 3 : service d'équipe partagé",
          "description": "Reverse proxy, authentification et métriques font de vLLM un service d'équipe."
        }
      ]
    },
    "leadAnswerBlock": "**Commencez avec Ollama sur une machine ; passez à vLLM quand plusieurs développeurs ont besoin d'un serveur compatible OpenAI partagé sur du matériel GPU ; connectez l'éditeur via une extension comme Continue. La licence de chaque outil et celle du modèle sont distinctes : vérifiez les deux.**",
    "dateModified": "2026-12-11",
    "freshness_tier": "semi_annual"
  },
  "ja": {
    "designSkin": "hub",
    "theme": "ツール＆インターフェース",
    "title": "ローカルLLM開発スタック:Ollama、vLLM、llama.cpp、Continue",
    "heroImage": "/images/local-llm-developer-stack-overview-hero-ja.webp",
    "seoTitle": "ローカルLLM開発スタック",
    "intro": "ローカルLLMの開発スタックは3層です。自社ハードウェアでモデルを提供するランタイム、ツールが呼び出すAPI、エディタ連携です。このページでは1台のノートPCから共有GPUサーバーまでの3つの構成を、使うツール、ライセンス、最新リリースとともに説明します。",
    "metaDescription": "ローカルLLM開発スタックを3段階で解説。1台ならOllama、共有サーバーならvLLM、エディタ連携はContinue。バージョン、ライセンス、手順。",
    "twitterDescription": "ローカルLLM開発スタックを3段階で解説。1台ならOllama、共有サーバーならvLLM、エディタ連携はContinue。バージョン、ライセンス、手順。",
    "publishDate": "2026-04-05",
    "readTime": "10分で読める",
    "educationalLevel": "Advanced",
    "primaryTerm": "Developer Stack",
    "toc": [
      {
        "label": "重要ポイント",
        "anchor": "#key-takeaways"
      },
      {
        "label": "ツールとライセンス",
        "anchor": "#tools"
      },
      {
        "label": "段階1:Ollama",
        "anchor": "#tier1"
      },
      {
        "label": "段階2:vLLMサーバー",
        "anchor": "#tier2"
      },
      {
        "label": "段階3:チーム向けサービス",
        "anchor": "#tier3"
      },
      {
        "label": "エディタ連携",
        "anchor": "#ide"
      },
      {
        "label": "デバッグと監視",
        "anchor": "#monitoring"
      },
      {
        "label": "コンプライアンス",
        "anchor": "#compliance"
      },
      {
        "label": "よくある誤り",
        "anchor": "#common-mistakes"
      },
      {
        "label": "よくある質問",
        "anchor": "#faq"
      },
      {
        "label": "関連記事",
        "anchor": "#related-reading"
      },
      {
        "label": "出典",
        "anchor": "#sources"
      }
    ],
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "ローカルLLM開発スタック",
      "description": "ローカルLLM開発スタックを3段階で解説。1台ならOllama、共有サーバーならvLLM、エディタ連携はContinue。バージョン、ライセンス、手順。",
      "url": "https://www.promptquorum.com/ja/local-llms/local-llm-developer-stack",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "author": {
        "@type": "Organization",
        "name": "PromptQuorum"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "vLLM"
        },
        {
          "@type": "SoftwareApplication",
          "name": "FastAPI"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue.dev"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "ローカルLLM開発スタック",
      "totalTime": "PT120M",
      "step": [
        {
          "@type": "HowToStep",
          "name": "段階1:1台のマシンでOllama",
          "text": "[ollama.com/download](https://ollama.com/download) からOllamaをインストールし、`ollama --version` で確認します。 [Ollamaライブラリ](https://ollama.com/library)からVRAMに収まるモデルを選び、`ollama run qwen2.5-coder:7b` を実行します。初回はウェイトをダウンロードします。 `curl http://localhost:11434/api/tags` でAPIを確認します。OpenAI互換のベースURLは `http://localhost:11434/v1` です。 `ollama ps` で、何がロードされ、GPUとCPUのどちらで動いているかを確認します。"
        },
        {
          "@type": "HowToStep",
          "name": "段階2:1人または小規模チーム向けのvLLMサーバー",
          "text": "仮想環境を作ってvLLMをインストールします:`python -m venv .venv && source .venv/bin/activate && pip install vllm`。 サーバー用のトークンを定義します:`export TOKEN=\"$(openssl rand -hex 32)\"`。 ループバックインターフェースでサーバーを起動します:`vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`。モデルのライセンスはHugging Faceのモデルカードに記載されています。 モデルを一覧します:`curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`。 チャットリクエストを送ります:`curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`。 チャットリクエストにはチャットテンプレートが必要です。モデルに付属しない場合は `--chat-template <file>` で渡します。"
        },
        {
          "@type": "HowToStep",
          "name": "段階3:チーム向けの共有サービス",
          "text": "GPUグループごとにvLLMインスタンスを1つ動かします。1つのモデルをN個のGPUに分割するには `--tensor-parallel-size N` を設定します。vLLMは自動では行いません。 前段にnginxなどのリバースプロキシを置き、TLS、認証、ユーザーごとのレート制限(例:`limit_req`)を設定します。 各インスタンスの `/metrics` エンドポイントは、内部ネットワークからのみPrometheusで収集します。`--api-key` では保護されません。 インスタンスはプライベートインターフェースにバインドし、プロキシだけが到達できるようにします。 ツールとモデルのバージョンを固定し、ロールバック用に前のバージョンを残します。"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "OllamaとvLLMのどちらを使うべきですか?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollamaは1台のマシンの1人向けです。vLLMは複数人が呼び出す共有GPUサーバー向けです。どちらも、対応するリクエスト種別についてOpenAI互換エンドポイントを提供します。"
          }
        },
        {
          "@type": "Question",
          "name": "vLLMの前にFastAPIは必要ですか?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "いいえ。vLLMはOpenAI互換エンドポイントを自前で提供します。ラッパーは独自ロジックが必要なときだけ追加します。"
          }
        },
        {
          "@type": "Question",
          "name": "Ollamaの既定のコンテキスト長は?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "VRAMで決まります。Ollamaのドキュメントによると、24 GiB未満は4kトークン、24 GiB以上は32k、48 GiB以上は256kです。OLLAMA_CONTEXT_LENGTHで変更できます。"
          }
        },
        {
          "@type": "Question",
          "name": "サーバーをチームに公開してよいですか?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "認証とTLSの背後に限ります(例:リバースプロキシ)。0.0.0.0にバインドしたサーバーには既定で認証がありません。"
          }
        },
        {
          "@type": "Question",
          "name": "これらのツールのライセンスは?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollamaとllama.cppはMIT、vLLMとContinueはApache-2.0、Open WebUIはブランディング条項付きのBSD-3-Clause系ライセンスです。モデルには独自のライセンスがあります。"
          }
        },
        {
          "@type": "Question",
          "name": "ローカルスタックで社内コードはコンプライアンスを満たしますか?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "それだけでは満たしません。別のモデル提供者を経路から外せる場合はありますが、適法性の根拠、セキュリティ、文書化は引き続き必要です。コンプライアンスのページを参照してください。法的助言ではありません。"
          }
        }
      ]
    },
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ローカル開発スタックは、通常1台のマシンでOllamaから始め、チームで共有のOpenAI互換サーバーが必要になったらvLLMへ移り、Continueなどの拡張機能でエディタに接続します。"
          },
          {
            "type": "plain-terms",
            "text": "モデルを動かすプログラム(個人ならOllama、チームのサーバーならvLLM)を選び、エディタ拡張機能をそのローカルアドレスに向け、認証を追加するまではサーバーを非公開にしておきます。"
          }
        ],
        "items": [
          "**段階1、1台のマシン:** Ollama(MITライセンス)は `ollama run <model>` でモデルを動かし、`http://localhost:11434` でAPIを提供します。",
          "**段階2、共有サーバー:** vLLM(Apache-2.0)は `vllm serve <model>` で `/v1/chat/completions` などのOpenAI互換エンドポイントを提供します。FastAPIのラッパーは独自ロジックが必要なときだけです。",
          "**段階3、チーム向けサービス:** 複数のvLLMインスタンスを、TLS、認証、レート制限を備えたリバースプロキシの背後に置き、`/metrics` のPrometheusメトリクスを収集します。",
          "**エディタ:** Continue(Apache-2.0)は `config.yaml` を通じてVS CodeやJetBrainsをOllamaや任意のOpenAI互換エンドポイントにつなぎます。",
          "**セキュリティ:** 0.0.0.0にバインドしたAPIは、追加しない限り認証がありません。他の人がアクセスできるサーバーの前には認証とTLSを置いてください。 `--api-key` はすべてのエンドポイントを対象にしません(例:`/metrics`)。",
          "**ライセンス:** ツールとモデルのライセンスは異なります。たとえばLlama community licenseはApache-2.0ではありません。各モデルカードを読んでください。"
        ]
      },
      "tools": {
        "id": "tools",
        "title": "スタックはどのツールを使い、どのライセンスですか?",
        "content": "バージョンと日付は2026-12-11時点のGitHubの最新リリースです:[Ollama](https://github.com/ollama/ollama/releases)、[vLLM](https://github.com/vllm-project/vllm/releases)、[llama.cpp](https://github.com/ggml-org/llama.cpp/releases)、[Open WebUI](https://github.com/open-webui/open-webui/releases)、[Continue](https://github.com/continuedev/continue/releases)。Continueのリポジトリへの最終pushは2026-12-09です。掲載したツールで上流の更新が3か月以上ないものはなく、停滞警告は適用されません。Open WebUIの[ライセンス](https://github.com/open-webui/open-webui/blob/main/LICENSE)はBSD-3-Clause系で、Open WebUIのブランディングの維持を求める条項があります。直近30日のエンドユーザーが50人以下の導入、書面による許可、エンタープライズライセンスは例外です。llama.cppの `llama-server` はOpenAI互換のHTTPサーバーを備えた代替ランタイムです。",
        "columns": [
          "ツール",
          "ライセンス",
          "最新リリース",
          "リリース日"
        ],
        "rows": [
          {
            "ツール": "Ollama",
            "ライセンス": "MIT",
            "最新リリース": "v0.40.22",
            "リリース日": "2026-12-05"
          },
          {
            "ツール": "vLLM",
            "ライセンス": "Apache-2.0",
            "最新リリース": "v0.35.0",
            "リリース日": "2026-12-08"
          },
          {
            "ツール": "llama.cpp",
            "ライセンス": "MIT",
            "最新リリース": "v1.1.1",
            "リリース日": "2026-12-04"
          },
          {
            "ツール": "Open WebUI",
            "ライセンス": "BSD-3-Clause + branding clause",
            "最新リリース": "v0.14.0",
            "リリース日": "2026-12-07"
          },
          {
            "ツール": "Continue",
            "ライセンス": "Apache-2.0",
            "最新リリース": "v2.0.0-vscode",
            "リリース日": "2026-06-19"
          },
          {
            "ツール": "FastAPI",
            "ライセンス": "MIT",
            "最新リリース": "0.167.0",
            "リリース日": "2026-12-10"
          },
          {
            "ツール": "nginx",
            "ライセンス": "BSD-2-Clause",
            "最新リリース": "release-1.31.11",
            "リリース日": "2026-12-09"
          },
          {
            "ツール": "Prometheus",
            "ライセンス": "Apache-2.0",
            "最新リリース": "v3.17.0",
            "リリース日": "2026-12-11"
          }
        ],
        "tableFormat": true
      },
      "tier1": {
        "id": "tier1",
        "title": "段階1:1台のマシンでOllama",
        "numberedItems": [
          "[ollama.com/download](https://ollama.com/download) からOllamaをインストールし、`ollama --version` で確認します。",
          "[Ollamaライブラリ](https://ollama.com/library)からVRAMに収まるモデルを選び、`ollama run qwen2.5-coder:7b` を実行します。初回はウェイトをダウンロードします。",
          "`curl http://localhost:11434/api/tags` でAPIを確認します。OpenAI互換のベースURLは `http://localhost:11434/v1` です。",
          "`ollama ps` で、何がロードされ、GPUとCPUのどちらで動いているかを確認します。"
        ],
        "content": "Ollamaの既定のコンテキスト長は利用可能なVRAMで決まります:24 GiB未満は4kトークン、24 GiB以上は32k、48 GiB以上は256kです([Ollamaドキュメント](https://docs.ollama.com/context-length))。変更はサーバー起動時に `OLLAMA_CONTEXT_LENGTH` で行います。Ollamaは既定でlocalhostで待ち受けます。`OLLAMA_HOST=0.0.0.0` にすると、認証のないAPIがネットワークに公開されます。"
      },
      "tier2": {
        "id": "tier2",
        "title": "段階2:1人または小規模チーム向けのvLLMサーバー",
        "numberedItems": [
          "仮想環境を作ってvLLMをインストールします:`python -m venv .venv && source .venv/bin/activate && pip install vllm`。",
          "サーバー用のトークンを定義します:`export TOKEN=\"$(openssl rand -hex 32)\"`。",
          "ループバックインターフェースでサーバーを起動します:`vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`。モデルのライセンスはHugging Faceのモデルカードに記載されています。",
          "モデルを一覧します:`curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`。",
          "チャットリクエストを送ります:`curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`。",
          "チャットリクエストにはチャットテンプレートが必要です。モデルに付属しない場合は `--chat-template <file>` で渡します。"
        ],
        "content": "vLLMはOpenAI互換エンドポイントを自前で提供するため、独自ロジックが必要でない限りFastAPIのラッパーは不要です。互換性は対応するエンドポイント(chat completions、completions、embeddingsなど、[vLLMドキュメント](https://docs.vllm.ai/en/latest/serving/online_serving/)に記載のもの)に限られ、それ以外のクライアント機能は動かない場合があります。インストール前に、対応ハードウェアとPython・CUDAのバージョンをドキュメントで確認してください。`--host 127.0.0.1` でサーバーはローカルに限定されます。他のマシン向けに0.0.0.0へバインドすると、`--api-key` を設定し、前段にTLS付きのリバースプロキシを置かない限り、認証なしでAPIに到達できます。`--api-key` が対象とするのは `/v1`、`/v2`、`/inference`、`/cohere` 以下のパスだけで、`/metrics`、`/health`、`/tokenize` などのエンドポイントは開いたままです([vLLMセキュリティガイド](https://docs.vllm.ai/en/latest/usage/security/))。ユーザーに必要なパスだけを許可してください。"
      },
      "tier3": {
        "id": "tier3",
        "title": "段階3:チーム向けの共有サービス",
        "numberedItems": [
          "GPUグループごとにvLLMインスタンスを1つ動かします。1つのモデルをN個のGPUに分割するには `--tensor-parallel-size N` を設定します。vLLMは自動では行いません。",
          "前段にnginxなどのリバースプロキシを置き、TLS、認証、ユーザーごとのレート制限(例:`limit_req`)を設定します。",
          "各インスタンスの `/metrics` エンドポイントは、内部ネットワークからのみPrometheusで収集します。`--api-key` では保護されません。",
          "インスタンスはプライベートインターフェースにバインドし、プロキシだけが到達できるようにします。",
          "ツールとモデルのバージョンを固定し、ロールバック用に前のバージョンを残します。"
        ],
        "content": "処理能力はモデル、GPU、コンテキスト長、同時接続数で変わります。チームに数値を約束する前に、自社のハードウェアと自社のプロンプトで測定してください。"
      },
      "ide": {
        "id": "ide",
        "title": "エディタにどう接続しますか?",
        "content": [
          "Continueは、VS CodeとJetBrains向けのオープンソース拡張機能です。`config.yaml` にモデルと役割を記述します。形式はバージョンで変わるため、[docs.continue.dev](https://docs.continue.dev) を確認してください。",
          "vLLMサーバーには、`provider: openai`、`apiBase: http://127.0.0.1:8000/v1`、トークンを `apiKey` としてモデルを追加します。他のエディタについては、カスタムモデルエンドポイントに関する各ベンダーのドキュメントを読んでください。対応は異なり、一部のリクエストはベンダーのサーバーを経由する場合があります。"
        ],
        "numberedItems": [
          "エディタのマーケットプレイスからContinue拡張機能をインストールします。",
          "`config.yaml` を開き、下のモデルブロックを追加します。",
          "チャット、編集、オートコンプリートにモデルを選びます。",
          "短いプロンプトで試し、`ollama ps` またはvLLMのログでリクエストが届くことを確認します。"
        ],
        "codeBlock": "name: Local developer stack\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen2.5-Coder 7B (Ollama)\n    provider: ollama\n    model: qwen2.5-coder:7b\n    roles:\n      - chat\n      - edit\n      - autocomplete",
        "codeLanguage": "yaml"
      },
      "monitoring": {
        "id": "monitoring",
        "title": "スタックのデバッグと監視はどうしますか?",
        "items": [
          "**ログ:** vLLMはstdoutに出力します(モデルのロード、メモリ不足、CUDAエラー)。OllamaのサーバーログはOSで場所が異なります。[Ollamaのトラブルシューティング](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.md)を参照してください。",
          "**メトリクス:** vLLMは `/metrics` でPrometheusメトリクスを公開します。",
          "**トークン数:** モデル固有のトークナイザーを使ってください。他社のトークナイザーでは数が異なることがあります。",
          "**レイテンシ:** クライアントで各リクエストの前後にタイムスタンプを記録し、時間がかかっている箇所を特定します。"
        ]
      },
      "compliance": {
        "id": "compliance",
        "title": "ローカルスタックでコンプライアンス要件を満たせますか?",
        "items": [
          "自社で管理するハードウェアでモデルを動かすと、プロンプトとコードは別のモデル提供者ではなく自社運用のサーバーに送られます。コンプライアンス評価が簡単になることはありますが、それだけでGDPR、HIPAA、PIPLなどの規則を満たすわけではありません。",
          "テレメトリ、更新確認、プラグイン、ベンダーのサービス経由でリクエストを送るエディタ機能を確認してください。各枠組みの要求は[ローカルLLMのコンプライアンス](/ja/local-llms/enterprise-compliance-local-llms)を参照してください。法的助言ではありません。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるセットアップの誤り",
        "items": [
          "ゲームなど負荷の高い処理とGPUを共有し、メモリ不足エラーを招く。",
          "タイムアウトなしでクライアントのリクエストを送る。設定してください(例:Python `requests` の `timeout=60`)。",
          "vLLMがモデルを複数GPUに自動で分割すると思い込む。`--tensor-parallel-size` が必要です。",
          "認証とTLSなしでサーバーを0.0.0.0にバインドする。",
          "Ollamaの既定コンテキスト長が固定だと思い込む。VRAMで変わります。",
          "ツールのライセンスとモデルのライセンスを混同する。各モデルのライセンスはモデルカードにあります。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OllamaとvLLMのどちらを使うべきですか?",
            "a": "Ollamaは1台のマシンの1人向けです。vLLMは複数人が呼び出す共有GPUサーバー向けです。どちらも、対応するリクエスト種別についてOpenAI互換エンドポイントを提供します。"
          },
          {
            "q": "vLLMの前にFastAPIは必要ですか?",
            "a": "いいえ。vLLMはOpenAI互換エンドポイントを自前で提供します。ラッパーは独自ロジックが必要なときだけ追加します。"
          },
          {
            "q": "Ollamaの既定のコンテキスト長は?",
            "a": "VRAMで決まります。Ollamaのドキュメントによると、24 GiB未満は4kトークン、24 GiB以上は32k、48 GiB以上は256kです。OLLAMA_CONTEXT_LENGTHで変更できます。"
          },
          {
            "q": "サーバーをチームに公開してよいですか?",
            "a": "認証とTLSの背後に限ります(例:リバースプロキシ)。0.0.0.0にバインドしたサーバーには既定で認証がありません。"
          },
          {
            "q": "これらのツールのライセンスは?",
            "a": "Ollamaとllama.cppはMIT、vLLMとContinueはApache-2.0、Open WebUIはブランディング条項付きのBSD-3-Clause系ライセンスです。モデルには独自のライセンスがあります。"
          },
          {
            "q": "ローカルスタックで社内コードはコンプライアンスを満たしますか?",
            "a": "それだけでは満たしません。別のモデル提供者を経路から外せる場合はありますが、適法性の根拠、セキュリティ、文書化は引き続き必要です。コンプライアンスのページを参照してください。法的助言ではありません。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLM向け最高のAIコーディングアシスタント](/ja/local-llms/best-ai-coding-assistant-local-llm)",
          "[ローカルLLMとOpenAI互換API](/ja/local-llms/local-llm-openai-compatible-api)",
          "[Ollamaのインストールとセットアップガイド](/ja/local-llms/how-to-install-ollama)",
          "[VS Code＆CursorでローカルLLMを使う](/ja/local-llms/local-llms-with-vscode-cursor)",
          "[LoRAによるローカルLLMのファインチューニング](/ja/local-llms/fine-tuning-local-llms-lora)",
          "[Headless Local LLMs: UIなしでモデルを実行する (2026)](/ja/local-llms/headless-local-llms) -- ヘッドレスローカルLLMデプロイメント",
          "[Xinference: Llama、Qwen、ChatGLMをローカルで実行する](/ja/local-llms/xinference-llama-qwen-chatglm-mistral) -- XinferenceでオープンソースモデルをDeployする。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "参考文献",
        "items": [
          "[Ollama releases](https://github.com/ollama/ollama/releases)",
          "[Ollama context length](https://docs.ollama.com/context-length)",
          "[vLLM OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/)",
          "[vLLM releases](https://github.com/vllm-project/vllm/releases)",
          "[llama.cpp releases](https://github.com/ggml-org/llama.cpp/releases)",
          "[Open WebUI licence](https://github.com/open-webui/open-webui/blob/main/LICENSE)",
          "[Continue documentation](https://docs.continue.dev)",
          "[Continue repository](https://github.com/continuedev/continue)",
          "[vLLM security guide](https://docs.vllm.ai/en/latest/usage/security/)",
          "[FastAPI releases](https://github.com/fastapi/fastapi/releases)",
          "[nginx releases](https://github.com/nginx/nginx/releases)",
          "[Prometheus releases](https://github.com/prometheus/prometheus/releases)"
        ]
      }
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "ローカルLLM開発スタック",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "段階1:1台のマシンでOllama",
          "description": "OllamaはlocalhostでモデルとAPIを提供します。"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "段階2:vLLMサーバー",
          "description": "vLLMはGPUハードウェア上でOpenAI互換エンドポイントを提供します。"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "段階3:チーム向け共有サービス",
          "description": "リバースプロキシ、認証、メトリクスでvLLMがチーム向けサービスになります。"
        }
      ]
    },
    "leadAnswerBlock": "**まず1台のマシンでOllamaを使い、複数の開発者がGPUハードウェア上の共有OpenAI互換サーバーを必要とするならvLLMへ移り、エディタにはContinueなどの拡張機能で接続します。ツールのライセンスとモデルのライセンスは別なので、両方を確認してください。**",
    "dateModified": "2026-12-11",
    "freshness_tier": "semi_annual"
  },
  "zh": {
    "designSkin": "hub",
    "theme": "工具与界面",
    "title": "本地大模型开发技术栈:Ollama、vLLM、llama.cpp 与 Continue",
    "heroImage": "/images/local-llm-developer-stack-overview-hero-zh.webp",
    "seoTitle": "本地大模型开发技术栈",
    "intro": "本地大模型开发栈分三层:在您的硬件上提供模型的运行时、供工具调用的 API,以及编辑器集成。本文介绍从单台笔记本到共享 GPU 服务器的三种配置,并列出各自使用的工具、许可证和最新版本。",
    "metaDescription": "三级本地大模型开发栈:单机用 Ollama,共享服务器用 vLLM,编辑器用 Continue。含版本、许可证和搭建步骤。",
    "twitterDescription": "三级本地大模型开发栈:单机用 Ollama,共享服务器用 vLLM,编辑器用 Continue。含版本、许可证和搭建步骤。",
    "publishDate": "2026-04-05",
    "readTime": "阅读约10分钟",
    "educationalLevel": "Advanced",
    "primaryTerm": "Developer Stack",
    "toc": [
      {
        "label": "核心要点",
        "anchor": "#key-takeaways"
      },
      {
        "label": "工具与许可证",
        "anchor": "#tools"
      },
      {
        "label": "第 1 级:Ollama",
        "anchor": "#tier1"
      },
      {
        "label": "第 2 级:vLLM 服务器",
        "anchor": "#tier2"
      },
      {
        "label": "第 3 级:团队服务",
        "anchor": "#tier3"
      },
      {
        "label": "编辑器集成",
        "anchor": "#ide"
      },
      {
        "label": "调试与监控",
        "anchor": "#monitoring"
      },
      {
        "label": "合规",
        "anchor": "#compliance"
      },
      {
        "label": "常见错误",
        "anchor": "#common-mistakes"
      },
      {
        "label": "常见问题",
        "anchor": "#faq"
      },
      {
        "label": "相关阅读",
        "anchor": "#related-reading"
      },
      {
        "label": "来源",
        "anchor": "#sources"
      }
    ],
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "本地大模型开发技术栈",
      "description": "三级本地大模型开发栈:单机用 Ollama,共享服务器用 vLLM,编辑器用 Continue。含版本、许可证和搭建步骤。",
      "url": "https://www.promptquorum.com/zh/local-llms/local-llm-developer-stack",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "author": {
        "@type": "Organization",
        "name": "PromptQuorum"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "vLLM"
        },
        {
          "@type": "SoftwareApplication",
          "name": "FastAPI"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue.dev"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "本地大模型开发技术栈",
      "totalTime": "PT120M",
      "step": [
        {
          "@type": "HowToStep",
          "name": "第 1 级:单机运行 Ollama",
          "text": "从 [ollama.com/download](https://ollama.com/download) 安装 Ollama,并用 `ollama --version` 确认。 从 [Ollama 模型库](https://ollama.com/library)选择适合您显存的模型,然后运行 `ollama run qwen2.5-coder:7b`。首次运行会下载权重。 用 `curl http://localhost:11434/api/tags` 检查 API。兼容 OpenAI 的基础 URL 是 `http://localhost:11434/v1`。 用 `ollama ps` 查看已加载的模型以及它运行在 GPU 还是 CPU 上。"
        },
        {
          "@type": "HowToStep",
          "name": "第 2 级:面向个人或小团队的 vLLM 服务器",
          "text": "创建虚拟环境并安装 vLLM:`python -m venv .venv && source .venv/bin/activate && pip install vllm`。 为服务器定义令牌:`export TOKEN=\"$(openssl rand -hex 32)\"`。 在回环接口上启动服务器:`vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`。模型的许可证列在其 Hugging Face 模型卡上。 列出模型:`curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`。 发送聊天请求:`curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`。 聊天请求需要聊天模板。如果模型没有自带,用 `--chat-template <file>` 传入。"
        },
        {
          "@type": "HowToStep",
          "name": "第 3 级:面向团队的共享服务",
          "text": "每组 GPU 运行一个 vLLM 实例。要把一个模型拆分到 N 张 GPU,设置 `--tensor-parallel-size N`;vLLM 不会自动这样做。 在前面放置 nginx 等反向代理,配置 TLS、身份验证和按用户限流(例如 `limit_req`)。 仅从内部网络用 Prometheus 采集每个实例的 `/metrics` 端点;`--api-key` 并不保护它。 把实例绑定到私有接口,只让代理可访问。 固定工具和模型的版本,并保留上一个版本以便回滚。"
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "该选 Ollama 还是 vLLM?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama 适合一个人在一台机器上用。vLLM 适合多人调用的共享 GPU 服务器。两者都为受支持的请求类型提供兼容 OpenAI 的端点。"
          }
        },
        {
          "@type": "Question",
          "name": "vLLM 前面需要 FastAPI 吗?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "不需要。vLLM 自己提供兼容 OpenAI 的端点。只有需要自定义逻辑时才加包装层。"
          }
        },
        {
          "@type": "Question",
          "name": "Ollama 的默认上下文长度是多少?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "取决于显存:据 Ollama 文档,低于 24 GiB 为 4k tokens,24 GiB 起为 32k,48 GiB 起为 256k。用 OLLAMA_CONTEXT_LENGTH 修改。"
          }
        },
        {
          "@type": "Question",
          "name": "可以把服务器开放给团队吗?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "只能放在身份验证和 TLS 之后,例如反向代理。绑定到 0.0.0.0 的服务器默认没有身份验证。"
          }
        },
        {
          "@type": "Question",
          "name": "这些工具用什么许可证?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama 和 llama.cpp 用 MIT;vLLM 和 Continue 用 Apache-2.0;Open WebUI 用带品牌条款、类似 BSD-3-Clause 的许可证。模型有各自的许可证。"
          }
        },
        {
          "@type": "Question",
          "name": "本地技术栈能让公司代码合规吗?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "本身不能。它可以把单独的模型供应商从链路中去掉,但法律依据、安全和文档仍然适用。请参阅我们的合规页面;不构成法律意见。"
          }
        }
      ]
    },
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "本地开发栈通常从单机 Ollama 开始,当团队需要共享的兼容 OpenAI 服务器时转向 vLLM,并通过 Continue 等扩展连接编辑器。"
          },
          {
            "type": "plain-terms",
            "text": "选择一个运行模型的程序(个人用 Ollama,团队服务器用 vLLM),把编辑器扩展指向它的本地地址;在加上身份验证之前,保持服务器私有。"
          }
        ],
        "items": [
          "**第 1 级,单机:** Ollama(MIT 许可证)用 `ollama run <model>` 运行模型,并在 `http://localhost:11434` 提供 API。",
          "**第 2 级,共享服务器:** vLLM(Apache-2.0)用 `vllm serve <model>` 提供 `/v1/chat/completions` 等兼容 OpenAI 的端点;只有需要自定义逻辑时才需要 FastAPI 包装层。",
          "**第 3 级,团队服务:** 在带 TLS、身份验证和限流的反向代理之后部署多个 vLLM 实例,并用 Prometheus 采集 `/metrics` 指标。",
          "**编辑器:** Continue(Apache-2.0)通过 `config.yaml` 把 VS Code 或 JetBrains 连接到 Ollama 或任何兼容 OpenAI 的端点。",
          "**安全:** 绑定到 0.0.0.0 的 API 除非您自行添加,否则没有身份验证;任何他人可访问的服务器前都要放置身份验证和 TLS。 `--api-key` 并不覆盖所有端点(例如 `/metrics`)。",
          "**许可证:** 工具与模型的许可证不同;例如 Llama 社区许可证不是 Apache-2.0。请阅读每个模型卡。"
        ]
      },
      "tools": {
        "id": "tools",
        "title": "这套栈使用哪些工具,许可证是什么?",
        "content": "版本与日期为 2026-12-11 时 GitHub 上的最新发布:[Ollama](https://github.com/ollama/ollama/releases)、[vLLM](https://github.com/vllm-project/vllm/releases)、[llama.cpp](https://github.com/ggml-org/llama.cpp/releases)、[Open WebUI](https://github.com/open-webui/open-webui/releases)、[Continue](https://github.com/continuedev/continue/releases)。Continue 仓库最近一次推送是 2026-12-09。列出的工具都没有超过三个月未更新,因此不适用停更警告。Open WebUI 的[许可证](https://github.com/open-webui/open-webui/blob/main/LICENSE)类似 BSD-3-Clause,并附有要求保留 Open WebUI 品牌标识的条款;例外包括滚动 30 天内终端用户不超过 50 人、获得书面许可或持有企业许可证。llama.cpp 的 `llama-server` 是另一种运行时,带有兼容 OpenAI 的 HTTP 服务器。",
        "columns": [
          "工具",
          "许可证",
          "最新版本",
          "发布日期"
        ],
        "rows": [
          {
            "工具": "Ollama",
            "许可证": "MIT",
            "最新版本": "v0.40.22",
            "发布日期": "2026-12-05"
          },
          {
            "工具": "vLLM",
            "许可证": "Apache-2.0",
            "最新版本": "v0.35.0",
            "发布日期": "2026-12-08"
          },
          {
            "工具": "llama.cpp",
            "许可证": "MIT",
            "最新版本": "v1.1.1",
            "发布日期": "2026-12-04"
          },
          {
            "工具": "Open WebUI",
            "许可证": "BSD-3-Clause + branding clause",
            "最新版本": "v0.14.0",
            "发布日期": "2026-12-07"
          },
          {
            "工具": "Continue",
            "许可证": "Apache-2.0",
            "最新版本": "v2.0.0-vscode",
            "发布日期": "2026-06-19"
          },
          {
            "工具": "FastAPI",
            "许可证": "MIT",
            "最新版本": "0.167.0",
            "发布日期": "2026-12-10"
          },
          {
            "工具": "nginx",
            "许可证": "BSD-2-Clause",
            "最新版本": "release-1.31.11",
            "发布日期": "2026-12-09"
          },
          {
            "工具": "Prometheus",
            "许可证": "Apache-2.0",
            "最新版本": "v3.17.0",
            "发布日期": "2026-12-11"
          }
        ],
        "tableFormat": true
      },
      "tier1": {
        "id": "tier1",
        "title": "第 1 级:单机运行 Ollama",
        "numberedItems": [
          "从 [ollama.com/download](https://ollama.com/download) 安装 Ollama,并用 `ollama --version` 确认。",
          "从 [Ollama 模型库](https://ollama.com/library)选择适合您显存的模型,然后运行 `ollama run qwen2.5-coder:7b`。首次运行会下载权重。",
          "用 `curl http://localhost:11434/api/tags` 检查 API。兼容 OpenAI 的基础 URL 是 `http://localhost:11434/v1`。",
          "用 `ollama ps` 查看已加载的模型以及它运行在 GPU 还是 CPU 上。"
        ],
        "content": "Ollama 的默认上下文长度取决于可用显存:低于 24 GiB 为 4k tokens,24 GiB 起为 32k,48 GiB 起为 256k([Ollama 文档](https://docs.ollama.com/context-length))。启动服务器时用 `OLLAMA_CONTEXT_LENGTH` 修改。Ollama 默认只监听 localhost;设置 `OLLAMA_HOST=0.0.0.0` 会把没有身份验证的 API 暴露给您的网络。"
      },
      "tier2": {
        "id": "tier2",
        "title": "第 2 级:面向个人或小团队的 vLLM 服务器",
        "numberedItems": [
          "创建虚拟环境并安装 vLLM:`python -m venv .venv && source .venv/bin/activate && pip install vllm`。",
          "为服务器定义令牌:`export TOKEN=\"$(openssl rand -hex 32)\"`。",
          "在回环接口上启动服务器:`vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`。模型的许可证列在其 Hugging Face 模型卡上。",
          "列出模型:`curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`。",
          "发送聊天请求:`curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`。",
          "聊天请求需要聊天模板。如果模型没有自带,用 `--chat-template <file>` 传入。"
        ],
        "content": "vLLM 本身就提供兼容 OpenAI 的端点,除非需要自定义逻辑,否则不必加 FastAPI 包装层。兼容性仅限受支持的端点(chat completions、completions、embeddings 及 [vLLM 文档](https://docs.vllm.ai/en/latest/serving/online_serving/)列出的其他端点);超出这些的客户端功能可能无法使用。安装前请在文档中核对受支持的硬件以及 Python 和 CUDA 版本。`--host 127.0.0.1` 让服务器仅限本机;如果为其他机器绑定到 0.0.0.0,除非设置 `--api-key` 并在前面放置带 TLS 的反向代理,否则 API 无需身份验证即可访问。`--api-key` 只覆盖 `/v1`、`/v2`、`/inference` 和 `/cohere` 下的路径;`/metrics`、`/health`、`/tokenize` 等端点仍然开放([vLLM 安全指南](https://docs.vllm.ai/en/latest/usage/security/)),因此只放行用户需要的路径。"
      },
      "tier3": {
        "id": "tier3",
        "title": "第 3 级:面向团队的共享服务",
        "numberedItems": [
          "每组 GPU 运行一个 vLLM 实例。要把一个模型拆分到 N 张 GPU,设置 `--tensor-parallel-size N`;vLLM 不会自动这样做。",
          "在前面放置 nginx 等反向代理,配置 TLS、身份验证和按用户限流(例如 `limit_req`)。",
          "仅从内部网络用 Prometheus 采集每个实例的 `/metrics` 端点;`--api-key` 并不保护它。",
          "把实例绑定到私有接口,只让代理可访问。",
          "固定工具和模型的版本,并保留上一个版本以便回滚。"
        ],
        "content": "容量取决于模型、GPU、上下文长度和并发数。在向团队承诺任何数字之前,请在自己的硬件上用自己的提示词实测。"
      },
      "ide": {
        "id": "ide",
        "title": "如何连接编辑器?",
        "content": [
          "Continue 是适用于 VS Code 和 JetBrains 的开源扩展。其 `config.yaml` 列出模型及其角色;格式在不同版本间会变化,请查看 [docs.continue.dev](https://docs.continue.dev)。",
          "对于 vLLM 服务器,添加一个模型:`provider: openai`、`apiBase: http://127.0.0.1:8000/v1`,并把令牌作为 `apiKey`。对于其他编辑器,请阅读各厂商关于自定义模型端点的文档;支持情况不同,部分请求可能仍会经过厂商的服务器。"
        ],
        "numberedItems": [
          "从编辑器的扩展市场安装 Continue 扩展。",
          "打开其 `config.yaml`,添加下面的模型配置块。",
          "为聊天、编辑和自动补全选择该模型。",
          "用一个简短提示词测试,并通过 `ollama ps` 或 vLLM 日志确认请求已到达。"
        ],
        "codeBlock": "name: Local developer stack\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen2.5-Coder 7B (Ollama)\n    provider: ollama\n    model: qwen2.5-coder:7b\n    roles:\n      - chat\n      - edit\n      - autocomplete",
        "codeLanguage": "yaml"
      },
      "monitoring": {
        "id": "monitoring",
        "title": "如何调试和监控?",
        "items": [
          "**日志:** vLLM 输出到 stdout(模型加载、内存不足和 CUDA 错误)。Ollama 服务器日志的位置因操作系统而异;参见 [Ollama 故障排查文档](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.md)。",
          "**指标:** vLLM 在 `/metrics` 提供 Prometheus 指标。",
          "**Token 计数:** 使用您所用模型自带的分词器;其他厂商分词器的计数可能不同。",
          "**延迟:** 在客户端记录每次请求前后的时间戳,找出耗时所在。"
        ]
      },
      "compliance": {
        "id": "compliance",
        "title": "本地技术栈能满足我们的合规需求吗?",
        "items": [
          "在您掌控的硬件上运行模型,意味着提示词和代码发往您自己运营的服务器,而不是单独的模型供应商。这可能简化合规评估,但本身并不会满足 GDPR、HIPAA、PIPL 或其他规则。",
          "检查遥测、更新检查、插件,以及通过厂商服务转发请求的编辑器功能。各框架的具体要求见[本地大模型企业合规指南](/zh/local-llms/enterprise-compliance-local-llms)。不构成法律意见。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见的配置错误",
        "items": [
          "与游戏或其他重负载进程共用 GPU,可能导致内存不足错误。",
          "发送客户端请求时不设超时;请设置(例如 Python `requests` 中的 `timeout=60`)。",
          "以为 vLLM 会自动把模型分到多张 GPU;这需要 `--tensor-parallel-size`。",
          "把服务器绑定到 0.0.0.0 却没有身份验证和 TLS。",
          "以为 Ollama 的默认上下文长度是固定的;它取决于显存。",
          "把工具许可证当成模型许可证;每个模型在其模型卡上有自己的许可证。"
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "该选 Ollama 还是 vLLM?",
            "a": "Ollama 适合一个人在一台机器上用。vLLM 适合多人调用的共享 GPU 服务器。两者都为受支持的请求类型提供兼容 OpenAI 的端点。"
          },
          {
            "q": "vLLM 前面需要 FastAPI 吗?",
            "a": "不需要。vLLM 自己提供兼容 OpenAI 的端点。只有需要自定义逻辑时才加包装层。"
          },
          {
            "q": "Ollama 的默认上下文长度是多少?",
            "a": "取决于显存:据 Ollama 文档,低于 24 GiB 为 4k tokens,24 GiB 起为 32k,48 GiB 起为 256k。用 OLLAMA_CONTEXT_LENGTH 修改。"
          },
          {
            "q": "可以把服务器开放给团队吗?",
            "a": "只能放在身份验证和 TLS 之后,例如反向代理。绑定到 0.0.0.0 的服务器默认没有身份验证。"
          },
          {
            "q": "这些工具用什么许可证?",
            "a": "Ollama 和 llama.cpp 用 MIT;vLLM 和 Continue 用 Apache-2.0;Open WebUI 用带品牌条款、类似 BSD-3-Clause 的许可证。模型有各自的许可证。"
          },
          {
            "q": "本地技术栈能让公司代码合规吗?",
            "a": "本身不能。它可以把单独的模型供应商从链路中去掉,但法律依据、安全和文档仍然适用。请参阅我们的合规页面;不构成法律意见。"
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[本地LLM最佳AI编码助手](/zh/local-llms/best-ai-coding-assistant-local-llm)",
          "[本地LLM与OpenAI兼容API](/zh/local-llms/local-llm-openai-compatible-api)",
          "[Ollama安装与配置指南](/zh/local-llms/how-to-install-ollama)",
          "[在VS Code和Cursor中使用本地LLM](/zh/local-llms/local-llms-with-vscode-cursor)",
          "[使用LoRA对本地LLM进行微调](/zh/local-llms/fine-tuning-local-llms-lora)",
          "[Headless本地LLMs: 无界面运行模型 (2026)](/zh/local-llms/headless-local-llms) -- 无界面本地LLM部署",
          "[Xinference: 本地运行Llama、Qwen和ChatGLM](/zh/local-llms/xinference-llama-qwen-chatglm-mistral) -- 通過Xinference部署开源模型。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "参考资料",
        "items": [
          "[Ollama releases](https://github.com/ollama/ollama/releases)",
          "[Ollama context length](https://docs.ollama.com/context-length)",
          "[vLLM OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/)",
          "[vLLM releases](https://github.com/vllm-project/vllm/releases)",
          "[llama.cpp releases](https://github.com/ggml-org/llama.cpp/releases)",
          "[Open WebUI licence](https://github.com/open-webui/open-webui/blob/main/LICENSE)",
          "[Continue documentation](https://docs.continue.dev)",
          "[Continue repository](https://github.com/continuedev/continue)",
          "[vLLM security guide](https://docs.vllm.ai/en/latest/usage/security/)",
          "[FastAPI releases](https://github.com/fastapi/fastapi/releases)",
          "[nginx releases](https://github.com/nginx/nginx/releases)",
          "[Prometheus releases](https://github.com/prometheus/prometheus/releases)"
        ]
      }
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "本地大模型开发技术栈",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "第 1 级:单机 Ollama",
          "description": "Ollama 在 localhost 提供模型和 API。"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "第 2 级:vLLM 服务器",
          "description": "vLLM 在 GPU 硬件上提供兼容 OpenAI 的端点。"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "第 3 级:团队共享服务",
          "description": "反向代理、身份验证和指标让 vLLM 成为团队服务。"
        }
      ]
    },
    "leadAnswerBlock": "**先在一台机器上用 Ollama;当多名开发者需要在 GPU 硬件上共享一个兼容 OpenAI 的服务器时,改用 vLLM;通过 Continue 等扩展连接编辑器。工具的许可证与模型的许可证是分开的,两者都要查看。**",
    "dateModified": "2026-12-11",
    "freshness_tier": "semi_annual"
  },
  "ko": {
    "freshness_tier": "semi_annual",
    "designSkin": "hub",
    "theme": "도구 및 인터페이스",
    "title": "로컬 LLM 개발 스택: Ollama, vLLM, llama.cpp, Continue",
    "heroImage": "/images/local-llm-developer-stack-overview-hero-ko.webp",
    "seoTitle": "로컬 LLM 개발 스택",
    "intro": "로컬 LLM 개발 스택은 세 계층입니다. 자체 하드웨어에서 모델을 제공하는 런타임, 도구가 호출하는 API, 에디터 연동입니다. 이 페이지는 노트북 한 대부터 공유 GPU 서버까지 세 가지 구성을, 각각이 쓰는 도구, 라이선스, 최신 릴리스와 함께 설명합니다.",
    "metaDescription": "3단계 로컬 LLM 개발 스택: 한 대는 Ollama, 공유 서버는 vLLM, 에디터는 Continue. 버전, 라이선스, 설정 단계.",
    "twitterDescription": "3단계 로컬 LLM 개발 스택: 한 대는 Ollama, 공유 서버는 vLLM, 에디터는 Continue. 버전, 라이선스, 설정 단계.",
    "publishDate": "2026-04-05",
    "leadAnswerBlock": "**한 대의 기기에서 Ollama로 시작하고, 여러 개발자가 GPU 하드웨어의 공유 OpenAI 호환 서버를 필요로 하면 vLLM으로 옮기고, Continue 같은 확장 프로그램으로 에디터를 연결합니다. 도구의 라이선스와 모델의 라이선스는 별개이므로 둘 다 확인하십시오.**",
    "audience": "프로덕션 또는 엔터프라이즈 환경에서 로컬 LLM을 배포하는 엔지니어",
    "readTime": "10분",
    "educationalLevel": "Advanced",
    "primaryTerm": "개발자 스택",
    "aboutTopics": [
      "로컬 LLM",
      "개발자 스택",
      "vLLM",
      "FastAPI",
      "IDE 통합"
    ],
    "toc": [
      {
        "label": "핵심 내용",
        "anchor": "#key-takeaways"
      },
      {
        "label": "도구와 라이선스",
        "anchor": "#tools"
      },
      {
        "label": "1단계: Ollama",
        "anchor": "#tier1"
      },
      {
        "label": "2단계: vLLM 서버",
        "anchor": "#tier2"
      },
      {
        "label": "3단계: 팀 서비스",
        "anchor": "#tier3"
      },
      {
        "label": "에디터 연동",
        "anchor": "#ide"
      },
      {
        "label": "디버깅과 모니터링",
        "anchor": "#monitoring"
      },
      {
        "label": "컴플라이언스",
        "anchor": "#compliance"
      },
      {
        "label": "흔한 실수",
        "anchor": "#common-mistakes"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "#faq"
      },
      {
        "label": "관련 글",
        "anchor": "#related-reading"
      },
      {
        "label": "출처",
        "anchor": "#sources"
      }
    ],
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "로컬 LLM 개발 스택",
      "description": "3단계 로컬 LLM 개발 스택: 한 대는 Ollama, 공유 서버는 vLLM, 에디터는 Continue. 버전, 라이선스, 설정 단계.",
      "url": "https://www.promptquorum.com/local-llms/local-llm-developer-stack",
      "datePublished": "2026-04-05",
      "dateModified": "2026-12-11",
      "author": {
        "@type": "Person",
        "name": "Hans Kuepper",
        "sameAs": "https://www.linkedin.com/in/hanskuepper/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "proficiencyLevel": "Advanced",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "vLLM"
        },
        {
          "@type": "SoftwareApplication",
          "name": "FastAPI"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Ollama"
        },
        {
          "@type": "SoftwareApplication",
          "name": "Continue.dev"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      }
    },
    "howToSchema": {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "name": "로컬 LLM 개발 스택",
      "totalTime": "PT120M",
      "step": [
        {
          "@type": "HowToStep",
          "name": "1단계: 한 대의 기기에서 Ollama",
          "text": "[ollama.com/download](https://ollama.com/download)에서 Ollama를 설치하고 `ollama --version`으로 확인합니다. [Ollama 라이브러리](https://ollama.com/library)에서 VRAM에 맞는 모델을 고른 뒤 `ollama run qwen2.5-coder:7b`를 실행합니다. 처음 실행하면 가중치를 내려받습니다. `curl http://localhost:11434/api/tags`로 API를 확인합니다. OpenAI 호환 기본 URL은 `http://localhost:11434/v1`입니다. `ollama ps`로 무엇이 로드되었고 GPU와 CPU 중 어디서 실행되는지 확인합니다."
        },
        {
          "@type": "HowToStep",
          "name": "2단계: 개인 또는 소규모 팀용 vLLM 서버",
          "text": "가상 환경을 만들고 vLLM을 설치합니다: `python -m venv .venv && source .venv/bin/activate && pip install vllm`. 서버용 토큰을 정의합니다: `export TOKEN=\"$(openssl rand -hex 32)\"`. 루프백 인터페이스에서 서버를 시작합니다: `vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`. 모델의 라이선스는 Hugging Face 모델 카드에 나와 있습니다. 모델을 나열합니다: `curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`. 채팅 요청을 보냅니다: `curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`. 채팅 요청에는 채팅 템플릿이 필요합니다. 모델에 없으면 `--chat-template <file>`로 전달합니다."
        },
        {
          "@type": "HowToStep",
          "name": "3단계: 팀용 공유 서비스",
          "text": "GPU 그룹마다 vLLM 인스턴스를 하나씩 실행합니다. 모델 하나를 N개의 GPU에 나누려면 `--tensor-parallel-size N`을 설정합니다. vLLM이 자동으로 하지는 않습니다. nginx 같은 리버스 프록시를 앞에 두고 TLS, 인증, 사용자별 요청 제한(예: `limit_req`)을 설정합니다. 각 인스턴스의 `/metrics` 엔드포인트는 내부 네트워크에서만 Prometheus로 수집합니다. `--api-key`는 이를 보호하지 않습니다. 인스턴스를 프라이빗 인터페이스에 바인딩해 프록시만 접근할 수 있게 합니다. 도구와 모델의 버전을 고정하고, 롤백을 위해 이전 버전을 유지합니다."
        }
      ]
    },
    "faqSchema": {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Ollama와 vLLM 중 무엇을 써야 합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama는 한 대의 기기를 쓰는 한 사람에게 맞습니다. vLLM은 여러 사람이 호출하는 공유 GPU 서버에 맞습니다. 둘 다 지원되는 요청 유형에 대해 OpenAI 호환 엔드포인트를 제공합니다."
          }
        },
        {
          "@type": "Question",
          "name": "vLLM 앞에 FastAPI가 필요합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "아니요. vLLM이 OpenAI 호환 엔드포인트를 자체적으로 제공합니다. 맞춤 로직이 필요할 때만 래퍼를 추가하십시오."
          }
        },
        {
          "@type": "Question",
          "name": "Ollama의 기본 컨텍스트 길이는 얼마입니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "VRAM에 따라 다릅니다. Ollama 문서에 따르면 24 GiB 미만은 4k 토큰, 24 GiB부터 32k, 48 GiB부터 256k입니다. OLLAMA_CONTEXT_LENGTH로 변경합니다."
          }
        },
        {
          "@type": "Question",
          "name": "서버를 팀에 공개해도 됩니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "인증과 TLS 뒤에서만(예: 리버스 프록시) 가능합니다. 0.0.0.0에 바인딩한 서버는 기본적으로 인증이 없습니다."
          }
        },
        {
          "@type": "Question",
          "name": "이 도구들은 어떤 라이선스를 씁니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Ollama와 llama.cpp는 MIT, vLLM과 Continue는 Apache-2.0, Open WebUI는 브랜딩 조항이 있는 BSD-3-Clause 계열 라이선스입니다. 모델에는 자체 라이선스가 있습니다."
          }
        },
        {
          "@type": "Question",
          "name": "로컬 스택이면 회사 코드가 규정을 충족합니까?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "그것만으로는 아닙니다. 별도의 모델 공급자를 경로에서 뺄 수는 있지만, 법적 근거, 보안, 문서화는 여전히 적용됩니다. 컴플라이언스 페이지를 참고하십시오. 법률 자문이 아닙니다."
          }
        }
      ]
    },
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "로컬 개발 스택은 보통 한 대의 기기에서 Ollama로 시작해, 팀이 공유 OpenAI 호환 서버를 필요로 하면 vLLM으로 옮기고, Continue 같은 확장 프로그램으로 에디터에 연결합니다."
          },
          {
            "type": "plain-terms",
            "text": "모델을 실행하는 프로그램(개인은 Ollama, 팀 서버는 vLLM)을 고르고, 에디터 확장 프로그램을 그 로컬 주소로 향하게 하며, 인증을 추가하기 전에는 서버를 비공개로 유지합니다."
          }
        ],
        "items": [
          "**1단계, 한 대의 기기:** Ollama(MIT 라이선스)는 `ollama run <model>`로 모델을 실행하고 `http://localhost:11434`에서 API를 제공합니다.",
          "**2단계, 공유 서버:** vLLM(Apache-2.0)은 `vllm serve <model>`로 `/v1/chat/completions` 같은 OpenAI 호환 엔드포인트를 제공합니다. FastAPI 래퍼는 맞춤 로직이 필요할 때만 씁니다.",
          "**3단계, 팀 서비스:** TLS, 인증, 요청 제한을 갖춘 리버스 프록시 뒤에 여러 vLLM 인스턴스를 두고 `/metrics`의 Prometheus 지표를 수집합니다.",
          "**에디터:** Continue(Apache-2.0)는 `config.yaml`을 통해 VS Code나 JetBrains를 Ollama 또는 OpenAI 호환 엔드포인트에 연결합니다.",
          "**보안:** 0.0.0.0에 바인딩한 API는 직접 추가하지 않는 한 인증이 없습니다. 다른 사람이 접근할 수 있는 서버 앞에는 인증과 TLS를 두십시오. `--api-key`는 모든 엔드포인트를 보호하지 않습니다(예: `/metrics`).",
          "**라이선스:** 도구와 모델의 라이선스는 다릅니다. 예를 들어 Llama 커뮤니티 라이선스는 Apache-2.0이 아닙니다. 각 모델 카드를 읽으십시오."
        ]
      },
      "tools": {
        "id": "tools",
        "title": "스택은 어떤 도구를 쓰고 라이선스는 무엇입니까?",
        "content": "버전과 날짜는 2026-12-11 기준 GitHub 최신 릴리스입니다: [Ollama](https://github.com/ollama/ollama/releases), [vLLM](https://github.com/vllm-project/vllm/releases), [llama.cpp](https://github.com/ggml-org/llama.cpp/releases), [Open WebUI](https://github.com/open-webui/open-webui/releases), [Continue](https://github.com/continuedev/continue/releases). Continue 저장소의 마지막 push는 2026-12-09입니다. 나열한 도구 중 상위 업데이트가 3개월 넘게 없는 것은 없으므로 정체 경고는 적용되지 않습니다. Open WebUI의 [라이선스](https://github.com/open-webui/open-webui/blob/main/LICENSE)는 BSD-3-Clause 계열이며 Open WebUI 브랜딩 유지를 요구하는 조항이 있습니다. 최근 30일간 최종 사용자가 50명 이하인 배포, 서면 허가, 엔터프라이즈 라이선스는 예외입니다. llama.cpp의 `llama-server`는 OpenAI 호환 HTTP 서버를 갖춘 대체 런타임입니다.",
        "columns": [
          "도구",
          "라이선스",
          "최신 릴리스",
          "릴리스 날짜"
        ],
        "rows": [
          {
            "도구": "Ollama",
            "라이선스": "MIT",
            "최신 릴리스": "v0.40.22",
            "릴리스 날짜": "2026-12-05"
          },
          {
            "도구": "vLLM",
            "라이선스": "Apache-2.0",
            "최신 릴리스": "v0.35.0",
            "릴리스 날짜": "2026-12-08"
          },
          {
            "도구": "llama.cpp",
            "라이선스": "MIT",
            "최신 릴리스": "v1.1.1",
            "릴리스 날짜": "2026-12-04"
          },
          {
            "도구": "Open WebUI",
            "라이선스": "BSD-3-Clause + branding clause",
            "최신 릴리스": "v0.14.0",
            "릴리스 날짜": "2026-12-07"
          },
          {
            "도구": "Continue",
            "라이선스": "Apache-2.0",
            "최신 릴리스": "v2.0.0-vscode",
            "릴리스 날짜": "2026-06-19"
          },
          {
            "도구": "FastAPI",
            "라이선스": "MIT",
            "최신 릴리스": "0.167.0",
            "릴리스 날짜": "2026-12-10"
          },
          {
            "도구": "nginx",
            "라이선스": "BSD-2-Clause",
            "최신 릴리스": "release-1.31.11",
            "릴리스 날짜": "2026-12-09"
          },
          {
            "도구": "Prometheus",
            "라이선스": "Apache-2.0",
            "최신 릴리스": "v3.17.0",
            "릴리스 날짜": "2026-12-11"
          }
        ],
        "tableFormat": true
      },
      "tier1": {
        "id": "tier1",
        "title": "1단계: 한 대의 기기에서 Ollama",
        "numberedItems": [
          "[ollama.com/download](https://ollama.com/download)에서 Ollama를 설치하고 `ollama --version`으로 확인합니다.",
          "[Ollama 라이브러리](https://ollama.com/library)에서 VRAM에 맞는 모델을 고른 뒤 `ollama run qwen2.5-coder:7b`를 실행합니다. 처음 실행하면 가중치를 내려받습니다.",
          "`curl http://localhost:11434/api/tags`로 API를 확인합니다. OpenAI 호환 기본 URL은 `http://localhost:11434/v1`입니다.",
          "`ollama ps`로 무엇이 로드되었고 GPU와 CPU 중 어디서 실행되는지 확인합니다."
        ],
        "content": "Ollama의 기본 컨텍스트 길이는 사용 가능한 VRAM에 따라 다릅니다. 24 GiB 미만은 4k 토큰, 24 GiB부터 32k, 48 GiB부터 256k입니다([Ollama 문서](https://docs.ollama.com/context-length)). 서버를 시작할 때 `OLLAMA_CONTEXT_LENGTH`로 변경합니다. Ollama는 기본적으로 localhost에서 대기하며, `OLLAMA_HOST=0.0.0.0`으로 설정하면 인증 없는 API가 네트워크에 노출됩니다."
      },
      "tier2": {
        "id": "tier2",
        "title": "2단계: 개인 또는 소규모 팀용 vLLM 서버",
        "numberedItems": [
          "가상 환경을 만들고 vLLM을 설치합니다: `python -m venv .venv && source .venv/bin/activate && pip install vllm`.",
          "서버용 토큰을 정의합니다: `export TOKEN=\"$(openssl rand -hex 32)\"`.",
          "루프백 인터페이스에서 서버를 시작합니다: `vllm serve Qwen/Qwen2.5-Coder-7B-Instruct --host 127.0.0.1 --port 8000 --api-key $TOKEN`. 모델의 라이선스는 Hugging Face 모델 카드에 나와 있습니다.",
          "모델을 나열합니다: `curl http://127.0.0.1:8000/v1/models -H \"Authorization: Bearer $TOKEN\"`.",
          "채팅 요청을 보냅니다: `curl http://127.0.0.1:8000/v1/chat/completions -H \"Authorization: Bearer $TOKEN\" -H \"Content-Type: application/json\" -d '{\"model\":\"Qwen/Qwen2.5-Coder-7B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Write a Python function that returns the nth Fibonacci number.\"}]}'`.",
          "채팅 요청에는 채팅 템플릿이 필요합니다. 모델에 없으면 `--chat-template <file>`로 전달합니다."
        ],
        "content": "vLLM은 OpenAI 호환 엔드포인트를 자체적으로 제공하므로, 맞춤 로직이 필요하지 않다면 FastAPI 래퍼는 필요 없습니다. 호환성은 지원되는 엔드포인트(chat completions, completions, embeddings 및 [vLLM 문서](https://docs.vllm.ai/en/latest/serving/online_serving/)에 나열된 것)에 한하며, 그 밖의 클라이언트 기능은 동작하지 않을 수 있습니다. 설치 전에 지원 하드웨어와 Python, CUDA 버전을 문서에서 확인하십시오. `--host 127.0.0.1`은 서버를 로컬로 한정합니다. 다른 기기를 위해 0.0.0.0에 바인딩하면 `--api-key`를 설정하고 앞단에 TLS를 갖춘 리버스 프록시를 두지 않는 한 인증 없이 API에 접근할 수 있습니다. `--api-key`는 `/v1`, `/v2`, `/inference`, `/cohere` 아래 경로만 보호하며, `/metrics`, `/health`, `/tokenize` 등 다른 엔드포인트는 열려 있습니다([vLLM 보안 가이드](https://docs.vllm.ai/en/latest/usage/security/)). 사용자에게 필요한 경로만 허용하십시오."
      },
      "tier3": {
        "id": "tier3",
        "title": "3단계: 팀용 공유 서비스",
        "numberedItems": [
          "GPU 그룹마다 vLLM 인스턴스를 하나씩 실행합니다. 모델 하나를 N개의 GPU에 나누려면 `--tensor-parallel-size N`을 설정합니다. vLLM이 자동으로 하지는 않습니다.",
          "nginx 같은 리버스 프록시를 앞에 두고 TLS, 인증, 사용자별 요청 제한(예: `limit_req`)을 설정합니다.",
          "각 인스턴스의 `/metrics` 엔드포인트는 내부 네트워크에서만 Prometheus로 수집합니다. `--api-key`는 이를 보호하지 않습니다.",
          "인스턴스를 프라이빗 인터페이스에 바인딩해 프록시만 접근할 수 있게 합니다.",
          "도구와 모델의 버전을 고정하고, 롤백을 위해 이전 버전을 유지합니다."
        ],
        "content": "처리 용량은 모델, GPU, 컨텍스트 길이, 동시 요청 수에 따라 다릅니다. 팀에 수치를 약속하기 전에 자체 하드웨어와 자체 프롬프트로 측정하십시오."
      },
      "ide": {
        "id": "ide",
        "title": "에디터는 어떻게 연결합니까?",
        "content": [
          "Continue는 VS Code와 JetBrains용 오픈 소스 확장 프로그램입니다. `config.yaml`에 모델과 역할을 나열합니다. 형식은 버전마다 바뀌므로 [docs.continue.dev](https://docs.continue.dev)를 확인하십시오.",
          "vLLM 서버에는 `provider: openai`, `apiBase: http://127.0.0.1:8000/v1`, 토큰을 `apiKey`로 하는 모델을 추가합니다. 다른 에디터는 사용자 지정 모델 엔드포인트에 대한 각 벤더의 문서를 읽으십시오. 지원 여부는 다르며 일부 요청은 여전히 벤더 서버를 거칠 수 있습니다."
        ],
        "numberedItems": [
          "에디터의 마켓플레이스에서 Continue 확장 프로그램을 설치합니다.",
          "`config.yaml`을 열고 아래 모델 블록을 추가합니다.",
          "채팅, 편집, 자동 완성에 사용할 모델을 선택합니다.",
          "짧은 프롬프트로 테스트하고 `ollama ps` 또는 vLLM 로그로 요청이 도착하는지 확인합니다."
        ],
        "codeBlock": "name: Local developer stack\nversion: 1.0.0\nschema: v1\nmodels:\n  - name: Qwen2.5-Coder 7B (Ollama)\n    provider: ollama\n    model: qwen2.5-coder:7b\n    roles:\n      - chat\n      - edit\n      - autocomplete",
        "codeLanguage": "yaml"
      },
      "monitoring": {
        "id": "monitoring",
        "title": "스택을 어떻게 디버깅하고 모니터링합니까?",
        "items": [
          "**로그:** vLLM은 stdout에 출력합니다(모델 로딩, 메모리 부족, CUDA 오류). Ollama 서버 로그 위치는 OS에 따라 다릅니다. [Ollama 문제 해결 문서](https://github.com/ollama/ollama/blob/main/docs/troubleshooting.md)를 참고하십시오.",
          "**지표:** vLLM은 `/metrics`에서 Prometheus 지표를 제공합니다.",
          "**토큰 수:** 사용하는 모델에 맞는 토크나이저를 쓰십시오. 다른 벤더의 토크나이저로 센 값은 다를 수 있습니다.",
          "**지연 시간:** 클라이언트에서 각 요청 전후의 타임스탬프를 기록해 시간이 어디서 소요되는지 찾습니다."
        ]
      },
      "compliance": {
        "id": "compliance",
        "title": "로컬 스택이 우리의 컴플라이언스 요건을 충족합니까?",
        "items": [
          "직접 관리하는 하드웨어에서 모델을 실행하면 프롬프트와 코드가 별도의 모델 공급자가 아니라 직접 운영하는 서버로 갑니다. 컴플라이언스 평가가 단순해질 수 있지만, 그것만으로 GDPR, HIPAA, PIPL 등의 규정을 충족하지는 않습니다.",
          "텔레메트리, 업데이트 확인, 플러그인, 벤더 서비스를 통해 요청을 보내는 에디터 기능을 확인하십시오. 각 체계가 요구하는 바는 [로컬 LLM 기업 컴플라이언스](/ko/local-llms/enterprise-compliance-local-llms)를 참고하십시오. 법률 자문이 아닙니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 설정 실수",
        "items": [
          "게임이나 다른 무거운 프로세스와 GPU를 공유해 메모리 부족 오류를 일으키는 것.",
          "타임아웃 없이 클라이언트 요청을 보내는 것. 설정하십시오(예: Python `requests`의 `timeout=60`).",
          "vLLM이 모델을 여러 GPU에 자동으로 나눈다고 가정하는 것. `--tensor-parallel-size`가 필요합니다.",
          "인증과 TLS 없이 서버를 0.0.0.0에 바인딩하는 것.",
          "Ollama의 기본 컨텍스트 길이가 고정이라고 가정하는 것. VRAM에 따라 다릅니다.",
          "도구 라이선스와 모델 라이선스를 혼동하는 것. 각 모델은 모델 카드에 자체 라이선스가 있습니다."
        ]
      },
      "faqSection": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Ollama와 vLLM 중 무엇을 써야 합니까?",
            "a": "Ollama는 한 대의 기기를 쓰는 한 사람에게 맞습니다. vLLM은 여러 사람이 호출하는 공유 GPU 서버에 맞습니다. 둘 다 지원되는 요청 유형에 대해 OpenAI 호환 엔드포인트를 제공합니다."
          },
          {
            "q": "vLLM 앞에 FastAPI가 필요합니까?",
            "a": "아니요. vLLM이 OpenAI 호환 엔드포인트를 자체적으로 제공합니다. 맞춤 로직이 필요할 때만 래퍼를 추가하십시오."
          },
          {
            "q": "Ollama의 기본 컨텍스트 길이는 얼마입니까?",
            "a": "VRAM에 따라 다릅니다. Ollama 문서에 따르면 24 GiB 미만은 4k 토큰, 24 GiB부터 32k, 48 GiB부터 256k입니다. OLLAMA_CONTEXT_LENGTH로 변경합니다."
          },
          {
            "q": "서버를 팀에 공개해도 됩니까?",
            "a": "인증과 TLS 뒤에서만(예: 리버스 프록시) 가능합니다. 0.0.0.0에 바인딩한 서버는 기본적으로 인증이 없습니다."
          },
          {
            "q": "이 도구들은 어떤 라이선스를 씁니까?",
            "a": "Ollama와 llama.cpp는 MIT, vLLM과 Continue는 Apache-2.0, Open WebUI는 브랜딩 조항이 있는 BSD-3-Clause 계열 라이선스입니다. 모델에는 자체 라이선스가 있습니다."
          },
          {
            "q": "로컬 스택이면 회사 코드가 규정을 충족합니까?",
            "a": "그것만으로는 아닙니다. 별도의 모델 공급자를 경로에서 뺄 수는 있지만, 법적 근거, 보안, 문서화는 여전히 적용됩니다. 컴플라이언스 페이지를 참고하십시오. 법률 자문이 아닙니다."
          }
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 자료",
        "items": [
          "[로컬 LLM을 위한 최고의 AI 코딩 어시스턴트](/ko/local-llms/best-ai-coding-assistant-local-llm)",
          "[로컬 LLM으로 OpenAI 호환 API 사용](/ko/local-llms/local-llm-openai-compatible-api)",
          "[Ollama 설치 및 설정 가이드](/ko/local-llms/how-to-install-ollama)",
          "[VS Code 및 Cursor와 로컬 LLM](/ko/local-llms/local-llms-with-vscode-cursor)",
          "[LoRA로 로컬 LLM 파인튜닝](/ko/local-llms/fine-tuning-local-llms-lora)",
          "[헤드리스 로컬 LLM: UI 없이 모델 실행하기 (2026)](/ko/local-llms/headless-local-llms) -- 헤드리스 로컬 LLM 배포",
          "[Xinference: Llama, Qwen 및 ChatGLM 로컬 실행](/ko/local-llms/xinference-llama-qwen-chatglm-mistral) -- Xinference로 오픈소스 모델을 배포하세요."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Ollama releases](https://github.com/ollama/ollama/releases)",
          "[Ollama context length](https://docs.ollama.com/context-length)",
          "[vLLM OpenAI-compatible server](https://docs.vllm.ai/en/latest/serving/online_serving/)",
          "[vLLM releases](https://github.com/vllm-project/vllm/releases)",
          "[llama.cpp releases](https://github.com/ggml-org/llama.cpp/releases)",
          "[Open WebUI licence](https://github.com/open-webui/open-webui/blob/main/LICENSE)",
          "[Continue documentation](https://docs.continue.dev)",
          "[Continue repository](https://github.com/continuedev/continue)",
          "[vLLM security guide](https://docs.vllm.ai/en/latest/usage/security/)",
          "[FastAPI releases](https://github.com/fastapi/fastapi/releases)",
          "[nginx releases](https://github.com/nginx/nginx/releases)",
          "[Prometheus releases](https://github.com/prometheus/prometheus/releases)"
        ]
      }
    },
    "itemListSchema": {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "로컬 LLM 개발 스택",
      "numberOfItems": 3,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "1단계: 한 대의 기기에서 Ollama",
          "description": "Ollama는 localhost에서 모델과 API를 제공합니다."
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "2단계: vLLM 서버",
          "description": "vLLM은 GPU 하드웨어에서 OpenAI 호환 엔드포인트를 제공합니다."
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "3단계: 팀용 공유 서비스",
          "description": "리버스 프록시, 인증, 지표가 vLLM을 팀 서비스로 만듭니다."
        }
      ]
    },
    "dateModified": "2026-12-11"
  }
}
