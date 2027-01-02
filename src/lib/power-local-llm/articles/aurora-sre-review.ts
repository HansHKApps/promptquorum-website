// Aurora SRE Review: self-hosted incident investigation agent
// Slug: aurora-sre-review
// Sources (read 2026-12-25, no hands-on testing): aurorasre.ai (home, privacy policy), Arvo-AI/aurora repository
// (README, .env.example, compose file, website/docs, cli/). v1.5.40 (2026-12-21), last substantive commit 2026-12-24. No prices.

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
    originalSource: "https://github.com/Arvo-AI/aurora",
    nugget: {
      angle: "self-hosted with Ollama",
      fact: "Aurora is Apache-2.0 software that can be self-hosted and run with local models through Ollama, including an air-tight deployment bundle per the README.",
      sourceUrl: "https://github.com/Arvo-AI/aurora",
      readDate: "2027-01-01"
    },
    title: "Aurora SRE Review: Self-Hosted Incident Agent That Runs With Ollama",
    seoTitle: "Aurora SRE Review: Incident Agent With Ollama Support",
    intro: "Aurora SRE is an open-source agent from Arvo AI that investigates cloud and Kubernetes incidents and drafts root cause analyses, and it can be self-hosted with a local model. This review is based on the official website, the repository and its documentation.",
    metaDescription: "Aurora SRE Review: self-host an open-source incident investigation agent with Ollama. Setup steps, hardware, hosted CLI default and sandbox limits.",
    twitterDescription: "Aurora SRE Review: self-host an open-source incident investigation agent with Ollama. Setup steps, hardware, hosted CLI default and sandbox limits.",
    audience: "SRE and platform teams deciding how to run an incident investigation agent without sending more data away than they intend.",
    readTime: "6 min read",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "aurora sre review",
    targetKeywords: [
      "aurora sre review",
      "aurora sre self hosted",
      "aurora ollama",
      "ai incident investigation agent",
      "open source root cause analysis",
      "aurora cli privacy"
    ],
    current_models_mentioned: [
      "Llama 3.1",
      "Qwen 2.5"
    ],
    current_hardware_mentioned: [
      "8 GB RAM"
    ],
    leadAnswerBlock: "**Aurora SRE is free, Apache-2.0 software for investigating cloud incidents that you can self-host and run with a local model through Ollama.** The short setup on the homepage is a different path: it installs a laptop tool that reports to a hosted server by default.",
    quickAnswerTop: {
      en: {
        question: "Does Aurora SRE run fully on my own infrastructure?",
        answer: "It can, if you self-host it with Docker or Kubernetes and set it to use Ollama. The default model provider is a cloud service, and the homepage command installs a CLI that connects to a hosted server.",
        bullets: [
          "Self-hosting needs Docker 24.0 or newer, Compose and Make; 8 GB RAM minimum.",
          "Ollama is set up in the .env file; the default provider mode is OpenRouter.",
          "Under Docker Compose, agent commands run inside the Aurora containers."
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
        label: "What Is Aurora SRE?",
        anchor: "what-is"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Set Up Self-Hosted Aurora",
        anchor: "setup"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "Running It With Local AI",
        anchor: "local-ai-setup"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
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
            text: "Aurora SRE is an open-source incident investigation agent that you can self-host and point at a local model."
          },
          {
            type: "plain-terms",
            text: "When something breaks in your cloud, an AI agent reads logs and settings and writes up a likely cause."
          }
        ],
        items: [
          "Version 1.5.42 was released on 31 December 2026.",
          "Local AI: Ollama works when self-hosted and configured; it is not the default.",
          "Watch out: the homepage setup uses a hosted server, and Docker Compose installs run commands without separate sandbox pods.",
          "Maker: Arvo AI Ltd., Montreal, Canada."
        ],
        callouts: [
          {
            type: "note",
            text: "These points come from the documentation and configuration files, not from running Aurora or watching its network traffic."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install",
        items: [
          "**Two setup paths.** The homepage gives a line to paste into your coding agent that installs the `aurora-sre` command line tool. Its default server is [aurora-ai.net](https://github.com/Arvo-AI/aurora/blob/main/cli/src/config.js), and the [CLI README](https://github.com/Arvo-AI/aurora/tree/main/cli) says the server does the thinking while the output of each read-only command is sent back to it. At setup it also sends tool names and versions, account, cluster and GitHub user names, variable and file names, tool addresses, MCP server names and the repository; `aurora detect --json` shows this first. The CLI can also point at your own server with `--url`.",
          "**Cloud model by default.** The example configuration sets the provider mode to openrouter. For local AI, change the Ollama address, provider mode and model names.",
          "**No separate sandbox with Docker Compose.** The [environment reference](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) says pod isolation is off there and commands run inside the Aurora containers, which suits an install used by one team only. The Helm chart turns isolation on.",
          "**Credentials.** The agent works with your cloud accounts; give it roles with read access only where you can."
        ]
      },
      overview: {
        id: "what-is",
        title: "What Is Aurora SRE?",
        content: [
          "**Aurora is an agent for site reliability work: it takes an alert, gathers evidence from cloud, Kubernetes and monitoring tools, and drafts a root cause analysis.** The README also lists knowledge base search, Terraform analysis and an MCP server for editors and assistants. The maker publishes a [benchmark](https://www.aurorasre.ai/benchmark) of 19 injected Kubernetes faults, with each run’s result; Arvo wrote the scenarios and the grading criteria.",
          "The current release is [v1.5.42](https://github.com/Arvo-AI/aurora/releases/tag/v1.5.42) from 31 December 2026. The README says there is no per-seat or per-incident pricing and no telemetry to Arvo AI for self-hosted installs."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Self-hosting is free. It takes a terminal, Docker and a few configuration steps.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Docker Compose",
            "How to get it": "`git clone https://github.com/arvo-ai/aurora.git`, `make init`, `.env`, `make prod-prebuilt`"
          },
          {
            Option: "Kubernetes",
            "How to get it": "Helm chart from [github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora)"
          },
          {
            Option: "Air-gapped",
            "How to get it": "`make prod-airtight`; see the deployment docs"
          },
          {
            Option: "Website",
            "How to get it": "[aurorasre.ai](https://www.aurorasre.ai)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[aurorasre.ai/privacy-policy](https://www.aurorasre.ai/privacy-policy)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora) (Apache-2.0)"
          }
        ],
        note: "The privacy policy describes self-hosted Aurora; we found no section in it about the hosted service that the CLI uses by default."
      },
      setup: {
        id: "setup",
        title: "Set Up Self-Hosted Aurora",
        content: [
          "**Clone, set secrets, point it at Ollama and start the containers.**"
        ],
        numberedItems: [
          "Run `git clone https://github.com/arvo-ai/aurora.git && cd aurora && make init`.",
          "In `.env`, set `OLLAMA_BASE_URL=http://host.docker.internal:11434`, `LLM_PROVIDER_MODE=direct` and model names with the `ollama/` prefix.",
          "Run `make prod-prebuilt`.",
          "Copy the Vault root token from `docker logs vault-init` into `.env`, then run `make down && make prod-prebuilt`.",
          "Open `http://localhost:3000` and register at once: the first user becomes admin."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Alerts.** Send alerts from PagerDuty, Datadog or Grafana and let a background investigation start.",
          "**Postmortems.** Generate a report and export it to Confluence, Notion or SharePoint.",
          "**Fixes.** The README says it can open pull requests with a remediation; review them before merging.",
          "**Editors.** Connect Cursor or Claude Desktop through the MCP server."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        items: [
          "**Platform:** minimum 8 GB RAM, 4 CPU cores and 10 GB free disk; 16 GB, 8 cores and 20 GB recommended.",
          "**Model:** not included in those figures; larger local models need far more memory."
        ]
      },
      localAi: {
        id: "local-ai-setup",
        title: "Running It With Local AI",
        content: [
          "**For local AI, point Aurora at Ollama: set the Ollama base URL, switch the provider mode to direct and name your models with the ollama/ prefix.** The documentation example uses llama3.1.",
          "The [provider docs](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) suggest llama3.1:70b or qwen2.5:32b for root cause work, which need far more memory than the 8 GB that Aurora itself asks for, and describe llama3.2 as fast but limited at tool calling."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Ollama address inside Docker:** use `host.docker.internal`, not `localhost`, and check `ollama list`.",
          "**Vault token missing:** services cannot reach Vault until it is in `.env` and the stack restarted.",
          "**Weak or unreachable model:** safety guardrails are on by default and fail closed on any model error.",
          "**Opening ports on a remote server:** the quickstart opens 3000, 5080 and 5006; limit who can reach them."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Platform teams** that already run Docker or Kubernetes.",
          "**Teams with data rules** that need a self-hosted agent and local models.",
          "**Not ideal** for a single developer who wants a one-click desktop app."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        rows: [
          {
            App: "[goose](/power-local-llm/goose-review)",
            Platforms: "Mac, Windows, Linux",
            License: "Apache-2.0",
            "Key difference": "General agent that works on your own computer"
          },
          {
            App: "[Agent Zero](/power-local-llm/agent-zero-review)",
            Platforms: "Mac, Windows, Linux",
            License: "MIT",
            "Key difference": "Agent framework with its own Linux environment"
          }
        ],
        note: "Both are general agents rather than incident tools."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Aurora SRE free?",
            a: "The code is Apache-2.0 and the README says there is no per-seat or per-incident pricing. A cloud model provider, if you use one, bills separately."
          },
          {
            q: "Can it run air-gapped?",
            a: "The README says Ollama allows fully air-gapped operation and the deployment docs describe an air-tight bundle."
          },
          {
            q: "What hardware does Aurora need?",
            a: "The quickstart lists 8 GB RAM and 4 cores as minimum, with 16 GB and 8 cores recommended, not counting the model."
          },
          {
            q: "Does the CLI change my systems?",
            a: "The CLI README says it only runs commands from its read-only list and refuses the rest."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Aurora SRE is a solid candidate for teams that want incident investigation on their own infrastructure, provided they self-host it and configure a local model. Do not assume that the quick homepage setup is local, and prefer Kubernetes if you want commands kept apart from the application."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[aurorasre.ai](https://www.aurorasre.ai) — product claims and the setup instruction, read 1 January 2027.",
          "[Repository README](https://github.com/Arvo-AI/aurora) — Apache-2.0, self-hosting, telemetry statement.",
          "[CLI README](https://github.com/Arvo-AI/aurora/tree/main/cli) — hosted default server and data sent.",
          "[Environment reference](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) — pod isolation defaults.",
          "[LLM provider docs](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) — Ollama.",
          "[Quickstart](https://github.com/Arvo-AI/aurora/blob/main/website/docs/getting-started/quickstart.md) — requirements and commands.",
          "[Privacy policy](https://www.aurorasre.ai/privacy-policy) — company and location."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[goose Review](/power-local-llm/goose-review) — a general agent on your own computer.",
          "[Agent Zero Review](/power-local-llm/agent-zero-review) — an agent with its own Linux environment.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Aurora SRE Review: Self-Hosted Incident Agent That Runs With Ollama",
      description: "Aurora SRE Review: self-host an open-source incident investigation agent with Ollama. Setup steps, hardware, hosted CLI default and sandbox limits.",
      url: "https://www.promptquorum.com/power-local-llm/aurora-sre-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Advanced",
      proficiencyLevel: "Advanced",
      audience: {
        "@type": "Audience",
        audienceType: "SRE and platform teams deciding how to run an incident investigation agent without sending more data away than they intend."
      },
      about: [
        {
          "@type": "Thing",
          name: "Aurora SRE"
        },
        {
          "@type": "Thing",
          name: "incident investigation"
        },
        {
          "@type": "Thing",
          name: "root cause analysis"
        },
        {
          "@type": "Thing",
          name: "local AI"
        }
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/aurora-sre-review"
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
          name: "Aurora SRE Review",
          item: "https://www.promptquorum.com/power-local-llm/aurora-sre-review"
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
    title: "Aurora SRE Rezension: Selbst gehosteter Störungs-Agent mit Ollama",
    seoTitle: "Aurora SRE Rezension: Störungs-Agent mit Ollama",
    intro: "Aurora SRE ist ein Open-Source-Agent von Arvo AI, der Cloud- und Kubernetes-Störungen untersucht und Ursachenanalysen entwirft; er lässt sich mit lokalem Modell selbst hosten. Diese Rezension stützt sich auf Website, Repository und Dokumentation.",
    metaDescription: "Aurora SRE Rezension: quelloffenen Störungs-Agenten mit Ollama selbst hosten. Einrichtung, Hardware, gehosteter CLI-Standard und Sandbox-Grenzen.",
    twitterDescription: "Aurora SRE Rezension: quelloffenen Störungs-Agenten mit Ollama selbst hosten. Einrichtung, Hardware, gehosteter CLI-Standard und Sandbox-Grenzen.",
    audience: "SRE- und Plattformteams, die einen Untersuchungsagenten betreiben wollen, ohne mehr Daten abzugeben als gewollt.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "aurora sre test",
    targetKeywords: [
      "aurora sre test",
      "aurora sre selbst hosten",
      "aurora ollama",
      "ki agent störungsanalyse",
      "open source ursachenanalyse",
      "aurora cli datenschutz"
    ],
    current_models_mentioned: [
      "Llama 3.1",
      "Qwen 2.5"
    ],
    current_hardware_mentioned: [
      "8 GB RAM"
    ],
    leadAnswerBlock: "**Aurora SRE ist eine kostenlose Software unter Apache-2.0 zur Untersuchung von Cloud-Störungen, die Sie selbst hosten und über Ollama mit einem lokalen Modell betreiben können.** Die kurze Einrichtung auf der Startseite ist ein anderer Weg: Sie installiert ein Laptop-Werkzeug, das standardmäßig an einen gehosteten Server meldet.",
    quickAnswerTop: {
      de: {
        question: "Läuft Aurora SRE vollständig auf eigener Infrastruktur?",
        answer: "Möglich, wenn Sie es mit Docker oder Kubernetes selbst hosten und auf Ollama umstellen. Standard ist ein Cloud-Modellanbieter, und der Befehl der Startseite installiert eine CLI, die sich mit einem gehosteten Server verbindet.",
        bullets: [
          "Selbsthosting braucht Docker ab 24.0, Compose und Make; mindestens 8 GB RAM.",
          "Ollama richten Sie in der .env ein; Standard ist der Anbietermodus OpenRouter.",
          "Unter Docker Compose laufen Agentenbefehle innerhalb der Aurora-Container."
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
        label: "Was ist Aurora SRE?",
        anchor: "what-is"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Aurora selbst hosten",
        anchor: "setup"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware"
      },
      {
        label: "Betrieb mit lokaler KI",
        anchor: "local-ai-setup"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Für wen es sich eignet",
        anchor: "who-should-use"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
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
        label: "Weiterführende Artikel",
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
            text: "Aurora SRE ist ein quelloffener Agent zur Störungsuntersuchung, den Sie selbst hosten und auf ein lokales Modell richten können."
          },
          {
            type: "plain-terms",
            text: "Wenn in Ihrer Cloud etwas ausfällt, liest ein KI-Agent Protokolle und Einstellungen und schreibt eine wahrscheinliche Ursache auf."
          }
        ],
        items: [
          "Version 1.5.42 erschien am 31. Dezember 2026.",
          "Lokale KI: Ollama funktioniert selbst gehostet und konfiguriert, ist aber nicht Standard.",
          "Achtung: Das Startseiten-Setup nutzt einen gehosteten Server, und Docker-Compose-Installationen führen Befehle ohne getrennte Sandbox-Pods aus.",
          "Anbieter: Arvo AI Ltd., Montreal, Kanada."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Punkte stammen aus Dokumentation und Konfigurationsdateien, nicht aus dem Betrieb von Aurora oder der Beobachtung seines Netzverkehrs."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation",
        items: [
          "**Zwei Einrichtungswege.** Die Startseite gibt eine Zeile, die Sie in Ihren Coding-Agenten einfügen und die das Kommandozeilenwerkzeug `aurora-sre` installiert. Dessen Standardserver ist [aurora-ai.net](https://github.com/Arvo-AI/aurora/blob/main/cli/src/config.js), und laut [CLI-README](https://github.com/Arvo-AI/aurora/tree/main/cli) denkt der Server, während die Ausgabe jedes Lesebefehls an ihn zurückgeht. Bei der Einrichtung werden auch Werkzeugnamen und -versionen, Konto-, Cluster- und GitHub-Nutzernamen, Variablen- und Dateinamen, Werkzeugadressen, MCP-Servernamen und das Repository gesendet; `aurora detect --json` zeigt das vorab. Die CLI kann mit `--url` auch auf Ihren eigenen Server zeigen.",
          "**Standardmäßig Cloud-Modell.** Die Beispielkonfiguration setzt den Anbietermodus auf openrouter. Für lokale KI ändern Sie Ollama-Adresse, Anbietermodus und Modellnamen.",
          "**Keine getrennte Sandbox mit Docker Compose.** Laut [Umgebungsreferenz](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) ist die Pod-Isolation dort aus und Befehle laufen in den Aurora-Containern, was zu einer Installation für nur ein Team passt. Das Helm-Chart schaltet die Isolation ein.",
          "**Zugangsdaten.** Der Agent arbeitet mit Ihren Cloud-Konten; vergeben Sie nach Möglichkeit nur Leserechte."
        ]
      },
      overview: {
        id: "what-is",
        title: "Was ist Aurora SRE?",
        content: [
          "**Aurora ist ein Agent für Site Reliability: Er nimmt einen Alarm an, sammelt Belege aus Cloud-, Kubernetes- und Monitoring-Werkzeugen und entwirft eine Ursachenanalyse.** Das README nennt auch Wissensdatenbank-Suche, Terraform-Analyse und einen MCP-Server für Editoren und Assistenten. Der Hersteller veröffentlicht einen [Benchmark](https://www.aurorasre.ai/benchmark) mit 19 gezielt erzeugten Kubernetes-Fehlern, mit dem Ergebnis jedes Laufs; Arvo hat Szenarien und Bewertungskriterien selbst geschrieben.",
          "Aktuell ist [v1.5.42](https://github.com/Arvo-AI/aurora/releases/tag/v1.5.42) vom 31. Dezember 2026. Laut README gibt es keine Preise pro Platz oder Störung und bei selbst gehosteten Installationen keine Telemetrie an Arvo AI."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Das Selbsthosting ist kostenlos. Nötig sind Terminal, Docker und einige Konfigurationsschritte.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Docker Compose",
            "So erhalten Sie es": "`git clone https://github.com/arvo-ai/aurora.git`, `make init`, `.env`, `make prod-prebuilt`"
          },
          {
            Option: "Kubernetes",
            "So erhalten Sie es": "Helm-Chart aus [github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora)"
          },
          {
            Option: "Abgeschottet",
            "So erhalten Sie es": "`make prod-airtight`; siehe Deployment-Doku"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[aurorasre.ai](https://www.aurorasre.ai)"
          },
          {
            Option: "Datenschutz",
            "So erhalten Sie es": "[aurorasre.ai/privacy-policy](https://www.aurorasre.ai/privacy-policy)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora) (Apache-2.0)"
          }
        ],
        note: "Die Datenschutzerklärung beschreibt das selbst gehostete Aurora; einen Abschnitt zum gehosteten Dienst, den die CLI standardmäßig nutzt, fanden wir nicht."
      },
      setup: {
        id: "setup",
        title: "Aurora selbst hosten",
        content: [
          "**Klonen, Geheimnisse setzen, auf Ollama zeigen und Container starten.**"
        ],
        numberedItems: [
          "Führen Sie `git clone https://github.com/arvo-ai/aurora.git && cd aurora && make init` aus.",
          "Setzen Sie in `.env` `OLLAMA_BASE_URL=http://host.docker.internal:11434`, `LLM_PROVIDER_MODE=direct` und Modellnamen mit dem Präfix `ollama/`.",
          "Starten Sie `make prod-prebuilt`.",
          "Kopieren Sie das Vault-Root-Token aus `docker logs vault-init` in `.env`, dann `make down && make prod-prebuilt`.",
          "Öffnen Sie `http://localhost:3000` und registrieren Sie sich sofort: Der erste Nutzer wird Admin."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Alarme.** Alarme aus PagerDuty, Datadog oder Grafana starten eine Untersuchung im Hintergrund.",
          "**Postmortems.** Bericht erzeugen und nach Confluence, Notion oder SharePoint exportieren.",
          "**Korrekturen.** Laut README kann es Pull Requests mit Abhilfe öffnen; prüfen Sie sie vor dem Mergen.",
          "**Editoren.** Cursor oder Claude Desktop über den MCP-Server anbinden."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardwareanforderungen",
        items: [
          "**Plattform:** mindestens 8 GB RAM, 4 CPU-Kerne und 10 GB freier Speicher; empfohlen 16 GB, 8 Kerne und 20 GB.",
          "**Modell:** in diesen Werten nicht enthalten; größere lokale Modelle brauchen weit mehr Speicher."
        ]
      },
      localAi: {
        id: "local-ai-setup",
        title: "Betrieb mit lokaler KI",
        content: [
          "**Für lokale KI richten Sie Aurora auf Ollama: Ollama-Basis-URL setzen, Anbietermodus auf direct stellen und Modelle mit dem Präfix ollama/ benennen.** Das Beispiel der Dokumentation nutzt llama3.1.",
          "Die [Anbieter-Doku](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) empfiehlt für Ursachenanalysen llama3.1:70b oder qwen2.5:32b, die weit mehr Speicher brauchen als die 8 GB für Aurora selbst, und nennt llama3.2 schnell, aber schwach beim Tool-Aufruf."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Ollama-Adresse in Docker:** `host.docker.internal` statt `localhost` verwenden und `ollama list` prüfen.",
          "**Vault-Token fehlt:** Die Dienste erreichen Vault erst, wenn es in `.env` steht und neu gestartet wurde.",
          "**Schwaches oder nicht erreichbares Modell:** Die Schutzregeln sind standardmäßig an und blockieren bei jedem Modellfehler.",
          "**Ports auf einem Remote-Server öffnen:** Die Kurzanleitung öffnet 3000, 5080 und 5006; beschränken Sie den Zugriff."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es sich eignet",
        items: [
          "**Plattformteams**, die bereits Docker oder Kubernetes betreiben.",
          "**Teams mit Datenvorgaben**, die einen selbst gehosteten Agenten mit lokalen Modellen brauchen.",
          "**Weniger geeignet** für Einzelentwickler, die eine Desktop-App mit einem Klick wollen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[goose](/de/power-local-llm/goose-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Allgemeiner Agent auf dem eigenen Rechner"
          },
          {
            App: "[Agent Zero](/de/power-local-llm/agent-zero-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Agenten-Framework mit eigener Linux-Umgebung"
          }
        ],
        note: "Beide sind allgemeine Agenten, keine Störungswerkzeuge."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist Aurora SRE kostenlos?",
            a: "Der Code steht unter Apache 2.0, laut README ohne Preise pro Platz oder Vorfall. Ein Cloud-Modellanbieter rechnet gesondert ab."
          },
          {
            q: "Läuft es abgeschottet ohne Netz?",
            a: "Laut README ermöglicht Ollama vollständig abgeschotteten Betrieb, und die Bereitstellungs-Doku beschreibt ein „air-tight“-Paket."
          },
          {
            q: "Welche Hardware braucht Aurora?",
            a: "Der Schnellstart nennt mindestens 8 GB RAM und 4 Kerne, empfohlen 16 GB und 8 Kerne, ohne das Modell."
          },
          {
            q: "Ändert die CLI meine Systeme?",
            a: "Laut CLI-README führt sie nur Befehle ihrer Nur-Lese-Liste aus und lehnt alles andere ab."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Aurora SRE ist ein guter Kandidat für Teams, die Störungen auf eigener Infrastruktur untersuchen wollen, sofern sie selbst hosten und ein lokales Modell einrichten. Halten Sie die schnelle Einrichtung von der Startseite nicht für lokal, und nehmen Sie Kubernetes, wenn Befehle von der Anwendung getrennt bleiben sollen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[aurorasre.ai](https://www.aurorasre.ai) — Produktaussagen und Setup-Anweisung, gelesen am 1. Januar 2027.",
          "[Repository README](https://github.com/Arvo-AI/aurora) — Apache-2.0, Selbsthosting, Angaben zur Telemetrie.",
          "[CLI README](https://github.com/Arvo-AI/aurora/tree/main/cli) — gehosteter Standardserver und übertragene Daten.",
          "[Environment reference](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) — Standardwerte der Pod-Isolation.",
          "[LLM provider docs](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) — Ollama.",
          "[Quickstart](https://github.com/Arvo-AI/aurora/blob/main/website/docs/getting-started/quickstart.md) — Anforderungen und Befehle.",
          "[Privacy policy](https://www.aurorasre.ai/privacy-policy) — Firma und Standort."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[goose-Rezension](/de/power-local-llm/goose-review) — allgemeiner Agent auf dem eigenen Rechner.",
          "[Agent-Zero-Rezension](/de/power-local-llm/agent-zero-review) — Agent mit eigener Linux-Umgebung.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Aurora SRE Rezension: Selbst gehosteter Störungs-Agent mit Ollama",
      description: "Aurora SRE Rezension: quelloffenen Störungs-Agenten mit Ollama selbst hosten. Einrichtung, Hardware, gehosteter CLI-Standard und Sandbox-Grenzen.",
      url: "https://www.promptquorum.com/de/power-local-llm/aurora-sre-review",
      inLanguage: "de",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Advanced",
      proficiencyLevel: "Advanced",
      audience: {
        "@type": "Audience",
        audienceType: "SRE- und Plattformteams, die einen Untersuchungsagenten betreiben wollen, ohne mehr Daten abzugeben als gewollt."
      },
      about: [
        {
          "@type": "Thing",
          name: "Aurora SRE"
        },
        {
          "@type": "Thing",
          name: "incident investigation"
        },
        {
          "@type": "Thing",
          name: "root cause analysis"
        },
        {
          "@type": "Thing",
          name: "local AI"
        }
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/de/power-local-llm/aurora-sre-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Startseite",
          item: "https://www.promptquorum.com/de"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/de/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Aurora SRE Rezension",
          item: "https://www.promptquorum.com/de/power-local-llm/aurora-sre-review"
        }
      ]
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Avis Aurora SRE : agent d’incidents auto-hébergé avec Ollama",
    seoTitle: "Avis Aurora SRE : agent d’incidents avec Ollama",
    intro: "Aurora SRE est un agent open source d’Arvo AI qui enquête sur les incidents cloud et Kubernetes et rédige des analyses de cause racine ; il s’auto-héberge avec un modèle local. Cet avis s’appuie sur le site officiel, le dépôt et sa documentation.",
    metaDescription: "Avis Aurora SRE : auto-héberger un agent d’enquête sur incidents open source avec Ollama. Installation, matériel, serveur par défaut du CLI et limites.",
    twitterDescription: "Avis Aurora SRE : auto-héberger un agent d’enquête sur incidents open source avec Ollama. Installation, matériel, serveur par défaut du CLI et limites.",
    audience: "Équipes SRE et plateforme qui veulent exploiter un agent d’enquête sans envoyer plus de données que prévu.",
    readTime: "6 min de lecture",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "avis aurora sre",
    targetKeywords: [
      "avis aurora sre",
      "aurora sre auto-hébergé",
      "aurora ollama",
      "agent ia analyse d’incidents",
      "analyse de cause racine open source",
      "aurora cli confidentialité"
    ],
    current_models_mentioned: [
      "Llama 3.1",
      "Qwen 2.5"
    ],
    current_hardware_mentioned: [
      "8 GB RAM"
    ],
    leadAnswerBlock: "**Aurora SRE est un logiciel gratuit sous Apache-2.0 pour enquêter sur les incidents cloud, que vous pouvez auto-héberger et faire tourner avec un modèle local via Ollama.** La courte installation de la page d’accueil est une autre voie : elle installe un outil sur portable qui, par défaut, rend compte à un serveur hébergé.",
    quickAnswerTop: {
      fr: {
        question: "Aurora SRE tourne-t-il entièrement sur mon infrastructure ?",
        answer: "C’est possible en l’auto-hébergeant avec Docker ou Kubernetes et en le réglant sur Ollama. Le fournisseur de modèle par défaut est un service cloud, et la commande de la page d’accueil installe une CLI reliée à un serveur hébergé.",
        bullets: [
          "L’auto-hébergement demande Docker 24.0 ou plus, Compose et Make ; 8 Go de RAM au minimum.",
          "Ollama se configure dans le fichier .env ; le mode fournisseur par défaut est OpenRouter.",
          "Avec Docker Compose, les commandes de l’agent s’exécutent dans les conteneurs Aurora."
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
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce qu’Aurora SRE ?",
        anchor: "what-is"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Auto-héberger Aurora",
        anchor: "setup"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware"
      },
      {
        label: "Utilisation avec une IA locale",
        anchor: "local-ai-setup"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "À qui cela convient",
        anchor: "who-should-use"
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Aurora SRE est un agent open source d’analyse d’incidents, auto-hébergeable et utilisable avec un modèle local."
          },
          {
            type: "plain-terms",
            text: "Quand quelque chose casse dans votre cloud, un agent IA lit journaux et réglages et rédige une cause probable."
          }
        ],
        items: [
          "La version 1.5.42 a été publiée le 31 décembre 2026.",
          "IA locale : Ollama fonctionne en auto-hébergement après configuration, ce n’est pas le défaut.",
          "Attention : l’installation de la page d’accueil passe par un serveur hébergé, et avec Docker Compose les commandes n’ont pas de pods isolés.",
          "Éditeur : Arvo AI Ltd., Montréal, Canada."
        ],
        callouts: [
          {
            type: "note",
            text: "Ces points viennent de la documentation et des fichiers de configuration, pas d’une exécution d’Aurora ni de l’observation de son trafic."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer",
        items: [
          "**Deux voies d’installation.** La page d’accueil donne une ligne à coller dans votre agent de code, qui installe l’outil en ligne de commande `aurora-sre`. Son serveur par défaut est [aurora-ai.net](https://github.com/Arvo-AI/aurora/blob/main/cli/src/config.js), et le [README du CLI](https://github.com/Arvo-AI/aurora/tree/main/cli) indique que le serveur réfléchit tandis que la sortie de chaque commande en lecture lui est renvoyée. À l’installation, il envoie aussi noms et versions d’outils, noms de comptes, de clusters et d’utilisateur GitHub, noms de variables et de fichiers, adresses d’outils, noms de serveurs MCP et le dépôt ; `aurora detect --json` le montre avant. Le CLI peut aussi viser votre propre serveur avec `--url`.",
          "**Modèle cloud par défaut.** La configuration d’exemple met le mode fournisseur sur openrouter. Pour l’IA locale, changez l’adresse Ollama, le mode et les noms de modèles.",
          "**Pas de bac à sable séparé avec Docker Compose.** La [référence d’environnement](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) indique que l’isolation par pods y est désactivée et que les commandes tournent dans les conteneurs Aurora, ce qui convient à une installation d’une seule équipe. Le chart Helm l’active.",
          "**Identifiants.** L’agent utilise vos comptes cloud ; accordez si possible des rôles en lecture seule."
        ]
      },
      overview: {
        id: "what-is",
        title: "Qu’est-ce qu’Aurora SRE ?",
        content: [
          "**Aurora est un agent de fiabilité : il reçoit une alerte, rassemble des preuves depuis le cloud, Kubernetes et la supervision, puis rédige une analyse de cause racine.** Le README cite aussi la recherche dans une base de connaissances, l’analyse Terraform et un serveur MCP pour éditeurs et assistants. L’éditeur publie un [benchmark](https://www.aurorasre.ai/benchmark) de 19 pannes Kubernetes provoquées, avec le résultat de chaque essai ; Arvo a rédigé les scénarios et les critères de notation.",
          "La version actuelle est [v1.5.42](https://github.com/Arvo-AI/aurora/releases/tag/v1.5.42) du 31 décembre 2026. Selon le README, pas de tarif par utilisateur ni par incident et aucune télémétrie vers Arvo AI pour les installations auto-hébergées."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**L’auto-hébergement est gratuit. Il demande un terminal, Docker et quelques réglages.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Docker Compose",
            "Comment l’obtenir": "`git clone https://github.com/arvo-ai/aurora.git`, `make init`, `.env`, `make prod-prebuilt`"
          },
          {
            Option: "Kubernetes",
            "Comment l’obtenir": "Chart Helm sur [github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora)"
          },
          {
            Option: "Isolé du réseau",
            "Comment l’obtenir": "`make prod-airtight` ; voir la doc"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[aurorasre.ai](https://www.aurorasre.ai)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[aurorasre.ai/privacy-policy](https://www.aurorasre.ai/privacy-policy)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora) (Apache-2.0)"
          }
        ],
        note: "La politique de confidentialité décrit Aurora auto-hébergé ; nous n’y avons pas trouvé de section sur le service hébergé utilisé par défaut par la CLI."
      },
      setup: {
        id: "setup",
        title: "Auto-héberger Aurora",
        content: [
          "**Cloner, générer les secrets, viser Ollama et démarrer les conteneurs.**"
        ],
        numberedItems: [
          "Exécutez `git clone https://github.com/arvo-ai/aurora.git && cd aurora && make init`.",
          "Dans `.env`, définissez `OLLAMA_BASE_URL=http://host.docker.internal:11434`, `LLM_PROVIDER_MODE=direct` et des noms de modèles avec le préfixe `ollama/`.",
          "Lancez `make prod-prebuilt`.",
          "Copiez le jeton racine de Vault depuis `docker logs vault-init` dans `.env`, puis `make down && make prod-prebuilt`.",
          "Ouvrez `http://localhost:3000` et inscrivez-vous aussitôt : le premier utilisateur devient admin."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Alertes.** Les alertes de PagerDuty, Datadog ou Grafana lancent une enquête en arrière-plan.",
          "**Postmortems.** Générez un rapport et exportez-le vers Confluence, Notion ou SharePoint.",
          "**Correctifs.** Selon le README, il peut ouvrir des pull requests ; relisez-les avant de fusionner.",
          "**Éditeurs.** Connectez Cursor ou Claude Desktop via le serveur MCP."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle",
        items: [
          "**Plateforme :** au minimum 8 Go de RAM, 4 cœurs et 10 Go libres ; 16 Go, 8 cœurs et 20 Go recommandés.",
          "**Modèle :** non compris dans ces chiffres ; les grands modèles locaux demandent bien plus de mémoire."
        ]
      },
      localAi: {
        id: "local-ai-setup",
        title: "Utilisation avec une IA locale",
        content: [
          "**Pour l’IA locale, pointez Aurora vers Ollama : définissez l’URL Ollama, passez le mode fournisseur à direct et nommez les modèles avec le préfixe ollama/.** L’exemple de la documentation utilise llama3.1.",
          "La [documentation des fournisseurs](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) conseille llama3.1:70b ou qwen2.5:32b pour les causes racines, bien plus gourmands que les 8 Go demandés par Aurora, et juge llama3.2 rapide mais limité pour l’appel d’outils."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Adresse d’Ollama dans Docker :** utilisez `host.docker.internal` et non `localhost`, et vérifiez `ollama list`.",
          "**Jeton Vault absent :** les services n’atteignent Vault qu’une fois le jeton dans `.env` et la pile redémarrée.",
          "**Modèle faible ou injoignable :** les garde-fous sont actifs par défaut et bloquent à toute erreur du modèle.",
          "**Ouvrir des ports sur un serveur distant :** le guide ouvre 3000, 5080 et 5006 ; limitez les accès."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui cela convient",
        items: [
          "**Équipes plateforme** qui exploitent déjà Docker ou Kubernetes.",
          "**Équipes soumises à des règles sur les données** qui veulent un agent auto-hébergé et des modèles locaux.",
          "**Peu adapté** à un développeur seul cherchant une application en un clic."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[goose](/fr/power-local-llm/goose-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "Apache-2.0",
            "Différence principale": "Agent généraliste sur votre ordinateur"
          },
          {
            Application: "[Agent Zero](/fr/power-local-llm/agent-zero-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "MIT",
            "Différence principale": "Cadre d’agents avec son environnement Linux"
          }
        ],
        note: "Ce sont des agents généralistes plutôt que des outils d’incident."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Aurora SRE est-il gratuit ?",
            a: "Le code est sous Apache 2.0 et le README annonce aucun tarif par siège ou incident. Un fournisseur de modèle cloud facture à part."
          },
          {
            q: "Peut-il tourner hors réseau ?",
            a: "Selon le README, Ollama permet un fonctionnement entièrement isolé du réseau, et la documentation de déploiement décrit un paquet « air-tight »."
          },
          {
            q: "Quel matériel faut-il ?",
            a: "Le guide cite 8 Go de RAM et 4 cœurs au minimum, 16 Go et 8 cœurs conseillés, hors modèle."
          },
          {
            q: "La CLI modifie-t-elle mes systèmes ?",
            a: "Son README indique qu’elle n’exécute que les commandes de sa liste en lecture seule et refuse le reste."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Aurora SRE est un bon candidat pour les équipes qui veulent enquêter sur les incidents sur leur propre infrastructure, à condition de l’auto-héberger et de configurer un modèle local. Ne supposez pas que l’installation rapide de la page d’accueil est locale, et préférez Kubernetes pour isoler les commandes de l’application."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[aurorasre.ai](https://www.aurorasre.ai) — annonces produit et consigne d’installation, consultées le 1er janvier 2027.",
          "[Repository README](https://github.com/Arvo-AI/aurora) — Apache-2.0, auto-hébergement et télémétrie.",
          "[CLI README](https://github.com/Arvo-AI/aurora/tree/main/cli) — serveur hébergé par défaut et données envoyées.",
          "[Environment reference](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) — isolation par pods par défaut.",
          "[LLM provider docs](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) — Ollama.",
          "[Quickstart](https://github.com/Arvo-AI/aurora/blob/main/website/docs/getting-started/quickstart.md) — prérequis et commandes.",
          "[Privacy policy](https://www.aurorasre.ai/privacy-policy) — société et localisation."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis goose](/fr/power-local-llm/goose-review) — un agent généraliste sur votre ordinateur.",
          "[Avis Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent avec son environnement Linux.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Avis Aurora SRE : agent d’incidents auto-hébergé avec Ollama",
      description: "Avis Aurora SRE : auto-héberger un agent d’enquête sur incidents open source avec Ollama. Installation, matériel, serveur par défaut du CLI et limites.",
      url: "https://www.promptquorum.com/fr/power-local-llm/aurora-sre-review",
      inLanguage: "fr",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Advanced",
      proficiencyLevel: "Advanced",
      audience: {
        "@type": "Audience",
        audienceType: "Équipes SRE et plateforme qui veulent exploiter un agent d’enquête sans envoyer plus de données que prévu."
      },
      about: [
        {
          "@type": "Thing",
          name: "Aurora SRE"
        },
        {
          "@type": "Thing",
          name: "incident investigation"
        },
        {
          "@type": "Thing",
          name: "root cause analysis"
        },
        {
          "@type": "Thing",
          name: "local AI"
        }
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/fr/power-local-llm/aurora-sre-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Accueil",
          item: "https://www.promptquorum.com/fr"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/fr/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Avis Aurora SRE",
          item: "https://www.promptquorum.com/fr/power-local-llm/aurora-sre-review"
        }
      ]
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Reseña de Aurora SRE: agente de incidentes autoalojado con Ollama",
    seoTitle: "Reseña de Aurora SRE: agente de incidentes",
    intro: "Aurora SRE es un agente de código abierto de Arvo AI que investiga incidentes en la nube y Kubernetes y redacta análisis de causa raíz; se puede autoalojar con un modelo local. Esta reseña se basa en la web oficial, el repositorio y su documentación.",
    metaDescription: "Reseña de Aurora SRE: autoaloja con Ollama un agente de código abierto para investigar incidentes. Instalación, hardware, servidor por defecto y límites.",
    twitterDescription: "Reseña de Aurora SRE: autoaloja con Ollama un agente de código abierto para investigar incidentes. Instalación, hardware, servidor por defecto y límites.",
    audience: "Equipos SRE y de plataforma que quieren operar un agente de investigación sin enviar fuera más datos de los previstos.",
    readTime: "6 min de lectura",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "reseña aurora sre",
    targetKeywords: [
      "reseña aurora sre",
      "aurora sre autoalojado",
      "aurora ollama",
      "agente de ia para incidentes",
      "análisis de causa raíz código abierto",
      "aurora cli privacidad"
    ],
    current_models_mentioned: [
      "Llama 3.1",
      "Qwen 2.5"
    ],
    current_hardware_mentioned: [
      "8 GB RAM"
    ],
    leadAnswerBlock: "**Aurora SRE es un software gratuito con licencia Apache-2.0 para investigar incidentes en la nube que puedes autoalojar y ejecutar con un modelo local mediante Ollama.** La instalación corta de la portada es otro camino: instala una herramienta en el portátil que por defecto informa a un servidor alojado.",
    quickAnswerTop: {
      es: {
        question: "¿Aurora SRE funciona por completo en mi infraestructura?",
        answer: "Puede, si lo autoalojas con Docker o Kubernetes y lo configuras con Ollama. El proveedor de modelos por defecto es un servicio en la nube, y el comando de la portada instala una CLI que conecta con un servidor alojado.",
        bullets: [
          "El autoalojamiento necesita Docker 24.0 o posterior, Compose y Make; 8 GB de RAM como mínimo.",
          "Ollama se configura en el archivo .env; el modo de proveedor por defecto es OpenRouter.",
          "Con Docker Compose, las órdenes del agente se ejecutan dentro de los contenedores de Aurora."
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
        label: "¿Qué es Aurora SRE?",
        anchor: "what-is"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Autoalojar Aurora",
        anchor: "setup"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Uso con IA local",
        anchor: "local-ai-setup"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Aurora SRE es un agente abierto de investigación de incidentes que puedes autoalojar y usar con un modelo local."
          },
          {
            type: "plain-terms",
            text: "Cuando algo falla en tu nube, un agente de IA lee registros y ajustes y redacta la causa probable."
          }
        ],
        items: [
          "La versión 1.5.42 se publicó el 31 de diciembre de 2026.",
          "IA local: Ollama funciona autoalojado y configurado, no es la opción por defecto.",
          "Ojo: la instalación de la portada usa un servidor alojado, y con Docker Compose los comandos no tienen pods aislados.",
          "Creador: Arvo AI Ltd., Montreal, Canadá."
        ],
        callouts: [
          {
            type: "note",
            text: "Estos puntos salen de la documentación y los archivos de configuración, no de ejecutar Aurora ni de observar su tráfico."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Dos vías de instalación.** La portada ofrece una línea para pegar en tu agente de código que instala la herramienta de línea de comandos `aurora-sre`. Su servidor por defecto es [aurora-ai.net](https://github.com/Arvo-AI/aurora/blob/main/cli/src/config.js), y el [README de la CLI](https://github.com/Arvo-AI/aurora/tree/main/cli) dice que el servidor piensa mientras la salida de cada orden de solo lectura vuelve a él. Al configurar envía además nombres y versiones de herramientas, nombres de cuentas, clústeres y usuario de GitHub, nombres de variables y archivos, direcciones de herramientas, nombres de servidores MCP y el repositorio; `aurora detect --json` lo muestra antes. La CLI también puede apuntar a tu propio servidor con `--url`.",
          "**Modelo en la nube por defecto.** La configuración de ejemplo pone el modo de proveedor en openrouter. Para IA local cambia la dirección de Ollama, el modo y los nombres de modelos.",
          "**Sin entorno aislado aparte con Docker Compose.** La [referencia de variables](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) indica que el aislamiento por pods está desactivado y los comandos corren en los contenedores de Aurora, apto para una instalación de un solo equipo. El chart de Helm lo activa.",
          "**Credenciales.** El agente usa tus cuentas en la nube; concede, si puedes, solo permisos de lectura."
        ]
      },
      overview: {
        id: "what-is",
        title: "¿Qué es Aurora SRE?",
        content: [
          "**Aurora es un agente de fiabilidad: recibe una alerta, reúne pruebas de la nube, Kubernetes y la monitorización, y redacta un análisis de causa raíz.** El README cita además búsqueda en una base de conocimiento, análisis de Terraform y un servidor MCP para editores y asistentes. El fabricante publica un [benchmark](https://www.aurorasre.ai/benchmark) con 19 fallos de Kubernetes provocados, con el resultado de cada ejecución; Arvo escribió los escenarios y los criterios de puntuación.",
          "La versión actual es [v1.5.42](https://github.com/Arvo-AI/aurora/releases/tag/v1.5.42) del 31 de diciembre de 2026. Según el README no hay precio por usuario ni por incidente, y las instalaciones autoalojadas no envían telemetría a Arvo AI."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Autoalojarlo es gratis. Requiere terminal, Docker y algunos pasos de configuración.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Docker Compose",
            "Cómo obtenerlo": "`git clone https://github.com/arvo-ai/aurora.git`, `make init`, `.env`, `make prod-prebuilt`"
          },
          {
            "Opción": "Kubernetes",
            "Cómo obtenerlo": "Chart de Helm en [github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora)"
          },
          {
            "Opción": "Sin red",
            "Cómo obtenerlo": "`make prod-airtight`; ver la documentación"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[aurorasre.ai](https://www.aurorasre.ai)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[aurorasre.ai/privacy-policy](https://www.aurorasre.ai/privacy-policy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora) (Apache-2.0)"
          }
        ],
        note: "La política de privacidad describe Aurora autoalojado; no hallamos un apartado sobre el servicio alojado que la CLI usa por defecto."
      },
      setup: {
        id: "setup",
        title: "Autoalojar Aurora",
        content: [
          "**Clona, crea secretos, apunta a Ollama y arranca los contenedores.**"
        ],
        numberedItems: [
          "Ejecuta `git clone https://github.com/arvo-ai/aurora.git && cd aurora && make init`.",
          "En `.env`, define `OLLAMA_BASE_URL=http://host.docker.internal:11434`, `LLM_PROVIDER_MODE=direct` y nombres de modelo con el prefijo `ollama/`.",
          "Ejecuta `make prod-prebuilt`.",
          "Copia el token raíz de Vault desde `docker logs vault-init` a `.env` y ejecuta `make down && make prod-prebuilt`.",
          "Abre `http://localhost:3000` y regístrate enseguida: el primer usuario es administrador."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Alertas.** Las alertas de PagerDuty, Datadog o Grafana inician una investigación en segundo plano.",
          "**Informes posteriores.** Genera un informe y expórtalo a Confluence, Notion o SharePoint.",
          "**Correcciones.** Según el README puede abrir pull requests; revísalas antes de fusionar.",
          "**Editores.** Conecta Cursor o Claude Desktop con el servidor MCP."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        items: [
          "**Plataforma:** mínimo 8 GB de RAM, 4 núcleos y 10 GB libres; recomendados 16 GB, 8 núcleos y 20 GB.",
          "**Modelo:** no incluido en esas cifras; los modelos locales grandes piden mucha más memoria."
        ]
      },
      localAi: {
        id: "local-ai-setup",
        title: "Uso con IA local",
        content: [
          "**Para IA local, apunta Aurora a Ollama: fija la URL de Ollama, cambia el modo de proveedor a direct y nombra los modelos con el prefijo ollama/.** El ejemplo de la documentación usa llama3.1.",
          "La [documentación de proveedores](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) sugiere llama3.1:70b o qwen2.5:32b para causas raíz, que piden mucha más memoria que los 8 GB de Aurora, y describe llama3.2 como rápido pero limitado en llamadas a herramientas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Dirección de Ollama en Docker:** usa `host.docker.internal`, no `localhost`, y revisa `ollama list`.",
          "**Falta el token de Vault:** los servicios no llegan a Vault hasta ponerlo en `.env` y reiniciar.",
          "**Modelo débil o inaccesible:** las salvaguardas vienen activadas y bloquean ante cualquier error del modelo.",
          "**Abrir puertos en un servidor remoto:** la guía abre 3000, 5080 y 5006; limita quién accede."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Equipos de plataforma** que ya usan Docker o Kubernetes.",
          "**Equipos con normas de datos** que necesitan un agente autoalojado y modelos locales.",
          "**Poco indicado** para un desarrollador que busca una aplicación de un clic."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[goose](/es/power-local-llm/goose-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "Apache-2.0",
            "Diferencia clave": "Agente general en tu propio equipo"
          },
          {
            App: "[Agent Zero](/es/power-local-llm/agent-zero-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "MIT",
            "Diferencia clave": "Marco de agentes con su propio Linux"
          }
        ],
        note: "Ambos son agentes generales, no herramientas de incidentes."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Aurora SRE es gratis?",
            a: "El código es Apache 2.0 y el README dice que no hay precio por usuario ni por incidente. Un proveedor de modelos en la nube cobra aparte."
          },
          {
            q: "¿Puede funcionar sin red?",
            a: "Según el README, Ollama permite un funcionamiento totalmente aislado de la red, y la documentación de despliegue describe un paquete «air-tight»."
          },
          {
            q: "¿Qué equipo necesita?",
            a: "La guía indica 8 GB de RAM y 4 núcleos como mínimo, 16 GB y 8 núcleos recomendados, sin contar el modelo."
          },
          {
            q: "¿La CLI cambia mis sistemas?",
            a: "Su README dice que solo ejecuta comandos de su lista de solo lectura y rechaza el resto."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Aurora SRE es una buena opción para equipos que quieren investigar incidentes en su propia infraestructura, siempre que lo autoalojen y configuren un modelo local. No des por local la instalación rápida de la portada y prefiere Kubernetes si quieres separar las órdenes de la aplicación."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[aurorasre.ai](https://www.aurorasre.ai) — afirmaciones del producto e instrucción de instalación, leídas el 1 de enero de 2027.",
          "[Repository README](https://github.com/Arvo-AI/aurora) — Apache-2.0, autoalojamiento y telemetría.",
          "[CLI README](https://github.com/Arvo-AI/aurora/tree/main/cli) — servidor alojado por defecto y datos enviados.",
          "[Environment reference](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) — aislamiento por pods por defecto.",
          "[LLM provider docs](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) — Ollama.",
          "[Quickstart](https://github.com/Arvo-AI/aurora/blob/main/website/docs/getting-started/quickstart.md) — requisitos y comandos.",
          "[Privacy policy](https://www.aurorasre.ai/privacy-policy) — empresa y ubicación."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de goose](/es/power-local-llm/goose-review) — un agente general en tu equipo.",
          "[Reseña de Agent Zero](/es/power-local-llm/agent-zero-review) — un agente con su propio Linux.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Reseña de Aurora SRE: agente de incidentes autoalojado con Ollama",
      description: "Reseña de Aurora SRE: autoaloja con Ollama un agente de código abierto para investigar incidentes. Instalación, hardware, servidor por defecto y límites.",
      url: "https://www.promptquorum.com/es/power-local-llm/aurora-sre-review",
      inLanguage: "es",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Advanced",
      proficiencyLevel: "Advanced",
      audience: {
        "@type": "Audience",
        audienceType: "Equipos SRE y de plataforma que quieren operar un agente de investigación sin enviar fuera más datos de los previstos."
      },
      about: [
        {
          "@type": "Thing",
          name: "Aurora SRE"
        },
        {
          "@type": "Thing",
          name: "incident investigation"
        },
        {
          "@type": "Thing",
          name: "root cause analysis"
        },
        {
          "@type": "Thing",
          name: "local AI"
        }
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/es/power-local-llm/aurora-sre-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: "https://www.promptquorum.com/es"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/es/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Reseña de Aurora SRE",
          item: "https://www.promptquorum.com/es/power-local-llm/aurora-sre-review"
        }
      ]
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Análise do Aurora SRE: agente de incidentes auto-hospedado com Ollama",
    seoTitle: "Análise do Aurora SRE: agente de incidentes",
    intro: "O Aurora SRE é um agente de código aberto da Arvo AI que investiga incidentes em nuvem e Kubernetes e redige análises de causa raiz; pode ser auto-hospedado com um modelo local. Esta análise se baseia no site oficial, no repositório e na documentação.",
    metaDescription: "Análise do Aurora SRE: auto-hospede com Ollama um agente de código aberto para investigar incidentes. Instalação, hardware, servidor padrão e limites.",
    twitterDescription: "Análise do Aurora SRE: auto-hospede com Ollama um agente de código aberto para investigar incidentes. Instalação, hardware, servidor padrão e limites.",
    audience: "Equipes de SRE e plataforma que querem operar um agente de investigação sem enviar mais dados do que pretendem.",
    readTime: "6 min de leitura",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "análise aurora sre",
    targetKeywords: [
      "análise aurora sre",
      "aurora sre auto-hospedado",
      "aurora ollama",
      "agente de ia para incidentes",
      "análise de causa raiz código aberto",
      "aurora cli privacidade"
    ],
    current_models_mentioned: [
      "Llama 3.1",
      "Qwen 2.5"
    ],
    current_hardware_mentioned: [
      "8 GB RAM"
    ],
    leadAnswerBlock: "**O Aurora SRE é um software gratuito sob Apache-2.0 para investigar incidentes em nuvem que você pode auto-hospedar e rodar com um modelo local pelo Ollama.** A instalação curta da página inicial é outro caminho: instala uma ferramenta no notebook que, por padrão, reporta a um servidor hospedado.",
    quickAnswerTop: {
      pt: {
        question: "O Aurora SRE roda totalmente na minha infraestrutura?",
        answer: "Pode, se você o auto-hospedar com Docker ou Kubernetes e configurá-lo para usar o Ollama. O provedor de modelos padrão é um serviço na nuvem, e o comando da página inicial instala uma CLI ligada a um servidor hospedado.",
        bullets: [
          "A auto-hospedagem exige Docker 24.0 ou mais novo, Compose e Make; no mínimo 8 GB de RAM.",
          "O Ollama é configurado no arquivo .env; o modo de provedor padrão é o OpenRouter.",
          "No Docker Compose, os comandos do agente rodam dentro dos contêineres do Aurora."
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
        label: "O que é o Aurora SRE?",
        anchor: "what-is"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Auto-hospedar o Aurora",
        anchor: "setup"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Uso com IA local",
        anchor: "local-ai-setup"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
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
        label: "Leituras relacionadas",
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
            text: "Aurora SRE é um agente aberto de investigação de incidentes que você pode auto-hospedar e usar com um modelo local."
          },
          {
            type: "plain-terms",
            text: "Quando algo quebra na sua nuvem, um agente de IA lê logs e configurações e escreve a causa provável."
          }
        ],
        items: [
          "A versão 1.5.42 saiu em 31 de dezembro de 2026.",
          "IA local: o Ollama funciona auto-hospedado e configurado; não é o padrão.",
          "Atenção: a instalação da página inicial usa um servidor hospedado, e no Docker Compose os comandos não têm pods isolados.",
          "Criador: Arvo AI Ltd., Montreal, Canadá."
        ],
        callouts: [
          {
            type: "note",
            text: "Estes pontos vêm da documentação e dos arquivos de configuração, não da execução do Aurora nem da observação do tráfego."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar",
        items: [
          "**Dois caminhos de instalação.** A página inicial traz uma linha para colar no seu agente de código, que instala a ferramenta de linha de comando `aurora-sre`. O servidor padrão é o [aurora-ai.net](https://github.com/Arvo-AI/aurora/blob/main/cli/src/config.js), e o [README da CLI](https://github.com/Arvo-AI/aurora/tree/main/cli) diz que o servidor pensa enquanto a saída de cada comando somente leitura volta para ele. Na configuração, também são enviados nomes e versões de ferramentas, nomes de contas, clusters e usuário do GitHub, nomes de variáveis e arquivos, endereços de ferramentas, nomes de servidores MCP e o repositório; `aurora detect --json` mostra isso antes. A CLI também pode apontar para o seu servidor com `--url`.",
          "**Modelo na nuvem por padrão.** A configuração de exemplo define o modo de provedor como openrouter. Para IA local, mude o endereço do Ollama, o modo e os nomes dos modelos.",
          "**Sem sandbox separado no Docker Compose.** A [referência de ambiente](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) informa que o isolamento por pods fica desligado e os comandos rodam nos contêineres do Aurora, adequado a uma instalação de uma só equipe. O chart Helm liga o isolamento.",
          "**Credenciais.** O agente usa suas contas na nuvem; conceda, se possível, apenas leitura."
        ]
      },
      overview: {
        id: "what-is",
        title: "O que é o Aurora SRE?",
        content: [
          "**O Aurora é um agente de confiabilidade: recebe um alerta, reúne evidências de nuvem, Kubernetes e monitoramento e redige uma análise de causa raiz.** O README cita ainda busca em base de conhecimento, análise de Terraform e um servidor MCP para editores e assistentes. O fabricante publica um [benchmark](https://www.aurorasre.ai/benchmark) com 19 falhas de Kubernetes provocadas, com o resultado de cada execução; a Arvo escreveu os cenários e os critérios de avaliação.",
          "A versão atual é [v1.5.42](https://github.com/Arvo-AI/aurora/releases/tag/v1.5.42), de 31 de dezembro de 2026. Segundo o README, não há preço por usuário nem por incidente, e instalações auto-hospedadas não enviam telemetria à Arvo AI."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Auto-hospedar é gratuito. Exige terminal, Docker e alguns passos de configuração.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Docker Compose",
            "Como obter": "`git clone https://github.com/arvo-ai/aurora.git`, `make init`, `.env`, `make prod-prebuilt`"
          },
          {
            "Opção": "Kubernetes",
            "Como obter": "Chart Helm em [github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora)"
          },
          {
            "Opção": "Sem rede",
            "Como obter": "`make prod-airtight`; veja a documentação"
          },
          {
            "Opção": "Site",
            "Como obter": "[aurorasre.ai](https://www.aurorasre.ai)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[aurorasre.ai/privacy-policy](https://www.aurorasre.ai/privacy-policy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora) (Apache-2.0)"
          }
        ],
        note: "A política de privacidade descreve o Aurora auto-hospedado; não achamos seção sobre o serviço hospedado que a CLI usa por padrão."
      },
      setup: {
        id: "setup",
        title: "Auto-hospedar o Aurora",
        content: [
          "**Clone, gere segredos, aponte para o Ollama e suba os contêineres.**"
        ],
        numberedItems: [
          "Execute `git clone https://github.com/arvo-ai/aurora.git && cd aurora && make init`.",
          "No `.env`, defina `OLLAMA_BASE_URL=http://host.docker.internal:11434`, `LLM_PROVIDER_MODE=direct` e nomes de modelos com o prefixo `ollama/`.",
          "Rode `make prod-prebuilt`.",
          "Copie o token raiz do Vault de `docker logs vault-init` para o `.env` e rode `make down && make prod-prebuilt`.",
          "Abra `http://localhost:3000` e cadastre-se logo: o primeiro usuário vira admin."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Alertas.** Alertas do PagerDuty, Datadog ou Grafana iniciam uma investigação em segundo plano.",
          "**Postmortems.** Gere um relatório e exporte para Confluence, Notion ou SharePoint.",
          "**Correções.** Segundo o README, ele pode abrir pull requests; revise antes de fazer merge.",
          "**Editores.** Conecte o Cursor ou o Claude Desktop pelo servidor MCP."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        items: [
          "**Plataforma:** mínimo de 8 GB de RAM, 4 núcleos e 10 GB livres; recomendados 16 GB, 8 núcleos e 20 GB.",
          "**Modelo:** fora desses números; modelos locais grandes pedem bem mais memória."
        ]
      },
      localAi: {
        id: "local-ai-setup",
        title: "Uso com IA local",
        content: [
          "**Para IA local, aponte o Aurora ao Ollama: defina a URL do Ollama, mude o modo de provedor para direct e nomeie os modelos com o prefixo ollama/.** O exemplo da documentação usa llama3.1.",
          "A [documentação de provedores](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) sugere llama3.1:70b ou qwen2.5:32b para causa raiz, que pedem muito mais memória que os 8 GB do Aurora, e descreve o llama3.2 como rápido, mas limitado em chamadas de ferramentas."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Endereço do Ollama no Docker:** use `host.docker.internal`, não `localhost`, e confira `ollama list`.",
          "**Token do Vault ausente:** os serviços só alcançam o Vault com o token no `.env` e após reiniciar.",
          "**Modelo fraco ou inacessível:** as proteções vêm ligadas e bloqueiam diante de qualquer erro do modelo.",
          "**Abrir portas em servidor remoto:** o guia abre 3000, 5080 e 5006; restrinja o acesso."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Equipes de plataforma** que já usam Docker ou Kubernetes.",
          "**Equipes com regras de dados** que precisam de agente auto-hospedado e modelos locais.",
          "**Pouco indicado** para um desenvolvedor que quer um app de um clique."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[goose](/pt/power-local-llm/goose-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Agente geral no seu computador"
          },
          {
            App: "[Agent Zero](/pt/power-local-llm/agent-zero-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Framework de agentes com Linux próprio"
          }
        ],
        note: "Os dois são agentes gerais, não ferramentas de incidentes."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Aurora SRE é gratuito?",
            a: "O código é Apache 2.0 e o README diz que não há preço por usuário ou incidente. Um provedor de modelos na nuvem cobra à parte."
          },
          {
            q: "Funciona sem rede?",
            a: "Segundo o README, o Ollama permite operação totalmente isolada da rede, e a documentação de implantação descreve um pacote “air-tight”."
          },
          {
            q: "Que hardware é preciso?",
            a: "O guia lista no mínimo 8 GB de RAM e 4 núcleos, com 16 GB e 8 núcleos recomendados, sem contar o modelo."
          },
          {
            q: "A CLI altera meus sistemas?",
            a: "O README da CLI diz que ela só executa comandos da lista somente leitura e recusa o resto."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Aurora SRE é um bom candidato para equipes que querem investigar incidentes na própria infraestrutura, desde que o auto-hospedem e configurem um modelo local. Não presuma que a instalação rápida da página inicial é local e prefira Kubernetes para separar os comandos da aplicação."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[aurorasre.ai](https://www.aurorasre.ai) — afirmações do produto e instrução de instalação, lidas em 1º de janeiro de 2027.",
          "[Repository README](https://github.com/Arvo-AI/aurora) — Apache-2.0, auto-hospedagem e telemetria.",
          "[CLI README](https://github.com/Arvo-AI/aurora/tree/main/cli) — servidor hospedado padrão e dados enviados.",
          "[Environment reference](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) — isolamento por pods padrão.",
          "[LLM provider docs](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) — Ollama.",
          "[Quickstart](https://github.com/Arvo-AI/aurora/blob/main/website/docs/getting-started/quickstart.md) — requisitos e comandos.",
          "[Privacy policy](https://www.aurorasre.ai/privacy-policy) — empresa e localização."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise: goose](/pt/power-local-llm/goose-review) — um agente geral no seu computador.",
          "[Análise: Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente com Linux próprio.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Análise do Aurora SRE: agente de incidentes auto-hospedado com Ollama",
      description: "Análise do Aurora SRE: auto-hospede com Ollama um agente de código aberto para investigar incidentes. Instalação, hardware, servidor padrão e limites.",
      url: "https://www.promptquorum.com/pt/power-local-llm/aurora-sre-review",
      inLanguage: "pt-BR",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Advanced",
      proficiencyLevel: "Advanced",
      audience: {
        "@type": "Audience",
        audienceType: "Equipes de SRE e plataforma que querem operar um agente de investigação sem enviar mais dados do que pretendem."
      },
      about: [
        {
          "@type": "Thing",
          name: "Aurora SRE"
        },
        {
          "@type": "Thing",
          name: "incident investigation"
        },
        {
          "@type": "Thing",
          name: "root cause analysis"
        },
        {
          "@type": "Thing",
          name: "local AI"
        }
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/pt/power-local-llm/aurora-sre-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Início",
          item: "https://www.promptquorum.com/pt"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/pt/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Análise do Aurora SRE",
          item: "https://www.promptquorum.com/pt/power-local-llm/aurora-sre-review"
        }
      ]
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Aurora SREレビュー：Ollamaで動かせる自己ホスト型の障害調査AI",
    seoTitle: "Aurora SREレビュー：Ollama対応の障害調査AI",
    intro: "Aurora SREはArvo AIのオープンソースエージェントで、クラウドやKubernetesの障害を調査して原因分析を下書きします。ローカルモデルで自己ホストできます。本レビューは公式サイト、リポジトリ、ドキュメントに基づきます。",
    metaDescription: "Aurora SREレビュー：Ollamaと組み合わせて自己ホストできるオープンソースの障害調査エージェント。導入手順、必要な環境、CLIの既定サーバー、サンドボックスの制限を解説します。",
    twitterDescription: "Aurora SREレビュー：Ollamaと組み合わせて自己ホストできるオープンソースの障害調査エージェント。導入手順、必要な環境、CLIの既定サーバー、サンドボックスの制限を解説します。",
    audience: "意図以上のデータを外に出さずに障害調査エージェントを運用したいSRE・プラットフォームチーム。",
    readTime: "6分で読める",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "aurora sre レビュー",
    targetKeywords: [
      "aurora sre レビュー",
      "aurora sre セルフホスト",
      "aurora ollama",
      "ai 障害調査エージェント",
      "根本原因分析 オープンソース",
      "aurora cli プライバシー"
    ],
    current_models_mentioned: [
      "Llama 3.1",
      "Qwen 2.5"
    ],
    current_hardware_mentioned: [
      "8 GB RAM"
    ],
    leadAnswerBlock: "**Aurora SREはクラウド障害を調査するApache-2.0の無料ソフトで、自己ホストしてOllama経由のローカルモデルで動かせます。**トップページの短い手順は別の経路で、既定ではホスト型サーバーに報告するノートPC向けツールを導入します。",
    quickAnswerTop: {
      ja: {
        question: "Aurora SREは自社の環境だけで動かせますか。",
        answer: "DockerかKubernetesで自己ホストしOllamaを設定すれば可能です。既定のモデル提供元はクラウドで、トップページのコマンドはホスト型サーバーに接続するCLIを入れます。",
        bullets: [
          "自己ホストにはDocker 24.0以降、Compose、Makeが必要で、RAMは最低8GBです。",
          "Ollamaは.envで設定します。既定のプロバイダーモードはOpenRouterです。",
          "Docker Composeでは、エージェントのコマンドはAuroraのコンテナ内で実行されます。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡単な回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に確認すること",
        anchor: "before-you-install"
      },
      {
        label: "Aurora SREとは",
        anchor: "what-is"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Auroraの自己ホスト",
        anchor: "setup"
      },
      {
        label: "利用例",
        anchor: "usage"
      },
      {
        label: "必要なハードウェア",
        anchor: "hardware"
      },
      {
        label: "ローカルAIで使う",
        anchor: "local-ai-setup"
      },
      {
        label: "よくあるミス",
        anchor: "common-mistakes"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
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
        label: "まとめ",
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Aurora SREは自己ホストしてローカルモデルにつなげる、オープンソースの障害調査エージェントです。"
          },
          {
            type: "plain-terms",
            text: "クラウドで何かが壊れたとき、AIエージェントがログと設定を読み、考えられる原因を書き出します。"
          }
        ],
        items: [
          "バージョン1.5.42は2026年12月31日に公開されました。",
          "ローカルAI：Ollamaは自己ホストして設定すれば使えますが、既定ではありません。",
          "注意：トップページの導入はホスト型サーバーを使い、Docker Compose構成ではコマンドを隔離するPodがありません。",
          "開発元はカナダ・モントリオールのArvo AI Ltd.です。"
        ],
        callouts: [
          {
            type: "note",
            text: "以下はドキュメントと設定ファイルに基づくもので、Auroraを実行したり通信を観察したりした結果ではありません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "インストール前に確認すること",
        items: [
          "**導入経路は2つ。**トップページには、コーディングエージェントに貼り付ける1行があり、コマンドラインツール`aurora-sre`が導入されます。既定サーバーは[aurora-ai.net](https://github.com/Arvo-AI/aurora/blob/main/cli/src/config.js)で、[CLIのREADME](https://github.com/Arvo-AI/aurora/tree/main/cli)によると考えるのはサーバー側で、読み取り専用コマンドの出力が送り返されます。設定時にはツール名とバージョン、アカウント・クラスター・GitHubユーザー名、変数名とファイル名、ツールのアドレス、MCPサーバー名、リポジトリも送信されます。事前に`aurora detect --json`で確認できます。`--url`で自分のサーバーを指定することもできます。",
          "**既定はクラウドのモデルです。** 設定例の提供元モードはopenrouterです。ローカルAIにはOllamaのアドレス、モード、モデル名を変更します。",
          "**Docker Composeでは別の隔離環境がありません。** [環境変数の説明](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md)によると、Podの隔離は無効でコマンドはAuroraのコンテナ内で動き、1チームだけで使う構成向けです。Helmチャートでは隔離が有効になります。",
          "**認証情報。** エージェントはクラウドアカウントを使うため、可能なら読み取り権限だけを与えてください。"
        ]
      },
      overview: {
        id: "what-is",
        title: "Aurora SREとは",
        content: [
          "**AuroraはSRE向けエージェントで、アラートを受け、クラウド、Kubernetes、監視ツールから証拠を集め、原因分析を下書きします。**READMEはナレッジベース検索、Terraform解析、エディター向けMCPサーバーも挙げています。開発元は、意図的に起こした19件のKubernetes障害の[ベンチマーク](https://www.aurorasre.ai/benchmark)を実行ごとの結果付きで公開しています。シナリオと採点基準を作成したのはArvo自身です。",
          "現行版は2026年12月31日の[v1.5.42](https://github.com/Arvo-AI/aurora/releases/tag/v1.5.42)です。READMEによると、席数や障害件数ごとの課金はなく、自己ホスト環境からArvo AIへのテレメトリーもありません。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**自己ホストは無料です。ターミナルとDocker、いくつかの設定が必要です。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "Docker Compose",
            "入手方法": "`git clone https://github.com/arvo-ai/aurora.git`, `make init`, `.env`, `make prod-prebuilt`"
          },
          {
            "項目": "Kubernetes",
            "入手方法": "Helmチャートは[github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora)"
          },
          {
            "項目": "隔離ネットワーク",
            "入手方法": "`make prod-airtight`（ドキュメント参照）"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[aurorasre.ai](https://www.aurorasre.ai)"
          },
          {
            "項目": "プライバシー",
            "入手方法": "[aurorasre.ai/privacy-policy](https://www.aurorasre.ai/privacy-policy)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora)（Apache-2.0）"
          }
        ],
        note: "プライバシーポリシーは自己ホスト版を説明しており、CLIが既定で使うホスト型サービスの項目は見当たりませんでした。"
      },
      setup: {
        id: "setup",
        title: "Auroraの自己ホスト",
        content: [
          "**クローンして秘密情報を作り、Ollamaを指定してコンテナを起動します。**"
        ],
        numberedItems: [
          "`git clone https://github.com/arvo-ai/aurora.git && cd aurora && make init`を実行します。",
          "`.env`に`OLLAMA_BASE_URL=http://host.docker.internal:11434`、`LLM_PROVIDER_MODE=direct`、`ollama/`接頭辞付きのモデル名を設定します。",
          "`make prod-prebuilt`を実行します。",
          "`docker logs vault-init`のVaultルートトークンを`.env`に写し、`make down && make prod-prebuilt`を実行します。",
          "`http://localhost:3000`を開いてすぐ登録します。最初のユーザーが管理者になります。"
        ]
      },
      usage: {
        id: "usage",
        title: "利用例",
        items: [
          "**アラート。**PagerDuty、Datadog、Grafanaの通知で背景調査が始まります。",
          "**ポストモーテム。**報告を生成しConfluence、Notion、SharePointへ出力します。",
          "**修正。**READMEによると修正のプルリクエストも作成できます。マージ前に確認してください。",
          "**エディター。**CursorやClaude DesktopをMCPサーバー経由で接続します。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "必要なハードウェア",
        items: [
          "**プラットフォーム：**最低RAM 8GB、CPU 4コア、空き10GB。推奨は16GB、8コア、20GB。",
          "**モデル：**上記には含まれません。大きなローカルモデルははるかに多くのメモリが必要です。"
        ]
      },
      localAi: {
        id: "local-ai-setup",
        title: "ローカルAIで使う",
        content: [
          "**ローカルAIにするには、OllamaのベースURLを設定し、提供元モードをdirectにして、モデル名にollama/を付けます。** ドキュメントの例はllama3.1です。",
          "[提供元ドキュメント](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md)は原因分析にllama3.1:70bやqwen2.5:32bを勧めており、Aurora本体の8 GBよりずっと多くのメモリが必要です。llama3.2は速いもののツール呼び出しに制限があると説明されています。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるミス",
        items: [
          "**Docker内のOllamaアドレス：**`localhost`ではなく`host.docker.internal`を使い、`ollama list`で確認します。",
          "**Vaultトークン未設定：**`.env`に入れて再起動するまでVaultに接続できません。",
          "**能力不足や接続不可のモデル：**安全ガードレールは既定で有効で、モデルのエラー時は拒否します。",
          "**遠隔サーバーでポートを開放：**手順では3000、5080、5006を開きます。アクセス元を限定してください。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**DockerやKubernetesを運用している**プラットフォームチーム。",
          "**データ規定があり**、自己ホストのエージェントとローカルモデルが必要なチーム。",
          "**向かないのは**、ワンクリックのデスクトップアプリを求める個人開発者です。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応OS",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[goose](/ja/power-local-llm/goose-review)",
            "対応OS": "Mac, Windows, Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "手元のPCで動く汎用エージェント"
          },
          {
            "アプリ": "[Agent Zero](/ja/power-local-llm/agent-zero-review)",
            "対応OS": "Mac, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "専用のLinux環境を持つエージェント基盤"
          }
        ],
        note: "どちらも障害専用ではなく汎用エージェントです。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Aurora SREは無料ですか。",
            a: "コードはApache 2.0で、READMEは席数やインシデント単位の料金はないとしています。クラウドのモデル提供元は別に課金します。"
          },
          {
            q: "ネット接続なしで動きますか。",
            a: "READMEはOllamaで完全なエアギャップ運用が可能とし、デプロイ文書はair-tightバンドルを説明しています。"
          },
          {
            q: "必要なハードウェアは。",
            a: "クイックスタートは最低8 GB RAMと4コア、推奨16 GBと8コアです（モデル分は除く）。"
          },
          {
            q: "CLIはシステムを変更しますか。",
            a: "CLIのREADMEは、読み取り専用リストのコマンドだけを実行し、他は拒否すると説明しています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "Aurora SREは、自己ホストしてローカルモデルを設定するなら、自社基盤で障害調査をしたいチームの有力な候補です。トップページの簡易手順がローカルだと考えないでください。コマンドをアプリから分離したい場合はKubernetesを選びます。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[aurorasre.ai](https://www.aurorasre.ai) — 製品の説明と導入手順（2027年1月1日確認）。",
          "[Repository README](https://github.com/Arvo-AI/aurora) — Apache-2.0, 自己ホストとテレメトリの記載。",
          "[CLI README](https://github.com/Arvo-AI/aurora/tree/main/cli) — 既定のホスト型サーバーと送信データ。",
          "[Environment reference](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) — Pod隔離の既定値。",
          "[LLM provider docs](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) — Ollama.",
          "[Quickstart](https://github.com/Arvo-AI/aurora/blob/main/website/docs/getting-started/quickstart.md) — 要件とコマンド。",
          "[Privacy policy](https://www.aurorasre.ai/privacy-policy) — 会社と所在地。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[gooseレビュー](/ja/power-local-llm/goose-review) — 手元で動く汎用エージェント。",
          "[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review) — 専用Linux環境を持つエージェント。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Aurora SREレビュー：Ollamaで動かせる自己ホスト型の障害調査AI",
      description: "Aurora SREレビュー：Ollamaと組み合わせて自己ホストできるオープンソースの障害調査エージェント。導入手順、必要な環境、CLIの既定サーバー、サンドボックスの制限を解説します。",
      url: "https://www.promptquorum.com/ja/power-local-llm/aurora-sre-review",
      inLanguage: "ja",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Advanced",
      proficiencyLevel: "Advanced",
      audience: {
        "@type": "Audience",
        audienceType: "意図以上のデータを外に出さずに障害調査エージェントを運用したいSRE・プラットフォームチーム。"
      },
      about: [
        {
          "@type": "Thing",
          name: "Aurora SRE"
        },
        {
          "@type": "Thing",
          name: "incident investigation"
        },
        {
          "@type": "Thing",
          name: "root cause analysis"
        },
        {
          "@type": "Thing",
          name: "local AI"
        }
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ja/power-local-llm/aurora-sre-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "ホーム",
          item: "https://www.promptquorum.com/ja"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/ja/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Aurora SREレビュー",
          item: "https://www.promptquorum.com/ja/power-local-llm/aurora-sre-review"
        }
      ]
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Aurora SRE评测：可用Ollama运行的自托管故障调查代理",
    seoTitle: "Aurora SRE评测：支持Ollama的故障调查代理",
    intro: "Aurora SRE 是 Arvo AI 的开源代理，可调查云和 Kubernetes 故障并起草根因分析，还能配合本地模型自托管。本评测基于官网、代码仓库和文档。",
    metaDescription: "Aurora SRE评测：用 Ollama 自托管开源故障调查代理。介绍安装步骤、硬件要求、本地模型配置、CLI 默认使用的托管服务器以及沙箱限制。",
    twitterDescription: "Aurora SRE评测：用 Ollama 自托管开源故障调查代理。介绍安装步骤、硬件要求、本地模型配置、CLI 默认使用的托管服务器以及沙箱限制。",
    audience: "希望运行故障调查代理、又不想把超出预期的数据发到外部的 SRE 与平台团队。",
    readTime: "阅读约6分钟",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "aurora sre 评测",
    targetKeywords: [
      "aurora sre 评测",
      "aurora sre 自托管",
      "aurora ollama",
      "ai 故障调查代理",
      "开源根因分析",
      "aurora cli 隐私"
    ],
    current_models_mentioned: [
      "Llama 3.1",
      "Qwen 2.5"
    ],
    current_hardware_mentioned: [
      "8 GB RAM"
    ],
    leadAnswerBlock: "**Aurora SRE 是采用 Apache-2.0 许可的免费云故障调查软件，可以自托管并通过 Ollama 使用本地模型。**首页的快速安装是另一条路径：它安装一个笔记本端工具，默认向托管服务器回传信息。",
    quickAnswerTop: {
      zh: {
        question: "Aurora SRE 能完全在自有基础设施上运行吗？",
        answer: "可以：用 Docker 或 Kubernetes 自行部署并配置 Ollama。默认模型提供方是云服务，首页命令安装的 CLI 会连接托管服务器。",
        bullets: [
          "自托管需要 Docker 24.0 及以上、Compose 和 Make；内存至少 8 GB。",
          "Ollama 在 .env 文件中配置；默认服务商模式为 OpenRouter。",
          "使用 Docker Compose 时，代理命令在 Aurora 容器内执行。"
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
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "Aurora SRE 是什么？",
        anchor: "what-is"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "自托管 Aurora",
        anchor: "setup"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "搭配本地 AI 使用",
        anchor: "local-ai-setup"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Aurora SRE 是可自行部署、可接本地模型的开源故障调查代理。"
          },
          {
            type: "plain-terms",
            text: "云上出问题时，AI 代理读取日志和配置，写出可能的原因。"
          }
        ],
        items: [
          "1.5.42 版于 2026 年 12 月 31 日发布。",
          "本地 AI：Ollama 在自行部署并配置后可用，但不是默认。",
          "注意：首页安装方式使用托管服务器，Docker Compose 部署没有独立的沙箱 Pod。",
          "开发方为加拿大蒙特利尔的 Arvo AI Ltd.。"
        ],
        callouts: [
          {
            type: "note",
            text: "以下内容来自文档和配置文件，并非实际运行 Aurora 或监测其网络流量的结果。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装前须知",
        items: [
          "**两条安装路径。**首页提供一行可粘贴给编程代理的指令，用于安装命令行工具 `aurora-sre`。其默认服务器是 [aurora-ai.net](https://github.com/Arvo-AI/aurora/blob/main/cli/src/config.js)，[CLI README](https://github.com/Arvo-AI/aurora/tree/main/cli) 称思考在服务器端完成，每条只读命令的输出会回传。安装配置时还会发送工具名称和版本、账户、集群和 GitHub 用户名、变量名和文件名、工具地址、MCP 服务器名称以及代码仓库；可先用 `aurora detect --json` 查看。CLI 也可用 `--url` 指向你自己的服务器。",
          "**默认使用云端模型。** 示例配置的提供方模式为 openrouter。要用本地 AI，需修改 Ollama 地址、模式和模型名。",
          "**Docker Compose 没有独立沙箱。** [环境变量说明](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md)称其中 Pod 隔离关闭，命令在 Aurora 容器内运行，适合仅一个团队使用。Helm chart 会开启隔离。",
          "**凭据。** 代理使用你的云账户，尽可能只授予只读权限。"
        ]
      },
      overview: {
        id: "what-is",
        title: "Aurora SRE 是什么？",
        content: [
          "**Aurora 是面向站点可靠性工作的代理：接收告警，从云、Kubernetes 和监控工具收集证据，并起草根因分析。**README 还列出知识库搜索、Terraform 分析和面向编辑器与助手的 MCP 服务器。厂商公开了 19 个人为注入 Kubernetes 故障的[基准测试](https://www.aurorasre.ai/benchmark)，附每次运行的结果；场景和评分标准由 Arvo 自己编写。",
          "当前版本是 2026 年 12 月 31 日的 [v1.5.42](https://github.com/Arvo-AI/aurora/releases/tag/v1.5.42)。README 称不按席位或事件收费，自托管安装也不向 Arvo AI 发送遥测。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**自行部署免费，需要终端、Docker 和几步配置。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "Docker Compose",
            "获取方式": "`git clone https://github.com/arvo-ai/aurora.git`, `make init`, `.env`, `make prod-prebuilt`"
          },
          {
            "项目": "Kubernetes",
            "获取方式": "Helm chart 见 [github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora)"
          },
          {
            "项目": "隔离网络",
            "获取方式": "`make prod-airtight`，见部署文档"
          },
          {
            "项目": "官网",
            "获取方式": "[aurorasre.ai](https://www.aurorasre.ai)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[aurorasre.ai/privacy-policy](https://www.aurorasre.ai/privacy-policy)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora)（Apache-2.0）"
          }
        ],
        note: "隐私政策描述的是自行部署的 Aurora；我们没有找到关于 CLI 默认使用的托管服务的章节。"
      },
      setup: {
        id: "setup",
        title: "自托管 Aurora",
        content: [
          "**克隆仓库、生成密钥、指向 Ollama 并启动容器。**"
        ],
        numberedItems: [
          "运行 `git clone https://github.com/arvo-ai/aurora.git && cd aurora && make init`。",
          "在 `.env` 中设置 `OLLAMA_BASE_URL=http://host.docker.internal:11434`、`LLM_PROVIDER_MODE=direct`，模型名加 `ollama/` 前缀。",
          "运行 `make prod-prebuilt`。",
          "将 `docker logs vault-init` 中的 Vault 根令牌写入 `.env`，再运行 `make down && make prod-prebuilt`。",
          "打开 `http://localhost:3000` 立即注册：首个用户即管理员。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**告警。**来自 PagerDuty、Datadog 或 Grafana 的告警触发后台调查。",
          "**事后复盘。**生成报告并导出到 Confluence、Notion 或 SharePoint。",
          "**修复。**README 称可创建带修复方案的拉取请求，合并前请审查。",
          "**编辑器。**通过 MCP 服务器连接 Cursor 或 Claude Desktop。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        items: [
          "**平台：**最低 8 GB 内存、4 核 CPU、10 GB 可用磁盘；建议 16 GB、8 核、20 GB。",
          "**模型：**不含在上述数字内；较大的本地模型需要多得多的内存。"
        ]
      },
      localAi: {
        id: "local-ai-setup",
        title: "搭配本地 AI 使用",
        content: [
          "**要用本地 AI，设置 Ollama 基础地址，把提供方模式改为 direct，模型名加 ollama/ 前缀。** 文档示例使用 llama3.1。",
          "[提供方文档](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md)建议根因分析用 llama3.1:70b 或 qwen2.5:32b，所需内存远超 Aurora 自身要求的 8 GB，并称 llama3.2 速度快但工具调用能力有限。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**Docker 内的 Ollama 地址：**用 `host.docker.internal` 而非 `localhost`，并检查 `ollama list`。",
          "**缺少 Vault 令牌：**写入 `.env` 并重启前，服务无法连接 Vault。",
          "**模型能力弱或无法访问：**安全护栏默认开启，模型出错时一律拒绝执行。",
          "**在远程服务器开放端口：**快速指南开放 3000、5080、5006，请限制访问来源。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**已在运行 Docker 或 Kubernetes** 的平台团队。",
          "**有数据合规要求**、需要自行部署和本地模型的团队。",
          "**不太适合**想要一键桌面应用的个人开发者。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[goose](/zh/power-local-llm/goose-review)",
            "平台": "Mac, Windows, Linux",
            "许可证": "Apache-2.0",
            "主要区别": "在本机工作的通用代理"
          },
          {
            "应用": "[Agent Zero](/zh/power-local-llm/agent-zero-review)",
            "平台": "Mac, Windows, Linux",
            "许可证": "MIT",
            "主要区别": "自带 Linux 环境的代理框架"
          }
        ],
        note: "两者都是通用代理，而非故障专用工具。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Aurora SRE 免费吗？",
            a: "代码采用 Apache 2.0，README 称不按席位或事件收费。云端模型提供方另行计费。"
          },
          {
            q: "能离网运行吗？",
            a: "README 称借助 Ollama 可完全离线隔离运行，部署文档介绍了 air-tight 安装包。"
          },
          {
            q: "需要什么硬件？",
            a: "快速入门列出最低 8 GB 内存和 4 核，建议 16 GB 和 8 核，不含模型。"
          },
          {
            q: "CLI 会修改我的系统吗？",
            a: "CLI 说明称只执行其只读清单中的命令，其余一律拒绝。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果愿意自托管并配置本地模型，Aurora SRE 是希望在自有基础设施上调查故障的团队的可靠候选。不要以为首页的快速安装是本地运行；若要将命令与应用隔离，请选 Kubernetes。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[aurorasre.ai](https://www.aurorasre.ai) — 产品说明与安装指引，2027年1月1日查阅。",
          "[Repository README](https://github.com/Arvo-AI/aurora) — Apache-2.0, 自行部署与遥测说明。",
          "[CLI README](https://github.com/Arvo-AI/aurora/tree/main/cli) — 默认托管服务器与发送的数据。",
          "[Environment reference](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) — Pod 隔离默认值。",
          "[LLM provider docs](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) — Ollama.",
          "[Quickstart](https://github.com/Arvo-AI/aurora/blob/main/website/docs/getting-started/quickstart.md) — 要求与命令。",
          "[Privacy policy](https://www.aurorasre.ai/privacy-policy) — 公司与所在地。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[goose 评测](/zh/power-local-llm/goose-review) — 在本机运行的通用代理。",
          "[Agent Zero 评测](/zh/power-local-llm/agent-zero-review) — 自带 Linux 环境的代理。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Aurora SRE评测：可用Ollama运行的自托管故障调查代理",
      description: "Aurora SRE评测：用 Ollama 自托管开源故障调查代理。介绍安装步骤、硬件要求、本地模型配置、CLI 默认使用的托管服务器以及沙箱限制。",
      url: "https://www.promptquorum.com/zh/power-local-llm/aurora-sre-review",
      inLanguage: "zh",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Advanced",
      proficiencyLevel: "Advanced",
      audience: {
        "@type": "Audience",
        audienceType: "希望运行故障调查代理、又不想把超出预期的数据发到外部的 SRE 与平台团队。"
      },
      about: [
        {
          "@type": "Thing",
          name: "Aurora SRE"
        },
        {
          "@type": "Thing",
          name: "incident investigation"
        },
        {
          "@type": "Thing",
          name: "root cause analysis"
        },
        {
          "@type": "Thing",
          name: "local AI"
        }
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/zh/power-local-llm/aurora-sre-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "首页",
          item: "https://www.promptquorum.com/zh"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/zh/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Aurora SRE评测",
          item: "https://www.promptquorum.com/zh/power-local-llm/aurora-sre-review"
        }
      ]
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة Aurora SRE: وكيل أعطال مستضاف ذاتيًا يعمل مع Ollama",
    seoTitle: "مراجعة Aurora SRE: وكيل أعطال مع Ollama",
    intro: "Aurora SRE وكيل مفتوح المصدر من Arvo AI يحقق في أعطال السحابة وKubernetes ويصوغ تحليل السبب الجذري، ويمكن استضافته ذاتيًا مع نموذج محلي. تستند المراجعة إلى الموقع الرسمي والمستودع وتوثيقه.",
    metaDescription: "مراجعة Aurora SRE: استضف مع Ollama وكيلًا مفتوح المصدر للتحقيق في الأعطال. خطوات التثبيت والعتاد والخادم الافتراضي وحدود العزل.",
    twitterDescription: "مراجعة Aurora SRE: استضف مع Ollama وكيلًا مفتوح المصدر للتحقيق في الأعطال. خطوات التثبيت والعتاد والخادم الافتراضي وحدود العزل.",
    audience: "فرق SRE والمنصات التي تريد تشغيل وكيل تحقيق دون إرسال بيانات أكثر مما تقصد.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة aurora sre",
    targetKeywords: [
      "مراجعة aurora sre",
      "استضافة aurora sre ذاتيًا",
      "aurora ollama",
      "وكيل ذكاء اصطناعي للأعطال",
      "تحليل السبب الجذري مفتوح المصدر",
      "خصوصية aurora cli"
    ],
    current_models_mentioned: [
      "Llama 3.1",
      "Qwen 2.5"
    ],
    current_hardware_mentioned: [
      "8 GB RAM"
    ],
    leadAnswerBlock: "**Aurora SRE برنامج مجاني برخصة Apache-2.0 للتحقيق في أعطال السحابة، يمكنك استضافته ذاتيًا وتشغيله بنموذج محلي عبر Ollama.** أما التثبيت القصير في الصفحة الرئيسية فمسار مختلف: يثبّت أداة على الحاسوب المحمول ترسل افتراضيًا إلى خادم مستضاف.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Aurora SRE بالكامل على بنيتي التحتية؟",
        answer: "يمكن ذلك إذا استضفته بنفسك عبر Docker أو Kubernetes وضبطته على Ollama. مزود النماذج الافتراضي خدمة سحابية، وأمر الصفحة الرئيسية يثبّت أداة سطر أوامر تتصل بخادم مستضاف.",
        bullets: [
          "تتطلب الاستضافة الذاتية Docker 24.0 أو أحدث وCompose وMake، وذاكرة 8 GB على الأقل.",
          "يُضبط Ollama في ملف .env، ووضع المزوّد الافتراضي هو OpenRouter.",
          "مع Docker Compose تُنفَّذ أوامر الوكيل داخل حاويات Aurora."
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
        label: "ما هو Aurora SRE؟",
        anchor: "what-is"
      },
      {
        label: "طريقة الحصول",
        anchor: "get-it"
      },
      {
        label: "استضافة Aurora ذاتيًا",
        anchor: "setup"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "التشغيل مع الذكاء الاصطناعي المحلي",
        anchor: "local-ai-setup"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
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
        label: "قراءات ذات صلة",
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
            text: "Aurora SRE وكيل مفتوح المصدر للتحقيق في الأعطال يمكنك استضافته وربطه بنموذج محلي."
          },
          {
            type: "plain-terms",
            text: "عند تعطل شيء في سحابتك، يقرأ وكيل ذكاء اصطناعي السجلات والإعدادات ويكتب السبب المرجح."
          }
        ],
        items: [
          "صدر الإصدار 1.5.42 في 31 ديسمبر 2026.",
          "الذكاء الاصطناعي المحلي: يعمل Ollama عند الاستضافة الذاتية وضبطه، وليس هو الافتراضي.",
          "انتبه: تثبيت الصفحة الرئيسية يستخدم خادمًا مستضافًا، ومع Docker Compose لا توجد حاويات عزل منفصلة للأوامر.",
          "المطوّر: Arvo AI Ltd. في مونتريال، كندا."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه النقاط من التوثيق وملفات الإعداد، لا من تشغيل Aurora أو مراقبة اتصالاته."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل التثبيت",
        items: [
          "**مساران للتثبيت.** تعرض الصفحة الرئيسية سطرًا تلصقه في وكيل البرمجة لديك فيثبّت أداة سطر الأوامر `aurora-sre`. خادمها الافتراضي [aurora-ai.net](https://github.com/Arvo-AI/aurora/blob/main/cli/src/config.js)، ويقول [README الأداة](https://github.com/Arvo-AI/aurora/tree/main/cli) إن التفكير يتم على الخادم ويُعاد إليه ناتج كل أمر قراءة. وعند الإعداد ترسل أيضًا أسماء الأدوات وإصداراتها وأسماء الحسابات والعناقيد ومستخدم GitHub وأسماء المتغيرات والملفات وعناوين الأدوات وأسماء خوادم MCP والمستودع؛ ويعرض `aurora detect --json` ذلك مسبقًا. ويمكن توجيه الأداة إلى خادمك بالخيار `--url`.",
          "**نموذج سحابي افتراضيًا.** يضبط الإعداد النموذجي وضع المزود على openrouter. للذكاء الاصطناعي المحلي غيّر عنوان Ollama والوضع وأسماء النماذج.",
          "**لا عزل منفصلًا مع Docker Compose.** يقول [مرجع متغيرات البيئة](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) إن عزل الحاويات مطفأ هناك وتعمل الأوامر داخل حاويات Aurora، وهذا يناسب تثبيتًا يستخدمه فريق واحد. أما مخطط Helm فيفعّل العزل.",
          "**بيانات الدخول.** يعمل الوكيل بحساباتك السحابية، فامنحه صلاحيات قراءة فقط حيثما أمكن."
        ]
      },
      overview: {
        id: "what-is",
        title: "ما هو Aurora SRE؟",
        content: [
          "**Aurora وكيل لموثوقية الأنظمة: يستقبل التنبيه ويجمع الأدلة من السحابة وKubernetes وأدوات المراقبة ويصوغ تحليل السبب الجذري.** ويذكر README أيضًا البحث في قاعدة المعرفة وتحليل Terraform وخادم MCP للمحررات والمساعدين. وينشر المطور [اختبارًا مرجعيًا](https://www.aurorasre.ai/benchmark) لـ19 عطلًا مُحدثًا عمدًا في Kubernetes، مع نتيجة كل تشغيل؛ وقد كتبت Arvo السيناريوهات ومعايير التقييم بنفسها.",
          "الإصدار الحالي [v1.5.42](https://github.com/Arvo-AI/aurora/releases/tag/v1.5.42) بتاريخ 31 ديسمبر 2026. ويقول README إنه لا تسعير لكل مقعد أو حادثة، ولا قياس عن بعد إلى Arvo AI في التثبيتات المستضافة ذاتيًا."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول",
        content: [
          "**الاستضافة الذاتية مجانية، وتحتاج إلى سطر أوامر وDocker وبضع خطوات إعداد.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "Docker Compose",
            "طريقة الحصول": "`git clone https://github.com/arvo-ai/aurora.git`, `make init`, `.env`, `make prod-prebuilt`"
          },
          {
            "الخيار": "Kubernetes",
            "طريقة الحصول": "مخطط Helm من [github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora)"
          },
          {
            "الخيار": "بيئة معزولة",
            "طريقة الحصول": "`make prod-airtight`، راجع وثائق النشر"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[aurorasre.ai](https://www.aurorasre.ai)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[aurorasre.ai/privacy-policy](https://www.aurorasre.ai/privacy-policy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora) (Apache-2.0)"
          }
        ],
        note: "تصف سياسة الخصوصية نسخة Aurora المستضافة ذاتيًا، ولم نجد فيها قسمًا عن الخدمة المستضافة التي تستخدمها الأداة افتراضيًا."
      },
      setup: {
        id: "setup",
        title: "استضافة Aurora ذاتيًا",
        content: [
          "**استنسخ المستودع وولّد الأسرار ووجّهه إلى Ollama وشغّل الحاويات.**"
        ],
        numberedItems: [
          "نفّذ `git clone https://github.com/arvo-ai/aurora.git && cd aurora && make init`.",
          "في `.env` عيّن `OLLAMA_BASE_URL=http://host.docker.internal:11434` و`LLM_PROVIDER_MODE=direct` وأسماء النماذج بالبادئة `ollama/`.",
          "نفّذ `make prod-prebuilt`.",
          "انسخ رمز Vault الجذري من `docker logs vault-init` إلى `.env` ثم نفّذ `make down && make prod-prebuilt`.",
          "افتح `http://localhost:3000` وسجّل فورًا: أول مستخدم يصبح المدير."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**التنبيهات.** تنبيهات PagerDuty أو Datadog أو Grafana تبدأ تحقيقًا في الخلفية.",
          "**تقارير ما بعد الحادثة.** أنشئ تقريرًا وصدّره إلى Confluence أو Notion أو SharePoint.",
          "**الإصلاحات.** يقول README إنه يستطيع فتح طلبات دمج بالإصلاح؛ راجعها قبل الدمج.",
          "**المحررات.** اربط Cursor أو Claude Desktop عبر خادم MCP."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        items: [
          "**المنصة:** 8 GB ذاكرة و4 أنوية و10 GB قرص على الأقل؛ والموصى به 16 GB و8 أنوية و20 GB.",
          "**النموذج:** غير مشمول في هذه الأرقام؛ والنماذج المحلية الكبيرة تحتاج ذاكرة أكبر بكثير."
        ]
      },
      localAi: {
        id: "local-ai-setup",
        title: "التشغيل مع الذكاء الاصطناعي المحلي",
        content: [
          "**للذكاء الاصطناعي المحلي وجّه Aurora إلى Ollama: عيّن عنوان Ollama وبدّل وضع المزود إلى direct وسمِّ النماذج بالبادئة ollama/.** ويستخدم مثال الوثائق llama3.1.",
          "تقترح [وثائق المزودين](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) llama3.1:70b أو qwen2.5:32b لتحليل الأسباب، وهما يحتاجان ذاكرة أكبر بكثير من 8 جيجابايت المطلوبة لـ Aurora، وتصف llama3.2 بأنه سريع لكنه محدود في استدعاء الأدوات."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**عنوان Ollama داخل Docker:** استخدم `host.docker.internal` لا `localhost` وتحقق من `ollama list`.",
          "**رمز Vault مفقود:** لا تصل الخدمات إلى Vault حتى يوضع في `.env` ويُعاد التشغيل.",
          "**نموذج ضعيف أو غير متاح:** ضوابط الأمان مفعّلة افتراضيًا وترفض عند أي خطأ من النموذج.",
          "**فتح المنافذ على خادم بعيد:** يفتح الدليل 3000 و5080 و5006؛ قيّد من يصل إليها."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**فرق المنصات** التي تشغّل Docker أو Kubernetes أصلًا.",
          "**الفرق ذات قواعد البيانات الصارمة** التي تحتاج وكيلًا مستضافًا ذاتيًا ونماذج محلية.",
          "**غير مناسب** لمطور منفرد يريد تطبيقًا بنقرة واحدة."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[goose](/ar/power-local-llm/goose-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص": "Apache-2.0",
            "الفرق الأساسي": "وكيل عام يعمل على حاسوبك"
          },
          {
            "التطبيق": "[Agent Zero](/ar/power-local-llm/agent-zero-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص": "MIT",
            "الفرق الأساسي": "إطار وكلاء ببيئة Linux خاصة"
          }
        ],
        note: "كلاهما وكيل عام وليس أداة مخصصة للأعطال."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Aurora SRE مجاني؟",
            a: "الشيفرة برخصة Apache 2.0، ويقول README إنه لا تسعير لكل مقعد أو حادثة. ومزود النماذج السحابي يحاسب على حدة."
          },
          {
            q: "هل يعمل دون شبكة؟",
            a: "يقول README إن Ollama يتيح التشغيل المعزول تمامًا، ويصف توثيق النشر حزمة air-tight."
          },
          {
            q: "ما العتاد المطلوب؟",
            a: "يذكر دليل البدء 8 جيجابايت و4 أنوية كحد أدنى، و16 جيجابايت و8 أنوية موصى بها، دون النموذج."
          },
          {
            q: "هل تغيّر الأداة أنظمتي؟",
            a: "يقول دليلها إنها لا تنفذ إلا أوامر قائمة القراءة فقط وترفض غيرها."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Aurora SRE خيار جيد للفرق التي تريد التحقيق في الأعطال على بنيتها الخاصة، بشرط استضافته وإعداد نموذج محلي. لا تفترض أن التثبيت السريع في الصفحة الرئيسية محلي، واختر Kubernetes إن أردت فصل الأوامر عن التطبيق."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[aurorasre.ai](https://www.aurorasre.ai) — ادعاءات المنتج وتعليمات التثبيت، قُرئت في 1 يناير 2027.",
          "[Repository README](https://github.com/Arvo-AI/aurora) — Apache-2.0, الاستضافة الذاتية والقياس عن بُعد.",
          "[CLI README](https://github.com/Arvo-AI/aurora/tree/main/cli) — الخادم المستضاف الافتراضي والبيانات المرسلة.",
          "[Environment reference](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) — القيم الافتراضية لعزل الحاويات.",
          "[LLM provider docs](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) — Ollama.",
          "[Quickstart](https://github.com/Arvo-AI/aurora/blob/main/website/docs/getting-started/quickstart.md) — المتطلبات والأوامر.",
          "[Privacy policy](https://www.aurorasre.ai/privacy-policy) — الشركة والموقع."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة goose](/ar/power-local-llm/goose-review) — وكيل عام على حاسوبك.",
          "[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل ببيئة Linux خاصة.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "مراجعة Aurora SRE: وكيل أعطال مستضاف ذاتيًا يعمل مع Ollama",
      description: "مراجعة Aurora SRE: استضف مع Ollama وكيلًا مفتوح المصدر للتحقيق في الأعطال. خطوات التثبيت والعتاد والخادم الافتراضي وحدود العزل.",
      url: "https://www.promptquorum.com/ar/power-local-llm/aurora-sre-review",
      inLanguage: "ar",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Advanced",
      proficiencyLevel: "Advanced",
      audience: {
        "@type": "Audience",
        audienceType: "فرق SRE والمنصات التي تريد تشغيل وكيل تحقيق دون إرسال بيانات أكثر مما تقصد."
      },
      about: [
        {
          "@type": "Thing",
          name: "Aurora SRE"
        },
        {
          "@type": "Thing",
          name: "incident investigation"
        },
        {
          "@type": "Thing",
          name: "root cause analysis"
        },
        {
          "@type": "Thing",
          name: "local AI"
        }
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ar/power-local-llm/aurora-sre-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "الرئيسية",
          item: "https://www.promptquorum.com/ar"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/ar/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "مراجعة Aurora SRE",
          item: "https://www.promptquorum.com/ar/power-local-llm/aurora-sre-review"
        }
      ]
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Aurora SRE 리뷰: Ollama로 돌리는 셀프 호스팅 장애 조사 에이전트",
    seoTitle: "Aurora SRE 리뷰: Ollama 지원 장애 조사 에이전트",
    intro: "Aurora SRE는 Arvo AI의 오픈소스 에이전트로, 클라우드와 Kubernetes 장애를 조사해 근본 원인 분석 초안을 만들며 로컬 모델로 셀프 호스팅할 수 있습니다. 이 리뷰는 공식 사이트, 저장소, 문서를 바탕으로 합니다.",
    metaDescription: "Aurora SRE 리뷰: 오픈소스 장애 조사 에이전트를 Ollama로 셀프 호스팅합니다. 설치 단계, 필요 사양, CLI 기본 서버, 샌드박스 한계를 다룹니다.",
    twitterDescription: "Aurora SRE 리뷰: 오픈소스 장애 조사 에이전트를 Ollama로 셀프 호스팅합니다. 설치 단계, 필요 사양, CLI 기본 서버, 샌드박스 한계를 다룹니다.",
    audience: "의도한 것보다 많은 데이터를 내보내지 않고 장애 조사 에이전트를 운영하려는 SRE·플랫폼 팀.",
    readTime: "6분 읽기",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "aurora sre 리뷰",
    targetKeywords: [
      "aurora sre 리뷰",
      "aurora sre 자체 호스팅",
      "aurora ollama",
      "ai 장애 조사 에이전트",
      "근본 원인 분석 오픈소스",
      "aurora cli 개인정보"
    ],
    current_models_mentioned: [
      "Llama 3.1",
      "Qwen 2.5"
    ],
    current_hardware_mentioned: [
      "8 GB RAM"
    ],
    leadAnswerBlock: "**Aurora SRE는 클라우드 장애를 조사하는 Apache-2.0 무료 소프트웨어로, 직접 호스팅하고 Ollama를 통해 로컬 모델로 실행할 수 있습니다.** 홈페이지의 간단 설치는 다른 경로로, 기본적으로 호스팅 서버에 보고하는 노트북용 도구를 설치합니다.",
    quickAnswerTop: {
      ko: {
        question: "Aurora SRE는 내 인프라에서만 실행할 수 있나요?",
        answer: "Docker나 Kubernetes로 자체 호스팅하고 Ollama를 설정하면 가능합니다. 기본 모델 제공자는 클라우드 서비스이며, 홈페이지 명령은 호스팅 서버에 연결되는 CLI를 설치합니다.",
        bullets: [
          "셀프 호스팅에는 Docker 24.0 이상, Compose, Make가 필요하며 RAM은 최소 8GB입니다.",
          "Ollama는 .env에서 설정하며, 기본 제공자 모드는 OpenRouter입니다.",
          "Docker Compose에서는 에이전트 명령이 Aurora 컨테이너 안에서 실행됩니다."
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
        label: "설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "Aurora SRE란?",
        anchor: "what-is"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Aurora 셀프 호스팅",
        anchor: "setup"
      },
      {
        label: "사용 예",
        anchor: "usage"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
      },
      {
        label: "로컬 AI로 사용하기",
        anchor: "local-ai-setup"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "이런 분께 적합합니다",
        anchor: "who-should-use"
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
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Aurora SRE는 자체 호스팅해 로컬 모델에 연결할 수 있는 오픈소스 장애 조사 에이전트입니다."
          },
          {
            type: "plain-terms",
            text: "클라우드에 문제가 생기면 AI 에이전트가 로그와 설정을 읽고 유력한 원인을 정리합니다."
          }
        ],
        items: [
          "버전 1.5.42는 2026년 12월 31일 출시되었습니다.",
          "로컬 AI: Ollama는 자체 호스팅 후 설정하면 동작하지만 기본값은 아닙니다.",
          "주의: 홈페이지 설치는 호스팅 서버를 쓰며, Docker Compose 구성에는 분리된 샌드박스 Pod가 없습니다.",
          "개발: 캐나다 몬트리올의 Arvo AI Ltd."
        ],
        callouts: [
          {
            type: "note",
            text: "아래 내용은 문서와 설정 파일에 근거하며, Aurora를 실행하거나 네트워크 트래픽을 관찰한 결과가 아닙니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "설치하기 전에",
        items: [
          "**설치 경로는 두 가지입니다.** 홈페이지는 코딩 에이전트에 붙여 넣을 한 줄을 제공하며, 명령줄 도구 `aurora-sre`가 설치됩니다. 기본 서버는 [aurora-ai.net](https://github.com/Arvo-AI/aurora/blob/main/cli/src/config.js)이고, [CLI README](https://github.com/Arvo-AI/aurora/tree/main/cli)에 따르면 판단은 서버가 하고 읽기 전용 명령의 출력이 서버로 돌아갑니다. 설정 시에는 도구 이름과 버전, 계정·클러스터·GitHub 사용자 이름, 변수·파일 이름, 도구 주소, MCP 서버 이름, 저장소도 전송되며 `aurora detect --json`으로 미리 볼 수 있습니다. `--url`로 자체 서버를 지정할 수도 있습니다.",
          "**기본은 클라우드 모델입니다.** 예시 설정의 제공자 모드는 openrouter입니다. 로컬 AI를 쓰려면 Ollama 주소, 모드, 모델 이름을 바꿔야 합니다.",
          "**Docker Compose에는 별도 샌드박스가 없습니다.** [환경 변수 문서](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md)는 Pod 격리가 꺼져 있고 명령이 Aurora 컨테이너 안에서 실행되며 한 팀만 쓰는 설치에 맞는다고 설명합니다. Helm 차트는 격리를 켭니다.",
          "**자격 증명.** 에이전트는 클라우드 계정을 사용하므로 가능하면 읽기 권한만 주세요."
        ]
      },
      overview: {
        id: "what-is",
        title: "Aurora SRE란?",
        content: [
          "**Aurora는 사이트 신뢰성 업무용 에이전트로, 알림을 받아 클라우드, Kubernetes, 모니터링 도구에서 근거를 모아 근본 원인 분석 초안을 만듭니다.** README는 지식 베이스 검색, Terraform 분석, 편집기와 어시스턴트용 MCP 서버도 소개합니다. 개발사는 일부러 만든 Kubernetes 장애 19건의 [벤치마크](https://www.aurorasre.ai/benchmark)를 실행별 결과와 함께 공개합니다. 시나리오와 채점 기준은 Arvo가 직접 작성했습니다.",
          "현재 버전은 2026년 12월 31일의 [v1.5.42](https://github.com/Arvo-AI/aurora/releases/tag/v1.5.42)입니다. README에 따르면 좌석당·장애당 과금이 없고, 셀프 호스팅 설치는 Arvo AI로 텔레메트리를 보내지 않습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**자체 호스팅은 무료입니다. 터미널, Docker, 몇 가지 설정이 필요합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "Docker Compose",
            "받는 방법": "`git clone https://github.com/arvo-ai/aurora.git`, `make init`, `.env`, `make prod-prebuilt`"
          },
          {
            "항목": "Kubernetes",
            "받는 방법": "Helm 차트: [github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora)"
          },
          {
            "항목": "폐쇄망",
            "받는 방법": "`make prod-airtight`, 배포 문서 참고"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[aurorasre.ai](https://www.aurorasre.ai)"
          },
          {
            "항목": "개인정보",
            "받는 방법": "[aurorasre.ai/privacy-policy](https://www.aurorasre.ai/privacy-policy)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/Arvo-AI/aurora](https://github.com/Arvo-AI/aurora) (Apache-2.0)"
          }
        ],
        note: "개인정보 처리방침은 자체 호스팅 Aurora를 설명하며, CLI가 기본으로 쓰는 호스팅 서비스에 관한 항목은 찾지 못했습니다."
      },
      setup: {
        id: "setup",
        title: "Aurora 셀프 호스팅",
        content: [
          "**저장소를 복제하고 비밀 값을 만든 뒤 Ollama를 지정해 컨테이너를 실행합니다.**"
        ],
        numberedItems: [
          "`git clone https://github.com/arvo-ai/aurora.git && cd aurora && make init` 명령을 실행합니다.",
          "`.env`에 `OLLAMA_BASE_URL=http://host.docker.internal:11434`, `LLM_PROVIDER_MODE=direct`, `ollama/` 접두사를 붙인 모델 이름을 설정합니다.",
          "`make prod-prebuilt`를 실행합니다.",
          "`docker logs vault-init`의 Vault 루트 토큰을 `.env`에 넣고 `make down && make prod-prebuilt`를 실행합니다.",
          "`http://localhost:3000`을 열어 바로 가입합니다. 첫 사용자가 관리자가 됩니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        items: [
          "**알림.** PagerDuty, Datadog, Grafana 알림으로 백그라운드 조사가 시작됩니다.",
          "**사후 보고.** 보고서를 만들어 Confluence, Notion, SharePoint로 내보냅니다.",
          "**수정.** README에 따르면 수정 풀 리퀘스트를 열 수 있습니다. 병합 전에 검토하세요.",
          "**편집기.** Cursor나 Claude Desktop을 MCP 서버로 연결합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        items: [
          "**플랫폼:** 최소 RAM 8GB, CPU 4코어, 디스크 10GB. 권장 16GB, 8코어, 20GB.",
          "**모델:** 위 수치에 포함되지 않으며, 큰 로컬 모델은 훨씬 많은 메모리가 필요합니다."
        ]
      },
      localAi: {
        id: "local-ai-setup",
        title: "로컬 AI로 사용하기",
        content: [
          "**로컬 AI를 쓰려면 Ollama 기본 URL을 지정하고 제공자 모드를 direct로 바꾼 뒤 모델 이름에 ollama/를 붙입니다.** 문서 예시는 llama3.1입니다.",
          "[제공자 문서](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md)는 원인 분석에 llama3.1:70b나 qwen2.5:32b를 권하는데, Aurora가 요구하는 8 GB보다 훨씬 많은 메모리가 필요합니다. llama3.2는 빠르지만 도구 호출에 한계가 있다고 설명합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Docker 안의 Ollama 주소:** `localhost`가 아니라 `host.docker.internal`을 쓰고 `ollama list`를 확인합니다.",
          "**Vault 토큰 누락:** `.env`에 넣고 재시작하기 전에는 서비스가 Vault에 연결되지 않습니다.",
          "**약하거나 접속 안 되는 모델:** 안전 가드레일은 기본으로 켜져 있고 모델 오류 시 차단합니다.",
          "**원격 서버에서 포트 열기:** 안내서는 3000, 5080, 5006을 엽니다. 접근 대상을 제한하세요."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**이미 Docker나 Kubernetes를 운영하는** 플랫폼 팀.",
          "**데이터 규정이 있어** 자체 호스팅 에이전트와 로컬 모델이 필요한 팀.",
          "**맞지 않는 경우:** 원클릭 데스크톱 앱을 원하는 개인 개발자."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: [
          "앱",
          "플랫폼",
          "라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "앱": "[goose](/ko/power-local-llm/goose-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "Apache-2.0",
            "핵심 차이": "내 컴퓨터에서 일하는 범용 에이전트"
          },
          {
            "앱": "[Agent Zero](/ko/power-local-llm/agent-zero-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "MIT",
            "핵심 차이": "자체 Linux 환경을 가진 에이전트 프레임워크"
          }
        ],
        note: "둘 다 장애 전용이 아닌 범용 에이전트입니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Aurora SRE는 무료인가요?",
            a: "코드는 Apache 2.0이며 README는 좌석·장애 건수별 요금이 없다고 합니다. 클라우드 모델 제공자 요금은 별도입니다."
          },
          {
            q: "인터넷 없이 실행할 수 있나요?",
            a: "README는 Ollama로 완전한 폐쇄망 운영이 가능하다고 하며, 배포 문서는 air-tight 번들을 설명합니다."
          },
          {
            q: "어떤 하드웨어가 필요한가요?",
            a: "빠른 시작 문서는 최소 8 GB RAM과 4코어, 권장 16 GB와 8코어를 제시합니다(모델 제외)."
          },
          {
            q: "CLI가 시스템을 변경하나요?",
            a: "CLI README는 읽기 전용 목록의 명령만 실행하고 나머지는 거부한다고 설명합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Aurora SRE는 직접 호스팅하고 로컬 모델을 설정한다면 자체 인프라에서 장애를 조사하려는 팀에 좋은 후보입니다. 홈페이지의 빠른 설치가 로컬이라고 가정하지 말고, 명령을 애플리케이션과 분리하려면 Kubernetes를 선택하세요."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[aurorasre.ai](https://www.aurorasre.ai) — 제품 설명과 설치 안내, 2027년 1월 1일 확인.",
          "[Repository README](https://github.com/Arvo-AI/aurora) — Apache-2.0, 자체 호스팅과 텔레메트리 설명.",
          "[CLI README](https://github.com/Arvo-AI/aurora/tree/main/cli) — 기본 호스팅 서버와 전송 데이터.",
          "[Environment reference](https://github.com/Arvo-AI/aurora/blob/main/website/docs/configuration/environment.md) — Pod 격리 기본값.",
          "[LLM provider docs](https://github.com/Arvo-AI/aurora/blob/main/website/docs/integrations/llm-providers.md) — Ollama.",
          "[Quickstart](https://github.com/Arvo-AI/aurora/blob/main/website/docs/getting-started/quickstart.md) — 요구 사양과 명령.",
          "[Privacy policy](https://www.aurorasre.ai/privacy-policy) — 회사와 소재지."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[goose 리뷰](/ko/power-local-llm/goose-review) — 내 컴퓨터에서 쓰는 범용 에이전트.",
          "[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review) — 자체 Linux 환경을 가진 에이전트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Aurora SRE 리뷰: Ollama로 돌리는 셀프 호스팅 장애 조사 에이전트",
      description: "Aurora SRE 리뷰: 오픈소스 장애 조사 에이전트를 Ollama로 셀프 호스팅합니다. 설치 단계, 필요 사양, CLI 기본 서버, 샌드박스 한계를 다룹니다.",
      url: "https://www.promptquorum.com/ko/power-local-llm/aurora-sre-review",
      inLanguage: "ko",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Advanced",
      proficiencyLevel: "Advanced",
      audience: {
        "@type": "Audience",
        audienceType: "의도한 것보다 많은 데이터를 내보내지 않고 장애 조사 에이전트를 운영하려는 SRE·플랫폼 팀."
      },
      about: [
        {
          "@type": "Thing",
          name: "Aurora SRE"
        },
        {
          "@type": "Thing",
          name: "incident investigation"
        },
        {
          "@type": "Thing",
          name: "root cause analysis"
        },
        {
          "@type": "Thing",
          name: "local AI"
        }
      ],
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways"
        ]
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/ko/power-local-llm/aurora-sre-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "홈",
          item: "https://www.promptquorum.com/ko"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/ko/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Aurora SRE 리뷰",
          item: "https://www.promptquorum.com/ko/power-local-llm/aurora-sre-review"
        }
      ]
    }
  }
}
