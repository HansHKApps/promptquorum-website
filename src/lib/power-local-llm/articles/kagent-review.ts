// kagent Review (kagent). Sources read 2027-01-02, no hands-on testing. See docs/name-search-facts/kagent.md.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://kagent.dev",
    "nugget": {
      "angle": "agents as Kubernetes resources, each in its own sandbox, with a local model option",
      "fact": "kagent defines agents as Kubernetes resources and can point them at a self-hosted Ollama server, which the project describes as keeping data inside the cluster.",
      "sourceUrl": "https://kagent.dev",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/kagent-review-hero-en.webp",
    "title": "kagent Review: AI Agents Inside Your Kubernetes Cluster",
    "seoTitle": "kagent Review: AI Agents Inside Your Kubernetes Cluster",
    "intro": "kagent is an open-source framework for building and running AI agents on Kubernetes, hosted as a Cloud Native Computing Foundation Sandbox project. The latest 1.x release is [1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1), dated 23 December 2026, and the code was last updated on 31 December 2026. This review rests on the [repository](https://github.com/kagent-dev/kagent) and the [documentation](https://kagent.dev/docs/kagent/1.x/setup/installation/), read on 2 January 2027; PromptQuorum has not installed or tested it.",
    "metaDescription": "kagent review: the open-source CNCF framework that runs AI agents on Kubernetes, with sandboxes, approval steps and local models via Ollama. Setup notes.",
    "twitterDescription": "kagent: AI agents as Kubernetes resources, with local models via Ollama.",
    "audience": "Platform and DevOps engineers who run Kubernetes.",
    "readTime": "5 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "kagent Review",
    "targetKeywords": [
      "kagent review",
      "kagent Kubernetes",
      "kagent Ollama",
      "AI agents Kubernetes",
      "CNCF agent framework",
      "kagent install",
      "DevOps AI agent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**kagent manages AI agents with the same Kubernetes tools you use for other workloads.** **A local Ollama server can supply the model.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can kagent run agents with a local model?",
        "answer": "Yes: the Ollama provider points agents at a self-hosted Ollama server, which needs no API key.",
        "bullets": [
          "Web interface and command-line tool.",
          "Tools connect through the Model Context Protocol.",
          "The web interface can ask you to approve or reject actions.",
          "Each agent runs in its own sandbox, according to the maker."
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
        "label": "Before You Install kagent",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is kagent?",
        "anchor": "what-is-kagent"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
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
            "text": "kagent is a Kubernetes-native framework that defines, runs and observes AI agents."
          },
          {
            "type": "plain-terms",
            "text": "You write an agent as a configuration file and the cluster runs it like any other service."
          }
        ],
        "items": [
          "Origin: open source under Apache 2.0, in the CNCF Sandbox.",
          "Tools: ready-made servers for Kubernetes, Helm, Istio, Argo, Prometheus, Grafana and Cilium.",
          "Model choice: OpenAI by default, or your own Ollama server to keep the model in house.",
          "Price: no charge for the software."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, release list and documentation. Nothing was installed or measured."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install kagent",
        "content": "**Check cluster version and model provider first.**",
        "items": [
          "Cluster: the [installation guide](https://kagent.dev/docs/kagent/1.x/setup/installation/) asks for Kubernetes 1.37 or later, plus kubectl and Helm 3.",
          "Upgrading: 1.0 and later cannot upgrade a 0.10.x installation in place.",
          "Provider: `kagent install` uses OpenAI unless you choose another one.",
          "Models: with [Ollama](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/), pick a model that supports function calling, otherwise tools fail.",
          "Agents can act on your cluster, so grant them only the permissions they need and keep approvals on for changes."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-kagent",
        "title": "What Is kagent?",
        "content": [
          "**An agent is a Kubernetes custom resource that joins instructions, tools and a model setting.** You can keep it in version control and deploy it through GitOps.",
          "Version 1.x runs agents on Agent Substrate, which suspends idle agents and resumes them later; PostgreSQL stores sessions and history."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Install the command-line tool, then let it deploy kagent into your cluster.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Cluster",
            "Details": "Kubernetes 1.37+ (or a local kind cluster)"
          },
          {
            "Item": "CLI",
            "Details": "`curl -sL https://kagent.dev/install | bash`"
          },
          {
            "Item": "Deploy",
            "Details": "`kagent install`, or the Helm charts"
          },
          {
            "Item": "Downloads",
            "Details": "[release 1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1)"
          },
          {
            "Item": "Website",
            "Details": "[kagent.dev](https://kagent.dev)"
          },
          {
            "Item": "Source code",
            "Details": "[kagent-dev/kagent](https://github.com/kagent-dev/kagent)"
          }
        ],
        "note": "A terminal and cluster administration knowledge are required."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the maker’s description; none has been tested here.**",
        "items": [
          "**Agent templates:** reuse instructions, tools and model settings.",
          "**Runtimes:** Go and Python development kits, Codex, Claude or a custom one.",
          "**Sessions:** keep history, suspend, resume or fork a conversation.",
          "**Tracing:** OpenTelemetry for model and tool calls.",
          "**APIs:** gRPC, A2A and MCP for other clients."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Where data goes depends on the model provider you configure.** With a hosted provider, prompts and tool results are sent to it.",
          "With a self-hosted Ollama server inside reach of the cluster, the model side stays on your infrastructure; tools you connect can still call outside services."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not inspected network traffic or audited the code."
          }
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
            "App": "[HolmesGPT](/power-local-llm/holmesgpt-review)",
            "Platforms": "macOS, Linux, Windows",
            "Price / license": "Free, Apache 2.0",
            "Key difference": "Agent that investigates cluster incidents"
          },
          {
            "App": "[CrewAI](/power-local-llm/crewai-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free, MIT",
            "Key difference": "Python framework for agent teams"
          },
          {
            "App": "[AutoGen](/power-local-llm/autogen-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free, MIT",
            "Key difference": "Multi-agent programming framework"
          }
        ],
        "note": "Choose kagent when the agents should live in the cluster. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is kagent free?",
            "a": "Yes; a hosted model provider bills separately."
          },
          {
            "q": "Do I need Kubernetes?",
            "a": "Yes, it is built around it; a local kind cluster works for trials."
          },
          {
            "q": "Which providers work besides Ollama?",
            "a": "OpenAI, Anthropic, Gemini, Vertex AI, Azure OpenAI, Amazon Bedrock and compatible endpoints."
          },
          {
            "q": "Is the 0.10 line still updated?",
            "a": "Yes, 0.10.8 appeared on 30 December 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "kagent suits platform teams that want agents versioned and observed like their other Kubernetes workloads. Start on a test cluster with read-only tools."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/kagent-dev/kagent), read 2 January 2027.",
          "[Release page](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1), read 2 January 2027.",
          "[Installation guide](https://kagent.dev/docs/kagent/1.x/setup/installation/), read 2 January 2027.",
          "[Model provider documentation](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/), read 2 January 2027.",
          "[Official site](https://kagent.dev), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[HolmesGPT Review](/power-local-llm/holmesgpt-review)",
          "[CrewAI Review](/power-local-llm/crewai-review)",
          "[AutoGen Review](/power-local-llm/autogen-review)",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "kagent Review: AI Agents Inside Your Kubernetes Cluster",
      "description": "kagent review: the open-source CNCF framework that runs AI agents on Kubernetes, with sandboxes, approval steps and local models via Ollama. Setup notes.",
      "url": "https://www.promptquorum.com/power-local-llm/kagent-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Advanced",
      "audience": {
        "@type": "Audience",
        "audienceType": "Platform and DevOps engineers who run Kubernetes."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "kagent"
        },
        {
          "@type": "Thing",
          "name": "AI agents"
        },
        {
          "@type": "Thing",
          "name": "Kubernetes"
        },
        {
          "@type": "Thing",
          "name": "Model Context Protocol"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/kagent-review"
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
          "name": "kagent Review",
          "item": "https://www.promptquorum.com/power-local-llm/kagent-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://kagent.dev",
    "nugget": {
      "angle": "agents as Kubernetes resources, each in its own sandbox, with a local model option",
      "fact": "kagent defines agents as Kubernetes resources and can point them at a self-hosted Ollama server, which the project describes as keeping data inside the cluster.",
      "sourceUrl": "https://kagent.dev",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/kagent-review-hero-de.webp",
    "title": "kagent Test: KI-Agenten im eigenen Kubernetes-Cluster",
    "seoTitle": "kagent: KI-Agenten im eigenen Kubernetes-Cluster",
    "intro": "kagent ist ein Open-Source-Framework, um KI-Agenten auf Kubernetes zu bauen und zu betreiben, geführt als Sandbox-Projekt der Cloud Native Computing Foundation. Die neueste 1.x-Version ist [1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1) vom 23. Dezember 2026, der Code wurde zuletzt am 31. Dezember 2026 geändert. Grundlage sind das [Repository](https://github.com/kagent-dev/kagent) und die [Dokumentation](https://kagent.dev/docs/kagent/1.x/setup/installation/), gelesen am 2. Januar 2027; PromptQuorum hat die Software weder installiert noch getestet.",
    "metaDescription": "kagent im Überblick: Open-Source-Framework der CNCF für KI-Agenten auf Kubernetes, mit Sandboxes, Freigaben und lokalen Modellen per Ollama. Mit Hinweisen.",
    "twitterDescription": "kagent: KI-Agenten als Kubernetes-Ressourcen, auch mit lokalen Modellen.",
    "audience": "Plattform- und DevOps-Fachleute mit Kubernetes.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "kagent im Test-Überblick",
    "targetKeywords": [
      "kagent Test",
      "kagent Kubernetes",
      "kagent Ollama",
      "KI-Agenten Kubernetes",
      "CNCF Agenten Framework",
      "kagent installieren"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**kagent verwaltet KI-Agenten mit denselben Kubernetes-Werkzeugen wie andere Workloads.** **Das Modell kann ein lokaler Ollama-Server liefern.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann kagent Agenten mit lokalem Modell betreiben?",
        "answer": "Ja: Der Ollama-Provider verbindet Agenten mit einem selbst gehosteten Ollama-Server ohne API-Schlüssel.",
        "bullets": [
          "Weboberfläche und Kommandozeile.",
          "Werkzeuge über das Model Context Protocol.",
          "In der Weboberfläche lassen sich Aktionen freigeben oder ablehnen.",
          "Laut Hersteller läuft jeder Agent in eigener Sandbox."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von kagent",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist kagent?",
        "anchor": "what-is-kagent"
      },
      {
        "label": "Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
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
            "text": "kagent ist ein Kubernetes-natives Framework, das KI-Agenten definiert, ausführt und beobachtbar macht."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben einen Agenten als Konfigurationsdatei, der Cluster betreibt ihn wie jeden Dienst."
          }
        ],
        "items": [
          "Herkunft: Open Source unter Apache 2.0, in der CNCF Sandbox.",
          "Werkzeuge: fertige Server für Kubernetes, Helm, Istio, Argo, Prometheus, Grafana und Cilium.",
          "Modellwahl: OpenAI als Standard oder ein eigener Ollama-Server im Haus.",
          "Preis: Die Software ist kostenlos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage: Repository, Release-Liste und Dokumentation. Nichts wurde installiert oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von kagent",
        "content": "**Prüfen Sie zuerst Cluster-Version und Modellanbieter.**",
        "items": [
          "Cluster: Die [Installationsanleitung](https://kagent.dev/docs/kagent/1.x/setup/installation/) verlangt Kubernetes 1.37 oder neuer sowie kubectl und Helm 3.",
          "Upgrade: Eine 0.10.x-Installation lässt sich nicht direkt auf 1.0 oder neuer heben.",
          "Anbieter: `kagent install` nutzt OpenAI, wenn Sie nichts anderes wählen.",
          "Modelle: Mit [Ollama](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/) ein Modell mit Function Calling wählen, sonst scheitern die Werkzeuge.",
          "Agenten können im Cluster handeln; vergeben Sie nur nötige Rechte und lassen Sie Änderungen freigeben."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-kagent",
        "title": "Was ist kagent?",
        "content": [
          "**Ein Agent ist eine Kubernetes Custom Resource aus Anweisungen, Werkzeugen und Modelleinstellung.** Er lässt sich versionieren und per GitOps ausrollen.",
          "Version 1.x führt Agenten auf Agent Substrate aus, das ruhende Agenten anhält und später fortsetzt; Sitzungen liegen in PostgreSQL."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Erst die Kommandozeile installieren, dann kagent in den Cluster ausrollen.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Cluster",
            "Details": "Kubernetes 1.37+ (auch lokal mit kind)"
          },
          {
            "Punkt": "CLI",
            "Details": "`curl -sL https://kagent.dev/install | bash`"
          },
          {
            "Punkt": "Ausrollen",
            "Details": "`kagent install` oder die Helm-Charts"
          },
          {
            "Punkt": "Downloads",
            "Details": "[Release 1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1)"
          },
          {
            "Punkt": "Website",
            "Details": "[kagent.dev](https://kagent.dev)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[kagent-dev/kagent](https://github.com/kagent-dev/kagent)"
          }
        ],
        "note": "Terminal und Kenntnisse der Cluster-Verwaltung sind nötig."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus der Herstellerbeschreibung; keine wurde hier getestet.**",
        "items": [
          "**Agent-Vorlagen:** Anweisungen, Werkzeuge und Modelleinstellungen wiederverwenden.",
          "**Laufzeiten:** Go- und Python-Kits, Codex, Claude oder eigene.",
          "**Sitzungen:** Verlauf behalten, anhalten, fortsetzen oder abzweigen.",
          "**Tracing:** OpenTelemetry für Modell- und Werkzeugaufrufe.",
          "**Schnittstellen:** gRPC, A2A und MCP für andere Clients."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Wohin Daten gehen, hängt vom eingestellten Modellanbieter ab.** Bei einem gehosteten Anbieter gehen Prompts und Werkzeugergebnisse dorthin.",
          "Mit einem selbst gehosteten Ollama-Server bleibt die Modellseite auf Ihrer Infrastruktur; angebundene Werkzeuge können trotzdem externe Dienste aufrufen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat weder den Netzwerkverkehr noch den Code geprüft."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[HolmesGPT](/de/power-local-llm/holmesgpt-review)",
            "Plattformen": "macOS, Linux, Windows",
            "Preis / Lizenz": "Kostenlos, Apache 2.0",
            "Hauptunterschied": "Agent für Vorfälle im Cluster"
          },
          {
            "App": "[CrewAI](/de/power-local-llm/crewai-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Hauptunterschied": "Python-Framework für Agententeams"
          },
          {
            "App": "[AutoGen](/de/power-local-llm/autogen-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Hauptunterschied": "Multi-Agenten-Framework"
          }
        ],
        "note": "kagent passt, wenn die Agenten im Cluster leben sollen. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist kagent kostenlos?",
            "a": "Ja; ein gehosteter Modellanbieter rechnet separat ab."
          },
          {
            "q": "Brauche ich Kubernetes?",
            "a": "Ja, darauf ist es gebaut; zum Ausprobieren reicht ein lokaler kind-Cluster."
          },
          {
            "q": "Welche Anbieter gehen außer Ollama?",
            "a": "OpenAI, Anthropic, Gemini, Vertex AI, Azure OpenAI, Amazon Bedrock und kompatible Endpunkte."
          },
          {
            "q": "Wird die Linie 0.10 noch gepflegt?",
            "a": "Ja, 0.10.8 erschien am 30. Dezember 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "kagent eignet sich für Plattformteams, die Agenten wie ihre übrigen Kubernetes-Workloads versionieren und beobachten wollen. Beginnen Sie auf einem Testcluster mit Nur-Lese-Werkzeugen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/kagent-dev/kagent), gelesen am 2. Januar 2027.",
          "[Release-Seite](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1), gelesen am 2. Januar 2027.",
          "[Installationsanleitung](https://kagent.dev/docs/kagent/1.x/setup/installation/), gelesen am 2. Januar 2027.",
          "[Dokumentation der Modellanbieter](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/), gelesen am 2. Januar 2027.",
          "[Offizielle Website](https://kagent.dev), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[HolmesGPT im Test-Überblick](/de/power-local-llm/holmesgpt-review)",
          "[CrewAI im Test-Überblick](/de/power-local-llm/crewai-review)",
          "[AutoGen im Test-Überblick](/de/power-local-llm/autogen-review)",
          "[Verzeichnis lokaler KI-Software](/de/directory): der gesamte Katalog."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://kagent.dev",
    "nugget": {
      "angle": "agents as Kubernetes resources, each in its own sandbox, with a local model option",
      "fact": "kagent defines agents as Kubernetes resources and can point them at a self-hosted Ollama server, which the project describes as keeping data inside the cluster.",
      "sourceUrl": "https://kagent.dev",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/kagent-review-hero-fr.webp",
    "title": "kagent : des agents IA dans votre cluster Kubernetes",
    "seoTitle": "kagent : des agents IA dans votre cluster Kubernetes",
    "intro": "kagent est un framework open source pour créer et exécuter des agents IA sur Kubernetes, hébergé comme projet Sandbox de la Cloud Native Computing Foundation. La dernière version 1.x est la [1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1) du 23 décembre 2026, et le code a été mis à jour le 31 décembre 2026. Cette présentation s’appuie sur le [dépôt](https://github.com/kagent-dev/kagent) et la [documentation](https://kagent.dev/docs/kagent/1.x/setup/installation/), consultés le 2 janvier 2027 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "kagent : le framework libre de la CNCF pour exécuter des agents IA sur Kubernetes, avec bacs à sable, validations et modèles locaux via Ollama. Limites.",
    "twitterDescription": "kagent : des agents IA en ressources Kubernetes, avec modèles locaux.",
    "audience": "Ingénieurs plateforme et DevOps qui exploitent Kubernetes.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Présentation de kagent",
    "targetKeywords": [
      "kagent avis",
      "kagent Kubernetes",
      "kagent Ollama",
      "agents IA Kubernetes",
      "framework agents CNCF",
      "installer kagent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**kagent gère des agents IA avec les mêmes outils Kubernetes que vos autres charges.** **Un serveur Ollama local peut fournir le modèle.**",
    "quickAnswerTop": {
      "fr": {
        "question": "kagent peut-il utiliser un modèle local ?",
        "answer": "Oui : le fournisseur Ollama relie les agents à un serveur Ollama auto-hébergé, sans clé d’API.",
        "bullets": [
          "Interface web et ligne de commande.",
          "Outils connectés via le Model Context Protocol.",
          "L’interface web permet d’approuver ou de refuser des actions.",
          "Selon l’éditeur, chaque agent a son propre bac à sable."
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
        "label": "Avant d’installer kagent",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que kagent ?",
        "anchor": "what-is-kagent"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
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
            "text": "kagent est un framework natif Kubernetes qui définit, exécute et observe des agents IA."
          },
          {
            "type": "plain-terms",
            "text": "Vous écrivez un agent comme un fichier de configuration, le cluster l’exécute comme tout service."
          }
        ],
        "items": [
          "Origine : open source sous Apache 2.0, projet Sandbox de la CNCF.",
          "Outils : serveurs prêts pour Kubernetes, Helm, Istio, Argo, Prometheus, Grafana et Cilium.",
          "Choix du modèle : OpenAI par défaut, ou votre propre serveur Ollama chez vous.",
          "Prix : logiciel gratuit."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, la liste des versions et la documentation. Rien n’a été installé ni mesuré."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer kagent",
        "content": "**Vérifiez d’abord la version du cluster et le fournisseur de modèle.**",
        "items": [
          "Cluster : le [guide d’installation](https://kagent.dev/docs/kagent/1.x/setup/installation/) exige Kubernetes 1.37 ou plus, avec kubectl et Helm 3.",
          "Mise à niveau : une installation 0.10.x ne peut pas passer directement à la 1.0 ou plus.",
          "Fournisseur : `kagent install` utilise OpenAI sauf autre choix.",
          "Modèles : avec [Ollama](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/), prenez un modèle gérant l’appel de fonctions, sinon les outils échouent.",
          "Les agents peuvent agir sur le cluster : limitez leurs droits et gardez la validation pour les modifications."
        ],
        "note": "Consulté le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-kagent",
        "title": "Qu’est-ce que kagent ?",
        "content": [
          "**Un agent est une ressource personnalisée Kubernetes réunissant consignes, outils et réglage du modèle.** On peut le versionner et le déployer en GitOps.",
          "La version 1.x exécute les agents sur Agent Substrate, qui suspend les agents inactifs puis les reprend ; PostgreSQL conserve les sessions."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": "**Installez l’outil en ligne de commande, puis déployez kagent dans le cluster.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Cluster",
            "Détails": "Kubernetes 1.37+ (ou kind en local)"
          },
          {
            "Élément": "CLI",
            "Détails": "`curl -sL https://kagent.dev/install | bash`"
          },
          {
            "Élément": "Déploiement",
            "Détails": "`kagent install` ou les charts Helm"
          },
          {
            "Élément": "Téléchargements",
            "Détails": "[version 1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1)"
          },
          {
            "Élément": "Site",
            "Détails": "[kagent.dev](https://kagent.dev)"
          },
          {
            "Élément": "Code source",
            "Détails": "[kagent-dev/kagent](https://github.com/kagent-dev/kagent)"
          }
        ],
        "note": "Un terminal et des compétences d’administration de cluster sont nécessaires."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent de la description de l’éditeur ; aucune n’a été testée ici.**",
        "items": [
          "**Modèles d’agents :** réutiliser consignes, outils et réglages.",
          "**Environnements :** kits Go et Python, Codex, Claude ou personnalisé.",
          "**Sessions :** conserver l’historique, suspendre, reprendre ou bifurquer.",
          "**Traçage :** OpenTelemetry pour les appels de modèle et d’outils.",
          "**Interfaces :** gRPC, A2A et MCP pour d’autres clients."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La destination des données dépend du fournisseur configuré.** Avec un fournisseur hébergé, prompts et résultats d’outils lui sont envoyés.",
          "Avec un serveur Ollama auto-hébergé, la partie modèle reste sur votre infrastructure ; les outils connectés peuvent toutefois appeler des services externes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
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
            "Application": "[HolmesGPT](/fr/power-local-llm/holmesgpt-review)",
            "Plateformes": "macOS, Linux, Windows",
            "Prix / licence": "Gratuit, Apache 2.0",
            "Différence principale": "Agent d’enquête sur les incidents"
          },
          {
            "Application": "[CrewAI](/fr/power-local-llm/crewai-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Framework Python d’équipes d’agents"
          },
          {
            "Application": "[AutoGen](/fr/power-local-llm/autogen-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Framework multi-agents"
          }
        ],
        "note": "kagent convient si les agents doivent vivre dans le cluster. Ces outils n’ont pas été comparés par des essais."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "kagent est-il gratuit ?",
            "a": "Oui ; un fournisseur de modèle hébergé facture à part."
          },
          {
            "q": "Faut-il Kubernetes ?",
            "a": "Oui, tout repose dessus ; un cluster kind local suffit pour essayer."
          },
          {
            "q": "Quels fournisseurs outre Ollama ?",
            "a": "OpenAI, Anthropic, Gemini, Vertex AI, Azure OpenAI, Amazon Bedrock et les points d’accès compatibles."
          },
          {
            "q": "La branche 0.10 est-elle maintenue ?",
            "a": "Oui, la 0.10.8 est sortie le 30 décembre 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "kagent convient aux équipes plateforme qui veulent versionner et observer leurs agents comme leurs autres charges Kubernetes. Commencez sur un cluster de test avec des outils en lecture seule."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/kagent-dev/kagent), consulté le 2 janvier 2027.",
          "[Page de version](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1), consulté le 2 janvier 2027.",
          "[Guide d’installation](https://kagent.dev/docs/kagent/1.x/setup/installation/), consulté le 2 janvier 2027.",
          "[Documentation des fournisseurs de modèles](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/), consulté le 2 janvier 2027.",
          "[Site officiel](https://kagent.dev), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de HolmesGPT](/fr/power-local-llm/holmesgpt-review)",
          "[Présentation de CrewAI](/fr/power-local-llm/crewai-review)",
          "[Présentation de AutoGen](/fr/power-local-llm/autogen-review)",
          "[Répertoire des logiciels d’IA locale](/fr/directory): le catalogue complet."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://kagent.dev",
    "nugget": {
      "angle": "agents as Kubernetes resources, each in its own sandbox, with a local model option",
      "fact": "kagent defines agents as Kubernetes resources and can point them at a self-hosted Ollama server, which the project describes as keeping data inside the cluster.",
      "sourceUrl": "https://kagent.dev",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/kagent-review-hero-es.webp",
    "title": "kagent: agentes de IA dentro de tu clúster Kubernetes",
    "seoTitle": "kagent: agentes de IA dentro de tu clúster Kubernetes",
    "intro": "kagent es un framework de código abierto para crear y ejecutar agentes de IA en Kubernetes, alojado como proyecto Sandbox de la Cloud Native Computing Foundation. La última versión 1.x es la [1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1), del 23 de diciembre de 2026, y el código se actualizó por última vez el 31 de diciembre de 2026. Este análisis se basa en el [repositorio](https://github.com/kagent-dev/kagent) y la [documentación](https://kagent.dev/docs/kagent/1.x/setup/installation/), consultados el 2 de enero de 2027; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "kagent: el framework libre de la CNCF para ejecutar agentes de IA en Kubernetes, con sandboxes, aprobaciones y modelos locales con Ollama. Requisitos.",
    "twitterDescription": "kagent: agentes de IA como recursos de Kubernetes, con modelos locales.",
    "audience": "Ingenieros de plataforma y DevOps que usan Kubernetes.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Análisis de kagent",
    "targetKeywords": [
      "kagent análisis",
      "kagent Kubernetes",
      "kagent Ollama",
      "agentes IA Kubernetes",
      "framework de agentes CNCF",
      "instalar kagent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**kagent gestiona agentes de IA con las mismas herramientas de Kubernetes que tus otras cargas.** **Un servidor Ollama local puede aportar el modelo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede kagent usar un modelo local?",
        "answer": "Sí: el proveedor Ollama conecta los agentes con un servidor Ollama propio, sin clave de API.",
        "bullets": [
          "Interfaz web y línea de comandos.",
          "Herramientas conectadas con Model Context Protocol.",
          "La interfaz web permite aprobar o rechazar acciones.",
          "Según el fabricante, cada agente tiene su propio sandbox."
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
        "label": "Antes de instalar kagent",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es kagent?",
        "anchor": "what-is-kagent"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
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
            "text": "kagent es un framework nativo de Kubernetes que define, ejecuta y observa agentes de IA."
          },
          {
            "type": "plain-terms",
            "text": "Escribes un agente como archivo de configuración y el clúster lo ejecuta como cualquier servicio."
          }
        ],
        "items": [
          "Origen: código abierto con Apache 2.0, proyecto Sandbox de la CNCF.",
          "Herramientas: servidores para Kubernetes, Helm, Istio, Argo, Prometheus, Grafana y Cilium.",
          "Modelo a elegir: OpenAI por defecto, o tu propio servidor Ollama en casa.",
          "Precio: el software es gratis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, las versiones y la documentación. No se instaló ni midió nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar kagent",
        "content": "**Comprueba primero la versión del clúster y el proveedor del modelo.**",
        "items": [
          "Clúster: la [guía de instalación](https://kagent.dev/docs/kagent/1.x/setup/installation/) exige Kubernetes 1.37 o superior, además de kubectl y Helm 3.",
          "Actualización: una instalación 0.10.x no puede pasar directamente a 1.0 o posterior.",
          "Proveedor: `kagent install` usa OpenAI si no eliges otro.",
          "Modelos: con [Ollama](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/), elige un modelo con llamada de funciones o las herramientas fallarán.",
          "Los agentes pueden actuar en el clúster: da solo los permisos necesarios y mantén la aprobación para cambios."
        ],
        "note": "Consultado el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-kagent",
        "title": "¿Qué es kagent?",
        "content": [
          "**Un agente es un recurso personalizado de Kubernetes que une instrucciones, herramientas y ajuste de modelo.** Puede versionarse y desplegarse con GitOps.",
          "La versión 1.x ejecuta los agentes en Agent Substrate, que suspende los inactivos y los reanuda; PostgreSQL guarda las sesiones."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": "**Instala la herramienta de línea de comandos y despliega kagent en el clúster.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Clúster",
            "Detalles": "Kubernetes 1.37+ (o kind en local)"
          },
          {
            "Elemento": "CLI",
            "Detalles": "`curl -sL https://kagent.dev/install | bash`"
          },
          {
            "Elemento": "Despliegue",
            "Detalles": "`kagent install` o los charts de Helm"
          },
          {
            "Elemento": "Descargas",
            "Detalles": "[versión 1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1)"
          },
          {
            "Elemento": "Web",
            "Detalles": "[kagent.dev](https://kagent.dev)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[kagent-dev/kagent](https://github.com/kagent-dev/kagent)"
          }
        ],
        "note": "Se necesitan terminal y conocimientos de administración de clústeres."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden de la descripción del fabricante; ninguna se ha probado aquí.**",
        "items": [
          "**Plantillas de agente:** reutiliza instrucciones, herramientas y ajustes.",
          "**Entornos:** kits de Go y Python, Codex, Claude o propio.",
          "**Sesiones:** guarda historial, suspende, reanuda o bifurca.",
          "**Trazas:** OpenTelemetry para llamadas a modelos y herramientas.",
          "**Interfaces:** gRPC, A2A y MCP para otros clientes."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El destino de los datos depende del proveedor configurado.** Con un proveedor alojado, los prompts y resultados se le envían.",
          "Con un servidor Ollama propio, la parte del modelo se queda en tu infraestructura; las herramientas conectadas pueden seguir llamando a servicios externos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[HolmesGPT](/es/power-local-llm/holmesgpt-review)",
            "Plataformas": "macOS, Linux, Windows",
            "Precio / licencia": "Gratis, Apache 2.0",
            "Diferencia principal": "Agente que investiga incidentes"
          },
          {
            "App": "[CrewAI](/es/power-local-llm/crewai-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia principal": "Framework Python de equipos de agentes"
          },
          {
            "App": "[AutoGen](/es/power-local-llm/autogen-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia principal": "Framework multiagente"
          }
        ],
        "note": "Elige kagent si los agentes deben vivir en el clúster. No se han probado estas herramientas entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis kagent?",
            "a": "Sí; un proveedor de modelos alojado factura aparte."
          },
          {
            "q": "¿Necesito Kubernetes?",
            "a": "Sí, se basa en él; para probar basta un clúster kind local."
          },
          {
            "q": "¿Qué proveedores hay además de Ollama?",
            "a": "OpenAI, Anthropic, Gemini, Vertex AI, Azure OpenAI, Amazon Bedrock y endpoints compatibles."
          },
          {
            "q": "¿Sigue mantenida la rama 0.10?",
            "a": "Sí, la 0.10.8 salió el 30 de diciembre de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "kagent encaja con equipos de plataforma que quieren versionar y observar agentes como sus otras cargas de Kubernetes. Empieza en un clúster de prueba con herramientas de solo lectura."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/kagent-dev/kagent), consultado el 2 de enero de 2027.",
          "[Página de la versión](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1), consultado el 2 de enero de 2027.",
          "[Guía de instalación](https://kagent.dev/docs/kagent/1.x/setup/installation/), consultado el 2 de enero de 2027.",
          "[Documentación de proveedores de modelos](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/), consultado el 2 de enero de 2027.",
          "[Sitio oficial](https://kagent.dev), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de HolmesGPT](/es/power-local-llm/holmesgpt-review)",
          "[Análisis de CrewAI](/es/power-local-llm/crewai-review)",
          "[Análisis de AutoGen](/es/power-local-llm/autogen-review)",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://kagent.dev",
    "nugget": {
      "angle": "agents as Kubernetes resources, each in its own sandbox, with a local model option",
      "fact": "kagent defines agents as Kubernetes resources and can point them at a self-hosted Ollama server, which the project describes as keeping data inside the cluster.",
      "sourceUrl": "https://kagent.dev",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/kagent-review-hero-pt.webp",
    "title": "kagent: agentes de IA dentro do seu cluster Kubernetes",
    "seoTitle": "kagent: agentes de IA dentro do seu cluster Kubernetes",
    "intro": "O kagent é um framework de código aberto para criar e executar agentes de IA no Kubernetes, mantido como projeto Sandbox da Cloud Native Computing Foundation. A versão 1.x mais recente é a [1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1), de 23 de dezembro de 2026, e o código foi atualizado pela última vez em 31 de dezembro de 2026. Esta análise se baseia no [repositório](https://github.com/kagent-dev/kagent) e na [documentação](https://kagent.dev/docs/kagent/1.x/setup/installation/), consultados em 2 de janeiro de 2027; a PromptQuorum não o instalou nem testou.",
    "metaDescription": "kagent: o framework de código aberto da CNCF para rodar agentes de IA no Kubernetes, com sandboxes, aprovações e modelos locais via Ollama. Requisitos.",
    "twitterDescription": "kagent: agentes de IA como recursos do Kubernetes, com modelos locais.",
    "audience": "Engenheiros de plataforma e DevOps que usam Kubernetes.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do kagent",
    "targetKeywords": [
      "kagent análise",
      "kagent Kubernetes",
      "kagent Ollama",
      "agentes de IA Kubernetes",
      "framework de agentes CNCF",
      "instalar kagent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O kagent gerencia agentes de IA com as mesmas ferramentas de Kubernetes das outras cargas.** **Um servidor Ollama local pode fornecer o modelo.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O kagent funciona com modelo local?",
        "answer": "Sim: o provedor Ollama liga os agentes a um servidor Ollama próprio, sem chave de API.",
        "bullets": [
          "Interface web e linha de comando.",
          "Ferramentas conectadas pelo Model Context Protocol.",
          "A interface web permite aprovar ou recusar ações.",
          "Segundo o fabricante, cada agente tem seu próprio sandbox."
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
        "label": "Antes de instalar o kagent",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o kagent?",
        "anchor": "what-is-kagent"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Funções",
        "anchor": "key-features"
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
        "label": "Leituras relacionadas",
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
            "text": "O kagent é um framework nativo do Kubernetes que define, executa e observa agentes de IA."
          },
          {
            "type": "plain-terms",
            "text": "Você escreve um agente como arquivo de configuração e o cluster o executa como qualquer serviço."
          }
        ],
        "items": [
          "Origem: código aberto sob Apache 2.0, projeto Sandbox da CNCF.",
          "Ferramentas: servidores para Kubernetes, Helm, Istio, Argo, Prometheus, Grafana e Cilium.",
          "Escolha de modelo: OpenAI por padrão, ou seu próprio servidor Ollama interno.",
          "Preço: o software é gratuito."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório, nas versões e na documentação. Nada foi instalado ou medido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o kagent",
        "content": "**Confira primeiro a versão do cluster e o provedor do modelo.**",
        "items": [
          "Cluster: o [guia de instalação](https://kagent.dev/docs/kagent/1.x/setup/installation/) exige Kubernetes 1.37 ou superior, além de kubectl e Helm 3.",
          "Atualização: uma instalação 0.10.x não pode ir direto para a 1.0 ou superior.",
          "Provedor: o `kagent install` usa OpenAI se você não escolher outro.",
          "Modelos: com o [Ollama](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/), escolha um modelo com chamada de funções, senão as ferramentas falham.",
          "Os agentes podem agir no cluster: conceda só o necessário e mantenha a aprovação para mudanças."
        ],
        "note": "Consultado em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-kagent",
        "title": "O que é o kagent?",
        "content": [
          "**Um agente é um recurso customizado do Kubernetes que une instruções, ferramentas e ajuste de modelo.** Pode ser versionado e implantado com GitOps.",
          "A versão 1.x executa os agentes no Agent Substrate, que suspende os ociosos e os retoma; o PostgreSQL guarda as sessões."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": "**Instale a ferramenta de linha de comando e implante o kagent no cluster.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Cluster",
            "Detalhes": "Kubernetes 1.37+ (ou kind local)"
          },
          {
            "Item": "CLI",
            "Detalhes": "`curl -sL https://kagent.dev/install | bash`"
          },
          {
            "Item": "Implantação",
            "Detalhes": "`kagent install` ou os charts Helm"
          },
          {
            "Item": "Downloads",
            "Detalhes": "[versão 1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1)"
          },
          {
            "Item": "Site",
            "Detalhes": "[kagent.dev](https://kagent.dev)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[kagent-dev/kagent](https://github.com/kagent-dev/kagent)"
          }
        ],
        "note": "São necessários terminal e conhecimento de administração de clusters."
      },
      "features": {
        "id": "key-features",
        "title": "Funções",
        "content": "**Estas funções vêm da descrição do fabricante; nenhuma foi testada aqui.**",
        "items": [
          "**Modelos de agente:** reaproveite instruções, ferramentas e ajustes.",
          "**Ambientes:** kits Go e Python, Codex, Claude ou próprio.",
          "**Sessões:** guarde o histórico, suspenda, retome ou ramifique.",
          "**Rastreamento:** OpenTelemetry para chamadas de modelo e ferramentas.",
          "**Interfaces:** gRPC, A2A e MCP para outros clientes."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O destino dos dados depende do provedor configurado.** Com um provedor hospedado, prompts e resultados são enviados a ele.",
          "Com um servidor Ollama próprio, a parte do modelo fica na sua infraestrutura; ferramentas conectadas ainda podem chamar serviços externos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[HolmesGPT](/pt/power-local-llm/holmesgpt-review)",
            "Plataformas": "macOS, Linux, Windows",
            "Preço / licença": "Grátis, Apache 2.0",
            "Principal diferença": "Agente que investiga incidentes"
          },
          {
            "App": "[CrewAI](/pt/power-local-llm/crewai-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "Framework Python de equipes de agentes"
          },
          {
            "App": "[AutoGen](/pt/power-local-llm/autogen-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "Framework multiagente"
          }
        ],
        "note": "Prefira o kagent se os agentes devem viver no cluster. As ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O kagent é gratuito?",
            "a": "Sim; um provedor de modelos hospedado cobra à parte."
          },
          {
            "q": "Preciso de Kubernetes?",
            "a": "Sim, ele é feito para isso; um cluster kind local serve para testar."
          },
          {
            "q": "Quais provedores há além do Ollama?",
            "a": "OpenAI, Anthropic, Gemini, Vertex AI, Azure OpenAI, Amazon Bedrock e endpoints compatíveis."
          },
          {
            "q": "A linha 0.10 ainda é mantida?",
            "a": "Sim, a 0.10.8 saiu em 30 de dezembro de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O kagent serve a equipes de plataforma que querem versionar e observar agentes como as demais cargas do Kubernetes. Comece em um cluster de teste com ferramentas somente leitura."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/kagent-dev/kagent), consultado em 2 de janeiro de 2027.",
          "[Página da versão](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1), consultado em 2 de janeiro de 2027.",
          "[Guia de instalação](https://kagent.dev/docs/kagent/1.x/setup/installation/), consultado em 2 de janeiro de 2027.",
          "[Documentação dos provedores de modelos](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/), consultado em 2 de janeiro de 2027.",
          "[Site oficial](https://kagent.dev), consultado em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do HolmesGPT](/pt/power-local-llm/holmesgpt-review)",
          "[Análise do CrewAI](/pt/power-local-llm/crewai-review)",
          "[Análise do AutoGen](/pt/power-local-llm/autogen-review)",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://kagent.dev",
    "nugget": {
      "angle": "agents as Kubernetes resources, each in its own sandbox, with a local model option",
      "fact": "kagent defines agents as Kubernetes resources and can point them at a self-hosted Ollama server, which the project describes as keeping data inside the cluster.",
      "sourceUrl": "https://kagent.dev",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/kagent-review-hero-ja.webp",
    "title": "kagentレビュー：Kubernetes内でAIエージェントを運用",
    "seoTitle": "kagentレビュー：KubernetesでAIエージェント運用",
    "intro": "kagentはKubernetes上でAIエージェントを作成・実行するオープンソースのフレームワークで、Cloud Native Computing FoundationのSandboxプロジェクトです。1.x系の最新版は2026年12月23日公開の[1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1)で、コードの最終更新は2026年12月31日です。本記事は2027年1月2日に確認した[リポジトリ](https://github.com/kagent-dev/kagent)と[ドキュメント](https://kagent.dev/docs/kagent/1.x/setup/installation/)に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "kagentはKubernetes上でAIエージェントを動かすCNCFのオープンソース基盤。サンドボックス、承認操作、Ollamaでのローカルモデル利用と導入要件を解説。",
    "twitterDescription": "kagent：AIエージェントをKubernetesで運用。ローカルモデルも可。",
    "audience": "Kubernetesを運用する基盤・DevOpsエンジニア。",
    "readTime": "約5分で読めます",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "kagentレビュー",
    "targetKeywords": [
      "kagent レビュー",
      "kagent Kubernetes",
      "kagent Ollama",
      "AIエージェント Kubernetes",
      "CNCF エージェント",
      "kagent インストール"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**kagentはAIエージェントを他のワークロードと同じKubernetesの道具で管理します。** **モデルはローカルのOllamaサーバーから使えます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "kagentはローカルモデルで動きますか",
        "answer": "動きます。Ollamaプロバイダーで自己ホストのOllamaサーバーを指定でき、APIキーは不要です。",
        "bullets": [
          "Web画面とCLIを用意。",
          "ツールはModel Context Protocolで接続。",
          "Web画面で操作の承認や却下ができます。",
          "開発元によれば各エージェントは専用サンドボックスで動きます。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "kagentを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "kagentとは",
        "anchor": "what-is-kagent"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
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
            "text": "kagentはAIエージェントの定義、実行、監視を行うKubernetesネイティブの基盤です。"
          },
          {
            "type": "plain-terms",
            "text": "エージェントを設定ファイルで書くと、クラスターが普通のサービスのように動かします。"
          }
        ],
        "items": [
          "出自：Apache 2.0のオープンソースでCNCF Sandbox。",
          "ツール：Kubernetes、Helm、Istio、Argo、Prometheus、Grafana、Cilium向けを同梱。",
          "モデルは選択式。既定はOpenAIで、自社のOllamaサーバーも使えます。",
          "価格：ソフトウェアは無料。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、リリース一覧、ドキュメントに基づきます。インストールや計測はしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "kagentを導入する前に",
        "content": "**まずクラスターの版とモデル提供元を確認してください。**",
        "items": [
          "クラスター：[インストールガイド](https://kagent.dev/docs/kagent/1.x/setup/installation/)はKubernetes 1.37以降とkubectl、Helm 3を求めています。",
          "アップグレード：0.10.x系から1.0以降へはそのまま移行できません。",
          "提供元：指定しなければ`kagent install`はOpenAIを使います。",
          "モデル：[Ollama](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/)では関数呼び出し対応モデルを選ばないとツールが失敗します。",
          "エージェントはクラスターを操作できるため、権限は最小限にし、変更は承認制にしましょう。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-kagent",
        "title": "kagentとは",
        "content": [
          "**エージェントは指示、ツール、モデル設定をまとめたKubernetesのカスタムリソースです。** バージョン管理してGitOpsで配布できます。",
          "1.x系はAgent Substrate上で動き、待機中のエージェントを停止して後で再開します。会話履歴はPostgreSQLに保存されます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**CLIを導入してから、クラスターにkagentを配置します。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "クラスター",
            "内容": "Kubernetes 1.37以降（kindも可）"
          },
          {
            "項目": "CLI",
            "内容": "`curl -sL https://kagent.dev/install | bash`"
          },
          {
            "項目": "配置",
            "内容": "`kagent install`またはHelmチャート"
          },
          {
            "項目": "ダウンロード",
            "内容": "[リリース1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1)"
          },
          {
            "項目": "公式サイト",
            "内容": "[kagent.dev](https://kagent.dev)"
          },
          {
            "項目": "ソースコード",
            "内容": "[kagent-dev/kagent](https://github.com/kagent-dev/kagent)"
          }
        ],
        "note": "端末操作とクラスター管理の知識が必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": "**以下は開発元の説明に基づく機能で、本記事では動作を確認していません。**",
        "items": [
          "**テンプレート：** 指示、ツール、モデル設定を再利用。",
          "**実行環境：** GoとPythonの開発キット、Codex、Claude、独自実装。",
          "**セッション：** 履歴の保持、停止、再開、分岐。",
          "**トレース：** モデルとツールの呼び出しをOpenTelemetryで追跡。",
          "**API：** gRPC、A2A、MCPで外部から接続。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**データの行き先は設定するモデル提供元で決まります。** クラウドの提供元を使えば、指示やツールの結果はそこへ送られます。",
          "自己ホストのOllamaならモデル側は自社基盤にとどまります。ただし接続したツールは外部サービスを呼ぶことがあります。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumは通信内容の調査やコード監査をしていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[HolmesGPT](/ja/power-local-llm/holmesgpt-review)",
            "対応環境": "macOS、Linux、Windows",
            "価格／ライセンス": "無料、Apache 2.0",
            "主な違い": "クラスター障害を調べるエージェント"
          },
          {
            "アプリ": "[CrewAI](/ja/power-local-llm/crewai-review)",
            "対応環境": "macOS、Windows、Linux",
            "価格／ライセンス": "無料、MIT",
            "主な違い": "Pythonのエージェントチーム基盤"
          },
          {
            "アプリ": "[AutoGen](/ja/power-local-llm/autogen-review)",
            "対応環境": "macOS、Windows、Linux",
            "価格／ライセンス": "無料、MIT",
            "主な違い": "マルチエージェント開発基盤"
          }
        ],
        "note": "エージェントをクラスター内に置くならkagentが向きます。各ツールの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "kagentは無料ですか",
            "a": "はい。クラウドのモデル提供元の料金は別です。"
          },
          {
            "q": "Kubernetesは必須ですか",
            "a": "はい。試すだけならローカルのkindクラスターで足ります。"
          },
          {
            "q": "Ollama以外の提供元は",
            "a": "OpenAI、Anthropic、Gemini、Vertex AI、Azure OpenAI、Amazon Bedrock、互換エンドポイントに対応します。"
          },
          {
            "q": "0.10系は今も更新されていますか",
            "a": "はい。2026年12月30日に0.10.8が公開されました。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "kagentは、エージェントを他のKubernetesワークロードと同じように管理・監視したいチーム向けです。まずはテスト用クラスターで読み取り専用ツールから始めてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/kagent-dev/kagent), 2027年1月2日閲覧。",
          "[リリースページ](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1), 2027年1月2日閲覧。",
          "[インストールガイド](https://kagent.dev/docs/kagent/1.x/setup/installation/), 2027年1月2日閲覧。",
          "[モデルプロバイダーの解説](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/), 2027年1月2日閲覧。",
          "[公式サイト](https://kagent.dev), 2027年1月2日閲覧。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[HolmesGPTレビュー](/ja/power-local-llm/holmesgpt-review)",
          "[CrewAIレビュー](/ja/power-local-llm/crewai-review)",
          "[AutoGenレビュー](/ja/power-local-llm/autogen-review)",
          "[ローカルAIソフトウェア一覧](/ja/directory): 全カタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://kagent.dev",
    "nugget": {
      "angle": "agents as Kubernetes resources, each in its own sandbox, with a local model option",
      "fact": "kagent defines agents as Kubernetes resources and can point them at a self-hosted Ollama server, which the project describes as keeping data inside the cluster.",
      "sourceUrl": "https://kagent.dev",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/kagent-review-hero-zh.webp",
    "title": "kagent 评测：在自己的 Kubernetes 集群里运行 AI 智能体",
    "seoTitle": "kagent 评测：Kubernetes 上的 AI 智能体",
    "intro": "kagent 是在 Kubernetes 上构建和运行 AI 智能体的开源框架，属于云原生计算基金会（CNCF）Sandbox 项目。1.x 系列最新版本为 2026年12月23日发布的 [1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1)，代码最后更新于 2026年12月31日。本文依据 2027年1月2日查阅的[代码仓库](https://github.com/kagent-dev/kagent)和[文档](https://kagent.dev/docs/kagent/1.x/setup/installation/)；PromptQuorum 未安装或测试该软件。",
    "metaDescription": "kagent 是 CNCF 的开源框架，在 Kubernetes 上运行 AI 智能体，提供沙箱、操作审批，并可通过 Ollama 使用本地模型。本文介绍版本要求、安装步骤和数据流向。",
    "twitterDescription": "kagent：以 Kubernetes 资源运行 AI 智能体，可用本地模型。",
    "audience": "运维 Kubernetes 的平台与 DevOps 工程师。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "kagent 评测",
    "targetKeywords": [
      "kagent 评测",
      "kagent Kubernetes",
      "kagent Ollama",
      "Kubernetes AI 智能体",
      "CNCF 智能体框架",
      "kagent 安装"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**kagent 用管理其他工作负载的同一套 Kubernetes 工具来管理 AI 智能体。** **模型可以来自本地 Ollama 服务器。**",
    "quickAnswerTop": {
      "zh": {
        "question": "kagent 能使用本地模型吗",
        "answer": "可以：Ollama 提供方让智能体连接自托管的 Ollama 服务器，无需 API 密钥。",
        "bullets": [
          "提供网页界面和命令行工具。",
          "工具通过 Model Context Protocol 连接。",
          "网页界面可批准或拒绝操作。",
          "开发方称每个智能体运行在独立沙箱中。"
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
        "label": "安装 kagent 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "kagent 是什么",
        "anchor": "what-is-kagent"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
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
            "text": "kagent 是用于定义、运行和观测 AI 智能体的 Kubernetes 原生框架。"
          },
          {
            "type": "plain-terms",
            "text": "把智能体写成配置文件，集群就像运行普通服务一样运行它。"
          }
        ],
        "items": [
          "来源：Apache 2.0 开源，CNCF Sandbox 项目。",
          "工具：自带面向 Kubernetes、Helm、Istio、Argo、Prometheus、Grafana、Cilium 的服务器。",
          "模型可选：默认 OpenAI，也可使用自有 Ollama 服务器。",
          "价格：软件免费。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据代码仓库、版本列表和文档。未做安装或测量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 kagent 之前",
        "content": "**先核对集群版本和模型提供方。**",
        "items": [
          "集群：[安装指南](https://kagent.dev/docs/kagent/1.x/setup/installation/)要求 Kubernetes 1.37 及以上，以及 kubectl 和 Helm 3。",
          "升级：0.10.x 安装不能原地升级到 1.0 及以上。",
          "提供方：若不指定，`kagent install` 使用 OpenAI。",
          "模型：使用 [Ollama](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/) 时要选支持函数调用的模型，否则工具会失败。",
          "智能体可以操作集群，请只授予必要权限，并对变更保留审批。"
        ],
        "note": "查阅日期：2027年1月2日。"
      },
      "overview": {
        "id": "what-is-kagent",
        "title": "kagent 是什么",
        "content": [
          "**智能体是一种 Kubernetes 自定义资源，包含指令、工具和模型设置。** 可纳入版本控制并用 GitOps 部署。",
          "1.x 版本在 Agent Substrate 上运行智能体，空闲时挂起、之后恢复；会话记录保存在 PostgreSQL。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**先安装命令行工具，再把 kagent 部署到集群。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "集群",
            "说明": "Kubernetes 1.37 及以上（本地可用 kind）"
          },
          {
            "项目": "CLI",
            "说明": "`curl -sL https://kagent.dev/install | bash`"
          },
          {
            "项目": "部署",
            "说明": "`kagent install` 或 Helm Chart"
          },
          {
            "项目": "下载",
            "说明": "[版本 1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1)"
          },
          {
            "项目": "官网",
            "说明": "[kagent.dev](https://kagent.dev)"
          },
          {
            "项目": "源代码",
            "说明": "[kagent-dev/kagent](https://github.com/kagent-dev/kagent)"
          }
        ],
        "note": "需要命令行和集群管理知识。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自开发方描述，本文未做测试。**",
        "items": [
          "**智能体模板：** 复用指令、工具和模型设置。",
          "**运行时：** Go 与 Python 开发包、Codex、Claude 或自定义。",
          "**会话：** 保留历史，可挂起、恢复或分叉。",
          "**链路追踪：** 用 OpenTelemetry 记录模型和工具调用。",
          "**接口：** 通过 gRPC、A2A 和 MCP 对接其他客户端。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**数据去向取决于所配置的模型提供方。** 使用云端提供方时，提示词和工具结果会发送给对方。",
          "使用自托管 Ollama 时，模型部分留在自有基础设施上；但接入的工具仍可能调用外部服务。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[HolmesGPT](/zh/power-local-llm/holmesgpt-review)",
            "平台": "macOS、Linux、Windows",
            "价格/许可证": "免费，Apache 2.0",
            "主要区别": "排查集群故障的智能体"
          },
          {
            "应用": "[CrewAI](/zh/power-local-llm/crewai-review)",
            "平台": "macOS、Windows、Linux",
            "价格/许可证": "免费，MIT",
            "主要区别": "Python 智能体团队框架"
          },
          {
            "应用": "[AutoGen](/zh/power-local-llm/autogen-review)",
            "平台": "macOS、Windows、Linux",
            "价格/许可证": "免费，MIT",
            "主要区别": "多智能体开发框架"
          }
        ],
        "note": "希望智能体运行在集群内时可选 kagent。这些工具未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "kagent 免费吗",
            "a": "免费；云端模型提供方另行收费。"
          },
          {
            "q": "必须有 Kubernetes 吗",
            "a": "是的，它围绕 Kubernetes 构建；试用可用本地 kind 集群。"
          },
          {
            "q": "除 Ollama 外支持哪些提供方",
            "a": "OpenAI、Anthropic、Gemini、Vertex AI、Azure OpenAI、Amazon Bedrock 及兼容接口。"
          },
          {
            "q": "0.10 系列还在更新吗",
            "a": "在更新，0.10.8 于 2026年12月30日发布。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "kagent 适合希望像管理其他 Kubernetes 工作负载一样管理和观测智能体的平台团队。建议先在测试集群上使用只读工具。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[代码仓库与 README](https://github.com/kagent-dev/kagent), 2027年1月2日查阅。",
          "[版本发布页](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1), 2027年1月2日查阅。",
          "[安装指南](https://kagent.dev/docs/kagent/1.x/setup/installation/), 2027年1月2日查阅。",
          "[模型提供方文档](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/), 2027年1月2日查阅。",
          "[官方网站](https://kagent.dev), 2027年1月2日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[HolmesGPT 评测](/zh/power-local-llm/holmesgpt-review)",
          "[CrewAI 评测](/zh/power-local-llm/crewai-review)",
          "[AutoGen 评测](/zh/power-local-llm/autogen-review)",
          "[本地AI软件目录](/zh/directory): 完整目录。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://kagent.dev",
    "nugget": {
      "angle": "agents as Kubernetes resources, each in its own sandbox, with a local model option",
      "fact": "kagent defines agents as Kubernetes resources and can point them at a self-hosted Ollama server, which the project describes as keeping data inside the cluster.",
      "sourceUrl": "https://kagent.dev",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/kagent-review-hero-ar.webp",
    "title": "مراجعة kagent: وكلاء ذكاء اصطناعي داخل عنقود Kubernetes",
    "seoTitle": "kagent: وكلاء ذكاء اصطناعي داخل عنقود Kubernetes",
    "intro": "kagent إطار مفتوح المصدر لبناء وكلاء الذكاء الاصطناعي وتشغيلهم على Kubernetes، وهو مشروع Sandbox في مؤسسة الحوسبة السحابية الأصلية (CNCF). أحدث إصدار من سلسلة 1.x هو [1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1) بتاريخ 23 ديسمبر 2026، وآخر تحديث للشيفرة في 31 ديسمبر 2026. تستند هذه المراجعة إلى [المستودع](https://github.com/kagent-dev/kagent) و[التوثيق](https://kagent.dev/docs/kagent/1.x/setup/installation/) المطّلع عليهما في 2 يناير 2027، ولم تثبّت PromptQuorum الإطار ولم تختبره.",
    "metaDescription": "kagent إطار مفتوح المصدر من CNCF لتشغيل وكلاء الذكاء الاصطناعي على Kubernetes مع بيئات معزولة وموافقات ونماذج محلية عبر Ollama ومتطلبات التثبيت.",
    "twitterDescription": "kagent: وكلاء كموارد Kubernetes مع نماذج محلية.",
    "audience": "مهندسو المنصات وDevOps الذين يديرون Kubernetes.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة kagent",
    "targetKeywords": [
      "مراجعة kagent",
      "kagent Kubernetes",
      "kagent Ollama",
      "وكلاء ذكاء اصطناعي",
      "إطار وكلاء CNCF",
      "تثبيت kagent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يدير kagent الوكلاء بأدوات Kubernetes نفسها التي تدير بها بقية الأحمال.** **ويمكن أن يأتي النموذج من خادم Ollama محلي.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل kagent مع نموذج محلي؟",
        "answer": "نعم: يوجّه مزود Ollama الوكلاء إلى خادم Ollama تستضيفه بنفسك دون مفتاح API.",
        "bullets": [
          "واجهة ويب وأداة سطر أوامر.",
          "ترتبط الأدوات عبر Model Context Protocol.",
          "تتيح واجهة الويب الموافقة على الإجراءات أو رفضها.",
          "تقول الجهة المطوّرة إن لكل وكيل بيئة معزولة خاصة."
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
        "label": "قبل تثبيت kagent",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو kagent؟",
        "anchor": "what-is-kagent"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "مسار البيانات والخصوصية",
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
            "text": "kagent إطار أصيل في Kubernetes لتعريف الوكلاء وتشغيلهم ومراقبتهم."
          },
          {
            "type": "plain-terms",
            "text": "تكتب الوكيل كملف إعداد فيشغّله العنقود مثل أي خدمة."
          }
        ],
        "items": [
          "المصدر: مفتوح برخصة Apache 2.0 ضمن CNCF Sandbox.",
          "الأدوات: خوادم جاهزة لـ Kubernetes وHelm وIstio وArgo وPrometheus وGrafana وCilium.",
          "اختيار النموذج: OpenAI افتراضياً أو خادم Ollama الخاص بك.",
          "السعر: البرنامج مجاني."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى المستودع وقائمة الإصدارات والتوثيق. لم يُثبَّت أو يُقَس شيء."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت kagent",
        "content": "**تحقّق أولاً من إصدار العنقود ومزود النموذج.**",
        "items": [
          "العنقود: يشترط [دليل التثبيت](https://kagent.dev/docs/kagent/1.x/setup/installation/) الإصدار 1.37 أو أحدث من Kubernetes مع kubectl وHelm 3.",
          "الترقية: لا يمكن ترقية تثبيت 0.10.x مباشرة إلى 1.0 فأحدث.",
          "المزود: يستخدم `kagent install` خدمة OpenAI ما لم تختر غيرها.",
          "النماذج: مع [Ollama](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/) اختر نموذجاً يدعم استدعاء الدوال وإلا فشلت الأدوات.",
          "يستطيع الوكلاء التصرف في العنقود، فامنحهم أقل الصلاحيات وأبقِ الموافقة على التغييرات."
        ],
        "note": "اطُّلع عليها في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-kagent",
        "title": "ما هو kagent؟",
        "content": [
          "**الوكيل مورد مخصص في Kubernetes يجمع التعليمات والأدوات وإعداد النموذج.** ويمكن حفظه في إدارة الإصدارات ونشره عبر GitOps.",
          "يشغّل الإصدار 1.x الوكلاء على Agent Substrate الذي يعلّق الخاملين ويستأنفهم، وتُحفظ الجلسات في PostgreSQL."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**ثبّت أداة سطر الأوامر ثم انشر kagent في العنقود.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "العنقود",
            "التفاصيل": "Kubernetes 1.37+ (أو kind محلياً)"
          },
          {
            "البند": "CLI",
            "التفاصيل": "`curl -sL https://kagent.dev/install | bash`"
          },
          {
            "البند": "النشر",
            "التفاصيل": "`kagent install` أو حزم Helm"
          },
          {
            "البند": "التنزيل",
            "التفاصيل": "[الإصدار 1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[kagent.dev](https://kagent.dev)"
          },
          {
            "البند": "الشيفرة",
            "التفاصيل": "[kagent-dev/kagent](https://github.com/kagent-dev/kagent)"
          }
        ],
        "note": "يلزم استخدام الطرفية ومعرفة بإدارة العناقيد."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الوظائف من وصف الجهة المطوّرة ولم يُختبر أي منها هنا.**",
        "items": [
          "**قوالب الوكلاء:** إعادة استخدام التعليمات والأدوات والإعدادات.",
          "**بيئات التشغيل:** حزم Go وPython أو Codex أو Claude أو مخصصة.",
          "**الجلسات:** حفظ السجل والتعليق والاستئناف والتفريع.",
          "**التتبع:** OpenTelemetry لاستدعاءات النماذج والأدوات.",
          "**الواجهات:** gRPC وA2A وMCP لعملاء آخرين."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**وجهة البيانات تحددها خدمة النموذج التي تضبطها.** فمع مزود مستضاف تُرسل إليه التعليمات ونتائج الأدوات.",
          "ومع خادم Ollama ذاتي الاستضافة يبقى جانب النموذج على بنيتك، لكن الأدوات المتصلة قد تستدعي خدمات خارجية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تفحص PromptQuorum حركة الشبكة ولم تدقّق الشيفرة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[HolmesGPT](/ar/power-local-llm/holmesgpt-review)",
            "المنصات": "macOS وLinux وWindows",
            "السعر / الترخيص": "مجاني، Apache 2.0",
            "الفرق الأساسي": "وكيل يحقق في حوادث العنقود"
          },
          {
            "التطبيق": "[CrewAI](/ar/power-local-llm/crewai-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "مجاني، MIT",
            "الفرق الأساسي": "إطار Python لفرق الوكلاء"
          },
          {
            "التطبيق": "[AutoGen](/ar/power-local-llm/autogen-review)",
            "المنصات": "macOS وWindows وLinux",
            "السعر / الترخيص": "مجاني، MIT",
            "الفرق الأساسي": "إطار برمجة متعدد الوكلاء"
          }
        ],
        "note": "اختر kagent إذا وجب أن يعيش الوكلاء داخل العنقود. لم تُختبر هذه الأدوات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل kagent مجاني؟",
            "a": "نعم، ويفوتر مزود النموذج المستضاف على حدة."
          },
          {
            "q": "هل أحتاج إلى Kubernetes؟",
            "a": "نعم، فهو مبني عليه، ويكفي عنقود kind محلي للتجربة."
          },
          {
            "q": "ما المزودون غير Ollama؟",
            "a": "OpenAI وAnthropic وGemini وVertex AI وAzure OpenAI وAmazon Bedrock والنقاط المتوافقة."
          },
          {
            "q": "هل ما زالت سلسلة 0.10 تُحدَّث؟",
            "a": "نعم، صدر 0.10.8 في 30 ديسمبر 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب kagent فرق المنصات التي تريد إدارة الوكلاء ومراقبتهم مثل بقية أحمال Kubernetes. ابدأ على عنقود اختبار بأدوات للقراءة فقط."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/kagent-dev/kagent), اطُّلع عليه في 2 يناير 2027.",
          "[صفحة الإصدار](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1), اطُّلع عليه في 2 يناير 2027.",
          "[دليل التثبيت](https://kagent.dev/docs/kagent/1.x/setup/installation/), اطُّلع عليه في 2 يناير 2027.",
          "[توثيق مزودي النماذج](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/), اطُّلع عليه في 2 يناير 2027.",
          "[الموقع الرسمي](https://kagent.dev), اطُّلع عليه في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة HolmesGPT](/ar/power-local-llm/holmesgpt-review)",
          "[مراجعة CrewAI](/ar/power-local-llm/crewai-review)",
          "[مراجعة AutoGen](/ar/power-local-llm/autogen-review)",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://kagent.dev",
    "nugget": {
      "angle": "agents as Kubernetes resources, each in its own sandbox, with a local model option",
      "fact": "kagent defines agents as Kubernetes resources and can point them at a self-hosted Ollama server, which the project describes as keeping data inside the cluster.",
      "sourceUrl": "https://kagent.dev",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/kagent-review-hero-ko.webp",
    "title": "kagent 리뷰: 내 Kubernetes 클러스터에서 AI 에이전트 운영",
    "seoTitle": "kagent 리뷰: Kubernetes에서 AI 에이전트 운영",
    "intro": "kagent는 Kubernetes에서 AI 에이전트를 만들고 실행하는 오픈 소스 프레임워크이며 Cloud Native Computing Foundation의 Sandbox 프로젝트입니다. 최신 1.x 버전은 2026년 12월 23일의 [1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1)이며 코드는 2026년 12월 31일에 마지막으로 갱신되었습니다. 이 글은 2027년 1월 2일에 확인한 [저장소](https://github.com/kagent-dev/kagent)와 [문서](https://kagent.dev/docs/kagent/1.x/setup/installation/)를 바탕으로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "kagent는 Kubernetes에서 AI 에이전트를 실행하는 CNCF 오픈 소스 프레임워크입니다. 샌드박스, 승인 절차, Ollama 로컬 모델, 설치 요건을 정리했습니다.",
    "twitterDescription": "kagent: 에이전트를 Kubernetes 리소스로, 로컬 모델 지원.",
    "audience": "Kubernetes를 운영하는 플랫폼·DevOps 엔지니어.",
    "readTime": "읽는 시간 5분",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "kagent 리뷰",
    "targetKeywords": [
      "kagent 리뷰",
      "kagent Kubernetes",
      "kagent Ollama",
      "Kubernetes AI 에이전트",
      "CNCF 에이전트 프레임워크",
      "kagent 설치"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**kagent는 다른 워크로드와 같은 Kubernetes 도구로 AI 에이전트를 관리합니다.** **모델은 로컬 Ollama 서버에서 가져올 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "kagent는 로컬 모델로 동작하나요",
        "answer": "가능합니다. Ollama 제공자로 직접 호스팅한 Ollama 서버를 지정하며 API 키가 필요 없습니다.",
        "bullets": [
          "웹 화면과 명령줄 도구 제공.",
          "도구는 Model Context Protocol로 연결.",
          "웹 화면에서 작업을 승인하거나 거절할 수 있습니다.",
          "개발사에 따르면 에이전트마다 별도 샌드박스에서 실행됩니다."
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
        "label": "kagent 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "kagent란",
        "anchor": "what-is-kagent"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
            "text": "kagent는 AI 에이전트를 정의하고 실행하며 관찰하는 Kubernetes 네이티브 프레임워크입니다."
          },
          {
            "type": "plain-terms",
            "text": "에이전트를 설정 파일로 작성하면 클러스터가 일반 서비스처럼 실행합니다."
          }
        ],
        "items": [
          "출처: Apache 2.0 오픈 소스, CNCF Sandbox.",
          "도구: Kubernetes, Helm, Istio, Argo, Prometheus, Grafana, Cilium용 서버 포함.",
          "모델 선택: 기본은 OpenAI이며 직접 운영하는 Ollama 서버도 쓸 수 있습니다.",
          "가격: 소프트웨어는 무료."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "저장소, 릴리스 목록, 문서를 바탕으로 했습니다. 설치나 측정은 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "kagent 설치 전 확인",
        "content": "**먼저 클러스터 버전과 모델 제공자를 확인하세요.**",
        "items": [
          "클러스터: [설치 안내](https://kagent.dev/docs/kagent/1.x/setup/installation/)는 Kubernetes 1.37 이상과 kubectl, Helm 3을 요구합니다.",
          "업그레이드: 0.10.x 설치는 1.0 이상으로 바로 올릴 수 없습니다.",
          "제공자: 지정하지 않으면 `kagent install`은 OpenAI를 사용합니다.",
          "모델: [Ollama](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/)에서는 함수 호출을 지원하는 모델을 골라야 도구가 동작합니다.",
          "에이전트는 클러스터를 조작할 수 있으므로 최소 권한만 주고 변경에는 승인을 두세요."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-kagent",
        "title": "kagent란",
        "content": [
          "**에이전트는 지시문, 도구, 모델 설정을 묶은 Kubernetes 커스텀 리소스입니다.** 버전 관리하고 GitOps로 배포할 수 있습니다.",
          "1.x 버전은 Agent Substrate에서 에이전트를 실행해 유휴 시 멈췄다가 다시 시작하며, 세션은 PostgreSQL에 저장됩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**명령줄 도구를 설치한 뒤 클러스터에 kagent를 배포합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "클러스터",
            "내용": "Kubernetes 1.37+ (로컬 kind 가능)"
          },
          {
            "항목": "CLI",
            "내용": "`curl -sL https://kagent.dev/install | bash`"
          },
          {
            "항목": "배포",
            "내용": "`kagent install` 또는 Helm 차트"
          },
          {
            "항목": "다운로드",
            "내용": "[릴리스 1.1.1](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1)"
          },
          {
            "항목": "웹사이트",
            "내용": "[kagent.dev](https://kagent.dev)"
          },
          {
            "항목": "소스 코드",
            "내용": "[kagent-dev/kagent](https://github.com/kagent-dev/kagent)"
          }
        ],
        "note": "터미널과 클러스터 관리 지식이 필요합니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**다음 기능은 개발사 설명에 따른 것이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**에이전트 템플릿:** 지시문, 도구, 모델 설정 재사용.",
          "**런타임:** Go·Python 개발 키트, Codex, Claude 또는 자체 구현.",
          "**세션:** 기록 유지, 일시 중지, 재개, 분기.",
          "**추적:** 모델·도구 호출을 OpenTelemetry로 기록.",
          "**API:** gRPC, A2A, MCP로 다른 클라이언트 연결."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**데이터가 어디로 가는지는 설정한 모델 제공자에 달려 있습니다.** 호스팅 제공자를 쓰면 프롬프트와 도구 결과가 전송됩니다.",
          "직접 호스팅한 Ollama를 쓰면 모델 쪽은 내 인프라에 남지만, 연결한 도구는 외부 서비스를 호출할 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 네트워크 트래픽을 조사하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[HolmesGPT](/ko/power-local-llm/holmesgpt-review)",
            "플랫폼": "macOS, Linux, Windows",
            "가격 / 라이선스": "무료, Apache 2.0",
            "주요 차이": "클러스터 장애 조사 에이전트"
          },
          {
            "앱": "[CrewAI](/ko/power-local-llm/crewai-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "Python 에이전트 팀 프레임워크"
          },
          {
            "앱": "[AutoGen](/ko/power-local-llm/autogen-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "멀티 에이전트 프레임워크"
          }
        ],
        "note": "에이전트를 클러스터 안에 두려면 kagent가 맞습니다. 도구끼리 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "kagent는 무료인가요",
            "a": "네, 호스팅 모델 제공자 요금은 별도입니다."
          },
          {
            "q": "Kubernetes가 필수인가요",
            "a": "네, 이를 기반으로 합니다. 시험에는 로컬 kind 클러스터면 됩니다."
          },
          {
            "q": "Ollama 외의 제공자는",
            "a": "OpenAI, Anthropic, Gemini, Vertex AI, Azure OpenAI, Amazon Bedrock, 호환 엔드포인트를 지원합니다."
          },
          {
            "q": "0.10 계열도 갱신되나요",
            "a": "네, 2026년 12월 30일에 0.10.8이 나왔습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "kagent는 에이전트를 다른 Kubernetes 워크로드처럼 버전 관리하고 관찰하려는 플랫폼 팀에 맞습니다. 테스트 클러스터에서 읽기 전용 도구부터 시작하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/kagent-dev/kagent), 2027년 1월 2일 확인.",
          "[릴리스 페이지](https://github.com/kagent-dev/kagent/releases/tag/v1.1.1), 2027년 1월 2일 확인.",
          "[설치 안내](https://kagent.dev/docs/kagent/1.x/setup/installation/), 2027년 1월 2일 확인.",
          "[모델 제공자 문서](https://kagent.dev/docs/kagent/1.x/setup/model-providers/ollama/), 2027년 1월 2일 확인.",
          "[공식 사이트](https://kagent.dev), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[HolmesGPT 리뷰](/ko/power-local-llm/holmesgpt-review)",
          "[CrewAI 리뷰](/ko/power-local-llm/crewai-review)",
          "[AutoGen 리뷰](/ko/power-local-llm/autogen-review)",
          "[로컬 AI 소프트웨어 목록](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
