// vLLM Semantic Router review — open-source decision layer that routes each request to one of several models (vllm-project)
// Slug: vllm-semantic-router-review
// Sources read 2026-12-25, no hands-on testing: vllm-sr.ai docs (install, quickstart, configuration, Ollama, gateway modes, security), GitHub vllm-project/semantic-router
// (README, release v0.5.0 of 2026-12-02, commits, security advisory GHSA-xr66-pq9r-2c8j, container start code).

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
    "originalSource": "https://vllm-sr.ai/",
    "nugget": {
      "angle": "Local or Cloud, per Request",
      "fact": "The router reads each request and picks or combines local and cloud models by your policy, behind one OpenAI- and Anthropic-compatible API; its default decision model can run on a CPU.",
      "sourceUrl": "https://github.com/vllm-project/semantic-router",
      "readDate": "2027-01-01"
    },
    "title": "vLLM Semantic Router Review: Local or Cloud, per Request",
    "seoTitle": "vLLM Semantic Router Review: Local or Cloud, per Request",
    "intro": "[vLLM Semantic Router](https://vllm-sr.ai/) is an Apache-2.0 open-source router that picks or combines models for each request. You give your apps one address and your policy decides which of your configured models answers.",
    "metaDescription": "vLLM Semantic Router reads each request and picks a local or cloud model by your rules. Ollama setup, memory needs and the security steps.",
    "twitterDescription": "vLLM Semantic Router review: one API that picks a local or cloud model per request, with Docker setup, memory needs and security steps.",
    "audience": "Developers and home-lab owners who run more than one model and want one endpoint that chooses between them.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM Semantic Router review",
    "targetKeywords": [
      "vllm semantic router",
      "vllm-sr",
      "semantic router ollama",
      "llm router local models",
      "vllm sr install",
      "vllm semantic router review"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**vLLM Semantic Router reads each request and sends it to the local or cloud model your rules choose, behind one OpenAI- and Anthropic-compatible address.** **It is free, runs in Docker and can run its default decision model on a CPU; before others can reach it, set client keys or bind the listener to 127.0.0.1, because the documented minimal configuration uses 0.0.0.0 and keys default to none.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can vLLM Semantic Router run with only local models?",
        "answer": "Yes, and its strength is choosing per request: it reads each one and picks a local or cloud model by your rules. You can connect Ollama or a vLLM server as the model source, and the router runs its default decision model itself, on a CPU if needed. Recipes also offer hosted and mixed model sets, so check which style you choose.",
        "bullets": [
          "Needs Docker or Podman and Python 3.10 or newer on Linux, macOS or WSL2.",
          "On a CPU the default decision model needs about 12 GiB of memory for the router.",
          "Latest release found: 0.5.0 of 2 December 2026."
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
        "label": "What Is vLLM Semantic Router?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up vLLM Semantic Router with Ollama",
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
        "label": "Features the Sources Describe",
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
            "text": "vLLM Semantic Router is a gateway with its own decision model that routes each request to one of the models you configure."
          },
          {
            "type": "plain-terms",
            "text": "Your app talks to one address; easy requests can go to a small local model and harder ones to a stronger model, following rules you set."
          }
        ],
        "items": [
          "Endpoint: OpenAI- and Anthropic-compatible API on port 8899, dashboard on port 8700.",
          "Local models: Ollama and vLLM servers can be connected in the dashboard.",
          "Weight: it is a Docker stack with its own models, much heavier than a plain proxy.",
          "Activity: release 0.5.0 on 2 December 2026, commits on 25 December 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested vLLM Semantic Router. This review rests on the official documentation, the repository and its security advisory, read between 25 December 2026 and 1 January 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Close the listener.** The [configuration page](https://vllm-sr.ai/docs/installation/configuration/) shows a minimal example with `address: 0.0.0.0` on port 8899, and listed client API keys default to none. Set `api_keys` or use `127.0.0.1`; see [security hardening](https://vllm-sr.ai/docs/installation/security-hardening/). The dashboard itself binds to `127.0.0.1` by default.",
          "**Restrict Ollama.** The [Ollama guide](https://vllm-sr.ai/docs/installation/ollama/) has you set `OLLAMA_HOST=0.0.0.0:11434` so Docker can reach it, and warns that Ollama has no authentication. Limit the port with a firewall.",
          "**Update old Istio setups.** A [high-severity advisory](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j) says the Istio configuration up to version 0.4.0 could let a client header bypass the router. The configuration shipped with 0.5.0 uses a distinct filter name.",
          "**Read before piping to a shell.** The install command downloads a script and runs it; it can add Python or Docker packages."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "What Is vLLM Semantic Router?",
        "content": [
          "**The router looks at each request, applies your policy and picks a model or a combination of models.** It serves the API itself by default and can also sit behind an external gateway.",
          "The project lives in the vllm-project organization on GitHub. It routes requests; the models that answer run elsewhere, for example in Ollama, vLLM or a hosted service."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install the command-line tool, start the stack with Docker, then connect your models in the local dashboard.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Website",
            "How to get it": "[vllm-sr.ai](https://vllm-sr.ai/)"
          },
          {
            "Option": "Install script (stable channel)",
            "How to get it": "`curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`"
          },
          {
            "Option": "Python package",
            "How to get it": "`pip install vllm-sr==0.5.0`"
          },
          {
            "Option": "Install guide",
            "How to get it": "[Installation](https://vllm-sr.ai/docs/installation/) (Linux, macOS, WSL2)"
          },
          {
            "Option": "Ollama setup",
            "How to get it": "[Configure models with Ollama](https://vllm-sr.ai/docs/installation/ollama/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[vllm-project/semantic-router](https://github.com/vllm-project/semantic-router), Apache-2.0"
          },
          {
            "Option": "Price",
            "How to get it": "Free; hosted model providers bill separately"
          }
        ],
        "note": "Terminal setup: after `vllm-sr serve`, the dashboard on `http://localhost:8700` asks you to create the first administrator and add your models. Upgrading from 0.4 needs the project's migration guide."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up vLLM Semantic Router with Ollama",
        "numberedItems": [
          "Install Docker (or Podman on Linux) and Python 3.10 or newer on Linux, macOS or WSL2.",
          "Install the command-line tool: `curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`. Read the script first if you prefer, or use pip.",
          "Install Ollama, pull a model such as `ollama pull llama3.2:3b`, and set `OLLAMA_HOST=0.0.0.0:11434` so the container can reach it. Restrict that port with a firewall.",
          "Run `vllm-sr serve` and open the dashboard at `http://localhost:8700`; create the first administrator.",
          "Add your model: provider Ollama, base URL `host.docker.internal:11434`, model name exactly as the Ollama tag.",
          "Choose routing (`From scratch` is enough for one model), keep the recommended decision model and activate.",
          "Send a test request to `http://localhost:8899/v1/chat/completions` with the model name or `vllm-sr/auto`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**System:** Linux, macOS or WSL2 with Docker (or Podman on Linux) and Python 3.10 or newer.",
          "**Disk:** about 5 GB for the images, plus 1 to 1.5 GB per built-in model your routes use.",
          "**Memory on CPU:** the default decision model holds about 7 GB once loaded, so give the router about 12 GiB.",
          "**GPU (optional):** NVIDIA with the Container Toolkit (`--platform cuda`) or AMD Instinct MI300X/MI325X with ROCm.",
          "**Mac:** containers get no GPU, so the router runs on the CPU; the quickstart gives about 2 seconds per instruction there."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Backend",
          "How to connect it",
          "Notes"
        ],
        "rows": [
          {
            "Backend": "Ollama",
            "How to connect it": "Provider Ollama, `host.docker.internal:11434`",
            "Notes": "No API key is sent; restrict the port"
          },
          {
            "Backend": "vLLM server",
            "How to connect it": "OpenAI-compatible connection in the dashboard",
            "Notes": "The server runs on your hardware"
          },
          {
            "Backend": "Other OpenAI- or Anthropic-compatible gateway",
            "How to connect it": "Base URL and key",
            "Notes": "Local or hosted, depending on the gateway"
          }
        ],
        "note": "Source: official installation, quickstart and Ollama guides. The router only chooses; the answering models run elsewhere."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "items": [
          "**Routing policies.** Ready-made recipes and your own rules on quality, latency and cost.",
          "**Two API styles.** OpenAI- and Anthropic-compatible endpoints.",
          "**Built-in decision models.** They run in the stack, on CPU, AMD or NVIDIA hardware.",
          "**Dashboard.** Model setup, routing preview and observability.",
          "**Agent harnesses.** `vllm-sr connect` points coding agents at the gateway."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Auto-routing.** Send `\"model\": \"vllm-sr/auto\"` and let your rules pick the model.",
          "**Coding agents.** `vllm-sr connect` points a supported agent at the gateway.",
          "**Start from a recipe.** `vllm-sr serve --recipe software-engineering` loads a ready-made policy; you then bind your own models to it in the dashboard."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Using `localhost:11434` in the config.** Inside the container that means the container itself; use `host.docker.internal:11434`.",
          "**Leaving Ollama on 127.0.0.1.** The container cannot reach a loopback-only server.",
          "**Wrong model name.** It must match the Ollama tag exactly, for example `llama3.2:3b`.",
          "**Sending requests before setup is done.** With a recipe, requests get `503 model_not_ready` until you activate.",
          "**A slow first answer.** Ollama loads the model on demand, so the first request after idle time takes longer."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[LiteLLM](/power-local-llm/litellm-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free and paid (MIT)",
            "Key difference": "Gateway to many provider APIs, with rule-based routing and cost tracking"
          },
          {
            "App": "[LLM Router](/power-local-llm/llm-router-review)",
            "Platforms": "Linux",
            "Price / license": "Free (Apache-2.0)",
            "Key difference": "Smaller Docker gateway for Ollama, vLLM and cloud APIs; authentication is off until enabled"
          },
          {
            "App": "[Olla](/power-local-llm/olla-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free (Apache-2.0)",
            "Key difference": "Proxy and load balancer across your own model servers, with failover"
          }
        ],
        "note": "Pick vLLM Semantic Router when the choice of model should depend on the content of the request, LiteLLM for many provider APIs, LLM Router for a small gateway and Olla for spreading load across your own servers."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does it need a GPU?",
            "a": "No. The default decision model runs on a CPU; the documentation also covers AMD and NVIDIA GPUs."
          },
          {
            "q": "Does it include the chat models that answer?",
            "a": "No. You connect Ollama, vLLM, a gateway or a provider API."
          },
          {
            "q": "Is it the same as vLLM?",
            "a": "No. vLLM serves models; this router decides which model gets a request."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "vLLM Semantic Router suits people who already run several models and want request content to decide which one answers. It is a full Docker stack, so plan memory and lock down the listener and Ollama before others on your network can reach them. If you only need one endpoint for one or two servers, a lighter proxy is less work."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[vllm-sr.ai](https://vllm-sr.ai/): [installation](https://vllm-sr.ai/docs/installation/), [router quickstart](https://vllm-sr.ai/docs/installation/quickstart/), [configuration](https://vllm-sr.ai/docs/installation/configuration/), [Ollama](https://vllm-sr.ai/docs/installation/ollama/), [security hardening](https://vllm-sr.ai/docs/installation/security-hardening/), read 25 December 2026",
          "[GitHub repository](https://github.com/vllm-project/semantic-router): README and commit history (25 December 2026)",
          "[Release v0.5.0](https://github.com/vllm-project/semantic-router/releases/tag/v0.5.0), 2 December 2026",
          "[Security advisory GHSA-xr66-pq9r-2c8j](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LiteLLM Review](/power-local-llm/litellm-review) — gateway to many model APIs",
          "[LLM Router Review](/power-local-llm/llm-router-review) — one endpoint for Ollama, vLLM and cloud",
          "[Olla Review](/power-local-llm/olla-review) — load balancing for local model servers",
          "[Local AI App Directory](/directory) — browse more local AI tools"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "vLLM Semantic Router Review: Local or Cloud, per Request",
      "description": "vLLM Semantic Router reads each request and picks a local or cloud model by your rules. Ollama setup, memory needs and the security steps.",
      "url": "https://www.promptquorum.com/power-local-llm/vllm-semantic-router-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "vLLM Semantic Router"
        },
        {
          "@type": "Thing",
          "name": "LLM router"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        },
        {
          "@type": "Thing",
          "name": "vLLM"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/vllm-semantic-router-review"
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
          "name": "vLLM Semantic Router Review",
          "item": "https://www.promptquorum.com/power-local-llm/vllm-semantic-router-review"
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
    "title": "vLLM Semantic Router Review: lokal oder Cloud je Anfrage",
    "seoTitle": "vLLM Semantic Router Review: lokal oder Cloud je Anfrage",
    "intro": "[vLLM Semantic Router](https://vllm-sr.ai/) ist ein Open-Source-Router unter Apache-2.0-Lizenz, der für jede Anfrage Modelle auswählt oder kombiniert. Ihre Anwendungen sprechen eine Adresse an, und Ihre Richtlinie entscheidet, welches eingerichtete Modell antwortet.",
    "metaDescription": "vLLM Semantic Router liest jede Anfrage und wählt nach Ihren Regeln ein lokales oder Cloud-Modell. Ollama-Einrichtung, Speicher und Sicherheit.",
    "twitterDescription": "vLLM Semantic Router Review: eine API, die je Anfrage lokal oder Cloud wählt, mit Docker-Einrichtung, Speicherbedarf und Sicherheitsschritten.",
    "audience": "Für Entwicklerinnen, Entwickler und Homelab-Betreiber, die mehrere Modelle betreiben und einen Endpunkt wollen, der zwischen ihnen wählt.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM Semantic Router Test",
    "targetKeywords": [
      "vllm semantic router",
      "vllm-sr",
      "semantic router ollama",
      "llm router lokale modelle",
      "vllm sr installieren",
      "vllm semantic router test"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**vLLM Semantic Router liest jede Anfrage und leitet sie nach Ihren Regeln an ein lokales oder Cloud-Modell, hinter einer OpenAI- und Anthropic-kompatiblen Adresse.** **Er ist kostenlos, läuft in Docker und kann sein Standard-Entscheidungsmodell auf der CPU ausführen; bevor andere ihn erreichen, setzen Sie Client-Schlüssel oder binden Sie den Listener an 127.0.0.1, denn das dokumentierte Minimalbeispiel nutzt 0.0.0.0 und Schlüssel sind voreingestellt keine.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft vLLM Semantic Router nur mit lokalen Modellen?",
        "answer": "Ja, und seine Stärke ist die Wahl je Anfrage: Er liest jede und wählt nach Ihren Regeln ein lokales oder Cloud-Modell. Sie können Ollama oder einen vLLM-Server als Modellquelle verbinden; sein Standard-Entscheidungsmodell führt der Router selbst aus, notfalls auf der CPU. Die Rezepte bieten auch gehostete und gemischte Modellsätze, prüfen Sie also die Variante.",
        "bullets": [
          "Benötigt Docker oder Podman und Python 3.10 oder neuer unter Linux, macOS oder WSL2.",
          "Auf der CPU braucht der Router mit dem Standardmodell etwa 12 GiB Arbeitsspeicher.",
          "Neueste gefundene Version: 0.5.0 vom 2. Dezember 2026."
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
        "label": "Was ist vLLM Semantic Router?",
        "anchor": "what-is"
      },
      {
        "label": "Bezug und Installation",
        "anchor": "get-it"
      },
      {
        "label": "vLLM Semantic Router mit Ollama einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardwareanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen laut den Quellen",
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
        "label": "Alternativen im Vergleich",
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
            "text": "vLLM Semantic Router ist ein Gateway mit eigenem Entscheidungsmodell, das jede Anfrage an eines der eingerichteten Modelle leitet."
          },
          {
            "type": "plain-terms",
            "text": "Ihre App spricht eine Adresse an; einfache Anfragen können an ein kleines lokales Modell gehen und schwierige an ein stärkeres, nach Ihren Regeln."
          }
        ],
        "items": [
          "Endpunkt: OpenAI- und Anthropic-kompatible API auf Port 8899, Dashboard auf Port 8700.",
          "Lokale Modelle: Ollama- und vLLM-Server lassen sich im Dashboard verbinden.",
          "Gewicht: ein Docker-Stack mit eigenen Modellen, deutlich schwerer als ein einfacher Proxy.",
          "Aktivität: Version 0.5.0 am 2. Dezember 2026, Commits am 25. Dezember 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat vLLM Semantic Router nicht selbst praktisch getestet. Diese Rezension stützt sich auf die offizielle Dokumentation, das Repository und dessen Sicherheitshinweis, gelesen zwischen dem 25. Dezember 2026 und dem 1. Januar 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Listener schließen.** Die [Konfigurationsseite](https://vllm-sr.ai/docs/installation/configuration/) zeigt ein Minimalbeispiel mit `address: 0.0.0.0` auf Port 8899; Client-API-Schlüssel sind voreingestellt keine. Setzen Sie `api_keys` oder `127.0.0.1`; siehe [Absicherung](https://vllm-sr.ai/docs/installation/security-hardening/). Das Dashboard bindet standardmäßig an `127.0.0.1`.",
          "**Ollama einschränken.** Die [Ollama-Anleitung](https://vllm-sr.ai/docs/installation/ollama/) lässt Sie `OLLAMA_HOST=0.0.0.0:11434` setzen, damit Docker zugreifen kann, und warnt, dass Ollama keine Authentifizierung hat. Begrenzen Sie den Port per Firewall.",
          "**Alte Istio-Setups aktualisieren.** Ein [Sicherheitshinweis mit hoher Einstufung](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j) beschreibt, dass die Istio-Konfiguration bis Version 0.4.0 das Umgehen des Routers durch einen Client-Header zulassen konnte. Die Konfiguration von 0.5.0 nutzt einen eigenen Filternamen.",
          "**Skript vor dem Ausführen lesen.** Der Installationsbefehl lädt ein Skript und führt es aus; es kann Python- oder Docker-Pakete ergänzen."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist vLLM Semantic Router?",
        "content": [
          "**Der Router prüft jede Anfrage, wendet Ihre Richtlinie an und wählt ein Modell oder eine Kombination.** Standardmäßig stellt er die API selbst bereit, er kann auch hinter einem externen Gateway laufen.",
          "Das Projekt liegt auf GitHub in der Organisation vllm-project. Er verteilt Anfragen; die antwortenden Modelle laufen anderswo, etwa in Ollama, vLLM oder bei einem Anbieter."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**Installieren Sie das Kommandozeilenwerkzeug, starten Sie den Stack mit Docker und verbinden Sie Ihre Modelle im lokalen Dashboard.**"
        ],
        "columns": [
          "Option",
          "So geht es"
        ],
        "rows": [
          {
            "Option": "Website",
            "So geht es": "[vllm-sr.ai](https://vllm-sr.ai/)"
          },
          {
            "Option": "Installationsskript (stabiler Kanal)",
            "So geht es": "`curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`"
          },
          {
            "Option": "Python-Paket",
            "So geht es": "`pip install vllm-sr==0.5.0`"
          },
          {
            "Option": "Installationsanleitung",
            "So geht es": "[Installation](https://vllm-sr.ai/docs/installation/) (Linux, macOS, WSL2)"
          },
          {
            "Option": "Ollama einrichten",
            "So geht es": "[Modelle mit Ollama konfigurieren](https://vllm-sr.ai/docs/installation/ollama/)"
          },
          {
            "Option": "Quellcode",
            "So geht es": "[vllm-project/semantic-router](https://github.com/vllm-project/semantic-router), Apache-2.0"
          },
          {
            "Option": "Preis",
            "So geht es": "Kostenlos; gehostete Modellanbieter rechnen separat ab"
          }
        ],
        "note": "Einrichtung im Terminal: Nach `vllm-sr serve` verlangt das Dashboard unter `http://localhost:8700` das Anlegen des ersten Administrators und Ihre Modelle. Für den Umstieg von 0.4 gibt es eine Migrationsanleitung des Projekts."
      },
      "setup": {
        "id": "setup",
        "title": "vLLM Semantic Router mit Ollama einrichten",
        "numberedItems": [
          "Docker (oder Podman unter Linux) und Python 3.10 oder neuer unter Linux, macOS oder WSL2 installieren.",
          "Das Kommandozeilenwerkzeug installieren: `curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`. Lesen Sie das Skript vorher oder nutzen Sie pip.",
          "Ollama installieren, ein Modell laden, etwa `ollama pull llama3.2:3b`, und `OLLAMA_HOST=0.0.0.0:11434` setzen, damit der Container zugreifen kann. Den Port per Firewall begrenzen.",
          "`vllm-sr serve` starten, das Dashboard unter `http://localhost:8700` öffnen und den ersten Administrator anlegen.",
          "Modell hinzufügen: Anbieter Ollama, Basis-URL `host.docker.internal:11434`, Modellname genau wie der Ollama-Tag.",
          "Routing wählen (`From scratch` reicht für ein Modell), empfohlenes Entscheidungsmodell behalten und aktivieren.",
          "Testanfrage an `http://localhost:8899/v1/chat/completions` mit dem Modellnamen oder `vllm-sr/auto` senden."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardwareanforderungen",
        "items": [
          "**System:** Linux, macOS oder WSL2 mit Docker (oder Podman unter Linux) und Python 3.10 oder neuer.",
          "**Speicherplatz:** etwa 5 GB für die Images plus 1 bis 1,5 GB je eingebautem Modell, das Ihre Routen nutzen.",
          "**Arbeitsspeicher auf der CPU:** Das Standard-Entscheidungsmodell belegt geladen etwa 7 GB, planen Sie für den Router etwa 12 GiB ein.",
          "**GPU (optional):** NVIDIA mit Container Toolkit (`--platform cuda`) oder AMD Instinct MI300X/MI325X mit ROCm.",
          "**Mac:** Container erhalten keine GPU, der Router läuft auf der CPU; der Schnellstart nennt dort etwa 2 Sekunden je Anweisung."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle",
        "columns": [
          "Backend",
          "Anbindung",
          "Hinweis"
        ],
        "rows": [
          {
            "Backend": "Ollama",
            "Anbindung": "Anbieter Ollama, `host.docker.internal:11434`",
            "Hinweis": "Es wird kein API-Schlüssel gesendet; Port begrenzen"
          },
          {
            "Backend": "vLLM-Server",
            "Anbindung": "OpenAI-kompatible Verbindung im Dashboard",
            "Hinweis": "Der Server läuft auf Ihrer Hardware"
          },
          {
            "Backend": "Anderes OpenAI- oder Anthropic-kompatibles Gateway",
            "Anbindung": "Basis-URL und Schlüssel",
            "Hinweis": "Lokal oder gehostet, je nach Gateway"
          }
        ],
        "note": "Quelle: offizielle Installations-, Schnellstart- und Ollama-Anleitung. Der Router wählt nur; die antwortenden Modelle laufen anderswo."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "items": [
          "**Routing-Richtlinien.** Fertige Rezepte und eigene Regeln zu Qualität, Latenz und Kosten.",
          "**Zwei API-Formate.** OpenAI- und Anthropic-kompatible Endpunkte.",
          "**Eingebaute Entscheidungsmodelle.** Sie laufen im Stack auf CPU, AMD- oder NVIDIA-Hardware.",
          "**Dashboard.** Modelleinrichtung, Routing-Vorschau und Beobachtbarkeit.",
          "**Agenten-Anbindung.** `vllm-sr connect` richtet Coding-Agenten auf das Gateway."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Automatisches Routing.** Senden Sie `\"model\": \"vllm-sr/auto\"` und lassen Sie Ihre Regeln das Modell wählen.",
          "**Coding-Agenten.** `vllm-sr connect` richtet einen unterstützten Agenten auf das Gateway.",
          "**Mit einem Rezept starten.** `vllm-sr serve --recipe software-engineering` lädt eine fertige Richtlinie; Ihre Modelle ordnen Sie im Dashboard zu."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**`localhost:11434` in der Konfiguration.** Im Container ist damit der Container selbst gemeint; verwenden Sie `host.docker.internal:11434`.",
          "**Ollama nur auf 127.0.0.1.** Einen reinen Loopback-Server erreicht der Container nicht.",
          "**Falscher Modellname.** Er muss genau dem Ollama-Tag entsprechen, etwa `llama3.2:3b`.",
          "**Anfragen vor Abschluss der Einrichtung.** Bei einem Rezept kommt bis zur Aktivierung `503 model_not_ready`.",
          "**Langsame erste Antwort.** Ollama lädt das Modell bei Bedarf, deshalb dauert die erste Anfrage nach einer Pause länger."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[LiteLLM](/de/power-local-llm/litellm-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos und kostenpflichtig (MIT)",
            "Wichtigster Unterschied": "Gateway zu vielen Anbieter-APIs mit regelbasiertem Routing und Kostenübersicht"
          },
          {
            "App": "[LLM Router](/de/power-local-llm/llm-router-review)",
            "Plattformen": "Linux",
            "Preis / Lizenz": "Kostenlos (Apache-2.0)",
            "Wichtigster Unterschied": "Kleineres Docker-Gateway für Ollama, vLLM und Cloud-APIs; Authentifizierung ist bis zur Aktivierung aus"
          },
          {
            "App": "[Olla](/de/power-local-llm/olla-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos (Apache-2.0)",
            "Wichtigster Unterschied": "Proxy und Lastverteiler über eigene Modellserver mit Ausfallübernahme"
          }
        ],
        "note": "vLLM Semantic Router, wenn der Inhalt der Anfrage über das Modell entscheiden soll, LiteLLM für viele Anbieter-APIs, LLM Router für ein kleines Gateway und Olla zum Verteilen auf eigene Server."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Braucht er eine GPU?",
            "a": "Nein. Das Standard-Entscheidungsmodell läuft auf der CPU; die Dokumentation behandelt auch AMD- und NVIDIA-GPUs."
          },
          {
            "q": "Sind die antwortenden Chatmodelle enthalten?",
            "a": "Nein. Sie verbinden Ollama, vLLM, ein Gateway oder eine Anbieter-API."
          },
          {
            "q": "Ist das dasselbe wie vLLM?",
            "a": "Nein. vLLM stellt Modelle bereit; dieser Router entscheidet, welches Modell eine Anfrage erhält."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "vLLM Semantic Router passt, wenn Sie schon mehrere Modelle betreiben und der Inhalt der Anfrage entscheiden soll, welches antwortet. Er ist ein vollständiger Docker-Stack: Planen Sie Speicher ein und sichern Sie Listener und Ollama, bevor andere im Netz sie erreichen. Für einen Endpunkt vor ein oder zwei Servern ist ein schlankerer Proxy weniger Arbeit."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[vllm-sr.ai](https://vllm-sr.ai/): [Installation](https://vllm-sr.ai/docs/installation/), [Router-Schnellstart](https://vllm-sr.ai/docs/installation/quickstart/), [Konfiguration](https://vllm-sr.ai/docs/installation/configuration/), [Ollama](https://vllm-sr.ai/docs/installation/ollama/), [Absicherung](https://vllm-sr.ai/docs/installation/security-hardening/), gelesen am 25. Dezember 2026",
          "[GitHub-Repository](https://github.com/vllm-project/semantic-router): README und Commit-Verlauf (25. Dezember 2026)",
          "[Release v0.5.0](https://github.com/vllm-project/semantic-router/releases/tag/v0.5.0), 2. Dezember 2026",
          "[Sicherheitshinweis GHSA-xr66-pq9r-2c8j](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[LiteLLM im Test](/de/power-local-llm/litellm-review) — Gateway zu vielen Modell-APIs",
          "[LLM Router im Test](/de/power-local-llm/llm-router-review) — ein Endpunkt für Ollama, vLLM und Cloud",
          "[Olla im Test](/de/power-local-llm/olla-review) — Lastverteilung für lokale Modellserver",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI"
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
    "title": "vLLM Semantic Router : avis, local ou cloud par requête",
    "seoTitle": "vLLM Semantic Router : avis, local ou cloud par requête",
    "intro": "[vLLM Semantic Router](https://vllm-sr.ai/) est un routeur open source sous licence Apache-2.0 qui choisit ou combine des modèles à chaque requête. Vos applications s’adressent à une seule adresse et votre politique décide quel modèle configuré répond.",
    "metaDescription": "vLLM Semantic Router lit chaque requête et choisit un modèle local ou cloud selon vos règles. Configuration Ollama, mémoire et sécurité.",
    "twitterDescription": "Avis sur vLLM Semantic Router : une API qui choisit local ou cloud à chaque requête, avec installation Docker, mémoire et sécurité.",
    "audience": "Pour les développeurs et les passionnés d’auto-hébergement qui exploitent plusieurs modèles et veulent un point d’accès qui choisit entre eux.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM Semantic Router avis",
    "targetKeywords": [
      "vllm semantic router",
      "vllm-sr",
      "semantic router ollama",
      "routeur llm modèles locaux",
      "installer vllm sr",
      "avis vllm semantic router"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**vLLM Semantic Router lit chaque requête et l’envoie au modèle local ou cloud que vos règles désignent, derrière une seule adresse compatible OpenAI et Anthropic.** **Il est gratuit, s’exécute dans Docker et peut faire tourner son modèle de décision par défaut sur CPU ; avant que d’autres y accèdent, définissez des clés client ou liez l’écoute à 127.0.0.1, car l’exemple minimal documenté utilise 0.0.0.0 et aucune clé n’est définie par défaut.**",
    "quickAnswerTop": {
      "fr": {
        "question": "vLLM Semantic Router fonctionne-t-il avec des modèles locaux seuls ?",
        "answer": "Oui, et son atout est de choisir à chaque requête : il la lit et désigne un modèle local ou cloud selon vos règles. Vous pouvez connecter Ollama ou un serveur vLLM comme source de modèles, et le routeur exécute lui-même son modèle de décision par défaut, sur CPU si nécessaire. Les recettes proposent aussi des ensembles hébergés ou mixtes : vérifiez le style choisi.",
        "bullets": [
          "Il faut Docker ou Podman et Python 3.10 ou plus sous Linux, macOS ou WSL2.",
          "Sur CPU, le modèle de décision par défaut demande environ 12 Gio de mémoire pour le routeur.",
          "Dernière version trouvée : 0.5.0 du 2 décembre 2026."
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
        "label": "Avant d'installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que vLLM Semantic Router ?",
        "anchor": "what-is"
      },
      {
        "label": "Obtenir l'outil",
        "anchor": "get-it"
      },
      {
        "label": "Configurer vLLM Semantic Router avec Ollama",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions décrites par les sources",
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
            "text": "vLLM Semantic Router est une passerelle dotée de son propre modèle de décision qui dirige chaque requête vers l’un des modèles configurés."
          },
          {
            "type": "plain-terms",
            "text": "Votre application vise une seule adresse ; les demandes simples peuvent aller à un petit modèle local et les plus difficiles à un modèle plus puissant, selon vos règles."
          }
        ],
        "items": [
          "Point d’accès : API compatible OpenAI et Anthropic sur le port 8899, tableau de bord sur le port 8700.",
          "Modèles locaux : serveurs Ollama et vLLM à connecter dans le tableau de bord.",
          "Poids : une pile Docker avec ses propres modèles, bien plus lourde qu’un simple proxy.",
          "Activité : version 0.5.0 le 2 décembre 2026, commits le 25 décembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas pris en main vLLM Semantic Router. Cet article s’appuie sur la documentation officielle, le dépôt et son avis de sécurité, consultés entre le 25 décembre 2026 et le 1er janvier 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer",
        "items": [
          "**Fermez l’écoute.** La [page de configuration](https://vllm-sr.ai/docs/installation/configuration/) montre un exemple minimal avec `address: 0.0.0.0` sur le port 8899, et les clés d’API client valent « aucune » par défaut. Définissez `api_keys` ou `127.0.0.1` ; voir [le durcissement](https://vllm-sr.ai/docs/installation/security-hardening/). Le tableau de bord écoute sur `127.0.0.1` par défaut.",
          "**Limitez Ollama.** Le [guide Ollama](https://vllm-sr.ai/docs/installation/ollama/) fait définir `OLLAMA_HOST=0.0.0.0:11434` pour que Docker y accède, et avertit qu’Ollama n’a pas d’authentification. Filtrez le port avec un pare-feu.",
          "**Mettez à jour les anciens déploiements Istio.** Un [avis de gravité élevée](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j) indique que la configuration Istio jusqu’à la version 0.4.0 pouvait permettre à un en-tête client de contourner le routeur. Celle de la 0.5.0 utilise un nom de filtre distinct.",
          "**Lisez le script avant de l’exécuter.** La commande d’installation télécharge un script et le lance ; il peut ajouter des paquets Python ou Docker."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qu'est-ce que vLLM Semantic Router ?",
        "content": [
          "**Le routeur examine chaque requête, applique votre politique et choisit un modèle ou une combinaison.** Il sert l’API lui-même par défaut et peut aussi se placer derrière une passerelle externe.",
          "Le projet se trouve dans l’organisation vllm-project sur GitHub. Il répartit les requêtes ; les modèles qui répondent tournent ailleurs, par exemple dans Ollama, vLLM ou un service hébergé."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l'outil",
        "content": [
          "**Installez l’outil en ligne de commande, démarrez la pile avec Docker puis connectez vos modèles dans le tableau de bord local.**"
        ],
        "columns": [
          "Option",
          "Comment faire"
        ],
        "rows": [
          {
            "Option": "Site web",
            "Comment faire": "[vllm-sr.ai](https://vllm-sr.ai/)"
          },
          {
            "Option": "Script d’installation (canal stable)",
            "Comment faire": "`curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`"
          },
          {
            "Option": "Paquet Python",
            "Comment faire": "`pip install vllm-sr==0.5.0`"
          },
          {
            "Option": "Guide d’installation",
            "Comment faire": "[Installation](https://vllm-sr.ai/docs/installation/) (Linux, macOS, WSL2)"
          },
          {
            "Option": "Réglage d’Ollama",
            "Comment faire": "[Configurer des modèles avec Ollama](https://vllm-sr.ai/docs/installation/ollama/)"
          },
          {
            "Option": "Code source",
            "Comment faire": "[vllm-project/semantic-router](https://github.com/vllm-project/semantic-router), Apache-2.0"
          },
          {
            "Option": "Prix",
            "Comment faire": "Gratuit ; les fournisseurs de modèles hébergés facturent à part"
          }
        ],
        "note": "Installation en terminal : après `vllm-sr serve`, le tableau de bord sur `http://localhost:8700` demande de créer le premier administrateur et d’ajouter vos modèles. Depuis la 0.4, suivez le guide de migration du projet."
      },
      "setup": {
        "id": "setup",
        "title": "Configurer vLLM Semantic Router avec Ollama",
        "numberedItems": [
          "Installez Docker (ou Podman sous Linux) et Python 3.10 ou plus sous Linux, macOS ou WSL2.",
          "Installez l’outil en ligne de commande : `curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`. Lisez d’abord le script si vous préférez, ou utilisez pip.",
          "Installez Ollama, téléchargez un modèle, par exemple `ollama pull llama3.2:3b`, et définissez `OLLAMA_HOST=0.0.0.0:11434` pour que le conteneur y accède. Limitez ce port avec un pare-feu.",
          "Lancez `vllm-sr serve`, ouvrez le tableau de bord sur `http://localhost:8700` et créez le premier administrateur.",
          "Ajoutez votre modèle : fournisseur Ollama, URL `host.docker.internal:11434`, nom identique au tag Ollama.",
          "Choisissez le routage (`From scratch` suffit pour un modèle), gardez le modèle de décision recommandé et activez.",
          "Envoyez une requête de test à `http://localhost:8899/v1/chat/completions` avec le nom du modèle ou `vllm-sr/auto`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "items": [
          "**Système :** Linux, macOS ou WSL2 avec Docker (ou Podman sous Linux) et Python 3.10 ou plus.",
          "**Disque :** environ 5 Go pour les images, plus 1 à 1,5 Go par modèle intégré utilisé par vos routes.",
          "**Mémoire sur CPU :** le modèle de décision par défaut occupe environ 7 Go une fois chargé ; prévoyez environ 12 Gio pour le routeur.",
          "**GPU (facultatif) :** NVIDIA avec Container Toolkit (`--platform cuda`) ou AMD Instinct MI300X/MI325X avec ROCm.",
          "**Mac :** les conteneurs n’ont pas de GPU, le routeur tourne sur CPU ; le guide de démarrage indique environ 2 secondes par instruction."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "columns": [
          "Backend",
          "Connexion",
          "Remarques"
        ],
        "rows": [
          {
            "Backend": "Ollama",
            "Connexion": "Fournisseur Ollama, `host.docker.internal:11434`",
            "Remarques": "Aucune clé API envoyée ; limitez le port"
          },
          {
            "Backend": "Serveur vLLM",
            "Connexion": "Connexion compatible OpenAI dans le tableau de bord",
            "Remarques": "Le serveur tourne sur votre matériel"
          },
          {
            "Backend": "Autre passerelle compatible OpenAI ou Anthropic",
            "Connexion": "URL de base et clé",
            "Remarques": "Locale ou hébergée selon la passerelle"
          }
        ],
        "note": "Source : guides officiels d’installation, de démarrage et Ollama. Le routeur choisit seulement ; les modèles qui répondent tournent ailleurs."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "items": [
          "**Politiques de routage.** Des recettes prêtes et vos règles sur la qualité, la latence et le coût.",
          "**Deux formats d’API.** Points d’accès compatibles OpenAI et Anthropic.",
          "**Modèles de décision intégrés.** Ils tournent dans la pile, sur CPU, AMD ou NVIDIA.",
          "**Tableau de bord.** Réglage des modèles, aperçu du routage et observabilité.",
          "**Agents de code.** `vllm-sr connect` les oriente vers la passerelle."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Routage automatique.** Envoyez `\"model\": \"vllm-sr/auto\"` et laissez vos règles choisir.",
          "**Agents de code.** `vllm-sr connect` dirige un agent pris en charge vers la passerelle.",
          "**Partir d’une recette.** `vllm-sr serve --recipe software-engineering` charge une politique prête ; vous y associez ensuite vos modèles dans le tableau de bord."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**`localhost:11434` dans la configuration.** Dans le conteneur, cela désigne le conteneur ; utilisez `host.docker.internal:11434`.",
          "**Ollama resté sur 127.0.0.1.** Le conteneur ne peut pas joindre un serveur en boucle locale.",
          "**Mauvais nom de modèle.** Il doit correspondre exactement au tag Ollama, par exemple `llama3.2:3b`.",
          "**Requêtes avant la fin de la configuration.** Avec une recette, la réponse est `503 model_not_ready` jusqu’à l’activation.",
          "**Première réponse lente.** Ollama charge le modèle à la demande ; la première requête après une pause est plus longue."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[LiteLLM](/fr/power-local-llm/litellm-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit et payant (MIT)",
            "Différence principale": "Passerelle vers de nombreuses API, avec routage par règles et suivi des coûts"
          },
          {
            "Application": "[LLM Router](/fr/power-local-llm/llm-router-review)",
            "Plateformes": "Linux",
            "Prix / licence": "Gratuit (Apache-2.0)",
            "Différence principale": "Passerelle Docker plus petite pour Ollama, vLLM et les API cloud ; authentification désactivée tant qu’on ne l’active pas"
          },
          {
            "Application": "[Olla](/fr/power-local-llm/olla-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit (Apache-2.0)",
            "Différence principale": "Proxy et répartiteur de charge entre vos serveurs de modèles, avec bascule"
          }
        ],
        "note": "Choisissez vLLM Semantic Router quand le choix du modèle doit dépendre du contenu de la requête, LiteLLM pour de nombreuses API de fournisseurs, LLM Router pour une petite passerelle et Olla pour répartir la charge entre vos serveurs."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il un GPU ?",
            "a": "Non. Le modèle de décision par défaut tourne sur CPU ; la documentation couvre aussi les GPU AMD et NVIDIA."
          },
          {
            "q": "Les modèles de chat qui répondent sont-ils inclus ?",
            "a": "Non. Vous connectez Ollama, vLLM, une passerelle ou l’API d’un fournisseur."
          },
          {
            "q": "Est-ce la même chose que vLLM ?",
            "a": "Non. vLLM sert des modèles ; ce routeur décide quel modèle reçoit la requête."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "vLLM Semantic Router convient à qui exploite déjà plusieurs modèles et veut que le contenu de la requête décide lequel répond. C’est une pile Docker complète : prévoyez la mémoire et protégez l’écoute et Ollama avant que d’autres machines du réseau y accèdent. Pour un seul point d’accès devant un ou deux serveurs, un proxy plus léger demande moins de travail."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[vllm-sr.ai](https://vllm-sr.ai/) : [installation](https://vllm-sr.ai/docs/installation/), [démarrage du routeur](https://vllm-sr.ai/docs/installation/quickstart/), [configuration](https://vllm-sr.ai/docs/installation/configuration/), [Ollama](https://vllm-sr.ai/docs/installation/ollama/), [durcissement](https://vllm-sr.ai/docs/installation/security-hardening/), lus le 25 décembre 2026",
          "[Dépôt GitHub](https://github.com/vllm-project/semantic-router) : README et historique des commits (25 décembre 2026)",
          "[Version v0.5.0](https://github.com/vllm-project/semantic-router/releases/tag/v0.5.0), 2 décembre 2026",
          "[Avis de sécurité GHSA-xr66-pq9r-2c8j](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur LiteLLM](/fr/power-local-llm/litellm-review) — passerelle vers de nombreuses API",
          "[Avis sur LLM Router](/fr/power-local-llm/llm-router-review) — un point d’accès pour Ollama, vLLM et le cloud",
          "[Avis sur Olla](/fr/power-local-llm/olla-review) — répartition de charge entre serveurs locaux",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale"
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
    "title": "vLLM Semantic Router: reseña, local o nube por solicitud",
    "seoTitle": "vLLM Semantic Router: reseña, local o nube por solicitud",
    "intro": "[vLLM Semantic Router](https://vllm-sr.ai/) es un enrutador de código abierto con licencia Apache-2.0 que elige o combina modelos para cada solicitud. Tus aplicaciones usan una sola dirección y tu política decide qué modelo configurado responde.",
    "metaDescription": "vLLM Semantic Router lee cada solicitud y elige un modelo local o en la nube según tus reglas. Configuración con Ollama, memoria y seguridad.",
    "twitterDescription": "Reseña de vLLM Semantic Router: una API que elige local o nube en cada solicitud, con instalación en Docker, memoria y seguridad.",
    "audience": "Para quien programa o monta servidores en casa, usa varios modelos y quiere un único punto de acceso que elija entre ellos.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM Semantic Router opinión",
    "targetKeywords": [
      "vllm semantic router",
      "vllm-sr",
      "semantic router ollama",
      "router llm modelos locales",
      "instalar vllm sr",
      "vllm semantic router opinión"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**vLLM Semantic Router lee cada solicitud y la envía al modelo local o en la nube que indiquen tus reglas, detrás de una sola dirección compatible con OpenAI y Anthropic.** **Es gratuito, funciona en Docker y puede ejecutar su modelo de decisión por defecto en CPU; antes de que otros accedan, define claves de cliente o limita la escucha a 127.0.0.1, porque el ejemplo mínimo documentado usa 0.0.0.0 y por defecto no hay claves.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿vLLM Semantic Router funciona solo con modelos locales?",
        "answer": "Sí, y su punto fuerte es elegir en cada solicitud: la lee y escoge un modelo local o en la nube según tus reglas. Puedes conectar Ollama o un servidor vLLM como fuente de modelos, y el router ejecuta su propio modelo de decisión, en CPU si hace falta. Las recetas también ofrecen conjuntos alojados o mixtos, así que revisa el estilo que eliges.",
        "bullets": [
          "Requiere Docker o Podman y Python 3.10 o superior en Linux, macOS o WSL2.",
          "En CPU, el modelo de decisión por defecto necesita unos 12 GiB de memoria para el router.",
          "Última versión encontrada: 0.5.0, del 2 de diciembre de 2026."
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
        "label": "¿Qué es vLLM Semantic Router?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar vLLM Semantic Router con Ollama",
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
        "label": "Funciones que describen las fuentes",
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
            "text": "vLLM Semantic Router es una pasarela con su propio modelo de decisión que dirige cada petición a uno de los modelos configurados."
          },
          {
            "type": "plain-terms",
            "text": "Tu aplicación usa una dirección; las peticiones sencillas pueden ir a un modelo local pequeño y las difíciles a uno más capaz, según tus reglas."
          }
        ],
        "items": [
          "Acceso: API compatible con OpenAI y Anthropic en el puerto 8899 y panel en el 8700.",
          "Modelos locales: se conectan servidores Ollama y vLLM desde el panel.",
          "Peso: una pila de Docker con modelos propios, mucho más pesada que un proxy simple.",
          "Actividad: versión 0.5.0 el 2 de diciembre de 2026, commits el 25 de diciembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado vLLM Semantic Router de forma práctica. Esta reseña se basa en la documentación oficial, el repositorio y su aviso de seguridad, consultados entre el 25 de diciembre de 2026 y el 1 de enero de 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Cierra la escucha.** La [página de configuración](https://vllm-sr.ai/docs/installation/configuration/) muestra un ejemplo mínimo con `address: 0.0.0.0` en el puerto 8899, y las claves de API de cliente por defecto son ninguna. Define `api_keys` o `127.0.0.1`; consulta el [endurecimiento](https://vllm-sr.ai/docs/installation/security-hardening/). El panel escucha por defecto en `127.0.0.1`.",
          "**Limita Ollama.** La [guía de Ollama](https://vllm-sr.ai/docs/installation/ollama/) pide fijar `OLLAMA_HOST=0.0.0.0:11434` para que Docker llegue, y advierte que Ollama no tiene autenticación. Restringe el puerto con un cortafuegos.",
          "**Actualiza instalaciones antiguas con Istio.** Un [aviso de gravedad alta](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j) indica que la configuración de Istio hasta la versión 0.4.0 podía permitir que una cabecera del cliente saltara el router. La de 0.5.0 usa un nombre de filtro distinto.",
          "**Lee el script antes de ejecutarlo.** El comando de instalación descarga un script y lo ejecuta; puede añadir paquetes de Python o Docker."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es vLLM Semantic Router?",
        "content": [
          "**El router analiza cada petición, aplica tu política y elige un modelo o una combinación.** Por defecto sirve la API él mismo y también puede ir detrás de una pasarela externa.",
          "El proyecto está en la organización vllm-project de GitHub. Reparte peticiones; los modelos que responden se ejecutan aparte, por ejemplo en Ollama, vLLM o un servicio alojado."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Instala la herramienta de línea de comandos, arranca la pila con Docker y conecta tus modelos en el panel local.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[vllm-sr.ai](https://vllm-sr.ai/)"
          },
          {
            "Opción": "Script de instalación (canal estable)",
            "Cómo obtenerlo": "`curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`"
          },
          {
            "Opción": "Paquete de Python",
            "Cómo obtenerlo": "`pip install vllm-sr==0.5.0`"
          },
          {
            "Opción": "Guía de instalación",
            "Cómo obtenerlo": "[Instalación](https://vllm-sr.ai/docs/installation/) (Linux, macOS, WSL2)"
          },
          {
            "Opción": "Configurar Ollama",
            "Cómo obtenerlo": "[Configurar modelos con Ollama](https://vllm-sr.ai/docs/installation/ollama/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[vllm-project/semantic-router](https://github.com/vllm-project/semantic-router), Apache-2.0"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis; los proveedores de modelos alojados cobran aparte"
          }
        ],
        "note": "Instalación por terminal: tras `vllm-sr serve`, el panel en `http://localhost:8700` pide crear el primer administrador y añadir tus modelos. Para pasar desde 0.4, sigue la guía de migración del proyecto."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar vLLM Semantic Router con Ollama",
        "numberedItems": [
          "Instala Docker (o Podman en Linux) y Python 3.10 o posterior en Linux, macOS o WSL2.",
          "Instala la herramienta de línea de comandos: `curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`. Puedes leer antes el script o usar pip.",
          "Instala Ollama, descarga un modelo, por ejemplo `ollama pull llama3.2:3b`, y define `OLLAMA_HOST=0.0.0.0:11434` para que el contenedor llegue. Restringe ese puerto con un cortafuegos.",
          "Ejecuta `vllm-sr serve`, abre el panel en `http://localhost:8700` y crea el primer administrador.",
          "Añade tu modelo: proveedor Ollama, URL base `host.docker.internal:11434`, nombre igual al tag de Ollama.",
          "Elige el enrutamiento (`From scratch` basta para un modelo), mantén el modelo de decisión recomendado y activa.",
          "Envía una solicitud de prueba a `http://localhost:8899/v1/chat/completions` con el nombre del modelo o `vllm-sr/auto`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Sistema:** Linux, macOS o WSL2 con Docker (o Podman en Linux) y Python 3.10 o posterior.",
          "**Disco:** unos 5 GB para las imágenes, más 1 a 1,5 GB por cada modelo integrado que usen tus rutas.",
          "**Memoria en CPU:** el modelo de decisión por defecto ocupa unos 7 GB al cargarse; reserva unos 12 GiB para el enrutador.",
          "**GPU (opcional):** NVIDIA con Container Toolkit (`--platform cuda`) o AMD Instinct MI300X/MI325X con ROCm.",
          "**Mac:** los contenedores no tienen GPU y el enrutador usa la CPU; la guía rápida indica unos 2 segundos por instrucción."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Soporte de modelos locales",
        "columns": [
          "Backend",
          "Cómo conectarlo",
          "Notas"
        ],
        "rows": [
          {
            "Backend": "Ollama",
            "Cómo conectarlo": "Proveedor Ollama, `host.docker.internal:11434`",
            "Notas": "No se envía clave API; restringe el puerto"
          },
          {
            "Backend": "Servidor vLLM",
            "Cómo conectarlo": "Conexión compatible con OpenAI en el panel",
            "Notas": "El servidor funciona en tu hardware"
          },
          {
            "Backend": "Otra pasarela compatible con OpenAI o Anthropic",
            "Cómo conectarlo": "URL base y clave",
            "Notas": "Local o alojada según la pasarela"
          }
        ],
        "note": "Fuente: guías oficiales de instalación, inicio rápido y Ollama. El enrutador solo elige; los modelos que responden se ejecutan aparte."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describen las fuentes",
        "items": [
          "**Políticas de enrutado.** Recetas listas y reglas propias sobre calidad, latencia y coste.",
          "**Dos formatos de API.** Accesos compatibles con OpenAI y Anthropic.",
          "**Modelos de decisión integrados.** Corren en la pila, en CPU, AMD o NVIDIA.",
          "**Panel.** Configuración de modelos, vista previa del enrutado y observabilidad.",
          "**Agentes de código.** `vllm-sr connect` los dirige a la pasarela."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Enrutamiento automático.** Envía `\"model\": \"vllm-sr/auto\"` y deja que tus reglas elijan.",
          "**Agentes de código.** `vllm-sr connect` dirige un agente compatible hacia la pasarela.",
          "**Partir de una receta.** `vllm-sr serve --recipe software-engineering` carga una política lista; luego asignas tus modelos en el panel."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Usar `localhost:11434` en la configuración.** Dentro del contenedor apunta al propio contenedor; usa `host.docker.internal:11434`.",
          "**Dejar Ollama en 127.0.0.1.** El contenedor no puede llegar a un servidor solo local.",
          "**Nombre de modelo incorrecto.** Debe coincidir exactamente con el tag de Ollama, como `llama3.2:3b`.",
          "**Enviar solicitudes antes de terminar.** Con una receta se recibe `503 model_not_ready` hasta activar.",
          "**Primera respuesta lenta.** Ollama carga el modelo bajo demanda, así que la primera solicitud tras una pausa tarda más."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[LiteLLM](/es/power-local-llm/litellm-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis y de pago (MIT)",
            "Diferencia principal": "Pasarela a muchas API de proveedores, con enrutado por reglas y control de costes"
          },
          {
            "Aplicación": "[LLM Router](/es/power-local-llm/llm-router-review)",
            "Plataformas": "Linux",
            "Precio / licencia": "Gratis (Apache-2.0)",
            "Diferencia principal": "Pasarela Docker más pequeña para Ollama, vLLM y API en la nube; la autenticación está apagada hasta activarla"
          },
          {
            "Aplicación": "[Olla](/es/power-local-llm/olla-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis (Apache-2.0)",
            "Diferencia principal": "Proxy y balanceador entre tus servidores de modelos, con conmutación ante fallos"
          }
        ],
        "note": "Elige vLLM Semantic Router cuando el modelo deba depender del contenido de la solicitud, LiteLLM para muchas API de proveedores, LLM Router para una pasarela pequeña y Olla para repartir carga entre tus servidores."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesita GPU?",
            "a": "No. El modelo de decisión por defecto funciona en CPU; la documentación también cubre GPU de AMD y NVIDIA."
          },
          {
            "q": "¿Incluye los modelos de chat que responden?",
            "a": "No. Conectas Ollama, vLLM, una pasarela o la API de un proveedor."
          },
          {
            "q": "¿Es lo mismo que vLLM?",
            "a": "No. vLLM sirve modelos; este router decide qué modelo recibe cada petición."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "vLLM Semantic Router encaja si ya usas varios modelos y quieres que el contenido de la petición decida cuál responde. Es una pila completa de Docker: reserva memoria y protege la escucha y Ollama antes de que otros equipos de tu red puedan llegar. Si solo necesitas un acceso delante de uno o dos servidores, un proxy más ligero da menos trabajo."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[vllm-sr.ai](https://vllm-sr.ai/): [instalación](https://vllm-sr.ai/docs/installation/), [inicio del router](https://vllm-sr.ai/docs/installation/quickstart/), [configuración](https://vllm-sr.ai/docs/installation/configuration/), [Ollama](https://vllm-sr.ai/docs/installation/ollama/), [endurecimiento](https://vllm-sr.ai/docs/installation/security-hardening/), leídos el 25 de diciembre de 2026",
          "[Repositorio en GitHub](https://github.com/vllm-project/semantic-router): README e historial de commits (25 de diciembre de 2026)",
          "[Versión v0.5.0](https://github.com/vllm-project/semantic-router/releases/tag/v0.5.0), 2 de diciembre de 2026",
          "[Aviso de seguridad GHSA-xr66-pq9r-2c8j](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de LiteLLM](/es/power-local-llm/litellm-review) — pasarela a muchas API de modelos",
          "[Reseña de LLM Router](/es/power-local-llm/llm-router-review) — un acceso para Ollama, vLLM y la nube",
          "[Reseña de Olla](/es/power-local-llm/olla-review) — reparto de carga entre servidores locales",
          "[Directorio de aplicaciones de IA local](/es/directory) — más herramientas de IA local"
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
    "title": "vLLM Semantic Router: análise, local ou nuvem por pedido",
    "seoTitle": "vLLM Semantic Router: análise, local ou nuvem por pedido",
    "intro": "O [vLLM Semantic Router](https://vllm-sr.ai/) é um roteador de código aberto, licença Apache-2.0, que escolhe ou combina modelos a cada pedido. Seus aplicativos usam um único endereço e sua política decide qual modelo configurado responde.",
    "metaDescription": "O vLLM Semantic Router lê cada pedido e escolhe um modelo local ou na nuvem pelas suas regras. Configuração com Ollama, memória e segurança.",
    "twitterDescription": "Análise do vLLM Semantic Router: uma API que escolhe local ou nuvem a cada pedido, com instalação em Docker, memória e segurança.",
    "audience": "Para quem programa ou mantém um laboratório em casa, usa vários modelos e quer um único endereço que escolha entre eles.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM Semantic Router análise",
    "targetKeywords": [
      "vllm semantic router",
      "vllm-sr",
      "semantic router ollama",
      "roteador llm modelos locais",
      "instalar vllm sr",
      "vllm semantic router análise"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O vLLM Semantic Router lê cada pedido e o envia ao modelo local ou na nuvem indicado pelas suas regras, atrás de um único endereço compatível com OpenAI e Anthropic.** **É gratuito, roda em Docker e pode executar o modelo de decisão padrão na CPU; antes que outros o acessem, defina chaves de cliente ou limite a escuta a 127.0.0.1, porque o exemplo mínimo documentado usa 0.0.0.0 e, por padrão, não há chaves.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O vLLM Semantic Router funciona só com modelos locais?",
        "answer": "Sim, e o ponto forte é escolher a cada pedido: ele o lê e seleciona um modelo local ou na nuvem pelas suas regras. Você pode conectar o Ollama ou um servidor vLLM como fonte de modelos, e o roteador executa o próprio modelo de decisão, em CPU se preciso. As receitas também oferecem conjuntos hospedados ou mistos, então confira o estilo escolhido.",
        "bullets": [
          "Exige Docker ou Podman e Python 3.10 ou mais recente em Linux, macOS ou WSL2.",
          "Em CPU, o modelo de decisão padrão pede cerca de 12 GiB de memória para o roteador.",
          "Versão mais recente encontrada: 0.5.0, de 2 de dezembro de 2026."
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
        "label": "O que é o vLLM Semantic Router?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o vLLM Semantic Router com Ollama",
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
        "label": "Recursos descritos pelas fontes",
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
        "label": "Leia também",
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
            "text": "O vLLM Semantic Router é um gateway com modelo de decisão próprio que direciona cada requisição a um dos modelos configurados."
          },
          {
            "type": "plain-terms",
            "text": "Seu aplicativo usa um endereço; pedidos simples podem ir a um modelo local pequeno e os difíceis a um mais capaz, conforme suas regras."
          }
        ],
        "items": [
          "Acesso: API compatível com OpenAI e Anthropic na porta 8899 e painel na 8700.",
          "Modelos locais: servidores Ollama e vLLM são conectados pelo painel.",
          "Peso: uma pilha Docker com modelos próprios, bem mais pesada que um proxy simples.",
          "Atividade: versão 0.5.0 em 2 de dezembro de 2026, commits em 25 de dezembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não fez testes práticos do vLLM Semantic Router. Esta análise se baseia na documentação oficial, no repositório e no aviso de segurança, lidos entre 25 de dezembro de 2026 e 1 de janeiro de 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Feche a escuta.** A [página de configuração](https://vllm-sr.ai/docs/installation/configuration/) mostra um exemplo mínimo com `address: 0.0.0.0` na porta 8899, e as chaves de API de cliente são nenhuma por padrão. Defina `api_keys` ou `127.0.0.1`; veja o [endurecimento](https://vllm-sr.ai/docs/installation/security-hardening/). O painel escuta em `127.0.0.1` por padrão.",
          "**Restrinja o Ollama.** O [guia do Ollama](https://vllm-sr.ai/docs/installation/ollama/) manda definir `OLLAMA_HOST=0.0.0.0:11434` para o Docker alcançá-lo e avisa que o Ollama não tem autenticação. Limite a porta com um firewall.",
          "**Atualize instalações antigas com Istio.** Um [aviso de gravidade alta](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j) informa que a configuração do Istio até a versão 0.4.0 podia permitir que um cabeçalho do cliente contornasse o roteador. A da 0.5.0 usa um nome de filtro distinto.",
          "**Leia o script antes de rodar.** O comando de instalação baixa um script e o executa; ele pode adicionar pacotes de Python ou Docker."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o vLLM Semantic Router?",
        "content": [
          "**O roteador analisa cada requisição, aplica sua política e escolhe um modelo ou uma combinação.** Por padrão ele mesmo serve a API e também pode ficar atrás de um gateway externo.",
          "O projeto fica na organização vllm-project do GitHub. Ele distribui requisições; os modelos que respondem rodam à parte, por exemplo no Ollama, no vLLM ou em um serviço hospedado."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instale a ferramenta de linha de comando, suba a pilha com Docker e conecte seus modelos no painel local.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Site",
            "Como obter": "[vllm-sr.ai](https://vllm-sr.ai/)"
          },
          {
            "Opção": "Script de instalação (canal estável)",
            "Como obter": "`curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`"
          },
          {
            "Opção": "Pacote Python",
            "Como obter": "`pip install vllm-sr==0.5.0`"
          },
          {
            "Opção": "Guia de instalação",
            "Como obter": "[Instalação](https://vllm-sr.ai/docs/installation/) (Linux, macOS, WSL2)"
          },
          {
            "Opção": "Configurar o Ollama",
            "Como obter": "[Configurar modelos com o Ollama](https://vllm-sr.ai/docs/installation/ollama/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[vllm-project/semantic-router](https://github.com/vllm-project/semantic-router), Apache-2.0"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis; provedores de modelos hospedados cobram à parte"
          }
        ],
        "note": "Instalação pelo terminal: depois de `vllm-sr serve`, o painel em `http://localhost:8700` pede a criação do primeiro administrador e os seus modelos. Vindo da 0.4, siga o guia de migração do projeto."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o vLLM Semantic Router com Ollama",
        "numberedItems": [
          "Instale o Docker (ou Podman no Linux) e Python 3.10 ou mais recente no Linux, macOS ou WSL2.",
          "Instale a ferramenta de linha de comando: `curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`. Se quiser, leia o script antes ou use pip.",
          "Instale o Ollama, baixe um modelo, por exemplo `ollama pull llama3.2:3b`, e defina `OLLAMA_HOST=0.0.0.0:11434` para o contêiner alcançá-lo. Restrinja essa porta com firewall.",
          "Execute `vllm-sr serve`, abra o painel em `http://localhost:8700` e crie o primeiro administrador.",
          "Adicione o modelo: provedor Ollama, URL base `host.docker.internal:11434`, nome igual à tag do Ollama.",
          "Escolha o roteamento (`From scratch` basta para um modelo), mantenha o modelo de decisão recomendado e ative.",
          "Envie um pedido de teste a `http://localhost:8899/v1/chat/completions` com o nome do modelo ou `vllm-sr/auto`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Sistema:** Linux, macOS ou WSL2 com Docker (ou Podman no Linux) e Python 3.10 ou mais recente.",
          "**Disco:** cerca de 5 GB para as imagens, mais 1 a 1,5 GB por modelo interno usado pelas rotas.",
          "**Memória na CPU:** o modelo de decisão padrão ocupa cerca de 7 GB depois de carregado; reserve cerca de 12 GiB para o roteador.",
          "**GPU (opcional):** NVIDIA com Container Toolkit (`--platform cuda`) ou AMD Instinct MI300X/MI325X com ROCm.",
          "**Mac:** os contêineres não têm GPU e o roteador usa a CPU; o guia rápido cita cerca de 2 segundos por instrução."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Backend",
          "Como conectar",
          "Observações"
        ],
        "rows": [
          {
            "Backend": "Ollama",
            "Como conectar": "Provedor Ollama, `host.docker.internal:11434`",
            "Observações": "Nenhuma chave de API é enviada; restrinja a porta"
          },
          {
            "Backend": "Servidor vLLM",
            "Como conectar": "Conexão compatível com OpenAI no painel",
            "Observações": "O servidor roda no seu hardware"
          },
          {
            "Backend": "Outro gateway compatível com OpenAI ou Anthropic",
            "Como conectar": "URL base e chave",
            "Observações": "Local ou hospedado, conforme o gateway"
          }
        ],
        "note": "Fonte: guias oficiais de instalação, início rápido e Ollama. O roteador só escolhe; os modelos que respondem rodam em outro lugar."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "items": [
          "**Políticas de roteamento.** Receitas prontas e regras próprias de qualidade, latência e custo.",
          "**Dois formatos de API.** Acessos compatíveis com OpenAI e Anthropic.",
          "**Modelos de decisão embutidos.** Rodam na pilha, em CPU, AMD ou NVIDIA.",
          "**Painel.** Configuração de modelos, prévia do roteamento e observabilidade.",
          "**Agentes de código.** `vllm-sr connect` aponta-os para o gateway."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Roteamento automático.** Envie `\"model\": \"vllm-sr/auto\"` e deixe as regras escolherem.",
          "**Agentes de código.** `vllm-sr connect` aponta um agente compatível para o gateway.",
          "**Começar por uma receita.** `vllm-sr serve --recipe software-engineering` carrega uma política pronta; depois você associa seus modelos no painel."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Usar `localhost:11434` na configuração.** Dentro do contêiner isso é o próprio contêiner; use `host.docker.internal:11434`.",
          "**Deixar o Ollama em 127.0.0.1.** O contêiner não alcança um servidor só local.",
          "**Nome de modelo errado.** Deve ser exatamente a tag do Ollama, como `llama3.2:3b`.",
          "**Enviar pedidos antes de terminar.** Com uma receita, há `503 model_not_ready` até ativar.",
          "**Primeira resposta lenta.** O Ollama carrega o modelo sob demanda, então o primeiro pedido após uma pausa demora mais."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[LiteLLM](/pt/power-local-llm/litellm-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis e pago (MIT)",
            "Principal diferença": "Gateway para muitas APIs de provedores, com roteamento por regras e controle de custos"
          },
          {
            "Aplicativo": "[LLM Router](/pt/power-local-llm/llm-router-review)",
            "Plataformas": "Linux",
            "Preço / licença": "Grátis (Apache-2.0)",
            "Principal diferença": "Gateway Docker menor para Ollama, vLLM e APIs na nuvem; a autenticação fica desligada até ser ativada"
          },
          {
            "Aplicativo": "[Olla](/pt/power-local-llm/olla-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis (Apache-2.0)",
            "Principal diferença": "Proxy e balanceador entre seus servidores de modelos, com failover"
          }
        ],
        "note": "Escolha o vLLM Semantic Router quando o modelo deve depender do conteúdo do pedido, o LiteLLM para muitas APIs de provedores, o LLM Router para um gateway pequeno e o Olla para distribuir carga entre seus servidores."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Precisa de GPU?",
            "a": "Não. O modelo de decisão padrão roda em CPU; a documentação também cobre GPUs AMD e NVIDIA."
          },
          {
            "q": "Os modelos de chat que respondem vêm junto?",
            "a": "Não. Você conecta Ollama, vLLM, um gateway ou a API de um provedor."
          },
          {
            "q": "É a mesma coisa que o vLLM?",
            "a": "Não. O vLLM serve modelos; este roteador decide qual modelo recebe a requisição."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O vLLM Semantic Router serve a quem já roda vários modelos e quer que o conteúdo da requisição decida qual responde. É uma pilha Docker completa: reserve memória e proteja a escuta e o Ollama antes que outras máquinas da rede os alcancem. Para um único acesso na frente de um ou dois servidores, um proxy mais leve dá menos trabalho."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[vllm-sr.ai](https://vllm-sr.ai/): [instalação](https://vllm-sr.ai/docs/installation/), [início do roteador](https://vllm-sr.ai/docs/installation/quickstart/), [configuração](https://vllm-sr.ai/docs/installation/configuration/), [Ollama](https://vllm-sr.ai/docs/installation/ollama/), [endurecimento](https://vllm-sr.ai/docs/installation/security-hardening/), lidos em 25 de dezembro de 2026",
          "[Repositório no GitHub](https://github.com/vllm-project/semantic-router): README e histórico de commits (25 de dezembro de 2026)",
          "[Versão v0.5.0](https://github.com/vllm-project/semantic-router/releases/tag/v0.5.0), 2 de dezembro de 2026",
          "[Aviso de segurança GHSA-xr66-pq9r-2c8j](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do LiteLLM](/pt/power-local-llm/litellm-review) — gateway para muitas APIs de modelos",
          "[Análise do LLM Router](/pt/power-local-llm/llm-router-review) — um acesso para Ollama, vLLM e nuvem",
          "[Análise do Olla](/pt/power-local-llm/olla-review) — distribuição de carga entre servidores locais",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local"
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
    "title": "vLLM Semantic Router レビュー：自動選択",
    "seoTitle": "vLLM Semantic Router レビュー：自動選択",
    "intro": "[vLLM Semantic Router](https://vllm-sr.ai/) は Apache-2.0 のオープンソースルーターで、依頼ごとにモデルを選択または組み合わせます。アプリは一つのアドレスを使い、どの設定済みモデルが答えるかはポリシーが決めます。",
    "metaDescription": "vLLM Semantic Router は依頼の内容を読み、ルールに従ってローカルかクラウドのモデルを選びます。Ollama 設定、必要メモリ、安全対策を解説。",
    "twitterDescription": "vLLM Semantic Router レビュー：依頼ごとにモデルを選ぶ単一 API。Docker 導入、必要メモリ、安全対策。",
    "audience": "複数のモデルを動かし、その中から自動で選ぶ一つの接続先がほしい開発者や自宅サーバー利用者向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM Semantic Router レビュー",
    "targetKeywords": [
      "vllm semantic router",
      "vllm-sr",
      "semantic router ollama",
      "LLMルーター ローカルモデル",
      "vllm sr インストール",
      "vllm semantic router レビュー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**vLLM Semantic Router は依頼の内容を読み、ルールで決めたローカルかクラウドのモデルへ送ります。OpenAI と Anthropic 互換のアドレスは一つです。** **無料で Docker 上で動き、標準の判定モデルは CPU でも実行できます。ただし文書の最小設定例は 0.0.0.0 を使い、キーは初期状態で未設定のため、他の人が届く前にクライアントキーを設定するか 127.0.0.1 に限定してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "vLLM Semantic Routerはローカルモデルだけで使えますか？",
        "answer": "はい。強みは依頼ごとの選択で、内容を読んでルールに従いローカルかクラウドのモデルを選びます。モデルの接続先にOllamaやvLLMサーバーを指定でき、判定用の既定モデルはルーター自身がCPUでも実行します。レシピにはクラウドや混在の構成もあるため、選ぶ種類を確認してください。",
        "bullets": [
          "Linux、macOS、WSL2で、DockerかPodmanとPython 3.10以上が必要です。",
          "CPUで既定の判定モデルを使う場合、ルーターに約12GiBのメモリが必要です。",
          "確認できた最新版は2026年12月2日の0.5.0です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "vLLM Semantic Routerとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Ollama と組み合わせる設定手順",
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
        "label": "情報源が説明する機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
            "text": "vLLM Semantic Routerは、自前の判定モデルで各リクエストを設定済みのモデルの一つへ振り分けるゲートウェイです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリは一つのアドレスに送るだけです。簡単な依頼は小さなローカルモデル、難しい依頼は高性能なモデルへと、決めた規則で振り分けられます。"
          }
        ],
        "items": [
          "接続先：ポート8899でOpenAI・Anthropic互換API、ポート8700で管理画面。",
          "ローカルモデル：OllamaとvLLMのサーバーを管理画面で接続します。",
          "重さ：専用モデルを含むDocker構成で、単純なプロキシよりずっと重くなります。",
          "活動：2026年12月2日に0.5.0、12月25日にもコミットがあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum は vLLM Semantic Router を実機で試していません。本記事は公式ドキュメント、リポジトリ、セキュリティ勧告を2026年12月25日から2027年1月1日に確認した内容に基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "items": [
          "**待ち受けを閉じます。** [設定ページ](https://vllm-sr.ai/docs/installation/configuration/)の最小例はポート8899で`address: 0.0.0.0`で、クライアントAPIキーは既定でなしです。`api_keys`を設定するか`127.0.0.1`にしてください（[堅牢化](https://vllm-sr.ai/docs/installation/security-hardening/)）。管理画面は既定で`127.0.0.1`です。",
          "**Ollamaを制限します。** [Ollamaの手順](https://vllm-sr.ai/docs/installation/ollama/)はDockerから届くように`OLLAMA_HOST=0.0.0.0:11434`を設定させ、Ollamaに認証がないことを警告しています。ファイアウォールでポートを絞ります。",
          "**古いIstio構成は更新します。** [深刻度「高」の勧告](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j)は、0.4.0までのIstio設定ではクライアントのヘッダーでルーターを回避される恐れがあったとしています。0.5.0の設定は別のフィルター名を使います。",
          "**実行前にスクリプトを読みます。** インストールコマンドはスクリプトを取得して実行し、PythonやDockerのパッケージを追加することがあります。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "vLLM Semantic Routerとは",
        "content": [
          "**ルーターは各リクエストを調べ、方針に従ってモデルか組み合わせを選びます。** 既定では自身がAPIを提供し、外部ゲートウェイの後ろに置くこともできます。",
          "プロジェクトはGitHubのvllm-project組織にあります。振り分けが役割で、答えるモデルはOllama、vLLM、クラウドサービスなど別の場所で動きます。日本語の依頼の判定精度は確認していません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**コマンドラインツールを入れ、Dockerで構成を起動し、ローカルの管理画面でモデルを接続します。**"
        ],
        "columns": [
          "項目",
          "入手・利用方法"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "入手・利用方法": "[vllm-sr.ai](https://vllm-sr.ai/)"
          },
          {
            "項目": "インストールスクリプト（安定版）",
            "入手・利用方法": "`curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`"
          },
          {
            "項目": "Pythonパッケージ",
            "入手・利用方法": "`pip install vllm-sr==0.5.0`"
          },
          {
            "項目": "インストール手順",
            "入手・利用方法": "[インストール](https://vllm-sr.ai/docs/installation/)（Linux、macOS、WSL2）"
          },
          {
            "項目": "Ollamaの設定",
            "入手・利用方法": "[Ollamaでモデルを設定](https://vllm-sr.ai/docs/installation/ollama/)"
          },
          {
            "項目": "ソースコード",
            "入手・利用方法": "[vllm-project/semantic-router](https://github.com/vllm-project/semantic-router)、Apache-2.0"
          },
          {
            "項目": "価格",
            "入手・利用方法": "無料。クラウドのモデル利用料は別途"
          }
        ],
        "note": "ターミナルでの設定です。`vllm-sr serve`の後、`http://localhost:8700`の管理画面で最初の管理者を作成し、モデルを追加します。0.4からの移行はプロジェクトの移行ガイドに従ってください。"
      },
      "setup": {
        "id": "setup",
        "title": "Ollama と組み合わせる設定手順",
        "numberedItems": [
          "Linux、macOS、WSL2 に Docker（Linux は Podman も可）と Python 3.10 以上を入れます。",
          "コマンドラインツールを導入します：`curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`。事前にスクリプトを読むか、pip を使うこともできます。",
          "Ollama を入れ、`ollama pull llama3.2:3b` などでモデルを取得し、コンテナから届くよう `OLLAMA_HOST=0.0.0.0:11434` を設定します。ポートはファイアウォールで制限します。",
          "`vllm-sr serve` を実行し、`http://localhost:8700` のダッシュボードで最初の管理者を作成します。",
          "モデルを追加します。プロバイダーは Ollama、ベース URL は `host.docker.internal:11434`、名前は Ollama のタグと同一にします。",
          "ルーティングを選びます（1モデルなら `From scratch` で十分）。推奨の判定モデルのまま有効化します。",
          "`http://localhost:8899/v1/chat/completions` にモデル名か `vllm-sr/auto` でテスト依頼を送ります。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**OS：** Linux、macOS、WSL2。Docker（Linux は Podman も可）と Python 3.10 以上。",
          "**ディスク：** イメージに約5 GB、ルートで使う内蔵モデルごとに1〜1.5 GB。",
          "**CPU 時のメモリ：** 標準の判定モデルは読み込むと約7 GB使うため、ルーターに約12 GiB を確保します。",
          "**GPU（任意）：** NVIDIA は Container Toolkit と `--platform cuda`、AMD は Instinct MI300X/MI325X と ROCm。",
          "**Mac：** コンテナは GPU を使えず CPU で動きます。クイックスタートでは1指示あたり約2秒とされています。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "バックエンド",
          "接続方法",
          "補足"
        ],
        "rows": [
          {
            "バックエンド": "Ollama",
            "接続方法": "プロバイダー Ollama、`host.docker.internal:11434`",
            "補足": "API キーは送られないためポートを制限"
          },
          {
            "バックエンド": "vLLM サーバー",
            "接続方法": "ダッシュボードの OpenAI 互換接続",
            "補足": "サーバーは手元のハードで動作"
          },
          {
            "バックエンド": "その他の OpenAI・Anthropic 互換ゲートウェイ",
            "接続方法": "ベース URL とキー",
            "補足": "ローカルかホスト型かはゲートウェイ次第"
          }
        ],
        "note": "出典：公式のインストール、クイックスタート、Ollama ガイド。ルーターは選ぶだけで、回答するモデルは別の場所で動きます。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源が説明する機能",
        "items": [
          "**振り分け方針。** 用意されたレシピと、品質・遅延・費用の独自ルール。",
          "**2種類のAPI形式。** OpenAI互換とAnthropic互換の接続先。",
          "**内蔵の判定モデル。** CPU、AMD、NVIDIAで構成内で動きます。",
          "**管理画面。** モデル設定、振り分けの事前確認、可観測性。",
          "**コーディングエージェント。** `vllm-sr connect`で接続先に向けられます。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**自動ルーティング。** `\"model\": \"vllm-sr/auto\"` を指定し、ルールにモデルを選ばせます。",
          "**コーディングエージェント。** `vllm-sr connect` で対応エージェントをゲートウェイに向けます。",
          "**レシピから始める。** `vllm-sr serve --recipe software-engineering` で用意済みの方針を読み込み、ダッシュボードで自分のモデルを割り当てます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**設定に `localhost:11434` を書く。** コンテナ内ではコンテナ自身を指します。`host.docker.internal:11434` を使います。",
          "**Ollama が 127.0.0.1 のまま。** ループバック限定のサーバーにはコンテナから届きません。",
          "**モデル名の違い。** `llama3.2:3b` のように Ollama のタグと完全一致させます。",
          "**設定完了前の依頼。** レシピ利用時は有効化まで `503 model_not_ready` が返ります。",
          "**初回の応答が遅い。** Ollama は必要時にモデルを読み込むため、待機後の最初の依頼は時間がかかります。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "ツール",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料と有料 (MIT)",
            "主な違い": "多数のプロバイダーAPIをまとめ、規則による振り分けと費用管理があるゲートウェイ"
          },
          {
            "ツール": "[LLM Router](/ja/power-local-llm/llm-router-review)",
            "対応環境": "Linux",
            "価格／ライセンス": "無料 (Apache-2.0)",
            "主な違い": "Ollama、vLLM、クラウドAPI向けの小型Dockerゲートウェイ。認証は有効にするまでオフ"
          },
          {
            "ツール": "[Olla](/ja/power-local-llm/olla-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料 (Apache-2.0)",
            "主な違い": "自前のモデルサーバー間の負荷分散と切り替えを行うプロキシ"
          }
        ],
        "note": "内容に応じてモデルを選びたいなら vLLM Semantic Router、多数のプロバイダー API には LiteLLM、小さなゲートウェイには LLM Router、自分のサーバー間の負荷分散には Olla が向きます。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "GPUは必要ですか？",
            "a": "いいえ。既定の判定モデルはCPUで動きます。文書はAMDとNVIDIAのGPUにも対応しています。"
          },
          {
            "q": "回答するチャットモデルは含まれますか？",
            "a": "いいえ。Ollama、vLLM、ゲートウェイ、プロバイダーのAPIを接続します。"
          },
          {
            "q": "vLLMと同じものですか？",
            "a": "いいえ。vLLMはモデルを提供し、このルーターはどのモデルに送るかを決めます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "vLLM Semantic Routerは、すでに複数のモデルを動かしていて、依頼の内容で回答するモデルを決めたい人に向きます。Docker一式なのでメモリを確保し、他の端末から届く前に待ち受けとOllamaを保護してください。1〜2台のサーバーをまとめるだけなら、軽いプロキシのほうが手間がかかりません。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[vllm-sr.ai](https://vllm-sr.ai/)：[インストール](https://vllm-sr.ai/docs/installation/)、[クイックスタート](https://vllm-sr.ai/docs/installation/quickstart/)、[設定](https://vllm-sr.ai/docs/installation/configuration/)、[Ollama](https://vllm-sr.ai/docs/installation/ollama/)、[堅牢化](https://vllm-sr.ai/docs/installation/security-hardening/)（2026年12月25日閲覧）",
          "[GitHubリポジトリ](https://github.com/vllm-project/semantic-router)：READMEとコミット履歴（2026年12月25日）",
          "[リリースv0.5.0](https://github.com/vllm-project/semantic-router/releases/tag/v0.5.0)、2026年12月2日",
          "[セキュリティ勧告GHSA-xr66-pq9r-2c8j](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LiteLLMのレビュー](/ja/power-local-llm/litellm-review) — 多数のモデルAPIをまとめるゲートウェイ",
          "[LLM Routerのレビュー](/ja/power-local-llm/llm-router-review) — Ollama、vLLM、クラウドの一つの接続先",
          "[Ollaのレビュー](/ja/power-local-llm/olla-review) — ローカルモデルサーバーの負荷分散",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール"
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
    "title": "vLLM Semantic Router 评测：自动选模型",
    "seoTitle": "vLLM Semantic Router 评测：自动选模型",
    "intro": "[vLLM Semantic Router](https://vllm-sr.ai/) 是 Apache-2.0 开源路由器，可为每个请求选择或组合模型。应用只需访问一个地址，由你的策略决定哪个已配置模型作答。",
    "metaDescription": "vLLM Semantic Router 会读取每个请求，按你的规则选择本地或云端模型。本文介绍 Ollama 配置、内存需求和安全设置。",
    "twitterDescription": "vLLM Semantic Router 评测：一个按请求选择本地或云端模型的 API，含 Docker 安装、内存需求与安全步骤。",
    "audience": "适合运行多个模型、希望用一个地址自动在其中选择的开发者和家庭服务器用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM Semantic Router 评测",
    "targetKeywords": [
      "vllm semantic router",
      "vllm-sr",
      "semantic router ollama",
      "大模型路由 本地模型",
      "vllm sr 安装",
      "vllm semantic router 评测"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**vLLM Semantic Router 会读取每个请求，按你的规则发送给本地或云端模型，对外只有一个兼容 OpenAI 和 Anthropic 的地址。** **它免费、运行在 Docker 中，默认决策模型可在 CPU 上运行；但文档中的最小配置使用 0.0.0.0，且默认没有密钥，所以在他人可访问之前请设置客户端密钥或改绑 127.0.0.1。**",
    "quickAnswerTop": {
      "zh": {
        "question": "vLLM Semantic Router 能只用本地模型吗？",
        "answer": "可以，而且它的长处是逐请求选择：读取每个请求，按你的规则挑选本地或云端模型。可以把 Ollama 或 vLLM 服务器作为模型来源，默认决策模型由路由器自己运行，必要时用 CPU。配方也提供云端或混合组合，请留意所选类型。",
        "bullets": [
          "需要在 Linux、macOS 或 WSL2 上安装 Docker 或 Podman，以及 Python 3.10 以上。",
          "在 CPU 上使用默认决策模型时，路由器约需 12 GiB 内存。",
          "查到的最新版本是 2026年12月2日的 0.5.0。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速解答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "vLLM Semantic Router 是什么？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "配合 Ollama 的安装步骤",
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
        "label": "来源所描述的功能",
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
            "text": "vLLM Semantic Router 是带有自身决策模型的网关，把每个请求分配给已配置模型中的一个。"
          },
          {
            "type": "plain-terms",
            "text": "应用只访问一个地址；按你的规则，简单请求可交给小型本地模型，困难请求交给更强的模型。"
          }
        ],
        "items": [
          "接口：8899 端口提供兼容 OpenAI 和 Anthropic 的 API，8700 端口是管理面板。",
          "本地模型：在面板中连接 Ollama 和 vLLM 服务器。",
          "体量：是包含自有模型的 Docker 组件栈，比简单代理重得多。",
          "活跃度：2026年12月2日发布 0.5.0，12月25日仍有提交。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有实际上手测试 vLLM Semantic Router。本文依据官方文档、代码仓库及其安全公告撰写，查阅时间为 2026 年 12 月 25 日至 2027 年 1 月 1 日。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**收紧监听地址。** [配置页面](https://vllm-sr.ai/docs/installation/configuration/)的最小示例在 8899 端口使用 `address: 0.0.0.0`，客户端 API 密钥默认没有。请设置 `api_keys` 或改用 `127.0.0.1`，参见[安全加固](https://vllm-sr.ai/docs/installation/security-hardening/)。管理面板默认只绑定 `127.0.0.1`。",
          "**限制 Ollama。** [Ollama 指南](https://vllm-sr.ai/docs/installation/ollama/)要求设置 `OLLAMA_HOST=0.0.0.0:11434` 以便 Docker 访问，并提醒 Ollama 没有身份验证。请用防火墙限制该端口。",
          "**更新旧的 Istio 部署。** 一则[高危安全公告](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j)称，0.4.0 及之前的 Istio 配置可能让客户端请求头绕过路由器；0.5.0 附带的配置使用了独立的过滤器名称。",
          "**运行前先阅读脚本。** 安装命令会下载脚本并执行，可能安装 Python 或 Docker 软件包。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "vLLM Semantic Router 是什么？",
        "content": [
          "**路由器检查每个请求，按你的策略选择一个模型或模型组合。** 默认由它直接提供 API，也可以放在外部网关之后。",
          "项目位于 GitHub 的 vllm-project 组织。它负责分配请求，真正回答的模型运行在别处，例如 Ollama、vLLM 或云服务。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**安装命令行工具，用 Docker 启动组件栈，再在本地面板中连接模型。**"
        ],
        "columns": [
          "项目",
          "获取方法"
        ],
        "rows": [
          {
            "项目": "官方网站",
            "获取方法": "[vllm-sr.ai](https://vllm-sr.ai/zh-hans/)"
          },
          {
            "项目": "安装脚本（稳定版）",
            "获取方法": "`curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`"
          },
          {
            "项目": "Python 包",
            "获取方法": "`pip install vllm-sr==0.5.0`"
          },
          {
            "项目": "安装指南",
            "获取方法": "[安装](https://vllm-sr.ai/zh-hans/docs/installation/)（Linux、macOS、WSL2）"
          },
          {
            "项目": "Ollama 设置",
            "获取方法": "[用 Ollama 配置模型](https://vllm-sr.ai/docs/installation/ollama/)"
          },
          {
            "项目": "源代码",
            "获取方法": "[vllm-project/semantic-router](https://github.com/vllm-project/semantic-router)，Apache-2.0"
          },
          {
            "项目": "价格",
            "获取方法": "免费；云端模型服务另行收费"
          }
        ],
        "note": "需要在终端中设置：执行 `vllm-sr serve` 后，在 `http://localhost:8700` 的面板中创建首个管理员并添加模型。从 0.4 升级请按项目的迁移指南操作。"
      },
      "setup": {
        "id": "setup",
        "title": "配合 Ollama 的安装步骤",
        "numberedItems": [
          "在 Linux、macOS 或 WSL2 上安装 Docker（Linux 也可用 Podman）和 Python 3.10 或更高版本。",
          "安装命令行工具：`curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`。可以先阅读脚本，或改用 pip。",
          "安装 Ollama，用 `ollama pull llama3.2:3b` 等拉取模型，并设置 `OLLAMA_HOST=0.0.0.0:11434` 让容器能访问；用防火墙限制该端口。",
          "运行 `vllm-sr serve`，打开 `http://localhost:8700` 控制台并创建首个管理员。",
          "添加模型：提供方选 Ollama，基础 URL 为 `host.docker.internal:11434`，名称须与 Ollama 标签一致。",
          "选择路由方式（单个模型用 `From scratch` 即可），保留推荐的决策模型并激活。",
          "向 `http://localhost:8899/v1/chat/completions` 发送测试请求，模型名或填 `vllm-sr/auto`。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**系统：** Linux、macOS 或 WSL2，配 Docker（Linux 也可用 Podman）和 Python 3.10 以上。",
          "**磁盘：** 镜像约 5 GB，路由用到的每个内置模型另需 1 至 1.5 GB。",
          "**CPU 内存：** 默认决策模型加载后约占 7 GB，请给路由器预留约 12 GiB。",
          "**GPU（可选）：** NVIDIA 需 Container Toolkit 并使用 `--platform cuda`，或 AMD Instinct MI300X/MI325X 配 ROCm。",
          "**Mac：** 容器无法使用 GPU，只能用 CPU；快速入门称每条指令约需 2 秒。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "后端",
          "连接方式",
          "说明"
        ],
        "rows": [
          {
            "后端": "Ollama",
            "连接方式": "提供方 Ollama，`host.docker.internal:11434`",
            "说明": "不发送 API 密钥，请限制端口"
          },
          {
            "后端": "vLLM 服务器",
            "连接方式": "在控制台建立 OpenAI 兼容连接",
            "说明": "服务器运行在你自己的硬件上"
          },
          {
            "后端": "其他 OpenAI 或 Anthropic 兼容网关",
            "连接方式": "基础 URL 和密钥",
            "说明": "本地或托管取决于网关"
          }
        ],
        "note": "来源：官方安装、快速入门和 Ollama 指南。路由器只负责选择，作答模型在别处运行。"
      },
      "features": {
        "id": "key-features",
        "title": "来源所描述的功能",
        "items": [
          "**路由策略。** 现成配方以及关于质量、延迟和成本的自定义规则。",
          "**两种接口格式。** 兼容 OpenAI 和 Anthropic。",
          "**内置决策模型。** 在组件栈内运行，支持 CPU、AMD 和 NVIDIA。",
          "**管理面板。** 模型设置、路由预览和可观测性。",
          "**编程智能体。** 用 `vllm-sr connect` 指向该网关。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**自动路由。** 发送 `\"model\": \"vllm-sr/auto\"`，由规则选择模型。",
          "**编程代理。** `vllm-sr connect` 可把受支持的代理指向网关。",
          "**从配方开始。** `vllm-sr serve --recipe software-engineering` 载入现成策略，再在控制台绑定自己的模型。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在配置里写 `localhost:11434`。** 在容器内它指容器自身，应使用 `host.docker.internal:11434`。",
          "**Ollama 仍只监听 127.0.0.1。** 容器无法访问仅回环的服务器。",
          "**模型名不一致。** 必须与 Ollama 标签完全相同，如 `llama3.2:3b`。",
          "**配置未完成就发请求。** 使用配方时，激活前会返回 `503 model_not_ready`。",
          "**首个回答很慢。** Ollama 按需加载模型，空闲后的第一个请求耗时更长。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "工具",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费与付费 (MIT)",
            "主要区别": "对接众多服务商 API 的网关，支持规则路由和成本统计"
          },
          {
            "工具": "[LLM Router](/zh/power-local-llm/llm-router-review)",
            "平台": "Linux",
            "价格／许可证": "免费 (Apache-2.0)",
            "主要区别": "面向 Ollama、vLLM 和云端 API 的小型 Docker 网关，身份验证默认关闭，需手动开启"
          },
          {
            "工具": "[Olla](/zh/power-local-llm/olla-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费 (Apache-2.0)",
            "主要区别": "在自有模型服务器间做负载均衡和故障切换的代理"
          }
        ],
        "note": "若想按请求内容选模型，用 vLLM Semantic Router；需要对接大量服务商 API 用 LiteLLM；小型网关用 LLM Router；在自有服务器间分摊负载用 Olla。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要 GPU 吗？",
            "a": "不需要。默认决策模型可在 CPU 上运行，文档也涵盖 AMD 和 NVIDIA GPU。"
          },
          {
            "q": "自带负责回答的聊天模型吗？",
            "a": "不带。需连接 Ollama、vLLM、网关或服务商 API。"
          },
          {
            "q": "它和 vLLM 是一回事吗？",
            "a": "不是。vLLM 负责提供模型服务，这个路由器决定请求交给哪个模型。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "vLLM Semantic Router 适合已经运行多个模型、希望由请求内容决定谁来回答的人。它是一整套 Docker 组件：请预留内存，并在网络中其他设备能访问之前保护好监听端口和 Ollama。如果只是给一两台服务器加统一入口，更轻的代理更省事。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[vllm-sr.ai](https://vllm-sr.ai/zh-hans/)：[安装](https://vllm-sr.ai/zh-hans/docs/installation/)、[快速上手](https://vllm-sr.ai/docs/installation/quickstart/)、[配置](https://vllm-sr.ai/docs/installation/configuration/)、[Ollama](https://vllm-sr.ai/docs/installation/ollama/)、[安全加固](https://vllm-sr.ai/docs/installation/security-hardening/)，读取于 2026年12月25日",
          "[GitHub 仓库](https://github.com/vllm-project/semantic-router)：README 和提交记录（2026年12月25日）",
          "[v0.5.0 版本](https://github.com/vllm-project/semantic-router/releases/tag/v0.5.0)，2026年12月2日",
          "[安全公告 GHSA-xr66-pq9r-2c8j](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[LiteLLM 评测](/zh/power-local-llm/litellm-review)——对接众多模型 API 的网关",
          "[LLM Router 评测](/zh/power-local-llm/llm-router-review)——Ollama、vLLM 与云端的统一入口",
          "[Olla 评测](/zh/power-local-llm/olla-review)——本地模型服务器的负载均衡",
          "[本地 AI 应用目录](/zh/directory)——更多本地 AI 工具"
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
    "title": "مراجعة vLLM Semantic Router: محلي أو سحابي لكل طلب",
    "seoTitle": "مراجعة vLLM Semantic Router: محلي أو سحابي لكل طلب",
    "intro": "[vLLM Semantic Router](https://vllm-sr.ai/) موجّه مفتوح المصدر برخصة Apache-2.0 يختار النماذج أو يجمعها لكل طلب. تستخدم تطبيقاتك عنواناً واحداً وتحدد سياستك أي نموذج مُعدّ يجيب.",
    "metaDescription": "يقرأ vLLM Semantic Router كل طلب ويختار نموذجاً محلياً أو سحابياً وفق قواعدك. إعداد Ollama ومتطلبات الذاكرة وخطوات الأمان.",
    "twitterDescription": "مراجعة vLLM Semantic Router: واجهة واحدة تختار محلياً أو سحابياً لكل طلب، مع إعداد Docker والذاكرة والأمان.",
    "audience": "للمطوّرين وأصحاب الخوادم المنزلية الذين يشغّلون عدة نماذج ويريدون عنواناً واحداً يختار بينها.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة vLLM Semantic Router",
    "targetKeywords": [
      "vllm semantic router",
      "vllm-sr",
      "semantic router ollama",
      "موجّه نماذج لغوية محلية",
      "تثبيت vllm sr",
      "مراجعة vllm semantic router"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يقرأ vLLM Semantic Router كل طلب ويرسله إلى النموذج المحلي أو السحابي الذي تحدده قواعدك، خلف عنوان واحد متوافق مع OpenAI وAnthropic.** **وهو مجاني ويعمل داخل Docker ويمكنه تشغيل نموذج القرار الافتراضي على المعالج؛ لكن المثال الأدنى الموثق يستخدم 0.0.0.0 والمفاتيح غير محددة افتراضياً، لذا حدد مفاتيح للعملاء أو اربط الاستماع بـ 127.0.0.1 قبل أن يصل إليه غيرك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل vLLM Semantic Router بنماذج محلية فقط؟",
        "answer": "نعم، وميزته الاختيار لكل طلب: يقرأ الطلب ويختار نموذجاً محلياً أو سحابياً وفق قواعدك. يمكنك وصل Ollama أو خادم vLLM مصدراً للنماذج، ويشغّل الموجّه نموذج القرار الافتراضي بنفسه، على المعالج إن لزم. توجد أيضاً وصفات سحابية ومختلطة، فتحقّق من النوع الذي تختاره.",
        "bullets": [
          "يحتاج إلى Docker أو Podman وPython 3.10 أو أحدث على Linux أو macOS أو WSL2.",
          "على المعالج يحتاج الموجّه مع نموذج القرار الافتراضي إلى نحو 12 GiB من الذاكرة.",
          "أحدث إصدار وُجد: 0.5.0 بتاريخ 2 ديسمبر 2026."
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
        "label": "ما هو vLLM Semantic Router؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد vLLM Semantic Router مع Ollama",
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
        "label": "الميزات التي تصفها المصادر",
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
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "أسئلة شائعة",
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
            "text": "vLLM Semantic Router بوابة لها نموذج قرار خاص توجّه كل طلب إلى أحد النماذج المهيأة."
          },
          {
            "type": "plain-terms",
            "text": "يخاطب تطبيقك عنواناً واحداً، وقد تذهب الطلبات السهلة إلى نموذج محلي صغير والصعبة إلى نموذج أقوى وفق قواعدك."
          }
        ],
        "items": [
          "نقطة الوصول: واجهة متوافقة مع OpenAI وAnthropic على المنفذ 8899 ولوحة تحكم على المنفذ 8700.",
          "النماذج المحلية: توصل خوادم Ollama وvLLM من لوحة التحكم.",
          "الحجم: حزمة Docker بنماذجها الخاصة، أثقل كثيراً من وكيل بسيط.",
          "النشاط: الإصدار 0.5.0 في 2 ديسمبر 2026 وتعديلات في 25 ديسمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum أداة vLLM Semantic Router عملياً. تعتمد هذه المراجعة على الوثائق الرسمية والمستودع وتنبيهه الأمني، وقد قُرئت بين 25 ديسمبر 2026 و1 يناير 2027."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**أغلق الاستماع.** تعرض [صفحة الإعداد](https://vllm-sr.ai/docs/installation/configuration/) مثالاً أدنى فيه `address: 0.0.0.0` على المنفذ 8899، ومفاتيح العملاء لا وجود لها افتراضياً. عيّن `api_keys` أو استخدم `127.0.0.1`، وراجع [تعزيز الأمان](https://vllm-sr.ai/docs/installation/security-hardening/). لوحة التحكم مربوطة بالعنوان `127.0.0.1` افتراضياً.",
          "**قيّد Ollama.** يطلب [دليل Ollama](https://vllm-sr.ai/docs/installation/ollama/) ضبط `OLLAMA_HOST=0.0.0.0:11434` ليصل إليه Docker، وينبّه إلى أن Ollama بلا مصادقة. قيّد المنفذ بجدار ناري.",
          "**حدّث إعدادات Istio القديمة.** يذكر [تنبيه عالي الخطورة](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j) أن إعداد Istio حتى الإصدار 0.4.0 قد يسمح لترويسة من العميل بتجاوز الموجّه. يستخدم إعداد 0.5.0 اسم مرشّح مختلفاً.",
          "**اقرأ السكربت قبل تشغيله.** أمر التثبيت ينزّل سكربتاً وينفّذه، وقد يضيف حزم Python أو Docker."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو vLLM Semantic Router؟",
        "content": [
          "**يفحص الموجّه كل طلب ويطبّق سياستك ويختار نموذجاً أو مجموعة نماذج.** يقدّم الواجهة بنفسه افتراضياً ويمكن وضعه خلف بوابة خارجية.",
          "المشروع ضمن منظمة vllm-project على GitHub. يوزّع الطلبات، أما النماذج التي تجيب فتعمل في مكان آخر مثل Ollama أو vLLM أو خدمة مستضافة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**ثبّت أداة سطر الأوامر، وشغّل الحزمة عبر Docker، ثم اوصل نماذجك من لوحة التحكم المحلية.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[vllm-sr.ai](https://vllm-sr.ai/)"
          },
          {
            "الخيار": "سكربت التثبيت (القناة المستقرة)",
            "طريقة الحصول": "`curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`"
          },
          {
            "الخيار": "حزمة Python",
            "طريقة الحصول": "`pip install vllm-sr==0.5.0`"
          },
          {
            "الخيار": "دليل التثبيت",
            "طريقة الحصول": "[التثبيت](https://vllm-sr.ai/docs/installation/) (Linux وmacOS وWSL2)"
          },
          {
            "الخيار": "إعداد Ollama",
            "طريقة الحصول": "[تهيئة النماذج مع Ollama](https://vllm-sr.ai/docs/installation/ollama/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[vllm-project/semantic-router](https://github.com/vllm-project/semantic-router)، Apache-2.0"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني، ويحاسب مزوّدو النماذج المستضافة على حدة"
          }
        ],
        "note": "إعداد عبر سطر الأوامر: بعد `vllm-sr serve` تطلب لوحة التحكم على `http://localhost:8700` إنشاء أول مدير وإضافة نماذجك. للترقية من 0.4 اتبع دليل الانتقال الخاص بالمشروع."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد vLLM Semantic Router مع Ollama",
        "numberedItems": [
          "ثبّت Docker (أو Podman على Linux) وPython 3.10 أو أحدث على Linux أو macOS أو WSL2.",
          "ثبّت أداة سطر الأوامر: `curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`. يمكنك قراءة السكربت أولاً أو استخدام pip.",
          "ثبّت Ollama ونزّل نموذجاً مثل `ollama pull llama3.2:3b` واضبط `OLLAMA_HOST=0.0.0.0:11434` ليصل إليه الحاوي. قيّد هذا المنفذ بجدار ناري.",
          "شغّل `vllm-sr serve` وافتح لوحة التحكم على `http://localhost:8700` وأنشئ المدير الأول.",
          "أضف نموذجك: المزوّد Ollama والعنوان `host.docker.internal:11434` والاسم مطابق لوسم Ollama.",
          "اختر التوجيه (يكفي `From scratch` لنموذج واحد) وأبقِ نموذج القرار الموصى به ثم فعّل.",
          "أرسل طلباً تجريبياً إلى `http://localhost:8899/v1/chat/completions` باسم النموذج أو `vllm-sr/auto`."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**النظام:** Linux أو macOS أو WSL2 مع Docker (أو Podman على Linux) وPython 3.10 أو أحدث.",
          "**القرص:** نحو 5 غيغابايت للصور، إضافة إلى 1 إلى 1.5 غيغابايت لكل نموذج مدمج تستخدمه مساراتك.",
          "**الذاكرة على المعالج:** يشغل نموذج القرار الافتراضي نحو 7 غيغابايت بعد تحميله، فخصص للموجّه نحو 12 GiB.",
          "**بطاقة الرسوميات (اختياري):** NVIDIA مع Container Toolkit و`--platform cuda` أو AMD Instinct MI300X/MI325X مع ROCm.",
          "**Mac:** لا تحصل الحاويات على بطاقة رسوميات فيعمل على المعالج؛ ويذكر دليل البدء نحو ثانيتين لكل تعليمة."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "الخلفية",
          "طريقة الربط",
          "ملاحظات"
        ],
        "rows": [
          {
            "الخلفية": "Ollama",
            "طريقة الربط": "المزوّد Ollama، `host.docker.internal:11434`",
            "ملاحظات": "لا يُرسل مفتاح API؛ قيّد المنفذ"
          },
          {
            "الخلفية": "خادم vLLM",
            "طريقة الربط": "اتصال متوافق مع OpenAI في لوحة التحكم",
            "ملاحظات": "يعمل الخادم على عتادك"
          },
          {
            "الخلفية": "بوابة أخرى متوافقة مع OpenAI أو Anthropic",
            "طريقة الربط": "عنوان أساسي ومفتاح",
            "ملاحظات": "محلية أو مستضافة بحسب البوابة"
          }
        ],
        "note": "المصدر: أدلة التثبيت والبدء السريع وOllama الرسمية. الموجّه يختار فقط؛ أما النماذج المجيبة فتعمل في مكان آخر."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي تصفها المصادر",
        "items": [
          "**سياسات التوجيه.** وصفات جاهزة وقواعدك حول الجودة والزمن والكلفة.",
          "**صيغتان للواجهة.** متوافقتان مع OpenAI وAnthropic.",
          "**نماذج قرار مدمجة.** تعمل داخل الحزمة على المعالج أو عتاد AMD وNVIDIA.",
          "**لوحة التحكم.** إعداد النماذج ومعاينة التوجيه والمراقبة.",
          "**وكلاء البرمجة.** يوجّههم الأمر `vllm-sr connect` إلى البوابة."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**التوجيه التلقائي.** أرسل `\"model\": \"vllm-sr/auto\"` ودع قواعدك تختار.",
          "**وكلاء البرمجة.** يوجّه `vllm-sr connect` وكيلاً مدعوماً إلى البوابة.",
          "**البدء من وصفة.** يحمّل `vllm-sr serve --recipe software-engineering` سياسة جاهزة ثم تربط نماذجك بها في لوحة التحكم."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**استخدام `localhost:11434` في الإعداد.** داخل الحاوي يعني الحاوي نفسه؛ استخدم `host.docker.internal:11434`.",
          "**ترك Ollama على 127.0.0.1.** لا يصل الحاوي إلى خادم محلي فقط.",
          "**اسم نموذج خاطئ.** يجب أن يطابق وسم Ollama تماماً مثل `llama3.2:3b`.",
          "**إرسال الطلبات قبل انتهاء الإعداد.** مع الوصفة يأتي الرد `503 model_not_ready` حتى التفعيل.",
          "**بطء الإجابة الأولى.** يحمّل Ollama النموذج عند الطلب، فيستغرق الطلب الأول بعد الخمول وقتاً أطول."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "الأداة": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني ومدفوع (MIT)",
            "الفرق الرئيسي": "بوابة إلى واجهات مزوّدين كثيرين، بتوجيه قائم على قواعد وتتبّع للكلفة"
          },
          {
            "الأداة": "[LLM Router](/ar/power-local-llm/llm-router-review)",
            "المنصات": "Linux",
            "السعر / الترخيص": "مجاني (Apache-2.0)",
            "الفرق الرئيسي": "بوابة Docker أصغر لـ Ollama وvLLM والواجهات السحابية، والمصادقة متوقفة حتى تُفعَّل"
          },
          {
            "الأداة": "[Olla](/ar/power-local-llm/olla-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني (Apache-2.0)",
            "الفرق الرئيسي": "وكيل وموازن حمل بين خوادم نماذجك مع تجاوز الأعطال"
          }
        ],
        "note": "اختر vLLM Semantic Router عندما يجب أن يعتمد اختيار النموذج على محتوى الطلب، وLiteLLM لواجهات مزودين كثيرة، وLLM Router لبوابة صغيرة، وOlla لتوزيع الحمل على خوادمك."
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "هل يحتاج إلى معالج رسومي؟",
            "a": "لا. يعمل نموذج القرار الافتراضي على المعالج، وتغطي الوثائق معالجات AMD وNVIDIA أيضاً."
          },
          {
            "q": "هل يتضمن نماذج المحادثة التي تجيب؟",
            "a": "لا. توصل Ollama أو vLLM أو بوابة أو واجهة مزوّد."
          },
          {
            "q": "هل هو نفسه vLLM؟",
            "a": "لا. يقدّم vLLM النماذج، وهذا الموجّه يقرر أي نموذج يستقبل الطلب."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب vLLM Semantic Router من يشغّل عدة نماذج ويريد أن يحدد محتوى الطلب من يجيب. وهو حزمة Docker كاملة، فخصّص الذاكرة واحمِ منفذ الاستماع وOllama قبل أن تصل إليهما أجهزة أخرى في شبكتك. وإن كنت تريد مدخلاً واحداً أمام خادم أو اثنين فالوكيل الأخف أقل عناءً."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[vllm-sr.ai](https://vllm-sr.ai/): [التثبيت](https://vllm-sr.ai/docs/installation/) و[البدء السريع](https://vllm-sr.ai/docs/installation/quickstart/) و[الإعداد](https://vllm-sr.ai/docs/installation/configuration/) و[Ollama](https://vllm-sr.ai/docs/installation/ollama/) و[تعزيز الأمان](https://vllm-sr.ai/docs/installation/security-hardening/)، قُرئت في 25 ديسمبر 2026",
          "[مستودع GitHub](https://github.com/vllm-project/semantic-router): README وسجل التعديلات (25 ديسمبر 2026)",
          "[الإصدار v0.5.0](https://github.com/vllm-project/semantic-router/releases/tag/v0.5.0)، 2 ديسمبر 2026",
          "[تنبيه الأمان GHSA-xr66-pq9r-2c8j](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة LiteLLM](/ar/power-local-llm/litellm-review) — بوابة إلى واجهات نماذج كثيرة",
          "[مراجعة LLM Router](/ar/power-local-llm/llm-router-review) — مدخل واحد لـ Ollama وvLLM والسحابة",
          "[مراجعة Olla](/ar/power-local-llm/olla-review) — موازنة الحمل بين خوادم محلية",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات أخرى للذكاء الاصطناعي المحلي"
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
    "title": "vLLM Semantic Router 리뷰: 모델 자동 선택",
    "seoTitle": "vLLM Semantic Router 리뷰: 모델 자동 선택",
    "intro": "[vLLM Semantic Router](https://vllm-sr.ai/)는 Apache-2.0 오픈소스 라우터로, 요청마다 모델을 고르거나 조합합니다. 앱은 주소 하나만 쓰고, 어떤 설정 모델이 답할지는 정책이 정합니다.",
    "metaDescription": "vLLM Semantic Router는 요청을 읽고 규칙에 따라 로컬 또는 클라우드 모델을 고릅니다. Ollama 설정, 필요한 메모리, 보안 조치를 정리했습니다.",
    "twitterDescription": "vLLM Semantic Router 리뷰: 요청마다 모델을 고르는 단일 API. Docker 설치, 메모리, 보안 단계.",
    "audience": "여러 모델을 운영하며 그중에서 골라 주는 하나의 주소가 필요한 개발자와 홈서버 사용자에게 맞습니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vLLM Semantic Router 리뷰",
    "targetKeywords": [
      "vllm semantic router",
      "vllm-sr",
      "semantic router ollama",
      "LLM 라우터 로컬 모델",
      "vllm sr 설치",
      "vllm semantic router 리뷰"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**vLLM Semantic Router는 요청을 읽고 규칙이 지정한 로컬 또는 클라우드 모델로 보냅니다. OpenAI·Anthropic 호환 주소는 하나입니다.** **무료이며 Docker에서 실행되고 기본 결정 모델은 CPU에서도 돌 수 있습니다. 다만 문서의 최소 설정은 0.0.0.0을 쓰고 키가 기본값으로 없으므로, 다른 사람이 접근하기 전에 클라이언트 키를 설정하거나 127.0.0.1에 바인딩하세요.**",
    "quickAnswerTop": {
      "ko": {
        "question": "vLLM Semantic Router는 로컬 모델만으로 쓸 수 있습니까?",
        "answer": "네. 강점은 요청별 선택입니다. 각 요청을 읽고 규칙에 따라 로컬 또는 클라우드 모델을 고릅니다. Ollama나 vLLM 서버를 모델 공급원으로 연결할 수 있고, 기본 판단 모델은 라우터가 CPU에서도 직접 실행합니다. 레시피에는 클라우드형과 혼합형도 있으니 선택한 유형을 확인하십시오.",
        "bullets": [
          "Linux, macOS, WSL2에서 Docker 또는 Podman과 Python 3.10 이상이 필요합니다.",
          "CPU에서 기본 판단 모델을 쓰면 라우터에 약 12GiB 메모리가 필요합니다.",
          "확인한 최신 버전은 2026년 12월 2일의 0.5.0입니다."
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
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "vLLM Semantic Router란?",
        "anchor": "what-is"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "Ollama와 함께 설정하는 방법",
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
        "label": "출처에 설명된 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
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
            "text": "vLLM Semantic Router는 자체 판단 모델로 각 요청을 설정한 모델 중 하나로 보내는 게이트웨이입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱은 주소 하나로 보내면 되고, 쉬운 요청은 작은 로컬 모델로, 어려운 요청은 더 강한 모델로 규칙에 따라 갈 수 있습니다."
          }
        ],
        "items": [
          "접속: 8899번 포트의 OpenAI·Anthropic 호환 API, 8700번 포트의 대시보드.",
          "로컬 모델: 대시보드에서 Ollama와 vLLM 서버를 연결합니다.",
          "규모: 자체 모델을 포함한 Docker 스택이라 단순 프록시보다 훨씬 무겁습니다.",
          "활동: 2026년 12월 2일 0.5.0 출시, 12월 25일에도 커밋이 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 vLLM Semantic Router를 직접 테스트하지 않았습니다. 이 리뷰는 2026년 12월 25일부터 2027년 1월 1일 사이에 읽은 공식 문서, 저장소, 보안 권고를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**수신 주소를 좁히십시오.** [설정 문서](https://vllm-sr.ai/docs/installation/configuration/)의 최소 예시는 8899번 포트에서 `address: 0.0.0.0`이며 클라이언트 API 키는 기본적으로 없습니다. `api_keys`를 설정하거나 `127.0.0.1`을 쓰십시오([보안 강화](https://vllm-sr.ai/docs/installation/security-hardening/)). 대시보드는 기본적으로 `127.0.0.1`에만 열립니다.",
          "**Ollama를 제한하십시오.** [Ollama 안내](https://vllm-sr.ai/docs/installation/ollama/)는 Docker가 접근하도록 `OLLAMA_HOST=0.0.0.0:11434` 설정을 요구하며 Ollama에는 인증이 없다고 경고합니다. 방화벽으로 포트를 제한하십시오.",
          "**이전 Istio 구성은 갱신하십시오.** [심각도 높음 권고](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j)는 0.4.0까지의 Istio 설정에서 클라이언트 헤더로 라우터를 우회할 수 있었다고 설명합니다. 0.5.0의 설정은 별도의 필터 이름을 씁니다.",
          "**실행 전에 스크립트를 읽으십시오.** 설치 명령은 스크립트를 받아 실행하며 Python이나 Docker 패키지를 추가할 수 있습니다."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "vLLM Semantic Router란?",
        "content": [
          "**라우터는 각 요청을 살펴 정책에 따라 모델 또는 모델 조합을 고릅니다.** 기본적으로 직접 API를 제공하며 외부 게이트웨이 뒤에 둘 수도 있습니다.",
          "프로젝트는 GitHub의 vllm-project 조직에 있습니다. 요청을 나누는 역할이며 답하는 모델은 Ollama, vLLM, 호스팅 서비스 등 다른 곳에서 실행됩니다. 한국어 요청의 판단 정확도는 확인하지 않았습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**명령줄 도구를 설치하고 Docker로 스택을 시작한 뒤 로컬 대시보드에서 모델을 연결합니다.**"
        ],
        "columns": [
          "항목",
          "방법"
        ],
        "rows": [
          {
            "항목": "공식 사이트",
            "방법": "[vllm-sr.ai](https://vllm-sr.ai/)"
          },
          {
            "항목": "설치 스크립트(안정 채널)",
            "방법": "`curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`"
          },
          {
            "항목": "Python 패키지",
            "방법": "`pip install vllm-sr==0.5.0`"
          },
          {
            "항목": "설치 안내",
            "방법": "[설치](https://vllm-sr.ai/docs/installation/)(Linux, macOS, WSL2)"
          },
          {
            "항목": "Ollama 설정",
            "방법": "[Ollama로 모델 구성](https://vllm-sr.ai/docs/installation/ollama/)"
          },
          {
            "항목": "소스 코드",
            "방법": "[vllm-project/semantic-router](https://github.com/vllm-project/semantic-router), Apache-2.0"
          },
          {
            "항목": "가격",
            "방법": "무료. 호스팅 모델 요금은 별도"
          }
        ],
        "note": "터미널로 설정합니다. `vllm-sr serve` 후 `http://localhost:8700` 대시보드에서 첫 관리자를 만들고 모델을 추가합니다. 0.4에서 올릴 때는 프로젝트의 이전 안내를 따르십시오."
      },
      "setup": {
        "id": "setup",
        "title": "Ollama와 함께 설정하는 방법",
        "numberedItems": [
          "Linux, macOS 또는 WSL2에 Docker(Linux는 Podman 가능)와 Python 3.10 이상을 설치합니다.",
          "명령줄 도구를 설치합니다: `curl -fsSL https://vllm-sr.ai/install.sh | bash -s -- --channel stable`. 먼저 스크립트를 읽거나 pip를 써도 됩니다.",
          "Ollama를 설치하고 `ollama pull llama3.2:3b`처럼 모델을 받은 뒤, 컨테이너가 접근하도록 `OLLAMA_HOST=0.0.0.0:11434`를 설정합니다. 이 포트는 방화벽으로 제한하세요.",
          "`vllm-sr serve`를 실행하고 `http://localhost:8700` 대시보드에서 첫 관리자를 만듭니다.",
          "모델 추가: 제공자 Ollama, 기본 URL `host.docker.internal:11434`, 이름은 Ollama 태그와 동일하게.",
          "라우팅을 고르고(모델 하나면 `From scratch`로 충분) 권장 결정 모델을 유지한 채 활성화합니다.",
          "`http://localhost:8899/v1/chat/completions`에 모델 이름 또는 `vllm-sr/auto`로 테스트 요청을 보냅니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**시스템:** Linux, macOS 또는 WSL2, Docker(Linux는 Podman 가능)와 Python 3.10 이상.",
          "**디스크:** 이미지 약 5GB, 라우트에서 쓰는 내장 모델마다 1~1.5GB 추가.",
          "**CPU 메모리:** 기본 결정 모델은 로드 후 약 7GB를 쓰므로 라우터에 약 12GiB를 확보하세요.",
          "**GPU(선택):** NVIDIA는 Container Toolkit과 `--platform cuda`, AMD는 Instinct MI300X/MI325X와 ROCm.",
          "**Mac:** 컨테이너는 GPU를 못 써 CPU로 동작합니다. 빠른 시작 문서는 지시당 약 2초라고 합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "백엔드",
          "연결 방법",
          "비고"
        ],
        "rows": [
          {
            "백엔드": "Ollama",
            "연결 방법": "제공자 Ollama, `host.docker.internal:11434`",
            "비고": "API 키를 보내지 않으므로 포트 제한"
          },
          {
            "백엔드": "vLLM 서버",
            "연결 방법": "대시보드의 OpenAI 호환 연결",
            "비고": "서버는 사용자 하드웨어에서 실행"
          },
          {
            "백엔드": "기타 OpenAI·Anthropic 호환 게이트웨이",
            "연결 방법": "기본 URL과 키",
            "비고": "게이트웨이에 따라 로컬 또는 호스팅"
          }
        ],
        "note": "출처: 공식 설치, 빠른 시작, Ollama 가이드. 라우터는 선택만 하며 답하는 모델은 다른 곳에서 실행됩니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처에 설명된 기능",
        "items": [
          "**라우팅 정책.** 준비된 레시피와 품질, 지연, 비용에 대한 직접 규칙.",
          "**두 가지 API 형식.** OpenAI 호환과 Anthropic 호환 주소.",
          "**내장 판단 모델.** 스택 안에서 CPU, AMD, NVIDIA로 실행됩니다.",
          "**대시보드.** 모델 설정, 라우팅 미리보기, 관측.",
          "**코딩 에이전트.** `vllm-sr connect`로 게이트웨이를 가리키게 합니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**자동 라우팅.** `\"model\": \"vllm-sr/auto\"`를 보내면 규칙이 모델을 고릅니다.",
          "**코딩 에이전트.** `vllm-sr connect`로 지원되는 에이전트를 게이트웨이에 연결합니다.",
          "**레시피로 시작.** `vllm-sr serve --recipe software-engineering`으로 준비된 정책을 불러온 뒤 대시보드에서 내 모델을 연결합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**설정에 `localhost:11434` 사용.** 컨테이너 안에서는 컨테이너 자신입니다. `host.docker.internal:11434`를 쓰세요.",
          "**Ollama를 127.0.0.1에 두기.** 루프백 전용 서버에는 컨테이너가 접근하지 못합니다.",
          "**잘못된 모델 이름.** `llama3.2:3b`처럼 Ollama 태그와 정확히 같아야 합니다.",
          "**설정 완료 전 요청.** 레시피를 쓰면 활성화 전까지 `503 model_not_ready`가 반환됩니다.",
          "**느린 첫 답변.** Ollama는 필요할 때 모델을 로드하므로 유휴 후 첫 요청은 더 걸립니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[LiteLLM](/ko/power-local-llm/litellm-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 및 유료 (MIT)",
            "주요 차이": "여러 제공사 API를 묶고 규칙 기반 라우팅과 비용 추적을 하는 게이트웨이"
          },
          {
            "도구": "[LLM Router](/ko/power-local-llm/llm-router-review)",
            "플랫폼": "Linux",
            "가격 / 라이선스": "무료 (Apache-2.0)",
            "주요 차이": "Ollama, vLLM, 클라우드 API용 작은 Docker 게이트웨이. 인증은 켜기 전까지 꺼져 있음"
          },
          {
            "도구": "[Olla](/ko/power-local-llm/olla-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 (Apache-2.0)",
            "주요 차이": "자체 모델 서버 사이의 부하 분산과 장애 전환 프록시"
          }
        ],
        "note": "요청 내용에 따라 모델을 골라야 하면 vLLM Semantic Router, 여러 제공사 API에는 LiteLLM, 작은 게이트웨이에는 LLM Router, 자체 서버 간 부하 분산에는 Olla가 적합합니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "GPU가 필요합니까?",
            "a": "아닙니다. 기본 판단 모델은 CPU에서 실행되며 문서는 AMD와 NVIDIA GPU도 다룹니다."
          },
          {
            "q": "답변하는 채팅 모델이 포함됩니까?",
            "a": "아닙니다. Ollama, vLLM, 게이트웨이 또는 제공사 API를 연결합니다."
          },
          {
            "q": "vLLM과 같은 것입니까?",
            "a": "아닙니다. vLLM은 모델을 제공하고 이 라우터는 어느 모델로 보낼지 정합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "vLLM Semantic Router는 이미 여러 모델을 운영하며 요청 내용에 따라 답할 모델을 정하려는 사람에게 맞습니다. Docker 스택 전체가 필요하므로 메모리를 확보하고, 네트워크의 다른 기기가 접근하기 전에 수신 포트와 Ollama를 보호하십시오. 서버 한두 대 앞에 주소 하나만 필요하면 더 가벼운 프록시가 수월합니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[vllm-sr.ai](https://vllm-sr.ai/): [설치](https://vllm-sr.ai/docs/installation/), [빠른 시작](https://vllm-sr.ai/docs/installation/quickstart/), [설정](https://vllm-sr.ai/docs/installation/configuration/), [Ollama](https://vllm-sr.ai/docs/installation/ollama/), [보안 강화](https://vllm-sr.ai/docs/installation/security-hardening/), 2026년 12월 25일 확인",
          "[GitHub 저장소](https://github.com/vllm-project/semantic-router): README와 커밋 기록(2026년 12월 25일)",
          "[v0.5.0 릴리스](https://github.com/vllm-project/semantic-router/releases/tag/v0.5.0), 2026년 12월 2일",
          "[보안 권고 GHSA-xr66-pq9r-2c8j](https://github.com/vllm-project/semantic-router/security/advisories/GHSA-xr66-pq9r-2c8j)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LiteLLM 리뷰](/ko/power-local-llm/litellm-review) — 여러 모델 API를 묶는 게이트웨이",
          "[LLM Router 리뷰](/ko/power-local-llm/llm-router-review) — Ollama, vLLM, 클라우드를 위한 주소 하나",
          "[Olla 리뷰](/ko/power-local-llm/olla-review) — 로컬 모델 서버 부하 분산",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구"
        ]
      }
    }
  }
}
