// HolmesGPT Review (CNCF Sandbox SRE agent for incident investigation; Ollama support experimental)
// Slug: holmesgpt-review
// Sources read 2026-12-25 (no hands-on testing): https://holmesgpt.dev/latest/installation/cli-installation/, https://holmesgpt.dev/latest/ai-providers/ollama/, https://holmesgpt.dev/latest/ai-providers/openai-compatible/, https://github.com/HolmesGPT/holmesgpt#readme, https://github.com/HolmesGPT/holmesgpt/releases/latest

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
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://holmesgpt.dev",
    nugget: {
      angle: "finds likely root causes from your own logs, metrics and alerts",
      fact: "The README says HolmesGPT queries data sources such as Prometheus, Grafana, Loki and Kubernetes with read-only access and RBAC, and can pull alerts and write findings back.",
      sourceUrl: "https://github.com/HolmesGPT/holmesgpt#readme",
      readDate: "2027-01-01"
    },
    title: "HolmesGPT Review: Root Causes From Your Logs and Metrics",
    seoTitle: "HolmesGPT Review: Root Causes From Your Logs and Metrics",
    intro: "[HolmesGPT](https://holmesgpt.dev/) is an open-source agent that investigates production incidents and looks for root causes across Kubernetes, VMs, cloud services and databases. It is a CNCF Sandbox project.",
    metaDescription: "HolmesGPT review: an open-source CNCF Sandbox agent that queries logs, metrics and alerts and explains likely root causes. Setup, local models and limits.",
    twitterDescription: "HolmesGPT review: an open-source CNCF Sandbox agent that queries logs, metrics and alerts and explains likely root causes. Setup, local models and limits.",
    audience: "SRE and platform engineers who want an AI incident investigator and are weighing a local model against a hosted one.",
    readTime: "6 min read",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "HolmesGPT Review",
    targetKeywords: [
      "holmesgpt review",
      "holmesgpt ollama",
      "holmesgpt local ai",
      "holmesgpt local llm",
      "ai sre agent kubernetes"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**HolmesGPT queries your live logs, metrics and alerts itself and writes up a likely root cause, and it is designed for read-only access that respects your RBAC permissions, according to the [README](https://github.com/HolmesGPT/holmesgpt#readme).** It runs on your own machine or cluster and can also talk to a local model.",
    quickAnswerTop: {
      en: {
        question: "What makes HolmesGPT worth trying?",
        answer: "You ask why something is failing and the agent pulls the evidence from tools you already run, including Prometheus, Grafana, Loki and Kubernetes, then explains the likely cause. Kubernetes is not required.",
        bullets: [
          "Free and open source under Apache-2.0.",
          "A CNCF Sandbox project, originally created by Robusta.Dev.",
          "Works with hosted providers and with model servers you run yourself.",
          "What it reads from your systems goes to the model you choose."
        ],
        updatedDate: "2027-01"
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
        label: "What Is HolmesGPT?",
        anchor: "what-is"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up HolmesGPT",
        anchor: "setup"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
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
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Limits to Know",
        anchor: "limits"
      },
      {
        label: "Competitors and Alternatives",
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
            text: "HolmesGPT is a command-line and in-cluster agent that queries your observability tools and explains what is wrong."
          },
          {
            type: "plain-terms",
            text: "You ask why something is failing, and the agent pulls logs, metrics and status from your systems and writes up a likely cause."
          }
        ],
        items: [
          "Version 0.50.0 (19 December 2026); the pre-release 0.51.0-alpha followed on 28 December 2026.",
          "Local models: Ollama and OpenAI-compatible servers are documented; Ollama is labeled experimental.",
          "Access: the README says the agent is read-only and respects RBAC permissions.",
          "License and origin: Apache-2.0, originally created by Robusta.Dev."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested HolmesGPT. This review rests on the project’s documentation, README and releases."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**What you need:** Homebrew, pipx or Docker, access to the systems you want investigated, and a model that supports tool calling.",
          "**Known limits:** the Ollama page recommends a hosted model first; small local models may fail to call tools properly.",
          "**Be careful with:** the optional Kubernetes remediation toolset, which can apply changes such as scaling, rollbacks and edits.",
          "**When another tool fits better:** for coding work use a coding agent; for serving models on Kubernetes use a serving operator (see the alternatives)."
        ]
      },
      overview: {
        id: "what-is",
        title: "What Is HolmesGPT?",
        content: [
          "**HolmesGPT runs an agentic loop: it asks a model what to check, queries live data with built-in toolsets and repeats until it has an explanation.** Toolsets cover Kubernetes, Prometheus, Grafana, Loki, Elasticsearch, cloud providers, databases and many others, and you can add your own.",
          "It can fetch alerts from AlertManager, PagerDuty, OpsGenie or Jira and write findings back. An operator mode runs scheduled health checks in the background. Slack and Teams use goes through the Robusta platform."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Install the command-line tool with one command, or run it from a container.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Download",
            "How to get it": "`brew tap robusta-dev/homebrew-holmesgpt` then `brew install holmesgpt`, or `pipx install holmesgpt`; Docker and [release archives](https://github.com/HolmesGPT/holmesgpt/releases/latest) for macOS (Apple Silicon), Linux and Windows"
          },
          {
            Option: "Website",
            "How to get it": "[holmesgpt.dev](https://holmesgpt.dev/)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)"
          },
          {
            Option: "Price",
            "How to get it": "Free, Apache-2.0 license"
          },
          {
            Option: "Privacy",
            "How to get it": "No separate privacy page found; model choice decides where data goes"
          }
        ],
        note: "The web interface is offered through the Robusta platform, as a service or self-hosted."
      },
      setup: {
        id: "setup",
        title: "How to Set Up HolmesGPT",
        content: [
          "**The order follows the CLI installation and provider pages.**"
        ],
        numberedItems: [
          "Install with `brew tap robusta-dev/homebrew-holmesgpt` → `brew install holmesgpt`, or with `pipx install holmesgpt` ([CLI installation](https://holmesgpt.dev/latest/installation/cli-installation/)).",
          "Check the install with `holmes ask --help`.",
          "Choose a model: set your provider API key, or point Holmes at a model server you run.",
          "For Ollama, start `ollama serve`, pull a model, set `OLLAMA_API_BASE=\"http://localhost:11434\"` and pass `--model=\"ollama_chat/<model>\"`.",
          "Ask your first question, for example `holmes ask \"what pods are failing?\"`."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**Your model and server must support function calling.**"
        ],
        items: [
          "**Ollama:** documented, but the [Ollama page](https://holmesgpt.dev/latest/ai-providers/ollama/) calls it experimental and recommends testing with a hosted model first.",
          "**OpenAI-compatible servers:** set `OPENAI_API_BASE`, any placeholder `OPENAI_API_KEY` if none is needed, and `--model=\"openai/<model>\"` ([docs](https://holmesgpt.dev/latest/ai-providers/openai-compatible/)).",
          "**Helm:** in-cluster Ollama must run as a service that `OLLAMA_API_BASE` points to."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "Ask why a pod is failing or stays pending and read the evidence the agent gathered.",
          "Let it fetch an alert from AlertManager, PagerDuty, OpsGenie or Jira and write findings back.",
          "Run scheduled health checks or deployment verification with operator mode.",
          "Add your own toolset for a system that is not built in."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using a model without function calling:** the docs warn it may invent answers.",
          "**Starting with a local model before any baseline:** try a hosted one first, as the Ollama page suggests, or compare on known incidents.",
          "**Upgrading a Helm install without an API key:** since 0.49.0 the HTTP API requires one by default.",
          "**Custom certificate authority:** pass the certificate base64-encoded in `CERTIFICATE`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Data gathered from your systems goes into the prompt, so the model you pick determines where logs and configuration travel.** With a hosted provider they leave your network; with a model server you run yourself the inference stays on your hardware.",
          "Connected data sources keep their own network calls, and some toolsets reach hosted services."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limits to Know",
        items: [
          "**Memory cap for tools:** each shell tool call is limited (800 MB on x86_64, 1500 MB on ARM by default), and the docs note macOS ignores the cap.",
          "**Quality depends on the model:** the project publishes its own evaluation results.",
          "**Ollama setups** run through LiteLLM; the docs suggest the OpenAI-compatible endpoint if a model causes trouble."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "License",
          "Key difference"
        ],
        rows: [
          {
            App: "[Goose](/power-local-llm/goose-review)",
            License: "Apache-2.0",
            "Key difference": "General-purpose agent for desktop and command line that can use local models."
          },
          {
            App: "[OpenCode](/power-local-llm/opencode-review)",
            License: "MIT",
            "Key difference": "Terminal coding agent; aimed at code rather than live incidents."
          },
          {
            App: "[LLMKube](/power-local-llm/llmkube-review)",
            License: "Apache-2.0",
            "Key difference": "Kubernetes operator for serving local models; it does not investigate incidents."
          }
        ],
        note: "Check each project’s current license and platforms on its own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Do I need Kubernetes?",
            a: "No. The README says it works with VMs, bare metal, cloud services and containers too."
          },
          {
            q: "Which local server should I try besides Ollama?",
            a: "The OpenAI-compatible page covers local inference servers, provided they support function calling."
          },
          {
            q: "Is HolmesGPT a Robusta product?",
            a: "It was originally created by Robusta.Dev and is now a CNCF Sandbox project; Robusta also offers a platform built around it."
          },
          {
            q: "Can HolmesGPT run with a local LLM?",
            a: "Yes, through Ollama or any OpenAI-compatible server, provided the model supports function calling. The documentation calls Ollama support experimental and says results can be inconsistent, so test on incidents whose cause you already know."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "HolmesGPT is an actively developed, open incident investigator with a wide set of data sources. For a team that can use a hosted model it is straightforward to evaluate. If logs must stay in house, plan time to test a tool-calling model on known incidents, because the project itself calls its Ollama route experimental."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[holmesgpt.dev: CLI installation](https://holmesgpt.dev/latest/installation/cli-installation/): installation documentation, read 1 January 2027.",
          "[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/): local model setup, read 1 January 2027.",
          "[holmesgpt.dev: OpenAI-compatible models](https://holmesgpt.dev/latest/ai-providers/openai-compatible/): provider setup, read 1 January 2027.",
          "[README](https://github.com/HolmesGPT/holmesgpt#readme): features, data sources and access model, read 1 January 2027.",
          "[Releases](https://github.com/HolmesGPT/holmesgpt/releases): versions and dates, read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Goose Review](/power-local-llm/goose-review) — General-purpose agent for desktop and command line that can use local models.",
          "[OpenCode Review](/power-local-llm/opencode-review) — Terminal coding agent; aimed at code rather than live incidents.",
          "[LLMKube Review](/power-local-llm/llmkube-review) — Kubernetes operator for serving local models; it does not investigate incidents.",
          "[Local AI App Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "HolmesGPT Review: Root Causes From Your Logs and Metrics",
      description: "HolmesGPT review: an open-source CNCF Sandbox agent that queries logs, metrics and alerts and explains likely root causes. Setup, local models and limits.",
      url: "https://www.promptquorum.com/power-local-llm/holmesgpt-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Advanced",
      proficiencyLevel: "Advanced",
      about: [
        {
          "@type": "SoftwareApplication",
          name: "HolmesGPT",
          url: "https://holmesgpt.dev",
          softwareVersion: "0.50.0",
          operatingSystem: "macOS, Linux, Windows",
          license: "Apache-2.0"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/holmesgpt-review"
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
          name: "HolmesGPT Review",
          item: "https://www.promptquorum.com/power-local-llm/holmesgpt-review"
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
    theme: "Local AI Agents & Tool Use",
    title: "HolmesGPT Review: Ursachen aus Logs und Metriken finden",
    seoTitle: "HolmesGPT Review: Ursachen aus Logs und Metriken finden",
    intro: "[HolmesGPT](https://holmesgpt.dev/) ist ein quelloffener Agent, der Produktionsstörungen untersucht und nach Ursachen in Kubernetes, VMs, Cloud-Diensten und Datenbanken sucht. Er ist ein CNCF-Sandbox-Projekt.",
    metaDescription: "HolmesGPT Review: quelloffener CNCF-Sandbox-Agent, der Logs, Metriken und Alarme abfragt und wahrscheinliche Ursachen erklärt. Einrichtung und Grenzen.",
    twitterDescription: "HolmesGPT Review: quelloffener CNCF-Sandbox-Agent, der Logs, Metriken und Alarme abfragt und wahrscheinliche Ursachen erklärt. Einrichtung und Grenzen.",
    audience: "SRE- und Plattform-Teams, die einen KI-Störungsermittler suchen und lokale gegen gehostete Modelle abwägen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "HolmesGPT Review",
    targetKeywords: [
      "holmesgpt review",
      "HolmesGPT Review",
      "HolmesGPT Ollama",
      "HolmesGPT lokale KI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**HolmesGPT fragt Ihre laufenden Logs, Metriken und Alarme selbst ab und beschreibt eine wahrscheinliche Ursache; laut [README](https://github.com/HolmesGPT/holmesgpt#readme) ist er auf reinen Lesezugriff unter Beachtung Ihrer RBAC-Rechte ausgelegt.** Er läuft auf eigenem Rechner oder Cluster und kann auch ein lokales Modell nutzen.",
    quickAnswerTop: {
      de: {
        question: "Warum lohnt sich HolmesGPT?",
        answer: "Sie fragen, warum etwas ausfällt, und der Agent holt die Belege aus Werkzeugen, die Sie schon betreiben, etwa Prometheus, Grafana, Loki und Kubernetes, und erklärt die wahrscheinliche Ursache. Kubernetes ist nicht nötig.",
        bullets: [
          "Kostenlos und quelloffen unter Apache-2.0.",
          "CNCF-Sandbox-Projekt, ursprünglich von Robusta.Dev entwickelt.",
          "Nutzt gehostete Anbieter und selbst betriebene Modellserver.",
          "Was er aus Ihren Systemen liest, geht an das gewählte Modell."
        ],
        updatedDate: "2027-01"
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
        label: "Was ist HolmesGPT?",
        anchor: "what-is"
      },
      {
        label: "Herunterladen und installieren",
        anchor: "get-it"
      },
      {
        label: "HolmesGPT einrichten",
        anchor: "setup"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-models"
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
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Einschränkungen",
        anchor: "limits"
      },
      {
        label: "Alternativen im Vergleich",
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
            text: "HolmesGPT ist ein Agent für Kommandozeile und Cluster, der Ihre Monitoring-Werkzeuge abfragt und erklärt, was nicht stimmt."
          },
          {
            type: "plain-terms",
            text: "Sie fragen, warum etwas ausfällt, und der Agent holt Logs, Metriken und Zustände und beschreibt eine wahrscheinliche Ursache."
          }
        ],
        items: [
          "Version 0.50.0 (19. Dezember 2026); am 28. Dezember 2026 folgte die Vorabversion 0.51.0-alpha.",
          "Lokale Modelle: Ollama und OpenAI-kompatible Server sind dokumentiert; Ollama ist als experimentell markiert.",
          "Zugriff: Laut README liest der Agent nur und beachtet RBAC-Berechtigungen.",
          "Lizenz und Herkunft: Apache-2.0, ursprünglich von Robusta.Dev."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat HolmesGPT nicht selbst getestet. Diese Rezension stützt sich auf die Dokumentation, das README und die Releases des Projekts."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Voraussetzungen:** Homebrew, pipx oder Docker, Zugriff auf die zu untersuchenden Systeme und ein Modell mit Tool Calling.",
          "**Bekannte Grenzen:** Die Ollama-Seite empfiehlt zuerst ein gehostetes Modell; kleine lokale Modelle rufen Tools womöglich falsch auf.",
          "**Vorsicht bei:** dem optionalen Kubernetes-Remediation-Toolset, das Änderungen wie Skalierung, Rollbacks und Bearbeitungen anwenden kann.",
          "**Wann ein anderes Tool besser passt:** für Code ein Coding-Agent, für das Ausliefern von Modellen auf Kubernetes ein Serving-Operator (siehe Alternativen)."
        ]
      },
      overview: {
        id: "what-is",
        title: "Was ist HolmesGPT?",
        content: [
          "**HolmesGPT arbeitet in einer Agentenschleife: Er lässt ein Modell entscheiden, was zu prüfen ist, fragt mit eingebauten Toolsets Live-Daten ab und wiederholt das bis zur Erklärung.** Toolsets gibt es für Kubernetes, Prometheus, Grafana, Loki, Elasticsearch, Cloud-Anbieter, Datenbanken und mehr; eigene lassen sich ergänzen.",
          "Er kann Alarme aus AlertManager, PagerDuty, OpsGenie oder Jira holen und Befunde zurückschreiben. Ein Operator-Modus führt geplante Health-Checks aus. Slack und Teams laufen über die Robusta-Plattform."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Herunterladen und installieren",
        content: [
          "**Installieren Sie das Kommandozeilen-Tool mit einem Befehl oder starten Sie es als Container.**"
        ],
        columns: [
          "Option",
          "So geht es"
        ],
        rows: [
          {
            Option: "Download",
            "So geht es": "`brew tap robusta-dev/homebrew-holmesgpt`, dann `brew install holmesgpt`, oder `pipx install holmesgpt`; Docker und [Release-Archive](https://github.com/HolmesGPT/holmesgpt/releases/latest) für macOS (Apple Silicon), Linux und Windows"
          },
          {
            Option: "Website",
            "So geht es": "[holmesgpt.dev](https://holmesgpt.dev/)"
          },
          {
            Option: "Quellcode",
            "So geht es": "[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)"
          },
          {
            Option: "Preis",
            "So geht es": "Kostenlos, Lizenz Apache-2.0"
          },
          {
            Option: "Datenschutz",
            "So geht es": "Keine eigene Datenschutzseite gefunden; die Modellwahl bestimmt den Datenweg"
          }
        ],
        note: "Die Weboberfläche gibt es über die Robusta-Plattform, als Dienst oder selbst gehostet."
      },
      setup: {
        id: "setup",
        title: "HolmesGPT einrichten",
        content: [
          "**Die Reihenfolge folgt den Seiten zur CLI-Installation und zu den Anbietern.**"
        ],
        numberedItems: [
          "Installieren Sie mit `brew tap robusta-dev/homebrew-holmesgpt` → `brew install holmesgpt` oder mit `pipx install holmesgpt` ([CLI-Installation](https://holmesgpt.dev/latest/installation/cli-installation/)).",
          "Prüfen Sie die Installation mit `holmes ask --help`.",
          "Wählen Sie ein Modell: API-Schlüssel eines Anbieters setzen oder Holmes auf Ihren Modellserver richten.",
          "Für Ollama `ollama serve` starten, ein Modell laden, `OLLAMA_API_BASE=\"http://localhost:11434\"` setzen und `--model=\"ollama_chat/<modell>\"` übergeben.",
          "Stellen Sie die erste Frage, zum Beispiel `holmes ask \"what pods are failing?\"`."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        content: [
          "**Modell und Server müssen Function Calling unterstützen.**"
        ],
        items: [
          "**Ollama:** dokumentiert, aber laut [Ollama-Seite](https://holmesgpt.dev/latest/ai-providers/ollama/) experimentell; dort wird empfohlen, zuerst mit einem gehosteten Modell zu testen.",
          "**OpenAI-kompatible Server:** `OPENAI_API_BASE` setzen, bei Bedarf einen Platzhalter als `OPENAI_API_KEY`, dazu `--model=\"openai/<modell>\"` ([Doku](https://holmesgpt.dev/latest/ai-providers/openai-compatible/)).",
          "**Helm:** Ollama muss im Cluster als Dienst laufen, auf den `OLLAMA_API_BASE` zeigt."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "Fragen, warum ein Pod ausfällt oder wartet, und die gesammelten Belege lesen.",
          "Einen Alarm aus AlertManager, PagerDuty, OpsGenie oder Jira holen und Ergebnisse zurückschreiben lassen.",
          "Mit dem Operator-Modus geplante Health-Checks oder Deployment-Prüfungen ausführen.",
          "Für ein nicht eingebautes System ein eigenes Toolset ergänzen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Ein Modell ohne Function Calling verwenden:** Laut Doku kann es Antworten erfinden.",
          "**Ohne Vergleichswert mit einem lokalen Modell starten:** Zuerst ein gehostetes Modell testen, wie es die Ollama-Seite rät, oder an bekannten Störungen vergleichen.",
          "**Helm-Installation ohne API-Schlüssel aktualisieren:** Seit 0.49.0 verlangt die HTTP-API standardmäßig einen.",
          "**Eigene Zertifizierungsstelle:** Das Zertifikat base64-kodiert in `CERTIFICATE` übergeben."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Aus Ihren Systemen gesammelte Daten landen im Prompt, daher bestimmt das Modell, wohin Logs und Konfiguration wandern.** Bei einem gehosteten Anbieter verlassen sie Ihr Netz; mit eigenem Modellserver bleibt die Inferenz auf Ihrer Hardware.",
          "Angebundene Datenquellen stellen eigene Netzverbindungen her, und manche Toolsets greifen auf gehostete Dienste zu."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Einschränkungen",
        items: [
          "**Speichergrenze für Tools:** Jeder Shell-Aufruf ist begrenzt (standardmäßig 800 MB auf x86_64, 1500 MB auf ARM); laut Doku ignoriert macOS die Grenze.",
          "**Die Qualität hängt vom Modell ab:** Das Projekt veröffentlicht eigene Evaluationsergebnisse.",
          "**Ollama-Setups** laufen über LiteLLM; bei Problemen empfiehlt die Doku den OpenAI-kompatiblen Endpunkt."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "App",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Goose](/de/power-local-llm/goose-review)",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Allzweck-Agent für Desktop und Kommandozeile, auch mit lokalen Modellen."
          },
          {
            App: "[OpenCode](/de/power-local-llm/opencode-review)",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Coding-Agent im Terminal; für Code statt für laufende Störungen."
          },
          {
            App: "[LLMKube](/de/power-local-llm/llmkube-review)",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Kubernetes-Operator zum Ausliefern lokaler Modelle; er untersucht keine Störungen."
          }
        ],
        note: "Prüfen Sie die aktuelle Lizenz und Plattformen auf der Seite des jeweiligen Projekts."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Brauche ich Kubernetes?",
            a: "Nein. Laut README funktioniert es auch mit VMs, Bare Metal, Cloud-Diensten und Containern."
          },
          {
            q: "Welcher lokale Server außer Ollama?",
            a: "Die Seite zu OpenAI-kompatiblen Modellen nennt lokale Inferenzserver, sofern sie Function Calling unterstützen."
          },
          {
            q: "Ist HolmesGPT ein Robusta-Produkt?",
            a: "Es wurde ursprünglich von Robusta.Dev entwickelt und ist heute ein CNCF-Sandbox-Projekt; Robusta bietet auch eine Plattform dazu an."
          },
          {
            q: "Läuft HolmesGPT mit einem lokalen LLM?",
            a: "Ja, über Ollama oder einen OpenAI-kompatiblen Server, wenn das Modell Function Calling unterstützt. Laut Dokumentation ist die Ollama-Unterstützung experimentell und die Ergebnisse können schwanken; testen Sie an Störungen mit bekannter Ursache."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "HolmesGPT ist ein aktiv entwickelter, offener Störungsermittler mit vielen Datenquellen. Teams, die ein gehostetes Modell nutzen dürfen, können ihn leicht erproben. Müssen Logs im Haus bleiben, planen Sie Zeit ein, ein Modell mit Tool Calling an bekannten Störungen zu testen, denn das Projekt selbst nennt den Ollama-Weg experimentell."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[holmesgpt.dev: CLI-Installation](https://holmesgpt.dev/latest/installation/cli-installation/): Installationsdoku, gelesen am 1. Januar 2027.",
          "[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/): Einrichtung lokaler Modelle, gelesen am 1. Januar 2027.",
          "[holmesgpt.dev: OpenAI-kompatible Modelle](https://holmesgpt.dev/latest/ai-providers/openai-compatible/): Anbieter einrichten, gelesen am 1. Januar 2027.",
          "[README](https://github.com/HolmesGPT/holmesgpt#readme): Funktionen, Datenquellen und Zugriffsmodell, gelesen am 1. Januar 2027.",
          "[Releases](https://github.com/HolmesGPT/holmesgpt/releases): Versionen und Daten, gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Goose Review](/de/power-local-llm/goose-review) — Allzweck-Agent für Desktop und Kommandozeile, auch mit lokalen Modellen.",
          "[OpenCode Review](/de/power-local-llm/opencode-review) — Coding-Agent im Terminal; für Code statt für laufende Störungen.",
          "[LLMKube Review](/de/power-local-llm/llmkube-review) — Kubernetes-Operator zum Ausliefern lokaler Modelle; er untersucht keine Störungen.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — der vollständige Katalog lokaler KI-Tools."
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
    theme: "Local AI Agents & Tool Use",
    title: "HolmesGPT, avis : la cause d’un incident depuis vos logs",
    seoTitle: "HolmesGPT, avis : la cause d’un incident depuis vos logs",
    intro: "[HolmesGPT](https://holmesgpt.dev/) est un agent open source qui enquête sur les incidents de production et cherche leurs causes dans Kubernetes, des VM, des services cloud et des bases de données. C’est un projet CNCF Sandbox.",
    metaDescription: "Avis HolmesGPT : agent open source CNCF Sandbox qui interroge logs, métriques et alertes et explique la cause probable. Installation, modèles locaux.",
    twitterDescription: "Avis HolmesGPT : agent open source CNCF Sandbox qui interroge logs, métriques et alertes et explique la cause probable. Installation, modèles locaux.",
    audience: "Équipes SRE et plateforme qui veulent un enquêteur d’incidents IA et hésitent entre modèle local et hébergé.",
    readTime: "6 min de lecture",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Avis sur HolmesGPT",
    targetKeywords: [
      "holmesgpt review",
      "Avis sur HolmesGPT",
      "HolmesGPT Ollama",
      "HolmesGPT IA locale"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**HolmesGPT interroge lui-même vos logs, métriques et alertes et rédige une cause probable ; selon le [README](https://github.com/HolmesGPT/holmesgpt#readme), il est conçu pour un accès en lecture seule qui respecte vos droits RBAC.** Il s’exécute sur votre machine ou votre cluster et peut aussi utiliser un modèle local.",
    quickAnswerTop: {
      fr: {
        question: "Pourquoi essayer HolmesGPT ?",
        answer: "Vous demandez pourquoi quelque chose échoue et l’agent va chercher les éléments dans vos outils existants, dont Prometheus, Grafana, Loki et Kubernetes, puis explique la cause probable. Kubernetes n’est pas obligatoire.",
        bullets: [
          "Gratuit et open source sous Apache-2.0.",
          "Projet CNCF Sandbox, créé à l’origine par Robusta.Dev.",
          "Fonctionne avec des fournisseurs hébergés et vos propres serveurs de modèles.",
          "Ce qu’il lit dans vos systèmes est envoyé au modèle choisi."
        ],
        updatedDate: "2027-01"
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
        label: "Qu’est-ce que HolmesGPT ?",
        anchor: "what-is"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Installer HolmesGPT",
        anchor: "setup"
      },
      {
        label: "Modèles locaux",
        anchor: "local-models"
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
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Limites à connaître",
        anchor: "limits"
      },
      {
        label: "Concurrents et alternatives",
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
            text: "HolmesGPT est un agent en ligne de commande et en cluster qui interroge vos outils d’observabilité et explique la panne."
          },
          {
            type: "plain-terms",
            text: "Vous demandez pourquoi quelque chose échoue, et l’agent rassemble journaux, métriques et états puis propose une cause probable."
          }
        ],
        items: [
          "Version 0.50.0 (19 décembre 2026) ; la préversion 0.51.0-alpha a suivi le 28 décembre 2026.",
          "Modèles locaux : Ollama et serveurs compatibles OpenAI sont documentés ; Ollama est marqué expérimental.",
          "Accès : selon le README, l’agent est en lecture seule et respecte les droits RBAC.",
          "Licence et origine : Apache-2.0, créé à l’origine par Robusta.Dev."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas essayé HolmesGPT lui-même. Cet avis s’appuie sur la documentation, le README et les versions du projet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer",
        items: [
          "**Ce qu’il faut :** Homebrew, pipx ou Docker, l’accès aux systèmes à analyser et un modèle gérant les appels d’outils.",
          "**Limites connues :** la page Ollama recommande d’abord un modèle hébergé ; de petits modèles locaux peuvent mal appeler les outils.",
          "**Prudence :** le jeu d’outils facultatif de remédiation Kubernetes peut appliquer des changements (mise à l’échelle, retour arrière, modifications).",
          "**Quand préférer un autre outil :** un agent de code pour le code, un opérateur de service pour héberger des modèles sur Kubernetes (voir les alternatives)."
        ]
      },
      overview: {
        id: "what-is",
        title: "Qu’est-ce que HolmesGPT ?",
        content: [
          "**HolmesGPT fonctionne en boucle : un modèle décide quoi vérifier, des jeux d’outils intégrés interrogent les données en direct, et cela recommence jusqu’à une explication.** Ils couvrent Kubernetes, Prometheus, Grafana, Loki, Elasticsearch, le cloud, les bases de données et bien d’autres ; vous pouvez en ajouter.",
          "Il peut récupérer des alertes d’AlertManager, PagerDuty, OpsGenie ou Jira et y réécrire ses conclusions. Un mode opérateur lance des contrôles planifiés. Slack et Teams passent par la plateforme Robusta."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**Installez l’outil en ligne de commande en une commande, ou lancez-le en conteneur.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Téléchargement",
            "Comment l’obtenir": "`brew tap robusta-dev/homebrew-holmesgpt` puis `brew install holmesgpt`, ou `pipx install holmesgpt` ; Docker et [archives de version](https://github.com/HolmesGPT/holmesgpt/releases/latest) pour macOS (Apple Silicon), Linux et Windows"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[holmesgpt.dev](https://holmesgpt.dev/)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)"
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Gratuit, licence Apache-2.0"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "Aucune page de confidentialité dédiée trouvée ; le choix du modèle fixe le trajet des données"
          }
        ],
        note: "L’interface web est proposée via la plateforme Robusta, en service ou auto-hébergée."
      },
      setup: {
        id: "setup",
        title: "Installer HolmesGPT",
        content: [
          "**L’ordre suit les pages d’installation CLI et des fournisseurs.**"
        ],
        numberedItems: [
          "Installez avec `brew tap robusta-dev/homebrew-holmesgpt` → `brew install holmesgpt` ou avec `pipx install holmesgpt` ([installation CLI](https://holmesgpt.dev/latest/installation/cli-installation/)).",
          "Vérifiez avec `holmes ask --help`.",
          "Choisissez un modèle : définissez la clé d’API d’un fournisseur ou pointez Holmes vers votre serveur.",
          "Avec Ollama, lancez `ollama serve`, téléchargez un modèle, définissez `OLLAMA_API_BASE=\"http://localhost:11434\"` et passez `--model=\"ollama_chat/<modèle>\"`.",
          "Posez une première question, par exemple `holmes ask \"what pods are failing?\"`."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: [
          "**Le modèle et le serveur doivent gérer l’appel de fonctions.**"
        ],
        items: [
          "**Ollama :** documenté, mais la [page Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/) le dit expérimental et conseille de tester d’abord un modèle hébergé.",
          "**Serveurs compatibles OpenAI :** définissez `OPENAI_API_BASE`, une valeur factice pour `OPENAI_API_KEY` si aucune clé n’est requise, et `--model=\"openai/<modèle>\"` ([doc](https://holmesgpt.dev/latest/ai-providers/openai-compatible/)).",
          "**Helm :** dans le cluster, Ollama doit être un service désigné par `OLLAMA_API_BASE`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "Demander pourquoi un pod échoue ou reste en attente et lire les éléments recueillis.",
          "Faire récupérer une alerte depuis AlertManager, PagerDuty, OpsGenie ou Jira et y réécrire les constats.",
          "Lancer des contrôles de santé planifiés ou la vérification de déploiements en mode opérateur.",
          "Ajouter un jeu d’outils pour un système non intégré."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Utiliser un modèle sans appel de fonctions :** selon la doc, il peut inventer des réponses.",
          "**Commencer avec un modèle local sans référence :** testez d’abord un modèle hébergé, comme le suggère la page Ollama, ou comparez sur des incidents connus.",
          "**Mettre à jour une installation Helm sans clé d’API :** depuis la 0.49.0, l’API HTTP en exige une par défaut.",
          "**Autorité de certification propre :** passez le certificat encodé en base64 dans `CERTIFICATE`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Les données collectées dans vos systèmes entrent dans le prompt : le modèle choisi détermine où voyagent journaux et configuration.** Avec un fournisseur hébergé, elles quittent votre réseau ; avec votre propre serveur de modèles, l’inférence reste sur votre matériel.",
          "Les sources de données connectées passent leurs propres appels réseau, et certains jeux d’outils joignent des services hébergés."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limites à connaître",
        items: [
          "**Plafond mémoire des outils :** chaque appel shell est limité (800 Mo sur x86_64, 1500 Mo sur ARM par défaut) ; la doc précise que macOS ignore ce plafond.",
          "**La qualité dépend du modèle :** le projet publie ses propres résultats d’évaluation.",
          "**Les installations Ollama** passent par LiteLLM ; en cas de souci, la doc propose le point d’accès compatible OpenAI."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Goose](/fr/power-local-llm/goose-review)",
            Licence: "Apache-2.0",
            "Différence principale": "Agent généraliste pour bureau et terminal, utilisable avec des modèles locaux."
          },
          {
            Application: "[OpenCode](/fr/power-local-llm/opencode-review)",
            Licence: "MIT",
            "Différence principale": "Agent de code en terminal ; fait pour le code, pas pour les incidents en cours."
          },
          {
            Application: "[LLMKube](/fr/power-local-llm/llmkube-review)",
            Licence: "Apache-2.0",
            "Différence principale": "Opérateur Kubernetes pour servir des modèles locaux ; il n’enquête pas sur les incidents."
          }
        ],
        note: "Vérifiez la licence et les plateformes actuelles sur la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Faut-il Kubernetes ?",
            a: "Non. Le README cite aussi VM, serveurs physiques, services cloud et conteneurs."
          },
          {
            q: "Quel serveur local hormis Ollama ?",
            a: "La page sur les modèles compatibles OpenAI couvre les serveurs d’inférence locaux avec appels de fonctions."
          },
          {
            q: "HolmesGPT est-il un produit Robusta ?",
            a: "Il a été créé par Robusta.Dev et est aujourd’hui un projet CNCF Sandbox ; Robusta propose aussi une plateforme autour."
          },
          {
            q: "HolmesGPT fonctionne-t-il avec un LLM local ?",
            a: "Oui, via Ollama ou un serveur compatible OpenAI, si le modèle gère l’appel de fonctions. La documentation qualifie le support d’Ollama d’expérimental et indique que les résultats peuvent varier ; testez sur des incidents dont vous connaissez la cause."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "HolmesGPT est un enquêteur d’incidents ouvert, activement développé et riche en sources de données. Une équipe autorisée à utiliser un modèle hébergé peut l’évaluer facilement. Si les journaux doivent rester chez vous, prévoyez du temps pour tester un modèle à appels d’outils, car le projet lui-même juge la voie Ollama expérimentale."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[holmesgpt.dev : installation CLI](https://holmesgpt.dev/latest/installation/cli-installation/) : documentation d’installation, lue le 1 janvier 2027.",
          "[holmesgpt.dev : Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/) : modèles locaux, lu le 1 janvier 2027.",
          "[holmesgpt.dev : modèles compatibles OpenAI](https://holmesgpt.dev/latest/ai-providers/openai-compatible/) : configuration, lu le 1 janvier 2027.",
          "[README](https://github.com/HolmesGPT/holmesgpt#readme) : fonctions, sources de données et modèle d’accès, lu le 1 janvier 2027.",
          "[Versions](https://github.com/HolmesGPT/holmesgpt/releases) : numéros et dates, lu le 1 janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Goose](/fr/power-local-llm/goose-review) — Agent généraliste pour bureau et terminal, utilisable avec des modèles locaux.",
          "[Avis sur OpenCode](/fr/power-local-llm/opencode-review) — Agent de code en terminal ; fait pour le code, pas pour les incidents en cours.",
          "[Avis sur LLMKube](/fr/power-local-llm/llmkube-review) — Opérateur Kubernetes pour servir des modèles locaux ; il n’enquête pas sur les incidents.",
          "[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    theme: "Local AI Agents & Tool Use",
    title: "Reseña de HolmesGPT: la causa desde tus logs y métricas",
    seoTitle: "Reseña de HolmesGPT: la causa desde tus logs y métricas",
    intro: "[HolmesGPT](https://holmesgpt.dev/) es un agente de código abierto que investiga incidentes en producción y busca sus causas en Kubernetes, máquinas virtuales, servicios en la nube y bases de datos. Es un proyecto del CNCF Sandbox.",
    metaDescription: "Reseña de HolmesGPT: agente open source del CNCF Sandbox que consulta logs, métricas y alertas y explica la causa probable. Instalación y modelos locales.",
    twitterDescription: "Reseña de HolmesGPT: agente open source del CNCF Sandbox que consulta logs, métricas y alertas y explica la causa probable. Instalación y modelos locales.",
    audience: "Equipos SRE y de plataforma que quieren un investigador de incidentes con IA y sopesan modelos locales o alojados.",
    readTime: "6 min de lectura",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Reseña de HolmesGPT",
    targetKeywords: [
      "holmesgpt review",
      "Reseña de HolmesGPT",
      "HolmesGPT Ollama",
      "HolmesGPT IA local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**HolmesGPT consulta por sí mismo tus logs, métricas y alertas y redacta una causa probable; según el [README](https://github.com/HolmesGPT/holmesgpt#readme), está diseñado para acceso de solo lectura respetando tus permisos RBAC.** Se ejecuta en tu equipo o clúster y también puede usar un modelo local.",
    quickAnswerTop: {
      es: {
        question: "¿Por qué probar HolmesGPT?",
        answer: "Preguntas por qué falla algo y el agente reúne las pruebas de herramientas que ya usas, como Prometheus, Grafana, Loki y Kubernetes, y explica la causa probable. No hace falta Kubernetes.",
        bullets: [
          "Gratis y de código abierto con Apache-2.0.",
          "Proyecto del CNCF Sandbox, creado originalmente por Robusta.Dev.",
          "Funciona con proveedores alojados y con servidores de modelos propios.",
          "Lo que lee de tus sistemas se envía al modelo que elijas."
        ],
        updatedDate: "2027-01"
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
        label: "¿Qué es HolmesGPT?",
        anchor: "what-is"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar HolmesGPT",
        anchor: "setup"
      },
      {
        label: "Modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Limitaciones",
        anchor: "limits"
      },
      {
        label: "Competidores y alternativas",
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
            text: "HolmesGPT es un agente de línea de comandos y de clúster que consulta tus herramientas de observabilidad y explica qué falla."
          },
          {
            type: "plain-terms",
            text: "Preguntas por qué algo falla y el agente reúne registros, métricas y estados y redacta una causa probable."
          }
        ],
        items: [
          "Versión 0.50.0 (19 de diciembre de 2026); el 28 de diciembre de 2026 llegó la preliminar 0.51.0-alpha.",
          "Modelos locales: se documentan Ollama y servidores compatibles con OpenAI; Ollama figura como experimental.",
          "Acceso: según el README, el agente es de solo lectura y respeta los permisos RBAC.",
          "Licencia y origen: Apache-2.0, creado originalmente por Robusta.Dev."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado HolmesGPT por sí mismo. Esta reseña se basa en la documentación, el README y las versiones del proyecto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Qué necesitas:** Homebrew, pipx o Docker, acceso a los sistemas a investigar y un modelo con llamadas a herramientas.",
          "**Límites conocidos:** la página de Ollama recomienda empezar con un modelo alojado; modelos locales pequeños pueden fallar al llamar herramientas.",
          "**Ten cuidado con:** el conjunto opcional de remediación de Kubernetes, que puede aplicar cambios como escalado, reversión y ediciones.",
          "**Cuándo conviene otra herramienta:** un agente de código para programar y un operador de servicio para alojar modelos en Kubernetes (ver alternativas)."
        ]
      },
      overview: {
        id: "what-is",
        title: "¿Qué es HolmesGPT?",
        content: [
          "**HolmesGPT funciona en bucle: un modelo decide qué revisar, conjuntos de herramientas consultan datos en vivo y se repite hasta dar una explicación.** Cubren Kubernetes, Prometheus, Grafana, Loki, Elasticsearch, proveedores de nube, bases de datos y más; puedes añadir los tuyos.",
          "Puede traer alertas de AlertManager, PagerDuty, OpsGenie o Jira y devolver sus hallazgos. Un modo operador ejecuta comprobaciones programadas. Slack y Teams pasan por la plataforma Robusta."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Instala la herramienta de línea de comandos con una orden o ejecútala en un contenedor.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Descarga",
            "Cómo obtenerlo": "`brew tap robusta-dev/homebrew-holmesgpt` y `brew install holmesgpt`, o `pipx install holmesgpt`; Docker y [archivos de versión](https://github.com/HolmesGPT/holmesgpt/releases/latest) para macOS (Apple Silicon), Linux y Windows"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[holmesgpt.dev](https://holmesgpt.dev/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis, licencia Apache-2.0"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "No se halló página de privacidad propia; el modelo elegido decide a dónde van los datos"
          }
        ],
        note: "La interfaz web se ofrece mediante la plataforma Robusta, como servicio o autoalojada."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar HolmesGPT",
        content: [
          "**El orden sigue las páginas de instalación de la CLI y de proveedores.**"
        ],
        numberedItems: [
          "Instala con `brew tap robusta-dev/homebrew-holmesgpt` → `brew install holmesgpt` o con `pipx install holmesgpt` ([instalación de la CLI](https://holmesgpt.dev/latest/installation/cli-installation/)).",
          "Comprueba con `holmes ask --help`.",
          "Elige un modelo: define la clave API de un proveedor o apunta Holmes a tu propio servidor.",
          "Con Ollama, ejecuta `ollama serve`, descarga un modelo, define `OLLAMA_API_BASE=\"http://localhost:11434\"` y pasa `--model=\"ollama_chat/<modelo>\"`.",
          "Haz la primera pregunta, por ejemplo `holmes ask \"what pods are failing?\"`."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: [
          "**El modelo y el servidor deben admitir llamadas a funciones.**"
        ],
        items: [
          "**Ollama:** documentado, pero la [página de Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/) lo considera experimental y recomienda probar antes un modelo alojado.",
          "**Servidores compatibles con OpenAI:** define `OPENAI_API_BASE`, un valor cualquiera en `OPENAI_API_KEY` si no requiere clave, y `--model=\"openai/<modelo>\"` ([documentación](https://holmesgpt.dev/latest/ai-providers/openai-compatible/)).",
          "**Helm:** dentro del clúster, Ollama debe ser un servicio al que apunte `OLLAMA_API_BASE`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "Preguntar por qué un pod falla o queda pendiente y revisar las pruebas reunidas.",
          "Hacer que recupere una alerta de AlertManager, PagerDuty, OpsGenie o Jira y escriba las conclusiones.",
          "Ejecutar comprobaciones programadas o verificar despliegues en modo operador.",
          "Añadir un conjunto de herramientas propio para un sistema no incluido."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Usar un modelo sin llamadas a funciones:** la documentación advierte que puede inventar respuestas.",
          "**Empezar con un modelo local sin referencia:** prueba antes uno alojado, como sugiere la página de Ollama, o compara con incidentes conocidos.",
          "**Actualizar una instalación Helm sin clave API:** desde 0.49.0 la API HTTP la exige por defecto.",
          "**Autoridad certificadora propia:** pasa el certificado en base64 en `CERTIFICATE`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Los datos recogidos de tus sistemas entran en el prompt, así que el modelo decide adónde viajan registros y configuración.** Con un proveedor alojado salen de tu red; con tu propio servidor de modelos la inferencia queda en tu hardware.",
          "Las fuentes de datos conectadas hacen sus propias llamadas de red y algunos conjuntos de herramientas contactan con servicios alojados."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limitaciones",
        items: [
          "**Límite de memoria de herramientas:** cada llamada de shell está acotada (800 MB en x86_64 y 1500 MB en ARM por defecto); la documentación dice que macOS ignora el límite.",
          "**La calidad depende del modelo:** el proyecto publica sus propios resultados de evaluación.",
          "**Las instalaciones con Ollama** pasan por LiteLLM; si un modelo falla, la documentación propone el endpoint compatible con OpenAI."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Goose](/es/power-local-llm/goose-review)",
            Licencia: "Apache-2.0",
            "Diferencia clave": "Agente generalista de escritorio y terminal que puede usar modelos locales."
          },
          {
            App: "[OpenCode](/es/power-local-llm/opencode-review)",
            Licencia: "MIT",
            "Diferencia clave": "Agente de código en terminal, pensado para código y no para incidentes en curso."
          },
          {
            App: "[LLMKube](/es/power-local-llm/llmkube-review)",
            Licencia: "Apache-2.0",
            "Diferencia clave": "Operador de Kubernetes para servir modelos locales; no investiga incidentes."
          }
        ],
        note: "Consulta la licencia y las plataformas actuales en la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Necesito Kubernetes?",
            a: "No. El README menciona también máquinas virtuales, servidores físicos, nube y contenedores."
          },
          {
            q: "¿Qué servidor local además de Ollama?",
            a: "La página de modelos compatibles con OpenAI incluye servidores de inferencia locales con llamadas a funciones."
          },
          {
            q: "¿Es un producto de Robusta?",
            a: "Lo creó Robusta.Dev y hoy es un proyecto del CNCF Sandbox; Robusta ofrece además una plataforma en torno a él."
          },
          {
            q: "¿HolmesGPT funciona con un LLM local?",
            a: "Sí, con Ollama o un servidor compatible con OpenAI, si el modelo admite llamadas a funciones. La documentación califica el soporte de Ollama de experimental y advierte que los resultados pueden variar; pruébalo con incidentes cuya causa ya conozcas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "HolmesGPT es un investigador de incidentes abierto, en desarrollo activo y con muchas fuentes de datos. Un equipo que pueda usar un modelo alojado lo evaluará con facilidad. Si los registros no pueden salir, reserva tiempo para probar un modelo con herramientas, porque el propio proyecto llama experimental a la vía de Ollama."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[holmesgpt.dev: instalación de la CLI](https://holmesgpt.dev/latest/installation/cli-installation/): documentación de instalación, leída el 1 de enero de 2027.",
          "[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/): modelos locales, leído el 1 de enero de 2027.",
          "[holmesgpt.dev: modelos compatibles con OpenAI](https://holmesgpt.dev/latest/ai-providers/openai-compatible/): configuración, leído el 1 de enero de 2027.",
          "[README](https://github.com/HolmesGPT/holmesgpt#readme): funciones, fuentes de datos y modelo de acceso, leído el 1 de enero de 2027.",
          "[Versiones](https://github.com/HolmesGPT/holmesgpt/releases): números y fechas, leído el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Goose](/es/power-local-llm/goose-review) — Agente generalista de escritorio y terminal que puede usar modelos locales.",
          "[Reseña de OpenCode](/es/power-local-llm/opencode-review) — Agente de código en terminal, pensado para código y no para incidentes en curso.",
          "[Reseña de LLMKube](/es/power-local-llm/llmkube-review) — Operador de Kubernetes para servir modelos locales; no investiga incidentes.",
          "[Directorio de apps de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    theme: "Local AI Agents & Tool Use",
    title: "Análise do HolmesGPT: causas a partir de logs e métricas",
    seoTitle: "Análise do HolmesGPT: causas a partir de logs e métricas",
    intro: "O [HolmesGPT](https://holmesgpt.dev/) é um agente de código aberto que investiga incidentes em produção e procura as causas em Kubernetes, máquinas virtuais, serviços de nuvem e bancos de dados. É um projeto do CNCF Sandbox.",
    metaDescription: "Análise do HolmesGPT: agente open source do CNCF Sandbox que consulta logs, métricas e alertas e explica a causa provável. Instalação e modelos locais.",
    twitterDescription: "Análise do HolmesGPT: agente open source do CNCF Sandbox que consulta logs, métricas e alertas e explica a causa provável. Instalação e modelos locais.",
    audience: "Times de SRE e plataforma que querem um investigador de incidentes com IA e comparam modelos locais e hospedados.",
    readTime: "6 min de leitura",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Análise do HolmesGPT",
    targetKeywords: [
      "holmesgpt review",
      "Análise do HolmesGPT",
      "HolmesGPT Ollama",
      "HolmesGPT IA local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O HolmesGPT consulta sozinho seus logs, métricas e alertas e descreve uma causa provável; segundo o [README](https://github.com/HolmesGPT/holmesgpt#readme), ele é projetado para acesso somente de leitura respeitando suas permissões RBAC.** Roda no seu computador ou cluster e também pode usar um modelo local.",
    quickAnswerTop: {
      pt: {
        question: "Por que experimentar o HolmesGPT?",
        answer: "Você pergunta por que algo falha e o agente busca as evidências nas ferramentas que você já usa, como Prometheus, Grafana, Loki e Kubernetes, e explica a causa provável. Kubernetes não é obrigatório.",
        bullets: [
          "Gratuito e de código aberto sob Apache-2.0.",
          "Projeto do CNCF Sandbox, criado originalmente pela Robusta.Dev.",
          "Funciona com provedores hospedados e servidores de modelos próprios.",
          "O que ele lê dos seus sistemas vai para o modelo escolhido."
        ],
        updatedDate: "2027-01"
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
        label: "O que é o HolmesGPT?",
        anchor: "what-is"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o HolmesGPT",
        anchor: "setup"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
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
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Limitações",
        anchor: "limits"
      },
      {
        label: "Concorrentes e alternativas",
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
        label: "Leitura relacionada",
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
            text: "O HolmesGPT é um agente de linha de comando e de cluster que consulta suas ferramentas de observabilidade e explica o que está errado."
          },
          {
            type: "plain-terms",
            text: "Você pergunta por que algo falha, e o agente reúne logs, métricas e estados e escreve uma causa provável."
          }
        ],
        items: [
          "Versão 0.50.0 (19 de dezembro de 2026); em 28 de dezembro de 2026 saiu a pré-versão 0.51.0-alpha.",
          "Modelos locais: Ollama e servidores compatíveis com OpenAI são documentados; o Ollama aparece como experimental.",
          "Acesso: segundo o README, o agente é somente leitura e respeita permissões RBAC.",
          "Licença e origem: Apache-2.0, criado originalmente pela Robusta.Dev."
        ],
        callouts: [
          {
            type: "note",
            text: "O PromptQuorum não testou o HolmesGPT na prática. Esta análise se baseia na documentação, no README e nas versões do projeto."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Do que você precisa:** Homebrew, pipx ou Docker, acesso aos sistemas a investigar e um modelo com chamadas de ferramentas.",
          "**Limites conhecidos:** a página do Ollama recomenda começar com um modelo hospedado; modelos locais pequenos podem errar ao chamar ferramentas.",
          "**Cuidado com:** o conjunto opcional de remediação do Kubernetes, que pode aplicar mudanças como escala, rollback e edições.",
          "**Quando outra ferramenta serve melhor:** um agente de código para programar e um operador de serving para hospedar modelos no Kubernetes (veja as alternativas)."
        ]
      },
      overview: {
        id: "what-is",
        title: "O que é o HolmesGPT?",
        content: [
          "**O HolmesGPT trabalha em ciclo: um modelo decide o que verificar, conjuntos de ferramentas consultam dados ao vivo e isso se repete até haver uma explicação.** Eles cobrem Kubernetes, Prometheus, Grafana, Loki, Elasticsearch, provedores de nuvem, bancos de dados e outros; dá para adicionar os seus.",
          "Ele pode buscar alertas no AlertManager, PagerDuty, OpsGenie ou Jira e devolver as conclusões. Um modo operador faz verificações agendadas. Slack e Teams passam pela plataforma Robusta."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Instale a ferramenta de linha de comando com um comando ou rode em contêiner.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Download",
            "Como obter": "`brew tap robusta-dev/homebrew-holmesgpt` e `brew install holmesgpt`, ou `pipx install holmesgpt`; Docker e [arquivos de versão](https://github.com/HolmesGPT/holmesgpt/releases/latest) para macOS (Apple Silicon), Linux e Windows"
          },
          {
            "Opção": "Site",
            "Como obter": "[holmesgpt.dev](https://holmesgpt.dev/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Gratuito, licença Apache-2.0"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "Nenhuma página de privacidade própria encontrada; o modelo escolhido define o caminho dos dados"
          }
        ],
        note: "A interface web é oferecida pela plataforma Robusta, como serviço ou auto-hospedada."
      },
      setup: {
        id: "setup",
        title: "Como instalar o HolmesGPT",
        content: [
          "**A ordem segue as páginas de instalação da CLI e dos provedores.**"
        ],
        numberedItems: [
          "Instale com `brew tap robusta-dev/homebrew-holmesgpt` → `brew install holmesgpt` ou com `pipx install holmesgpt` ([instalação da CLI](https://holmesgpt.dev/latest/installation/cli-installation/)).",
          "Confira com `holmes ask --help`.",
          "Escolha um modelo: defina a chave de API de um provedor ou aponte o Holmes para o seu servidor.",
          "Com Ollama, rode `ollama serve`, baixe um modelo, defina `OLLAMA_API_BASE=\"http://localhost:11434\"` e use `--model=\"ollama_chat/<modelo>\"`.",
          "Faça a primeira pergunta, por exemplo `holmes ask \"what pods are failing?\"`."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: [
          "**O modelo e o servidor precisam aceitar chamadas de função.**"
        ],
        items: [
          "**Ollama:** documentado, mas a [página do Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/) o classifica como experimental e sugere testar antes um modelo hospedado.",
          "**Servidores compatíveis com OpenAI:** defina `OPENAI_API_BASE`, um valor qualquer em `OPENAI_API_KEY` se não houver chave, e `--model=\"openai/<modelo>\"` ([documentação](https://holmesgpt.dev/latest/ai-providers/openai-compatible/)).",
          "**Helm:** dentro do cluster, o Ollama precisa ser um serviço apontado por `OLLAMA_API_BASE`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "Perguntar por que um pod falha ou fica pendente e ler as evidências reunidas.",
          "Buscar um alerta no AlertManager, PagerDuty, OpsGenie ou Jira e gravar as conclusões de volta.",
          "Executar verificações agendadas ou validar implantações no modo operador.",
          "Criar um conjunto de ferramentas para um sistema que não vem incluído."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar um modelo sem chamadas de função:** a documentação avisa que ele pode inventar respostas.",
          "**Começar com modelo local sem referência:** teste antes um hospedado, como sugere a página do Ollama, ou compare em incidentes conhecidos.",
          "**Atualizar uma instalação Helm sem chave de API:** desde a 0.49.0 a API HTTP exige uma por padrão.",
          "**Autoridade certificadora própria:** passe o certificado em base64 em `CERTIFICATE`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Os dados coletados dos seus sistemas entram no prompt, então o modelo define para onde vão logs e configurações.** Com um provedor hospedado eles saem da sua rede; com seu próprio servidor de modelos a inferência fica no seu hardware.",
          "As fontes de dados conectadas fazem suas próprias chamadas de rede, e alguns conjuntos de ferramentas acessam serviços hospedados."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limitações",
        items: [
          "**Limite de memória das ferramentas:** cada chamada de shell é limitada (800 MB em x86_64 e 1500 MB em ARM por padrão); a documentação diz que o macOS ignora o limite.",
          "**A qualidade depende do modelo:** o projeto publica os próprios resultados de avaliação.",
          "**Configurações com Ollama** passam pelo LiteLLM; se um modelo falhar, a documentação sugere o endpoint compatível com OpenAI."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Goose](/pt/power-local-llm/goose-review)",
            "Licença": "Apache-2.0",
            "Principal diferença": "Agente de uso geral para desktop e terminal, com modelos locais."
          },
          {
            App: "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Licença": "MIT",
            "Principal diferença": "Agente de código no terminal, voltado a código e não a incidentes em andamento."
          },
          {
            App: "[LLMKube](/pt/power-local-llm/llmkube-review)",
            "Licença": "Apache-2.0",
            "Principal diferença": "Operador Kubernetes para servir modelos locais; não investiga incidentes."
          }
        ],
        note: "Confira a licença e as plataformas atuais na página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Preciso de Kubernetes?",
            a: "Não. O README cita também máquinas virtuais, servidores físicos, nuvem e contêineres."
          },
          {
            q: "Qual servidor local além do Ollama?",
            a: "A página de modelos compatíveis com OpenAI abrange servidores de inferência locais com chamadas de função."
          },
          {
            q: "É um produto da Robusta?",
            a: "Foi criado pela Robusta.Dev e hoje é um projeto do CNCF Sandbox; a Robusta também oferece uma plataforma em torno dele."
          },
          {
            q: "O HolmesGPT funciona com um LLM local?",
            a: "Sim, via Ollama ou servidor compatível com OpenAI, desde que o modelo aceite chamadas de função. A documentação chama o suporte ao Ollama de experimental e avisa que os resultados podem variar; teste com incidentes cuja causa você já conhece."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O HolmesGPT é um investigador de incidentes aberto, em desenvolvimento ativo e com muitas fontes de dados. Um time que pode usar um modelo hospedado avalia com facilidade. Se os logs precisam ficar em casa, reserve tempo para testar um modelo com ferramentas, pois o próprio projeto chama a rota do Ollama de experimental."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[holmesgpt.dev: instalação da CLI](https://holmesgpt.dev/latest/installation/cli-installation/): documentação de instalação, lida em 1 de janeiro de 2027.",
          "[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/): modelos locais, lido em 1 de janeiro de 2027.",
          "[holmesgpt.dev: modelos compatíveis com OpenAI](https://holmesgpt.dev/latest/ai-providers/openai-compatible/): configuração, lido em 1 de janeiro de 2027.",
          "[README](https://github.com/HolmesGPT/holmesgpt#readme): recursos, fontes de dados e modelo de acesso, lido em 1 de janeiro de 2027.",
          "[Versões](https://github.com/HolmesGPT/holmesgpt/releases): números e datas, lido em 1 de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Goose](/pt/power-local-llm/goose-review) — Agente de uso geral para desktop e terminal, com modelos locais.",
          "[Análise do OpenCode](/pt/power-local-llm/opencode-review) — Agente de código no terminal, voltado a código e não a incidentes em andamento.",
          "[Análise do LLMKube](/pt/power-local-llm/llmkube-review) — Operador Kubernetes para servir modelos locais; não investiga incidentes.",
          "[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    theme: "Local AI Agents & Tool Use",
    title: "HolmesGPTレビュー：ログから障害原因を調査",
    seoTitle: "HolmesGPTレビュー：ログから障害原因を調査",
    intro: "[HolmesGPT](https://holmesgpt.dev/)は、本番環境の障害を調査し、Kubernetes、VM、クラウドサービス、データベースにわたって原因を探るオープンソースのエージェントです。CNCF Sandboxプロジェクトです。",
    metaDescription: "HolmesGPTレビュー：ログ、メトリクス、アラートを調べて原因の候補を説明するCNCF Sandboxのオープンソースエージェント。導入手順とローカルモデル。",
    twitterDescription: "HolmesGPTレビュー：ログ、メトリクス、アラートを調べて原因の候補を説明するCNCF Sandboxのオープンソースエージェント。導入手順とローカルモデル。",
    audience: "AIによる障害調査を検討し、ローカルモデルとホスト型を比べたいSREやプラットフォーム担当者向けです。",
    readTime: "6分で読める",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "HolmesGPTレビュー",
    targetKeywords: [
      "holmesgpt review",
      "HolmesGPTレビュー",
      "HolmesGPT Ollama",
      "HolmesGPT ローカルAI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**HolmesGPTは稼働中のログ、メトリクス、アラートを自ら照会して原因の候補をまとめ、[README](https://github.com/HolmesGPT/holmesgpt#readme)によればRBAC権限に従う読み取り専用アクセスを前提に設計されています。**手元のマシンやクラスターで動き、ローカルモデルも利用できます。",
    quickAnswerTop: {
      ja: {
        question: "HolmesGPTを試す理由は何ですか？",
        answer: "障害の理由を尋ねると、Prometheus、Grafana、Loki、Kubernetesなど既存のツールから根拠を集め、原因の候補を説明します。Kubernetesは必須ではありません。",
        bullets: [
          "Apache-2.0の無料オープンソース。",
          "CNCF Sandboxプロジェクトで、もとはRobusta.Devが開発。",
          "クラウドのプロバイダーと自前のモデルサーバーに対応。",
          "システムから読み取った内容は、選んだモデルに送られます。"
        ],
        updatedDate: "2027-01"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "インストール前の確認",
        anchor: "before-you-install"
      },
      {
        label: "HolmesGPTとは",
        anchor: "what-is"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "HolmesGPTの導入手順",
        anchor: "setup"
      },
      {
        label: "ローカルモデル",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "知っておきたい制限",
        anchor: "limits"
      },
      {
        label: "競合と代替ツール",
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
            text: "HolmesGPTは、監視ツールに問い合わせて異常の原因を説明する、コマンドラインとクラスタ向けのエージェントです。"
          },
          {
            type: "plain-terms",
            text: "なぜ失敗するのかと尋ねると、ログやメトリクス、状態を集めて、ありそうな原因をまとめます。"
          }
        ],
        items: [
          "バージョン0.50.0（2026年12月19日）。12月28日にはプレリリース0.51.0-alphaが公開されました。",
          "ローカルモデル：OllamaとOpenAI互換サーバーの手順があり、Ollamaは実験的と明記されています。",
          "アクセス：READMEによれば読み取り専用で、RBACの権限に従います。",
          "ライセンスと出自：Apache-2.0。もとはRobusta.Devが開発しました。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはHolmesGPTを実機で試していません。本レビューはプロジェクトのドキュメント、README、リリースに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前の確認",
        items: [
          "**必要なもの：** Homebrew、pipx、Dockerのいずれか、調査対象へのアクセス権、ツール呼び出し対応モデル。",
          "**既知の制限：** Ollamaのページは先にホスト型を推奨しています。小型のローカルモデルはツールを正しく呼べないことがあります。",
          "**注意点：** 任意のKubernetes修復ツールセットは、スケーリング、ロールバック、編集などの変更を適用できます。",
          "**他が向く場合：** コード作業にはコーディングエージェント、Kubernetesでのモデル提供には配信用オペレーターを（下の代替参照）。"
        ]
      },
      overview: {
        id: "what-is",
        title: "HolmesGPTとは",
        content: [
          "**HolmesGPTはエージェントループで動きます。モデルが調べる対象を決め、内蔵ツールセットで実データを取得し、説明がつくまで繰り返します。** Kubernetes、Prometheus、Grafana、Loki、Elasticsearch、各クラウド、データベースなどに対応し、独自追加もできます。",
          "AlertManager、PagerDuty、OpsGenie、Jiraからアラートを取り込み、結果を書き戻せます。オペレーターモードは定期ヘルスチェックを実行します。SlackとTeamsはRobustaプラットフォーム経由です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**コマンド1つでCLIを導入するか、コンテナで実行します。**"
        ],
        columns: [
          "項目",
          "入手先"
        ],
        rows: [
          {
            "項目": "ダウンロード",
            "入手先": "`brew tap robusta-dev/homebrew-holmesgpt`の後`brew install holmesgpt`、または`pipx install holmesgpt`。DockerとmacOS（Apple Silicon）・Linux・Windows向け[リリースアーカイブ](https://github.com/HolmesGPT/holmesgpt/releases/latest)もあります"
          },
          {
            "項目": "公式サイト",
            "入手先": "[holmesgpt.dev](https://holmesgpt.dev/)"
          },
          {
            "項目": "ソースコード",
            "入手先": "[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)"
          },
          {
            "項目": "料金",
            "入手先": "無料、Apache-2.0ライセンス"
          },
          {
            "項目": "プライバシー",
            "入手先": "専用のプライバシーページは見つかりません。モデルの選択でデータの行き先が決まります"
          }
        ],
        note: "WebUIはRobustaプラットフォームを通じて、SaaSかセルフホストで提供されます。"
      },
      setup: {
        id: "setup",
        title: "HolmesGPTの導入手順",
        content: [
          "**CLIインストールと各プロバイダーのページの順に沿っています。**"
        ],
        numberedItems: [
          "`brew tap robusta-dev/homebrew-holmesgpt` → `brew install holmesgpt`、または`pipx install holmesgpt`でインストールします（[CLIインストール](https://holmesgpt.dev/latest/installation/cli-installation/)）。",
          "`holmes ask --help`で動作を確認します。",
          "モデルを選びます。プロバイダーのAPIキーを設定するか、自分のモデルサーバーを指定します。",
          "Ollamaの場合は`ollama serve`を起動し、モデルを取得して`OLLAMA_API_BASE=\"http://localhost:11434\"`を設定し、`--model=\"ollama_chat/<モデル>\"`を指定します。",
          "最初の質問をします。例：`holmes ask \"what pods are failing?\"`"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル",
        content: [
          "**モデルとサーバーがFunction Callingに対応している必要があります。**"
        ],
        items: [
          "**Ollama：**対応していますが、[Ollamaのページ](https://holmesgpt.dev/latest/ai-providers/ollama/)は実験的とし、まずホスト型モデルで試すことを勧めています。",
          "**OpenAI互換サーバー：**`OPENAI_API_BASE`を設定し、キー不要なら`OPENAI_API_KEY`に任意の値を入れ、`--model=\"openai/<モデル>\"`を指定します（[ドキュメント](https://holmesgpt.dev/latest/ai-providers/openai-compatible/)）。",
          "**Helm：**クラスター内ではOllamaをサービスとして動かし、`OLLAMA_API_BASE`で指定します。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "Podが失敗や保留になる理由を尋ね、集められた根拠を確認する。",
          "AlertManager、PagerDuty、OpsGenie、Jiraのアラートを取得し、結果を書き戻す。",
          "オペレーターモードで定期ヘルスチェックやデプロイ検証を行う。",
          "組み込みにないシステム向けに独自のツールセットを追加する。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**Function Calling非対応モデルを使う：**ドキュメントは回答を捏造する恐れがあるとしています。",
          "**基準なしにローカルモデルから始める：**Ollamaのページの勧めどおりホスト型で試すか、原因既知の障害で比較します。",
          "**APIキーなしでHelm環境を更新する：**0.49.0以降、HTTP APIは既定でキーが必要です。",
          "**独自の認証局：**証明書をbase64で`CERTIFICATE`に渡します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**システムから集めたデータはプロンプトに入るため、ログや設定の行き先は選ぶモデルで決まります。** ホスト型では社外に送られ、自前のモデルサーバーなら推論は自分のハードウェア内で完結します。",
          "接続したデータソースは独自に通信し、一部のツールセットは外部のホスティングサービスに接続します。"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "知っておきたい制限",
        items: [
          "**ツールのメモリ上限：** シェル呼び出しごとに制限があります（既定はx86_64で800MB、ARMで1500MB）。macOSでは無視されるとドキュメントにあります。",
          "**品質はモデル次第：**プロジェクトは独自の評価結果を公開しています。",
          "**Ollama構成**はLiteLLM経由です。問題が出る場合はOpenAI互換エンドポイントが案内されています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Goose](/ja/power-local-llm/goose-review)",
            "ライセンス": "Apache-2.0",
            "主な違い": "ローカルモデルも使える、デスクトップとCLIの汎用エージェント。"
          },
          {
            "アプリ": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "ライセンス": "MIT",
            "主な違い": "ターミナルのコーディングエージェント。稼働中の障害ではなくコード向けです。"
          },
          {
            "アプリ": "[LLMKube](/ja/power-local-llm/llmkube-review)",
            "ライセンス": "Apache-2.0",
            "主な違い": "ローカルモデルを配信するKubernetesオペレーターで、障害調査はしません。"
          }
        ],
        note: "最新のライセンスと対応環境は各プロジェクトのページでご確認ください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Kubernetesは必須ですか？",
            a: "いいえ。READMEによればVM、物理サーバー、クラウドサービス、コンテナにも使えます。"
          },
          {
            q: "Ollama以外のローカルサーバーは？",
            a: "OpenAI互換モデルのページが、関数呼び出し対応のローカル推論サーバーを扱っています。"
          },
          {
            q: "Robustaの製品ですか？",
            a: "もとはRobusta.Devが開発し、現在はCNCF Sandboxプロジェクトです。Robustaは関連プラットフォームも提供しています。"
          },
          {
            q: "HolmesGPTはローカルLLMで動きますか？",
            a: "はい。Function Callingに対応するモデルであれば、OllamaやOpenAI互換サーバー経由で利用できます。ドキュメントはOllama対応を実験的とし、結果が安定しない場合があるとしています。原因がわかっている障害で試してください。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "HolmesGPTは開発が活発で、データソースが豊富なオープンな障害調査ツールです。ホスト型モデルを使えるチームなら評価は簡単です。ログを社内に残す必要がある場合は、プロジェクト自身がOllamaを実験的と呼んでいるので、既知の障害でツール呼び出し対応モデルを試す時間を見込んでください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[holmesgpt.dev：CLIインストール](https://holmesgpt.dev/latest/installation/cli-installation/)：導入ドキュメント（2027年1月1日確認）。",
          "[holmesgpt.dev：Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/)：ローカルモデル（2027年1月1日確認）。",
          "[holmesgpt.dev：OpenAI互換モデル](https://holmesgpt.dev/latest/ai-providers/openai-compatible/)：設定方法（2027年1月1日確認）。",
          "[README](https://github.com/HolmesGPT/holmesgpt#readme)：機能、データソース、アクセス方式（2027年1月1日確認）。",
          "[リリース](https://github.com/HolmesGPT/holmesgpt/releases)：バージョンと日付（2027年1月1日確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Gooseレビュー](/ja/power-local-llm/goose-review) — ローカルモデルも使える、デスクトップとCLIの汎用エージェント。",
          "[OpenCodeレビュー](/ja/power-local-llm/opencode-review) — ターミナルのコーディングエージェント。稼働中の障害ではなくコード向けです。",
          "[LLMKubeレビュー](/ja/power-local-llm/llmkube-review) — ローカルモデルを配信するKubernetesオペレーターで、障害調査はしません。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの全カタログ."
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
    theme: "Local AI Agents & Tool Use",
    title: "HolmesGPT 评测：从日志和指标找出故障原因",
    seoTitle: "HolmesGPT 评测：从日志和指标找出故障原因",
    intro: "[HolmesGPT](https://holmesgpt.dev/) 是一款开源智能体，用于排查生产故障，在 Kubernetes、虚拟机、云服务和数据库中查找根因。它是 CNCF Sandbox 项目。",
    metaDescription: "HolmesGPT 评测：CNCF Sandbox 开源智能体，查询日志、指标与告警并解释可能的故障根因。本文介绍安装步骤、本地模型支持与使用限制。",
    twitterDescription: "HolmesGPT 评测：CNCF Sandbox 开源智能体，查询日志、指标与告警并解释可能的故障根因。本文介绍安装步骤、本地模型支持与使用限制。",
    audience: "考虑用 AI 排查故障、并在本地模型与托管模型间权衡的 SRE 和平台工程师。",
    readTime: "阅读约6分钟",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "HolmesGPT 评测",
    targetKeywords: [
      "holmesgpt review",
      "HolmesGPT 评测",
      "HolmesGPT Ollama",
      "HolmesGPT 本地 AI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**HolmesGPT 会自己查询实时日志、指标和告警并写出可能的根因；据 [README](https://github.com/HolmesGPT/holmesgpt#readme)，它按只读访问、遵循 RBAC 权限的方式设计。**它在你自己的机器或集群上运行，也可使用本地模型。",
    quickAnswerTop: {
      zh: {
        question: "HolmesGPT 值得一试的理由是什么？",
        answer: "你问某项服务为何出错，智能体就从你已在用的工具（如 Prometheus、Grafana、Loki、Kubernetes）中收集证据，并解释可能的原因。不一定需要 Kubernetes。",
        bullets: [
          "Apache-2.0 许可的免费开源软件。",
          "CNCF Sandbox 项目，最初由 Robusta.Dev 开发。",
          "支持托管模型提供商和自建模型服务器。",
          "它从你的系统读取的内容会发送给你所选的模型。"
        ],
        updatedDate: "2027-01"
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
        label: "HolmesGPT 是什么？",
        anchor: "what-is"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 HolmesGPT",
        anchor: "setup"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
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
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "需要了解的限制",
        anchor: "limits"
      },
      {
        label: "竞品与替代方案",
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
            text: "HolmesGPT 是命令行与集群内智能体，查询你的可观测性工具并说明问题所在。"
          },
          {
            type: "plain-terms",
            text: "你问某个服务为何出错，它收集日志、指标和状态，给出可能的原因。"
          }
        ],
        items: [
          "版本 0.50.0（2026 年 12 月 19 日）；12 月 28 日又发布了预发布版 0.51.0-alpha。",
          "本地模型：文档涵盖 Ollama 和 OpenAI 兼容服务器，Ollama 标注为实验性。",
          "访问权限：README 称其只读并遵循 RBAC 权限。",
          "许可与来源：Apache-2.0，最初由 Robusta.Dev 创建。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未对 HolmesGPT 进行实机体验。本评测依据项目文档、README 和发布记录。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**需要什么：** Homebrew、pipx 或 Docker，待排查系统的访问权限，以及支持工具调用的模型。",
          "**已知限制：** Ollama 页面建议先用托管模型；小型本地模型可能无法正确调用工具。",
          "**需要留意：** 可选的 Kubernetes 修复工具集可以执行扩缩容、回滚和编辑等变更。",
          "**何时换别的工具：** 写代码用编程智能体，在 Kubernetes 上部署模型用模型服务 Operator（见下面的替代方案）。"
        ]
      },
      overview: {
        id: "what-is",
        title: "HolmesGPT 是什么？",
        content: [
          "**HolmesGPT 以智能体循环工作：由模型决定查什么，用内置工具集读取实时数据，反复直到能给出解释。** 工具集覆盖 Kubernetes、Prometheus、Grafana、Loki、Elasticsearch、各类云、数据库等，也可自定义。",
          "它能从 AlertManager、PagerDuty、OpsGenie 或 Jira 拉取告警并回写结论。Operator 模式执行定时健康检查。Slack 和 Teams 通过 Robusta 平台使用。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**一条命令安装命令行工具，或用容器运行。**"
        ],
        columns: [
          "项目",
          "获取方法"
        ],
        rows: [
          {
            "项目": "下载",
            "获取方法": "执行 `brew tap robusta-dev/homebrew-holmesgpt` 后 `brew install holmesgpt`，或 `pipx install holmesgpt`；另有 Docker 及 macOS（Apple Silicon）、Linux、Windows 的[发布压缩包](https://github.com/HolmesGPT/holmesgpt/releases/latest)"
          },
          {
            "项目": "官网",
            "获取方法": "[holmesgpt.dev](https://holmesgpt.dev/)"
          },
          {
            "项目": "源代码",
            "获取方法": "[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)"
          },
          {
            "项目": "价格",
            "获取方法": "免费，Apache-2.0 许可证"
          },
          {
            "项目": "隐私",
            "获取方法": "未找到独立隐私页面；数据去向由所选模型决定"
          }
        ],
        note: "网页界面通过 Robusta 平台提供，可用 SaaS 或自托管。"
      },
      setup: {
        id: "setup",
        title: "如何安装 HolmesGPT",
        content: [
          "**顺序参照 CLI 安装页与各提供商页面。**"
        ],
        numberedItems: [
          "用 `brew tap robusta-dev/homebrew-holmesgpt` → `brew install holmesgpt` 或 `pipx install holmesgpt` 安装（[CLI 安装](https://holmesgpt.dev/latest/installation/cli-installation/)）。",
          "用 `holmes ask --help` 检查安装。",
          "选择模型：设置提供商的 API 密钥，或指向自建模型服务器。",
          "使用 Ollama 时启动 `ollama serve`、拉取模型、设置 `OLLAMA_API_BASE=\"http://localhost:11434\"`，并传入 `--model=\"ollama_chat/<模型>\"`。",
          "提出第一个问题，例如 `holmes ask \"what pods are failing?\"`。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**模型和服务器必须支持函数调用。**"
        ],
        items: [
          "**Ollama：**有文档支持，但 [Ollama 页面](https://holmesgpt.dev/latest/ai-providers/ollama/)称其为实验性，建议先用托管模型测试。",
          "**OpenAI 兼容服务器：**设置 `OPENAI_API_BASE`，无需密钥时 `OPENAI_API_KEY` 填任意值，并用 `--model=\"openai/<模型>\"`（[文档](https://holmesgpt.dev/latest/ai-providers/openai-compatible/)）。",
          "**Helm：**集群内 Ollama 须以服务方式运行，并由 `OLLAMA_API_BASE` 指向。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "询问某个 Pod 为何失败或挂起，并查看收集到的证据。",
          "从 AlertManager、PagerDuty、OpsGenie 或 Jira 拉取告警并回写结论。",
          "在 operator 模式下运行定时健康检查或部署验证。",
          "为未内置的系统添加自定义工具集。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**使用不支持函数调用的模型：**文档警告它可能编造答案。",
          "**没有基准就直接用本地模型：**按 Ollama 页面的建议先试托管模型，或用已知故障比较。",
          "**未配 API 密钥就升级 Helm 部署：**自 0.49.0 起 HTTP API 默认要求密钥。",
          "**自有证书颁发机构：**将证书以 base64 填入 `CERTIFICATE`。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**从系统收集的数据会进入提示词，因此日志和配置流向何处取决于所选模型。** 使用托管服务时数据会离开你的网络；用自建模型服务器时推理留在自己的硬件上。",
          "接入的数据源会自行联网，部分工具集会访问托管服务。"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "需要了解的限制",
        items: [
          "**工具内存上限：** 每次 shell 调用都有限制（默认 x86_64 为 800 MB，ARM 为 1500 MB），文档称 macOS 会忽略该上限。",
          "**质量取决于模型：**项目公布了自己的评测结果。",
          "**Ollama 配置**经由 LiteLLM；若模型出现问题，文档建议改用 OpenAI 兼容端点。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Goose](/zh/power-local-llm/goose-review)",
            "许可证": "Apache-2.0",
            "主要区别": "桌面与命令行的通用智能体，可使用本地模型。"
          },
          {
            "应用": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "许可证": "MIT",
            "主要区别": "终端编程智能体，面向代码而非正在发生的故障。"
          },
          {
            "应用": "[LLMKube](/zh/power-local-llm/llmkube-review)",
            "许可证": "Apache-2.0",
            "主要区别": "用于部署本地模型的 Kubernetes Operator，不做故障排查。"
          }
        ],
        note: "请在各项目页面核对最新的许可证与支持平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "必须用 Kubernetes 吗？",
            a: "不必。README 称虚拟机、物理机、云服务和容器也适用。"
          },
          {
            q: "除 Ollama 外用什么本地服务器？",
            a: "OpenAI 兼容模型页面涵盖支持函数调用的本地推理服务器。"
          },
          {
            q: "这是 Robusta 的产品吗？",
            a: "它最初由 Robusta.Dev 创建，现为 CNCF Sandbox 项目；Robusta 也提供相关平台。"
          },
          {
            q: "HolmesGPT 能用本地 LLM 吗？",
            a: "可以，通过 Ollama 或任何 OpenAI 兼容服务器，前提是模型支持函数调用。文档称 Ollama 支持仍属实验性，结果可能不稳定，建议用已知原因的故障来测试。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "HolmesGPT 是一个开发活跃、数据源丰富的开源故障排查工具。能使用托管模型的团队很容易上手评估。若日志必须留在内部，请预留时间用已知故障测试支持工具调用的模型，因为项目自己也称 Ollama 路线是实验性的。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[holmesgpt.dev：CLI 安装](https://holmesgpt.dev/latest/installation/cli-installation/)：安装文档，2027 年 1 月 1 日查阅。",
          "[holmesgpt.dev：Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/)：本地模型配置，2027 年 1 月 1 日查阅。",
          "[holmesgpt.dev：OpenAI 兼容模型](https://holmesgpt.dev/latest/ai-providers/openai-compatible/)：提供商配置，2027 年 1 月 1 日查阅。",
          "[README](https://github.com/HolmesGPT/holmesgpt#readme)：功能、数据源与访问方式，2027 年 1 月 1 日查阅。",
          "[发布记录](https://github.com/HolmesGPT/holmesgpt/releases)：版本与日期，2027 年 1 月 1 日查阅。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Goose 评测](/zh/power-local-llm/goose-review) — 桌面与命令行的通用智能体，可使用本地模型。",
          "[OpenCode 评测](/zh/power-local-llm/opencode-review) — 终端编程智能体，面向代码而非正在发生的故障。",
          "[LLMKube 评测](/zh/power-local-llm/llmkube-review) — 用于部署本地模型的 Kubernetes Operator，不做故障排查。",
          "[本地 AI 应用目录](/zh/directory) — 完整的本地 AI 工具目录."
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
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة HolmesGPT: أسباب الأعطال من سجلاتك ومقاييسك",
    seoTitle: "مراجعة HolmesGPT: أسباب الأعطال من سجلاتك ومقاييسك",
    intro: "[HolmesGPT](https://holmesgpt.dev/) وكيل مفتوح المصدر يحقق في أعطال الإنتاج ويبحث عن أسبابها في Kubernetes والآلات الافتراضية والخدمات السحابية وقواعد البيانات. وهو مشروع ضمن CNCF Sandbox.",
    metaDescription: "مراجعة HolmesGPT: وكيل مفتوح المصدر ضمن CNCF Sandbox يستعلم عن السجلات والمقاييس والتنبيهات ويشرح السبب المرجّح. التثبيت والنماذج المحلية والقيود.",
    twitterDescription: "مراجعة HolmesGPT: وكيل مفتوح المصدر ضمن CNCF Sandbox يستعلم عن السجلات والمقاييس والتنبيهات ويشرح السبب المرجّح. التثبيت والنماذج المحلية والقيود.",
    audience: "مهندسو SRE والمنصات الذين يريدون محققًا في الأعطال ويوازنون بين نموذج محلي ومستضاف.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة HolmesGPT",
    targetKeywords: [
      "holmesgpt review",
      "مراجعة HolmesGPT",
      "HolmesGPT Ollama",
      "HolmesGPT الذكاء الاصطناعي المحلي"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يستعلم HolmesGPT بنفسه عن سجلاتك ومقاييسك وتنبيهاتك ويكتب السبب المرجّح، وبحسب [README](https://github.com/HolmesGPT/holmesgpt#readme) صُمّم للوصول بالقراءة فقط مع احترام صلاحيات RBAC.** يعمل على جهازك أو عنقودك ويمكنه استخدام نموذج محلي أيضًا.",
    quickAnswerTop: {
      ar: {
        question: "لماذا تجرّب HolmesGPT؟",
        answer: "تسأل لماذا يتعطل شيء ما فيجمع الوكيل الأدلة من أدوات تستخدمها أصلًا مثل Prometheus وGrafana وLoki وKubernetes، ثم يشرح السبب المرجّح. ولا يشترط Kubernetes.",
        bullets: [
          "مجاني ومفتوح المصدر برخصة Apache-2.0.",
          "مشروع ضمن CNCF Sandbox طوّرته Robusta.Dev في الأصل.",
          "يعمل مع مزودين مستضافين ومع خوادم نماذج تشغّلها بنفسك.",
          "ما يقرؤه من أنظمتك يُرسل إلى النموذج الذي تختاره."
        ],
        updatedDate: "2027-01"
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
        label: "ما هو HolmesGPT؟",
        anchor: "what-is"
      },
      {
        label: "الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة تثبيت HolmesGPT",
        anchor: "setup"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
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
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "قيود ينبغي معرفتها",
        anchor: "limits"
      },
      {
        label: "المنافسون والبدائل",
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
        label: "قراءة ذات صلة",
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
            text: "HolmesGPT وكيل لسطر الأوامر والعنقود يستعلم أدوات المراقبة لديك ويشرح موضع الخلل."
          },
          {
            type: "plain-terms",
            text: "تسأل لماذا يتعطل شيء ما، فيجمع السجلات والمقاييس والحالات ويكتب سببًا مرجحًا."
          }
        ],
        items: [
          "الإصدار 0.50.0 (19 ديسمبر 2026)، ثم صدر الإصدار التمهيدي 0.51.0-alpha في 28 ديسمبر 2026.",
          "النماذج المحلية: Ollama والخوادم المتوافقة مع OpenAI موثقة، وOllama موسوم بالتجريبي.",
          "الصلاحيات: يقول README إن الوكيل للقراءة فقط ويحترم أذونات RBAC.",
          "الرخصة والمنشأ: Apache-2.0، أنشأه في الأصل Robusta.Dev."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum أداة HolmesGPT عمليًا. تستند هذه المراجعة إلى توثيق المشروع وملف README وإصداراته."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**ما تحتاجه:** Homebrew أو pipx أو Docker، وصلاحية الوصول إلى الأنظمة المراد فحصها، ونموذج يدعم استدعاء الأدوات.",
          "**قيود معروفة:** توصي صفحة Ollama بنموذج مستضاف أولًا، وقد تخفق النماذج المحلية الصغيرة في استدعاء الأدوات.",
          "**انتبه إلى:** مجموعة أدوات المعالجة الاختيارية لـ Kubernetes التي تطبّق تغييرات مثل تغيير الحجم والتراجع والتعديل.",
          "**متى تناسبك أداة أخرى:** وكيل برمجة للشيفرة، ومشغّل خدمة لتقديم النماذج على Kubernetes (انظر البدائل)."
        ]
      },
      overview: {
        id: "what-is",
        title: "ما هو HolmesGPT؟",
        content: [
          "**يعمل HolmesGPT في حلقة: يقرر النموذج ما يُفحص، وتستعلم الأدوات المدمجة البيانات الحية، وتتكرر العملية حتى يتضح التفسير.** تشمل الأدوات Kubernetes وPrometheus وGrafana وLoki وElasticsearch ومزوّدي السحابة وقواعد البيانات وغيرها، ويمكنك إضافة أدواتك.",
          "يستطيع جلب التنبيهات من AlertManager أو PagerDuty أو OpsGenie أو Jira وكتابة النتائج فيها. ويجري وضع المشغّل فحوصًا صحية مجدولة. أما Slack وTeams فعبر منصة Robusta."
        ]
      },
      getIt: {
        id: "get-it",
        title: "الحصول عليه",
        content: [
          "**ثبّت أداة سطر الأوامر بأمر واحد أو شغّلها في حاوية.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "التنزيل",
            "طريقة الحصول": "`brew tap robusta-dev/homebrew-holmesgpt` ثم `brew install holmesgpt`، أو `pipx install holmesgpt`؛ مع Docker و[أرشيفات الإصدار](https://github.com/HolmesGPT/holmesgpt/releases/latest) لـ macOS (Apple Silicon) وLinux وWindows"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[holmesgpt.dev](https://holmesgpt.dev/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني، رخصة Apache-2.0"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "لم توجد صفحة خصوصية مستقلة؛ اختيار النموذج يحدد وجهة البيانات"
          }
        ],
        note: "تُقدَّم واجهة الويب عبر منصة Robusta، خدمةً أو باستضافة ذاتية."
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت HolmesGPT",
        content: [
          "**يتبع الترتيب صفحة تثبيت CLI وصفحات المزودين.**"
        ],
        numberedItems: [
          "ثبّت عبر `brew tap robusta-dev/homebrew-holmesgpt` → `brew install holmesgpt` أو عبر `pipx install holmesgpt` ([تثبيت CLI](https://holmesgpt.dev/latest/installation/cli-installation/)).",
          "تحقق من التثبيت بالأمر `holmes ask --help`.",
          "اختر نموذجًا: اضبط مفتاح API لمزود أو وجّه Holmes إلى خادمك.",
          "مع Ollama شغّل `ollama serve` ونزّل نموذجًا واضبط `OLLAMA_API_BASE=\"http://localhost:11434\"` ومرّر `--model=\"ollama_chat/<model>\"`.",
          "اطرح سؤالك الأول، مثل `holmes ask \"what pods are failing?\"`."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**يجب أن يدعم النموذج والخادم استدعاء الدوال.**"
        ],
        items: [
          "**Ollama:** موثق، لكن [صفحة Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/) تصفه بالتجريبي وتنصح بالاختبار أولًا بنموذج مستضاف.",
          "**الخوادم المتوافقة مع OpenAI:** اضبط `OPENAI_API_BASE` وأي قيمة في `OPENAI_API_KEY` إن لم يلزم مفتاح، ثم `--model=\"openai/<model>\"` ([التوثيق](https://holmesgpt.dev/latest/ai-providers/openai-compatible/)).",
          "**Helm:** داخل العنقود يجب أن يعمل Ollama خدمةً يشير إليها `OLLAMA_API_BASE`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "اسأل لماذا يفشل Pod أو يبقى معلقًا وراجع الأدلة المجموعة.",
          "اجعله يجلب تنبيهًا من AlertManager أو PagerDuty أو OpsGenie أو Jira ويكتب النتائج.",
          "نفّذ فحوصًا مجدولة أو تحقق من عمليات النشر بوضع operator.",
          "أضف مجموعة أدوات خاصة لنظام غير مدمج."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام نموذج لا يدعم استدعاء الدوال:** يحذّر التوثيق من أنه قد يختلق الإجابات.",
          "**البدء بنموذج محلي دون مرجع:** جرّب نموذجًا مستضافًا أولًا كما تقترح صفحة Ollama أو قارن على أعطال معروفة.",
          "**ترقية تثبيت Helm دون مفتاح API:** منذ 0.49.0 تتطلب واجهة HTTP مفتاحًا افتراضيًا.",
          "**سلطة شهادات خاصة:** مرّر الشهادة بصيغة base64 في `CERTIFICATE`."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تدخل البيانات المجمّعة من أنظمتك في المطالبة، فالنموذج الذي تختاره يحدد أين تذهب السجلات والإعدادات.** مع مزوّد مستضاف تغادر شبكتك، ومع خادم نماذج تشغّله بنفسك يبقى الاستدلال على عتادك.",
          "تجري مصادر البيانات المتصلة اتصالاتها الخاصة بالشبكة، وتتصل بعض مجموعات الأدوات بخدمات مستضافة."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "قيود ينبغي معرفتها",
        items: [
          "**حدّ ذاكرة للأدوات:** كل استدعاء shell محدود (800 MB على x86_64 و1500 MB على ARM افتراضيًا)، ويذكر التوثيق أن macOS يتجاهل الحد.",
          "**الجودة تتوقف على النموذج:** ينشر المشروع نتائج تقييمه الخاصة.",
          "**إعدادات Ollama** تمر عبر LiteLLM، ويقترح التوثيق النقطة المتوافقة مع OpenAI إن سبّب نموذج مشكلة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "الرخصة",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Goose](/ar/power-local-llm/goose-review)",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "وكيل عام لسطح المكتب وسطر الأوامر يعمل مع النماذج المحلية."
          },
          {
            "التطبيق": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "الرخصة": "MIT",
            "الفرق الأساسي": "وكيل برمجة في الطرفية، موجّه للشيفرة لا للأعطال الجارية."
          },
          {
            "التطبيق": "[LLMKube](/ar/power-local-llm/llmkube-review)",
            "الرخصة": "Apache-2.0",
            "الفرق الأساسي": "مشغّل Kubernetes لتقديم النماذج المحلية، ولا يحقق في الأعطال."
          }
        ],
        note: "تحقق من الرخصة والمنصات الحالية في صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل أحتاج إلى Kubernetes؟",
            a: "لا. يذكر README الأجهزة الافتراضية والخوادم الفعلية والخدمات السحابية والحاويات أيضًا."
          },
          {
            q: "أي خادم محلي غير Ollama؟",
            a: "تتناول صفحة النماذج المتوافقة مع OpenAI خوادم الاستدلال المحلية الداعمة لاستدعاء الدوال."
          },
          {
            q: "هل هو منتج من Robusta؟",
            a: "أنشأه Robusta.Dev أصلًا وهو اليوم مشروع ضمن CNCF Sandbox، وتقدّم Robusta منصة مبنية حوله."
          },
          {
            q: "هل يعمل HolmesGPT مع نموذج LLM محلي؟",
            a: "نعم، عبر Ollama أو أي خادم متوافق مع OpenAI، بشرط أن يدعم النموذج استدعاء الدوال. يصف التوثيق دعم Ollama بأنه تجريبي وأن النتائج قد تتفاوت، فاختبره على أعطال تعرف سببها."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "HolmesGPT محقق أعطال مفتوح يتطور بنشاط وغني بمصادر البيانات. يسهل تقييمه على فريق يُسمح له بنموذج مستضاف. وإن وجب بقاء السجلات داخليًا فخصص وقتًا لاختبار نموذج يدعم الأدوات على أعطال معروفة، فالمشروع نفسه يصف مسار Ollama بالتجريبي."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[holmesgpt.dev: تثبيت CLI](https://holmesgpt.dev/latest/installation/cli-installation/): توثيق التثبيت، قُرئ في 1 يناير 2027.",
          "[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/): إعداد النماذج المحلية، قُرئ في 1 يناير 2027.",
          "[holmesgpt.dev: النماذج المتوافقة مع OpenAI](https://holmesgpt.dev/latest/ai-providers/openai-compatible/): إعداد المزود، قُرئ في 1 يناير 2027.",
          "[README](https://github.com/HolmesGPT/holmesgpt#readme): الميزات ومصادر البيانات ونموذج الوصول، قُرئ في 1 يناير 2027.",
          "[الإصدارات](https://github.com/HolmesGPT/holmesgpt/releases): الأرقام والتواريخ، قُرئ في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءة ذات صلة",
        items: [
          "[مراجعة Goose](/ar/power-local-llm/goose-review) — وكيل عام لسطح المكتب وسطر الأوامر يعمل مع النماذج المحلية.",
          "[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل برمجة في الطرفية، موجّه للشيفرة لا للأعطال الجارية.",
          "[مراجعة LLMKube](/ar/power-local-llm/llmkube-review) — مشغّل Kubernetes لتقديم النماذج المحلية، ولا يحقق في الأعطال.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    theme: "Local AI Agents & Tool Use",
    title: "HolmesGPT 리뷰: 로그와 지표로 장애 원인 찾기",
    seoTitle: "HolmesGPT 리뷰: 로그와 지표로 장애 원인 찾기",
    intro: "[HolmesGPT](https://holmesgpt.dev/)는 운영 장애를 조사해 Kubernetes, VM, 클라우드 서비스, 데이터베이스에서 근본 원인을 찾는 오픈 소스 에이전트입니다. CNCF Sandbox 프로젝트입니다.",
    metaDescription: "HolmesGPT 리뷰: 로그, 지표, 알림을 조회해 가능성 높은 장애 원인을 설명하는 CNCF Sandbox 오픈 소스 에이전트. 설치, 로컬 모델, 한계를 정리했습니다.",
    twitterDescription: "HolmesGPT 리뷰: 로그, 지표, 알림을 조회해 가능성 높은 장애 원인을 설명하는 CNCF Sandbox 오픈 소스 에이전트. 설치, 로컬 모델, 한계를 정리했습니다.",
    audience: "AI 장애 조사를 검토하며 로컬 모델과 호스팅 모델을 비교하려는 SRE·플랫폼 엔지니어.",
    readTime: "6분 읽기",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "HolmesGPT 리뷰",
    targetKeywords: [
      "holmesgpt review",
      "HolmesGPT 리뷰",
      "HolmesGPT Ollama",
      "HolmesGPT 로컬 AI"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**HolmesGPT는 실시간 로그, 지표, 알림을 직접 조회해 가능성 높은 원인을 정리하며, [README](https://github.com/HolmesGPT/holmesgpt#readme)에 따르면 RBAC 권한을 따르는 읽기 전용 접근을 전제로 설계되었습니다.** 사용자의 컴퓨터나 클러스터에서 실행되며 로컬 모델도 쓸 수 있습니다.",
    quickAnswerTop: {
      ko: {
        question: "HolmesGPT를 써 볼 만한 이유는 무엇입니까?",
        answer: "무엇이 왜 실패하는지 물으면 Prometheus, Grafana, Loki, Kubernetes 등 이미 쓰는 도구에서 근거를 모아 가능한 원인을 설명합니다. Kubernetes가 필수는 아닙니다.",
        bullets: [
          "Apache-2.0 무료 오픈 소스.",
          "원래 Robusta.Dev가 만든 CNCF Sandbox 프로젝트.",
          "호스팅 제공업체와 직접 운영하는 모델 서버를 모두 지원.",
          "시스템에서 읽은 내용은 선택한 모델로 전송됩니다."
        ],
        updatedDate: "2027-01"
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
        label: "HolmesGPT란?",
        anchor: "what-is"
      },
      {
        label: "다운로드 및 설치",
        anchor: "get-it"
      },
      {
        label: "HolmesGPT 설치 방법",
        anchor: "setup"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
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
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "알아 둘 제한 사항",
        anchor: "limits"
      },
      {
        label: "경쟁 제품과 대안",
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
            text: "HolmesGPT는 관측 도구를 조회해 무엇이 잘못됐는지 설명하는 명령줄·클러스터용 에이전트입니다."
          },
          {
            type: "plain-terms",
            text: "무엇이 왜 실패하는지 물으면 로그, 지표, 상태를 모아 유력한 원인을 정리해 줍니다."
          }
        ],
        items: [
          "버전 0.50.0(2026년 12월 19일). 12월 28일에는 프리릴리스 0.51.0-alpha가 나왔습니다.",
          "로컬 모델: Ollama와 OpenAI 호환 서버가 문서화되어 있으며 Ollama는 실험 단계로 표시됩니다.",
          "접근 권한: README에 따르면 읽기 전용이며 RBAC 권한을 따릅니다.",
          "라이선스와 출처: Apache-2.0, 처음에는 Robusta.Dev가 만들었습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 HolmesGPT를 직접 사용해 시험하지 않았습니다. 이 리뷰는 프로젝트 문서, README, 릴리스를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치 전 확인",
        items: [
          "**필요한 것:** Homebrew, pipx 또는 Docker, 조사 대상 시스템 접근 권한, 도구 호출을 지원하는 모델.",
          "**알려진 제한:** Ollama 문서는 호스팅 모델을 먼저 권합니다. 작은 로컬 모델은 도구를 제대로 호출하지 못할 수 있습니다.",
          "**주의할 점:** 선택형 Kubernetes 복구 도구 세트는 스케일링, 롤백, 편집 같은 변경을 적용할 수 있습니다.",
          "**다른 도구가 나은 경우:** 코드 작업은 코딩 에이전트, Kubernetes에서의 모델 서빙은 서빙 오퍼레이터(아래 대안 참조)."
        ]
      },
      overview: {
        id: "what-is",
        title: "HolmesGPT란?",
        content: [
          "**HolmesGPT는 에이전트 루프로 동작합니다. 모델이 확인할 것을 정하고 내장 도구 세트가 실시간 데이터를 조회하며 설명이 나올 때까지 반복합니다.** Kubernetes, Prometheus, Grafana, Loki, Elasticsearch, 클라우드, 데이터베이스 등을 지원하며 직접 추가할 수도 있습니다.",
          "AlertManager, PagerDuty, OpsGenie, Jira에서 알림을 가져와 결과를 다시 기록할 수 있습니다. 오퍼레이터 모드는 예약 상태 점검을 실행합니다. Slack과 Teams는 Robusta 플랫폼을 통합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "다운로드 및 설치",
        content: [
          "**명령 한 줄로 CLI를 설치하거나 컨테이너로 실행하십시오.**"
        ],
        columns: [
          "항목",
          "얻는 방법"
        ],
        rows: [
          {
            "항목": "다운로드",
            "얻는 방법": "`brew tap robusta-dev/homebrew-holmesgpt` 후 `brew install holmesgpt`, 또는 `pipx install holmesgpt`. Docker와 macOS(Apple Silicon)·Linux·Windows용 [릴리스 아카이브](https://github.com/HolmesGPT/holmesgpt/releases/latest)도 있습니다"
          },
          {
            "항목": "공식 웹사이트",
            "얻는 방법": "[holmesgpt.dev](https://holmesgpt.dev/)"
          },
          {
            "항목": "소스 코드",
            "얻는 방법": "[GitHub: HolmesGPT/holmesgpt](https://github.com/HolmesGPT/holmesgpt)"
          },
          {
            "항목": "가격",
            "얻는 방법": "무료, Apache-2.0 라이선스"
          },
          {
            "항목": "개인정보",
            "얻는 방법": "별도 개인정보 페이지는 찾지 못했으며 모델 선택이 데이터 이동을 결정합니다"
          }
        ],
        note: "웹 인터페이스는 Robusta 플랫폼을 통해 SaaS 또는 셀프 호스팅으로 제공됩니다."
      },
      setup: {
        id: "setup",
        title: "HolmesGPT 설치 방법",
        content: [
          "**CLI 설치와 제공업체 문서의 순서를 따릅니다.**"
        ],
        numberedItems: [
          "`brew tap robusta-dev/homebrew-holmesgpt` → `brew install holmesgpt` 또는 `pipx install holmesgpt`로 설치합니다([CLI 설치](https://holmesgpt.dev/latest/installation/cli-installation/)).",
          "`holmes ask --help`로 설치를 확인합니다.",
          "모델을 선택합니다. 제공업체 API 키를 설정하거나 직접 운영하는 서버를 지정합니다.",
          "Ollama는 `ollama serve`를 실행하고 모델을 받은 뒤 `OLLAMA_API_BASE=\"http://localhost:11434\"`를 설정하고 `--model=\"ollama_chat/<모델>\"`을 지정합니다.",
          "첫 질문을 합니다. 예: `holmes ask \"what pods are failing?\"`"
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**모델과 서버가 함수 호출을 지원해야 합니다.**"
        ],
        items: [
          "**Ollama:** 문서화되어 있으나 [Ollama 페이지](https://holmesgpt.dev/latest/ai-providers/ollama/)는 실험 단계라고 하며 먼저 호스팅 모델로 시험하기를 권합니다.",
          "**OpenAI 호환 서버:** `OPENAI_API_BASE`를 설정하고 키가 필요 없으면 `OPENAI_API_KEY`에 임의 값을 넣은 뒤 `--model=\"openai/<모델>\"`을 지정합니다([문서](https://holmesgpt.dev/latest/ai-providers/openai-compatible/)).",
          "**Helm:** 클러스터 안에서는 Ollama를 서비스로 실행하고 `OLLAMA_API_BASE`가 이를 가리켜야 합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "Pod가 실패하거나 대기 중인 이유를 묻고 수집된 근거를 확인합니다.",
          "AlertManager, PagerDuty, OpsGenie, Jira의 알림을 가져와 결과를 다시 기록합니다.",
          "오퍼레이터 모드로 예약 상태 점검이나 배포 검증을 실행합니다.",
          "내장되지 않은 시스템용 도구 모음을 직접 추가합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**함수 호출을 지원하지 않는 모델 사용:** 문서는 답을 지어낼 수 있다고 경고합니다.",
          "**기준 없이 로컬 모델부터 시작:** Ollama 페이지의 권장대로 호스팅 모델을 먼저 쓰거나 원인을 아는 장애로 비교합니다.",
          "**API 키 없이 Helm 설치 업그레이드:** 0.49.0부터 HTTP API는 기본적으로 키를 요구합니다.",
          "**자체 인증 기관:** 인증서를 base64로 `CERTIFICATE`에 전달합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**시스템에서 모은 데이터가 프롬프트에 들어가므로 선택한 모델에 따라 로그와 설정이 어디로 가는지 정해집니다.** 호스팅 제공자를 쓰면 네트워크를 벗어나고, 직접 운영하는 모델 서버를 쓰면 추론은 자체 하드웨어에서 이뤄집니다.",
          "연결한 데이터 소스는 자체 네트워크 호출을 하며 일부 도구 모음은 호스팅 서비스에 접속합니다."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "알아 둘 제한 사항",
        items: [
          "**도구 메모리 상한:** 셸 호출마다 제한이 있으며(기본 x86_64 800 MB, ARM 1500 MB) 문서에 따르면 macOS는 이를 무시합니다.",
          "**품질은 모델에 달려 있습니다:** 프로젝트는 자체 평가 결과를 공개합니다.",
          "**Ollama 구성**은 LiteLLM을 거치며 문제가 생기면 문서는 OpenAI 호환 엔드포인트를 안내합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "라이선스",
          "주요 차이점"
        ],
        rows: [
          {
            "앱": "[Goose](/ko/power-local-llm/goose-review)",
            "라이선스": "Apache-2.0",
            "주요 차이점": "로컬 모델도 쓰는 데스크톱·CLI 범용 에이전트."
          },
          {
            "앱": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "라이선스": "MIT",
            "주요 차이점": "터미널 코딩 에이전트로, 진행 중인 장애가 아닌 코드용입니다."
          },
          {
            "앱": "[LLMKube](/ko/power-local-llm/llmkube-review)",
            "라이선스": "Apache-2.0",
            "주요 차이점": "로컬 모델을 서빙하는 Kubernetes 오퍼레이터이며 장애를 조사하지 않습니다."
          }
        ],
        note: "최신 라이선스와 지원 플랫폼은 각 프로젝트 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Kubernetes가 필요합니까?",
            a: "아닙니다. README에 따르면 VM, 베어메탈, 클라우드 서비스, 컨테이너에서도 동작합니다."
          },
          {
            q: "Ollama 외에 어떤 로컬 서버를 쓸 수 있습니까?",
            a: "OpenAI 호환 모델 문서가 함수 호출을 지원하는 로컬 추론 서버를 다룹니다."
          },
          {
            q: "Robusta 제품입니까?",
            a: "처음에는 Robusta.Dev가 만들었고 현재는 CNCF Sandbox 프로젝트입니다. Robusta는 관련 플랫폼도 제공합니다."
          },
          {
            q: "HolmesGPT는 로컬 LLM으로 동작합니까?",
            a: "예. 함수 호출을 지원하는 모델이라면 Ollama나 OpenAI 호환 서버로 사용할 수 있습니다. 문서는 Ollama 지원이 실험 단계이며 결과가 일정하지 않을 수 있다고 밝힙니다. 원인을 이미 아는 장애로 시험하십시오."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "HolmesGPT는 활발히 개발되는 오픈 장애 조사 도구이며 데이터 소스가 풍부합니다. 호스팅 모델을 쓸 수 있는 팀은 평가하기 쉽습니다. 로그를 내부에 두어야 한다면 프로젝트 스스로 Ollama 경로를 실험 단계라고 하므로, 알려진 장애로 도구 호출 모델을 시험할 시간을 잡으십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[holmesgpt.dev: CLI 설치](https://holmesgpt.dev/latest/installation/cli-installation/): 설치 문서, 2027년 1월 1일 확인.",
          "[holmesgpt.dev: Ollama](https://holmesgpt.dev/latest/ai-providers/ollama/): 로컬 모델 설정, 2027년 1월 1일 확인.",
          "[holmesgpt.dev: OpenAI 호환 모델](https://holmesgpt.dev/latest/ai-providers/openai-compatible/): 제공업체 설정, 2027년 1월 1일 확인.",
          "[README](https://github.com/HolmesGPT/holmesgpt#readme): 기능, 데이터 소스, 접근 방식, 2027년 1월 1일 확인.",
          "[릴리스](https://github.com/HolmesGPT/holmesgpt/releases): 버전과 날짜, 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Goose 리뷰](/ko/power-local-llm/goose-review) — 로컬 모델도 쓰는 데스크톱·CLI 범용 에이전트.",
          "[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 터미널 코딩 에이전트로, 진행 중인 장애가 아닌 코드용입니다.",
          "[LLMKube 리뷰](/ko/power-local-llm/llmkube-review) — 로컬 모델을 서빙하는 Kubernetes 오퍼레이터이며 장애를 조사하지 않습니다.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
