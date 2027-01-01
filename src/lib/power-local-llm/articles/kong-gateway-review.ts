// Kong Gateway Open Source Is 3.9 While Enterprise Is 3.17
// Slug: kong-gateway-review
// Companion to: litellm-review, bifrost-review, higress-review
// Sources (all read 2026-12-25, no hands-on testing): konghq.com, GitHub Kong/kong (release 3.9.5, ai-proxy schema, kong.conf.default),
// Kong/docker-kong, developer.konghq.com (version support policy, AI Proxy Advanced), terms of use. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://konghq.com",
    "nugget": {
      "angle": "one Apache-2.0 API in front of your local models",
      "fact": "The open-source AI Proxy plugin forwards chat requests to a self-hosted Ollama server (provider llama2, llama2_format ollama, upstream_url).",
      "sourceUrl": "https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "Kong Gateway Review: One Apache-2.0 API for Local Models",
    "seoTitle": "Kong Gateway Review: One Apache-2.0 API for Local Models",
    "intro": "Kong Gateway is an API gateway that also has plugins for language model traffic. The latest open-source release, 3.9.5, was published on 19 November 2026, while Kong’s [support policy](https://developer.konghq.com/gateway/version-support-policy/) lists Enterprise 3.17, first released on 21 December 2026. This review uses the [repository](https://github.com/Kong/kong) and Kong’s documentation.",
    "metaDescription": "Kong Gateway puts one Apache-2.0 API in front of your Ollama server, with the same key and rate-limit plugins as your other APIs. Setup and limits.",
    "twitterDescription": "Kong Gateway puts one Apache-2.0 API in front of your Ollama server, with the same key and rate-limit plugins as your other APIs. Setup and limits.",
    "audience": "Developers and platform teams who want one gateway in front of local and cloud models and need to know what the free build covers.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kong gateway ai",
    "targetKeywords": [
      "kong gateway ai",
      "kong ai gateway ollama",
      "kong gateway review",
      "kong gateway open source",
      "kong ai-proxy local llm",
      "kong gateway docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux"
    ],
    "leadAnswerBlock": "**Kong Gateway is an Apache-2.0 gateway that can put one API in front of your own model server: its AI Proxy plugin forwards chat requests to Ollama.** **It does not run models, and current documentation also describes features of newer and paid versions.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Kong Gateway route to Ollama?",
        "answer": "Yes. In the open-source build the ai-proxy plugin does it through its llama2 provider with the format set to ollama and your own upstream address.",
        "bullets": [
          "Apache 2.0 open-source core.",
          "Runs on Linux, commonly in Docker.",
          "Load balancing across models needs an AI licence."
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
        "label": "Before You Install Kong Gateway",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Kong Gateway?",
        "anchor": "what-is-kong-gateway"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Kong Gateway with Ollama",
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
        "label": "Features",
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
        "label": "Where Your Data Goes",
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
            "text": "Kong Gateway is an API gateway that sits between applications and the services they call, including model servers."
          },
          {
            "type": "plain-terms",
            "text": "Your app talks to Kong, and Kong passes the request to Ollama or a cloud model while applying your rules."
          }
        ],
        "items": [
          "Maintenance: open-source release 3.9.5 of 19 November 2026.",
          "Newest listed Enterprise version: 3.17.",
          "Local models: through the ai-proxy plugin.",
          "It is a gateway, not a model runtime."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or benchmarked Kong Gateway; everything here comes from the project’s own pages and files."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Kong Gateway",
        "content": "**Check which version a documentation page describes before you follow it.**",
        "items": [
          "Ollama setup differs: the open-source [plugin schema](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua) has no provider named ollama; use provider llama2 with `llama2_format: ollama` and `upstream_url`.",
          "Kong Manager: the [default configuration](https://github.com/Kong/kong/blob/master/kong.conf.default) lists the admin GUI on all interfaces (ports 8002 and 8445); restrict it on a shared network. The admin API default is localhost.",
          "Usage reports: `anonymous_reports` is on by default in the same file; turn it off if you do not want them.",
          "Logs: the AI proxy can be set to log prompts and responses, which may hold personal data.",
          "Advanced AI routing: the [AI Proxy Advanced page](https://developer.konghq.com/plugins/ai-proxy-advanced/) says it needs an AI licence."
        ]
      },
      "overview": {
        "id": "what-is-kong-gateway",
        "title": "What Is Kong Gateway?",
        "content": [
          "**Kong Gateway is maintained by Kong Inc. and published under Apache 2.0.** Plugins add authentication, rate limits and transformations; the open-source AI plugins cover proxying, prompt templates, prompt decoration, a prompt guard and request and response transformers."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The project’s Docker Compose files are the usual starting point.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Docker Compose",
            "How to get it": "`git clone https://github.com/Kong/docker-kong`, then `cd docker-kong/compose` and `KONG_DATABASE=postgres docker-compose --profile database up`"
          },
          {
            "Option": "Docker image",
            "How to get it": "Official image `kong`, tag 3.9.5"
          },
          {
            "Option": "Without a database",
            "How to get it": "A DB-less mode reads a declarative configuration file"
          },
          {
            "Option": "Website",
            "How to get it": "[konghq.com](https://konghq.com)"
          },
          {
            "Option": "Source",
            "How to get it": "[GitHub](https://github.com/Kong/kong), Apache 2.0"
          }
        ],
        "note": "By default the proxy listens on port 8000, the admin API on 8001 and Kong Manager on 8002."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Kong Gateway with Ollama",
        "content": [
          "**The order follows the Docker Compose template and the plugin schema.**"
        ],
        "numberedItems": [
          "Clone `https://github.com/Kong/docker-kong` and change into the `compose` folder.",
          "Start it with `docker compose up -d` (no database), or with `KONG_DATABASE=postgres docker compose --profile database up -d`.",
          "Create a service and a route; without a database they go into `config/kong.yaml`.",
          "Enable the `ai-proxy` plugin on the route: `route_type: llm/v1/chat`, provider `llama2`, `llama2_format: ollama`.",
          "Set `upstream_url` to your Ollama chat address with port and path, for example `http://<host>:11434/api/chat`.",
          "Send a test chat request to the route on port 8000."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "Kong’s [sizing guide](https://developer.konghq.com/gateway/resource-sizing-guidelines/) states no minimum requirements.",
          "For development it suggests 1–2 CPU cores and 2–4 GB RAM, and about 500 MB per worker process.",
          "The model server needs its own memory and, for larger models, a graphics card."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "columns": [
          "Your model server",
          "AI Proxy setting"
        ],
        "rows": [
          {
            "Your model server": "Ollama",
            "AI Proxy setting": "Provider `llama2`, `llama2_format: ollama`"
          },
          {
            "Your model server": "Other self-hosted server with an OpenAI-style API",
            "AI Proxy setting": "Provider `llama2`, `llama2_format: openai`"
          },
          {
            "Your model server": "Mistral model you host",
            "AI Proxy setting": "Provider `mistral`, `mistral_format: ollama` or `openai`"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": [
          "**Main features according to the project.**"
        ],
        "items": [
          "**AI proxy** for OpenAI, Azure, Anthropic, Cohere, Mistral, Llama 2 format, Gemini, Bedrock and Hugging Face.",
          "**Prompt tools:** templates, decorators and a pattern-based prompt guard.",
          "**General gateway plugins** for authentication and rate limiting.",
          "**Paid options:** Kong Konnect and Gateway Enterprise; see the [pricing page](https://konghq.com/pricing)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**One address for several apps.** Point your chat tools at Kong and change the model server behind it without reconfiguring each app.",
          "**Access control.** Put an authentication and a rate-limiting plugin on the same route before sharing a model in a team.",
          "**Configuration as a file.** Keep `kong.yaml` in version control to rebuild the gateway."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Looking for a provider called `ollama`.** The open-source schema has none; use `llama2` with `llama2_format: ollama`.",
          "**Leaving out port or path in `upstream_url`.** A [user report](https://github.com/Kong/kong/issues/12869) describes “An unexpected error occurred” in that case. The report is closed.",
          "**Following documentation for a newer version.** Check that a page applies to the open-source release you run."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Where Your Data Goes",
        "content": [
          "**Traffic goes wherever you route it.** With an upstream on your own network the prompts stay there; a cloud provider receives whatever you forward.",
          "Check the usage reporting and logging settings above before sending sensitive text."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[LiteLLM](/power-local-llm/litellm-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free and paid / MIT",
            "Key difference": "Gateway built for model APIs, with cost tracking"
          },
          {
            "Tool": "[Bifrost](/power-local-llm/bifrost-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free and paid / Apache-2.0",
            "Key difference": "OpenAI-compatible gateway for cloud and local models"
          },
          {
            "Tool": "[Higress](/power-local-llm/higress-review)",
            "Platforms": "Linux, Mac, self-hosted",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "AI and API gateway built on Istio and Envoy"
          }
        ],
        "note": "Check each project’s own page for current terms."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need a database?",
            "a": "No. Kong also runs without one from a declarative file; the Compose example with the database profile uses Postgres."
          },
          {
            "q": "Is Kong Gateway free?",
            "a": "The open-source build is free under Apache 2.0. Enterprise and Konnect are commercial offers."
          },
          {
            "q": "Does Kong need a GPU?",
            "a": "No model runs inside Kong, so it needs no graphics card. The model server you connect does."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Kong fits teams that already manage APIs with it and want local models behind the same rules. For a new setup that only needs model routing, a purpose-built gateway is likely simpler. Either way, read the docs for the version you install."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Kong website](https://konghq.com)",
          "[Release 3.9.5](https://github.com/Kong/kong/releases/tag/3.9.5)",
          "[Version support policy](https://developer.konghq.com/gateway/version-support-policy/)",
          "[AI proxy schema in the source](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua)",
          "[AI Proxy Advanced documentation](https://developer.konghq.com/plugins/ai-proxy-advanced/)",
          "[Default configuration file](https://github.com/Kong/kong/blob/master/kong.conf.default)",
          "[Sizing guide](https://developer.konghq.com/gateway/resource-sizing-guidelines/)",
          "[Docker Compose template](https://github.com/Kong/docker-kong/tree/master/compose)",
          "[Issue 12869](https://github.com/Kong/kong/issues/12869)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[LiteLLM: Review](/power-local-llm/litellm-review) — a gateway built around model APIs.",
          "[Bifrost: Review](/power-local-llm/bifrost-review) — OpenAI-compatible routing for local and cloud models.",
          "[Higress: Review](/power-local-llm/higress-review) — an AI gateway on Envoy.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Kong Gateway Review: One Apache-2.0 API for Local Models",
      "description": "Kong Gateway puts one Apache-2.0 API in front of your Ollama server, with the same key and rate-limit plugins as your other APIs. Setup and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/kong-gateway-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers and platform teams who want one gateway in front of local and cloud models and need to know what the free build covers."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Kong Gateway",
          "applicationCategory": "DeveloperApplication",
          "operatingSystem": "Linux",
          "softwareVersion": "3.9.5",
          "url": "https://konghq.com"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/kong-gateway-review"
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
          "name": "Kong Gateway Review",
          "item": "https://www.promptquorum.com/power-local-llm/kong-gateway-review"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Kong Gateway Review: Eine API für Ihre lokalen Modelle",
    "seoTitle": "Kong Gateway Review: Eine API für Ihre lokalen Modelle",
    "intro": "Kong Gateway ist ein API-Gateway mit Plugins für den Verkehr zu Sprachmodellen. Die neueste Open-Source-Version 3.9.5 erschien am 19. November 2026, während die [Support-Richtlinie](https://developer.konghq.com/gateway/version-support-policy/) von Kong bereits Enterprise 3.17 führt, erstmals veröffentlicht am 21. Dezember 2026. Diese Rezension stützt sich auf das [Repository](https://github.com/Kong/kong) und die Dokumentation von Kong.",
    "metaDescription": "Kong Gateway stellt eine Apache-2.0-API vor Ihren Ollama-Server, mit denselben Schlüssel- und Limit-Plugins wie für andere APIs. Einrichtung und Grenzen.",
    "twitterDescription": "Kong Gateway stellt eine Apache-2.0-API vor Ihren Ollama-Server, mit denselben Schlüssel- und Limit-Plugins wie für andere APIs. Einrichtung und Grenzen.",
    "audience": "Entwickler und Plattform-Teams, die ein Gateway vor lokale und Cloud-Modelle setzen wollen und wissen müssen, was die kostenlose Version abdeckt.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kong gateway ki",
    "targetKeywords": [
      "kong gateway ki",
      "kong ai gateway ollama",
      "kong gateway test",
      "kong gateway open source",
      "kong ai-proxy lokales llm",
      "kong gateway docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux"
    ],
    "leadAnswerBlock": "**Kong Gateway ist ein Gateway unter Apache 2.0, das eine API vor Ihren eigenen Modellserver stellen kann: Das AI-Proxy-Plugin leitet Chat-Anfragen an Ollama weiter.** **Modelle führt es nicht aus, und die aktuelle Dokumentation beschreibt auch Funktionen neuerer und kostenpflichtiger Versionen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Kong Gateway an Ollama weiterleiten?",
        "answer": "Ja. In der Open-Source-Version geht das im ai-proxy-Plugin über den Anbieter llama2 mit Format ollama und eigener Upstream-Adresse.",
        "bullets": [
          "Open-Source-Kern unter Apache 2.0.",
          "Läuft unter Linux, meist in Docker.",
          "Lastverteilung über Modelle braucht eine KI-Lizenz."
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
        "label": "Vor der Installation von Kong Gateway",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Kong Gateway?",
        "anchor": "what-is-kong-gateway"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Kong Gateway mit Ollama einrichten",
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
        "label": "Funktionen",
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
        "label": "Wohin Ihre Daten gehen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen und Wettbewerber",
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
            "text": "Kong Gateway ist ein API-Gateway zwischen Anwendungen und den Diensten, die sie aufrufen, auch Modellservern."
          },
          {
            "type": "plain-terms",
            "text": "Ihre App spricht mit Kong, und Kong reicht die Anfrage nach Ihren Regeln an Ollama oder ein Cloud-Modell weiter."
          }
        ],
        "items": [
          "Pflege: Open-Source-Version 3.9.5 vom 19. November 2026.",
          "Neueste gelistete Enterprise-Version: 3.17.",
          "Lokale Modelle: über das Plugin ai-proxy.",
          "Ein Gateway, keine Modell-Laufzeit."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat Kong Gateway weder installiert noch ausgeführt oder vermessen; alle Angaben stammen aus den Seiten und Dateien des Projekts."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Kong Gateway",
        "content": "**Prüfen Sie, welche Version eine Doku-Seite beschreibt, bevor Sie ihr folgen.**",
        "items": [
          "Ollama wird anders eingerichtet: Das Open-Source-[Plugin-Schema](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua) kennt keinen Anbieter ollama; nutzen Sie llama2 mit `llama2_format: ollama` und `upstream_url`.",
          "Kong Manager: Die [Standardkonfiguration](https://github.com/Kong/kong/blob/master/kong.conf.default) führt die Admin-Oberfläche auf allen Schnittstellen (Ports 8002 und 8445); in geteilten Netzen einschränken. Die Admin-API steht standardmäßig auf localhost.",
          "Nutzungsberichte: `anonymous_reports` ist in derselben Datei standardmäßig an; bei Bedarf abschalten.",
          "Protokolle: Der AI-Proxy kann Prompts und Antworten protokollieren, die personenbezogene Daten enthalten können.",
          "Erweitertes KI-Routing: Laut [Seite zu AI Proxy Advanced](https://developer.konghq.com/plugins/ai-proxy-advanced/) ist eine KI-Lizenz nötig."
        ]
      },
      "overview": {
        "id": "what-is-kong-gateway",
        "title": "Was ist Kong Gateway?",
        "content": [
          "**Kong Gateway wird von Kong Inc. gepflegt und steht unter Apache 2.0.** Plugins ergänzen Anmeldung, Ratenbegrenzung und Umwandlungen; die quelloffenen KI-Plugins decken Weiterleitung, Prompt-Vorlagen, Prompt-Ergänzungen, einen Prompt-Filter sowie Anfrage- und Antwort-Umformung ab."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquellen",
        "content": [
          "**Üblicher Einstieg sind die Docker-Compose-Dateien des Projekts.**"
        ],
        "columns": [
          "Option",
          "So kommen Sie dran"
        ],
        "rows": [
          {
            "Option": "Docker Compose",
            "So kommen Sie dran": "`git clone https://github.com/Kong/docker-kong`, dann `cd docker-kong/compose` und `KONG_DATABASE=postgres docker-compose --profile database up`"
          },
          {
            "Option": "Docker-Image",
            "So kommen Sie dran": "Offizielles Image `kong`, Tag 3.9.5"
          },
          {
            "Option": "Ohne Datenbank",
            "So kommen Sie dran": "Ein DB-loser Modus liest eine deklarative Konfigurationsdatei"
          },
          {
            "Option": "Website",
            "So kommen Sie dran": "[konghq.com](https://konghq.com)"
          },
          {
            "Option": "Quellcode",
            "So kommen Sie dran": "[GitHub](https://github.com/Kong/kong), Apache 2.0"
          }
        ],
        "note": "Standardmäßig lauscht der Proxy auf Port 8000, die Admin-API auf 8001 und Kong Manager auf 8002."
      },
      "setup": {
        "id": "setup",
        "title": "Kong Gateway mit Ollama einrichten",
        "content": [
          "**Die Reihenfolge folgt der Docker-Compose-Vorlage und dem Plugin-Schema.**"
        ],
        "numberedItems": [
          "`https://github.com/Kong/docker-kong` klonen und in den Ordner `compose` wechseln.",
          "Mit `docker compose up -d` (ohne Datenbank) oder `KONG_DATABASE=postgres docker compose --profile database up -d` starten.",
          "Einen Service und eine Route anlegen; ohne Datenbank stehen sie in `config/kong.yaml`.",
          "Auf der Route das Plugin `ai-proxy` aktivieren: `route_type: llm/v1/chat`, Provider `llama2`, `llama2_format: ollama`.",
          "`upstream_url` auf die Chat-Adresse von Ollama mit Port und Pfad setzen, etwa `http://<host>:11434/api/chat`.",
          "Eine Test-Chatanfrage an die Route auf Port 8000 senden."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "Der [Sizing-Leitfaden](https://developer.konghq.com/gateway/resource-sizing-guidelines/) von Kong nennt keine Mindestanforderungen.",
          "Für die Entwicklung schlägt er 1–2 CPU-Kerne und 2–4 GB RAM vor, dazu rund 500 MB je Worker-Prozess.",
          "Der Modellserver braucht eigenen Speicher und für größere Modelle eine Grafikkarte."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "columns": [
          "Ihr Modellserver",
          "Einstellung im AI Proxy"
        ],
        "rows": [
          {
            "Ihr Modellserver": "Ollama",
            "Einstellung im AI Proxy": "Provider `llama2`, `llama2_format: ollama`"
          },
          {
            "Ihr Modellserver": "Anderer eigener Server mit OpenAI-artiger API",
            "Einstellung im AI Proxy": "Provider `llama2`, `llama2_format: openai`"
          },
          {
            "Ihr Modellserver": "Selbst gehostetes Mistral-Modell",
            "Einstellung im AI Proxy": "Provider `mistral`, `mistral_format: ollama` oder `openai`"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": [
          "**Die wichtigsten Funktionen laut Projekt.**"
        ],
        "items": [
          "**AI-Proxy** für OpenAI, Azure, Anthropic, Cohere, Mistral, Llama-2-Format, Gemini, Bedrock und Hugging Face.",
          "**Prompt-Werkzeuge:** Vorlagen, Ergänzungen und ein musterbasierter Prompt-Filter.",
          "**Allgemeine Gateway-Plugins** für Anmeldung und Ratenbegrenzung.",
          "**Kostenpflichtig:** Kong Konnect und Gateway Enterprise; siehe [Preisseite](https://konghq.com/pricing)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Eine Adresse für mehrere Apps.** Chat-Werkzeuge zeigen auf Kong; den Modellserver dahinter wechseln Sie ohne Änderung in jeder App.",
          "**Zugriffskontrolle.** Vor der gemeinsamen Nutzung im Team ein Authentifizierungs- und ein Rate-Limit-Plugin auf die Route legen.",
          "**Konfiguration als Datei.** `kong.yaml` versionieren, um das Gateway neu aufzubauen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Nach einem Provider namens `ollama` suchen.** Das Open-Source-Schema kennt keinen; nutzen Sie `llama2` mit `llama2_format: ollama`.",
          "**Port oder Pfad in `upstream_url` weglassen.** Ein [Nutzerbericht](https://github.com/Kong/kong/issues/12869) beschreibt dann „An unexpected error occurred“. Der Bericht ist geschlossen.",
          "**Dokumentation einer neueren Version folgen.** Prüfen Sie, ob eine Seite für Ihre Open-Source-Version gilt."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Wohin Ihre Daten gehen",
        "content": [
          "**Der Verkehr geht dorthin, wohin Sie ihn leiten.** Bei einem Upstream im eigenen Netz bleiben die Prompts dort; ein Cloud-Anbieter erhält, was Sie weiterreichen.",
          "Prüfen Sie vor sensiblen Texten die oben genannten Einstellungen zu Berichten und Protokollen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen und Wettbewerber",
        "columns": [
          "Werkzeug",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Werkzeug": "[LiteLLM](/de/power-local-llm/litellm-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos und kostenpflichtig / MIT",
            "Wichtigster Unterschied": "Gateway für Modell-APIs mit Kostenverfolgung"
          },
          {
            "Werkzeug": "[Bifrost](/de/power-local-llm/bifrost-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos und kostenpflichtig / Apache-2.0",
            "Wichtigster Unterschied": "OpenAI-kompatibles Gateway für Cloud und lokal"
          },
          {
            "Werkzeug": "[Higress](/de/power-local-llm/higress-review)",
            "Plattformen": "Linux, Mac, Server",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "KI- und API-Gateway auf Basis von Istio und Envoy"
          }
        ],
        "note": "Aktuelle Bedingungen auf den Projektseiten prüfen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Brauche ich eine Datenbank?",
            "a": "Nein. Kong läuft auch ohne, aus einer deklarativen Datei; das Compose-Beispiel mit Datenbankprofil nutzt Postgres."
          },
          {
            "q": "Ist Kong Gateway kostenlos?",
            "a": "Die Open-Source-Version ist unter Apache 2.0 kostenlos. Enterprise und Konnect sind kommerzielle Angebote."
          },
          {
            "q": "Braucht Kong eine Grafikkarte?",
            "a": "In Kong läuft kein Modell, also nein. Der angebundene Modellserver braucht sie."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Kong passt zu Teams, die ihre APIs schon damit verwalten und lokale Modelle hinter dieselben Regeln stellen wollen. Für eine neue Umgebung, die nur Modell-Routing braucht, ist ein dafür gebautes Gateway wohl einfacher. In jedem Fall gilt: die Doku zur installierten Version lesen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Kong-Website](https://konghq.com)",
          "[Release 3.9.5](https://github.com/Kong/kong/releases/tag/3.9.5)",
          "[Richtlinie zum Versions-Support](https://developer.konghq.com/gateway/version-support-policy/)",
          "[Schema des AI-Proxys im Quellcode](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua)",
          "[Dokumentation zu AI Proxy Advanced](https://developer.konghq.com/plugins/ai-proxy-advanced/)",
          "[Standard-Konfigurationsdatei](https://github.com/Kong/kong/blob/master/kong.conf.default)",
          "[Sizing-Leitfaden](https://developer.konghq.com/gateway/resource-sizing-guidelines/)",
          "[Docker-Compose-Vorlage](https://github.com/Kong/docker-kong/tree/master/compose)",
          "[Issue 12869](https://github.com/Kong/kong/issues/12869)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[LiteLLM: Vorstellung](/de/power-local-llm/litellm-review) — ein Gateway rund um Modell-APIs.",
          "[Bifrost: Vorstellung](/de/power-local-llm/bifrost-review) — OpenAI-kompatibles Routing für lokal und Cloud.",
          "[Higress: Vorstellung](/de/power-local-llm/higress-review) — ein KI-Gateway auf Envoy.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der komplette Katalog lokaler KI-Werkzeuge."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Kong Gateway Review : une API devant vos modèles locaux",
    "seoTitle": "Kong Gateway Review : une API devant vos modèles locaux",
    "intro": "Kong Gateway est une passerelle d’API dotée d’extensions pour le trafic vers les modèles de langage. La dernière version open source, 3.9.5, date du 19 novembre 2026, tandis que la [politique de support](https://developer.konghq.com/gateway/version-support-policy/) de Kong cite Enterprise 3.17, publiée pour la première fois le 21 décembre 2026. Cet article s’appuie sur le [dépôt](https://github.com/Kong/kong) et la documentation de Kong.",
    "metaDescription": "Kong Gateway place une API sous Apache 2.0 devant votre serveur Ollama, avec les mêmes extensions de clés et de quotas. Installation et limites.",
    "twitterDescription": "Kong Gateway place une API sous Apache 2.0 devant votre serveur Ollama, avec les mêmes extensions de clés et de quotas. Installation et limites.",
    "audience": "Développeurs et équipes plateforme qui veulent une passerelle devant des modèles locaux et cloud et doivent savoir ce que couvre la version gratuite.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kong gateway ia",
    "targetKeywords": [
      "kong gateway ia",
      "kong ai gateway ollama",
      "kong gateway avis",
      "kong gateway open source",
      "kong ai-proxy llm local",
      "kong gateway docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux"
    ],
    "leadAnswerBlock": "**Kong Gateway est une passerelle sous Apache 2.0 qui peut placer une seule API devant votre serveur de modèles : son extension AI Proxy transmet les requêtes de discussion à Ollama.** **Elle n’exécute aucun modèle, et la documentation actuelle décrit aussi des fonctions de versions plus récentes ou payantes.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Kong Gateway peut-il diriger vers Ollama ?",
        "answer": "Oui. Dans la version open source, l’extension ai-proxy le fait avec le fournisseur llama2, le format ollama et votre adresse amont.",
        "bullets": [
          "Cœur open source sous Apache 2.0.",
          "Sous Linux, souvent avec Docker.",
          "La répartition entre modèles exige une licence IA."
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
        "label": "Avant d’installer Kong Gateway",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Kong Gateway ?",
        "anchor": "what-is-kong-gateway"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Installer Kong Gateway avec Ollama",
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
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’usage",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Où vont vos données",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives et concurrents",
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
            "text": "Kong Gateway est une passerelle d’API placée entre les applications et les services qu’elles appellent, dont les serveurs de modèles."
          },
          {
            "type": "plain-terms",
            "text": "Votre application parle à Kong, qui transmet la requête à Ollama ou à un modèle cloud selon vos règles."
          }
        ],
        "items": [
          "Maintenance : version open source 3.9.5 du 19 novembre 2026.",
          "Dernière version Enterprise listée : 3.17.",
          "Modèles locaux : via l’extension ai-proxy.",
          "C’est une passerelle, pas un moteur de modèles."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni installé, ni exécuté, ni mesuré Kong Gateway ; tout vient des pages et fichiers du projet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Kong Gateway",
        "content": "**Vérifiez quelle version décrit une page de documentation avant de la suivre.**",
        "items": [
          "Ollama se configure autrement : le [schéma](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua) open source n’a pas de fournisseur ollama ; utilisez llama2 avec `llama2_format: ollama` et `upstream_url`.",
          "Kong Manager : la [configuration par défaut](https://github.com/Kong/kong/blob/master/kong.conf.default) expose l’interface d’administration sur toutes les interfaces (ports 8002 et 8445) ; limitez-la sur un réseau partagé. L’API d’administration est sur localhost par défaut.",
          "Rapports d’usage : `anonymous_reports` est activé par défaut dans le même fichier ; désactivez-le au besoin.",
          "Journaux : le proxy IA peut enregistrer requêtes et réponses, qui peuvent contenir des données personnelles.",
          "Routage IA avancé : la [page AI Proxy Advanced](https://developer.konghq.com/plugins/ai-proxy-advanced/) exige une licence IA."
        ]
      },
      "overview": {
        "id": "what-is-kong-gateway",
        "title": "Qu’est-ce que Kong Gateway ?",
        "content": [
          "**Kong Gateway est maintenu par Kong Inc. sous Apache 2.0.** Des extensions ajoutent authentification, limitation de débit et transformations ; les extensions IA open source couvrent le relais, les modèles de prompt, leur décoration, un garde-fou et la transformation des requêtes et réponses."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**On part généralement des fichiers Docker Compose du projet.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Docker Compose",
            "Comment l’obtenir": "`git clone https://github.com/Kong/docker-kong`, puis `cd docker-kong/compose` et `KONG_DATABASE=postgres docker-compose --profile database up`"
          },
          {
            "Option": "Image Docker",
            "Comment l’obtenir": "Image officielle `kong`, étiquette 3.9.5"
          },
          {
            "Option": "Sans base de données",
            "Comment l’obtenir": "Un mode sans base lit un fichier de configuration déclaratif"
          },
          {
            "Option": "Site",
            "Comment l’obtenir": "[konghq.com](https://konghq.com)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/Kong/kong), Apache 2.0"
          }
        ],
        "note": "Par défaut, le proxy écoute sur le port 8000, l’API d’administration sur 8001 et Kong Manager sur 8002."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Kong Gateway avec Ollama",
        "content": [
          "**L’ordre suit le modèle Docker Compose et le schéma de l’extension.**"
        ],
        "numberedItems": [
          "Clonez `https://github.com/Kong/docker-kong` et entrez dans le dossier `compose`.",
          "Démarrez avec `docker compose up -d` (sans base de données) ou `KONG_DATABASE=postgres docker compose --profile database up -d`.",
          "Créez un service et une route ; sans base, ils se déclarent dans `config/kong.yaml`.",
          "Activez l’extension `ai-proxy` sur la route : `route_type: llm/v1/chat`, fournisseur `llama2`, `llama2_format: ollama`.",
          "Réglez `upstream_url` sur l’adresse de discussion d’Ollama avec port et chemin, par exemple `http://<host>:11434/api/chat`.",
          "Envoyez une requête de test à la route sur le port 8000."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "Le [guide de dimensionnement](https://developer.konghq.com/gateway/resource-sizing-guidelines/) de Kong n’impose aucun minimum.",
          "Pour le développement, il propose 1 à 2 cœurs et 2 à 4 Go de RAM, et environ 500 Mo par processus worker.",
          "Le serveur de modèles a besoin de sa propre mémoire et, pour les grands modèles, d’une carte graphique."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "columns": [
          "Votre serveur de modèles",
          "Réglage AI Proxy"
        ],
        "rows": [
          {
            "Votre serveur de modèles": "Ollama",
            "Réglage AI Proxy": "Fournisseur `llama2`, `llama2_format: ollama`"
          },
          {
            "Votre serveur de modèles": "Autre serveur auto-hébergé avec API de type OpenAI",
            "Réglage AI Proxy": "Fournisseur `llama2`, `llama2_format: openai`"
          },
          {
            "Votre serveur de modèles": "Modèle Mistral hébergé par vous",
            "Réglage AI Proxy": "Fournisseur `mistral`, `mistral_format: ollama` ou `openai`"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": [
          "**Principales fonctions selon le projet.**"
        ],
        "items": [
          "**Proxy IA** pour OpenAI, Azure, Anthropic, Cohere, Mistral, le format Llama 2, Gemini, Bedrock et Hugging Face.",
          "**Outils de prompt :** modèles, décorateurs et garde-fou par motifs.",
          "**Extensions générales** pour l’authentification et la limitation de débit.",
          "**Offres payantes :** Kong Konnect et Gateway Enterprise ; voir la [page des tarifs](https://konghq.com/pricing)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "**Une adresse pour plusieurs applications.** Vos outils pointent vers Kong ; vous changez de serveur derrière sans reconfigurer chaque application.",
          "**Contrôle d’accès.** Ajoutez une extension d’authentification et de limitation de débit avant de partager un modèle en équipe.",
          "**Configuration en fichier.** Versionnez `kong.yaml` pour reconstruire la passerelle."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Chercher un fournisseur nommé `ollama`.** Le schéma open source n’en a pas ; utilisez `llama2` avec `llama2_format: ollama`.",
          "**Oublier le port ou le chemin dans `upstream_url`.** Un [signalement d’utilisateur](https://github.com/Kong/kong/issues/12869) décrit alors « An unexpected error occurred ». Le signalement est clos.",
          "**Suivre la documentation d’une version plus récente.** Vérifiez qu’une page concerne votre version open source."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Où vont vos données",
        "content": [
          "**Le trafic va là où vous le dirigez.** Avec un serveur amont sur votre réseau, les prompts y restent ; un fournisseur cloud reçoit ce que vous transmettez.",
          "Vérifiez les réglages de rapports et de journaux ci-dessus avant d’envoyer des textes sensibles."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives et concurrents",
        "columns": [
          "Outil",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[LiteLLM](/fr/power-local-llm/litellm-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit et payant / MIT",
            "Différence principale": "Passerelle conçue pour les API de modèles, avec suivi des coûts"
          },
          {
            "Outil": "[Bifrost](/fr/power-local-llm/bifrost-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit et payant / Apache-2.0",
            "Différence principale": "Passerelle compatible OpenAI, cloud et local"
          },
          {
            "Outil": "[Higress](/fr/power-local-llm/higress-review)",
            "Plateformes": "Linux, Mac, serveur",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Passerelle IA et API bâtie sur Istio et Envoy"
          }
        ],
        "note": "Vérifiez les conditions actuelles sur la page de chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il une base de données ?",
            "a": "Non. Kong fonctionne aussi sans, à partir d’un fichier déclaratif ; l’exemple Compose avec profil base de données utilise Postgres."
          },
          {
            "q": "Kong Gateway est-il gratuit ?",
            "a": "La version open source est gratuite sous Apache 2.0. Enterprise et Konnect sont des offres commerciales."
          },
          {
            "q": "Faut-il une carte graphique ?",
            "a": "Aucun modèle ne tourne dans Kong, donc non. Le serveur de modèles relié en a besoin."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Kong convient aux équipes qui gèrent déjà leurs API avec lui et veulent placer des modèles locaux derrière les mêmes règles. Pour un nouveau projet limité au routage de modèles, une passerelle dédiée sera sans doute plus simple. Dans les deux cas, lisez la documentation de la version installée."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Kong](https://konghq.com)",
          "[Version 3.9.5](https://github.com/Kong/kong/releases/tag/3.9.5)",
          "[Politique de support des versions](https://developer.konghq.com/gateway/version-support-policy/)",
          "[Schéma du proxy IA dans le code](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua)",
          "[Documentation AI Proxy Advanced](https://developer.konghq.com/plugins/ai-proxy-advanced/)",
          "[Fichier de configuration par défaut](https://github.com/Kong/kong/blob/master/kong.conf.default)",
          "[Guide de dimensionnement](https://developer.konghq.com/gateway/resource-sizing-guidelines/)",
          "[Modèle Docker Compose](https://github.com/Kong/docker-kong/tree/master/compose)",
          "[Issue 12869](https://github.com/Kong/kong/issues/12869)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[LiteLLM: Présentation](/fr/power-local-llm/litellm-review) — une passerelle centrée sur les API de modèles.",
          "[Bifrost: Présentation](/fr/power-local-llm/bifrost-review) — routage compatible OpenAI, local et cloud.",
          "[Higress: Présentation](/fr/power-local-llm/higress-review) — une passerelle IA sur Envoy.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Kong Gateway Review: una API para tus modelos locales",
    "seoTitle": "Kong Gateway Review: una API para tus modelos locales",
    "intro": "Kong Gateway es una pasarela de API con complementos para el tráfico hacia modelos de lenguaje. La última versión de código abierto, 3.9.5, salió el 19 de noviembre de 2026, mientras que la [política de soporte](https://developer.konghq.com/gateway/version-support-policy/) de Kong ya recoge Enterprise 3.17, publicada por primera vez el 21 de diciembre de 2026. Este análisis usa el [repositorio](https://github.com/Kong/kong) y la documentación de Kong.",
    "metaDescription": "Kong Gateway pone una API con licencia Apache 2.0 delante de tu servidor Ollama, con los mismos complementos de claves y límites. Instalación y límites.",
    "twitterDescription": "Kong Gateway pone una API con licencia Apache 2.0 delante de tu servidor Ollama, con los mismos complementos de claves y límites. Instalación y límites.",
    "audience": "Desarrolladores y equipos de plataforma que quieren una pasarela delante de modelos locales y en la nube y necesitan saber qué cubre la versión gratuita.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kong gateway ia",
    "targetKeywords": [
      "kong gateway ia",
      "kong ai gateway ollama",
      "kong gateway análisis",
      "kong gateway código abierto",
      "kong ai-proxy llm local",
      "kong gateway docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux"
    ],
    "leadAnswerBlock": "**Kong Gateway es una pasarela con licencia Apache 2.0 que puede poner una sola API delante de tu servidor de modelos: su complemento AI Proxy reenvía las peticiones de chat a Ollama.** **No ejecuta modelos, y la documentación actual también describe funciones de versiones más nuevas y de pago.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Kong Gateway puede enviar a Ollama?",
        "answer": "Sí. En la versión abierta lo hace el complemento ai-proxy con el proveedor llama2, el formato ollama y tu dirección de destino.",
        "bullets": [
          "Núcleo de código abierto Apache 2.0.",
          "Funciona en Linux, a menudo con Docker.",
          "Balancear entre modelos requiere licencia de IA."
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
        "label": "Antes de instalar Kong Gateway",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Kong Gateway?",
        "anchor": "what-is-kong-gateway"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar Kong Gateway con Ollama",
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
        "label": "Funciones",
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
        "label": "Adónde van tus datos",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas y competidores",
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
            "text": "Kong Gateway es una pasarela de API entre las aplicaciones y los servicios que llaman, incluidos servidores de modelos."
          },
          {
            "type": "plain-terms",
            "text": "Tu app habla con Kong y Kong pasa la petición a Ollama o a un modelo en la nube aplicando tus reglas."
          }
        ],
        "items": [
          "Mantenimiento: versión abierta 3.9.5 del 19 de noviembre de 2026.",
          "Versión Enterprise más reciente listada: 3.17.",
          "Modelos locales: mediante el complemento ai-proxy.",
          "Es una pasarela, no un motor de modelos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, ejecutado ni medido Kong Gateway; todo procede de las páginas y archivos del proyecto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Kong Gateway",
        "content": "**Comprueba qué versión describe una página de documentación antes de seguirla.**",
        "items": [
          "Ollama se configura distinto: el [esquema](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua) abierto no tiene proveedor ollama; usa llama2 con `llama2_format: ollama` y `upstream_url`.",
          "Kong Manager: la [configuración por defecto](https://github.com/Kong/kong/blob/master/kong.conf.default) publica la interfaz de administración en todas las interfaces (puertos 8002 y 8445); restríngela en redes compartidas. La API de administración está en localhost por defecto.",
          "Informes de uso: `anonymous_reports` está activado por defecto en el mismo archivo; desactívalo si no lo quieres.",
          "Registros: el proxy de IA puede guardar peticiones y respuestas, que pueden contener datos personales.",
          "Enrutamiento avanzado de IA: la [página de AI Proxy Advanced](https://developer.konghq.com/plugins/ai-proxy-advanced/) exige licencia de IA."
        ]
      },
      "overview": {
        "id": "what-is-kong-gateway",
        "title": "¿Qué es Kong Gateway?",
        "content": [
          "**Kong Gateway lo mantiene Kong Inc. bajo Apache 2.0.** Los complementos añaden autenticación, límites de tasa y transformaciones; los de IA abiertos cubren el reenvío, plantillas y decoración de prompts, un filtro de prompts y la transformación de peticiones y respuestas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Lo habitual es empezar con los archivos Docker Compose del proyecto.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Docker Compose",
            "Cómo obtenerlo": "`git clone https://github.com/Kong/docker-kong`, luego `cd docker-kong/compose` y `KONG_DATABASE=postgres docker-compose --profile database up`"
          },
          {
            "Opción": "Imagen Docker",
            "Cómo obtenerlo": "Imagen oficial `kong`, etiqueta 3.9.5"
          },
          {
            "Opción": "Sin base de datos",
            "Cómo obtenerlo": "Un modo sin base lee un archivo de configuración declarativo"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[konghq.com](https://konghq.com)"
          },
          {
            "Opción": "Código",
            "Cómo obtenerlo": "[GitHub](https://github.com/Kong/kong), Apache 2.0"
          }
        ],
        "note": "Por defecto el proxy escucha en el puerto 8000, la API de administración en el 8001 y Kong Manager en el 8002."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Kong Gateway con Ollama",
        "content": [
          "**El orden sigue la plantilla de Docker Compose y el esquema del complemento.**"
        ],
        "numberedItems": [
          "Clona `https://github.com/Kong/docker-kong` y entra en la carpeta `compose`.",
          "Arráncalo con `docker compose up -d` (sin base de datos) o con `KONG_DATABASE=postgres docker compose --profile database up -d`.",
          "Crea un servicio y una ruta; sin base de datos van en `config/kong.yaml`.",
          "Activa el complemento `ai-proxy` en la ruta: `route_type: llm/v1/chat`, proveedor `llama2`, `llama2_format: ollama`.",
          "Define `upstream_url` con la dirección de chat de Ollama, con puerto y ruta, por ejemplo `http://<host>:11434/api/chat`.",
          "Envía una petición de prueba a la ruta por el puerto 8000."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "La [guía de dimensionamiento](https://developer.konghq.com/gateway/resource-sizing-guidelines/) de Kong no fija requisitos mínimos.",
          "Para desarrollo propone 1–2 núcleos y 2–4 GB de RAM, y unos 500 MB por proceso worker.",
          "El servidor de modelos necesita su propia memoria y, para modelos grandes, una tarjeta gráfica."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "columns": [
          "Tu servidor de modelos",
          "Ajuste de AI Proxy"
        ],
        "rows": [
          {
            "Tu servidor de modelos": "Ollama",
            "Ajuste de AI Proxy": "Proveedor `llama2`, `llama2_format: ollama`"
          },
          {
            "Tu servidor de modelos": "Otro servidor propio con API tipo OpenAI",
            "Ajuste de AI Proxy": "Proveedor `llama2`, `llama2_format: openai`"
          },
          {
            "Tu servidor de modelos": "Modelo Mistral alojado por ti",
            "Ajuste de AI Proxy": "Proveedor `mistral`, `mistral_format: ollama` u `openai`"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": [
          "**Funciones principales según el proyecto.**"
        ],
        "items": [
          "**Proxy de IA** para OpenAI, Azure, Anthropic, Cohere, Mistral, formato Llama 2, Gemini, Bedrock y Hugging Face.",
          "**Herramientas de prompt:** plantillas, decoradores y un filtro basado en patrones.",
          "**Complementos generales** de autenticación y límites de tasa.",
          "**Opciones de pago:** Kong Konnect y Gateway Enterprise; ver la [página de precios](https://konghq.com/pricing)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Una dirección para varias aplicaciones.** Tus herramientas apuntan a Kong y cambias el servidor de detrás sin reconfigurar cada una.",
          "**Control de acceso.** Añade a la ruta un complemento de autenticación y otro de límite de peticiones antes de compartir un modelo.",
          "**Configuración en un archivo.** Guarda `kong.yaml` en control de versiones para reconstruir la pasarela."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Buscar un proveedor llamado `ollama`.** El esquema de código abierto no lo tiene; usa `llama2` con `llama2_format: ollama`.",
          "**Omitir puerto o ruta en `upstream_url`.** Un [informe de usuario](https://github.com/Kong/kong/issues/12869) describe entonces «An unexpected error occurred». El informe está cerrado.",
          "**Seguir la documentación de una versión más nueva.** Comprueba que la página valga para tu versión de código abierto."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Adónde van tus datos",
        "content": [
          "**El tráfico va donde lo dirijas.** Con un destino en tu red los prompts se quedan allí; un proveedor en la nube recibe lo que reenvíes.",
          "Revisa los ajustes de informes y registros de arriba antes de enviar textos sensibles."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas y competidores",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[LiteLLM](/es/power-local-llm/litellm-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis y de pago / MIT",
            "Diferencia principal": "Pasarela pensada para API de modelos, con control de costes"
          },
          {
            "Herramienta": "[Bifrost](/es/power-local-llm/bifrost-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis y de pago / Apache-2.0",
            "Diferencia principal": "Pasarela compatible con OpenAI para nube y local"
          },
          {
            "Herramienta": "[Higress](/es/power-local-llm/higress-review)",
            "Plataformas": "Linux, Mac, servidor",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Pasarela de IA y API sobre Istio y Envoy"
          }
        ],
        "note": "Consulta las condiciones actuales en la página de cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito una base de datos?",
            "a": "No. Kong también funciona sin ella desde un archivo declarativo; el ejemplo de Compose con perfil de base de datos usa Postgres."
          },
          {
            "q": "¿Kong Gateway es gratis?",
            "a": "La versión de código abierto es gratuita bajo Apache 2.0. Enterprise y Konnect son ofertas comerciales."
          },
          {
            "q": "¿Necesita tarjeta gráfica?",
            "a": "Dentro de Kong no se ejecuta ningún modelo, así que no. El servidor de modelos conectado sí."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Kong encaja en equipos que ya gestionan sus API con él y quieren poner modelos locales tras las mismas reglas. Para un entorno nuevo que solo necesite enrutar modelos, una pasarela específica probablemente sea más sencilla. En cualquier caso, lee la documentación de la versión que instales."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Kong](https://konghq.com)",
          "[Versión 3.9.5](https://github.com/Kong/kong/releases/tag/3.9.5)",
          "[Política de soporte de versiones](https://developer.konghq.com/gateway/version-support-policy/)",
          "[Esquema del proxy de IA en el código](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua)",
          "[Documentación de AI Proxy Advanced](https://developer.konghq.com/plugins/ai-proxy-advanced/)",
          "[Archivo de configuración por defecto](https://github.com/Kong/kong/blob/master/kong.conf.default)",
          "[Guía de dimensionamiento](https://developer.konghq.com/gateway/resource-sizing-guidelines/)",
          "[Plantilla Docker Compose](https://github.com/Kong/docker-kong/tree/master/compose)",
          "[Issue 12869](https://github.com/Kong/kong/issues/12869)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LiteLLM: Análisis](/es/power-local-llm/litellm-review) — una pasarela centrada en API de modelos.",
          "[Bifrost: Análisis](/es/power-local-llm/bifrost-review) — enrutamiento compatible con OpenAI, local y en la nube.",
          "[Higress: Análisis](/es/power-local-llm/higress-review) — una pasarela de IA sobre Envoy.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Kong Gateway Review: uma API para seus modelos locais",
    "seoTitle": "Kong Gateway Review: uma API para seus modelos locais",
    "intro": "O Kong Gateway é um gateway de API com plugins para o tráfego de modelos de linguagem. A versão aberta mais recente, 3.9.5, saiu em 19 de novembro de 2026, enquanto a [política de suporte](https://developer.konghq.com/gateway/version-support-policy/) da Kong já lista a Enterprise 3.17, lançada pela primeira vez em 21 de dezembro de 2026. Esta análise usa o [repositório](https://github.com/Kong/kong) e a documentação da Kong.",
    "metaDescription": "O Kong Gateway coloca uma API sob Apache 2.0 na frente do seu servidor Ollama, com os mesmos plugins de chaves e limites. Instalação e limites.",
    "twitterDescription": "O Kong Gateway coloca uma API sob Apache 2.0 na frente do seu servidor Ollama, com os mesmos plugins de chaves e limites. Instalação e limites.",
    "audience": "Desenvolvedores e equipes de plataforma que querem um gateway na frente de modelos locais e na nuvem e precisam saber o que a versão gratuita cobre.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kong gateway ia",
    "targetKeywords": [
      "kong gateway ia",
      "kong ai gateway ollama",
      "kong gateway análise",
      "kong gateway código aberto",
      "kong ai-proxy llm local",
      "kong gateway docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux"
    ],
    "leadAnswerBlock": "**O Kong Gateway é um gateway sob Apache 2.0 que pode colocar uma só API na frente do seu servidor de modelos: o plugin AI Proxy encaminha pedidos de chat para o Ollama.** **Ele não executa modelos, e a documentação atual também descreve recursos de versões mais novas e pagas.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Kong Gateway consegue encaminhar para o Ollama?",
        "answer": "Sim. Na versão aberta, o plugin ai-proxy faz isso com o provedor llama2, formato ollama e o seu endereço de destino.",
        "bullets": [
          "Núcleo aberto sob Apache 2.0.",
          "Roda em Linux, em geral com Docker.",
          "Balancear entre modelos exige licença de IA."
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
        "label": "Antes de instalar o Kong Gateway",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Kong Gateway?",
        "anchor": "what-is-kong-gateway"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o Kong Gateway com Ollama",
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
        "label": "Recursos",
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
        "label": "Para onde vão seus dados",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas e concorrentes",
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
            "text": "O Kong Gateway é um gateway de API entre aplicativos e os serviços que eles chamam, inclusive servidores de modelos."
          },
          {
            "type": "plain-terms",
            "text": "Seu app fala com o Kong, e o Kong repassa o pedido ao Ollama ou a um modelo na nuvem aplicando suas regras."
          }
        ],
        "items": [
          "Manutenção: versão aberta 3.9.5 de 19 de novembro de 2026.",
          "Versão Enterprise mais nova listada: 3.17.",
          "Modelos locais: pelo plugin ai-proxy.",
          "É um gateway, não um motor de modelos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não instalou, executou nem mediu o Kong Gateway; tudo vem das páginas e arquivos do próprio projeto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Kong Gateway",
        "content": "**Confira qual versão uma página da documentação descreve antes de segui-la.**",
        "items": [
          "O Ollama é configurado de outro jeito: o [esquema](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua) aberto não tem provedor ollama; use llama2 com `llama2_format: ollama` e `upstream_url`.",
          "Kong Manager: a [configuração padrão](https://github.com/Kong/kong/blob/master/kong.conf.default) publica a interface de administração em todas as interfaces (portas 8002 e 8445); restrinja em redes compartilhadas. A API de administração fica em localhost por padrão.",
          "Relatórios de uso: `anonymous_reports` vem ligado no mesmo arquivo; desligue se não quiser.",
          "Registros: o proxy de IA pode gravar pedidos e respostas, que podem conter dados pessoais.",
          "Roteamento avançado de IA: a [página do AI Proxy Advanced](https://developer.konghq.com/plugins/ai-proxy-advanced/) exige licença de IA."
        ]
      },
      "overview": {
        "id": "what-is-kong-gateway",
        "title": "O que é o Kong Gateway?",
        "content": [
          "**O Kong Gateway é mantido pela Kong Inc. sob Apache 2.0.** Plugins adicionam autenticação, limite de requisições e transformações; os de IA abertos cobrem encaminhamento, modelos e decoração de prompts, um filtro de prompts e transformação de pedidos e respostas."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O ponto de partida usual são os arquivos Docker Compose do projeto.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Docker Compose",
            "Como obter": "`git clone https://github.com/Kong/docker-kong`, depois `cd docker-kong/compose` e `KONG_DATABASE=postgres docker-compose --profile database up`"
          },
          {
            "Opção": "Imagem Docker",
            "Como obter": "Imagem oficial `kong`, tag 3.9.5"
          },
          {
            "Opção": "Sem banco de dados",
            "Como obter": "Um modo sem banco lê um arquivo de configuração declarativo"
          },
          {
            "Opção": "Site",
            "Como obter": "[konghq.com](https://konghq.com)"
          },
          {
            "Opção": "Código",
            "Como obter": "[GitHub](https://github.com/Kong/kong), Apache 2.0"
          }
        ],
        "note": "Por padrão o proxy escuta na porta 8000, a API de administração na 8001 e o Kong Manager na 8002."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Kong Gateway com Ollama",
        "content": [
          "**A ordem segue o modelo Docker Compose e o esquema do plugin.**"
        ],
        "numberedItems": [
          "Clone `https://github.com/Kong/docker-kong` e entre na pasta `compose`.",
          "Inicie com `docker compose up -d` (sem banco de dados) ou `KONG_DATABASE=postgres docker compose --profile database up -d`.",
          "Crie um serviço e uma rota; sem banco de dados eles ficam em `config/kong.yaml`.",
          "Ative o plugin `ai-proxy` na rota: `route_type: llm/v1/chat`, provedor `llama2`, `llama2_format: ollama`.",
          "Defina `upstream_url` com o endereço de chat do Ollama, com porta e caminho, por exemplo `http://<host>:11434/api/chat`.",
          "Envie um pedido de teste à rota na porta 8000."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "O [guia de dimensionamento](https://developer.konghq.com/gateway/resource-sizing-guidelines/) da Kong não define requisitos mínimos.",
          "Para desenvolvimento, sugere 1–2 núcleos e 2–4 GB de RAM, e cerca de 500 MB por processo worker.",
          "O servidor de modelos precisa de memória própria e, para modelos grandes, de placa de vídeo."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "columns": [
          "Seu servidor de modelos",
          "Configuração do AI Proxy"
        ],
        "rows": [
          {
            "Seu servidor de modelos": "Ollama",
            "Configuração do AI Proxy": "Provedor `llama2`, `llama2_format: ollama`"
          },
          {
            "Seu servidor de modelos": "Outro servidor próprio com API no estilo OpenAI",
            "Configuração do AI Proxy": "Provedor `llama2`, `llama2_format: openai`"
          },
          {
            "Seu servidor de modelos": "Modelo Mistral hospedado por você",
            "Configuração do AI Proxy": "Provedor `mistral`, `mistral_format: ollama` ou `openai`"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": [
          "**Principais recursos segundo o projeto.**"
        ],
        "items": [
          "**Proxy de IA** para OpenAI, Azure, Anthropic, Cohere, Mistral, formato Llama 2, Gemini, Bedrock e Hugging Face.",
          "**Ferramentas de prompt:** modelos, decoradores e um filtro por padrões.",
          "**Plugins gerais** de autenticação e limite de requisições.",
          "**Opções pagas:** Kong Konnect e Gateway Enterprise; veja a [página de preços](https://konghq.com/pricing)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Um endereço para vários aplicativos.** Suas ferramentas apontam para o Kong e você troca o servidor por trás sem reconfigurar cada uma.",
          "**Controle de acesso.** Coloque na rota um plugin de autenticação e um de limite de requisições antes de compartilhar um modelo.",
          "**Configuração em arquivo.** Versione o `kong.yaml` para recriar o gateway."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Procurar um provedor chamado `ollama`.** O esquema aberto não tem; use `llama2` com `llama2_format: ollama`.",
          "**Omitir porta ou caminho em `upstream_url`.** Um [relato de usuário](https://github.com/Kong/kong/issues/12869) descreve então “An unexpected error occurred”. O relato está encerrado.",
          "**Seguir a documentação de uma versão mais nova.** Confira se a página vale para a sua versão aberta."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Para onde vão seus dados",
        "content": [
          "**O tráfego vai para onde você apontar.** Com um destino na sua rede, os prompts ficam ali; um provedor na nuvem recebe o que você encaminhar.",
          "Revise os ajustes de relatórios e registros acima antes de enviar textos sensíveis."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas e concorrentes",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[LiteLLM](/pt/power-local-llm/litellm-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito e pago / MIT",
            "Principal diferença": "Gateway feito para APIs de modelos, com controle de custos"
          },
          {
            "Ferramenta": "[Bifrost](/pt/power-local-llm/bifrost-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Gratuito e pago / Apache-2.0",
            "Principal diferença": "Gateway compatível com OpenAI para nuvem e local"
          },
          {
            "Ferramenta": "[Higress](/pt/power-local-llm/higress-review)",
            "Plataformas": "Linux, Mac, servidor",
            "Preço / licença": "Gratuito / Apache-2.0",
            "Principal diferença": "Gateway de IA e API sobre Istio e Envoy"
          }
        ],
        "note": "Confira os termos atuais na página de cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de banco de dados?",
            "a": "Não. O Kong também roda sem, a partir de um arquivo declarativo; o exemplo do Compose com perfil de banco usa Postgres."
          },
          {
            "q": "O Kong Gateway é gratuito?",
            "a": "A versão de código aberto é gratuita sob Apache 2.0. Enterprise e Konnect são ofertas comerciais."
          },
          {
            "q": "Precisa de placa de vídeo?",
            "a": "Nenhum modelo roda dentro do Kong, então não. O servidor de modelos conectado precisa."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Kong serve a equipes que já administram APIs com ele e querem colocar modelos locais sob as mesmas regras. Para um ambiente novo que só precise rotear modelos, um gateway específico tende a ser mais simples. Em qualquer caso, leia a documentação da versão instalada."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site da Kong](https://konghq.com)",
          "[Versão 3.9.5](https://github.com/Kong/kong/releases/tag/3.9.5)",
          "[Política de suporte de versões](https://developer.konghq.com/gateway/version-support-policy/)",
          "[Esquema do proxy de IA no código](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua)",
          "[Documentação do AI Proxy Advanced](https://developer.konghq.com/plugins/ai-proxy-advanced/)",
          "[Arquivo de configuração padrão](https://github.com/Kong/kong/blob/master/kong.conf.default)",
          "[Guia de dimensionamento](https://developer.konghq.com/gateway/resource-sizing-guidelines/)",
          "[Modelo Docker Compose](https://github.com/Kong/docker-kong/tree/master/compose)",
          "[Issue 12869](https://github.com/Kong/kong/issues/12869)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[LiteLLM: Análise](/pt/power-local-llm/litellm-review) — um gateway voltado a APIs de modelos.",
          "[Bifrost: Análise](/pt/power-local-llm/bifrost-review) — roteamento compatível com OpenAI, local e nuvem.",
          "[Higress: Análise](/pt/power-local-llm/higress-review) — um gateway de IA sobre Envoy.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Kong Gatewayレビュー：ローカルLLMを1つのAPIに",
    "seoTitle": "Kong Gatewayレビュー：ローカルLLMを1つのAPIに",
    "intro": "Kong Gatewayは、言語モデル向けのプラグインも備えたAPIゲートウェイです。最新のオープンソース版3.9.5は2026年11月19日に公開されました。一方、Kongの[サポート方針](https://developer.konghq.com/gateway/version-support-policy/)には2026年12月21日に初公開されたEnterprise 3.17が載っています。本記事は[リポジトリ](https://github.com/Kong/kong)とKongのドキュメントに基づきます。",
    "metaDescription": "Kong GatewayはApache 2.0のAPIゲートウェイで、Ollamaサーバーの前に1つのAPIを置けます。認証やレート制限のプラグインも併用できます。設定手順と注意点を解説します。",
    "twitterDescription": "Kong GatewayはApache 2.0のAPIゲートウェイで、Ollamaサーバーの前に1つのAPIを置けます。認証やレート制限のプラグインも併用できます。設定手順と注意点を解説します。",
    "audience": "ローカルとクラウドのモデルの前にゲートウェイを置きたい開発者や基盤チームで、無料版の範囲を知りたい方向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kong gateway ai",
    "targetKeywords": [
      "kong gateway ai",
      "kong ai gateway ollama",
      "kong gateway レビュー",
      "kong gateway オープンソース",
      "kong ai-proxy ローカルllm",
      "kong gateway docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux"
    ],
    "leadAnswerBlock": "**Kong GatewayはApache 2.0のゲートウェイで、自前のモデルサーバーの前に1つのAPIを置けます。AI ProxyプラグインがOllamaへチャット要求を中継します。** **モデルは実行せず、現行のドキュメントには新しい版や有料版の機能も含まれます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Kong GatewayはOllamaに振り分けられますか。",
        "answer": "できます。オープンソース版ではai-proxyプラグインのllama2プロバイダーで形式をollamaにし、接続先アドレスを指定します。",
        "bullets": [
          "中核はApache 2.0のオープンソースです。",
          "Linuxで動き、Dockerがよく使われます。",
          "複数モデルの負荷分散にはAIライセンスが必要です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "すぐわかる回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Kong Gatewayを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Kong Gatewayとは",
        "anchor": "what-is-kong-gateway"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Kong GatewayをOllamaと設定する手順",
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
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "活用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの送信先",
        "anchor": "privacy"
      },
      {
        "label": "代替ツールと比較対象",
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
            "text": "Kong Gatewayは、アプリと呼び出し先（モデルサーバーを含む）の間に置くAPIゲートウェイです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリはKongに話しかけ、Kongがルールを適用してOllamaやクラウドモデルへ渡します。"
          }
        ],
        "items": [
          "保守状況：2026年11月19日のオープンソース版3.9.5。",
          "掲載中の最新Enterprise版は3.17。",
          "ローカルモデルはai-proxyプラグイン経由。",
          "ゲートウェイであり、モデル実行環境ではありません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはKong Gatewayをインストール、実行、測定していません。内容はすべてプロジェクト自身のページとファイルに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Kong Gatewayを導入する前に",
        "content": "**ドキュメントに従う前に、そのページがどの版の説明かを確認してください。**",
        "items": [
          "Ollamaの設定は異なります。オープンソース版の[スキーマ](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua)にollamaというプロバイダーはないため、llama2に`llama2_format: ollama`と`upstream_url`を指定します。",
          "Kong Manager：[既定の設定](https://github.com/Kong/kong/blob/master/kong.conf.default)では管理画面が全インターフェース（ポート8002と8445）に公開されます。共有ネットワークでは制限してください。管理APIの既定はlocalhostです。",
          "利用状況の送信：同じファイルで`anonymous_reports`は既定で有効です。不要なら無効にしてください。",
          "ログ：AIプロキシは要求と応答を記録する設定ができ、個人情報が含まれる可能性があります。",
          "高度なAIルーティング：[AI Proxy Advancedのページ](https://developer.konghq.com/plugins/ai-proxy-advanced/)によるとAIライセンスが必要です。"
        ]
      },
      "overview": {
        "id": "what-is-kong-gateway",
        "title": "Kong Gatewayとは",
        "content": [
          "**Kong GatewayはKong Inc.が保守し、Apache 2.0で公開されています。** プラグインで認証、流量制限、変換を追加できます。オープンソースのAIプラグインは中継、プロンプトのテンプレートと装飾、プロンプトガード、要求と応答の変換を扱います。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**通常はプロジェクトのDocker Composeファイルから始めます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Docker Compose",
            "入手方法": "`git clone https://github.com/Kong/docker-kong`の後、`cd docker-kong/compose`と`KONG_DATABASE=postgres docker-compose --profile database up`"
          },
          {
            "項目": "Dockerイメージ",
            "入手方法": "公式イメージ`kong`、タグ3.9.5"
          },
          {
            "項目": "データベースなし",
            "入手方法": "DBレスモードは宣言型の設定ファイルを読み込みます"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[konghq.com](https://konghq.com)"
          },
          {
            "項目": "ソース",
            "入手方法": "[GitHub](https://github.com/Kong/kong)、Apache 2.0"
          }
        ],
        "note": "既定ではプロキシが8000番、管理APIが8001番、Kong Managerが8002番で待ち受けます。"
      },
      "setup": {
        "id": "setup",
        "title": "Kong GatewayをOllamaと設定する手順",
        "content": [
          "**Docker Composeのひな形とプラグインのスキーマに沿った順番です。**"
        ],
        "numberedItems": [
          "`https://github.com/Kong/docker-kong`をクローンし、`compose`フォルダーに移動します。",
          "`docker compose up -d`（データベースなし）か`KONG_DATABASE=postgres docker compose --profile database up -d`で起動します。",
          "サービスとルートを作成します。データベースなしの場合は`config/kong.yaml`に書きます。",
          "ルートで`ai-proxy`プラグインを有効にします：`route_type: llm/v1/chat`、プロバイダー`llama2`、`llama2_format: ollama`。",
          "`upstream_url`にポートとパスを含むOllamaのチャット用アドレス（例：`http://<host>:11434/api/chat`）を指定します。",
          "ポート8000のルートへテスト要求を送ります。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "Kongの[サイジング指針](https://developer.konghq.com/gateway/resource-sizing-guidelines/)は最低要件を定めていません。",
          "開発用の目安は1〜2コアとRAM 2〜4 GB、ワーカープロセスあたり約500 MBです。",
          "モデルサーバーには別途メモリが必要で、大きなモデルにはGPUも必要です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "columns": [
          "モデルサーバー",
          "AI Proxyの設定"
        ],
        "rows": [
          {
            "モデルサーバー": "Ollama",
            "AI Proxyの設定": "プロバイダー`llama2`、`llama2_format: ollama`"
          },
          {
            "モデルサーバー": "OpenAI形式APIを持つその他の自前サーバー",
            "AI Proxyの設定": "プロバイダー`llama2`、`llama2_format: openai`"
          },
          {
            "モデルサーバー": "自分でホストするMistralモデル",
            "AI Proxyの設定": "プロバイダー`mistral`、`mistral_format: ollama`または`openai`"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": [
          "**プロジェクトが説明する主な機能です。**"
        ],
        "items": [
          "**AIプロキシ**はOpenAI、Azure、Anthropic、Cohere、Mistral、Llama 2形式、Gemini、Bedrock、Hugging Faceに対応します。",
          "**プロンプト機能：** テンプレート、装飾、パターン型のガード。",
          "**汎用プラグイン**で認証や流量制限ができます。",
          "**有料版：** Kong KonnectとGateway Enterprise。[料金ページ](https://konghq.com/pricing)を参照してください。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "活用例",
        "items": [
          "**複数アプリを1つの宛先に。** 各ツールはKongを指し、背後のモデルサーバーはアプリを再設定せずに切り替えられます。",
          "**アクセス制御。** チームで共有する前に、同じルートに認証とレート制限のプラグインを追加します。",
          "**設定をファイルで管理。** `kong.yaml`をバージョン管理すればゲートウェイを再構築できます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**`ollama`というプロバイダーを探す。** オープンソース版のスキーマにはありません。`llama2`と`llama2_format: ollama`を使います。",
          "**`upstream_url`でポートやパスを省く。** その場合に「An unexpected error occurred」が出たという[利用者の報告](https://github.com/Kong/kong/issues/12869)があります。この報告はクローズ済みです。",
          "**新しい版のドキュメントに従う。** 使っているオープンソース版に当てはまるか確認してください。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの送信先",
        "content": [
          "**通信は指定した先へ送られます。** 内部ネットワークのサーバーを指定すればプロンプトはそこに留まり、クラウド提供元には転送した内容が渡ります。",
          "機密文を送る前に、上記の送信とログの設定を確認してください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "代替ツールと比較対象",
        "columns": [
          "ツール",
          "対応環境",
          "価格・ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料と有料／MIT",
            "主な違い": "モデルAPI向けゲートウェイ。費用追跡あり"
          },
          {
            "ツール": "[Bifrost](/ja/power-local-llm/bifrost-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格・ライセンス": "無料と有料／Apache-2.0",
            "主な違い": "クラウドとローカル向けのOpenAI互換ゲートウェイ"
          },
          {
            "ツール": "[Higress](/ja/power-local-llm/higress-review)",
            "対応環境": "Linux、Mac、サーバー",
            "価格・ライセンス": "無料／Apache-2.0",
            "主な違い": "IstioとEnvoyを基盤にしたAI・APIゲートウェイ"
          }
        ],
        "note": "最新の条件は各プロジェクトのページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "データベースは必要ですか。",
            "a": "不要です。宣言型ファイルだけでも動きます。データベースプロファイルを使うCompose例ではPostgresを使います。"
          },
          {
            "q": "Kong Gatewayは無料ですか。",
            "a": "オープンソース版はApache 2.0で無料です。EnterpriseとKonnectは商用サービスです。"
          },
          {
            "q": "GPUは必要ですか。",
            "a": "Kong内ではモデルが動かないので不要です。接続するモデルサーバー側には必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "すでにKongでAPIを管理し、ローカルモデルも同じルールの下に置きたいチームに向きます。モデルの振り分けだけが目的の新規構成なら、専用ゲートウェイの方が簡単でしょう。いずれの場合も、導入する版のドキュメントを読んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Kong公式サイト](https://konghq.com)",
          "[リリース3.9.5](https://github.com/Kong/kong/releases/tag/3.9.5)",
          "[バージョンサポート方針](https://developer.konghq.com/gateway/version-support-policy/)",
          "[ソース内のAIプロキシのスキーマ](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua)",
          "[AI Proxy Advancedのドキュメント](https://developer.konghq.com/plugins/ai-proxy-advanced/)",
          "[既定の設定ファイル](https://github.com/Kong/kong/blob/master/kong.conf.default)",
          "[サイジング指針](https://developer.konghq.com/gateway/resource-sizing-guidelines/)",
          "[Docker Composeのひな形](https://github.com/Kong/docker-kong/tree/master/compose)",
          "[Issue 12869](https://github.com/Kong/kong/issues/12869)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[LiteLLM: レビュー](/ja/power-local-llm/litellm-review) — モデルAPIを中心にしたゲートウェイです。",
          "[Bifrost: レビュー](/ja/power-local-llm/bifrost-review) — ローカルとクラウドに対応するOpenAI互換の振り分けです。",
          "[Higress: レビュー](/ja/power-local-llm/higress-review) — Envoy上のAIゲートウェイです。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Kong Gateway 评测：本地模型的统一 API 入口",
    "seoTitle": "Kong Gateway 评测：本地模型的统一 API 入口",
    "intro": "Kong Gateway 是一款 API 网关，也带有处理大模型流量的插件。最新开源版本 3.9.5 发布于2026年11月19日，而 Kong 的[支持政策](https://developer.konghq.com/gateway/version-support-policy/)已列出2026年12月21日首次发布的企业版 3.17。本文依据[代码仓库](https://github.com/Kong/kong)和 Kong 文档。",
    "metaDescription": "Kong Gateway 采用 Apache 2.0 许可，可在 Ollama 服务前放置一个统一的 API，并用与其他 API 相同的认证和限流插件。本文介绍配置步骤、硬件建议和常见错误。",
    "twitterDescription": "Kong Gateway 采用 Apache 2.0 许可，可在 Ollama 服务前放置一个统一的 API，并用与其他 API 相同的认证和限流插件。本文介绍配置步骤、硬件建议和常见错误。",
    "audience": "想在本地和云端模型前放一层网关、并需要了解免费版覆盖范围的开发者和平台团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kong gateway ai",
    "targetKeywords": [
      "kong gateway ai",
      "kong ai gateway ollama",
      "kong gateway 评测",
      "kong gateway 开源",
      "kong ai-proxy 本地大模型",
      "kong gateway docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux"
    ],
    "leadAnswerBlock": "**Kong Gateway 是 Apache 2.0 许可的网关，可在你自己的模型服务前放置一个统一 API：AI Proxy 插件把聊天请求转发给 Ollama。** **它本身不运行模型，而现行文档还介绍了更新版本和付费版的功能。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Kong Gateway 能转发到 Ollama 吗？",
        "answer": "能。开源版用 ai-proxy 插件的 llama2 提供方，格式设为 ollama，并填写你的上游地址。",
        "bullets": [
          "开源核心采用 Apache 2.0。",
          "运行在 Linux 上，常用 Docker。",
          "多模型负载均衡需要 AI 许可。"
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
        "label": "安装 Kong Gateway 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Kong Gateway 是什么？",
        "anchor": "what-is-kong-gateway"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "用 Kong Gateway 接入 Ollama",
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
        "label": "功能",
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
        "label": "数据流向",
        "anchor": "privacy"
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
            "text": "Kong Gateway 是位于应用与其调用服务（包括模型服务）之间的 API 网关。"
          },
          {
            "type": "plain-terms",
            "text": "应用只和 Kong 通信，Kong 按你的规则把请求交给 Ollama 或云端模型。"
          }
        ],
        "items": [
          "维护情况：开源版 3.9.5 发布于2026年11月19日。",
          "文档列出的最新企业版为 3.17。",
          "本地模型通过 ai-proxy 插件接入。",
          "它是网关，不是模型运行环境。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未安装、运行或测试过 Kong Gateway；本文内容均来自项目自身的页面和文件。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Kong Gateway 之前",
        "content": "**照文档操作前，先确认该页面说的是哪个版本。**",
        "items": [
          "Ollama 配置方式不同：开源版[插件结构定义](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua)中没有名为 ollama 的提供方，请用 llama2 并设置 `llama2_format: ollama` 和 `upstream_url`。",
          "Kong Manager：[默认配置](https://github.com/Kong/kong/blob/master/kong.conf.default)让管理界面监听所有网卡（端口 8002 和 8445），在共享网络中应加以限制。管理 API 默认仅限 localhost。",
          "使用情况上报：同一文件中 `anonymous_reports` 默认开启，不需要请关闭。",
          "日志：AI 代理可设置为记录请求和回复，其中可能含个人信息。",
          "高级 AI 路由：[AI Proxy Advanced 页面](https://developer.konghq.com/plugins/ai-proxy-advanced/)注明需要 AI 许可。"
        ]
      },
      "overview": {
        "id": "what-is-kong-gateway",
        "title": "Kong Gateway 是什么？",
        "content": [
          "**Kong Gateway 由 Kong Inc. 维护，采用 Apache 2.0 许可。** 插件可增加身份验证、限流和改写；开源 AI 插件涵盖转发、提示模板与修饰、提示过滤以及请求和响应改写。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**通常从项目提供的 Docker Compose 文件开始。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Docker Compose",
            "获取方式": "`git clone https://github.com/Kong/docker-kong`，然后 `cd docker-kong/compose` 和 `KONG_DATABASE=postgres docker-compose --profile database up`"
          },
          {
            "项目": "Docker 镜像",
            "获取方式": "官方镜像 `kong`，标签 3.9.5"
          },
          {
            "项目": "无数据库",
            "获取方式": "无数据库模式读取声明式配置文件"
          },
          {
            "项目": "官网",
            "获取方式": "[konghq.com](https://konghq.com)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/Kong/kong)，Apache 2.0"
          }
        ],
        "note": "默认代理监听 8000 端口，管理 API 为 8001，Kong Manager 为 8002。"
      },
      "setup": {
        "id": "setup",
        "title": "用 Kong Gateway 接入 Ollama",
        "content": [
          "**步骤顺序依据 Docker Compose 模板和插件结构定义。**"
        ],
        "numberedItems": [
          "克隆 `https://github.com/Kong/docker-kong` 并进入 `compose` 目录。",
          "用 `docker compose up -d`（无数据库）或 `KONG_DATABASE=postgres docker compose --profile database up -d` 启动。",
          "创建服务和路由；无数据库时写在 `config/kong.yaml` 中。",
          "在路由上启用 `ai-proxy` 插件：`route_type: llm/v1/chat`，提供方 `llama2`，`llama2_format: ollama`。",
          "把 `upstream_url` 设为带端口和路径的 Ollama 聊天地址，例如 `http://<host>:11434/api/chat`。",
          "向 8000 端口上的路由发送一条测试请求。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "Kong 的[容量指南](https://developer.konghq.com/gateway/resource-sizing-guidelines/)没有规定最低配置。",
          "开发环境建议 1–2 个 CPU 核心、2–4 GB 内存，每个工作进程约 500 MB。",
          "模型服务需要自己的内存，较大的模型还需要显卡。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "columns": [
          "你的模型服务",
          "AI Proxy 设置"
        ],
        "rows": [
          {
            "你的模型服务": "Ollama",
            "AI Proxy 设置": "提供方 `llama2`，`llama2_format: ollama`"
          },
          {
            "你的模型服务": "其他提供 OpenAI 风格 API 的自建服务",
            "AI Proxy 设置": "提供方 `llama2`，`llama2_format: openai`"
          },
          {
            "你的模型服务": "自行托管的 Mistral 模型",
            "AI Proxy 设置": "提供方 `mistral`，`mistral_format: ollama` 或 `openai`"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": [
          "**项目方介绍的主要功能。**"
        ],
        "items": [
          "**AI 代理**支持 OpenAI、Azure、Anthropic、Cohere、Mistral、Llama 2 格式、Gemini、Bedrock 和 Hugging Face。",
          "**提示工具：**模板、修饰器和基于模式的过滤。",
          "**通用网关插件**提供身份验证和限流。",
          "**付费选项：**Kong Konnect 与 Gateway Enterprise，见[价格页](https://konghq.com/pricing)。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**多个应用共用一个地址。** 各工具指向 Kong，更换后端模型服务时无需逐个修改。",
          "**访问控制。** 团队共享模型前，在同一路由上添加认证和限流插件。",
          "**配置即文件。** 把 `kong.yaml` 纳入版本控制，便于重建网关。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**寻找名为 `ollama` 的提供方。** 开源版结构定义中没有；请用 `llama2` 加 `llama2_format: ollama`。",
          "**`upstream_url` 省略端口或路径。** 有[用户报告](https://github.com/Kong/kong/issues/12869)称此时出现“An unexpected error occurred”。该报告已关闭。",
          "**照搬新版本的文档。** 先确认该页面适用于你运行的开源版本。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向",
        "content": [
          "**流量发往你指定的位置。** 上游在内网时提示内容留在内网；云端提供方会收到你转发的内容。",
          "发送敏感文本前，请检查上述上报和日志设置。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具与替代方案",
        "columns": [
          "工具",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费与付费／MIT",
            "主要区别": "面向模型 API 的网关，带成本跟踪"
          },
          {
            "工具": "[Bifrost](/zh/power-local-llm/bifrost-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费与付费／Apache-2.0",
            "主要区别": "兼容 OpenAI 的网关，支持云端和本地"
          },
          {
            "工具": "[Higress](/zh/power-local-llm/higress-review)",
            "平台": "Linux、Mac、服务器",
            "价格 / 许可": "免费／Apache-2.0",
            "主要区别": "基于 Istio 和 Envoy 的 AI 与 API 网关"
          }
        ],
        "note": "请在各项目页面核实当前条款。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要数据库吗？",
            "a": "不需要。Kong 也能只凭声明式文件运行；带数据库配置的 Compose 示例使用 Postgres。"
          },
          {
            "q": "Kong Gateway 免费吗？",
            "a": "开源版在 Apache 2.0 下免费。Enterprise 和 Konnect 是商业产品。"
          },
          {
            "q": "需要显卡吗？",
            "a": "Kong 内部不运行模型，所以不需要；接入的模型服务器需要。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "已经用 Kong 管理 API、又想让本地模型遵守同一套规则的团队适合用它。如果新环境只需要模型路由，专用网关大概更简单。无论如何，请阅读所安装版本的文档。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Kong 官网](https://konghq.com)",
          "[版本 3.9.5](https://github.com/Kong/kong/releases/tag/3.9.5)",
          "[版本支持政策](https://developer.konghq.com/gateway/version-support-policy/)",
          "[源码中的 AI 代理结构定义](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua)",
          "[AI Proxy Advanced 文档](https://developer.konghq.com/plugins/ai-proxy-advanced/)",
          "[默认配置文件](https://github.com/Kong/kong/blob/master/kong.conf.default)",
          "[容量指南](https://developer.konghq.com/gateway/resource-sizing-guidelines/)",
          "[Docker Compose 模板](https://github.com/Kong/docker-kong/tree/master/compose)",
          "[Issue 12869](https://github.com/Kong/kong/issues/12869)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[LiteLLM: 评测](/zh/power-local-llm/litellm-review) — 围绕模型 API 打造的网关。",
          "[Bifrost: 评测](/zh/power-local-llm/bifrost-review) — 兼容 OpenAI 的本地与云端路由。",
          "[Higress: 评测](/zh/power-local-llm/higress-review) — 基于 Envoy 的 AI 网关。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة Kong Gateway: واجهة واحدة لنماذجك المحلية",
    "seoTitle": "مراجعة Kong Gateway: واجهة واحدة لنماذجك المحلية",
    "intro": "Kong Gateway بوابة واجهات برمجية فيها إضافات لحركة النماذج اللغوية. صدر أحدث إصدار مفتوح المصدر 3.9.5 في 19 نوفمبر 2026، بينما تدرج [سياسة الدعم](https://developer.konghq.com/gateway/version-support-policy/) لدى Kong النسخة المؤسسية 3.17 التي صدرت أول مرة في 21 ديسمبر 2026. تستند هذه المراجعة إلى [المستودع](https://github.com/Kong/kong) وتوثيق Kong.",
    "metaDescription": "يضع Kong Gateway واجهة واحدة برخصة Apache 2.0 أمام خادم Ollama لديك، مع إضافات المفاتيح وتحديد المعدل نفسها. خطوات الإعداد والأخطاء الشائعة.",
    "twitterDescription": "يضع Kong Gateway واجهة واحدة برخصة Apache 2.0 أمام خادم Ollama لديك، مع إضافات المفاتيح وتحديد المعدل نفسها. خطوات الإعداد والأخطاء الشائعة.",
    "audience": "المطورون وفرق المنصات الذين يريدون بوابة أمام النماذج المحلية والسحابية ويحتاجون إلى معرفة ما تغطيه النسخة المجانية.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kong gateway ذكاء اصطناعي",
    "targetKeywords": [
      "kong gateway ذكاء اصطناعي",
      "kong ai gateway ollama",
      "مراجعة kong gateway",
      "kong gateway مفتوح المصدر",
      "kong ai-proxy نموذج محلي",
      "kong gateway docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux"
    ],
    "leadAnswerBlock": "**Kong Gateway بوابة برخصة Apache 2.0 تستطيع وضع واجهة واحدة أمام خادم نماذجك: تمرّر إضافة AI Proxy طلبات المحادثة إلى Ollama.** **وهي لا تشغّل النماذج، كما يصف التوثيق الحالي ميزات من إصدارات أحدث ومدفوعة.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن لـ Kong Gateway التوجيه إلى Ollama؟",
        "answer": "نعم. في النسخة المفتوحة تفعل ذلك إضافة ai-proxy عبر المزوّد llama2 بصيغة ollama وعنوان خادمك.",
        "bullets": [
          "نواة مفتوحة المصدر برخصة Apache 2.0.",
          "تعمل على Linux وغالبًا عبر Docker.",
          "موازنة الحمل بين النماذج تحتاج رخصة ذكاء اصطناعي."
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
        "label": "قبل تثبيت Kong Gateway",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Kong Gateway؟",
        "anchor": "what-is-kong-gateway"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد Kong Gateway مع Ollama",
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
        "label": "المزايا",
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
        "label": "أين تذهب بياناتك",
        "anchor": "privacy"
      },
      {
        "label": "البدائل والمنافسون",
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
            "text": "Kong Gateway بوابة واجهات برمجية تقع بين التطبيقات والخدمات التي تستدعيها ومنها خوادم النماذج."
          },
          {
            "type": "plain-terms",
            "text": "يخاطب تطبيقك Kong فيمرّر الطلب إلى Ollama أو إلى نموذج سحابي وفق قواعدك."
          }
        ],
        "items": [
          "الصيانة: الإصدار المفتوح 3.9.5 بتاريخ 19 نوفمبر 2026.",
          "أحدث إصدار مؤسسي مدرج: 3.17.",
          "النماذج المحلية عبر إضافة ai-proxy.",
          "هو بوابة وليس محرك نماذج."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تقم PromptQuorum بتثبيت Kong Gateway أو تشغيله أو قياسه؛ كل ما هنا مأخوذ من صفحات المشروع وملفاته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Kong Gateway",
        "content": "**تحقق من الإصدار الذي تصفه صفحة التوثيق قبل اتباعها.**",
        "items": [
          "إعداد Ollama مختلف: لا يوجد في [مخطط الإضافة](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua) المفتوح مزوّد باسم ollama؛ استخدم llama2 مع `llama2_format: ollama` و`upstream_url`.",
          "Kong Manager: تُظهر [الإعدادات الافتراضية](https://github.com/Kong/kong/blob/master/kong.conf.default) واجهة الإدارة على كل الواجهات الشبكية (المنفذان 8002 و8445)؛ قيّدها في الشبكات المشتركة. أما واجهة الإدارة البرمجية فافتراضها localhost.",
          "تقارير الاستخدام: الخيار `anonymous_reports` مفعّل افتراضيًا في الملف نفسه؛ عطّله إن لم ترغب.",
          "السجلات: يمكن ضبط وكيل الذكاء الاصطناعي لتسجيل الطلبات والردود وقد تحتوي بيانات شخصية.",
          "التوجيه المتقدم: تذكر [صفحة AI Proxy Advanced](https://developer.konghq.com/plugins/ai-proxy-advanced/) أنه يحتاج رخصة ذكاء اصطناعي."
        ]
      },
      "overview": {
        "id": "what-is-kong-gateway",
        "title": "ما هو Kong Gateway؟",
        "content": [
          "**تصون شركة Kong Inc. بوابة Kong Gateway برخصة Apache 2.0.** تضيف الإضافات المصادقة وتحديد المعدل والتحويلات؛ وتغطي إضافات الذكاء الاصطناعي المفتوحة التمرير وقوالب الأوامر وتزيينها ومرشّح الأوامر وتحويل الطلبات والردود."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول عليه",
        "content": [
          "**نقطة البداية المعتادة هي ملفات Docker Compose الخاصة بالمشروع.**"
        ],
        "columns": [
          "الخيار",
          "كيف تحصل عليه"
        ],
        "rows": [
          {
            "الخيار": "Docker Compose",
            "كيف تحصل عليه": "`git clone https://github.com/Kong/docker-kong` ثم `cd docker-kong/compose` ثم `KONG_DATABASE=postgres docker-compose --profile database up`"
          },
          {
            "الخيار": "صورة Docker",
            "كيف تحصل عليه": "الصورة الرسمية `kong` بالوسم 3.9.5"
          },
          {
            "الخيار": "دون قاعدة بيانات",
            "كيف تحصل عليه": "وضع بلا قاعدة يقرأ ملف إعداد تعريفيًا"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[konghq.com](https://konghq.com)"
          },
          {
            "الخيار": "المصدر",
            "كيف تحصل عليه": "[GitHub](https://github.com/Kong/kong)، Apache 2.0"
          }
        ],
        "note": "افتراضيًا يستمع الوكيل على المنفذ 8000 وواجهة الإدارة على 8001 وKong Manager على 8002."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Kong Gateway مع Ollama",
        "content": [
          "**يتبع الترتيب قالب Docker Compose ومخطط الإضافة.**"
        ],
        "numberedItems": [
          "انسخ `https://github.com/Kong/docker-kong` وادخل مجلد `compose`.",
          "شغّله بالأمر `docker compose up -d` (دون قاعدة بيانات) أو `KONG_DATABASE=postgres docker compose --profile database up -d`.",
          "أنشئ خدمة ومسارًا؛ دون قاعدة بيانات تُكتب في `config/kong.yaml`.",
          "فعّل إضافة `ai-proxy` على المسار: `route_type: llm/v1/chat` والمزوّد `llama2` و`llama2_format: ollama`.",
          "اضبط `upstream_url` على عنوان محادثة Ollama مع المنفذ والمسار، مثل `http://<host>:11434/api/chat`.",
          "أرسل طلبًا تجريبيًا إلى المسار على المنفذ 8000."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "لا يحدد [دليل تقدير الموارد](https://developer.konghq.com/gateway/resource-sizing-guidelines/) من Kong حدًا أدنى.",
          "للتطوير يقترح نواة إلى نواتين وذاكرة 2–4 GB، ونحو 500 MB لكل عملية worker.",
          "يحتاج خادم النماذج إلى ذاكرته الخاصة، وإلى بطاقة رسوميات للنماذج الأكبر."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "columns": [
          "خادم النماذج لديك",
          "إعداد AI Proxy"
        ],
        "rows": [
          {
            "خادم النماذج لديك": "Ollama",
            "إعداد AI Proxy": "المزوّد `llama2` مع `llama2_format: ollama`"
          },
          {
            "خادم النماذج لديك": "خادم ذاتي آخر بواجهة على نمط OpenAI",
            "إعداد AI Proxy": "المزوّد `llama2` مع `llama2_format: openai`"
          },
          {
            "خادم النماذج لديك": "نموذج Mistral تستضيفه بنفسك",
            "إعداد AI Proxy": "المزوّد `mistral` مع `mistral_format: ollama` أو `openai`"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "المزايا",
        "content": [
          "**أبرز الميزات بحسب المشروع.**"
        ],
        "items": [
          "**وكيل ذكاء اصطناعي** لكل من OpenAI وAzure وAnthropic وCohere وMistral وصيغة Llama 2 وGemini وBedrock وHugging Face.",
          "**أدوات الأوامر:** قوالب ومزيّنات ومرشّح يعتمد على الأنماط.",
          "**إضافات عامة** للمصادقة وتحديد المعدل.",
          "**خيارات مدفوعة:** Kong Konnect وGateway Enterprise؛ راجع [صفحة الأسعار](https://konghq.com/pricing)."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**عنوان واحد لعدة تطبيقات.** توجَّه أدواتك إلى Kong وتبدّل الخادم خلفه دون إعادة ضبط كل تطبيق.",
          "**التحكم في الوصول.** أضف إلى المسار إضافة مصادقة وأخرى لتحديد المعدل قبل مشاركة نموذج مع فريق.",
          "**الإعداد في ملف.** ضع `kong.yaml` تحت إدارة الإصدارات لإعادة بناء البوابة."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**البحث عن مزوّد باسم `ollama`.** مخطط النسخة المفتوحة لا يتضمنه؛ استخدم `llama2` مع `llama2_format: ollama`.",
          "**إغفال المنفذ أو المسار في `upstream_url`.** يصف [بلاغ مستخدم](https://github.com/Kong/kong/issues/12869) ظهور «An unexpected error occurred» حينها. وقد أُغلق هذا البلاغ.",
          "**اتباع توثيق إصدار أحدث.** تأكد من أن الصفحة تنطبق على نسختك المفتوحة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "أين تذهب بياناتك",
        "content": [
          "**تذهب الحركة حيث توجّهها.** مع خادم داخل شبكتك تبقى الأوامر فيها، ويتلقى المزوّد السحابي ما تمرره.",
          "راجع إعدادات التقارير والسجلات أعلاه قبل إرسال نصوص حساسة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "البدائل والمنافسون",
        "columns": [
          "الأداة",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "الأداة": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني ومدفوع / MIT",
            "الفرق الأساسي": "بوابة مبنية لواجهات النماذج مع تتبع التكلفة"
          },
          {
            "الأداة": "[Bifrost](/ar/power-local-llm/bifrost-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني ومدفوع / Apache-2.0",
            "الفرق الأساسي": "بوابة متوافقة مع OpenAI للسحابي والمحلي"
          },
          {
            "الأداة": "[Higress](/ar/power-local-llm/higress-review)",
            "المنصات": "Linux وMac وخادم",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفرق الأساسي": "بوابة ذكاء اصطناعي وواجهات مبنية على Istio وEnvoy"
          }
        ],
        "note": "تحقق من الشروط الحالية في صفحة كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "أسئلة شائعة",
        "faqs": [
          {
            "q": "هل أحتاج قاعدة بيانات؟",
            "a": "لا. يعمل Kong أيضًا من دونها بملف تعريفي؛ أما مثال Compose بملف قاعدة البيانات فيستخدم Postgres."
          },
          {
            "q": "هل Kong Gateway مجاني؟",
            "a": "النسخة مفتوحة المصدر مجانية برخصة Apache 2.0. أما Enterprise وKonnect فعروض تجارية."
          },
          {
            "q": "هل يحتاج بطاقة رسوميات؟",
            "a": "لا يعمل أي نموذج داخل Kong، فلا. أما خادم النماذج الموصول فيحتاجها."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Kong الفرق التي تدير واجهاتها به أصلًا وتريد وضع النماذج المحلية خلف القواعد نفسها. أما الإعداد الجديد الذي لا يحتاج سوى توجيه النماذج فالبوابة المتخصصة غالبًا أبسط. وفي الحالين اقرأ توثيق الإصدار الذي تثبّته."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Kong](https://konghq.com)",
          "[الإصدار 3.9.5](https://github.com/Kong/kong/releases/tag/3.9.5)",
          "[سياسة دعم الإصدارات](https://developer.konghq.com/gateway/version-support-policy/)",
          "[مخطط وكيل الذكاء الاصطناعي في الشيفرة](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua)",
          "[توثيق AI Proxy Advanced](https://developer.konghq.com/plugins/ai-proxy-advanced/)",
          "[ملف الإعداد الافتراضي](https://github.com/Kong/kong/blob/master/kong.conf.default)",
          "[دليل تقدير الموارد](https://developer.konghq.com/gateway/resource-sizing-guidelines/)",
          "[قالب Docker Compose](https://github.com/Kong/docker-kong/tree/master/compose)",
          "[Issue 12869](https://github.com/Kong/kong/issues/12869)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[LiteLLM: مراجعة](/ar/power-local-llm/litellm-review) — بوابة محورها واجهات النماذج.",
          "[Bifrost: مراجعة](/ar/power-local-llm/bifrost-review) — توجيه متوافق مع OpenAI للمحلي والسحابي.",
          "[Higress: مراجعة](/ar/power-local-llm/higress-review) — بوابة ذكاء اصطناعي على Envoy.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Local AI Agents & Tool Use",
    "title": "Kong Gateway 리뷰: 로컬 모델을 위한 단일 API",
    "seoTitle": "Kong Gateway 리뷰: 로컬 모델을 위한 단일 API",
    "intro": "Kong Gateway는 언어 모델 트래픽용 플러그인도 갖춘 API 게이트웨이입니다. 최신 오픈소스 버전 3.9.5는 2026년 11월 19일에 공개되었고, Kong의 [지원 정책](https://developer.konghq.com/gateway/version-support-policy/)에는 2026년 12월 21일 처음 출시된 엔터프라이즈 3.17이 올라 있습니다. 이 글은 [저장소](https://github.com/Kong/kong)와 Kong 문서를 바탕으로 합니다.",
    "metaDescription": "Kong Gateway는 Apache 2.0 게이트웨이로, Ollama 앞에 하나의 API를 두고 인증·속도 제한 플러그인을 씁니다. 설정과 자주 하는 실수를 정리했습니다.",
    "twitterDescription": "Kong Gateway는 Apache 2.0 게이트웨이로, Ollama 앞에 하나의 API를 두고 인증·속도 제한 플러그인을 씁니다. 설정과 자주 하는 실수를 정리했습니다.",
    "audience": "로컬 및 클라우드 모델 앞에 게이트웨이를 두려 하며 무료 버전의 범위를 알아야 하는 개발자와 플랫폼 팀을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kong gateway ai",
    "targetKeywords": [
      "kong gateway ai",
      "kong ai gateway ollama",
      "kong gateway 리뷰",
      "kong gateway 오픈소스",
      "kong ai-proxy 로컬 llm",
      "kong gateway docker"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Linux"
    ],
    "leadAnswerBlock": "**Kong Gateway는 직접 운영하는 모델 서버 앞에 하나의 API를 둘 수 있는 Apache 2.0 게이트웨이이며, AI Proxy 플러그인이 채팅 요청을 Ollama로 전달합니다.** **모델을 실행하지는 않으며, 최신 문서는 더 새롭거나 유료인 버전의 기능도 설명합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Kong Gateway에서 Ollama로 라우팅할 수 있습니까?",
        "answer": "가능합니다. 오픈소스 판에서는 ai-proxy 플러그인의 llama2 제공자에 형식을 ollama로 두고 업스트림 주소를 지정합니다.",
        "bullets": [
          "Apache 2.0 오픈소스 코어.",
          "Linux에서 실행하며 주로 Docker를 씁니다.",
          "모델 간 부하 분산에는 AI 라이선스가 필요합니다."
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
        "label": "Kong Gateway 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "Kong Gateway란 무엇입니까?",
        "anchor": "what-is-kong-gateway"
      },
      {
        "label": "설치 경로",
        "anchor": "get-it"
      },
      {
        "label": "Kong Gateway를 Ollama와 설정하기",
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
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터가 이동하는 곳",
        "anchor": "privacy"
      },
      {
        "label": "대안 및 비교 대상",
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
            "text": "Kong Gateway는 애플리케이션과 모델 서버를 포함한 호출 대상 사이에 두는 API 게이트웨이입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱이 Kong에 요청하면 Kong이 규칙을 적용해 Ollama나 클라우드 모델로 전달합니다."
          }
        ],
        "items": [
          "유지보수: 오픈소스 3.9.5는 2026년 11월 19일 공개.",
          "문서에 올라 있는 최신 엔터프라이즈는 3.17.",
          "로컬 모델은 ai-proxy 플러그인으로 연결합니다.",
          "게이트웨이이며 모델 실행 환경이 아닙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 Kong Gateway을 설치, 실행, 측정하지 않았습니다. 모든 내용은 프로젝트의 페이지와 파일에 근거합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Kong Gateway 설치 전에 확인할 것",
        "content": "**문서를 따라 하기 전에 그 페이지가 어느 버전을 설명하는지 확인하십시오.**",
        "items": [
          "Ollama 설정 방식이 다릅니다. 오픈소스 [플러그인 스키마](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua)에는 ollama라는 제공자가 없으므로 llama2에 `llama2_format: ollama`와 `upstream_url`을 지정합니다.",
          "Kong Manager: [기본 설정](https://github.com/Kong/kong/blob/master/kong.conf.default)은 관리 화면을 모든 인터페이스(8002, 8445 포트)에 엽니다. 공유 네트워크에서는 제한하십시오. 관리 API는 기본이 localhost입니다.",
          "사용 보고: 같은 파일에서 `anonymous_reports`가 기본으로 켜져 있습니다. 원하지 않으면 끄십시오.",
          "로그: AI 프록시는 요청과 응답을 기록하도록 설정할 수 있으며 개인정보가 담길 수 있습니다.",
          "고급 AI 라우팅: [AI Proxy Advanced 페이지](https://developer.konghq.com/plugins/ai-proxy-advanced/)에 따르면 AI 라이선스가 필요합니다."
        ]
      },
      "overview": {
        "id": "what-is-kong-gateway",
        "title": "Kong Gateway란 무엇입니까?",
        "content": [
          "**Kong Gateway는 Kong Inc.가 관리하며 Apache 2.0으로 공개됩니다.** 플러그인으로 인증, 속도 제한, 변환을 더합니다. 오픈소스 AI 플러그인은 전달, 프롬프트 템플릿과 장식, 프롬프트 가드, 요청 및 응답 변환을 다룹니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 경로",
        "content": [
          "**보통 프로젝트의 Docker Compose 파일로 시작합니다.**"
        ],
        "columns": [
          "항목",
          "방법"
        ],
        "rows": [
          {
            "항목": "Docker Compose",
            "방법": "`git clone https://github.com/Kong/docker-kong` 후 `cd docker-kong/compose`, `KONG_DATABASE=postgres docker-compose --profile database up`"
          },
          {
            "항목": "Docker 이미지",
            "방법": "공식 이미지 `kong`, 태그 3.9.5"
          },
          {
            "항목": "데이터베이스 없이",
            "방법": "DB 없는 모드는 선언형 설정 파일을 읽습니다"
          },
          {
            "항목": "웹사이트",
            "방법": "[konghq.com](https://konghq.com)"
          },
          {
            "항목": "소스",
            "방법": "[GitHub](https://github.com/Kong/kong), Apache 2.0"
          }
        ],
        "note": "기본적으로 프록시는 8000, 관리 API는 8001, Kong Manager는 8002 포트를 사용합니다."
      },
      "setup": {
        "id": "setup",
        "title": "Kong Gateway를 Ollama와 설정하기",
        "content": [
          "**Docker Compose 템플릿과 플러그인 스키마를 따른 순서입니다.**"
        ],
        "numberedItems": [
          "`https://github.com/Kong/docker-kong`을 복제하고 `compose` 폴더로 이동합니다.",
          "`docker compose up -d`(데이터베이스 없음) 또는 `KONG_DATABASE=postgres docker compose --profile database up -d`로 실행합니다.",
          "서비스와 라우트를 만듭니다. 데이터베이스가 없으면 `config/kong.yaml`에 작성합니다.",
          "라우트에 `ai-proxy` 플러그인을 켭니다: `route_type: llm/v1/chat`, 공급자 `llama2`, `llama2_format: ollama`.",
          "`upstream_url`에 포트와 경로를 포함한 Ollama 채팅 주소를 넣습니다(예: `http://<host>:11434/api/chat`).",
          "8000 포트의 라우트로 테스트 요청을 보냅니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "Kong의 [용량 산정 안내](https://developer.konghq.com/gateway/resource-sizing-guidelines/)에는 최소 사양이 없습니다.",
          "개발용으로는 CPU 1–2코어와 RAM 2–4 GB, 워커 프로세스당 약 500 MB를 제안합니다.",
          "모델 서버에는 별도의 메모리가 필요하고 큰 모델에는 그래픽 카드가 필요합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "columns": [
          "모델 서버",
          "AI Proxy 설정"
        ],
        "rows": [
          {
            "모델 서버": "Ollama",
            "AI Proxy 설정": "공급자 `llama2`, `llama2_format: ollama`"
          },
          {
            "모델 서버": "OpenAI 방식 API를 쓰는 다른 자체 서버",
            "AI Proxy 설정": "공급자 `llama2`, `llama2_format: openai`"
          },
          {
            "모델 서버": "직접 호스팅하는 Mistral 모델",
            "AI Proxy 설정": "공급자 `mistral`, `mistral_format: ollama` 또는 `openai`"
          }
        ]
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": [
          "**프로젝트가 설명하는 주요 기능입니다.**"
        ],
        "items": [
          "**AI 프록시**는 OpenAI, Azure, Anthropic, Cohere, Mistral, Llama 2 형식, Gemini, Bedrock, Hugging Face를 지원합니다.",
          "**프롬프트 도구:** 템플릿, 장식, 패턴 기반 가드.",
          "**일반 게이트웨이 플러그인**으로 인증과 속도 제한을 처리합니다.",
          "**유료 옵션:** Kong Konnect와 Gateway Enterprise. [요금 페이지](https://konghq.com/pricing)를 참고하십시오."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**여러 앱에 주소 하나.** 도구들은 Kong을 가리키고, 뒤의 모델 서버는 앱을 다시 설정하지 않고 바꿉니다.",
          "**접근 제어.** 팀과 공유하기 전에 같은 라우트에 인증 및 속도 제한 플러그인을 추가합니다.",
          "**파일로 관리하는 설정.** `kong.yaml`을 버전 관리하면 게이트웨이를 다시 만들 수 있습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**`ollama`라는 공급자를 찾기.** 오픈소스 스키마에는 없습니다. `llama2`와 `llama2_format: ollama`를 쓰십시오.",
          "**`upstream_url`에서 포트나 경로를 빼기.** 이 경우 “An unexpected error occurred”가 난다는 [사용자 보고](https://github.com/Kong/kong/issues/12869)가 있습니다. 해당 보고는 종료되었습니다.",
          "**새 버전 문서를 그대로 따르기.** 실행 중인 오픈소스 버전에 해당하는지 확인하십시오."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터가 이동하는 곳",
        "content": [
          "**트래픽은 지정한 곳으로 갑니다.** 업스트림이 내부망이면 프롬프트가 내부에 남고, 클라우드 제공자는 전달한 내용을 받습니다.",
          "민감한 텍스트를 보내기 전에 위의 보고 및 로그 설정을 확인하십시오."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안 및 비교 대상",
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
            "가격 / 라이선스": "무료 및 유료 / MIT",
            "주요 차이": "모델 API용 게이트웨이, 비용 추적 포함"
          },
          {
            "도구": "[Bifrost](/ko/power-local-llm/bifrost-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 및 유료 / Apache-2.0",
            "주요 차이": "클라우드와 로컬용 OpenAI 호환 게이트웨이"
          },
          {
            "도구": "[Higress](/ko/power-local-llm/higress-review)",
            "플랫폼": "Linux, Mac, 서버",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "Istio와 Envoy 기반 AI 및 API 게이트웨이"
          }
        ],
        "note": "최신 조건은 각 프로젝트 페이지에서 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "데이터베이스가 필요합니까?",
            "a": "필요 없습니다. 선언형 파일만으로도 동작합니다. 데이터베이스 프로필을 쓰는 Compose 예시는 Postgres를 사용합니다."
          },
          {
            "q": "Kong Gateway는 무료입니까?",
            "a": "오픈소스 판은 Apache 2.0으로 무료입니다. Enterprise와 Konnect는 상용 서비스입니다."
          },
          {
            "q": "GPU가 필요합니까?",
            "a": "Kong 안에서는 모델이 돌지 않으므로 필요 없습니다. 연결한 모델 서버에는 필요합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "이미 Kong으로 API를 관리하며 로컬 모델도 같은 규칙 아래 두려는 팀에 맞습니다. 모델 라우팅만 필요한 새 환경이라면 전용 게이트웨이가 더 간단할 것입니다. 어느 쪽이든 설치하는 버전의 문서를 읽으십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Kong 웹사이트](https://konghq.com)",
          "[릴리스 3.9.5](https://github.com/Kong/kong/releases/tag/3.9.5)",
          "[버전 지원 정책](https://developer.konghq.com/gateway/version-support-policy/)",
          "[소스의 AI 프록시 스키마](https://github.com/Kong/kong/blob/master/kong/llm/schemas/init.lua)",
          "[AI Proxy Advanced 문서](https://developer.konghq.com/plugins/ai-proxy-advanced/)",
          "[기본 설정 파일](https://github.com/Kong/kong/blob/master/kong.conf.default)",
          "[용량 산정 안내](https://developer.konghq.com/gateway/resource-sizing-guidelines/)",
          "[Docker Compose 템플릿](https://github.com/Kong/docker-kong/tree/master/compose)",
          "[Issue 12869](https://github.com/Kong/kong/issues/12869)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[LiteLLM: 리뷰](/ko/power-local-llm/litellm-review) — 모델 API 중심의 게이트웨이입니다.",
          "[Bifrost: 리뷰](/ko/power-local-llm/bifrost-review) — 로컬과 클라우드를 위한 OpenAI 호환 라우팅입니다.",
          "[Higress: 리뷰](/ko/power-local-llm/higress-review) — Envoy 기반 AI 게이트웨이입니다.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
