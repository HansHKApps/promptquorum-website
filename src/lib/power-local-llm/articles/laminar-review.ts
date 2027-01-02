// Laminar Review: open-source observability for AI agents
// Slug: laminar-review
// Sources (read 2027-01-02, no hands-on testing): laminar.sh (pricing, privacy, terms, self-hosting docs), GitHub repository, releases.
// Fact file: docs/name-search-facts/laminar.md
import { authorPerson } from '@/lib/author'
import { starsFor } from '@/lib/power-local-llm/app-facts'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://laminar.sh",
    "nugget": {
      "angle": "agent traces can be queried with SQL and MCP on your own servers",
      "fact": "The README lists SQL queries over traces and MCP and CLI access for coding agents; the stack runs with Docker Compose.",
      "sourceUrl": "https://github.com/lmnr-ai/lmnr",
      "readDate": "2027-01-02"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/laminar-review-hero-en.webp",
    "title": "Laminar Review: Trace AI Agents on Your Own Servers",
    "seoTitle": "Laminar Review: Trace AI Agents on Your Own Servers",
    "intro": "Laminar is an open-source platform that records what AI agents do, so you can search, query and evaluate their runs. The current version is 0.3.6, released on December 13, 2026. This review rests on the [product site](https://laminar.sh) and the [repository](https://github.com/lmnr-ai/lmnr); PromptQuorum has not installed or run it.",
    "metaDescription": "Laminar traces and evaluates AI agents, with SQL over your traces and MCP access. Apache-2.0, self-hosted with Docker Compose, or a paid cloud.",
    "twitterDescription": "Laminar traces and evaluates AI agents, with SQL over your traces and MCP access. Apache-2.0, self-hosted with Docker Compose, or a paid cloud.",
    "audience": "Developers who want to see and evaluate what their AI agents did.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Laminar Review",
    "targetKeywords": [
      "laminar",
      "laminar review",
      "lmnr",
      "llm observability self-hosted",
      "ai agent tracing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laminar records agent runs as traces you can search, query with SQL and evaluate, on your own Docker host or in its cloud.** The open-source images are Apache-2.0.",
    "quickAnswerTop": {
      "en": {
        "question": "How can you trace AI agents on your own server?",
        "answer": "Clone the repository, start it with Docker Compose and point the SDK at your instance.",
        "bullets": [
          "The dashboard opens at localhost:5667.",
          "AI features need a model provider you configure.",
          "You can query your traces with SQL."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Laminar",
        "anchor": "before-you-install"
      },
      {
        "label": "What Laminar Does",
        "anchor": "what-is-laminar"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Price and Licence",
        "anchor": "price"
      },
      {
        "label": "Privacy and Network Use",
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
            "text": "Laminar is an open-source observability tool for AI agents with tracing, evaluations, dashboards and SQL access."
          },
          {
            "type": "plain-terms",
            "text": "It keeps a log of each step your agent took, so you can find out why it went wrong."
          }
        ],
        "items": [
          "Maker: LMNR AI, Inc., San Francisco.",
          "Version 0.3.6, released December 13, 2026.",
          "Free to self-host; the cloud starts at $0 with paid plans.",
          starsFor('en')('laminar') + " GitHub stars."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the maker’s pages, read on January 2, 2027. PromptQuorum has not installed, run or tested Laminar."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Laminar",
        "content": "**The self-hosted editions differ, and one setting is on by default.**",
        "items": [
          "Self-hosted Laminar sends a heartbeat every 6 hours with row counts, features in use, licence status and up to 20 email domains of users; `LAMINAR_TELEMETRY_DISABLED=true` on the frontend stops it.",
          "The Docker Compose images leave out Signals, the Laminar Agent and alerts, according to the maker’s comparison table.",
          "The Helm chart installs Enterprise Edition images under the Elastic License 2.0, with enterprise features on a 30-day trial.",
          "For production the README recommends the managed platform or the fuller Compose file."
        ],
        "note": "Read on January 2, 2027; PromptQuorum has not installed or tested Laminar."
      },
      "overview": {
        "id": "what-is-laminar",
        "title": "What Laminar Does",
        "content": [
          "**Laminar collects OpenTelemetry traces from agent frameworks and lets you search and evaluate them.**",
          "The README names the Vercel AI SDK, Browser Use, Stagehand, LangChain, OpenAI, Anthropic and Gemini."
        ],
        "items": [
          "**Queries:** SQL over traces, spans, metrics and events.",
          "**Evaluations:** SDK and command line, runnable locally or in CI.",
          "**Agent access:** MCP server and CLI for your coding agent.",
          "**Data:** dashboards, datasets and labelling queues."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Docker Compose for one machine, Helm for clusters, or the hosted service.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Docker Compose",
            "How to get it": "`git clone` + `docker compose up -d`"
          },
          {
            "Option": "Kubernetes",
            "How to get it": "[Helm chart](https://laminar.sh/docs/hosting-options)"
          },
          {
            "Option": "Cloud",
            "How to get it": "[laminar.sh](https://laminar.sh)"
          },
          {
            "Option": "Source",
            "How to get it": "[GitHub](https://github.com/lmnr-ai/lmnr), Apache-2.0"
          },
          {
            "Option": "Website",
            "How to get it": "[laminar.sh](https://laminar.sh)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[laminar.sh/policies/privacy](https://laminar.sh/policies/privacy)"
          }
        ],
        "note": "Point the SDK at ports 8000 and 8001 of your host."
      },
      "price": {
        "id": "price",
        "title": "Price and Licence",
        "content": [
          "**Self-hosting the open-source images is free; the cloud has paid plans.**"
        ],
        "items": [
          "Cloud Free: $0 per month, 1 GB of data, 7 days of access, 1 project and 1 seat.",
          "Cloud Pro: $30 per month with 3 GB, then $2 per GB; Scale: $250 per month with 100 GB, billed in US dollars.",
          "A model provider used for AI features bills separately."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Network Use",
        "content": [
          "**With the open-source images, trace data stays on your servers; the heartbeat goes to Laminar.**"
        ],
        "items": [
          "The maker says the heartbeat holds no trace content and stores no IP address.",
          "In the cloud, LMNR AI, Inc. processes your traces on your behalf, according to its [privacy notice](https://laminar.sh/policies/privacy).",
          "If you set a cloud model for AI features, that provider receives the data those features send.",
          "Traces can contain prompts and personal data, so check retention and access before use."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Developers who debug agents and want SQL over their runs.**",
          "**Teams that want traces on their own infrastructure.**",
          "**Not for people who need signals and alerts in a free self-hosted setup.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "content": [
          "**Other observability tools in the directory.**"
        ],
        "columns": [
          "App",
          "Platforms",
          "Main job"
        ],
        "rows": [
          {
            "App": "[Langfuse](/power-local-llm/langfuse-review)",
            "Platforms": "Docker, Cloud",
            "Main job": "Tracing, prompts and evaluations"
          },
          {
            "App": "[Phoenix](/power-local-llm/phoenix-review)",
            "Platforms": "Windows, macOS, Linux",
            "Main job": "Tracing and evaluation for LLM apps"
          },
          {
            "App": "[OpenLIT](/power-local-llm/openlit-review)",
            "Platforms": "Docker",
            "Main job": "OpenTelemetry-based LLM monitoring"
          },
          {
            "App": "Laminar",
            "Platforms": "Docker, Kubernetes, Cloud",
            "Main job": "Agent tracing with SQL and evals"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Laminar free?",
            "a": "Self-hosting the Apache-2.0 images is free, and the cloud has a $0 plan with limits."
          },
          {
            "q": "Can it use a local model for AI features?",
            "a": "The README shows an OpenAI-compatible gateway setting that names vLLM; tracing itself needs no model."
          },
          {
            "q": "What does lmnr mean?",
            "a": "It is the GitHub and package name of Laminar; the site is laminar.sh."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Laminar fits teams that want agent traces they can query themselves. Check which features the free self-hosted images include and switch off the heartbeat if your rules require it. PromptQuorum has not tested it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Laminar site](https://laminar.sh), read January 2, 2027.",
          "[GitHub](https://github.com/lmnr-ai/lmnr), read January 2, 2027.",
          "[GitHub releases](https://github.com/lmnr-ai/lmnr/releases), read January 2, 2027.",
          "[Hosting options](https://laminar.sh/docs/hosting-options), read January 2, 2027.",
          "[Self-hosting configuration](https://laminar.sh/docs/self-hosting/configuration), read January 2, 2027.",
          "[Pricing](https://laminar.sh/pricing), read January 2, 2027.",
          "[Privacy Notice](https://laminar.sh/policies/privacy), read January 2, 2027.",
          "[Terms](https://laminar.sh/policies/terms), read January 2, 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Langfuse](/power-local-llm/langfuse-review)",
          "[Phoenix](/power-local-llm/phoenix-review)",
          "[Best local AI agents](/power-local-llm/best-local-ai-agents)",
          "[Local AI app directory](/directory)"
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Laminar Review: Trace AI Agents on Your Own Servers",
      "description": "Laminar traces and evaluates AI agents, with SQL over your traces and MCP access. Apache-2.0, self-hosted with Docker Compose, or a paid cloud.",
      "url": "https://www.promptquorum.com/power-local-llm/laminar-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Laminar"
        },
        {
          "@type": "Thing",
          "name": "LLM observability"
        },
        {
          "@type": "Thing",
          "name": "AI agent tracing"
        }
      ],
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/laminar-review"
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
          "name": "Laminar Review",
          "item": "https://www.promptquorum.com/power-local-llm/laminar-review"
        }
      ]
    }
  },
  de: {
    "originalSource": "https://laminar.sh",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/laminar-review-hero-de.webp",
    "title": "Laminar: KI-Agenten auf eigenen Servern nachverfolgen",
    "seoTitle": "Laminar: KI-Agenten auf den eigenen Servern tracen",
    "intro": "Laminar ist eine quelloffene Plattform, die aufzeichnet, was KI-Agenten tun, damit Sie ihre Läufe durchsuchen, abfragen und bewerten können. Aktuell ist Version 0.3.6 vom 13. Dezember 2026. Grundlage sind die [Produktseite](https://laminar.sh) und das [Repository](https://github.com/lmnr-ai/lmnr); PromptQuorum hat die Software weder installiert noch ausgeführt.",
    "metaDescription": "Laminar verfolgt und bewertet KI-Agenten, mit SQL über Traces und MCP-Zugriff. Apache-2.0, selbst gehostet mit Docker Compose oder als Bezahl-Cloud.",
    "twitterDescription": "Laminar verfolgt und bewertet KI-Agenten, mit SQL über Traces und MCP-Zugriff. Apache-2.0, selbst gehostet mit Docker Compose oder als Bezahl-Cloud.",
    "audience": "Entwickler, die sehen und bewerten wollen, was ihre KI-Agenten getan haben.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Laminar im Test-Überblick",
    "targetKeywords": [
      "laminar",
      "laminar review",
      "lmnr",
      "llm observability self-hosted",
      "ai agent tracing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laminar speichert Agentenläufe als Traces, die Sie durchsuchen, per SQL abfragen und bewerten, auf eigenem Docker-Host oder in der Cloud.** Die Open-Source-Images stehen unter Apache-2.0.",
    "quickAnswerTop": {
      "de": {
        "question": "Wie verfolgt man KI-Agenten auf dem eigenen Server?",
        "answer": "Repository klonen, mit Docker Compose starten und das SDK auf die eigene Instanz richten.",
        "bullets": [
          "Das Dashboard läuft unter localhost:5667.",
          "KI-Funktionen brauchen einen von Ihnen eingestellten Modellanbieter.",
          "Traces lassen sich per SQL abfragen."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Laminar",
        "anchor": "before-you-install"
      },
      {
        "label": "Was Laminar macht",
        "anchor": "what-is-laminar"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Preis und Lizenz",
        "anchor": "price"
      },
      {
        "label": "Datenschutz und Netzwerkzugriffe",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativen im Vergleich",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
            "text": "Laminar ist ein quelloffenes Werkzeug zur Beobachtung von KI-Agenten mit Tracing, Bewertungen, Dashboards und SQL-Zugriff."
          },
          {
            "type": "plain-terms",
            "text": "Es protokolliert jeden Schritt Ihres Agenten, damit Sie herausfinden, warum etwas schiefging."
          }
        ],
        "items": [
          "Anbieter: LMNR AI, Inc., San Francisco.",
          "Version 0.3.6 vom 13. Dezember 2026.",
          "Selbsthosting kostenlos; die Cloud beginnt bei 0 $ und hat Bezahltarife.",
          starsFor('de')('laminar') + " GitHub-Sterne."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension stützt sich auf die Seiten des Herstellers, gelesen am 2. Januar 2027. PromptQuorum hat Laminar weder installiert noch ausgeführt oder getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Laminar",
        "content": "**Die selbst gehosteten Editionen unterscheiden sich, und eine Einstellung ist ab Werk aktiv.**",
        "items": [
          "Selbst gehostetes Laminar sendet alle 6 Stunden eine Meldung mit Zeilenzahlen, genutzten Funktionen, Lizenzstatus und bis zu 20 E-Mail-Domains der Nutzer; `LAMINAR_TELEMETRY_DISABLED=true` im Frontend stoppt sie.",
          "Den Docker-Compose-Images fehlen laut Vergleichstabelle des Herstellers Signals, der Laminar Agent und Alarme.",
          "Der Helm-Chart installiert Enterprise-Images unter der Elastic License 2.0; die Enterprise-Funktionen laufen 30 Tage zur Probe.",
          "Für den Produktivbetrieb empfiehlt die README die Cloud oder die umfangreichere Compose-Datei."
        ],
        "note": "Gelesen am 2. Januar 2027; PromptQuorum hat Laminar nicht installiert oder getestet."
      },
      "overview": {
        "id": "what-is-laminar",
        "title": "Was Laminar macht",
        "content": [
          "**Laminar sammelt OpenTelemetry-Traces aus Agenten-Frameworks und macht sie durchsuchbar und bewertbar.**",
          "Die README nennt Vercel AI SDK, Browser Use, Stagehand, LangChain, OpenAI, Anthropic und Gemini."
        ],
        "items": [
          "**Abfragen:** SQL über Traces, Spans, Metriken und Ereignisse.",
          "**Bewertungen:** SDK und Kommandozeile, lokal oder in der CI.",
          "**Agentenzugriff:** MCP-Server und CLI für Ihren Coding-Agenten.",
          "**Daten:** Dashboards, Datensätze und Annotationslisten."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Docker Compose für einen Rechner, Helm für Cluster oder der gehostete Dienst.**"
        ],
        "columns": [
          "Variante",
          "So bekommen Sie sie"
        ],
        "rows": [
          {
            "Variante": "Docker Compose",
            "So bekommen Sie sie": "`git clone` + `docker compose up -d`"
          },
          {
            "Variante": "Kubernetes",
            "So bekommen Sie sie": "[Helm chart](https://laminar.sh/docs/hosting-options)"
          },
          {
            "Variante": "Cloud",
            "So bekommen Sie sie": "[laminar.sh](https://laminar.sh)"
          },
          {
            "Variante": "Quellcode",
            "So bekommen Sie sie": "[GitHub](https://github.com/lmnr-ai/lmnr), Apache-2.0"
          },
          {
            "Variante": "Website",
            "So bekommen Sie sie": "[laminar.sh](https://laminar.sh)"
          },
          {
            "Variante": "Datenschutzerklärung",
            "So bekommen Sie sie": "[laminar.sh/policies/privacy](https://laminar.sh/policies/privacy)"
          }
        ],
        "note": "Das SDK zeigt auf die Ports 8000 und 8001 Ihres Hosts."
      },
      "price": {
        "id": "price",
        "title": "Preis und Lizenz",
        "content": [
          "**Das Selbsthosten der Open-Source-Images ist kostenlos; die Cloud hat Bezahltarife.**"
        ],
        "items": [
          "Cloud Free: 0 $ pro Monat, 1 GB Daten, 7 Tage Zugriff, 1 Projekt und 1 Nutzer.",
          "Cloud Pro: 30 $ pro Monat mit 3 GB, danach 2 $ je GB; Scale: 250 $ pro Monat mit 100 GB, Abrechnung in US-Dollar.",
          "Ein Modellanbieter für KI-Funktionen rechnet separat ab."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Netzwerkzugriffe",
        "content": [
          "**Mit den Open-Source-Images bleiben die Trace-Daten auf Ihren Servern; die Nutzungsmeldung geht an Laminar.**"
        ],
        "items": [
          "Laut Hersteller enthält die Meldung keine Trace-Inhalte und speichert keine IP-Adresse.",
          "In der Cloud verarbeitet LMNR AI, Inc. Ihre Traces in Ihrem Auftrag, so die [Datenschutzhinweise](https://laminar.sh/policies/privacy).",
          "Stellen Sie für KI-Funktionen ein Cloud-Modell ein, erhält dieser Anbieter die dafür gesendeten Daten.",
          "Traces können Prompts und personenbezogene Daten enthalten; prüfen Sie Aufbewahrung und Zugriff vorab."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Für Entwickler, die Agenten debuggen und ihre Läufe per SQL auswerten wollen.**",
          "**Für Teams, die Traces auf eigener Infrastruktur halten wollen.**",
          "**Nicht für alle, die Signals und Alarme kostenlos selbst hosten wollen.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativen im Vergleich",
        "content": [
          "**Weitere Beobachtungs-Werkzeuge im Verzeichnis.**"
        ],
        "columns": [
          "App",
          "Plattformen",
          "Hauptaufgabe"
        ],
        "rows": [
          {
            "App": "[Langfuse](/de/power-local-llm/langfuse-review)",
            "Plattformen": "Docker, Cloud",
            "Hauptaufgabe": "Tracing, Prompts und Bewertungen"
          },
          {
            "App": "[Phoenix](/de/power-local-llm/phoenix-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Hauptaufgabe": "Tracing und Bewertung für LLM-Apps"
          },
          {
            "App": "[OpenLIT](/de/power-local-llm/openlit-review)",
            "Plattformen": "Docker",
            "Hauptaufgabe": "LLM-Monitoring auf OpenTelemetry-Basis"
          },
          {
            "App": "Laminar",
            "Plattformen": "Docker, Kubernetes, Cloud",
            "Hauptaufgabe": "Agenten-Tracing mit SQL und Bewertungen"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Laminar kostenlos?",
            "a": "Das Selbsthosten der Apache-2.0-Images ist kostenlos, und die Cloud hat einen 0-$-Tarif mit Grenzen."
          },
          {
            "q": "Gehen KI-Funktionen mit lokalem Modell?",
            "a": "Die README zeigt eine Einstellung für OpenAI-kompatible Gateways und nennt vLLM; das Tracing selbst braucht kein Modell."
          },
          {
            "q": "Was bedeutet lmnr?",
            "a": "So heißen das GitHub-Konto und die Pakete von Laminar; die Website ist laminar.sh."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Laminar passt zu Teams, die ihre Agenten-Traces selbst abfragen wollen. Prüfen Sie, welche Funktionen die kostenlosen Images enthalten, und schalten Sie die Meldung ab, falls Ihre Regeln das verlangen. PromptQuorum hat es nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Laminar-Website](https://laminar.sh), gelesen am 2. Januar 2027.",
          "[GitHub](https://github.com/lmnr-ai/lmnr), gelesen am 2. Januar 2027.",
          "[GitHub releases](https://github.com/lmnr-ai/lmnr/releases), gelesen am 2. Januar 2027.",
          "[Hosting options](https://laminar.sh/docs/hosting-options), gelesen am 2. Januar 2027.",
          "[Self-hosting configuration](https://laminar.sh/docs/self-hosting/configuration), gelesen am 2. Januar 2027.",
          "[Pricing](https://laminar.sh/pricing), gelesen am 2. Januar 2027.",
          "[Privacy Notice](https://laminar.sh/policies/privacy), gelesen am 2. Januar 2027.",
          "[Terms](https://laminar.sh/policies/terms), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Langfuse](/de/power-local-llm/langfuse-review)",
          "[Phoenix](/de/power-local-llm/phoenix-review)",
          "[Die besten lokalen KI-Agenten](/de/power-local-llm/best-local-ai-agents)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    }
  },
  fr: {
    "originalSource": "https://laminar.sh",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/laminar-review-hero-fr.webp",
    "title": "Laminar : suivre vos agents IA sur vos propres serveurs",
    "seoTitle": "Laminar : suivre les agents IA sur vos propres serveurs",
    "intro": "Laminar est une plateforme open source qui enregistre ce que font les agents IA pour chercher, interroger et évaluer leurs exécutions. La version actuelle est la 0.3.6 du 13 décembre 2026. Cette présentation s’appuie sur le [site du produit](https://laminar.sh) et le [dépôt](https://github.com/lmnr-ai/lmnr) ; PromptQuorum n’a ni installé ni lancé le logiciel.",
    "metaDescription": "Laminar trace et évalue les agents IA, avec SQL sur les traces et accès MCP. Apache-2.0, auto-hébergé avec Docker Compose, ou en cloud payant.",
    "twitterDescription": "Laminar trace et évalue les agents IA, avec SQL sur les traces et accès MCP. Apache-2.0, auto-hébergé avec Docker Compose, ou en cloud payant.",
    "audience": "Développeurs qui veulent voir et évaluer ce que leurs agents IA ont fait.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Laminar Review",
    "targetKeywords": [
      "laminar",
      "laminar review",
      "lmnr",
      "llm observability self-hosted",
      "ai agent tracing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laminar enregistre les exécutions d’agents en traces que l’on cherche, interroge en SQL et évalue, sur son propre hôte Docker ou dans son cloud.** Les images open source sont sous Apache-2.0.",
    "quickAnswerTop": {
      "fr": {
        "question": "Comment suivre des agents IA sur son propre serveur ?",
        "answer": "Clonez le dépôt, lancez-le avec Docker Compose et pointez le SDK vers votre instance.",
        "bullets": [
          "Le tableau de bord s’ouvre sur localhost:5667.",
          "Les fonctions IA demandent un fournisseur de modèle à configurer.",
          "Les traces s’interrogent en SQL."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Laminar",
        "anchor": "before-you-install"
      },
      {
        "label": "Ce que fait Laminar",
        "anchor": "what-is-laminar"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Prix et licence",
        "anchor": "price"
      },
      {
        "label": "Confidentialité et réseau",
        "anchor": "privacy"
      },
      {
        "label": "À qui cela convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternatives",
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
            "text": "Laminar est un outil open source d’observabilité des agents IA avec traces, évaluations, tableaux de bord et accès SQL."
          },
          {
            "type": "plain-terms",
            "text": "Il garde le journal de chaque étape de l’agent pour comprendre où cela a dérapé."
          }
        ],
        "items": [
          "Éditeur : LMNR AI, Inc., San Francisco.",
          "Version 0.3.6 du 13 décembre 2026.",
          "Auto-hébergement gratuit ; le cloud commence à 0 $ et propose des offres payantes.",
          starsFor('fr')('laminar') + " étoiles GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cette présentation s’appuie sur les pages de l’éditeur, consultées le 2 janvier 2027. PromptQuorum n’a ni installé, ni lancé, ni testé Laminar."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Laminar",
        "content": "**Les éditions auto-hébergées diffèrent et un réglage est actif par défaut.**",
        "items": [
          "Laminar auto-hébergé envoie toutes les 6 heures un signal avec nombres de lignes, fonctions utilisées, état de licence et jusqu’à 20 domaines e-mail des utilisateurs ; `LAMINAR_TELEMETRY_DISABLED=true` sur le frontend l’arrête.",
          "Selon le tableau comparatif de l’éditeur, les images Docker Compose n’incluent ni Signals, ni Laminar Agent, ni alertes.",
          "Le chart Helm installe des images Enterprise sous Elastic License 2.0, avec les fonctions entreprise en essai de 30 jours.",
          "Pour la production, le README recommande la plateforme gérée ou le fichier Compose complet."
        ],
        "note": "Consulté le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé Laminar."
      },
      "overview": {
        "id": "what-is-laminar",
        "title": "Ce que fait Laminar",
        "content": [
          "**Laminar collecte les traces OpenTelemetry des frameworks d’agents et permet de les chercher et de les évaluer.**",
          "Le README cite Vercel AI SDK, Browser Use, Stagehand, LangChain, OpenAI, Anthropic et Gemini."
        ],
        "items": [
          "**Requêtes :** SQL sur les traces, spans, métriques et événements.",
          "**Évaluations :** SDK et ligne de commande, en local ou en CI.",
          "**Accès agent :** serveur MCP et CLI pour votre agent de code.",
          "**Données :** tableaux de bord, jeux de données et files d’annotation."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**Docker Compose pour une machine, Helm pour un cluster, ou le service hébergé.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Docker Compose",
            "Comment l’obtenir": "`git clone` + `docker compose up -d`"
          },
          {
            "Option": "Kubernetes",
            "Comment l’obtenir": "[Helm chart](https://laminar.sh/docs/hosting-options)"
          },
          {
            "Option": "Cloud",
            "Comment l’obtenir": "[laminar.sh](https://laminar.sh)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/lmnr-ai/lmnr), Apache-2.0"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[laminar.sh](https://laminar.sh)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[laminar.sh/policies/privacy](https://laminar.sh/policies/privacy)"
          }
        ],
        "note": "Le SDK vise les ports 8000 et 8001 de votre hôte."
      },
      "price": {
        "id": "price",
        "title": "Prix et licence",
        "content": [
          "**L’auto-hébergement des images open source est gratuit ; le cloud a des offres payantes.**"
        ],
        "items": [
          "Cloud Free : 0 $ par mois, 1 Go de données, 7 jours d’accès, 1 projet et 1 utilisateur.",
          "Cloud Pro : 30 $ par mois avec 3 Go puis 2 $ par Go ; Scale : 250 $ par mois avec 100 Go, facturés en dollars américains.",
          "Un fournisseur de modèle utilisé pour les fonctions IA facture à part."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et réseau",
        "content": [
          "**Avec les images open source, les traces restent sur vos serveurs ; le signal d’usage part chez Laminar.**"
        ],
        "items": [
          "Selon l’éditeur, ce signal ne contient aucun contenu de trace et ne conserve pas d’adresse IP.",
          "Dans le cloud, LMNR AI, Inc. traite vos traces pour votre compte, selon sa [notice de confidentialité](https://laminar.sh/policies/privacy).",
          "Avec un modèle cloud pour les fonctions IA, ce fournisseur reçoit les données envoyées par ces fonctions.",
          "Les traces peuvent contenir des prompts et des données personnelles : vérifiez conservation et accès."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui cela convient",
        "items": [
          "**Les développeurs qui déboguent des agents et veulent interroger les exécutions en SQL.**",
          "**Les équipes qui veulent garder les traces chez elles.**",
          "**Pas pour qui attend signaux et alertes dans une installation gratuite auto-hébergée.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternatives",
        "content": [
          "**D’autres outils d’observabilité de l’annuaire.**"
        ],
        "columns": [
          "Application",
          "Plateformes",
          "Rôle principal"
        ],
        "rows": [
          {
            "Application": "[Langfuse](/fr/power-local-llm/langfuse-review)",
            "Plateformes": "Docker, Cloud",
            "Rôle principal": "Traces, prompts et évaluations"
          },
          {
            "Application": "[Phoenix](/fr/power-local-llm/phoenix-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Rôle principal": "Traces et évaluation d’applis LLM"
          },
          {
            "Application": "[OpenLIT](/fr/power-local-llm/openlit-review)",
            "Plateformes": "Docker",
            "Rôle principal": "Supervision LLM basée sur OpenTelemetry"
          },
          {
            "Application": "Laminar",
            "Plateformes": "Docker, Kubernetes, Cloud",
            "Rôle principal": "Traces d’agents avec SQL et évaluations"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Laminar est-il gratuit ?",
            "a": "Auto-héberger les images Apache-2.0 est gratuit, et le cloud propose une offre à 0 $ avec des limites."
          },
          {
            "q": "Les fonctions IA marchent-elles avec un modèle local ?",
            "a": "Le README montre un réglage de passerelle compatible OpenAI et cite vLLM ; le traçage ne demande aucun modèle."
          },
          {
            "q": "Que signifie lmnr ?",
            "a": "C’est le nom du compte GitHub et des paquets de Laminar ; le site est laminar.sh."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Laminar convient aux équipes qui veulent interroger elles-mêmes les traces de leurs agents. Vérifiez les fonctions des images gratuites et coupez le signal si vos règles l’exigent. PromptQuorum ne l’a pas testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Laminar](https://laminar.sh), consulté le 2 janvier 2027.",
          "[GitHub](https://github.com/lmnr-ai/lmnr), consulté le 2 janvier 2027.",
          "[GitHub releases](https://github.com/lmnr-ai/lmnr/releases), consulté le 2 janvier 2027.",
          "[Hosting options](https://laminar.sh/docs/hosting-options), consulté le 2 janvier 2027.",
          "[Self-hosting configuration](https://laminar.sh/docs/self-hosting/configuration), consulté le 2 janvier 2027.",
          "[Pricing](https://laminar.sh/pricing), consulté le 2 janvier 2027.",
          "[Privacy Notice](https://laminar.sh/policies/privacy), consulté le 2 janvier 2027.",
          "[Terms](https://laminar.sh/policies/terms), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Langfuse](/fr/power-local-llm/langfuse-review)",
          "[Phoenix](/fr/power-local-llm/phoenix-review)",
          "[Les meilleurs agents IA locaux](/fr/power-local-llm/best-local-ai-agents)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    "originalSource": "https://laminar.sh",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/laminar-review-hero-es.webp",
    "title": "Laminar: sigue a tus agentes de IA en tus propios servidores",
    "seoTitle": "Laminar: traza agentes de IA en tus propios servidores",
    "intro": "Laminar es una plataforma de código abierto que registra lo que hacen los agentes de IA para buscar, consultar y evaluar sus ejecuciones. La versión actual es la 0.3.6, del 13 de diciembre de 2026. Esta reseña se basa en el [sitio del producto](https://laminar.sh) y el [repositorio](https://github.com/lmnr-ai/lmnr); PromptQuorum no lo ha instalado ni ejecutado.",
    "metaDescription": "Laminar traza y evalúa agentes de IA, con SQL sobre las trazas y acceso MCP. Apache-2.0, autoalojado con Docker Compose o en una nube de pago.",
    "twitterDescription": "Laminar traza y evalúa agentes de IA, con SQL sobre las trazas y acceso MCP. Apache-2.0, autoalojado con Docker Compose o en una nube de pago.",
    "audience": "Desarrolladores que quieren ver y evaluar lo que hicieron sus agentes de IA.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Laminar Review",
    "targetKeywords": [
      "laminar",
      "laminar review",
      "lmnr",
      "llm observability self-hosted",
      "ai agent tracing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laminar guarda las ejecuciones de agentes como trazas que puedes buscar, consultar con SQL y evaluar, en tu propio Docker o en su nube.** Las imágenes de código abierto usan Apache-2.0.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Cómo trazar agentes de IA en tu propio servidor?",
        "answer": "Clona el repositorio, arráncalo con Docker Compose y apunta el SDK a tu instancia.",
        "bullets": [
          "El panel se abre en localhost:5667.",
          "Las funciones de IA necesitan un proveedor de modelos que configures.",
          "Las trazas se consultan con SQL."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Laminar",
        "anchor": "before-you-install"
      },
      {
        "label": "Qué hace Laminar",
        "anchor": "what-is-laminar"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Precio y licencia",
        "anchor": "price"
      },
      {
        "label": "Privacidad y uso de la red",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativas",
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
            "text": "Laminar es una herramienta de código abierto para observar agentes de IA con trazas, evaluaciones, paneles y acceso SQL."
          },
          {
            "type": "plain-terms",
            "text": "Guarda el registro de cada paso de tu agente para saber por qué falló."
          }
        ],
        "items": [
          "Empresa: LMNR AI, Inc., San Francisco.",
          "Versión 0.3.6, del 13 de diciembre de 2026.",
          "Autoalojarlo es gratis; la nube empieza en 0 $ y tiene planes de pago.",
          starsFor('es')('laminar') + " estrellas en GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta reseña se basa en las páginas del desarrollador, consultadas el 2 de enero de 2027. PromptQuorum no ha instalado, ejecutado ni probado Laminar."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Laminar",
        "content": "**Las ediciones autoalojadas difieren y hay un ajuste activado de serie.**",
        "items": [
          "Laminar autoalojado envía cada 6 horas un aviso con recuentos de filas, funciones en uso, estado de licencia y hasta 20 dominios de correo de los usuarios; `LAMINAR_TELEMETRY_DISABLED=true` en el frontend lo detiene.",
          "Según la tabla del desarrollador, las imágenes de Docker Compose no incluyen Signals, Laminar Agent ni alertas.",
          "El chart de Helm instala imágenes Enterprise bajo Elastic License 2.0, con las funciones empresariales en prueba de 30 días.",
          "Para producción, el README recomienda la plataforma gestionada o el Compose completo."
        ],
        "note": "Consultado el 2 de enero de 2027; PromptQuorum no ha instalado ni probado Laminar."
      },
      "overview": {
        "id": "what-is-laminar",
        "title": "Qué hace Laminar",
        "content": [
          "**Laminar recoge trazas OpenTelemetry de frameworks de agentes y permite buscarlas y evaluarlas.**",
          "El README cita Vercel AI SDK, Browser Use, Stagehand, LangChain, OpenAI, Anthropic y Gemini."
        ],
        "items": [
          "**Consultas:** SQL sobre trazas, spans, métricas y eventos.",
          "**Evaluaciones:** SDK y línea de comandos, en local o en CI.",
          "**Acceso para agentes:** servidor MCP y CLI para tu agente de programación.",
          "**Datos:** paneles, conjuntos de datos y colas de etiquetado."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": [
          "**Docker Compose para una máquina, Helm para clústeres o el servicio alojado.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerla"
        ],
        "rows": [
          {
            "Opción": "Docker Compose",
            "Cómo obtenerla": "`git clone` + `docker compose up -d`"
          },
          {
            "Opción": "Kubernetes",
            "Cómo obtenerla": "[Helm chart](https://laminar.sh/docs/hosting-options)"
          },
          {
            "Opción": "Nube",
            "Cómo obtenerla": "[laminar.sh](https://laminar.sh)"
          },
          {
            "Opción": "Código",
            "Cómo obtenerla": "[GitHub](https://github.com/lmnr-ai/lmnr), Apache-2.0"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerla": "[laminar.sh](https://laminar.sh)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerla": "[laminar.sh/policies/privacy](https://laminar.sh/policies/privacy)"
          }
        ],
        "note": "El SDK apunta a los puertos 8000 y 8001 de tu equipo."
      },
      "price": {
        "id": "price",
        "title": "Precio y licencia",
        "content": [
          "**Autoalojar las imágenes de código abierto es gratis; la nube tiene planes de pago.**"
        ],
        "items": [
          "Cloud Free: 0 $ al mes, 1 GB de datos, 7 días de acceso, 1 proyecto y 1 usuario.",
          "Cloud Pro: 30 $ al mes con 3 GB y luego 2 $ por GB; Scale: 250 $ al mes con 100 GB, facturados en dólares estadounidenses.",
          "El proveedor de modelos de las funciones de IA factura aparte."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso de la red",
        "content": [
          "**Con las imágenes de código abierto, las trazas quedan en tus servidores; el aviso de uso va a Laminar.**"
        ],
        "items": [
          "Según el desarrollador, el aviso no lleva contenido de trazas ni guarda la dirección IP.",
          "En la nube, LMNR AI, Inc. trata tus trazas por encargo tuyo, según su [aviso de privacidad](https://laminar.sh/policies/privacy).",
          "Si eliges un modelo en la nube para las funciones de IA, ese proveedor recibe los datos que envían.",
          "Las trazas pueden contener prompts y datos personales: revisa conservación y acceso."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Desarrolladores que depuran agentes y quieren consultar sus ejecuciones con SQL.**",
          "**Equipos que quieren las trazas en su propia infraestructura.**",
          "**No es para quien espera señales y alertas en una instalación gratuita propia.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Otras herramientas de observabilidad del directorio.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Función principal"
        ],
        "rows": [
          {
            "App": "[Langfuse](/es/power-local-llm/langfuse-review)",
            "Plataformas": "Docker, Cloud",
            "Función principal": "Trazas, prompts y evaluaciones"
          },
          {
            "App": "[Phoenix](/es/power-local-llm/phoenix-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Función principal": "Trazas y evaluación de apps LLM"
          },
          {
            "App": "[OpenLIT](/es/power-local-llm/openlit-review)",
            "Plataformas": "Docker",
            "Función principal": "Monitorización LLM con OpenTelemetry"
          },
          {
            "App": "Laminar",
            "Plataformas": "Docker, Kubernetes, Cloud",
            "Función principal": "Trazas de agentes con SQL y evaluaciones"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Laminar es gratis?",
            "a": "Autoalojar las imágenes Apache-2.0 es gratis, y la nube tiene un plan de 0 $ con límites."
          },
          {
            "q": "¿Las funciones de IA sirven con un modelo local?",
            "a": "El README muestra un ajuste para pasarelas compatibles con OpenAI y cita vLLM; las trazas no necesitan modelo."
          },
          {
            "q": "¿Qué es lmnr?",
            "a": "Es el nombre de la cuenta de GitHub y de los paquetes de Laminar; el sitio es laminar.sh."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Laminar encaja en equipos que quieren consultar ellos mismos las trazas de sus agentes. Comprueba qué incluyen las imágenes gratuitas y apaga el aviso si tus normas lo exigen. PromptQuorum no lo ha probado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio de Laminar](https://laminar.sh), consultado el 2 de enero de 2027.",
          "[GitHub](https://github.com/lmnr-ai/lmnr), consultado el 2 de enero de 2027.",
          "[GitHub releases](https://github.com/lmnr-ai/lmnr/releases), consultado el 2 de enero de 2027.",
          "[Hosting options](https://laminar.sh/docs/hosting-options), consultado el 2 de enero de 2027.",
          "[Self-hosting configuration](https://laminar.sh/docs/self-hosting/configuration), consultado el 2 de enero de 2027.",
          "[Pricing](https://laminar.sh/pricing), consultado el 2 de enero de 2027.",
          "[Privacy Notice](https://laminar.sh/policies/privacy), consultado el 2 de enero de 2027.",
          "[Terms](https://laminar.sh/policies/terms), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Langfuse](/es/power-local-llm/langfuse-review)",
          "[Phoenix](/es/power-local-llm/phoenix-review)",
          "[Los mejores agentes de IA locales](/es/power-local-llm/best-local-ai-agents)",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    }
  },
  pt: {
    "originalSource": "https://laminar.sh",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/laminar-review-hero-pt.webp",
    "title": "Laminar: rastreie agentes de IA nos seus próprios servidores",
    "seoTitle": "Laminar: rastreie agentes de IA no seu próprio servidor",
    "intro": "Laminar é uma plataforma open source que registra o que os agentes de IA fazem, para buscar, consultar e avaliar as execuções. A versão atual é a 0.3.6, de 13 de dezembro de 2026. Esta análise se baseia no [site do produto](https://laminar.sh) e no [repositório](https://github.com/lmnr-ai/lmnr); o PromptQuorum não instalou nem executou o software.",
    "metaDescription": "O Laminar rastreia e avalia agentes de IA, com SQL sobre os traces e acesso MCP. Apache-2.0, auto-hospedado com Docker Compose ou em nuvem paga.",
    "twitterDescription": "O Laminar rastreia e avalia agentes de IA, com SQL sobre os traces e acesso MCP. Apache-2.0, auto-hospedado com Docker Compose ou em nuvem paga.",
    "audience": "Desenvolvedores que querem ver e avaliar o que seus agentes de IA fizeram.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Laminar Review",
    "targetKeywords": [
      "laminar",
      "laminar review",
      "lmnr",
      "llm observability self-hosted",
      "ai agent tracing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Laminar guarda as execuções de agentes como traces que você busca, consulta com SQL e avalia, no seu Docker ou na nuvem dele.** As imagens open source usam Apache-2.0.",
    "quickAnswerTop": {
      "pt": {
        "question": "Como rastrear agentes de IA no próprio servidor?",
        "answer": "Clone o repositório, suba com Docker Compose e aponte o SDK para a sua instância.",
        "bullets": [
          "O painel abre em localhost:5667.",
          "Os recursos de IA precisam de um provedor de modelos configurado.",
          "Os rastros podem ser consultados com SQL."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Laminar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que o Laminar faz",
        "anchor": "what-is-laminar"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Preço e licença",
        "anchor": "price"
      },
      {
        "label": "Privacidade e uso da rede",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Alternativas",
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
            "text": "O Laminar é uma ferramenta open source de observabilidade de agentes de IA com traces, avaliações, painéis e acesso SQL."
          },
          {
            "type": "plain-terms",
            "text": "Ele registra cada passo do agente para você descobrir por que algo deu errado."
          }
        ],
        "items": [
          "Empresa: LMNR AI, Inc., San Francisco.",
          "Versão 0.3.6, de 13 de dezembro de 2026.",
          "Auto-hospedagem gratuita; a nuvem começa em US$ 0 e tem planos pagos.",
          starsFor('pt')('laminar') + " estrelas no GitHub."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas do desenvolvedor, lidas em 2 de janeiro de 2027. O PromptQuorum não instalou, executou nem testou o Laminar."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Laminar",
        "content": "**As edições auto-hospedadas diferem e há um ajuste ligado por padrão.**",
        "items": [
          "O Laminar auto-hospedado envia a cada 6 horas um aviso com contagens de linhas, recursos em uso, status da licença e até 20 domínios de e-mail dos usuários; `LAMINAR_TELEMETRY_DISABLED=true` no frontend o interrompe.",
          "Segundo a tabela do desenvolvedor, as imagens do Docker Compose não trazem Signals, Laminar Agent nem alertas.",
          "O chart Helm instala imagens Enterprise sob a Elastic License 2.0, com recursos empresariais em teste de 30 dias.",
          "Para produção, o README recomenda a plataforma gerenciada ou o Compose completo."
        ],
        "note": "Lido em 2 de janeiro de 2027; o PromptQuorum não instalou nem testou o Laminar."
      },
      "overview": {
        "id": "what-is-laminar",
        "title": "O que o Laminar faz",
        "content": [
          "**O Laminar coleta traces OpenTelemetry de frameworks de agentes e permite buscá-los e avaliá-los.**",
          "O README cita Vercel AI SDK, Browser Use, Stagehand, LangChain, OpenAI, Anthropic e Gemini."
        ],
        "items": [
          "**Consultas:** SQL sobre traces, spans, métricas e eventos.",
          "**Avaliações:** SDK e linha de comando, local ou em CI.",
          "**Acesso para agentes:** servidor MCP e CLI para o seu agente de código.",
          "**Dados:** painéis, conjuntos de dados e filas de anotação."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": [
          "**Docker Compose para uma máquina, Helm para clusters ou o serviço hospedado.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Docker Compose",
            "Como obter": "`git clone` + `docker compose up -d`"
          },
          {
            "Opção": "Kubernetes",
            "Como obter": "[Helm chart](https://laminar.sh/docs/hosting-options)"
          },
          {
            "Opção": "Nuvem",
            "Como obter": "[laminar.sh](https://laminar.sh)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/lmnr-ai/lmnr), Apache-2.0"
          },
          {
            "Opção": "Site",
            "Como obter": "[laminar.sh](https://laminar.sh)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[laminar.sh/policies/privacy](https://laminar.sh/policies/privacy)"
          }
        ],
        "note": "O SDK aponta para as portas 8000 e 8001 do seu host."
      },
      "price": {
        "id": "price",
        "title": "Preço e licença",
        "content": [
          "**Auto-hospedar as imagens open source é gratuito; a nuvem tem planos pagos.**"
        ],
        "items": [
          "Cloud Free: US$ 0 por mês, 1 GB de dados, 7 dias de acesso, 1 projeto e 1 usuário.",
          "Cloud Pro: US$ 30 por mês com 3 GB, depois US$ 2 por GB; Scale: US$ 250 por mês com 100 GB, cobrados em dólares.",
          "O provedor de modelos dos recursos de IA cobra à parte."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso da rede",
        "content": [
          "**Com as imagens open source, os traces ficam nos seus servidores; o aviso de uso vai para a Laminar.**"
        ],
        "items": [
          "Segundo o desenvolvedor, o aviso não leva conteúdo de traces e não guarda endereço IP.",
          "Na nuvem, a LMNR AI, Inc. trata seus traces em seu nome, segundo o [aviso de privacidade](https://laminar.sh/policies/privacy).",
          "Se você definir um modelo em nuvem para os recursos de IA, esse provedor recebe os dados enviados.",
          "Traces podem conter prompts e dados pessoais: confira retenção e acesso."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Desenvolvedores que depuram agentes e querem consultar as execuções com SQL.**",
          "**Equipes que querem os traces na própria infraestrutura.**",
          "**Não é para quem espera sinais e alertas numa instalação gratuita própria.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Alternativas",
        "content": [
          "**Outras ferramentas de observabilidade no diretório.**"
        ],
        "columns": [
          "App",
          "Plataformas",
          "Função principal"
        ],
        "rows": [
          {
            "App": "[Langfuse](/pt/power-local-llm/langfuse-review)",
            "Plataformas": "Docker, Cloud",
            "Função principal": "Traces, prompts e avaliações"
          },
          {
            "App": "[Phoenix](/pt/power-local-llm/phoenix-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Função principal": "Traces e avaliação de apps LLM"
          },
          {
            "App": "[OpenLIT](/pt/power-local-llm/openlit-review)",
            "Plataformas": "Docker",
            "Função principal": "Monitoramento LLM com OpenTelemetry"
          },
          {
            "App": "Laminar",
            "Plataformas": "Docker, Kubernetes, Cloud",
            "Função principal": "Traces de agentes com SQL e avaliações"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Laminar é gratuito?",
            "a": "Auto-hospedar as imagens Apache-2.0 é gratuito, e a nuvem tem um plano de US$ 0 com limites."
          },
          {
            "q": "Os recursos de IA funcionam com modelo local?",
            "a": "O README mostra um ajuste para gateways compatíveis com OpenAI e cita vLLM; o rastreamento não precisa de modelo."
          },
          {
            "q": "O que é lmnr?",
            "a": "É o nome da conta no GitHub e dos pacotes do Laminar; o site é laminar.sh."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Laminar serve a equipes que querem consultar os traces dos próprios agentes. Veja o que as imagens gratuitas incluem e desligue o aviso se suas regras exigirem. O PromptQuorum não o testou."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Laminar](https://laminar.sh), lido em 2 de janeiro de 2027.",
          "[GitHub](https://github.com/lmnr-ai/lmnr), lido em 2 de janeiro de 2027.",
          "[GitHub releases](https://github.com/lmnr-ai/lmnr/releases), lido em 2 de janeiro de 2027.",
          "[Hosting options](https://laminar.sh/docs/hosting-options), lido em 2 de janeiro de 2027.",
          "[Self-hosting configuration](https://laminar.sh/docs/self-hosting/configuration), lido em 2 de janeiro de 2027.",
          "[Pricing](https://laminar.sh/pricing), lido em 2 de janeiro de 2027.",
          "[Privacy Notice](https://laminar.sh/policies/privacy), lido em 2 de janeiro de 2027.",
          "[Terms](https://laminar.sh/policies/terms), lido em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Langfuse](/pt/power-local-llm/langfuse-review)",
          "[Phoenix](/pt/power-local-llm/phoenix-review)",
          "[Os melhores agentes de IA locais](/pt/power-local-llm/best-local-ai-agents)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    }
  },
  ja: {
    "originalSource": "https://laminar.sh",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/laminar-review-hero-ja.webp",
    "title": "Laminar：AIエージェントの動きを自前サーバーで追跡",
    "seoTitle": "Laminar：AIエージェントを自前サーバーで追跡",
    "intro": "Laminarは、AIエージェントの動作を記録し、実行内容を検索・クエリ・評価できるオープンソースの基盤です。現行版は2026年12月13日公開の0.3.6です。本記事は[製品サイト](https://laminar.sh)と[リポジトリ](https://github.com/lmnr-ai/lmnr)に基づきます。PromptQuorumはインストールも実行もしていません。",
    "metaDescription": "LaminarはAIエージェントをトレースして評価するツールです。トレースへのSQL検索とMCP接続に対応し、Apache-2.0でDocker Composeから自前運用でき、有料クラウドもあります。",
    "twitterDescription": "LaminarはAIエージェントをトレースして評価するツールです。トレースへのSQL検索とMCP接続に対応し、Apache-2.0でDocker Composeから自前運用でき、有料クラウドもあります。",
    "audience": "AIエージェントの実行内容を確認して評価したい開発者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Laminarレビュー",
    "targetKeywords": [
      "laminar",
      "laminar review",
      "lmnr",
      "llm observability self-hosted",
      "ai agent tracing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laminarはエージェントの実行をトレースとして保存し、検索、SQLでの照会、評価ができます。自分のDockerでもクラウドでも使えます。** 公開イメージはApache-2.0です。",
    "quickAnswerTop": {
      "ja": {
        "question": "自分のサーバーでAIエージェントを追跡するには？",
        "answer": "リポジトリを取得してDocker Composeで起動し、SDKの接続先を自分の環境にします。",
        "bullets": [
          "管理画面はlocalhost:5667で開きます。",
          "AI機能には自分で設定するモデル提供元が必要です。",
          "トレースはSQLで検索できます。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "Laminarを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Laminarでできること",
        "anchor": "what-is-laminar"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "料金とライセンス",
        "anchor": "price"
      },
      {
        "label": "プライバシーと通信",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "ほかの選択肢",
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
        "label": "参照元",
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
            "text": "Laminarは、トレース、評価、ダッシュボード、SQLアクセスを備えたAIエージェント向けのオープンソース観測ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "エージェントの各ステップを記録し、どこで失敗したかを調べられます。"
          }
        ],
        "items": [
          "提供元：LMNR AI, Inc.（サンフランシスコ）。",
          "バージョン0.3.6、2026年12月13日公開。",
          "自前運用は無料。クラウドは0ドルからで有料プランあり。",
          "GitHubスターは" + starsFor('ja')('laminar') + "です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は開発元の公開ページ（2027年1月2日確認）に基づきます。PromptQuorumはLaminarをインストールも実行も検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Laminarを入れる前に",
        "content": "**自前運用の版には違いがあり、初期設定でオンの項目があります。**",
        "items": [
          "自前運用のLaminarは6時間ごとに、行数、使用中の機能、ライセンス状態、利用者のメールドメイン最大20件を送信します。フロントエンドで`LAMINAR_TELEMETRY_DISABLED=true`にすると止まります。",
          "開発元の比較表では、Docker Compose版にSignals、Laminar Agent、アラートは含まれません。",
          "HelmチャートはElastic License 2.0のEnterprise版を入れ、企業向け機能は30日間の試用です。",
          "本番運用には、READMEはマネージド版か完全版Composeを勧めています。"
        ],
        "note": "2027年1月2日確認。PromptQuorumはLaminarをインストール・検証していません。"
      },
      "overview": {
        "id": "what-is-laminar",
        "title": "Laminarでできること",
        "content": [
          "**Laminarはエージェントフレームワークから OpenTelemetry のトレースを集め、検索と評価を可能にします。**",
          "READMEはVercel AI SDK、Browser Use、Stagehand、LangChain、OpenAI、Anthropic、Geminiを挙げています。"
        ],
        "items": [
          "**照会：** トレース、スパン、指標、イベントへのSQL。",
          "**評価：** SDKとコマンドライン。手元でもCIでも実行できます。",
          "**エージェント連携：** コーディングエージェント向けのMCPサーバーとCLI。",
          "**データ：** ダッシュボード、データセット、ラベル付けキュー。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**1台ならDocker Compose、クラスタはHelm、またはホスト型サービスです。**"
        ],
        "columns": [
          "入手先",
          "方法"
        ],
        "rows": [
          {
            "入手先": "Docker Compose",
            "方法": "`git clone` + `docker compose up -d`"
          },
          {
            "入手先": "Kubernetes",
            "方法": "[Helm chart](https://laminar.sh/docs/hosting-options)"
          },
          {
            "入手先": "クラウド",
            "方法": "[laminar.sh](https://laminar.sh)"
          },
          {
            "入手先": "ソース",
            "方法": "[GitHub](https://github.com/lmnr-ai/lmnr), Apache-2.0"
          },
          {
            "入手先": "公式サイト",
            "方法": "[laminar.sh](https://laminar.sh)"
          },
          {
            "入手先": "プライバシーポリシー",
            "方法": "[laminar.sh/policies/privacy](https://laminar.sh/policies/privacy)"
          }
        ],
        "note": "SDKは自分のホストの8000番と8001番ポートに向けます。"
      },
      "price": {
        "id": "price",
        "title": "料金とライセンス",
        "content": [
          "**公開イメージの自前運用は無料で、クラウドには有料プランがあります。**"
        ],
        "items": [
          "Cloud Free：月0ドル、データ1GB、閲覧7日間、1プロジェクト、1ユーザー。",
          "Cloud Pro：月30ドルで3GB、超過は1GBあたり2ドル。Scale：月250ドルで100GB。いずれも米ドル建てです。",
          "AI機能に使うモデル提供元の料金は別途かかります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと通信",
        "content": [
          "**公開イメージではトレースは自分のサーバーに残り、利用状況の通知だけがLaminarに送られます。**"
        ],
        "items": [
          "開発元によると、この通知にトレースの中身は含まれず、IPアドレスも保存されません。",
          "クラウドではLMNR AI, Inc.が利用者に代わってトレースを処理すると、[プライバシー通知](https://laminar.sh/policies/privacy)にあります。",
          "AI機能にクラウドモデルを設定すると、その提供元に必要なデータが送られます。",
          "トレースにはプロンプトや個人情報が含まれ得ます。保存期間と閲覧権限を確認してください。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**エージェントをデバッグし、実行をSQLで調べたい開発者。**",
          "**トレースを自社の環境に置きたいチーム。**",
          "**無料の自前運用でシグナルとアラートを使いたい人には不向きです。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "ほかの選択肢",
        "content": [
          "**一覧にある他の観測ツールです。**"
        ],
        "columns": [
          "アプリ",
          "対応OS",
          "主な用途"
        ],
        "rows": [
          {
            "アプリ": "[Langfuse](/ja/power-local-llm/langfuse-review)",
            "対応OS": "Docker, Cloud",
            "主な用途": "トレース、プロンプト管理、評価"
          },
          {
            "アプリ": "[Phoenix](/ja/power-local-llm/phoenix-review)",
            "対応OS": "Windows, macOS, Linux",
            "主な用途": "LLMアプリのトレースと評価"
          },
          {
            "アプリ": "[OpenLIT](/ja/power-local-llm/openlit-review)",
            "対応OS": "Docker",
            "主な用途": "OpenTelemetry基盤のLLM監視"
          },
          {
            "アプリ": "Laminar",
            "対応OS": "Docker, Kubernetes, Cloud",
            "主な用途": "SQLと評価を備えたエージェント追跡"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Laminarは無料ですか？",
            "a": "Apache-2.0イメージの自前運用は無料で、クラウドには制限付きの0ドルプランがあります。"
          },
          {
            "q": "AI機能はローカルモデルで使えますか？",
            "a": "READMEはOpenAI互換ゲートウェイの設定例としてvLLMを挙げています。トレース自体にモデルは不要です。"
          },
          {
            "q": "lmnrとは何ですか？",
            "a": "LaminarのGitHubアカウントとパッケージの名称です。サイトはlaminar.shです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "エージェントのトレースを自分で照会したいチームに向きます。無料版に含まれる機能を確認し、社内規定で必要なら通知を止めてください。PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "参照元",
        "items": [
          "[Laminar公式サイト](https://laminar.sh), 2027年1月2日確認.",
          "[GitHub](https://github.com/lmnr-ai/lmnr), 2027年1月2日確認.",
          "[GitHub releases](https://github.com/lmnr-ai/lmnr/releases), 2027年1月2日確認.",
          "[Hosting options](https://laminar.sh/docs/hosting-options), 2027年1月2日確認.",
          "[Self-hosting configuration](https://laminar.sh/docs/self-hosting/configuration), 2027年1月2日確認.",
          "[Pricing](https://laminar.sh/pricing), 2027年1月2日確認.",
          "[Privacy Notice](https://laminar.sh/policies/privacy), 2027年1月2日確認.",
          "[Terms](https://laminar.sh/policies/terms), 2027年1月2日確認."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Langfuse](/ja/power-local-llm/langfuse-review)",
          "[Phoenix](/ja/power-local-llm/phoenix-review)",
          "[ローカルAIエージェントのおすすめ](/ja/power-local-llm/best-local-ai-agents)",
          "[ローカルAIアプリ一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    "originalSource": "https://laminar.sh",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/laminar-review-hero-zh.webp",
    "title": "Laminar：在自己的服务器上追踪 AI 智能体",
    "seoTitle": "Laminar：在自己的服务器上追踪 AI 智能体",
    "intro": "Laminar 是一个开源平台，记录 AI 智能体的行为，让你可以搜索、查询和评测其运行过程。当前版本为 2026年12月13日发布的 0.3.6。本文依据[产品网站](https://laminar.sh)和[代码仓库](https://github.com/lmnr-ai/lmnr)撰写，PromptQuorum 未安装或运行该软件。",
    "metaDescription": "Laminar 用于追踪和评测 AI 智能体，支持用 SQL 查询追踪数据和 MCP 接入。Apache-2.0，可用 Docker Compose 自托管，也有付费云服务。",
    "twitterDescription": "Laminar 用于追踪和评测 AI 智能体，支持用 SQL 查询追踪数据和 MCP 接入。Apache-2.0，可用 Docker Compose 自托管，也有付费云服务。",
    "audience": "想查看并评测 AI 智能体运行情况的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Laminar 评测",
    "targetKeywords": [
      "laminar",
      "laminar review",
      "lmnr",
      "llm observability self-hosted",
      "ai agent tracing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laminar 把智能体运行保存为追踪记录，可搜索、用 SQL 查询和评测，部署在自己的 Docker 上或使用其云服务。** 开源镜像采用 Apache-2.0。",
    "quickAnswerTop": {
      "zh": {
        "question": "如何在自己的服务器上追踪 AI 智能体？",
        "answer": "克隆仓库，用 Docker Compose 启动，再把 SDK 指向自己的实例。",
        "bullets": [
          "控制台地址为 localhost:5667。",
          "AI 功能需要自行配置模型服务商。",
          "可以用 SQL 查询追踪数据。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Laminar 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Laminar 能做什么",
        "anchor": "what-is-laminar"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "价格与许可",
        "anchor": "price"
      },
      {
        "label": "隐私与联网",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "同类替代",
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
            "text": "Laminar 是面向 AI 智能体的开源可观测性工具，提供追踪、评测、看板和 SQL 访问。"
          },
          {
            "type": "plain-terms",
            "text": "它记录智能体的每一步，方便你查出哪里出了错。"
          }
        ],
        "items": [
          "开发方：LMNR AI, Inc.（旧金山）。",
          "版本 0.3.6，2026年12月13日发布。",
          "自托管免费；云服务从 0 美元起，另有付费档。",
          "GitHub 星标 " + starsFor('zh')('laminar') + "。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据开发者的公开页面撰写（2027年1月2日查阅）。PromptQuorum 未安装、运行或测试 Laminar。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Laminar 之前",
        "content": "**自托管的各版本功能不同，且有一项默认开启。**",
        "items": [
          "自托管的 Laminar 每 6 小时发送一次心跳，包含行数、使用中的功能、许可状态以及最多 20 个用户邮箱域名；在前端设置 `LAMINAR_TELEMETRY_DISABLED=true` 即可停止。",
          "根据开发者的对比表，Docker Compose 镜像不含 Signals、Laminar Agent 和告警。",
          "Helm 图表安装的是 Elastic License 2.0 的企业版镜像，企业功能试用 30 天。",
          "生产环境下，README 建议使用托管平台或完整版 Compose 文件。"
        ],
        "note": "2027年1月2日查阅；PromptQuorum 未安装或测试 Laminar。"
      },
      "overview": {
        "id": "what-is-laminar",
        "title": "Laminar 能做什么",
        "content": [
          "**Laminar 收集智能体框架的 OpenTelemetry 追踪数据，供搜索和评测。**",
          "README 列出 Vercel AI SDK、Browser Use、Stagehand、LangChain、OpenAI、Anthropic 和 Gemini。"
        ],
        "items": [
          "**查询：** 对追踪、跨度、指标和事件执行 SQL。",
          "**评测：** SDK 与命令行，可在本地或 CI 中运行。",
          "**智能体接入：** 面向编程智能体的 MCP 服务器和命令行。",
          "**数据：** 看板、数据集和标注队列。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**单机用 Docker Compose，集群用 Helm，或使用托管服务。**"
        ],
        "columns": [
          "方式",
          "获取途径"
        ],
        "rows": [
          {
            "方式": "Docker Compose",
            "获取途径": "`git clone` + `docker compose up -d`"
          },
          {
            "方式": "Kubernetes",
            "获取途径": "[Helm chart](https://laminar.sh/docs/hosting-options)"
          },
          {
            "方式": "云服务",
            "获取途径": "[laminar.sh](https://laminar.sh)"
          },
          {
            "方式": "源码",
            "获取途径": "[GitHub](https://github.com/lmnr-ai/lmnr), Apache-2.0"
          },
          {
            "方式": "官方网站",
            "获取途径": "[laminar.sh](https://laminar.sh)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[laminar.sh/policies/privacy](https://laminar.sh/policies/privacy)"
          }
        ],
        "note": "SDK 指向主机的 8000 和 8001 端口。"
      },
      "price": {
        "id": "price",
        "title": "价格与许可",
        "content": [
          "**自托管开源镜像免费；云服务设有付费档。**"
        ],
        "items": [
          "Cloud Free：每月 0 美元，1 GB 数据，访问 7 天，1 个项目、1 个席位。",
          "Cloud Pro：每月 30 美元含 3 GB，超出每 GB 2 美元；Scale：每月 250 美元含 100 GB，以美元计费。",
          "AI 功能所用的模型服务商另行收费。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与联网",
        "content": [
          "**使用开源镜像时追踪数据留在你的服务器上，使用情况心跳会发给 Laminar。**"
        ],
        "items": [
          "开发者称心跳不含追踪内容，也不保存 IP 地址。",
          "云服务中由 LMNR AI, Inc. 代你处理追踪数据，见其[隐私声明](https://laminar.sh/policies/privacy)。",
          "若为 AI 功能配置云端模型，该服务商会收到这些功能发送的数据。",
          "追踪记录可能含提示词和个人数据，使用前请确认保留期限和访问权限。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**需要调试智能体、用 SQL 分析运行记录的开发者。**",
          "**希望把追踪数据留在自有基础设施的团队。**",
          "**不适合想在免费自托管环境中使用信号与告警的人。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "同类替代",
        "content": [
          "**目录中的其他可观测性工具。**"
        ],
        "columns": [
          "应用",
          "平台",
          "主要用途"
        ],
        "rows": [
          {
            "应用": "[Langfuse](/zh/power-local-llm/langfuse-review)",
            "平台": "Docker, Cloud",
            "主要用途": "追踪、提示词与评测"
          },
          {
            "应用": "[Phoenix](/zh/power-local-llm/phoenix-review)",
            "平台": "Windows, macOS, Linux",
            "主要用途": "LLM 应用追踪与评测"
          },
          {
            "应用": "[OpenLIT](/zh/power-local-llm/openlit-review)",
            "平台": "Docker",
            "主要用途": "基于 OpenTelemetry 的 LLM 监控"
          },
          {
            "应用": "Laminar",
            "平台": "Docker, Kubernetes, Cloud",
            "主要用途": "支持 SQL 与评测的智能体追踪"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Laminar 免费吗？",
            "a": "自托管 Apache-2.0 镜像免费，云服务有带限额的 0 美元档。"
          },
          {
            "q": "AI 功能能用本地模型吗？",
            "a": "README 给出 OpenAI 兼容网关的设置并点名 vLLM；追踪本身不需要模型。"
          },
          {
            "q": "lmnr 是什么？",
            "a": "这是 Laminar 的 GitHub 账号和软件包名称，官网是 laminar.sh。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Laminar 适合想自己查询智能体追踪数据的团队。请确认免费镜像包含哪些功能，若内部规定要求，请关闭心跳。PromptQuorum 未做测试。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Laminar 网站](https://laminar.sh), 2027年1月2日查阅.",
          "[GitHub](https://github.com/lmnr-ai/lmnr), 2027年1月2日查阅.",
          "[GitHub releases](https://github.com/lmnr-ai/lmnr/releases), 2027年1月2日查阅.",
          "[Hosting options](https://laminar.sh/docs/hosting-options), 2027年1月2日查阅.",
          "[Self-hosting configuration](https://laminar.sh/docs/self-hosting/configuration), 2027年1月2日查阅.",
          "[Pricing](https://laminar.sh/pricing), 2027年1月2日查阅.",
          "[Privacy Notice](https://laminar.sh/policies/privacy), 2027年1月2日查阅.",
          "[Terms](https://laminar.sh/policies/terms), 2027年1月2日查阅."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Langfuse](/zh/power-local-llm/langfuse-review)",
          "[Phoenix](/zh/power-local-llm/phoenix-review)",
          "[最佳本地 AI 智能体](/zh/power-local-llm/best-local-ai-agents)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    }
  },
  ar: {
    "originalSource": "https://laminar.sh",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/laminar-review-hero-ar.webp",
    "title": "Laminar: تتبّع وكلاء الذكاء الاصطناعي على خوادمك",
    "seoTitle": "Laminar: تتبّع وكلاء الذكاء الاصطناعي على خوادمك أنت",
    "intro": "Laminar منصة مفتوحة المصدر تسجّل ما يفعله وكلاء الذكاء الاصطناعي لتتمكن من البحث في تنفيذاتهم والاستعلام عنها وتقييمها. الإصدار الحالي 0.3.6 بتاريخ 13 ديسمبر 2026. تستند هذه المراجعة إلى [موقع المنتج](https://laminar.sh) و[المستودع](https://github.com/lmnr-ai/lmnr)؛ لم يثبّت PromptQuorum البرنامج ولم يشغّله.",
    "metaDescription": "يتتبّع Laminar وكلاء الذكاء الاصطناعي ويقيّمهم مع استعلامات SQL ووصول MCP. رخصة Apache-2.0 واستضافة ذاتية عبر Docker Compose أو سحابة مدفوعة.",
    "twitterDescription": "يتتبّع Laminar وكلاء الذكاء الاصطناعي ويقيّمهم مع استعلامات SQL ووصول MCP. رخصة Apache-2.0 واستضافة ذاتية عبر Docker Compose أو سحابة مدفوعة.",
    "audience": "المطوّرون الذين يريدون رؤية ما فعله وكلاؤهم وتقييمه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Laminar",
    "targetKeywords": [
      "laminar",
      "laminar review",
      "lmnr",
      "llm observability self-hosted",
      "ai agent tracing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يحفظ Laminar تنفيذات الوكلاء كسجلات تتبّع تبحث فيها وتستعلم عنها بـ SQL وتقيّمها، على خادم Docker لديك أو في سحابته.** الصور المفتوحة برخصة Apache-2.0.",
    "quickAnswerTop": {
      "ar": {
        "question": "كيف تتتبّع وكلاء الذكاء الاصطناعي على خادمك؟",
        "answer": "انسخ المستودع وشغّله بـ Docker Compose ثم وجّه حزمة التطوير إلى نسختك.",
        "bullets": [
          "تفتح لوحة التحكم على localhost:5667.",
          "ميزات الذكاء الاصطناعي تحتاج إلى مزوّد نماذج تضبطه.",
          "يمكنك الاستعلام عن التتبّعات بلغة SQL."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Laminar",
        "anchor": "before-you-install"
      },
      {
        "label": "ماذا يفعل Laminar",
        "anchor": "what-is-laminar"
      },
      {
        "label": "التنزيل",
        "anchor": "get-it"
      },
      {
        "label": "السعر والترخيص",
        "anchor": "price"
      },
      {
        "label": "الخصوصية والاتصال بالشبكة",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "البدائل",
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
        "label": "مقالات ذات صلة",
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
            "text": "Laminar أداة مفتوحة المصدر لمراقبة وكلاء الذكاء الاصطناعي بالتتبّع والتقييم ولوحات المتابعة ووصول SQL."
          },
          {
            "type": "plain-terms",
            "text": "يسجّل كل خطوة قام بها وكيلك لتعرف سبب الخلل."
          }
        ],
        "items": [
          "المطوّر: LMNR AI, Inc. في سان فرانسيسكو.",
          "الإصدار 0.3.6 بتاريخ 13 ديسمبر 2026.",
          "الاستضافة الذاتية مجانية؛ السحابة تبدأ من 0 دولار ولها خطط مدفوعة.",
          "نجوم GitHub: " + starsFor('ar')('laminar') + "."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى صفحات المطوّر التي قُرئت في 2 يناير 2027. لم يثبّت PromptQuorum تطبيق Laminar ولم يشغّله ولم يختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Laminar",
        "content": "**تختلف إصدارات الاستضافة الذاتية، وأحد الإعدادات مفعّل افتراضيًا.**",
        "items": [
          "ترسل النسخة المستضافة ذاتيًا كل 6 ساعات إشعارًا بأعداد الصفوف والميزات المستخدمة وحالة الترخيص وما يصل إلى 20 نطاق بريد للمستخدمين؛ يوقفه `LAMINAR_TELEMETRY_DISABLED=true` في الواجهة الأمامية.",
          "بحسب جدول المطوّر لا تتضمن صور Docker Compose ميزة Signals ولا Laminar Agent ولا التنبيهات.",
          "يثبّت مخطط Helm صور المؤسسات برخصة Elastic License 2.0، وميزاتها تجريبية لمدة 30 يومًا.",
          "للإنتاج يوصي ملف README بالمنصة المُدارة أو ملف Compose الكامل."
        ],
        "note": "قُرئ في 2 يناير 2027؛ لم يثبّت PromptQuorum تطبيق Laminar ولم يختبره."
      },
      "overview": {
        "id": "what-is-laminar",
        "title": "ماذا يفعل Laminar",
        "content": [
          "**يجمع Laminar سجلات OpenTelemetry من أطر الوكلاء ويتيح البحث فيها وتقييمها.**",
          "يذكر ملف README كلًا من Vercel AI SDK وBrowser Use وStagehand وLangChain وOpenAI وAnthropic وGemini."
        ],
        "items": [
          "**الاستعلام:** SQL على السجلات والمقاطع والمقاييس والأحداث.",
          "**التقييم:** حزمة تطوير وسطر أوامر محليًا أو في CI.",
          "**وصول الوكلاء:** خادم MCP وواجهة أوامر لوكيل البرمجة.",
          "**البيانات:** لوحات ومجموعات بيانات وقوائم وسم."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "التنزيل",
        "content": [
          "**Docker Compose لجهاز واحد، أو Helm للعناقيد، أو الخدمة المستضافة.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "Docker Compose",
            "طريقة الحصول عليه": "`git clone` + `docker compose up -d`"
          },
          {
            "الخيار": "Kubernetes",
            "طريقة الحصول عليه": "[Helm chart](https://laminar.sh/docs/hosting-options)"
          },
          {
            "الخيار": "السحابة",
            "طريقة الحصول عليه": "[laminar.sh](https://laminar.sh)"
          },
          {
            "الخيار": "المصدر",
            "طريقة الحصول عليه": "[GitHub](https://github.com/lmnr-ai/lmnr), Apache-2.0"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[laminar.sh](https://laminar.sh)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[laminar.sh/policies/privacy](https://laminar.sh/policies/privacy)"
          }
        ],
        "note": "تُوجَّه حزمة التطوير إلى المنفذين 8000 و8001 على خادمك."
      },
      "price": {
        "id": "price",
        "title": "السعر والترخيص",
        "content": [
          "**استضافة الصور المفتوحة ذاتيًا مجانية، وللسحابة خطط مدفوعة.**"
        ],
        "items": [
          "Cloud Free: صفر دولار شهريًا، 1 غيغابايت، وصول 7 أيام، مشروع واحد ومقعد واحد.",
          "Cloud Pro: 30 دولارًا شهريًا مع 3 غيغابايت ثم دولاران لكل غيغابايت؛ وScale: 250 دولارًا شهريًا مع 100 غيغابايت، بالدولار الأمريكي.",
          "يُحاسَب مزوّد النماذج المستخدم لميزات الذكاء الاصطناعي على حدة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والاتصال بالشبكة",
        "content": [
          "**مع الصور المفتوحة تبقى السجلات على خوادمك، ويُرسل إشعار الاستخدام إلى Laminar.**"
        ],
        "items": [
          "بحسب المطوّر لا يتضمن الإشعار محتوى السجلات ولا يخزّن عنوان IP.",
          "في السحابة تعالج LMNR AI, Inc. سجلاتك نيابةً عنك وفق [إشعار الخصوصية](https://laminar.sh/policies/privacy).",
          "إذا ضبطت نموذجًا سحابيًا لميزات الذكاء الاصطناعي فسيستقبل المزوّد ما ترسله تلك الميزات.",
          "قد تحتوي السجلات على مطالبات وبيانات شخصية، فراجع مدة الحفظ وصلاحيات الوصول."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مطوّرون يصحّحون أخطاء الوكلاء ويريدون تحليل التنفيذات بـ SQL.**",
          "**فرق تريد إبقاء السجلات على بنيتها التحتية.**",
          "**لا يناسب من يريد الإشارات والتنبيهات في تثبيت ذاتي مجاني.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "البدائل",
        "content": [
          "**أدوات مراقبة أخرى في الدليل.**"
        ],
        "columns": [
          "التطبيق",
          "المنصات",
          "المهمة الرئيسية"
        ],
        "rows": [
          {
            "التطبيق": "[Langfuse](/ar/power-local-llm/langfuse-review)",
            "المنصات": "Docker, Cloud",
            "المهمة الرئيسية": "تتبّع وإدارة مطالبات وتقييم"
          },
          {
            "التطبيق": "[Phoenix](/ar/power-local-llm/phoenix-review)",
            "المنصات": "Windows, macOS, Linux",
            "المهمة الرئيسية": "تتبّع وتقييم تطبيقات النماذج"
          },
          {
            "التطبيق": "[OpenLIT](/ar/power-local-llm/openlit-review)",
            "المنصات": "Docker",
            "المهمة الرئيسية": "مراقبة النماذج عبر OpenTelemetry"
          },
          {
            "التطبيق": "Laminar",
            "المنصات": "Docker, Kubernetes, Cloud",
            "المهمة الرئيسية": "تتبّع الوكلاء مع SQL والتقييم"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Laminar مجاني؟",
            "a": "استضافة صور Apache-2.0 ذاتيًا مجانية، وللسحابة خطة بصفر دولار بحدود."
          },
          {
            "q": "هل تعمل ميزات الذكاء الاصطناعي بنموذج محلي؟",
            "a": "يعرض README إعدادًا لبوابة متوافقة مع OpenAI ويذكر vLLM؛ أما التتبّع نفسه فلا يحتاج إلى نموذج."
          },
          {
            "q": "ما هو lmnr؟",
            "a": "هو اسم حساب Laminar على GitHub وحزمه؛ والموقع laminar.sh."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Laminar الفرق التي تريد الاستعلام بنفسها عن سجلات وكلائها. تحقق من ميزات الصور المجانية وأوقف الإشعار إن تطلبت قواعدك ذلك. لم يختبره PromptQuorum."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Laminar](https://laminar.sh), قُرئ في 2 يناير 2027.",
          "[GitHub](https://github.com/lmnr-ai/lmnr), قُرئ في 2 يناير 2027.",
          "[GitHub releases](https://github.com/lmnr-ai/lmnr/releases), قُرئ في 2 يناير 2027.",
          "[Hosting options](https://laminar.sh/docs/hosting-options), قُرئ في 2 يناير 2027.",
          "[Self-hosting configuration](https://laminar.sh/docs/self-hosting/configuration), قُرئ في 2 يناير 2027.",
          "[Pricing](https://laminar.sh/pricing), قُرئ في 2 يناير 2027.",
          "[Privacy Notice](https://laminar.sh/policies/privacy), قُرئ في 2 يناير 2027.",
          "[Terms](https://laminar.sh/policies/terms), قُرئ في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "مقالات ذات صلة",
        "items": [
          "[Langfuse](/ar/power-local-llm/langfuse-review)",
          "[Phoenix](/ar/power-local-llm/phoenix-review)",
          "[أفضل وكلاء الذكاء الاصطناعي المحليين](/ar/power-local-llm/best-local-ai-agents)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    "originalSource": "https://laminar.sh",
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/laminar-review-hero-ko.webp",
    "title": "Laminar: 내 서버에서 AI 에이전트 실행 과정 추적",
    "seoTitle": "Laminar: 내 서버에서 AI 에이전트 실행을 추적",
    "intro": "Laminar는 AI 에이전트의 동작을 기록해 실행 내용을 검색, 조회, 평가할 수 있게 하는 오픈소스 플랫폼입니다. 현재 버전은 2026년 12월 13일의 0.3.6입니다. 이 글은 [제품 사이트](https://laminar.sh)와 [저장소](https://github.com/lmnr-ai/lmnr)를 바탕으로 하며, PromptQuorum은 설치하거나 실행하지 않았습니다.",
    "metaDescription": "Laminar는 AI 에이전트를 추적하고 평가하며 트레이스 SQL 조회와 MCP 접근을 지원합니다. Apache-2.0이며 Docker Compose로 직접 호스팅하거나 유료 클라우드를 씁니다.",
    "twitterDescription": "Laminar는 AI 에이전트를 추적하고 평가하며 트레이스 SQL 조회와 MCP 접근을 지원합니다. Apache-2.0이며 Docker Compose로 직접 호스팅하거나 유료 클라우드를 씁니다.",
    "audience": "AI 에이전트가 무엇을 했는지 보고 평가하려는 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Laminar 리뷰",
    "targetKeywords": [
      "laminar",
      "laminar review",
      "lmnr",
      "llm observability self-hosted",
      "ai agent tracing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Laminar는 에이전트 실행을 트레이스로 저장해 검색, SQL 조회, 평가를 할 수 있게 하며, 자체 Docker나 클라우드에서 씁니다.** 오픈소스 이미지는 Apache-2.0입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "내 서버에서 AI 에이전트를 추적하려면?",
        "answer": "저장소를 복제해 Docker Compose로 실행하고 SDK가 내 인스턴스를 가리키게 합니다.",
        "bullets": [
          "대시보드는 localhost:5667에서 열립니다.",
          "AI 기능에는 직접 설정한 모델 제공업체가 필요합니다.",
          "트레이스는 SQL로 조회할 수 있습니다."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Laminar 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "Laminar의 기능",
        "anchor": "what-is-laminar"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "가격과 라이선스",
        "anchor": "price"
      },
      {
        "label": "개인정보와 네트워크 사용",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "대안 비교",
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
            "text": "Laminar는 트레이스, 평가, 대시보드, SQL 접근을 갖춘 AI 에이전트용 오픈소스 관측 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "에이전트의 각 단계를 기록해 어디서 잘못됐는지 찾을 수 있게 합니다."
          }
        ],
        "items": [
          "개발사: LMNR AI, Inc. (샌프란시스코).",
          "버전 0.3.6, 2026년 12월 13일 출시.",
          "직접 호스팅은 무료, 클라우드는 0달러부터이며 유료 요금제가 있습니다.",
          "GitHub 스타 " + starsFor('ko')('laminar') + "개."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 2027년 1월 2일에 확인한 개발사 공개 페이지를 바탕으로 합니다. PromptQuorum은 Laminar을(를) 설치하거나 실행하거나 테스트하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Laminar 설치 전 확인 사항",
        "content": "**자체 호스팅 에디션마다 기능이 다르며, 기본으로 켜진 설정이 하나 있습니다.**",
        "items": [
          "자체 호스팅 Laminar는 6시간마다 행 개수, 사용 중인 기능, 라이선스 상태, 사용자 이메일 도메인 최대 20개를 보냅니다. 프런트엔드에 `LAMINAR_TELEMETRY_DISABLED=true`를 설정하면 멈춥니다.",
          "개발사 비교표에 따르면 Docker Compose 이미지에는 Signals, Laminar Agent, 알림이 없습니다.",
          "Helm 차트는 Elastic License 2.0의 엔터프라이즈 이미지를 설치하며 해당 기능은 30일 체험입니다.",
          "운영 환경에는 README가 관리형 플랫폼이나 전체 Compose 파일을 권장합니다."
        ],
        "note": "2027년 1월 2일 확인. PromptQuorum은 Laminar을(를) 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-laminar",
        "title": "Laminar의 기능",
        "content": [
          "**Laminar는 에이전트 프레임워크의 OpenTelemetry 트레이스를 수집해 검색하고 평가하게 합니다.**",
          "README는 Vercel AI SDK, Browser Use, Stagehand, LangChain, OpenAI, Anthropic, Gemini를 언급합니다."
        ],
        "items": [
          "**조회:** 트레이스, 스팬, 지표, 이벤트에 SQL.",
          "**평가:** SDK와 명령줄로 로컬이나 CI에서 실행.",
          "**에이전트 접근:** 코딩 에이전트용 MCP 서버와 CLI.",
          "**데이터:** 대시보드, 데이터셋, 라벨링 대기열."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**한 대는 Docker Compose, 클러스터는 Helm, 또는 호스팅 서비스를 씁니다.**"
        ],
        "columns": [
          "방법",
          "받는 곳"
        ],
        "rows": [
          {
            "방법": "Docker Compose",
            "받는 곳": "`git clone` + `docker compose up -d`"
          },
          {
            "방법": "Kubernetes",
            "받는 곳": "[Helm chart](https://laminar.sh/docs/hosting-options)"
          },
          {
            "방법": "클라우드",
            "받는 곳": "[laminar.sh](https://laminar.sh)"
          },
          {
            "방법": "소스",
            "받는 곳": "[GitHub](https://github.com/lmnr-ai/lmnr), Apache-2.0"
          },
          {
            "방법": "공식 웹사이트",
            "받는 곳": "[laminar.sh](https://laminar.sh)"
          },
          {
            "방법": "개인정보 처리방침",
            "받는 곳": "[laminar.sh/policies/privacy](https://laminar.sh/policies/privacy)"
          }
        ],
        "note": "SDK는 호스트의 8000번과 8001번 포트를 가리킵니다."
      },
      "price": {
        "id": "price",
        "title": "가격과 라이선스",
        "content": [
          "**오픈소스 이미지 자체 호스팅은 무료이며 클라우드에는 유료 요금제가 있습니다.**"
        ],
        "items": [
          "Cloud Free: 월 0달러, 데이터 1GB, 7일 조회, 프로젝트 1개, 사용자 1명.",
          "Cloud Pro: 월 30달러에 3GB, 초과 GB당 2달러. Scale: 월 250달러에 100GB이며 미국 달러로 청구됩니다.",
          "AI 기능에 쓰는 모델 제공업체 요금은 별도입니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 네트워크 사용",
        "content": [
          "**오픈소스 이미지에서는 트레이스가 내 서버에 남고, 사용 현황 신호는 Laminar로 전송됩니다.**"
        ],
        "items": [
          "개발사에 따르면 이 신호에는 트레이스 내용이 없고 IP 주소도 저장하지 않습니다.",
          "클라우드에서는 LMNR AI, Inc.가 이용자를 대신해 트레이스를 처리합니다([개인정보 고지](https://laminar.sh/policies/privacy)).",
          "AI 기능에 클라우드 모델을 설정하면 해당 제공업체가 필요한 데이터를 받습니다.",
          "트레이스에는 프롬프트와 개인정보가 담길 수 있으니 보관 기간과 접근 권한을 확인하세요."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**에이전트를 디버깅하며 실행 기록을 SQL로 분석하려는 개발자.**",
          "**트레이스를 자체 인프라에 두려는 팀.**",
          "**무료 자체 설치에서 신호와 알림을 원하는 경우에는 맞지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "대안 비교",
        "content": [
          "**디렉터리의 다른 관측 도구입니다.**"
        ],
        "columns": [
          "앱",
          "플랫폼",
          "주요 용도"
        ],
        "rows": [
          {
            "앱": "[Langfuse](/ko/power-local-llm/langfuse-review)",
            "플랫폼": "Docker, Cloud",
            "주요 용도": "트레이싱, 프롬프트, 평가"
          },
          {
            "앱": "[Phoenix](/ko/power-local-llm/phoenix-review)",
            "플랫폼": "Windows, macOS, Linux",
            "주요 용도": "LLM 앱 트레이싱과 평가"
          },
          {
            "앱": "[OpenLIT](/ko/power-local-llm/openlit-review)",
            "플랫폼": "Docker",
            "주요 용도": "OpenTelemetry 기반 LLM 모니터링"
          },
          {
            "앱": "Laminar",
            "플랫폼": "Docker, Kubernetes, Cloud",
            "주요 용도": "SQL과 평가를 갖춘 에이전트 추적"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Laminar는 무료인가요?",
            "a": "Apache-2.0 이미지를 직접 호스팅하면 무료이며, 클라우드에는 한도가 있는 0달러 요금제가 있습니다."
          },
          {
            "q": "AI 기능을 로컬 모델로 쓸 수 있나요?",
            "a": "README는 OpenAI 호환 게이트웨이 설정에서 vLLM을 예로 듭니다. 트레이싱 자체에는 모델이 필요 없습니다."
          },
          {
            "q": "lmnr는 무엇인가요?",
            "a": "Laminar의 GitHub 계정과 패키지 이름이며, 사이트는 laminar.sh입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "에이전트 트레이스를 직접 조회하려는 팀에 맞습니다. 무료 이미지에 포함된 기능을 확인하고, 규정상 필요하면 사용 현황 신호를 끄세요. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Laminar 사이트](https://laminar.sh), 2027년 1월 2일 확인.",
          "[GitHub](https://github.com/lmnr-ai/lmnr), 2027년 1월 2일 확인.",
          "[GitHub releases](https://github.com/lmnr-ai/lmnr/releases), 2027년 1월 2일 확인.",
          "[Hosting options](https://laminar.sh/docs/hosting-options), 2027년 1월 2일 확인.",
          "[Self-hosting configuration](https://laminar.sh/docs/self-hosting/configuration), 2027년 1월 2일 확인.",
          "[Pricing](https://laminar.sh/pricing), 2027년 1월 2일 확인.",
          "[Privacy Notice](https://laminar.sh/policies/privacy), 2027년 1월 2일 확인.",
          "[Terms](https://laminar.sh/policies/terms), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Langfuse](/ko/power-local-llm/langfuse-review)",
          "[Phoenix](/ko/power-local-llm/phoenix-review)",
          "[최고의 로컬 AI 에이전트](/ko/power-local-llm/best-local-ai-agents)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
