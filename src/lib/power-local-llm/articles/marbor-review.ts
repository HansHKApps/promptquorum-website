// Marbor review. Slug: marbor-review. Sources read 2026-12-25, no hands-on testing: marbor.in, github.com/Anirudhx7/marbor (README, docs/LIMITATIONS.md,
// SECURITY.md, ROADMAP.md, LICENSE) and GitHub API. Latest release v0.26.0 (2026-11-27), last main commit 2026-12-03. Fact file: docs/name-search-facts/marbor.md.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://github.com/Anirudhx7/marbor",
    "nugget": {
      "angle": "what is validated before you deploy it",
      "fact": "The project's own matrix marks 1 of 20 runtime and GPU combinations as validated (Ollama on NVIDIA), 16 as untested and 3 as unsupported.",
      "sourceUrl": "https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md",
      "readDate": "2026-12-25"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Marbor Review: Check What Is Validated Before You Deploy",
    "seoTitle": "Marbor Review: Check What Is Validated Before Deploying",
    "intro": "[Marbor](https://marbor.in) is an Apache-2.0 gateway that sits in front of self-hosted AI servers and sends each request to a node that already has the model loaded. It works with Ollama, vLLM, llama.cpp, TGI and MLX behind one address. The latest release, 0.26.0, is dated 27 November 2026. This review rests on the official site and the repository; PromptQuorum has not installed or tested Marbor.",
    "metaDescription": "Marbor routes local AI requests to the GPU node with the model loaded. The project lists only Ollama on NVIDIA as validated. Check this first.",
    "twitterDescription": "Marbor: an open gateway for self-hosted GPU nodes. What it does, what the project itself lists as untested and how to secure it.",
    "audience": "People who run one or more self-hosted model servers and want to know what Marbor needs, how far it is validated and how to secure it.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Marbor review",
    "targetKeywords": [
      "marbor",
      "marbor gateway",
      "marbor github",
      "marbor ollama",
      "llm router self hosted",
      "gpu inference gateway",
      "ollama load balancer"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Marbor is a free, self-hosted gateway that routes requests for local AI models to the GPU node that already has the model in memory.** **The project's own limitations page lists just one hardware combination, Ollama on NVIDIA, as validated, so treat the other runtimes as untested.**",
    "quickAnswerTop": {
      "en": {
        "question": "What does Marbor do?",
        "answer": "It gives your apps one Ollama- and OpenAI-compatible address and picks the server node for each request, preferring a node where the model is already loaded. Overflow to OpenAI or Anthropic is optional and off by default.",
        "bullets": [
          "One Go binary with SQLite storage; Apache-2.0.",
          "Runtimes: Ollama, vLLM, llama.cpp, MLX and the legacy TGI.",
          "Change the default admin / admin login right away.",
          "One instance only: no built-in high availability."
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
        "label": "What Is Marbor?",
        "anchor": "what-is-marbor"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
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
        "label": "Limits and Open Questions",
        "anchor": "who-should-not-use"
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
            "text": "Marbor is a gateway that spreads AI requests across your own model servers and prefers the one that already has the model loaded."
          },
          {
            "type": "plain-terms",
            "text": "Your apps talk to one address; Marbor decides which of your machines answers, so a model does not have to be loaded again each time."
          }
        ],
        "items": [
          "Version 0.26.0 (27 November 2026); last change on the main branch 3 December 2026.",
          "Client port 11434 and admin dashboard port 8080.",
          "Validated per the project: Ollama on NVIDIA only.",
          "Cloud overflow is off unless you set it up.",
          "A commercial offering is announced in the roadmap; the core is said to stay free."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Read on 25 December 2026; PromptQuorum has not installed or tested Marbor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Marbor",
        "content": "**Check the validation status and the security defaults before you put Marbor in front of real traffic.**",
        "items": [
          "Validation: the [limitations page](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md) marks 1 of 20 runtime and GPU combinations as validated, 16 as untested and 3 as unsupported.",
          "Headline figure: the \"43x\" speed-up compares the fastest warm request (0.4 s) with the median cold start. The medians in the same table are 17.3 s cold (3 runs) and 8.1 s warm (10 runs).",
          "Security: a new install accepts admin / admin until the first login, which forces a change; the admin port listens on all interfaces and there is no built-in TLS, per the [security policy](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md).",
          "Alternatives: [LiteLLM](/power-local-llm/litellm-review) if you mainly combine cloud providers, or [Plano](/power-local-llm/plano-review).",
          "What this page adds: the validation matrix, benchmark reading and security defaults in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Marbor."
      },
      "overview": {
        "id": "what-is-marbor",
        "title": "What Is Marbor?",
        "content": [
          "**Marbor is a control plane for self-hosted inference: one endpoint in front of several model servers.** It polls Ollama nodes every 2 seconds for loaded models and free memory, sends a request to a warm node first, and otherwise to the node with most headroom. It can retry on another node, queue requests, and keep chosen Ollama models loaded.",
          "It also manages access: bearer keys with rate limits, model allow-lists and quotas, token and cost tracking, a dashboard, and optional Prometheus metrics. The security policy states that prompts and responses are not logged. Commits on [GitHub](https://github.com/Anirudhx7/marbor) come mainly from one developer."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install from the official script, a release binary or Docker Compose.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Linux and macOS",
            "How to get it": "[Install script](https://github.com/Anirudhx7/marbor#quick-installer-linux--macos) from the README"
          },
          {
            "Option": "Windows",
            "How to get it": "[marbor-windows-amd64.exe](https://github.com/Anirudhx7/marbor/releases/latest) from the releases page"
          },
          {
            "Option": "Docker",
            "How to get it": "Compose file in the repository; image ghcr.io/anirudhx7/marbor"
          },
          {
            "Option": "Website",
            "How to get it": "[marbor.in](https://marbor.in) and a read-only live demo"
          }
        ],
        "note": "The README says macOS binaries are not yet notarized. Read the install script before piping it into a shell."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "itemHeadings": true,
        "content": [
          "**You need at least one running model server for Marbor to route to.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Gateway",
            "What the sources say": "Single static binary for Linux, macOS or Windows"
          },
          {
            "Item": "Backends",
            "What the sources say": "Ollama, vLLM, llama.cpp server, MLX or TGI"
          },
          {
            "Item": "Ports",
            "What the sources say": "11434 for clients, 8080 for the admin dashboard"
          },
          {
            "Item": "Storage",
            "What the sources say": "SQLite file plus an encryption key file to back up"
          },
          {
            "Item": "GPU data",
            "What the sources say": "Richest with Ollama and the optional agent on each node"
          },
          {
            "Item": "RAM and VRAM",
            "What the sources say": "No figure stated for the gateway"
          }
        ],
        "note": "Port 11434 is also the usual Ollama port, so plan which host runs which."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**All features below come from the project documentation; none was tested here.**"
        ],
        "items": [
          "**Warm-first routing** with VRAM-fit placement for cold requests.",
          "**One API:** native Ollama paths and OpenAI-compatible /v1 paths.",
          "**Keys and quotas:** per-key rate limits, model allow-lists and daily or monthly limits.",
          "**Fit check:** shows whether a model fits a node before you download it.",
          "**Cloud overflow:** optional OpenAI or Anthropic fallback with cost per key.",
          "**Node drain and config reload** for maintenance without dropping connections."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Requests go from your app to Marbor and then to your own nodes.** According to the security policy, request and response bodies are not logged; key names, model names, node names and latency are. Client IP addresses are recorded for admin logins and changes, not for each request.",
          "If you configure cloud overflow and local capacity is exhausted, the request goes to OpenAI or Anthropic under their terms. Back up the key file: the documentation says losing it makes stored secrets unrecoverable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the project's statements. PromptQuorum has not audited the code or watched its network traffic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Operators of two or more GPU machines** who want one endpoint and warm-model routing.",
          "**Teams that need per-key limits and usage records** on their own hardware.",
          "**Ollama on NVIDIA users** who match the combination the project validated."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limits and Open Questions",
        "items": [
          "**High-availability setups:** one process, no leader election or failover between instances.",
          "**Heavy traffic:** the project reports log entries being dropped from about 200 to 300 requests per second.",
          "**vLLM, llama.cpp or MLX users who need proof:** the project lists these as untested.",
          "**Single-PC users:** with one machine, a router adds little."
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
            "App": "[LiteLLM](/power-local-llm/litellm-review)",
            "Platforms": "Linux, Mac, Windows",
            "Price / license": "Freemium / MIT core",
            "Key difference": "Gateway for over 100 provider APIs with cost tracking"
          },
          {
            "App": "[Plano](/power-local-llm/plano-review)",
            "Platforms": "Linux (Docker)",
            "Price / license": "Freemium / Apache-2.0",
            "Key difference": "Envoy-based proxy for agent apps with guardrails"
          },
          {
            "App": "[ClawRouter](/power-local-llm/clawrouter-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Freemium / MIT",
            "Key difference": "Picks a model per request, including free open-weight ones"
          }
        ],
        "note": "Check current price, license and platforms on each project's own page; none of these was tested against Marbor."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Marbor free?",
            "a": "The code is Apache-2.0 licensed and free to use. The roadmap announces a planned commercial offering for governance and a managed control plane."
          },
          {
            "q": "Does Marbor run models itself?",
            "a": "No. It forwards requests to servers such as Ollama, vLLM or llama.cpp that you run."
          },
          {
            "q": "Does it send data to the cloud?",
            "a": "Only if you configure cloud overflow, which is off by default according to the README."
          },
          {
            "q": "Is Marbor production ready?",
            "a": "The project documents its limits: one instance, no high availability and one validated hardware combination. Test it on your own setup first."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Marbor offers a clear idea, send each request to the machine that already holds the model, in a single Apache-2.0 binary with key management included, and it documents its own gaps unusually openly. Those gaps matter: one validated combination, no high availability, a default password to change and a young code base led by one developer. It suits home labs and small teams with several Ollama nodes who can test before relying on it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Marbor](https://marbor.in): product page, checked 25 December 2026.",
          "[GitHub README](https://github.com/Anirudhx7/marbor#readme): features, install options and benchmark.",
          "[Known Limitations](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md): topology, throughput and validation matrix.",
          "[Security Policy](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md): login, TLS and logging behaviour.",
          "[Release v0.26.0](https://github.com/Anirudhx7/marbor/releases/tag/v0.26.0): release of 27 November 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LiteLLM Review](/power-local-llm/litellm-review): a gateway across many provider APIs.",
          "[Plano Review](/power-local-llm/plano-review): an Envoy-based proxy for agent apps.",
          "[ClawRouter Review](/power-local-llm/clawrouter-review): an agent-native model router.",
          "[Local AI Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Marbor Review: Check What Is Validated Before You Deploy",
      "description": "Marbor routes local AI requests to the GPU node with the model loaded. The project lists only Ollama on NVIDIA as validated. Check this first.",
      "url": "https://www.promptquorum.com/power-local-llm/marbor-review",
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
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People running self-hosted GPU servers for local AI"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Marbor"
        },
        {
          "@type": "Thing",
          "name": "LLM gateway"
        },
        {
          "@type": "Thing",
          "name": "Self-hosted inference"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/marbor-review"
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
          "name": "Marbor Review",
          "item": "https://www.promptquorum.com/power-local-llm/marbor-review"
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
    "theme": "Overview & Reference",
    "title": "Marbor Rezension: Vor dem Einsatz prüfen, was validiert ist",
    "seoTitle": "Marbor Rezension: Vor dem Einsatz Validierung prüfen",
    "intro": "[Marbor](https://marbor.in) ist ein Gateway mit Apache-2.0-Lizenz, das vor selbst gehosteten KI-Servern steht und jede Anfrage an einen Knoten schickt, der das Modell bereits geladen hat. Es arbeitet mit Ollama, vLLM, llama.cpp, TGI und MLX hinter einer Adresse. Die neueste Version 0.26.0 stammt vom 27. November 2026. Dieser Beitrag stützt sich auf die offizielle Website und das Repository; PromptQuorum hat Marbor weder installiert noch getestet.",
    "metaDescription": "Marbor leitet lokale KI-Anfragen an den GPU-Knoten mit geladenem Modell. Validiert ist laut Projekt nur Ollama auf NVIDIA. Das vorab prüfen.",
    "twitterDescription": "Marbor: offenes Gateway für eigene GPU-Knoten. Was es kann, was das Projekt selbst als ungetestet führt und wie Sie es absichern.",
    "audience": "Wer eigene Modellserver betreibt und wissen will, was Marbor braucht, wie weit es validiert ist und wie man es absichert.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Marbor Rezension",
    "targetKeywords": [
      "marbor",
      "marbor gateway",
      "marbor github",
      "marbor ollama",
      "llm router selbst hosten",
      "gpu inferenz gateway",
      "ollama load balancer"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Marbor ist ein kostenloses, selbst gehostetes Gateway, das Anfragen an lokale KI-Modelle zum GPU-Knoten leitet, der das Modell schon im Speicher hat.** **Die Seite mit den Einschränkungen führt nur eine Hardwarekombination, Ollama auf NVIDIA, als validiert; die übrigen Laufzeiten sollten Sie als ungetestet behandeln.**",
    "quickAnswerTop": {
      "de": {
        "question": "Was macht Marbor?",
        "answer": "Es gibt Ihren Apps eine Ollama- und OpenAI-kompatible Adresse und wählt für jede Anfrage den Server, bevorzugt einen, auf dem das Modell bereits geladen ist. Das Ausweichen zu OpenAI oder Anthropic ist optional und standardmäßig aus.",
        "bullets": [
          "Eine Go-Binärdatei mit SQLite-Speicher; Apache-2.0.",
          "Laufzeiten: Ollama, vLLM, llama.cpp, MLX und das ältere TGI.",
          "Den Standard-Login admin / admin sofort ändern.",
          "Nur eine Instanz: keine eingebaute Hochverfügbarkeit."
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
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Marbor?",
        "anchor": "what-is-marbor"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Durch Quellen belegte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und offene Fragen",
        "anchor": "who-should-not-use"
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
            "text": "Marbor ist ein Gateway, das KI-Anfragen auf Ihre eigenen Modellserver verteilt und den bevorzugt, der das Modell schon geladen hat."
          },
          {
            "type": "plain-terms",
            "text": "Ihre Apps sprechen mit einer Adresse; Marbor entscheidet, welcher Ihrer Rechner antwortet, damit ein Modell nicht jedes Mal neu geladen werden muss."
          }
        ],
        "items": [
          "Version 0.26.0 (27. November 2026); letzte Änderung im Hauptzweig am 3. Dezember 2026.",
          "Client-Port 11434, Admin-Dashboard auf Port 8080.",
          "Laut Projekt validiert: nur Ollama auf NVIDIA.",
          "Cloud-Überlauf ist aus, solange Sie ihn nicht einrichten.",
          "Die Roadmap kündigt ein kommerzielles Angebot an; der Kern soll kostenlos bleiben."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Gelesen am 25. Dezember 2026; PromptQuorum hat Marbor weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Marbor installieren",
        "content": "**Prüfen Sie Validierungsstand und Sicherheitsvorgaben, bevor Marbor vor echtem Datenverkehr steht.**",
        "items": [
          "Validierung: Die [Seite zu den Einschränkungen](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md) markiert 1 von 20 Kombinationen aus Laufzeit und GPU als validiert, 16 als ungetestet und 3 als nicht unterstützt.",
          "Schlagzeilenwert: Der Faktor „43x“ vergleicht die schnellste warme Anfrage (0,4 s) mit dem Median der Kaltstarts. In derselben Tabelle liegen die Mediane bei 17,3 s kalt (3 Läufe) und 8,1 s warm (10 Läufe).",
          "Sicherheit: Eine neue Installation akzeptiert admin / admin bis zur ersten Anmeldung, die eine Änderung erzwingt; der Admin-Port lauscht auf allen Schnittstellen, und TLS ist nicht eingebaut, so die [Sicherheitsrichtlinie](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md).",
          "Alternativen: [LiteLLM](/de/power-local-llm/litellm-review), wenn Sie vor allem Cloud-Anbieter bündeln, oder [Plano](/de/power-local-llm/plano-review).",
          "Was diese Seite ergänzt: Validierungsmatrix, Einordnung des Benchmarks und Sicherheitsvorgaben an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Marbor weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is-marbor",
        "title": "Was ist Marbor?",
        "content": [
          "**Marbor ist eine Steuerschicht für selbst gehostete Inferenz: ein Endpunkt vor mehreren Modellservern.** Es fragt Ollama-Knoten alle 2 Sekunden nach geladenen Modellen und freiem Speicher, schickt eine Anfrage zuerst an einen warmen Knoten und sonst an den mit den meisten Reserven. Es kann auf einem anderen Knoten wiederholen, Anfragen einreihen und ausgewählte Ollama-Modelle geladen halten.",
          "Dazu kommt die Zugriffsverwaltung: Bearer-Schlüssel mit Ratenlimits, Modell-Freigabelisten und Kontingenten, Token- und Kostenerfassung, ein Dashboard und optionale Prometheus-Metriken. Laut Sicherheitsrichtlinie werden Prompts und Antworten nicht protokolliert. Die Commits auf [GitHub](https://github.com/Anirudhx7/marbor) stammen überwiegend von einem Entwickler."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Installieren Sie per offiziellem Skript, Release-Binärdatei oder Docker Compose.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Linux und macOS",
            "So bekommen Sie es": "[Installationsskript](https://github.com/Anirudhx7/marbor#quick-installer-linux--macos) aus der README"
          },
          {
            "Option": "Windows",
            "So bekommen Sie es": "[marbor-windows-amd64.exe](https://github.com/Anirudhx7/marbor/releases/latest) von der Releases-Seite"
          },
          {
            "Option": "Docker",
            "So bekommen Sie es": "Compose-Datei im Repository; Image ghcr.io/anirudhx7/marbor"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[marbor.in](https://marbor.in) mit schreibgeschützter Live-Demo"
          }
        ],
        "note": "Laut README sind die macOS-Binärdateien noch nicht notarisiert. Lesen Sie das Skript, bevor Sie es an eine Shell übergeben."
      },
      "requirements": {
        "id": "requirements",
        "title": "Voraussetzungen",
        "itemHeadings": true,
        "content": [
          "**Sie brauchen mindestens einen laufenden Modellserver, an den Marbor weiterleiten kann.**"
        ],
        "columns": [
          "Punkt",
          "Angaben der Quellen"
        ],
        "rows": [
          {
            "Punkt": "Gateway",
            "Angaben der Quellen": "Einzelne statische Binärdatei für Linux, macOS oder Windows"
          },
          {
            "Punkt": "Backends",
            "Angaben der Quellen": "Ollama, vLLM, llama.cpp-Server, MLX oder TGI"
          },
          {
            "Punkt": "Ports",
            "Angaben der Quellen": "11434 für Clients, 8080 für das Admin-Dashboard"
          },
          {
            "Punkt": "Speicher",
            "Angaben der Quellen": "SQLite-Datei plus Schlüsseldatei, die gesichert werden muss"
          },
          {
            "Punkt": "GPU-Daten",
            "Angaben der Quellen": "Am ausführlichsten mit Ollama und optionalem Agent je Knoten"
          },
          {
            "Punkt": "RAM und VRAM",
            "Angaben der Quellen": "Für das Gateway keine Angabe"
          }
        ],
        "note": "Port 11434 ist auch der übliche Ollama-Port. Planen Sie, welcher Rechner was betreibt."
      },
      "features": {
        "id": "key-features",
        "title": "Durch Quellen belegte Funktionen",
        "content": [
          "**Alle folgenden Funktionen stammen aus der Projektdokumentation; keine wurde hier getestet.**"
        ],
        "items": [
          "**Warm-first-Routing** mit VRAM-gerechter Platzierung bei Kaltstarts.",
          "**Eine API:** native Ollama-Pfade und OpenAI-kompatible /v1-Pfade.",
          "**Schlüssel und Kontingente:** Ratenlimits, Modelllisten und Tages- oder Monatsgrenzen je Schlüssel.",
          "**Passt-Prüfung:** zeigt vor dem Download, ob ein Modell auf einen Knoten passt.",
          "**Cloud-Überlauf:** optional OpenAI oder Anthropic mit Kosten je Schlüssel.",
          "**Knoten leeren und Konfiguration neu laden**, ohne Verbindungen zu kappen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Anfragen gehen von Ihrer App zu Marbor und dann auf Ihre eigenen Knoten.** Laut Sicherheitsrichtlinie werden Inhalte von Anfragen und Antworten nicht protokolliert, wohl aber Schlüsselnamen, Modellnamen, Knotennamen und Latenz. Client-IP-Adressen werden bei Admin-Anmeldungen und -Änderungen erfasst, nicht bei jeder Anfrage.",
          "Ist Cloud-Überlauf eingerichtet und die lokale Kapazität erschöpft, geht die Anfrage an OpenAI oder Anthropic zu deren Bedingungen. Sichern Sie die Schlüsseldatei: Laut Dokumentation sind gespeicherte Geheimnisse ohne sie nicht wiederherstellbar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Projekts. PromptQuorum hat weder den Code geprüft noch den Netzwerkverkehr beobachtet."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Betreiber von zwei oder mehr GPU-Rechnern**, die einen Endpunkt und Routing zum warmen Modell wollen.",
          "**Teams mit Bedarf an Limits und Nutzungsdaten je Schlüssel** auf eigener Hardware.",
          "**Ollama auf NVIDIA**, also genau die vom Projekt validierte Kombination."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Grenzen und offene Fragen",
        "items": [
          "**Hochverfügbare Setups:** ein Prozess, keine Leader-Wahl und kein Failover zwischen Instanzen.",
          "**Viel Verkehr:** Laut Projekt gehen ab etwa 200 bis 300 Anfragen pro Sekunde Protokolleinträge verloren.",
          "**vLLM-, llama.cpp- oder MLX-Nutzer, die Belege brauchen:** Diese führt das Projekt als ungetestet.",
          "**Wer nur einen PC hat:** Ein Router bringt dort wenig."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Wettbewerber und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[LiteLLM](/de/power-local-llm/litellm-review)",
            "Plattformen": "Linux, Mac, Windows",
            "Preis / Lizenz": "Freemium / MIT-Kern",
            "Wichtigster Unterschied": "Gateway für über 100 Anbieter-APIs mit Kostenerfassung"
          },
          {
            "App": "[Plano](/de/power-local-llm/plano-review)",
            "Plattformen": "Linux (Docker)",
            "Preis / Lizenz": "Freemium / Apache-2.0",
            "Wichtigster Unterschied": "Envoy-basierter Proxy für Agenten-Apps mit Schutzregeln"
          },
          {
            "App": "[ClawRouter](/de/power-local-llm/clawrouter-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Wählt je Anfrage ein Modell, auch freie Open-Weight-Modelle"
          }
        ],
        "note": "Prüfen Sie Preis, Lizenz und Plattformen auf der Seite des jeweiligen Projekts; keines davon wurde mit Marbor verglichen getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Marbor kostenlos?",
            "a": "Der Code steht unter Apache-2.0 und ist kostenlos nutzbar. Die Roadmap kündigt ein geplantes kommerzielles Angebot für Governance und eine verwaltete Steuerschicht an."
          },
          {
            "q": "Führt Marbor selbst Modelle aus?",
            "a": "Nein. Es leitet Anfragen an Server wie Ollama, vLLM oder llama.cpp weiter, die Sie betreiben."
          },
          {
            "q": "Sendet es Daten in die Cloud?",
            "a": "Nur wenn Sie den Cloud-Überlauf einrichten, der laut README standardmäßig aus ist."
          },
          {
            "q": "Ist Marbor produktionsreif?",
            "a": "Das Projekt benennt seine Grenzen: eine Instanz, keine Hochverfügbarkeit und eine validierte Hardwarekombination. Testen Sie es zuerst in Ihrer Umgebung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Marbor setzt eine klare Idee um, jede Anfrage an den Rechner zu schicken, der das Modell bereits hält, in einer Apache-2.0-Binärdatei mit Schlüsselverwaltung, und benennt eigene Lücken ungewöhnlich offen. Diese zählen: eine validierte Kombination, keine Hochverfügbarkeit, ein zu änderndes Standardpasswort und eine junge Codebasis unter Führung eines Entwicklers. Geeignet für Homelabs und kleine Teams mit mehreren Ollama-Knoten, die vor dem Einsatz selbst testen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Marbor](https://marbor.in): Produktseite, geprüft am 25. Dezember 2026.",
          "[GitHub README](https://github.com/Anirudhx7/marbor#readme): Funktionen, Installationswege und Benchmark.",
          "[Known Limitations](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md): Topologie, Durchsatz und Validierungsmatrix.",
          "[Security Policy](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md): Anmeldung, TLS und Protokollierung.",
          "[Release v0.26.0](https://github.com/Anirudhx7/marbor/releases/tag/v0.26.0): Release vom 27. November 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[LiteLLM Rezension](/de/power-local-llm/litellm-review): Gateway über viele Anbieter-APIs.",
          "[Plano Rezension](/de/power-local-llm/plano-review): Envoy-basierter Proxy für Agenten-Apps.",
          "[ClawRouter Rezension](/de/power-local-llm/clawrouter-review): Modell-Router für Agenten.",
          "[Verzeichnis für lokale KI-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Overview & Reference",
    "title": "Marbor: revisa qué está validado antes de desplegarlo",
    "seoTitle": "Marbor reseña: revisa qué está validado antes de usarlo",
    "intro": "[Marbor](https://marbor.in) es una pasarela con licencia Apache-2.0 que se coloca delante de servidores de IA autoalojados y envía cada petición a un nodo que ya tiene el modelo cargado. Funciona con Ollama, vLLM, llama.cpp, TGI y MLX detrás de una sola dirección. La última versión, 0.26.0, es del 27 de noviembre de 2026. Esta reseña se basa en el sitio oficial y el repositorio; PromptQuorum no ha instalado ni probado Marbor.",
    "metaDescription": "Marbor envía peticiones de IA local al nodo GPU con el modelo cargado. El proyecto solo da por validado Ollama en NVIDIA. Revísalo antes de usarlo.",
    "twitterDescription": "Marbor: pasarela abierta para tus nodos GPU. Qué hace, qué marca el propio proyecto como no probado y cómo asegurarlo.",
    "audience": "Quienes gestionan sus propios servidores de modelos y quieren saber qué necesita Marbor, hasta dónde está validado y cómo asegurarlo.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Marbor reseña",
    "targetKeywords": [
      "marbor",
      "marbor gateway",
      "marbor github",
      "marbor ollama",
      "router llm autoalojado",
      "pasarela de inferencia gpu",
      "balanceador ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Marbor es una pasarela gratuita y autoalojada que dirige las peticiones de modelos de IA local al nodo GPU que ya tiene el modelo en memoria.** **La propia página de limitaciones del proyecto solo da por validada una combinación, Ollama en NVIDIA, así que trata los demás motores como no probados.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué hace Marbor?",
        "answer": "Da a tus apps una dirección compatible con Ollama y OpenAI y elige el servidor para cada petición, prefiriendo uno donde el modelo ya está cargado. El desbordamiento hacia OpenAI o Anthropic es opcional y viene desactivado.",
        "bullets": [
          "Un solo binario en Go con almacenamiento SQLite; Apache-2.0.",
          "Motores: Ollama, vLLM, llama.cpp, MLX y el heredado TGI.",
          "Cambia enseguida el acceso por defecto admin / admin.",
          "Una sola instancia: sin alta disponibilidad integrada."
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
        "label": "¿Qué es Marbor?",
        "anchor": "what-is-marbor"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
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
        "label": "Límites y preguntas abiertas",
        "anchor": "who-should-not-use"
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
            "text": "Marbor es una pasarela que reparte las peticiones de IA entre tus propios servidores y prefiere el que ya tiene el modelo cargado."
          },
          {
            "type": "plain-terms",
            "text": "Tus apps hablan con una sola dirección; Marbor decide cuál de tus máquinas responde, para no volver a cargar el modelo cada vez."
          }
        ],
        "items": [
          "Versión 0.26.0 (27 de noviembre de 2026); último cambio en la rama principal el 3 de diciembre de 2026.",
          "Puerto 11434 para clientes y 8080 para el panel.",
          "Validado según el proyecto: solo Ollama en NVIDIA.",
          "El desbordamiento a la nube está desactivado si no lo configuras.",
          "La hoja de ruta anuncia una oferta comercial; el núcleo seguirá siendo gratuito, según el proyecto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Marbor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Marbor",
        "content": "**Comprueba la validación y los ajustes de seguridad antes de poner Marbor ante tráfico real.**",
        "items": [
          "Validación: la [página de limitaciones](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md) marca como validada 1 de 20 combinaciones de motor y GPU, 16 como no probadas y 3 como no admitidas.",
          "Cifra destacada: la mejora de «43x» compara la petición en caliente más rápida (0,4 s) con la mediana en frío. Las medianas de la misma tabla son 17,3 s en frío (3 ejecuciones) y 8,1 s en caliente (10).",
          "Seguridad: una instalación nueva admite admin / admin hasta el primer acceso, que obliga a cambiarlo; el puerto de administración escucha en todas las interfaces y no hay TLS integrado, según la [política de seguridad](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md).",
          "Alternativas: [LiteLLM](/es/power-local-llm/litellm-review) si sobre todo combinas proveedores en la nube, o [Plano](/es/power-local-llm/plano-review).",
          "Qué aporta esta página: matriz de validación, lectura del benchmark y ajustes de seguridad en un solo sitio."
        ],
        "note": "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Marbor."
      },
      "overview": {
        "id": "what-is-marbor",
        "title": "¿Qué es Marbor?",
        "content": [
          "**Marbor es un plano de control para inferencia autoalojada: un punto de acceso delante de varios servidores de modelos.** Consulta los nodos Ollama cada 2 segundos sobre modelos cargados y memoria libre, envía primero a un nodo en caliente y si no al que más margen tiene. Puede reintentar en otro nodo, encolar peticiones y mantener cargados modelos Ollama elegidos.",
          "También gestiona el acceso: claves con límites de ritmo, listas de modelos permitidos y cuotas, recuento de tokens y coste, un panel y métricas Prometheus opcionales. La política de seguridad indica que no se registran prompts ni respuestas. Los commits en [GitHub](https://github.com/Anirudhx7/marbor) son sobre todo de un desarrollador."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Instálalo con el script oficial, un binario de la versión o Docker Compose.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Linux y macOS",
            "Cómo conseguirlo": "[Script de instalación](https://github.com/Anirudhx7/marbor#quick-installer-linux--macos) del README"
          },
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "[marbor-windows-amd64.exe](https://github.com/Anirudhx7/marbor/releases/latest) desde las versiones"
          },
          {
            "Opción": "Docker",
            "Cómo conseguirlo": "Archivo Compose en el repositorio; imagen ghcr.io/anirudhx7/marbor"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[marbor.in](https://marbor.in) con demo de solo lectura"
          }
        ],
        "note": "El README indica que los binarios de macOS aún no están notarizados. Lee el script antes de pasarlo a una shell."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**Necesitas al menos un servidor de modelos en marcha al que Marbor pueda enviar.**"
        ],
        "columns": [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Aspecto": "Pasarela",
            "Qué dicen las fuentes": "Un binario estático para Linux, macOS o Windows"
          },
          {
            "Aspecto": "Motores",
            "Qué dicen las fuentes": "Ollama, servidor llama.cpp, vLLM, MLX o TGI"
          },
          {
            "Aspecto": "Puertos",
            "Qué dicen las fuentes": "11434 para clientes, 8080 para el panel"
          },
          {
            "Aspecto": "Almacenamiento",
            "Qué dicen las fuentes": "Archivo SQLite y un archivo de clave que conviene respaldar"
          },
          {
            "Aspecto": "Datos de GPU",
            "Qué dicen las fuentes": "Más completos con Ollama y el agente opcional en cada nodo"
          },
          {
            "Aspecto": "RAM y VRAM",
            "Qué dicen las fuentes": "Sin cifra para la pasarela"
          }
        ],
        "note": "El 11434 también es el puerto habitual de Ollama; decide qué máquina usa cada uno."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Todas estas funciones proceden de la documentación; ninguna se ha probado aquí.**"
        ],
        "items": [
          "**Enrutado al modelo cargado** y colocación según VRAM en frío.",
          "**Una API:** rutas nativas de Ollama y rutas /v1 compatibles con OpenAI.",
          "**Claves y cuotas:** límites por clave, listas de modelos y topes diarios o mensuales.",
          "**Comprobación de encaje:** indica si un modelo cabe en un nodo antes de descargarlo.",
          "**Desbordamiento a la nube:** OpenAI o Anthropic opcional, con coste por clave.",
          "**Drenaje de nodos y recarga de configuración** sin cortar conexiones."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Las peticiones van de tu app a Marbor y luego a tus propios nodos.** Según la política de seguridad, no se registran los cuerpos de petición ni de respuesta; sí los nombres de clave, modelo y nodo y la latencia. Las IP se guardan en los accesos y cambios de administración, no en cada petición.",
          "Si configuras el desbordamiento y se agota la capacidad local, la petición va a OpenAI o Anthropic bajo sus condiciones. Respalda el archivo de clave: según la documentación, sin él los secretos guardados no se recuperan."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del proyecto. PromptQuorum no ha auditado el código ni observado el tráfico."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Quienes tienen dos o más máquinas con GPU** y quieren un solo punto de acceso con enrutado al modelo cargado.",
          "**Equipos que necesitan límites y registros por clave** en su propio hardware.",
          "**Usuarios de Ollama en NVIDIA**, la combinación que el proyecto ha validado."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Límites y preguntas abiertas",
        "items": [
          "**Entornos de alta disponibilidad:** un solo proceso, sin elección de líder ni conmutación entre instancias.",
          "**Mucho tráfico:** el proyecto informa de pérdida de registros a partir de unas 200 a 300 peticiones por segundo.",
          "**Usuarios de vLLM, llama.cpp o MLX que exijan pruebas:** el proyecto los da como no probados.",
          "**Un solo PC:** un router aporta poco."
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
            "App": "[LiteLLM](/es/power-local-llm/litellm-review)",
            "Plataformas": "Linux, Mac, Windows",
            "Precio / licencia": "Freemium / núcleo MIT",
            "Diferencia principal": "Pasarela para más de 100 API de proveedores con control de costes"
          },
          {
            "App": "[Plano](/es/power-local-llm/plano-review)",
            "Plataformas": "Linux (Docker)",
            "Precio / licencia": "Freemium / Apache-2.0",
            "Diferencia principal": "Proxy basado en Envoy para apps de agentes con salvaguardas"
          },
          {
            "App": "[ClawRouter](/es/power-local-llm/clawrouter-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia principal": "Elige modelo por petición, incluidos modelos abiertos gratuitos"
          }
        ],
        "note": "Comprueba el precio, la licencia y las plataformas en la página de cada proyecto; ninguno se probó frente a Marbor."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Marbor es gratis?",
            "a": "El código tiene licencia Apache-2.0 y es gratuito. La hoja de ruta anuncia una oferta comercial prevista de gobernanza y plano de control gestionado."
          },
          {
            "q": "¿Marbor ejecuta modelos?",
            "a": "No. Reenvía las peticiones a servidores como Ollama, vLLM o llama.cpp que tú ejecutas."
          },
          {
            "q": "¿Envía datos a la nube?",
            "a": "Solo si configuras el desbordamiento, desactivado por defecto según el README."
          },
          {
            "q": "¿Está listo para producción?",
            "a": "El proyecto documenta sus límites: una instancia, sin alta disponibilidad y una combinación de hardware validada. Pruébalo antes en tu entorno."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Marbor aplica una idea clara, enviar cada petición a la máquina que ya tiene el modelo, en un binario Apache-2.0 con gestión de claves, y documenta sus huecos con una franqueza poco habitual. Esos huecos importan: una sola combinación validada, sin alta disponibilidad, una contraseña por defecto que cambiar y un código joven llevado por un desarrollador. Encaja en laboratorios caseros y equipos pequeños con varios nodos Ollama que puedan probarlo antes."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Marbor](https://marbor.in): página del producto, consultada el 25 de diciembre de 2026.",
          "[GitHub README](https://github.com/Anirudhx7/marbor#readme): funciones, instalación y benchmark.",
          "[Known Limitations](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md): topología, rendimiento y matriz de validación.",
          "[Security Policy](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md): acceso, TLS y registros.",
          "[Release v0.26.0](https://github.com/Anirudhx7/marbor/releases/tag/v0.26.0): versión del 27 de noviembre de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LiteLLM: reseña](/es/power-local-llm/litellm-review): una pasarela para muchas API de proveedores.",
          "[Plano: reseña](/es/power-local-llm/plano-review): un proxy basado en Envoy para agentes.",
          "[ClawRouter: reseña](/es/power-local-llm/clawrouter-review): un enrutador de modelos para agentes.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "theme": "Overview & Reference",
    "title": "Marbor : vérifiez ce qui est validé avant de le déployer",
    "seoTitle": "Marbor test : vérifiez ce qui est validé avant usage",
    "intro": "[Marbor](https://marbor.in) est une passerelle sous licence Apache-2.0 placée devant des serveurs d'IA auto-hébergés, qui envoie chaque requête à un nœud ayant déjà chargé le modèle. Elle réunit Ollama, vLLM, llama.cpp, TGI et MLX derrière une seule adresse. La dernière version, 0.26.0, date du 27 novembre 2026. Cet article s'appuie sur le site officiel et le dépôt ; PromptQuorum n'a ni installé ni testé Marbor.",
    "metaDescription": "Marbor dirige les requêtes d'IA locale vers le nœud GPU où le modèle est chargé. Seul Ollama sur NVIDIA est validé par le projet. À vérifier.",
    "twitterDescription": "Marbor : passerelle ouverte pour vos nœuds GPU. Ce qu'elle fait, ce que le projet classe comme non testé et comment la sécuriser.",
    "audience": "Ceux qui exploitent leurs serveurs de modèles et veulent savoir ce qu'exige Marbor, jusqu'où il est validé et comment le sécuriser.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test Marbor",
    "targetKeywords": [
      "marbor",
      "marbor gateway",
      "marbor github",
      "marbor ollama",
      "routeur llm auto-hébergé",
      "passerelle d'inférence gpu",
      "répartiteur ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Marbor est une passerelle gratuite et auto-hébergée qui dirige les requêtes vers vos modèles d'IA locale sur le nœud GPU qui les a déjà en mémoire.** **La page des limites du projet ne déclare validée qu'une combinaison, Ollama sur NVIDIA : considérez les autres moteurs comme non testés.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Que fait Marbor ?",
        "answer": "Il offre à vos applications une adresse compatible Ollama et OpenAI et choisit le serveur de chaque requête, de préférence un nœud où le modèle est déjà chargé. Le débordement vers OpenAI ou Anthropic est facultatif et désactivé par défaut.",
        "bullets": [
          "Un binaire Go avec stockage SQLite ; Apache-2.0.",
          "Moteurs : Ollama, vLLM, llama.cpp, MLX et l'ancien TGI.",
          "Changez sans attendre l'identifiant par défaut admin / admin.",
          "Une seule instance : pas de haute disponibilité intégrée."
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
        "label": "Qu'est-ce que Marbor ?",
        "anchor": "what-is-marbor"
      },
      {
        "label": "Où le trouver",
        "anchor": "get-it"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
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
        "label": "Limites et questions ouvertes",
        "anchor": "who-should-not-use"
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
            "text": "Marbor est une passerelle qui répartit les requêtes d'IA entre vos serveurs de modèles et préfère celui qui a déjà le modèle chargé."
          },
          {
            "type": "plain-terms",
            "text": "Vos applications parlent à une seule adresse ; Marbor choisit la machine qui répond, pour éviter de recharger le modèle à chaque fois."
          }
        ],
        "items": [
          "Version 0.26.0 (27 novembre 2026) ; dernier changement sur la branche principale le 3 décembre 2026.",
          "Port 11434 pour les clients, 8080 pour le tableau de bord.",
          "Validé selon le projet : Ollama sur NVIDIA seulement.",
          "Le débordement cloud reste désactivé sans configuration.",
          "La feuille de route annonce une offre commerciale ; le cœur doit rester gratuit."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Lu le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé Marbor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer Marbor",
        "content": "**Vérifiez l'état de validation et les réglages de sécurité avant d'exposer Marbor à un trafic réel.**",
        "items": [
          "Validation : la [page des limites](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md) marque 1 combinaison moteur/GPU sur 20 comme validée, 16 comme non testées et 3 comme non prises en charge.",
          "Chiffre phare : le « 43x » compare la requête à chaud la plus rapide (0,4 s) à la médiane à froid. Les médianes du même tableau sont 17,3 s à froid (3 essais) et 8,1 s à chaud (10).",
          "Sécurité : une installation neuve accepte admin / admin jusqu'à la première connexion, qui impose un changement ; le port d'administration écoute sur toutes les interfaces et aucun TLS n'est intégré, selon la [politique de sécurité](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md).",
          "Alternatives : [LiteLLM](/fr/power-local-llm/litellm-review) pour surtout agréger des fournisseurs cloud, ou [Plano](/fr/power-local-llm/plano-review).",
          "Ce que cette page ajoute : matrice de validation, lecture du benchmark et réglages de sécurité au même endroit."
        ],
        "note": "Lu le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé Marbor."
      },
      "overview": {
        "id": "what-is-marbor",
        "title": "Qu'est-ce que Marbor ?",
        "content": [
          "**Marbor est un plan de contrôle pour l'inférence auto-hébergée : un point d'accès devant plusieurs serveurs de modèles.** Il interroge les nœuds Ollama toutes les 2 secondes sur les modèles chargés et la mémoire libre, envoie d'abord vers un nœud à chaud, sinon vers celui qui a le plus de marge. Il peut réessayer ailleurs, mettre en file et garder des modèles Ollama chargés.",
          "Il gère aussi les accès : clés avec limites de débit, listes de modèles autorisés et quotas, suivi des jetons et des coûts, tableau de bord et métriques Prometheus facultatives. La politique de sécurité indique que prompts et réponses ne sont pas journalisés. Les commits sur [GitHub](https://github.com/Anirudhx7/marbor) viennent surtout d'un développeur."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le trouver",
        "content": [
          "**Installez-le par le script officiel, un binaire publié ou Docker Compose.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Linux et macOS",
            "Comment l'obtenir": "[Script d'installation](https://github.com/Anirudhx7/marbor#quick-installer-linux--macos) du README"
          },
          {
            "Option": "Windows",
            "Comment l'obtenir": "[marbor-windows-amd64.exe](https://github.com/Anirudhx7/marbor/releases/latest) depuis les versions"
          },
          {
            "Option": "Docker",
            "Comment l'obtenir": "Fichier Compose dans le dépôt ; image ghcr.io/anirudhx7/marbor"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[marbor.in](https://marbor.in) avec démo en lecture seule"
          }
        ],
        "note": "Le README précise que les binaires macOS ne sont pas encore notariés. Lisez le script avant de le passer à un shell."
      },
      "requirements": {
        "id": "requirements",
        "title": "Configuration requise",
        "itemHeadings": true,
        "content": [
          "**Il faut au moins un serveur de modèles en marche vers lequel Marbor peut router.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Passerelle",
            "Ce que disent les sources": "Un binaire statique pour Linux, macOS ou Windows"
          },
          {
            "Élément": "Moteurs",
            "Ce que disent les sources": "Ollama, vLLM, serveur llama.cpp, MLX ou TGI"
          },
          {
            "Élément": "Ports",
            "Ce que disent les sources": "11434 pour les clients, 8080 pour l'administration"
          },
          {
            "Élément": "Stockage",
            "Ce que disent les sources": "Fichier SQLite et fichier de clé à sauvegarder"
          },
          {
            "Élément": "Données GPU",
            "Ce que disent les sources": "Les plus riches avec Ollama et l'agent facultatif par nœud"
          },
          {
            "Élément": "RAM et VRAM",
            "Ce que disent les sources": "Aucun chiffre pour la passerelle"
          }
        ],
        "note": "Le port 11434 est aussi celui d'Ollama par habitude ; répartissez les rôles entre machines."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Toutes ces fonctions viennent de la documentation du projet ; aucune n'a été testée ici.**"
        ],
        "items": [
          "**Routage vers le modèle chargé** et placement selon la VRAM à froid.",
          "**Une API :** chemins Ollama natifs et chemins /v1 compatibles OpenAI.",
          "**Clés et quotas :** débit, listes de modèles et plafonds journaliers ou mensuels par clé.",
          "**Test de capacité :** indique si un modèle tient sur un nœud avant téléchargement.",
          "**Débordement cloud :** OpenAI ou Anthropic en option, avec coût par clé.",
          "**Vidange de nœud et rechargement de configuration** sans couper les connexions."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Les requêtes vont de votre application à Marbor puis à vos propres nœuds.** Selon la politique de sécurité, le contenu des requêtes et réponses n'est pas journalisé ; les noms de clé, de modèle et de nœud et la latence le sont. Les adresses IP sont enregistrées pour les connexions et changements d'administration, pas à chaque requête.",
          "Si vous configurez le débordement et que la capacité locale est saturée, la requête part chez OpenAI ou Anthropic selon leurs conditions. Sauvegardez le fichier de clé : d'après la documentation, sans lui les secrets stockés sont perdus."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations du projet. PromptQuorum n'a ni audité le code ni observé le trafic."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Exploitants de deux machines GPU ou plus** voulant un seul point d'accès et un routage vers le modèle chargé.",
          "**Équipes ayant besoin de limites et de relevés par clé** sur leur matériel.",
          "**Utilisateurs d'Ollama sur NVIDIA**, la combinaison validée par le projet."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites et questions ouvertes",
        "items": [
          "**Haute disponibilité :** un seul processus, sans élection de leader ni bascule entre instances.",
          "**Fort trafic :** le projet signale des entrées de journal perdues à partir d'environ 200 à 300 requêtes par seconde.",
          "**Utilisateurs de vLLM, llama.cpp ou MLX exigeant des preuves :** le projet les dit non testés.",
          "**Un seul PC :** un routeur apporte peu."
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
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[LiteLLM](/fr/power-local-llm/litellm-review)",
            "Plateformes": "Linux, Mac, Windows",
            "Prix / licence": "Freemium / cœur MIT",
            "Différence principale": "Passerelle vers plus de 100 API de fournisseurs avec suivi des coûts"
          },
          {
            "Application": "[Plano](/fr/power-local-llm/plano-review)",
            "Plateformes": "Linux (Docker)",
            "Prix / licence": "Freemium / Apache-2.0",
            "Différence principale": "Proxy basé sur Envoy pour applications agentiques avec garde-fous"
          },
          {
            "Application": "[ClawRouter](/fr/power-local-llm/clawrouter-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Choisit un modèle par requête, dont des modèles ouverts gratuits"
          }
        ],
        "note": "Vérifiez le prix, la licence et les plateformes sur la page de chaque projet ; aucun n'a été testé face à Marbor."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Marbor est-il gratuit ?",
            "a": "Le code est sous licence Apache-2.0 et gratuit. La feuille de route annonce une offre commerciale prévue pour la gouvernance et un plan de contrôle géré."
          },
          {
            "q": "Marbor exécute-t-il des modèles ?",
            "a": "Non. Il transmet les requêtes à des serveurs comme Ollama, vLLM ou llama.cpp que vous exploitez."
          },
          {
            "q": "Envoie-t-il des données au cloud ?",
            "a": "Seulement si vous configurez le débordement, désactivé par défaut selon le README."
          },
          {
            "q": "Est-il prêt pour la production ?",
            "a": "Le projet documente ses limites : une instance, pas de haute disponibilité et une combinaison matérielle validée. Testez-le d'abord chez vous."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Marbor met en œuvre une idée claire, envoyer chaque requête à la machine qui détient déjà le modèle, dans un binaire Apache-2.0 avec gestion des clés, et il documente ses lacunes avec une franchise peu courante. Elles comptent : une seule combinaison validée, pas de haute disponibilité, un mot de passe par défaut à changer et un code jeune mené par un développeur. Il convient aux labos domestiques et petites équipes avec plusieurs nœuds Ollama capables de tester avant de s'y fier."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Marbor](https://marbor.in): page produit, consultée le 25 décembre 2026.",
          "[GitHub README](https://github.com/Anirudhx7/marbor#readme): fonctions, installation et benchmark.",
          "[Known Limitations](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md): topologie, débit et matrice de validation.",
          "[Security Policy](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md): connexion, TLS et journalisation.",
          "[Release v0.26.0](https://github.com/Anirudhx7/marbor/releases/tag/v0.26.0): version du 27 novembre 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[LiteLLM : test](/fr/power-local-llm/litellm-review): une passerelle vers de nombreuses API.",
          "[Plano : test](/fr/power-local-llm/plano-review): un proxy basé sur Envoy pour les agents.",
          "[ClawRouter : test](/fr/power-local-llm/clawrouter-review): un routeur de modèles pour agents.",
          "[Annuaire des logiciels d'IA locale](/fr/directory) : le catalogue complet des outils d'IA locale."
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
    "theme": "Overview & Reference",
    "title": "Marbor：導入前に検証済みの範囲を確認する",
    "seoTitle": "Marbor レビュー：導入前に検証済みの範囲を確認",
    "intro": "[Marbor](https://marbor.in)は、セルフホストのAIサーバー群の前段に置き、モデルを読み込み済みのノードへリクエストを送るApache-2.0ライセンスのゲートウェイです。Ollama、vLLM、llama.cpp、TGI、MLXを1つのアドレスにまとめます。最新版0.26.0は2026年11月27日付です。この記事は公式サイトとリポジトリに基づいており、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Marborはモデル読み込み済みのGPUノードへローカルAIの要求を振り分けます。開発元が検証済みとするのはNVIDIA上のOllamaだけです。導入前の確認点を整理します。",
    "twitterDescription": "Marbor：自前のGPUノード向けオープンゲートウェイ。できること、開発元が未検証とする範囲、保護の方法を整理します。",
    "audience": "自前のモデルサーバーを運用し、Marborの要件、検証範囲、保護方法を知りたい人。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Marbor レビュー",
    "targetKeywords": [
      "marbor",
      "marbor gateway",
      "marbor github",
      "marbor ollama",
      "llmルーター セルフホスト",
      "gpu推論ゲートウェイ",
      "ollama 負荷分散"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Marborは無料のセルフホスト型ゲートウェイで、ローカルAIモデルへのリクエストを、モデルがすでにメモリにあるGPUノードへ送ります。** **開発元の制限事項ページで検証済みとされる組み合わせはNVIDIA上のOllamaだけなので、他のランタイムは未検証と考えてください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Marborは何をするのですか？",
        "answer": "アプリにOllama互換かつOpenAI互換の1つのアドレスを提供し、リクエストごとに、モデルを読み込み済みのサーバーを優先して選びます。OpenAIやAnthropicへの退避は任意で、初期状態はオフです。",
        "bullets": [
          "SQLiteで保存するGoの単一バイナリ。Apache-2.0。",
          "ランタイム：Ollama、vLLM、llama.cpp、MLX、旧来のTGI。",
          "初期ログインadmin / adminはすぐに変更してください。",
          "単一インスタンスで、高可用性は内蔵していません。"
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
        "label": "インストール前に確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Marborとは",
        "anchor": "what-is-marbor"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "出典で確認できる機能",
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
        "label": "限界と未確認の点",
        "anchor": "who-should-not-use"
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
            "text": "Marborは、自分のモデルサーバー群にAIリクエストを振り分け、モデルを読み込み済みのサーバーを優先するゲートウェイです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリは1つのアドレスに接続し、どのマシンが答えるかをMarborが決めるため、モデルを毎回読み込み直さずに済みます。"
          }
        ],
        "items": [
          "バージョン0.26.0（2026年11月27日）。メインブランチの最終変更は2026年12月3日。",
          "クライアントはポート11434、管理画面はポート8080。",
          "開発元の検証済みはNVIDIA上のOllamaのみ。",
          "クラウドへの退避は設定しない限りオフ。",
          "ロードマップは商用提供を予告し、中核は無料のままとしています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026年12月25日に確認した内容です。PromptQuorumはMarborをインストールもテストもしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Marborをインストールする前に",
        "content": "**実際のトラフィックに使う前に、検証状況と安全面の初期設定を確認してください。**",
        "items": [
          "検証状況：[制限事項ページ](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md)では、ランタイムとGPUの20通りのうち検証済みは1、未検証16、非対応3です。",
          "見出しの数値：「43x」は最速のウォーム要求（0.4秒）とコールド開始の中央値の比較です。同じ表の中央値はコールド17.3秒（3回）、ウォーム8.1秒（10回）です。",
          "安全面：[セキュリティポリシー](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md)によると、新規導入は初回ログインまでadmin / adminを受け付け（初回に変更が必須）、管理ポートは全インターフェースで待ち受け、TLSは内蔵していません。",
          "代替：クラウド事業者の統合が中心なら[LiteLLM](/ja/power-local-llm/litellm-review)、ほかに[Plano](/ja/power-local-llm/plano-review)。",
          "このページの役割：検証表、ベンチマークの読み方、初期設定の安全面を一か所にまとめています。"
        ],
        "note": "2026年12月25日に確認した内容です。PromptQuorumはMarborをインストールもテストもしていません。"
      },
      "overview": {
        "id": "what-is-marbor",
        "title": "Marborとは",
        "content": [
          "**Marborはセルフホスト推論の制御層で、複数のモデルサーバーの前に置く1つのエンドポイントです。** 2秒ごとにOllamaノードへ読み込み中のモデルと空きメモリを問い合わせ、ウォームなノードを優先し、なければ余裕の大きいノードへ送ります。別ノードでの再試行、要求の待ち行列、指定したOllamaモデルの常駐もできます。",
          "アクセス管理として、レート制限付きのベアラーキー、モデル許可リスト、クォータ、トークンと費用の記録、管理画面、任意のPrometheusメトリクスがあります。セキュリティポリシーはプロンプトと応答を記録しないとしています。[GitHub](https://github.com/Anirudhx7/marbor)のコミットは主に1人の開発者によるものです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**公式スクリプト、リリースのバイナリ、Docker Composeのいずれかで導入します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "LinuxとmacOS",
            "入手方法": "READMEの[インストールスクリプト](https://github.com/Anirudhx7/marbor#quick-installer-linux--macos)"
          },
          {
            "項目": "Windows",
            "入手方法": "リリースページの[marbor-windows-amd64.exe](https://github.com/Anirudhx7/marbor/releases/latest)"
          },
          {
            "項目": "Docker",
            "入手方法": "リポジトリのComposeファイル。イメージはghcr.io/anirudhx7/marbor"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[marbor.in](https://marbor.in)と閲覧専用のライブデモ"
          }
        ],
        "note": "READMEによるとmacOS版はまだノータリゼーションされていません。スクリプトはシェルに渡す前に読んでください。"
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "itemHeadings": true,
        "content": [
          "**Marborが転送する先として、稼働中のモデルサーバーが最低1台必要です。**"
        ],
        "columns": [
          "項目",
          "出典の記載"
        ],
        "rows": [
          {
            "項目": "ゲートウェイ",
            "出典の記載": "Linux、macOS、Windows向けの静的な単一バイナリ"
          },
          {
            "項目": "バックエンド",
            "出典の記載": "Ollama、vLLM、llama.cppサーバー、MLX、TGI"
          },
          {
            "項目": "ポート",
            "出典の記載": "クライアント11434、管理画面8080"
          },
          {
            "項目": "保存先",
            "出典の記載": "SQLiteファイルとバックアップが必要な鍵ファイル"
          },
          {
            "項目": "GPU情報",
            "出典の記載": "Ollamaと各ノードの任意エージェントで最も詳しい"
          },
          {
            "項目": "RAM・VRAM",
            "出典の記載": "ゲートウェイの数値は記載なし"
          }
        ],
        "note": "11434はOllamaで一般的なポートでもあるため、どのマシンで何を動かすか決めておきます。"
      },
      "features": {
        "id": "key-features",
        "title": "出典で確認できる機能",
        "content": [
          "**以下はプロジェクトの文書に基づく機能で、ここではテストしていません。**"
        ],
        "items": [
          "**ウォーム優先の振り分け**と、コールド時のVRAMに応じた配置。",
          "**1つのAPI：**OllamaのネイティブパスとOpenAI互換の/v1パス。",
          "**キーとクォータ：**キーごとのレート、モデル許可、日次・月次の上限。",
          "**適合確認：**ダウンロード前にモデルがノードに収まるか表示。",
          "**クラウド退避：**任意でOpenAIやAnthropicへ。キー別の費用を記録。",
          "**ノードのドレインと設定再読み込み**を接続を切らずに実行。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**リクエストはアプリからMarborを経て自分のノードへ送られます。** セキュリティポリシーによると、要求と応答の本文は記録せず、キー名、モデル名、ノード名、遅延は記録します。IPアドレスは管理者のログインと変更時に記録し、各リクエストには残しません。",
          "クラウド退避を設定し、ローカルの容量が尽きると、要求は各社の規約のもとでOpenAIやAnthropicへ送られます。鍵ファイルはバックアップしてください。紛失すると保存済みの秘密情報は復元できないと文書にあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上はプロジェクトの説明です。PromptQuorumはコード監査も通信の観察もしていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**GPUマシンを2台以上運用し**、1つの入口とウォーム優先の振り分けが欲しい人。",
          "**自前の機材でキー別の上限と利用記録**が必要なチーム。",
          "**NVIDIA上のOllama**という、開発元が検証した構成を使う人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "限界と未確認の点",
        "items": [
          "**高可用性が必要な構成：**単一プロセスで、インスタンス間の切り替えはありません。",
          "**大量のアクセス：**毎秒約200～300件からログの欠落が出るとプロジェクトは報告しています。",
          "**裏付けが必要なvLLM、llama.cpp、MLX利用者：**開発元はこれらを未検証としています。",
          "**PCが1台だけの人：**ルーターの利点はわずかです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "対応環境": "Linux、Mac、Windows",
            "価格・ライセンス": "フリーミアム / 中核はMIT",
            "主な違い": "100以上の事業者APIと費用管理"
          },
          {
            "アプリ": "[Plano](/ja/power-local-llm/plano-review)",
            "対応環境": "Linux（Docker）",
            "価格・ライセンス": "フリーミアム / Apache-2.0",
            "主な違い": "Envoyベースのエージェント向けプロキシとガードレール"
          },
          {
            "アプリ": "[ClawRouter](/ja/power-local-llm/clawrouter-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "フリーミアム / MIT",
            "主な違い": "要求ごとにモデルを選択。無料のオープンモデルも対象"
          }
        ],
        "note": "価格、ライセンス、対応環境は各プロジェクトのページで確認してください。いずれもMarborと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Marborは無料ですか？",
            "a": "コードはApache-2.0で無料で使えます。ロードマップは、ガバナンスとマネージド制御層の商用提供を計画中としています。"
          },
          {
            "q": "Marbor自体がモデルを実行しますか？",
            "a": "いいえ。自分で動かすOllama、vLLM、llama.cppなどへ転送します。"
          },
          {
            "q": "データはクラウドに送られますか？",
            "a": "クラウド退避を設定した場合のみです。READMEによると初期状態はオフです。"
          },
          {
            "q": "本番利用できますか？",
            "a": "単一インスタンス、高可用性なし、検証済みの構成は1つという制限が文書にあります。まず自分の環境で試してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Marborは、モデルを持つマシンへ要求を送るという明快な考えを、キー管理を備えたApache-2.0の単一バイナリで実現し、自らの不足も率直に記しています。その不足は重要です。検証済みの構成は1つ、高可用性はなく、初期パスワードの変更が必要で、1人の開発者が主導する新しいコードです。複数のOllamaノードを持ち、導入前に試せる自宅ラボや小規模チームに向きます。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Marbor](https://marbor.in): 製品ページ（2026年12月25日確認）。",
          "[GitHub README](https://github.com/Anirudhx7/marbor#readme): 機能、導入方法、ベンチマーク。",
          "[Known Limitations](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md): 構成、処理能力、検証表。",
          "[Security Policy](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md): ログイン、TLS、記録の挙動。",
          "[Release v0.26.0](https://github.com/Anirudhx7/marbor/releases/tag/v0.26.0): 2026年11月27日のリリース。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LiteLLMレビュー](/ja/power-local-llm/litellm-review): 多数の事業者APIをまとめるゲートウェイ。",
          "[Planoレビュー](/ja/power-local-llm/plano-review): Envoyベースのエージェント向けプロキシ。",
          "[ClawRouterレビュー](/ja/power-local-llm/clawrouter-review): エージェント向けのモデルルーター。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの完全なカタログです。"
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
    "theme": "Overview & Reference",
    "title": "Marbor: veja o que está validado antes de implantar",
    "seoTitle": "Marbor análise: veja o que está validado antes de usar",
    "intro": "O [Marbor](https://marbor.in) é um gateway com licença Apache-2.0 que fica na frente de servidores de IA auto-hospedados e envia cada requisição a um nó que já tem o modelo carregado. Ele reúne Ollama, vLLM, llama.cpp, TGI e MLX em um só endereço. A versão mais recente, 0.26.0, é de 27 de novembro de 2026. Esta análise se baseia no site oficial e no repositório; o PromptQuorum não instalou nem testou o Marbor.",
    "metaDescription": "O Marbor envia requisições de IA local ao nó de GPU com o modelo carregado. O projeto só dá como validado o Ollama em NVIDIA. Confira antes.",
    "twitterDescription": "Marbor: gateway aberto para seus nós de GPU. O que faz, o que o próprio projeto marca como não testado e como protegê-lo.",
    "audience": "Quem mantém servidores de modelos próprios e quer saber o que o Marbor exige, até onde foi validado e como protegê-lo.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Marbor análise",
    "targetKeywords": [
      "marbor",
      "marbor gateway",
      "marbor github",
      "marbor ollama",
      "roteador llm auto-hospedado",
      "gateway de inferência gpu",
      "balanceador ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**O Marbor é um gateway gratuito e auto-hospedado que direciona requisições de modelos de IA local ao nó de GPU que já tem o modelo na memória.** **A própria página de limitações do projeto só dá como validada uma combinação, Ollama em NVIDIA; trate os demais motores como não testados.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O que o Marbor faz?",
        "answer": "Ele oferece aos seus apps um endereço compatível com Ollama e OpenAI e escolhe o servidor de cada requisição, preferindo um nó em que o modelo já está carregado. O transbordo para OpenAI ou Anthropic é opcional e vem desligado.",
        "bullets": [
          "Um único binário em Go com armazenamento SQLite; Apache-2.0.",
          "Motores: Ollama, vLLM, llama.cpp, MLX e o antigo TGI.",
          "Troque logo o login padrão admin / admin.",
          "Uma só instância: sem alta disponibilidade embutida."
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
        "label": "O que é o Marbor?",
        "anchor": "what-is-marbor"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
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
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e questões em aberto",
        "anchor": "who-should-not-use"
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
            "text": "O Marbor é um gateway que distribui requisições de IA entre seus próprios servidores e prefere o que já tem o modelo carregado."
          },
          {
            "type": "plain-terms",
            "text": "Seus apps falam com um só endereço; o Marbor decide qual máquina responde, para não carregar o modelo de novo a cada vez."
          }
        ],
        "items": [
          "Versão 0.26.0 (27 de novembro de 2026); última mudança no ramo principal em 3 de dezembro de 2026.",
          "Porta 11434 para clientes e 8080 para o painel.",
          "Validado segundo o projeto: apenas Ollama em NVIDIA.",
          "O transbordo para a nuvem fica desligado se você não configurar.",
          "O roadmap anuncia uma oferta comercial; o núcleo seguirá gratuito, segundo o projeto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Marbor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Marbor",
        "content": "**Confira a validação e os padrões de segurança antes de colocar o Marbor diante de tráfego real.**",
        "items": [
          "Validação: a [página de limitações](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md) marca como validada 1 de 20 combinações de motor e GPU, 16 como não testadas e 3 como não suportadas.",
          "Número de destaque: o ganho de \"43x\" compara a requisição a quente mais rápida (0,4 s) com a mediana a frio. As medianas da mesma tabela são 17,3 s a frio (3 execuções) e 8,1 s a quente (10).",
          "Segurança: uma instalação nova aceita admin / admin até o primeiro login, que obriga a troca; a porta de administração escuta em todas as interfaces e não há TLS embutido, segundo a [política de segurança](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md).",
          "Alternativas: [LiteLLM](/pt/power-local-llm/litellm-review) se você combina principalmente provedores em nuvem, ou [Plano](/pt/power-local-llm/plano-review).",
          "O que esta página acrescenta: matriz de validação, leitura do benchmark e padrões de segurança em um só lugar."
        ],
        "note": "Lido em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Marbor."
      },
      "overview": {
        "id": "what-is-marbor",
        "title": "O que é o Marbor?",
        "content": [
          "**O Marbor é um plano de controle para inferência auto-hospedada: um ponto de acesso na frente de vários servidores de modelos.** Ele consulta os nós Ollama a cada 2 segundos sobre modelos carregados e memória livre, envia primeiro a um nó aquecido e, se não houver, ao de maior folga. Pode tentar outro nó, enfileirar requisições e manter modelos Ollama escolhidos na memória.",
          "Também cuida do acesso: chaves com limite de taxa, listas de modelos permitidos e cotas, contagem de tokens e custo, painel e métricas Prometheus opcionais. A política de segurança afirma que prompts e respostas não são registrados. Os commits no [GitHub](https://github.com/Anirudhx7/marbor) vêm principalmente de um desenvolvedor."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instale pelo script oficial, por um binário da versão ou com Docker Compose.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Linux e macOS",
            "Como obter": "[Script de instalação](https://github.com/Anirudhx7/marbor#quick-installer-linux--macos) do README"
          },
          {
            "Opção": "Windows",
            "Como obter": "[marbor-windows-amd64.exe](https://github.com/Anirudhx7/marbor/releases/latest) na página de versões"
          },
          {
            "Opção": "Docker",
            "Como obter": "Arquivo Compose no repositório; imagem ghcr.io/anirudhx7/marbor"
          },
          {
            "Opção": "Site",
            "Como obter": "[marbor.in](https://marbor.in) com demonstração somente leitura"
          }
        ],
        "note": "O README diz que os binários de macOS ainda não são notarizados. Leia o script antes de passá-lo a um shell."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "itemHeadings": true,
        "content": [
          "**Você precisa de ao menos um servidor de modelos rodando para o Marbor encaminhar.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Gateway",
            "O que dizem as fontes": "Um binário estático para Linux, macOS ou Windows"
          },
          {
            "Item": "Backends",
            "O que dizem as fontes": "Ollama, vLLM, servidor llama.cpp, MLX ou TGI"
          },
          {
            "Item": "Portas",
            "O que dizem as fontes": "11434 para clientes, 8080 para o painel"
          },
          {
            "Item": "Armazenamento",
            "O que dizem as fontes": "Arquivo SQLite e um arquivo de chave para guardar em backup"
          },
          {
            "Item": "Dados de GPU",
            "O que dizem as fontes": "Mais completos com Ollama e o agente opcional em cada nó"
          },
          {
            "Item": "RAM e VRAM",
            "O que dizem as fontes": "Sem valor informado para o gateway"
          }
        ],
        "note": "A 11434 também é a porta usual do Ollama; defina o papel de cada máquina."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Todos os recursos abaixo vêm da documentação do projeto; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Roteamento ao modelo carregado** e alocação pela VRAM no início a frio.",
          "**Uma API:** rotas nativas do Ollama e rotas /v1 compatíveis com OpenAI.",
          "**Chaves e cotas:** limites por chave, lista de modelos e tetos diários ou mensais.",
          "**Teste de encaixe:** mostra se um modelo cabe no nó antes do download.",
          "**Transbordo para a nuvem:** OpenAI ou Anthropic opcional, com custo por chave.",
          "**Drenagem de nó e recarga de configuração** sem derrubar conexões."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**As requisições vão do seu app ao Marbor e depois aos seus próprios nós.** Segundo a política de segurança, o conteúdo de requisições e respostas não é registrado; nomes de chave, modelo e nó e a latência são. Os IPs ficam registrados em logins e mudanças de administrador, não a cada requisição.",
          "Se você configurar o transbordo e a capacidade local se esgotar, a requisição vai para OpenAI ou Anthropic sob os termos deles. Faça backup do arquivo de chave: segundo a documentação, sem ele os segredos armazenados não são recuperados."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do projeto. O PromptQuorum não auditou o código nem observou o tráfego."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Quem opera duas ou mais máquinas com GPU** e quer um só ponto de acesso com roteamento ao modelo carregado.",
          "**Equipes que precisam de limites e registros por chave** no próprio hardware.",
          "**Usuários de Ollama em NVIDIA**, a combinação validada pelo projeto."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Limites e questões em aberto",
        "items": [
          "**Ambientes de alta disponibilidade:** um só processo, sem eleição de líder nem troca entre instâncias.",
          "**Muito tráfego:** o projeto relata perda de registros a partir de cerca de 200 a 300 requisições por segundo.",
          "**Usuários de vLLM, llama.cpp ou MLX que exigem provas:** o projeto os marca como não testados.",
          "**Um único PC:** um roteador ajuda pouco."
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
            "App": "[LiteLLM](/pt/power-local-llm/litellm-review)",
            "Plataformas": "Linux, Mac, Windows",
            "Preço / licença": "Freemium / núcleo MIT",
            "Principal diferença": "Gateway para mais de 100 APIs de provedores com controle de custos"
          },
          {
            "App": "[Plano](/pt/power-local-llm/plano-review)",
            "Plataformas": "Linux (Docker)",
            "Preço / licença": "Freemium / Apache-2.0",
            "Principal diferença": "Proxy baseado em Envoy para apps de agentes com proteções"
          },
          {
            "App": "[ClawRouter](/pt/power-local-llm/clawrouter-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Escolhe o modelo por requisição, inclusive modelos abertos gratuitos"
          }
        ],
        "note": "Confira preço, licença e plataformas na página de cada projeto; nenhum foi testado contra o Marbor."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Marbor é gratuito?",
            "a": "O código tem licença Apache-2.0 e é gratuito. O roadmap anuncia uma oferta comercial planejada de governança e plano de controle gerenciado."
          },
          {
            "q": "O Marbor executa modelos?",
            "a": "Não. Ele encaminha requisições a servidores como Ollama, vLLM ou llama.cpp que você mantém."
          },
          {
            "q": "Ele envia dados para a nuvem?",
            "a": "Só se você configurar o transbordo, que vem desligado segundo o README."
          },
          {
            "q": "Está pronto para produção?",
            "a": "O projeto documenta os limites: uma instância, sem alta disponibilidade e uma combinação de hardware validada. Teste antes no seu ambiente."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Marbor aplica uma ideia clara, enviar cada requisição à máquina que já tem o modelo, em um único binário Apache-2.0 com gestão de chaves, e documenta suas lacunas com franqueza incomum. Elas pesam: uma combinação validada, sem alta disponibilidade, senha padrão a trocar e um código novo conduzido por um desenvolvedor. Serve a laboratórios caseiros e equipes pequenas com vários nós Ollama que possam testar antes de depender dele."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Marbor](https://marbor.in): página do produto, consultada em 25 de dezembro de 2026.",
          "[GitHub README](https://github.com/Anirudhx7/marbor#readme): recursos, instalação e benchmark.",
          "[Known Limitations](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md): topologia, vazão e matriz de validação.",
          "[Security Policy](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md): login, TLS e registros.",
          "[Release v0.26.0](https://github.com/Anirudhx7/marbor/releases/tag/v0.26.0): versão de 27 de novembro de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[LiteLLM: análise](/pt/power-local-llm/litellm-review): um gateway para muitas APIs de provedores.",
          "[Plano: análise](/pt/power-local-llm/plano-review): um proxy baseado em Envoy para agentes.",
          "[ClawRouter: análise](/pt/power-local-llm/clawrouter-review): um roteador de modelos para agentes.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "theme": "Overview & Reference",
    "title": "مراجعة Marbor: تحقق مما جرى التحقق منه قبل النشر",
    "seoTitle": "مراجعة Marbor: تحقق من نطاق التحقق قبل الاعتماد عليه",
    "intro": "[Marbor](https://marbor.in) بوابة برخصة Apache-2.0 توضع أمام خوادم الذكاء الاصطناعي المستضافة ذاتيًا، وترسل كل طلب إلى عقدة محمَّل عليها النموذج مسبقًا. تجمع Ollama وvLLM وllama.cpp وTGI وMLX خلف عنوان واحد. أحدث إصدار 0.26.0 مؤرخ في 27 نوفمبر 2026. تعتمد هذه المراجعة على الموقع الرسمي والمستودع؛ ولم يقم PromptQuorum بتثبيت Marbor أو اختباره.",
    "metaDescription": "يوجّه Marbor طلبات الذكاء الاصطناعي المحلي إلى عقدة GPU المحمّل عليها النموذج. لا يعدّ المشروع متحققًا منه سوى Ollama على NVIDIA، فتحقق أولًا.",
    "twitterDescription": "Marbor: بوابة مفتوحة لعقد GPU الخاصة بك. ما تفعله، وما يعدّه المشروع غير مختبَر، وكيف تؤمّنها.",
    "audience": "من يشغّلون خوادم نماذجهم ويريدون معرفة متطلبات Marbor ومدى التحقق منه وكيفية تأمينه.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Marbor",
    "targetKeywords": [
      "marbor",
      "بوابة marbor",
      "marbor github",
      "marbor ollama",
      "موجّه llm مستضاف ذاتيًا",
      "بوابة استدلال gpu",
      "موازنة أحمال ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Marbor بوابة مجانية مستضافة ذاتيًا توجّه طلبات نماذج الذكاء الاصطناعي المحلي إلى عقدة GPU التي تحمل النموذج في ذاكرتها.** **صفحة القيود في المشروع نفسه لا تعدّ متحققًا منه سوى Ollama على NVIDIA، فتعامل مع بقية المحركات على أنها غير مختبَرة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "ماذا يفعل Marbor؟",
        "answer": "يقدّم لتطبيقاتك عنوانًا واحدًا متوافقًا مع Ollama وOpenAI ويختار الخادم لكل طلب، مفضّلًا عقدة محمّلًا عليها النموذج. والتحويل إلى OpenAI أو Anthropic اختياري ومعطّل افتراضيًا.",
        "bullets": [
          "ملف تنفيذي واحد بلغة Go مع تخزين SQLite؛ برخصة Apache-2.0.",
          "المحركات: Ollama وvLLM وllama.cpp وMLX وTGI القديم.",
          "غيّر فورًا بيانات الدخول الافتراضية admin / admin.",
          "نسخة واحدة فقط: لا توافر عاليًا مدمجًا."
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
        "label": "ما هو Marbor؟",
        "anchor": "what-is-marbor"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "ميزات تؤكدها المصادر",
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
        "label": "الحدود والأسئلة المفتوحة",
        "anchor": "who-should-not-use"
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
            "text": "Marbor بوابة توزّع طلبات الذكاء الاصطناعي على خوادمك وتفضّل الخادم المحمّل عليه النموذج."
          },
          {
            "type": "plain-terms",
            "text": "تتصل تطبيقاتك بعنوان واحد، ويقرر Marbor أي أجهزتك يجيب، فلا يُعاد تحميل النموذج في كل مرة."
          }
        ],
        "items": [
          "الإصدار 0.26.0 (27 نوفمبر 2026)؛ وآخر تغيير في الفرع الرئيسي 3 ديسمبر 2026.",
          "منفذ العملاء 11434 ولوحة الإدارة 8080.",
          "المتحقق منه وفق المشروع: Ollama على NVIDIA فقط.",
          "التحويل إلى السحابة معطّل ما لم تضبطه.",
          "تعلن خارطة الطريق عن منتج تجاري، ويقول المشروع إن النواة تبقى مجانية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تمت القراءة في 25 ديسمبر 2026؛ لم يقم PromptQuorum بتثبيت Marbor أو اختباره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Marbor",
        "content": "**تحقق من حالة الاختبار وإعدادات الأمان الافتراضية قبل وضع Marbor أمام حركة حقيقية.**",
        "items": [
          "التحقق: تُعلّم [صفحة القيود](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md) تركيبة واحدة من 20 بين المحرك وGPU على أنها متحقق منها، و16 غير مختبرة و3 غير مدعومة.",
          "الرقم البارز: تقارن «43x» أسرع طلب ساخن (0.4 ثانية) بوسيط البدء البارد. ووسيطا الجدول نفسه 17.3 ثانية باردًا (3 مرات) و8.1 ثانية ساخنًا (10 مرات).",
          "الأمان: وفق [سياسة الأمان](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md) يقبل التثبيت الجديد admin / admin حتى أول دخول الذي يفرض تغييرها، ويستمع منفذ الإدارة على كل الواجهات، ولا يوجد TLS مدمج.",
          "البدائل: [LiteLLM](/ar/power-local-llm/litellm-review) إن كان همّك جمع مزوّدي السحابة، أو [Plano](/ar/power-local-llm/plano-review).",
          "ما تضيفه هذه الصفحة: مصفوفة التحقق وقراءة القياس وإعدادات الأمان في مكان واحد."
        ],
        "note": "تمت القراءة في 25 ديسمبر 2026؛ لم يقم PromptQuorum بتثبيت Marbor أو اختباره."
      },
      "overview": {
        "id": "what-is-marbor",
        "title": "ما هو Marbor؟",
        "content": [
          "**Marbor طبقة تحكم للاستدلال المستضاف ذاتيًا: نقطة وصول واحدة أمام عدة خوادم نماذج.** يسأل عقد Ollama كل ثانيتين عن النماذج المحمّلة والذاكرة المتاحة، فيرسل أولًا إلى عقدة ساخنة وإلا إلى الأكثر سعة. ويمكنه إعادة المحاولة على عقدة أخرى، وصف الطلبات، وإبقاء نماذج Ollama محددة محمّلة.",
          "ويدير الوصول أيضًا: مفاتيح بحدود معدل، وقوائم نماذج مسموحة، وحصص، وتسجيل الرموز والتكلفة، ولوحة تحكم، ومقاييس Prometheus اختيارية. وتذكر سياسة الأمان أن الطلبات والردود لا تُسجَّل. ومعظم الإيداعات على [GitHub](https://github.com/Anirudhx7/marbor) من مطوّر واحد."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**ثبّته بالسكربت الرسمي أو بملف تنفيذي من الإصدارات أو عبر Docker Compose.**"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Linux وmacOS",
            "كيفية الحصول عليه": "[سكربت التثبيت](https://github.com/Anirudhx7/marbor#quick-installer-linux--macos) من README"
          },
          {
            "الخيار": "Windows",
            "كيفية الحصول عليه": "[marbor-windows-amd64.exe](https://github.com/Anirudhx7/marbor/releases/latest) من صفحة الإصدارات"
          },
          {
            "الخيار": "Docker",
            "كيفية الحصول عليه": "ملف Compose في المستودع؛ الصورة ghcr.io/anirudhx7/marbor"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[marbor.in](https://marbor.in) مع عرض حي للقراءة فقط"
          }
        ],
        "note": "يذكر README أن ملفات macOS غير موثّقة بعد. اقرأ السكربت قبل تمريره إلى الطرفية."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "itemHeadings": true,
        "content": [
          "**تحتاج إلى خادم نماذج واحد على الأقل يوجّه إليه Marbor الطلبات.**"
        ],
        "columns": [
          "البند",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "البند": "البوابة",
            "ما تقوله المصادر": "ملف تنفيذي ثابت لنظام Linux أو macOS أو Windows"
          },
          {
            "البند": "الخوادم الخلفية",
            "ما تقوله المصادر": "Ollama وvLLM وخادم llama.cpp وMLX وTGI"
          },
          {
            "البند": "المنافذ",
            "ما تقوله المصادر": "11434 للعملاء و8080 للإدارة"
          },
          {
            "البند": "التخزين",
            "ما تقوله المصادر": "ملف SQLite وملف مفتاح يجب نسخه احتياطيًا"
          },
          {
            "البند": "بيانات GPU",
            "ما تقوله المصادر": "أغنى مع Ollama والوكيل الاختياري على كل عقدة"
          },
          {
            "البند": "RAM وVRAM",
            "ما تقوله المصادر": "لا رقم مذكور للبوابة"
          }
        ],
        "note": "11434 هو أيضًا منفذ Ollama المعتاد، فحدد دور كل جهاز."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**كل هذه الميزات من توثيق المشروع؛ ولم تُختبر هنا.**"
        ],
        "items": [
          "**توجيه يفضّل النموذج المحمّل** وتوزيع حسب VRAM عند البدء البارد.",
          "**واجهة واحدة:** مسارات Ollama الأصلية ومسارات /v1 المتوافقة مع OpenAI.",
          "**مفاتيح وحصص:** حدود معدل وقوائم نماذج وسقوف يومية أو شهرية لكل مفتاح.",
          "**فحص الملاءمة:** يبيّن قبل التنزيل هل يتسع النموذج للعقدة.",
          "**التحويل إلى السحابة:** OpenAI أو Anthropic اختياريًا مع تكلفة لكل مفتاح.",
          "**تفريغ العقدة وإعادة تحميل الإعدادات** دون قطع الاتصالات."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تنتقل الطلبات من تطبيقك إلى Marbor ثم إلى عقدك.** وفق سياسة الأمان لا يُسجَّل محتوى الطلبات والردود، وتُسجَّل أسماء المفاتيح والنماذج والعقد وزمن الاستجابة. ويُسجَّل عنوان IP عند دخول المسؤول وتغييراته لا مع كل طلب.",
          "إذا ضبطت التحويل ونفدت السعة المحلية ذهب الطلب إلى OpenAI أو Anthropic وفق شروطهما. وانسخ ملف المفتاح احتياطيًا: يذكر التوثيق أن ضياعه يجعل الأسرار المخزنة غير قابلة للاسترجاع."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المشروع. لم يدقق PromptQuorum الشيفرة ولم يراقب حركة الشبكة."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مشغّلو جهازي GPU أو أكثر** الذين يريدون نقطة وصول واحدة وتوجيهًا إلى النموذج المحمّل.",
          "**فرق تحتاج إلى حدود وسجلات لكل مفتاح** على عتادها.",
          "**مستخدمو Ollama على NVIDIA**، وهي التركيبة التي تحقق منها المشروع."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "الحدود والأسئلة المفتوحة",
        "items": [
          "**بيئات التوافر العالي:** عملية واحدة دون انتخاب قائد أو تبديل بين النسخ.",
          "**الحركة الكثيفة:** يذكر المشروع فقدان مدخلات السجل ابتداءً من نحو 200 إلى 300 طلب في الثانية.",
          "**مستخدمو vLLM أو llama.cpp أو MLX الذين يطلبون دليلًا:** يعدّها المشروع غير مختبرة.",
          "**من يملك جهازًا واحدًا:** فائدة الموجّه محدودة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "المنصات": "Linux وMac وWindows",
            "السعر / الرخصة": "نموذج مجاني مع ميزات مدفوعة / نواة MIT",
            "الفرق الرئيسي": "بوابة لأكثر من 100 واجهة مزوّد مع تتبع التكلفة"
          },
          {
            "التطبيق": "[Plano](/ar/power-local-llm/plano-review)",
            "المنصات": "Linux (Docker)",
            "السعر / الرخصة": "نموذج مجاني مع ميزات مدفوعة / Apache-2.0",
            "الفرق الرئيسي": "وكيل مبني على Envoy لتطبيقات الوكلاء مع ضوابط"
          },
          {
            "التطبيق": "[ClawRouter](/ar/power-local-llm/clawrouter-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "نموذج مجاني مع ميزات مدفوعة / MIT",
            "الفرق الرئيسي": "يختار نموذجًا لكل طلب، بما فيها النماذج المفتوحة المجانية"
          }
        ],
        "note": "تحقق من السعر والرخصة والمنصات في صفحة كل مشروع؛ لم يُختبر أيٌّ منها مقارنةً بـ Marbor."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Marbor مجاني؟",
            "a": "الشيفرة برخصة Apache-2.0 ومجانية. وتعلن خارطة الطريق عن منتج تجاري مزمع للحوكمة وطبقة تحكم مُدارة."
          },
          {
            "q": "هل يشغّل Marbor النماذج بنفسه؟",
            "a": "لا. يمرر الطلبات إلى خوادم تشغّلها مثل Ollama أو vLLM أو llama.cpp."
          },
          {
            "q": "هل يرسل بيانات إلى السحابة؟",
            "a": "فقط إذا ضبطت التحويل إلى السحابة، وهو معطّل افتراضيًا وفق README."
          },
          {
            "q": "هل هو جاهز للإنتاج؟",
            "a": "يوثق المشروع حدوده: نسخة واحدة دون توافر عالٍ وتركيبة عتاد واحدة متحقق منها. اختبره في بيئتك أولًا."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "ينفذ Marbor فكرة واضحة، إرسال كل طلب إلى الجهاز الذي يحمل النموذج، في ملف واحد برخصة Apache-2.0 مع إدارة المفاتيح، ويوثق ثغراته بصراحة غير معتادة. وهي مهمة: تركيبة واحدة متحقق منها، ولا توافر عاليًا، وكلمة مرور افتراضية يجب تغييرها، وشيفرة حديثة يقودها مطوّر واحد. يناسب المختبرات المنزلية والفرق الصغيرة التي لديها عدة عقد Ollama وتستطيع الاختبار قبل الاعتماد."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Marbor](https://marbor.in): صفحة المنتج، اطُّلع عليها في 25 ديسمبر 2026.",
          "[GitHub README](https://github.com/Anirudhx7/marbor#readme): الميزات وطرق التثبيت والقياس.",
          "[Known Limitations](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md): البنية والإنتاجية ومصفوفة التحقق.",
          "[Security Policy](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md): الدخول وTLS والسجلات.",
          "[Release v0.26.0](https://github.com/Anirudhx7/marbor/releases/tag/v0.26.0): إصدار 27 نوفمبر 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[LiteLLM: مراجعة](/ar/power-local-llm/litellm-review): بوابة لواجهات مزوّدين كثيرين.",
          "[Plano: مراجعة](/ar/power-local-llm/plano-review): وكيل مبني على Envoy لتطبيقات الوكلاء.",
          "[ClawRouter: مراجعة](/ar/power-local-llm/clawrouter-review): موجّه نماذج للوكلاء.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Overview & Reference",
    "title": "Marbor 评测：部署前先看清验证范围",
    "seoTitle": "Marbor 评测：部署前先确认哪些硬件组合已验证",
    "intro": "[Marbor](https://marbor.in) 是一个 Apache-2.0 许可的网关，放在自托管 AI 服务器前面，把每个请求发给已经加载模型的节点。它把 Ollama、vLLM、llama.cpp、TGI 和 MLX 统一到一个地址后面。最新版本 0.26.0 发布于 2026年11月27日。本文依据官网和代码仓库撰写；PromptQuorum 未安装或测试过 Marbor。",
    "metaDescription": "Marbor 把本地 AI 请求发给已加载模型的 GPU 节点。项目自身的验证矩阵只把 NVIDIA 上的 Ollama 列为已验证，其他组合请在部署前自行测试并确认安全设置。",
    "twitterDescription": "Marbor：面向自有 GPU 节点的开源网关。功能、项目自述的未验证范围和安全设置一览。",
    "audience": "自行运行模型服务器、想了解 Marbor 的要求、验证范围和安全设置的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Marbor 评测",
    "targetKeywords": [
      "marbor",
      "marbor 网关",
      "marbor github",
      "marbor ollama",
      "自托管 llm 路由",
      "gpu 推理网关",
      "ollama 负载均衡"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Marbor 是一个免费的自托管网关，把本地 AI 模型的请求路由到已把模型载入内存的 GPU 节点。** **项目的局限说明页只把 NVIDIA 上的 Ollama 列为已验证，其他运行时请视为未经测试。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Marbor 是做什么的？",
        "answer": "它给你的应用提供一个兼容 Ollama 和 OpenAI 的地址，并为每个请求挑选服务器，优先选已加载模型的节点。向 OpenAI 或 Anthropic 的溢出是可选的，默认关闭。",
        "bullets": [
          "单个 Go 可执行文件，SQLite 存储；Apache-2.0。",
          "运行时：Ollama、vLLM、llama.cpp、MLX 和旧版 TGI。",
          "默认账号 admin / admin 请立即修改。",
          "单实例，没有内置高可用。"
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
        "label": "Marbor是什么？",
        "anchor": "what-is-marbor"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "运行要求",
        "anchor": "requirements"
      },
      {
        "label": "资料来源确认的功能",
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
        "label": "局限与未确认事项",
        "anchor": "who-should-not-use"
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
            "text": "Marbor 是一个把 AI 请求分发到你自己的模型服务器、优先选已加载模型节点的网关。"
          },
          {
            "type": "plain-terms",
            "text": "应用只连一个地址，由 Marbor 决定哪台机器回答，免得每次都重新加载模型。"
          }
        ],
        "items": [
          "版本 0.26.0（2026年11月27日）；主分支最后一次改动在 2026年12月3日。",
          "客户端端口 11434，管理面板端口 8080。",
          "项目标明已验证的只有 NVIDIA 上的 Ollama。",
          "不主动配置时云端溢出关闭。",
          "路线图预告了商业产品；项目称核心仍免费。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "内容读取于 2026年12月25日；PromptQuorum 未安装或测试过 Marbor。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Marbor 之前",
        "content": "**在接入真实流量之前，先确认验证状态和安全默认设置。**",
        "items": [
          "验证情况：[局限说明页](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md)在 20 种运行时与 GPU 组合中只把 1 种标为已验证，16 种未测试，3 种不支持。",
          "主打数字：“43x”是最快的热请求（0.4 秒）与冷启动中位数之比。同一张表里的中位数为冷启动 17.3 秒（3 次）、热请求 8.1 秒（10 次）。",
          "安全：据[安全政策](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md)，新安装在首次登录前接受 admin / admin（首次登录强制修改），管理端口监听所有网络接口，且未内置 TLS。",
          "替代方案：以整合云服务商为主可看 [LiteLLM](/zh/power-local-llm/litellm-review)，或 [Plano](/zh/power-local-llm/plano-review)。",
          "本页补充的内容：把验证矩阵、基准数据解读和安全默认值放在一处。"
        ],
        "note": "内容读取于 2026年12月25日；PromptQuorum 未安装或测试过 Marbor。"
      },
      "overview": {
        "id": "what-is-marbor",
        "title": "Marbor是什么？",
        "content": [
          "**Marbor 是自托管推理的控制层：多个模型服务器前的一个统一入口。** 它每 2 秒向 Ollama 节点查询已加载的模型和空闲显存，优先发给热节点，否则发给余量最大的节点。它还能换节点重试、排队请求，并让指定的 Ollama 模型保持加载。",
          "它也管理访问权限：带限速的密钥、模型白名单和配额、令牌与成本统计、管理面板，以及可选的 Prometheus 指标。安全政策称提示词和回答不写入日志。[GitHub](https://github.com/Anirudhx7/marbor) 上的提交主要来自一位开发者。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**可用官方脚本、发布的二进制文件或 Docker Compose 安装。**"
        ],
        "columns": [
          "选项",
          "获取方式"
        ],
        "rows": [
          {
            "选项": "Linux 和 macOS",
            "获取方式": "README 中的[安装脚本](https://github.com/Anirudhx7/marbor#quick-installer-linux--macos)"
          },
          {
            "选项": "Windows",
            "获取方式": "发布页的 [marbor-windows-amd64.exe](https://github.com/Anirudhx7/marbor/releases/latest)"
          },
          {
            "选项": "Docker",
            "获取方式": "仓库中的 Compose 文件；镜像 ghcr.io/anirudhx7/marbor"
          },
          {
            "选项": "官网",
            "获取方式": "[marbor.in](https://marbor.in)，含只读在线演示"
          }
        ],
        "note": "README 称 macOS 版本尚未公证。把脚本交给 shell 执行前请先阅读内容。"
      },
      "requirements": {
        "id": "requirements",
        "title": "运行要求",
        "itemHeadings": true,
        "content": [
          "**至少需要一台正在运行的模型服务器供 Marbor 转发。**"
        ],
        "columns": [
          "项目",
          "资料来源的说法"
        ],
        "rows": [
          {
            "项目": "网关",
            "资料来源的说法": "适用于 Linux、macOS 或 Windows 的单个静态文件"
          },
          {
            "项目": "后端",
            "资料来源的说法": "Ollama、vLLM、llama.cpp 服务器、MLX 或 TGI"
          },
          {
            "项目": "端口",
            "资料来源的说法": "客户端 11434，管理面板 8080"
          },
          {
            "项目": "存储",
            "资料来源的说法": "SQLite 文件和需要备份的密钥文件"
          },
          {
            "项目": "GPU 数据",
            "资料来源的说法": "配合 Ollama 和节点上的可选代理最完整"
          },
          {
            "项目": "内存与显存",
            "资料来源的说法": "网关本身未给出数值"
          }
        ],
        "note": "11434 也是 Ollama 常用端口，请规划好每台机器的角色。"
      },
      "features": {
        "id": "key-features",
        "title": "资料来源确认的功能",
        "content": [
          "**以下功能均来自项目文档，本站未测试。**"
        ],
        "items": [
          "**热节点优先路由**，冷启动按显存余量分配。",
          "**统一 API：**Ollama 原生路径和兼容 OpenAI 的 /v1 路径。",
          "**密钥与配额：**按密钥限速、限定模型、设日或月上限。",
          "**容量检查：**下载前显示模型能否放进节点。",
          "**云端溢出：**可选转到 OpenAI 或 Anthropic，按密钥记录费用。",
          "**节点排空与配置热加载**，不中断连接。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**请求从应用到 Marbor，再到你自己的节点。** 据安全政策，请求和响应正文不记录；密钥名、模型名、节点名和延迟会记录。IP 地址只在管理员登录和改动时记录，不按请求保存。",
          "如果配置了云端溢出且本地容量用尽，请求会按对方条款发给 OpenAI 或 Anthropic。请备份密钥文件：文档称丢失后已存的机密无法恢复。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为项目的说法。PromptQuorum 未审计代码，也未监测网络流量。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**拥有两台及以上 GPU 机器**、想要统一入口和热模型路由的运维者。",
          "**需要在自有硬件上按密钥限额并记录用量**的团队。",
          "**使用 NVIDIA 上的 Ollama**，即项目验证过的组合。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "局限与未确认事项",
        "items": [
          "**需要高可用：**单进程，没有主节点选举或实例间切换。",
          "**高并发：**项目称每秒约 200 到 300 个请求起会丢失日志条目。",
          "**需要实证的 vLLM、llama.cpp 或 MLX 用户：**项目标为未测试。",
          "**只有一台电脑：**路由器帮助有限。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "平台": "Linux、Mac、Windows",
            "价格 / 许可证": "免费增值 / 核心 MIT",
            "主要区别": "对接 100 多家服务商 API 并统计成本"
          },
          {
            "应用": "[Plano](/zh/power-local-llm/plano-review)",
            "平台": "Linux（Docker）",
            "价格 / 许可证": "免费增值 / Apache-2.0",
            "主要区别": "基于 Envoy 的智能体代理，带防护规则"
          },
          {
            "应用": "[ClawRouter](/zh/power-local-llm/clawrouter-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费增值 / MIT",
            "主要区别": "按请求挑选模型，含免费开放权重模型"
          }
        ],
        "note": "价格、许可证和平台请以各项目页面为准；上述工具均未与 Marbor 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Marbor 免费吗？",
            "a": "代码采用 Apache-2.0 许可，可免费使用。路线图称计划推出面向治理和托管控制层的商业产品。"
          },
          {
            "q": "Marbor 自己运行模型吗？",
            "a": "不运行。它把请求转发给你运行的 Ollama、vLLM 或 llama.cpp 等服务器。"
          },
          {
            "q": "数据会发到云端吗？",
            "a": "只有配置了云端溢出才会；README 称默认关闭。"
          },
          {
            "q": "能用于生产环境吗？",
            "a": "项目写明了局限：单实例、无高可用、只有一种已验证硬件组合。请先在自己的环境测试。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Marbor 用一个带密钥管理的 Apache-2.0 单文件实现了清晰的思路：把请求发给已持有模型的机器，并且少见地坦率写出了自己的不足。这些不足很关键：只有一种已验证组合、没有高可用、默认密码需要修改，代码年轻且主要由一位开发者维护。适合有多个 Ollama 节点、能先行测试的家庭实验室和小团队。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Marbor](https://marbor.in): 产品页面，2026年12月25日查阅。",
          "[GitHub README](https://github.com/Anirudhx7/marbor#readme): 功能、安装方式和基准测试。",
          "[Known Limitations](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md): 拓扑、吞吐量和验证矩阵。",
          "[Security Policy](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md): 登录、TLS 和日志行为。",
          "[Release v0.26.0](https://github.com/Anirudhx7/marbor/releases/tag/v0.26.0): 2026年11月27日的发布版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[LiteLLM 评测](/zh/power-local-llm/litellm-review): 聚合多家服务商 API 的网关。",
          "[Plano 评测](/zh/power-local-llm/plano-review): 基于 Envoy 的智能体代理。",
          "[ClawRouter 评测](/zh/power-local-llm/clawrouter-review): 面向智能体的模型路由器。",
          "[本地 AI 软件目录](/zh/directory)：本地 AI 工具完整目录。"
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
    "theme": "Overview & Reference",
    "title": "Marbor 리뷰: 도입 전에 검증 범위부터 확인하세요",
    "seoTitle": "Marbor 리뷰: 도입 전에 검증 범위부터 확인할 점",
    "intro": "[Marbor](https://marbor.in)는 직접 운영하는 AI 서버 앞에 두고 모델이 이미 올라와 있는 노드로 요청을 보내는 Apache-2.0 게이트웨이입니다. Ollama, vLLM, llama.cpp, TGI, MLX를 하나의 주소로 묶습니다. 최신 버전 0.26.0은 2026년 11월 27일자입니다. 이 글은 공식 사이트와 저장소를 바탕으로 했으며 PromptQuorum은 Marbor를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Marbor는 모델이 올라온 GPU 노드로 로컬 AI 요청을 보냅니다. 프로젝트가 검증했다고 밝힌 조합은 NVIDIA의 Ollama뿐이니 도입 전에 확인하세요.",
    "twitterDescription": "Marbor: 자체 GPU 노드용 공개 게이트웨이. 기능, 프로젝트가 미검증으로 표시한 범위, 보안 설정을 정리했습니다.",
    "audience": "자체 모델 서버를 운영하며 Marbor의 요구 사항, 검증 범위, 보안 설정을 알고 싶은 사용자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Marbor 리뷰",
    "targetKeywords": [
      "marbor",
      "marbor 게이트웨이",
      "marbor github",
      "marbor ollama",
      "셀프호스팅 llm 라우터",
      "gpu 추론 게이트웨이",
      "ollama 로드 밸런서"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "NVIDIA",
      "Apple Silicon"
    ],
    "leadAnswerBlock": "**Marbor는 로컬 AI 모델 요청을 모델이 이미 메모리에 있는 GPU 노드로 보내는 무료 셀프호스팅 게이트웨이입니다.** **프로젝트의 제한 사항 문서가 검증했다고 밝힌 조합은 NVIDIA의 Ollama 하나뿐이므로 다른 런타임은 미검증으로 보아야 합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Marbor는 무엇을 합니까?",
        "answer": "앱에 Ollama 및 OpenAI 호환 주소 하나를 제공하고 요청마다 서버를 고르되 모델이 이미 올라온 노드를 우선합니다. OpenAI나 Anthropic으로 넘기는 기능은 선택 사항이며 기본은 꺼져 있습니다.",
        "bullets": [
          "SQLite를 쓰는 Go 단일 바이너리, Apache-2.0.",
          "런타임: Ollama, vLLM, llama.cpp, MLX, 구형 TGI.",
          "기본 계정 admin / admin은 바로 바꾸십시오.",
          "단일 인스턴스이며 고가용성 기능이 없습니다."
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
        "label": "설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Marbor란?",
        "anchor": "what-is-marbor"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "추천 대상",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 미확인 사항",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 제품과 대안",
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
            "text": "Marbor는 자체 모델 서버에 AI 요청을 나누고 모델이 이미 올라온 서버를 우선하는 게이트웨이입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱은 한 주소에만 접속하고 어느 컴퓨터가 답할지는 Marbor가 정하므로 모델을 매번 다시 올리지 않아도 됩니다."
          }
        ],
        "items": [
          "버전 0.26.0(2026년 11월 27일), 기본 브랜치의 마지막 변경은 2026년 12월 3일.",
          "클라이언트 포트 11434, 관리 화면 포트 8080.",
          "프로젝트가 검증한 조합은 NVIDIA의 Ollama뿐.",
          "설정하지 않으면 클라우드 전환은 꺼져 있습니다.",
          "로드맵은 상용 제품을 예고하며 핵심은 무료로 유지한다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2026년 12월 25일에 확인한 내용입니다. PromptQuorum은 Marbor을 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Marbor 설치 전에 확인할 점",
        "content": "**실제 트래픽에 쓰기 전에 검증 상태와 보안 기본값을 확인하십시오.**",
        "items": [
          "검증 상태: [제한 사항 문서](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md)는 런타임과 GPU의 20개 조합 중 1개를 검증, 16개를 미검증, 3개를 미지원으로 표시합니다.",
          "대표 수치: \"43x\"는 가장 빠른 웜 요청(0.4초)을 콜드 시작 중앙값과 비교한 것입니다. 같은 표의 중앙값은 콜드 17.3초(3회), 웜 8.1초(10회)입니다.",
          "보안: [보안 정책](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md)에 따르면 새 설치는 첫 로그인 전까지 admin / admin을 받고(첫 로그인 때 변경 강제), 관리 포트는 모든 인터페이스에서 수신하며 TLS가 내장되어 있지 않습니다.",
          "대안: 클라우드 업체를 묶는 것이 주목적이면 [LiteLLM](/ko/power-local-llm/litellm-review), 또는 [Plano](/ko/power-local-llm/plano-review).",
          "이 페이지가 더하는 것: 검증 표, 벤치마크 해석, 보안 기본값을 한곳에 모았습니다."
        ],
        "note": "2026년 12월 25일에 확인한 내용입니다. PromptQuorum은 Marbor을 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-marbor",
        "title": "Marbor란?",
        "content": [
          "**Marbor는 셀프호스팅 추론의 제어 계층으로, 여러 모델 서버 앞에 두는 하나의 엔드포인트입니다.** 2초마다 Ollama 노드의 로드된 모델과 여유 메모리를 확인해 웜 노드를 먼저 고르고, 없으면 여유가 가장 큰 노드로 보냅니다. 다른 노드 재시도, 요청 대기열, 지정한 Ollama 모델 상주도 지원합니다.",
          "접근 관리로는 속도 제한이 있는 키, 모델 허용 목록, 할당량, 토큰과 비용 기록, 대시보드, 선택형 Prometheus 지표가 있습니다. 보안 정책은 프롬프트와 응답을 기록하지 않는다고 밝힙니다. [GitHub](https://github.com/Anirudhx7/marbor)의 커밋은 주로 개발자 한 명이 올린 것입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**공식 스크립트, 릴리스 바이너리, Docker Compose 중 하나로 설치합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Linux와 macOS",
            "받는 방법": "README의 [설치 스크립트](https://github.com/Anirudhx7/marbor#quick-installer-linux--macos)"
          },
          {
            "항목": "Windows",
            "받는 방법": "릴리스 페이지의 [marbor-windows-amd64.exe](https://github.com/Anirudhx7/marbor/releases/latest)"
          },
          {
            "항목": "Docker",
            "받는 방법": "저장소의 Compose 파일, 이미지 ghcr.io/anirudhx7/marbor"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[marbor.in](https://marbor.in)과 읽기 전용 데모"
          }
        ],
        "note": "README에 따르면 macOS 바이너리는 아직 공증되지 않았습니다. 스크립트는 셸에 넘기기 전에 읽어 보십시오."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "itemHeadings": true,
        "content": [
          "**Marbor가 요청을 보낼 실행 중인 모델 서버가 최소 하나 필요합니다.**"
        ],
        "columns": [
          "항목",
          "출처의 설명"
        ],
        "rows": [
          {
            "항목": "게이트웨이",
            "출처의 설명": "Linux, macOS, Windows용 정적 단일 바이너리"
          },
          {
            "항목": "백엔드",
            "출처의 설명": "Ollama, vLLM, llama.cpp 서버, MLX, TGI"
          },
          {
            "항목": "포트",
            "출처의 설명": "클라이언트 11434, 관리 화면 8080"
          },
          {
            "항목": "저장소",
            "출처의 설명": "SQLite 파일과 백업해야 하는 키 파일"
          },
          {
            "항목": "GPU 정보",
            "출처의 설명": "Ollama와 노드별 선택형 에이전트에서 가장 상세"
          },
          {
            "항목": "RAM과 VRAM",
            "출처의 설명": "게이트웨이 수치는 명시되지 않음"
          }
        ],
        "note": "11434는 Ollama의 일반적인 포트이기도 하므로 어느 컴퓨터가 무엇을 맡을지 정하십시오."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**아래 기능은 모두 프로젝트 문서에 근거하며 여기서는 테스트하지 않았습니다.**"
        ],
        "items": [
          "**웜 우선 라우팅**과 콜드 요청의 VRAM 기준 배치.",
          "**하나의 API:** Ollama 기본 경로와 OpenAI 호환 /v1 경로.",
          "**키와 할당량:** 키별 속도 제한, 모델 허용, 일·월 한도.",
          "**적합성 확인:** 내려받기 전에 모델이 노드에 들어가는지 표시.",
          "**클라우드 전환:** 선택적으로 OpenAI나 Anthropic을 쓰고 키별 비용 기록.",
          "**노드 비우기와 설정 재적용**을 연결 중단 없이 수행."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**요청은 앱에서 Marbor를 거쳐 자체 노드로 갑니다.** 보안 정책에 따르면 요청과 응답 본문은 기록하지 않고 키 이름, 모델 이름, 노드 이름, 지연 시간은 기록합니다. IP 주소는 관리자 로그인과 변경 때 기록하며 요청마다 남기지 않습니다.",
          "클라우드 전환을 설정했고 로컬 용량이 다 차면 요청은 해당 업체의 약관에 따라 OpenAI나 Anthropic으로 갑니다. 키 파일을 백업하십시오. 문서에 따르면 잃어버리면 저장된 비밀 값은 복구할 수 없습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트의 설명입니다. PromptQuorum은 코드를 감사하거나 네트워크 통신을 관찰하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**GPU 컴퓨터를 두 대 이상 운영하며** 단일 입구와 웜 모델 라우팅을 원하는 분.",
          "**자체 장비에서 키별 한도와 사용 기록**이 필요한 팀.",
          "**NVIDIA에서 Ollama를 쓰는 분**, 즉 프로젝트가 검증한 조합."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "한계와 미확인 사항",
        "items": [
          "**고가용성이 필요한 환경:** 프로세스가 하나이며 인스턴스 간 전환이 없습니다.",
          "**트래픽이 많은 경우:** 초당 약 200~300건부터 로그 항목이 누락된다고 프로젝트가 밝힙니다.",
          "**검증 근거가 필요한 vLLM, llama.cpp, MLX 사용자:** 프로젝트가 미검증으로 표시합니다.",
          "**PC가 한 대뿐인 분:** 라우터의 이점이 적습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 제품과 대안",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[LiteLLM](/ko/power-local-llm/litellm-review)",
            "플랫폼": "Linux, Mac, Windows",
            "가격 / 라이선스": "부분 유료 / MIT 핵심",
            "주요 차이": "100개 이상 업체 API와 비용 추적"
          },
          {
            "앱": "[Plano](/ko/power-local-llm/plano-review)",
            "플랫폼": "Linux(Docker)",
            "가격 / 라이선스": "부분 유료 / Apache-2.0",
            "주요 차이": "Envoy 기반 에이전트용 프록시와 보호 규칙"
          },
          {
            "앱": "[ClawRouter](/ko/power-local-llm/clawrouter-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / MIT",
            "주요 차이": "요청마다 모델 선택, 무료 오픈 모델 포함"
          }
        ],
        "note": "가격, 라이선스, 플랫폼은 각 프로젝트 페이지에서 확인하십시오. 어느 것도 Marbor과 비교 테스트하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Marbor는 무료입니까?",
            "a": "코드는 Apache-2.0이며 무료로 쓸 수 있습니다. 로드맵은 거버넌스와 관리형 제어 계층의 상용 제품을 계획 중이라고 밝힙니다."
          },
          {
            "q": "Marbor가 직접 모델을 실행합니까?",
            "a": "아닙니다. 직접 운영하는 Ollama, vLLM, llama.cpp 같은 서버로 요청을 전달합니다."
          },
          {
            "q": "데이터가 클라우드로 갑니까?",
            "a": "클라우드 전환을 설정한 경우에만 그렇습니다. README에 따르면 기본은 꺼져 있습니다."
          },
          {
            "q": "운영 환경에 쓸 수 있습니까?",
            "a": "문서에는 단일 인스턴스, 고가용성 없음, 검증 조합 하나라는 한계가 적혀 있습니다. 먼저 자신의 환경에서 시험하십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Marbor는 모델을 이미 가진 컴퓨터로 요청을 보낸다는 분명한 발상을 키 관리까지 갖춘 Apache-2.0 단일 바이너리로 구현했고, 부족한 점도 드물게 솔직히 적었습니다. 그 부족함은 중요합니다. 검증 조합이 하나이고 고가용성이 없으며 기본 암호를 바꿔야 하고, 개발자 한 명이 이끄는 새 코드입니다. 여러 Ollama 노드를 가지고 먼저 시험할 수 있는 홈랩과 소규모 팀에 맞습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Marbor](https://marbor.in): 제품 페이지, 2026년 12월 25일 확인.",
          "[GitHub README](https://github.com/Anirudhx7/marbor#readme): 기능, 설치 방법, 벤치마크.",
          "[Known Limitations](https://github.com/Anirudhx7/marbor/blob/main/docs/LIMITATIONS.md): 구성, 처리량, 검증 표.",
          "[Security Policy](https://github.com/Anirudhx7/marbor/blob/main/SECURITY.md): 로그인, TLS, 기록 동작.",
          "[Release v0.26.0](https://github.com/Anirudhx7/marbor/releases/tag/v0.26.0): 2026년 11월 27일 릴리스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[LiteLLM 리뷰](/ko/power-local-llm/litellm-review): 여러 업체 API를 묶는 게이트웨이.",
          "[Plano 리뷰](/ko/power-local-llm/plano-review): Envoy 기반 에이전트용 프록시.",
          "[ClawRouter 리뷰](/ko/power-local-llm/clawrouter-review): 에이전트용 모델 라우터.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  },
}
