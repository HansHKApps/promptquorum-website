// Vigil SOC Review — self-hosted agentic AI SOC (Vigil project, maintained by DeepTempo.AI)
// Slug: vigil-soc-review
// Sources (all read 2026-12-25, nothing installed or tested): vigilsoc.org (home, privacy, terms, docs/bifrost, docs/deployment),
// GitHub Vigil-SOC/vigil (README, LICENSE, releases, commits), deeptempo.ai/privacy-policy. Fact file: docs/name-search-facts/vigil-soc.md.
// Free under Apache 2.0, no price stated in USD, so no currency localisation.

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
    originalSource: "https://vigilsoc.org",
    nugget: {
      angle: "self-hosted AI security agents that work with a local model",
      fact: "Per the README, Vigil runs with a local clone, Docker and any supported LLM provider, and a local Ollama model works without an API key.",
      sourceUrl: "https://github.com/Vigil-SOC/vigil#readme",
      readDate: "2027-01-01"
    },
    theme: "Local AI Agents & Tool Use",
    title: "Vigil SOC Review: Self-Hosted AI Agents for Security Teams",
    seoTitle: "Vigil SOC Review: Self-Hosted AI Agents for Security Teams",
    intro: "[Vigil SOC](https://vigilsoc.org) is an open-source, self-hosted platform in which AI agents triage, investigate and hunt through security findings while people approve actions. It is published under Apache 2.0, maintained by DeepTempo.AI and project supporters, and can use a local model or a cloud provider. The facts here come from the official site and repository as of 1 January 2027.",
    metaDescription: "Vigil SOC review: self-hosted AI agents that triage and investigate security findings, Apache 2.0, with local Ollama support and approval steps.",
    twitterDescription: "Self-hosted, Apache 2.0 AI agents for your security queue, with local Ollama support and approval steps for response actions.",
    audience: "Security analysts and small SOC teams who want to know what Vigil does, what it needs and what leaves their network.",
    readTime: "6 min read",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Vigil SOC review",
    targetKeywords: [
      "vigil soc review",
      "vigil soc",
      "open source ai soc",
      "self hosted ai soc",
      "vigil soc ollama",
      "vigil soc install"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "RAM"
    ],
    leadAnswerBlock: "**Vigil SOC is a free, Apache 2.0 licensed AI security operations center you run yourself: agents triage and investigate findings, and a local Ollama model works without an API key.** Response actions are proposed as approval requests, and per the project you decide how far autonomy may go.",
    quickAnswerTop: {
      en: {
        question: "Can Vigil SOC run with a local model?",
        answer: "Yes, according to the project: a local Ollama model works without an API key, and Vigil names no default, so you pick the provider yourself. Cloud providers such as Anthropic, OpenAI and Google Vertex are also supported.",
        bullets: [
          "Free under Apache 2.0, with no license key or registration.",
          "Version 1.4.1 was released on 18 December 2026; the latest code change was on 1 January 2027.",
          "Setup needs Docker, Node.js 20 or newer and Git."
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
        label: "What Is Vigil SOC?",
        anchor: "what-is-vigil-soc"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Vigil SOC",
        anchor: "setup-guide"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "Local Model Support",
        anchor: "local-model-support"
      },
      {
        label: "Key Features",
        anchor: "key-features"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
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
            text: "Vigil SOC is an open-source, self-hosted console in which AI agents work security findings and a person approves the actions."
          },
          {
            type: "plain-terms",
            text: "It does not collect your logs itself; it connects to the security tools you already run and helps investigate what they report."
          }
        ],
        items: [
          "Purpose: triage, investigation, threat hunting and reporting on findings from existing tools.",
          "Maker: the Vigil project, maintained by DeepTempo.AI and supporters.",
          "Install effort: developer setup from a Git clone, not a one-click installer.",
          "Maturity: the project calls 1.x generally available.",
          "Not a SIEM, not a detection-rule pack and, per the README, not autonomous response."
        ],
        callouts: [
          {
            type: "note",
            text: "Read on 1 January 2027 from the official site, documentation and GitHub repository. PromptQuorum has not installed, run or security-tested Vigil."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Vigil SOC",
        content: "**Check the integrations you need and the autonomy setting before you connect Vigil to anything that can act on your systems.**",
        items: [
          "Untested integrations: the [README](https://github.com/Vigil-SOC/vigil#readme) says some have never been run against a live instance, because the project has no free one to test against. The Health column under Settings shows what works in your deployment.",
          "No default model: per the README, chat and runs refuse until you choose a provider. The [gateway notes](https://vigilsoc.org/docs/bifrost/) mark tool calling through Ollama as model-dependent.",
          "Platforms: the script targets Linux and macOS. Windows goes through WSL2, which the README says has not yet been tested on a Windows machine.",
          "Desktop app: you build it from the source tree; the README says local builds are not notarized, so macOS may call the app damaged.",
          "Actions: the README says no confidence score auto-approves an action, while the [home page](https://vigilsoc.org) says actions wait for a person unless your autonomy setting lets the run act. Read that setting before connecting containment tools.",
          "Alternatives: none of the agent tools below is a SOC platform. If you do not need findings and cases, a general agent such as [Agent Zero](/power-local-llm/agent-zero-review) is a smaller thing to run."
        ]
      },
      overview: {
        id: "what-is-vigil-soc",
        title: "What Is Vigil SOC?",
        content: [
          "**Vigil SOC is a web console, an agent layer and a set of connectors for security operations work.** Specialist agents cover roles such as triage, investigation, correlation, threat hunting, forensics and reporting.",
          "The project traces its approach to the founders' work on StackStorm. DeepTempo sponsors it and offers paid support under the name Vigil Assured; its own detection model, LogLM, is optional."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Clone the repository, run the start script, then create the admin account in the browser.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Local script",
            "How to get it": "`git clone`, then `./start.sh`; console on port 6988"
          },
          {
            Option: "Docker Compose",
            "How to get it": "Full stack or released container images"
          },
          {
            Option: "Kubernetes",
            "How to get it": "Helm chart from the repository"
          },
          {
            Option: "Desktop app",
            "How to get it": "Build a DMG or AppImage yourself"
          },
          {
            Option: "Website",
            "How to get it": "[vigilsoc.org](https://vigilsoc.org)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/Vigil-SOC/vigil), Apache 2.0"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[vigilsoc.org/privacy](https://vigilsoc.org/privacy/)"
          }
        ],
        note: "Version [1.4.1](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1) was published on 18 December 2026. The script needs Docker running, Node.js 20+ and Git. The [deployment guide](https://vigilsoc.org/docs/deployment/) suggests at least 4 CPU cores, 8 GB of RAM and 50 GB of SSD for a single VM; a local model needs its own memory on top."
      },
      setup: {
        id: "setup-guide",
        title: "How to Set Up Vigil SOC",
        content: [
          "**Start from the script in the [README](https://github.com/Vigil-SOC/vigil#readme), then pick a model provider in the console.**"
        ],
        numberedItems: [
          "Install Docker (running), Node.js 20 or newer and Git.",
          "Run `git clone https://github.com/Vigil-SOC/vigil.git`, then `cd vigil` and `./start.sh`.",
          "Open http://localhost:6988 and create the admin account with the setup code printed in the terminal.",
          "Choose a provider under Settings, AI models, Providers & Keys.",
          "Enable only the integrations you need under Settings, Integrations, and check the Health column.",
          "Start `./start.sh -d` if you also want the background daemon that polls and triages alerts."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**Plan for a small server, plus memory for a local model if you use one.**"
        ],
        items: [
          "**Single VM:** the [deployment guide](https://vigilsoc.org/docs/deployment/) lists 4 CPU cores, 8 GB of RAM and 50 GB of SSD as a minimum, and calls its sizing generic operator guidance.",
          "**Production:** the same guide suggests 8 cores, 16 GB of RAM and 100 GB of SSD.",
          "**8 GB Windows laptop:** the [README](https://github.com/Vigil-SOC/vigil#readme) advises a 6 GB WSL2 memory limit and a small local model such as `qwen2.5:1.5b`, about 1 GB."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Local Model Support",
        content: [
          "**Ollama works without an API key, and an AMD Lemonade server is also supported.**"
        ],
        items: [
          "**Ollama:** `start.sh` starts an installed Ollama on the host; choose it under Providers & Keys.",
          "**Tool calling:** the [gateway notes](https://vigilsoc.org/docs/bifrost/) mark it as model-dependent with Ollama and name Llama 3.1 or newer and Mistral.",
          "**Lemonade (AMD):** add it with the preset under Add provider ([README](https://github.com/Vigil-SOC/vigil#readme)).",
          "**No provider key:** `scripts/local_model.sh` serves a small local model and prints its id ([README](https://github.com/Vigil-SOC/vigil#readme))."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        content: [
          "**Each item below is the project's own description.**"
        ],
        items: [
          "**Workflows as text.** A workflow is a Markdown file with a short header; a phase can be marked to wait for approval.",
          "**Integrations over MCP.** Connectors reach SIEM, EDR, cloud, identity, threat-intelligence and ticketing tools. Each is off until you add it.",
          "**Memory.** Every run records what it saw and concluded, and later runs can recall it.",
          "**Headless use.** Vigil offers its own MCP server and a Claude Code client.",
          "**Unattended monitoring.** An optional daemon polls alerts and triages them; it starts only when you ask for it."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        content: [
          "**These come from the project's pages and are not a test result.**"
        ],
        items: [
          "**Alert triage:** with the daemon running, new findings get a verdict, a confidence score and context.",
          "**Start from chat:** for example \"Run incident response on finding f-20260215-abc123\".",
          "**Write your own workflow:** a `WORKFLOW.md` file with phases; mark a phase `approval_required: true` to hold it for a person.",
          "**Threat hunting:** the [home page](https://vigilsoc.org) describes hunts seeded from threat-intelligence advisories."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The [privacy policy](https://vigilsoc.org/privacy/), effective 15 November 2026, says the software contacts neither the Vigil project nor DeepTempo and carries no analytics or update checks.** According to the project, findings, cases and audit entries stay in the database you run.",
          "Data does leave your network through what you configure: a cloud model receives the prompts and context the agents send, and each enabled integration receives its requests. For local-only processing, choose a local model and review every connector. The project also documents an install path for sites with no internet route."
        ],
        callouts: [
          {
            type: "note",
            text: "These are the project's statements, not an audit result. The [terms](https://vigilsoc.org/terms/) provide the software as is and say model output can be wrong and needs review by a qualified person."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Skipping the provider choice.** Chat and runs refuse until you pick one.",
          "**Opening the console by IP over plain HTTP.** Sign-in cookies are secure by default, so sign-in fails; use `localhost` or HTTPS ([README](https://github.com/Vigil-SOC/vigil#readme)).",
          "**Using `./shutdown_all.sh -d --full` to stop.** It permanently deletes the data volumes; `-d` alone keeps the data.",
          "**Relying on an integration you have not checked.** The README says some have never been run against a live instance.",
          "**Cloning under /mnt/c on WSL2.** The README advises the Linux home folder instead."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Teams that already run a SIEM or EDR** and want agent help with the queue on their own infrastructure.",
          "**People who can operate containers** and keep a database, secrets and backups in order.",
          "**Labs and learners** who want to read how security agents are wired, if they use test data they are authorized to handle."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        rows: [
          {
            App: "[Agent Zero](/power-local-llm/agent-zero-review)",
            Platforms: "Mac, Windows, Linux",
            License: "MIT",
            "Key difference": "General autonomous agent that can write code"
          },
          {
            App: "[Frona](/power-local-llm/frona-review)",
            Platforms: "Linux server, Mac",
            License: "BSL 1.1",
            "Key difference": "Personal assistant with sandboxed agents"
          },
          {
            App: "[IntentKit](/power-local-llm/intentkit-review)",
            Platforms: "Mac, Windows, Linux",
            License: "MIT",
            "Key difference": "Builds teams of cooperating agents"
          }
        ],
        note: "These are general agent platforms listed in the same directory category, not SOC products. Check each license and platform list on its own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Vigil replace a SIEM?",
            a: "No. The README says it works on findings from your existing tools and does not ingest or retain raw telemetry."
          },
          {
            q: "Does Vigil ship detection rules?",
            a: "No. Community sets such as Sigma or Splunk ESCU are fetched separately and indexed for search and coverage checks, not executed by Vigil."
          },
          {
            q: "Do I need DeepTempo's LogLM model?",
            a: "No. The project describes it as an optional detection layer connected like any other integration."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Vigil is an ambitious, actively developed and permissively licensed way to put AI agents on a security queue you host yourself. The price of that is real operations work, a model you must choose and connectors whose live behaviour you have to confirm. Try it on test data first; do not treat its conclusions or containment proposals as checked."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Vigil home page](https://vigilsoc.org), read 1 January 2027.",
          "[README on GitHub](https://github.com/Vigil-SOC/vigil#readme): setup, limits, integrations and license.",
          "[Release 1.4.1](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1), 18 December 2026.",
          "[Privacy policy](https://vigilsoc.org/privacy/) and [terms of use](https://vigilsoc.org/terms/).",
          "[Deployment guide](https://vigilsoc.org/docs/deployment/) and [gateway notes](https://vigilsoc.org/docs/bifrost/).",
          "[DeepTempo privacy notice](https://www.deeptempo.ai/privacy-policy): the company behind the name."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Agent Zero Review](/power-local-llm/agent-zero-review): a general-purpose local agent.",
          "[Frona Review](/power-local-llm/frona-review): sandboxed agents on your own server.",
          "[IntentKit Review](/power-local-llm/intentkit-review): self-hosted agent teams.",
          "[Local LLM Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Vigil SOC Review: Self-Hosted AI Agents for Security Teams",
      description: "Vigil SOC review: self-hosted AI agents that triage and investigate security findings, Apache 2.0, with local Ollama support and approval steps.",
      url: "https://www.promptquorum.com/power-local-llm/vigil-soc-review",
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
        audienceType: "Security teams evaluating a self-hosted AI SOC"
      },
      about: [
        {
          "@type": "Thing",
          name: "Vigil SOC"
        },
        {
          "@type": "Thing",
          name: "Security operations center"
        },
        {
          "@type": "Thing",
          name: "Model Context Protocol"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/vigil-soc-review"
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
          name: "Vigil SOC Review",
          item: "https://www.promptquorum.com/power-local-llm/vigil-soc-review"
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
    title: "Vigil SOC Rezension: KI-Agenten für die IT-Sicherheit",
    seoTitle: "Vigil SOC Rezension: KI-Agenten für die IT-Sicherheit",
    intro: "[Vigil SOC](https://vigilsoc.org) ist eine quelloffene Plattform zum Selbsthosten, auf der KI-Agenten Sicherheitsfunde sichten, untersuchen und nach Bedrohungen suchen, während Menschen Aktionen freigeben. Sie steht unter Apache 2.0, wird von DeepTempo.AI und Unterstützern gepflegt und kann ein lokales Modell oder einen Cloud-Anbieter nutzen. Die Angaben stammen von der offiziellen Website und aus dem Repository, Stand 1. Januar 2027.",
    metaDescription: "Vigil SOC Rezension: selbst gehostete KI-Agenten sichten und untersuchen Sicherheitsfunde, Apache 2.0, mit lokalem Ollama und Freigabeschritten.",
    twitterDescription: "Selbst gehostete KI-Agenten unter Apache 2.0 für Ihre Sicherheitsmeldungen, mit lokalem Ollama und Freigaben für Aktionen.",
    audience: "Sicherheitsanalysten und kleine SOC-Teams, die wissen wollen, was Vigil kann, was es braucht und was das Netzwerk verlässt.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Vigil SOC Test",
    targetKeywords: [
      "vigil soc test",
      "vigil soc",
      "open source ki soc",
      "ki soc selbst hosten",
      "vigil soc ollama",
      "vigil soc installieren"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "RAM"
    ],
    leadAnswerBlock: "**Vigil SOC ist ein kostenloses KI-Security-Operations-Center unter Apache 2.0, das Sie selbst betreiben: Agenten sichten und untersuchen Funde, und ein lokales Ollama-Modell läuft ohne API-Schlüssel.** Reaktionen werden als Freigabeanfragen vorgeschlagen; wie weit die Autonomie reicht, legen Sie laut Projekt selbst fest.",
    quickAnswerTop: {
      de: {
        question: "Läuft Vigil SOC mit einem lokalen Modell?",
        answer: "Ja, laut Projekt: Ein lokales Ollama-Modell funktioniert ohne API-Schlüssel. Vigil gibt kein Standardmodell vor, Sie wählen den Anbieter selbst. Auch Cloud-Anbieter wie Anthropic, OpenAI und Google Vertex werden unterstützt.",
        bullets: [
          "Kostenlos unter Apache 2.0, ohne Lizenzschlüssel und Registrierung.",
          "Version 1.4.1 erschien am 18. Dezember 2026; die letzte Code-Änderung stammt vom 1. Januar 2027.",
          "Für die Einrichtung braucht es Docker, Node.js ab Version 20 und Git."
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
        label: "Was ist Vigil SOC?",
        anchor: "what-is-vigil-soc"
      },
      {
        label: "Herunterladen",
        anchor: "get-it"
      },
      {
        label: "So richten Sie Vigil SOC ein",
        anchor: "setup-guide"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-model-support"
      },
      {
        label: "Wichtige Funktionen",
        anchor: "key-features"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Für wen geeignet",
        anchor: "who-should-use"
      },
      {
        label: "Alternativen",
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
            text: "Vigil SOC ist eine quelloffene, selbst gehostete Konsole, in der KI-Agenten Sicherheitsfunde bearbeiten und ein Mensch die Aktionen freigibt."
          },
          {
            type: "plain-terms",
            text: "Die Software sammelt selbst keine Logs, sondern verbindet sich mit Ihren vorhandenen Sicherheitswerkzeugen und hilft, deren Meldungen zu untersuchen."
          }
        ],
        items: [
          "Zweck: Triage, Untersuchung, Threat Hunting und Berichte zu Funden aus vorhandenen Werkzeugen.",
          "Anbieter: das Vigil-Projekt, gepflegt von DeepTempo.AI und Unterstützern.",
          "Aufwand: Entwickler-Einrichtung aus einem Git-Klon, kein Ein-Klick-Installer.",
          "Reife: Das Projekt bezeichnet die 1.x-Reihe als allgemein verfügbar.",
          "Kein SIEM, kein Regelpaket und laut README keine autonome Reaktion."
        ],
        callouts: [
          {
            type: "note",
            text: "Gelesen am 1. Januar 2027: offizielle Website, Dokumentation und GitHub-Repository. PromptQuorum hat Vigil nicht installiert, ausgeführt oder sicherheitsgeprüft."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Vigil SOC installieren",
        content: "**Prüfen Sie die benötigten Anbindungen und die Autonomie-Einstellung, bevor Sie Vigil mit Werkzeugen verbinden, die in Ihre Systeme eingreifen können.**",
        items: [
          "Ungeprüfte Anbindungen: Laut [README](https://github.com/Vigil-SOC/vigil#readme) wurden einige nie gegen eine Live-Instanz ausgeführt, weil dem Projekt keine kostenlose zum Testen zur Verfügung steht. Die Spalte Health in den Einstellungen zeigt, was in Ihrer Installation funktioniert.",
          "Kein Standardmodell: Laut README verweigern Chat und Läufe den Dienst, bis Sie einen Anbieter wählen. Die [Gateway-Hinweise](https://vigilsoc.org/docs/bifrost/) kennzeichnen Tool Calling über Ollama als modellabhängig.",
          "Plattformen: Das Skript ist für Linux und macOS gedacht. Windows läuft über WSL2; laut README ist das auf einem Windows-Rechner noch nicht getestet.",
          "Desktop-App: Sie bauen sie selbst aus dem Quellcode. Laut README sind lokale Builds nicht notarisiert, sodass macOS die App als beschädigt melden kann.",
          "Aktionen: Laut README gibt kein Konfidenzwert eine Aktion automatisch frei; die [Startseite](https://vigilsoc.org) schreibt dagegen, Aktionen warteten auf einen Menschen, sofern Ihre Autonomie-Einstellung den Lauf nicht handeln lässt. Lesen Sie diese Einstellung, bevor Sie Eindämmungswerkzeuge anbinden.",
          "Alternativen: Keines der unten genannten Agentenwerkzeuge ist eine SOC-Plattform. Wenn Sie keine Funde und Fälle verwalten müssen, ist ein allgemeiner Agent wie [Agent Zero](/de/power-local-llm/agent-zero-review) der kleinere Aufwand."
        ]
      },
      overview: {
        id: "what-is-vigil-soc",
        title: "Was ist Vigil SOC?",
        content: [
          "**Vigil SOC besteht aus einer Webkonsole, einer Agentenschicht und Konnektoren für die Arbeit im Sicherheitsbetrieb.** Spezialisierte Agenten übernehmen Rollen wie Triage, Untersuchung, Korrelation, Threat Hunting, Forensik und Berichte.",
          "Das Projekt führt seinen Ansatz auf die Arbeit der Gründer an StackStorm zurück. DeepTempo sponsert es und verkauft Support unter dem Namen Vigil Assured; das hauseigene Erkennungsmodell LogLM ist optional."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Herunterladen",
        content: [
          "**Repository klonen, Startskript ausführen, dann im Browser das Administratorkonto anlegen.**"
        ],
        columns: [
          "Variante",
          "So geht es"
        ],
        rows: [
          {
            Variante: "Lokales Skript",
            "So geht es": "`git clone`, dann `./start.sh`; Konsole auf Port 6988"
          },
          {
            Variante: "Docker Compose",
            "So geht es": "Gesamter Stack oder fertige Container-Images"
          },
          {
            Variante: "Kubernetes",
            "So geht es": "Helm-Chart aus dem Repository"
          },
          {
            Variante: "Desktop-App",
            "So geht es": "DMG oder AppImage selbst bauen"
          },
          {
            Variante: "Website",
            "So geht es": "[vigilsoc.org](https://vigilsoc.org)"
          },
          {
            Variante: "Quellcode",
            "So geht es": "[GitHub](https://github.com/Vigil-SOC/vigil), Apache 2.0"
          },
          {
            Variante: "Datenschutz",
            "So geht es": "[vigilsoc.org/privacy](https://vigilsoc.org/privacy/)"
          }
        ],
        note: "Version [1.4.1](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1) erschien am 18. Dezember 2026. Das Skript braucht ein laufendes Docker, Node.js ab 20 und Git. Die [Deployment-Anleitung](https://vigilsoc.org/docs/deployment/) nennt für eine einzelne VM mindestens 4 CPU-Kerne, 8 GB RAM und 50 GB SSD; ein lokales Modell benötigt zusätzlich eigenen Speicher."
      },
      setup: {
        id: "setup-guide",
        title: "So richten Sie Vigil SOC ein",
        content: [
          "**Starten Sie mit dem Skript aus dem [README](https://github.com/Vigil-SOC/vigil#readme) und wählen Sie danach in der Konsole einen Modellanbieter.**"
        ],
        numberedItems: [
          "Docker (laufend), Node.js ab 20 und Git installieren.",
          "`git clone https://github.com/Vigil-SOC/vigil.git` ausführen, dann `cd vigil` und `./start.sh`.",
          "http://localhost:6988 öffnen und das Administratorkonto mit dem Einrichtungscode aus dem Terminal anlegen.",
          "Unter Settings, AI models, Providers & Keys einen Anbieter wählen.",
          "Unter Settings, Integrations nur die nötigen Anbindungen aktivieren und die Spalte Health prüfen.",
          "Mit `./start.sh -d` läuft zusätzlich der Hintergrunddienst, der Alarme abfragt und sortiert."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        content: [
          "**Planen Sie einen kleinen Server ein, dazu Speicher für ein lokales Modell, falls Sie eines nutzen.**"
        ],
        items: [
          "**Einzelne VM:** Die [Deployment-Anleitung](https://vigilsoc.org/docs/deployment/) nennt mindestens 4 CPU-Kerne, 8 GB RAM und 50 GB SSD und bezeichnet die Werte als allgemeine Betreiberhinweise.",
          "**Produktion:** Dieselbe Anleitung empfiehlt 8 Kerne, 16 GB RAM und 100 GB SSD.",
          "**Windows-Laptop mit 8 GB:** Das [README](https://github.com/Vigil-SOC/vigil#readme) rät zu 6 GB Speicherlimit für WSL2 und einem kleinen Modell wie `qwen2.5:1.5b`, etwa 1 GB."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Ollama läuft ohne API-Schlüssel, auch ein AMD-Lemonade-Server wird unterstützt.**"
        ],
        items: [
          "**Ollama:** `start.sh` startet ein installiertes Ollama auf dem Host; Sie wählen es unter Providers & Keys.",
          "**Tool Calling:** Die [Gateway-Hinweise](https://vigilsoc.org/docs/bifrost/) nennen es bei Ollama modellabhängig und führen Llama 3.1 oder neuer und Mistral an.",
          "**Lemonade (AMD):** über die Vorlage unter Add provider hinzufügen ([README](https://github.com/Vigil-SOC/vigil#readme)).",
          "**Ohne Anbieterschlüssel:** `scripts/local_model.sh` stellt ein kleines lokales Modell bereit und zeigt dessen ID ([README](https://github.com/Vigil-SOC/vigil#readme))."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        content: [
          "**Alle Punkte sind Angaben des Projekts.**"
        ],
        items: [
          "**Workflows als Text.** Ein Workflow ist eine Markdown-Datei mit kurzem Kopfteil; Phasen lassen sich so markieren, dass sie auf eine Freigabe warten.",
          "**Anbindungen über MCP.** Konnektoren erreichen SIEM, EDR, Cloud, Identität, Threat Intelligence und Ticketsysteme. Jeder bleibt aus, bis Sie ihn hinzufügen.",
          "**Gedächtnis.** Jeder Lauf hält Beobachtungen und Schlüsse fest, spätere Läufe können darauf zurückgreifen.",
          "**Ohne Oberfläche.** Vigil bietet einen eigenen MCP-Server und einen Client für Claude Code.",
          "**Unbeaufsichtigte Überwachung.** Ein optionaler Daemon fragt Alarme ab und sortiert sie; er startet nur auf Ihren Wunsch."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        content: [
          "**Die Beispiele stammen von den Seiten des Projekts und sind kein Testergebnis.**"
        ],
        items: [
          "**Alarm-Triage:** Bei laufendem Dienst erhalten neue Funde ein Urteil, einen Konfidenzwert und Kontext.",
          "**Aus dem Chat starten:** zum Beispiel \"Run incident response on finding f-20260215-abc123\".",
          "**Eigene Workflows:** eine `WORKFLOW.md`-Datei mit Phasen; `approval_required: true` hält eine Phase für einen Menschen an.",
          "**Threat Hunting:** Die [Startseite](https://vigilsoc.org) beschreibt Suchen auf Basis von Bedrohungsmeldungen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut [Datenschutzerklärung](https://vigilsoc.org/privacy/), gültig ab 15. November 2026, kontaktiert die Software weder das Vigil-Projekt noch DeepTempo und enthält weder Analyse noch Update-Prüfungen.** Laut Projekt bleiben Funde, Fälle und Protokolleinträge in der von Ihnen betriebenen Datenbank.",
          "Daten verlassen Ihr Netzwerk über das, was Sie einrichten: Ein Cloud-Modell erhält die Prompts und den Kontext der Agenten, jede aktivierte Anbindung ihre Anfragen. Für eine rein lokale Verarbeitung wählen Sie ein lokales Modell und prüfen jeden Konnektor. Das Projekt dokumentiert auch eine Installation für Standorte ohne Internetzugang."
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Projekts, kein Prüfergebnis. Die [Nutzungsbedingungen](https://vigilsoc.org/terms/) stellen die Software ohne Gewähr bereit und weisen darauf hin, dass Modellausgaben falsch sein können und von qualifizierten Personen geprüft werden müssen."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Keinen Anbieter wählen.** Chat und Läufe verweigern den Dienst, bis Sie einen gewählt haben.",
          "**Die Konsole über die IP mit http öffnen.** Die Anmelde-Cookies sind standardmäßig sicher, die Anmeldung schlägt fehl; nutzen Sie `localhost` oder HTTPS ([README](https://github.com/Vigil-SOC/vigil#readme)).",
          "**Zum Beenden `./shutdown_all.sh -d --full` nutzen.** Das löscht die Datenvolumes dauerhaft; `-d` allein behält die Daten.",
          "**Sich auf eine ungeprüfte Anbindung verlassen.** Laut README liefen manche nie gegen eine Live-Instanz.",
          "**Unter WSL2 nach /mnt/c klonen.** Das README rät zum Linux-Home-Verzeichnis."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Teams mit vorhandenem SIEM oder EDR**, die auf eigener Infrastruktur Unterstützung bei der Warteschlange suchen.",
          "**Personen mit Container-Erfahrung**, die Datenbank, Secrets und Backups sauber betreiben können.",
          "**Labore und Lernende**, die den Aufbau von Sicherheitsagenten nachvollziehen wollen und dafür Testdaten nutzen, die sie verarbeiten dürfen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativen",
        itemHeadings: true,
        columns: [
          "App",
          "Plattformen",
          "Lizenz",
          "Unterschied"
        ],
        rows: [
          {
            App: "[Agent Zero](/de/power-local-llm/agent-zero-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "MIT",
            Unterschied: "Allgemeiner autonomer Agent mit Code-Fähigkeit"
          },
          {
            App: "[Frona](/de/power-local-llm/frona-review)",
            Plattformen: "Linux-Server, Mac",
            Lizenz: "BSL 1.1",
            Unterschied: "Persönlicher Assistent mit Agenten in Sandboxes"
          },
          {
            App: "[IntentKit](/de/power-local-llm/intentkit-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "MIT",
            Unterschied: "Baut Teams zusammenarbeitender Agenten"
          }
        ],
        note: "Das sind allgemeine Agentenplattformen aus derselben Verzeichniskategorie, keine SOC-Produkte. Lizenz und Plattformen stehen auf der jeweiligen Seite."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ersetzt Vigil ein SIEM?",
            a: "Nein. Laut README arbeitet es mit Funden aus Ihren vorhandenen Werkzeugen und speichert keine Roh-Telemetrie."
          },
          {
            q: "Liefert Vigil Erkennungsregeln mit?",
            a: "Nein. Community-Sammlungen wie Sigma oder Splunk ESCU werden getrennt geladen, für Suche und Abdeckungsanalyse indiziert und nicht von Vigil ausgeführt."
          },
          {
            q: "Brauche ich das Modell LogLM von DeepTempo?",
            a: "Nein. Das Projekt beschreibt es als optionale Erkennungsschicht, die wie jede andere Anbindung angeschlossen wird."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Vigil ist ein ambitionierter, aktiv entwickelter und freizügig lizenzierter Weg, KI-Agenten an eine selbst gehostete Sicherheitswarteschlange zu setzen. Dafür fallen echter Betriebsaufwand, die Modellwahl und die Prüfung der Konnektoren an. Testen Sie zuerst mit Testdaten und betrachten Sie Schlussfolgerungen und Eindämmungsvorschläge nicht als geprüft."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Vigil-Startseite](https://vigilsoc.org), gelesen am 1. Januar 2027.",
          "[README auf GitHub](https://github.com/Vigil-SOC/vigil#readme): Einrichtung, Grenzen, Anbindungen und Lizenz.",
          "[Release 1.4.1](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1), 18. Dezember 2026.",
          "[Datenschutzerklärung](https://vigilsoc.org/privacy/) und [Nutzungsbedingungen](https://vigilsoc.org/terms/).",
          "[Deployment-Anleitung](https://vigilsoc.org/docs/deployment/) und [Gateway-Hinweise](https://vigilsoc.org/docs/bifrost/).",
          "[Datenschutzhinweis von DeepTempo](https://www.deeptempo.ai/privacy-policy): das Unternehmen hinter dem Namen."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Agent Zero Review](/de/power-local-llm/agent-zero-review): ein lokaler Allzweck-Agent.",
          "[Frona Review](/de/power-local-llm/frona-review): Agenten in Sandboxes auf dem eigenen Server.",
          "[IntentKit Review](/de/power-local-llm/intentkit-review): Agententeams zum Selbsthosten.",
          "[Verzeichnis lokaler LLM-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "Vigil SOC Reseña: agentes de IA para la seguridad",
    seoTitle: "Vigil SOC Reseña: agentes de IA para la seguridad",
    intro: "[Vigil SOC](https://vigilsoc.org) es una plataforma de código abierto y autoalojada en la que agentes de IA clasifican, investigan y buscan amenazas en los hallazgos de seguridad, y las personas aprueban las acciones. Se publica bajo Apache 2.0, la mantienen DeepTempo.AI y colaboradores, y usa un modelo local o un proveedor en la nube. Los datos proceden del sitio oficial y del repositorio a 1 de enero de 2027.",
    metaDescription: "Reseña de Vigil SOC: agentes de IA autoalojados que clasifican e investigan alertas de seguridad, Apache 2.0, con Ollama local y aprobaciones.",
    twitterDescription: "Agentes de IA autoalojados y Apache 2.0 para tus alertas de seguridad, con Ollama local y aprobación de acciones.",
    audience: "Analistas y equipos SOC pequeños que quieren saber qué hace Vigil, qué necesita y qué sale de su red.",
    readTime: "6 min de lectura",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Vigil SOC análisis",
    targetKeywords: [
      "vigil soc análisis",
      "vigil soc",
      "soc con ia de código abierto",
      "soc ia autoalojado",
      "vigil soc ollama",
      "instalar vigil soc"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "RAM"
    ],
    leadAnswerBlock: "**Vigil SOC es un centro de operaciones de seguridad con IA, gratuito y Apache 2.0, que ejecutas tú: los agentes clasifican e investigan hallazgos y un modelo Ollama local funciona sin clave de API.** Las respuestas se proponen como solicitudes de aprobación y, según el proyecto, tú fijas hasta dónde llega la autonomía.",
    quickAnswerTop: {
      es: {
        question: "¿Puede Vigil SOC funcionar con un modelo local?",
        answer: "Sí, según el proyecto: un modelo local de Ollama funciona sin clave de API y Vigil no fija ninguno por defecto, así que eliges tú el proveedor. También admite proveedores en la nube como Anthropic, OpenAI y Google Vertex.",
        bullets: [
          "Gratis bajo Apache 2.0, sin clave de licencia ni registro.",
          "La versión 1.4.1 salió el 18 de diciembre de 2026; el último cambio de código es del 1 de enero de 2027.",
          "La instalación requiere Docker, Node.js 20 o superior y Git."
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
        label: "¿Qué es Vigil SOC?",
        anchor: "what-is-vigil-soc"
      },
      {
        label: "Cómo obtenerlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Vigil SOC",
        anchor: "setup-guide"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-model-support"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Alternativas",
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
            text: "Vigil SOC es una consola de código abierto y autoalojada en la que agentes de IA trabajan hallazgos de seguridad y una persona aprueba las acciones."
          },
          {
            type: "plain-terms",
            text: "No recoge tus registros por sí mismo: se conecta a las herramientas de seguridad que ya usas y ayuda a investigar lo que informan."
          }
        ],
        items: [
          "Uso: clasificación, investigación, caza de amenazas e informes sobre hallazgos de herramientas existentes.",
          "Responsable: el proyecto Vigil, mantenido por DeepTempo.AI y colaboradores.",
          "Esfuerzo: instalación de desarrollador desde un clon de Git, no un instalador de un clic.",
          "Madurez: el proyecto declara disponible de forma general la serie 1.x.",
          "No es un SIEM ni un paquete de reglas y, según el README, no responde de forma autónoma."
        ],
        callouts: [
          {
            type: "note",
            text: "Leído el 1 de enero de 2027: sitio oficial, documentación y repositorio de GitHub. PromptQuorum no ha instalado, ejecutado ni auditado Vigil."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Vigil SOC",
        content: "**Revisa las integraciones que necesitas y el ajuste de autonomía antes de conectar Vigil a algo que pueda actuar sobre tus sistemas.**",
        items: [
          "Integraciones sin probar: el [README](https://github.com/Vigil-SOC/vigil#readme) dice que algunas nunca se han ejecutado contra una instancia real porque el proyecto no tiene una gratuita para probar. La columna Health de los ajustes muestra qué funciona en tu despliegue.",
          "Sin modelo por defecto: según el README, el chat y las ejecuciones se niegan a arrancar hasta que elijas proveedor. Las [notas de la pasarela](https://vigilsoc.org/docs/bifrost/) indican que las llamadas a herramientas con Ollama dependen del modelo.",
          "Plataformas: el script está pensado para Linux y macOS. En Windows se usa WSL2, que según el README aún no se ha probado en un equipo Windows.",
          "App de escritorio: la compilas tú desde el código; el README advierte que las compilaciones locales no están notarizadas y macOS puede decir que la app está dañada.",
          "Acciones: el README dice que ninguna puntuación de confianza aprueba una acción sola, mientras la [portada](https://vigilsoc.org) indica que las acciones esperan a una persona salvo que tu ajuste de autonomía permita actuar a la ejecución. Lee ese ajuste antes de conectar herramientas de contención.",
          "Alternativas: ninguna de las herramientas de agentes de abajo es una plataforma SOC. Si no necesitas hallazgos ni casos, un agente general como [Agent Zero](/es/power-local-llm/agent-zero-review) es algo más pequeño de mantener."
        ]
      },
      overview: {
        id: "what-is-vigil-soc",
        title: "¿Qué es Vigil SOC?",
        content: [
          "**Vigil SOC reúne una consola web, una capa de agentes y conectores para el trabajo de operaciones de seguridad.** Hay agentes especializados en clasificación, investigación, correlación, caza de amenazas, análisis forense e informes.",
          "El proyecto atribuye su enfoque a la experiencia de sus fundadores con StackStorm. DeepTempo lo patrocina y vende soporte como Vigil Assured; su modelo de detección LogLM es opcional."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtenerlo",
        content: [
          "**Clona el repositorio, ejecuta el script de arranque y crea la cuenta de administrador en el navegador.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Script local",
            "Cómo obtenerlo": "`git clone` y `./start.sh`; consola en el puerto 6988"
          },
          {
            "Opción": "Docker Compose",
            "Cómo obtenerlo": "Pila completa o imágenes publicadas"
          },
          {
            "Opción": "Kubernetes",
            "Cómo obtenerlo": "Chart de Helm del repositorio"
          },
          {
            "Opción": "App de escritorio",
            "Cómo obtenerlo": "Compila tú el DMG o AppImage"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[vigilsoc.org](https://vigilsoc.org)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/Vigil-SOC/vigil), Apache 2.0"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[vigilsoc.org/privacy](https://vigilsoc.org/privacy/)"
          }
        ],
        note: "La versión [1.4.1](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1) se publicó el 18 de diciembre de 2026. El script necesita Docker en marcha, Node.js 20+ y Git. La [guía de despliegue](https://vigilsoc.org/docs/deployment/) sugiere al menos 4 núcleos, 8 GB de RAM y 50 GB de SSD para una sola máquina virtual; un modelo local necesita memoria adicional."
      },
      setup: {
        id: "setup-guide",
        title: "Cómo instalar Vigil SOC",
        content: [
          "**Empieza con el script del [README](https://github.com/Vigil-SOC/vigil#readme) y elige después un proveedor de modelos en la consola.**"
        ],
        numberedItems: [
          "Instala Docker (en marcha), Node.js 20 o superior y Git.",
          "Ejecuta `git clone https://github.com/Vigil-SOC/vigil.git`, luego `cd vigil` y `./start.sh`.",
          "Abre http://localhost:6988 y crea la cuenta de administrador con el código que muestra la terminal.",
          "Elige un proveedor en Settings, AI models, Providers & Keys.",
          "Activa solo las integraciones necesarias en Settings, Integrations y revisa la columna Health.",
          "Usa `./start.sh -d` para añadir el demonio que recoge y clasifica alertas."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Cuenta con un servidor pequeño y, si usas un modelo local, con memoria para él.**"
        ],
        items: [
          "**Una sola VM:** la [guía de despliegue](https://vigilsoc.org/docs/deployment/) indica como mínimo 4 núcleos, 8 GB de RAM y 50 GB de SSD, y las presenta como orientación general.",
          "**Producción:** la misma guía propone 8 núcleos, 16 GB de RAM y 100 GB de SSD.",
          "**Portátil Windows de 8 GB:** el [README](https://github.com/Vigil-SOC/vigil#readme) aconseja limitar WSL2 a 6 GB y un modelo pequeño como `qwen2.5:1.5b`, de cerca de 1 GB."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Compatibilidad con modelos locales",
        content: [
          "**Ollama funciona sin clave de API y también se admite un servidor AMD Lemonade.**"
        ],
        items: [
          "**Ollama:** `start.sh` arranca un Ollama instalado en el equipo; se elige en Providers & Keys.",
          "**Llamada a herramientas:** las [notas de la pasarela](https://vigilsoc.org/docs/bifrost/) dicen que con Ollama depende del modelo y citan Llama 3.1 o posterior y Mistral.",
          "**Lemonade (AMD):** se añade con el ajuste de Add provider ([README](https://github.com/Vigil-SOC/vigil#readme)).",
          "**Sin clave de proveedor:** `scripts/local_model.sh` sirve un modelo local pequeño y muestra su ID ([README](https://github.com/Vigil-SOC/vigil#readme))."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Cada punto es la descripción del propio proyecto.**"
        ],
        items: [
          "**Flujos como texto.** Un flujo es un archivo Markdown con una cabecera breve; una fase puede marcarse para esperar aprobación.",
          "**Integraciones por MCP.** Los conectores llegan a SIEM, EDR, nube, identidad, inteligencia de amenazas y tickets. Cada uno está apagado hasta que lo añades.",
          "**Memoria.** Cada ejecución registra lo que vio y concluyó, y las siguientes pueden recordarlo.",
          "**Uso sin interfaz.** Vigil ofrece su propio servidor MCP y un cliente para Claude Code.",
          "**Vigilancia desatendida.** Un daemon opcional consulta alertas y las clasifica; solo arranca si lo pides."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        content: [
          "**Proceden de las páginas del proyecto y no son resultados de una prueba.**"
        ],
        items: [
          "**Clasificación de alertas:** con el demonio activo, cada hallazgo nuevo recibe un veredicto, una puntuación de confianza y contexto.",
          "**Desde el chat:** por ejemplo \"Run incident response on finding f-20260215-abc123\".",
          "**Flujos propios:** un archivo `WORKFLOW.md` con fases; `approval_required: true` retiene una fase hasta que alguien la apruebe.",
          "**Búsqueda de amenazas:** la [página principal](https://vigilsoc.org) describe búsquedas a partir de avisos de inteligencia."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**La [política de privacidad](https://vigilsoc.org/privacy/), vigente desde el 15 de noviembre de 2026, dice que el software no contacta ni con el proyecto Vigil ni con DeepTempo y no lleva analítica ni comprobaciones de actualización.** Según el proyecto, los hallazgos, casos y registros de auditoría quedan en tu base de datos.",
          "Los datos sí salen de tu red por lo que configures: un modelo en la nube recibe los prompts y el contexto de los agentes, y cada integración activa recibe sus peticiones. Para procesar solo en local, elige un modelo local y revisa cada conector. El proyecto documenta también una instalación para sitios sin salida a internet."
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del proyecto, no el resultado de una auditoría. Los [términos](https://vigilsoc.org/terms/) ofrecen el software tal cual y advierten que la salida de un modelo puede ser errónea y debe revisarla una persona cualificada."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**No elegir proveedor.** El chat y las ejecuciones se niegan hasta que elijas uno.",
          "**Abrir la consola por IP con http.** Las cookies de sesión son seguras por defecto y el acceso falla; usa `localhost` o HTTPS ([README](https://github.com/Vigil-SOC/vigil#readme)).",
          "**Parar con `./shutdown_all.sh -d --full`.** Borra para siempre los volúmenes de datos; `-d` solo los conserva.",
          "**Confiar en una integración sin comprobar.** Según el README, algunas nunca se han ejecutado contra una instancia real.",
          "**Clonar en /mnt/c con WSL2.** El README aconseja la carpeta personal de Linux."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Equipos que ya tienen un SIEM o EDR** y quieren ayuda de agentes con la cola en su propia infraestructura.",
          "**Quien sabe operar contenedores** y mantener base de datos, secretos y copias de seguridad.",
          "**Laboratorios y estudiantes** que quieran ver cómo se conectan agentes de seguridad, con datos de prueba que estén autorizados a tratar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Agent Zero](/es/power-local-llm/agent-zero-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "MIT",
            "Diferencia clave": "Agente autónomo general que escribe código"
          },
          {
            App: "[Frona](/es/power-local-llm/frona-review)",
            Plataformas: "Servidor Linux, Mac",
            Licencia: "BSL 1.1",
            "Diferencia clave": "Asistente personal con agentes en sandbox"
          },
          {
            App: "[IntentKit](/es/power-local-llm/intentkit-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "MIT",
            "Diferencia clave": "Crea equipos de agentes que cooperan"
          }
        ],
        note: "Son plataformas de agentes generales de la misma categoría del directorio, no productos SOC. Comprueba licencia y plataformas en cada página."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Sustituye Vigil a un SIEM?",
            a: "No. Según el README trabaja con hallazgos de tus herramientas y no ingiere ni conserva telemetría en bruto."
          },
          {
            q: "¿Incluye reglas de detección?",
            a: "No. Colecciones como Sigma o Splunk ESCU se descargan aparte y se indexan para búsqueda y cobertura; Vigil no las ejecuta."
          },
          {
            q: "¿Necesito el modelo LogLM de DeepTempo?",
            a: "No. El proyecto lo describe como una capa de detección opcional que se conecta como cualquier integración."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Vigil es una forma ambiciosa, en desarrollo activo y con licencia permisiva de poner agentes de IA sobre una cola de seguridad que alojas tú. A cambio exige trabajo de operación, elegir modelo y confirmar cómo se comportan los conectores en tu entorno. Empieza con datos de prueba y no des por verificadas sus conclusiones ni sus propuestas de contención."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Página principal de Vigil](https://vigilsoc.org), consultada el 1 de enero de 2027.",
          "[README en GitHub](https://github.com/Vigil-SOC/vigil#readme): instalación, límites, integraciones y licencia.",
          "[Versión 1.4.1](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1), 18 de diciembre de 2026.",
          "[Política de privacidad](https://vigilsoc.org/privacy/) y [términos de uso](https://vigilsoc.org/terms/).",
          "[Guía de despliegue](https://vigilsoc.org/docs/deployment/) y [notas de la pasarela](https://vigilsoc.org/docs/bifrost/).",
          "[Aviso de privacidad de DeepTempo](https://www.deeptempo.ai/privacy-policy): la empresa detrás del nombre."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de Agent Zero](/es/power-local-llm/agent-zero-review): un agente local de uso general.",
          "[Análisis de Frona](/es/power-local-llm/frona-review): agentes en sandbox en tu servidor.",
          "[Análisis de IntentKit](/es/power-local-llm/intentkit-review): equipos de agentes autoalojados.",
          "[Directorio de software LLM local](/es/directory): el catálogo completo de herramientas de IA local."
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
    title: "Vigil SOC Avis : des agents IA pour votre sécurité",
    seoTitle: "Vigil SOC Avis : des agents IA pour votre sécurité",
    intro: "[Vigil SOC](https://vigilsoc.org) est une plateforme open source à héberger soi-même : des agents IA trient, analysent et traquent les alertes de sécurité, et des personnes valident les actions. Publiée sous Apache 2.0, maintenue par DeepTempo.AI et des soutiens, elle utilise un modèle local ou un fournisseur cloud. Les informations viennent du site officiel et du dépôt au 1er janvier 2027.",
    metaDescription: "Avis Vigil SOC : des agents IA auto-hébergés trient et analysent les alertes de sécurité, sous Apache 2.0, avec Ollama local et validations.",
    twitterDescription: "Des agents IA auto-hébergés sous Apache 2.0 pour vos alertes de sécurité, avec Ollama local et validation des actions.",
    audience: "Analystes et petites équipes SOC qui veulent savoir ce que fait Vigil, ce qu’il exige et ce qui quitte leur réseau.",
    readTime: "6 min de lecture",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Vigil SOC avis",
    targetKeywords: [
      "vigil soc avis",
      "vigil soc",
      "soc ia open source",
      "soc ia auto-hébergé",
      "vigil soc ollama",
      "installer vigil soc"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "RAM"
    ],
    leadAnswerBlock: "**Vigil SOC est un centre d’opérations de sécurité IA gratuit, sous Apache 2.0, que vous exploitez vous-même : des agents trient et analysent les alertes, et un modèle Ollama local fonctionne sans clé d’API.** Les réponses sont proposées comme demandes de validation et, selon le projet, vous fixez le degré d’autonomie.",
    quickAnswerTop: {
      fr: {
        question: "Vigil SOC fonctionne-t-il avec un modèle local ?",
        answer: "Oui, selon le projet : un modèle Ollama local fonctionne sans clé d’API, et Vigil n’impose aucun modèle par défaut, c’est à vous de choisir le fournisseur. Des fournisseurs cloud comme Anthropic, OpenAI et Google Vertex sont aussi pris en charge.",
        bullets: [
          "Gratuit sous Apache 2.0, sans clé de licence ni inscription.",
          "La version 1.4.1 est sortie le 18 décembre 2026 ; la dernière modification du code date du 1er janvier 2027.",
          "L’installation demande Docker, Node.js 20 ou plus récent et Git."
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
        label: "Qu’est-ce que Vigil SOC ?",
        anchor: "what-is-vigil-soc"
      },
      {
        label: "Se le procurer",
        anchor: "get-it"
      },
      {
        label: "Installer Vigil SOC",
        anchor: "setup-guide"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-model-support"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "Pour qui",
        anchor: "who-should-use"
      },
      {
        label: "Alternatives",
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
            text: "Vigil SOC est une console open source auto-hébergée où des agents IA traitent des signalements de sécurité et où un humain approuve les actions."
          },
          {
            type: "plain-terms",
            text: "Elle ne collecte pas vos journaux : elle se connecte aux outils de sécurité que vous utilisez déjà et aide à examiner ce qu’ils remontent."
          }
        ],
        items: [
          "Rôle : tri, investigation, chasse aux menaces et rapports sur les signalements d’outils existants.",
          "Éditeur : le projet Vigil, maintenu par DeepTempo.AI et des soutiens.",
          "Effort : installation de développeur depuis un clone Git, pas un installeur en un clic.",
          "Maturité : le projet déclare la série 1.x disponible pour tous.",
          "Ni SIEM ni pack de règles et, selon le README, pas de réponse autonome."
        ],
        callouts: [
          {
            type: "note",
            text: "Lu le 1er janvier 2027 : site officiel, documentation et dépôt GitHub. PromptQuorum n’a ni installé, ni exécuté, ni audité Vigil."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Vigil SOC",
        content: "**Vérifiez les intégrations dont vous avez besoin et le réglage d’autonomie avant de relier Vigil à un outil capable d’agir sur vos systèmes.**",
        items: [
          "Intégrations non testées : le [README](https://github.com/Vigil-SOC/vigil#readme) indique que certaines n’ont jamais été exécutées sur une instance réelle, faute d’instance gratuite pour les tester. La colonne Health des réglages montre ce qui fonctionne chez vous.",
          "Aucun modèle par défaut : selon le README, le chat et les exécutions refusent de démarrer tant que vous n’avez pas choisi un fournisseur. Les [notes sur la passerelle](https://vigilsoc.org/docs/bifrost/) signalent que l’appel d’outils via Ollama dépend du modèle.",
          "Plateformes : le script vise Linux et macOS. Sous Windows il passe par WSL2, que le README dit ne pas encore avoir testé sur une machine Windows.",
          "Application de bureau : vous la compilez vous-même ; le README précise que ces versions locales ne sont pas notariées et que macOS peut la déclarer endommagée.",
          "Actions : le README affirme qu’aucun score de confiance n’approuve seul une action, tandis que la [page d’accueil](https://vigilsoc.org) dit que les actions attendent un humain sauf si votre réglage d’autonomie permet à l’exécution d’agir. Lisez ce réglage avant de brancher des outils de confinement.",
          "Alternatives : aucun des outils d’agents ci-dessous n’est une plateforme SOC. Sans besoin de signalements ni de dossiers, un agent généraliste comme [Agent Zero](/fr/power-local-llm/agent-zero-review) est plus léger à exploiter."
        ]
      },
      overview: {
        id: "what-is-vigil-soc",
        title: "Qu’est-ce que Vigil SOC ?",
        content: [
          "**Vigil SOC associe une console web, une couche d’agents et des connecteurs pour les opérations de sécurité.** Des agents spécialisés couvrent le tri, l’investigation, la corrélation, la chasse aux menaces, l’analyse forensique et les rapports.",
          "Le projet rattache son approche au travail de ses fondateurs sur StackStorm. DeepTempo le parraine et vend une assistance sous le nom Vigil Assured ; son modèle de détection LogLM est facultatif."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**Clonez le dépôt, lancez le script de démarrage, puis créez le compte administrateur dans le navigateur.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Script local",
            "Comment l’obtenir": "`git clone` puis `./start.sh` ; console sur le port 6988"
          },
          {
            Option: "Docker Compose",
            "Comment l’obtenir": "Pile complète ou images publiées"
          },
          {
            Option: "Kubernetes",
            "Comment l’obtenir": "Chart Helm du dépôt"
          },
          {
            Option: "Application de bureau",
            "Comment l’obtenir": "DMG ou AppImage à compiler soi-même"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[vigilsoc.org](https://vigilsoc.org)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/Vigil-SOC/vigil), Apache 2.0"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[vigilsoc.org/privacy](https://vigilsoc.org/privacy/)"
          }
        ],
        note: "La version [1.4.1](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1) a été publiée le 18 décembre 2026. Le script exige Docker démarré, Node.js 20+ et Git. Le [guide de déploiement](https://vigilsoc.org/docs/deployment/) suggère au moins 4 cœurs, 8 Go de RAM et 50 Go de SSD pour une seule machine virtuelle ; un modèle local demande de la mémoire en plus."
      },
      setup: {
        id: "setup-guide",
        title: "Installer Vigil SOC",
        content: [
          "**Partez du script du [README](https://github.com/Vigil-SOC/vigil#readme), puis choisissez un fournisseur de modèle dans la console.**"
        ],
        numberedItems: [
          "Installez Docker (démarré), Node.js 20 ou plus et Git.",
          "Lancez `git clone https://github.com/Vigil-SOC/vigil.git`, puis `cd vigil` et `./start.sh`.",
          "Ouvrez http://localhost:6988 et créez le compte administrateur avec le code affiché dans le terminal.",
          "Choisissez un fournisseur dans Settings, AI models, Providers & Keys.",
          "Activez uniquement les intégrations nécessaires dans Settings, Integrations et vérifiez la colonne Health.",
          "Lancez `./start.sh -d` pour ajouter le démon qui collecte et trie les alertes."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**Prévoyez un petit serveur, plus la mémoire d’un modèle local si vous en utilisez un.**"
        ],
        items: [
          "**Une seule VM :** le [guide de déploiement](https://vigilsoc.org/docs/deployment/) indique au minimum 4 cœurs, 8 Go de RAM et 50 Go de SSD, et présente ces chiffres comme des conseils généraux.",
          "**Production :** le même guide propose 8 cœurs, 16 Go de RAM et 100 Go de SSD.",
          "**Portable Windows de 8 Go :** le [README](https://github.com/Vigil-SOC/vigil#readme) conseille de limiter WSL2 à 6 Go et un petit modèle comme `qwen2.5:1.5b`, environ 1 Go."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Prise en charge des modèles locaux",
        content: [
          "**Ollama fonctionne sans clé d’API, et un serveur AMD Lemonade est aussi pris en charge.**"
        ],
        items: [
          "**Ollama :** `start.sh` démarre un Ollama installé sur l’hôte ; choisissez-le dans Providers & Keys.",
          "**Appel d’outils :** les [notes sur la passerelle](https://vigilsoc.org/docs/bifrost/) le disent dépendant du modèle avec Ollama et citent Llama 3.1 ou plus récent et Mistral.",
          "**Lemonade (AMD) :** à ajouter avec le préréglage sous Add provider ([README](https://github.com/Vigil-SOC/vigil#readme)).",
          "**Sans clé de fournisseur :** `scripts/local_model.sh` sert un petit modèle local et affiche son identifiant ([README](https://github.com/Vigil-SOC/vigil#readme))."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Chaque point est la description donnée par le projet.**"
        ],
        items: [
          "**Flux en texte.** Un flux est un fichier Markdown avec un court en-tête ; une phase peut être marquée pour attendre une approbation.",
          "**Intégrations par MCP.** Des connecteurs atteignent SIEM, EDR, cloud, identité, renseignement sur les menaces et tickets. Chacun reste désactivé tant que vous ne l’ajoutez pas.",
          "**Mémoire.** Chaque exécution consigne ce qu’elle a vu et conclu, et les suivantes peuvent s’en servir.",
          "**Usage sans interface.** Vigil propose son propre serveur MCP et un client Claude Code.",
          "**Surveillance sans opérateur.** Un démon facultatif interroge les alertes et les trie ; il ne démarre que sur demande."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        content: [
          "**Ils viennent des pages du projet et ne sont pas des résultats de test.**"
        ],
        items: [
          "**Tri des alertes :** avec le démon actif, chaque nouvelle alerte reçoit un verdict, un score de confiance et du contexte.",
          "**Lancer depuis le chat :** par exemple \"Run incident response on finding f-20260215-abc123\".",
          "**Vos propres flux :** un fichier `WORKFLOW.md` avec des phases ; `approval_required: true` retient une phase pour un humain.",
          "**Chasse aux menaces :** la [page d’accueil](https://vigilsoc.org) décrit des recherches lancées depuis des avis de menace."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La [politique de confidentialité](https://vigilsoc.org/privacy/), en vigueur depuis le 15 novembre 2026, indique que le logiciel ne contacte ni le projet Vigil ni DeepTempo et ne comporte ni mesure d’audience ni recherche de mises à jour.** Selon le projet, signalements, dossiers et journal d’audit restent dans votre base de données.",
          "Des données quittent bien votre réseau par ce que vous configurez : un modèle cloud reçoit les prompts et le contexte des agents, et chaque intégration activée reçoit ses requêtes. Pour un traitement uniquement local, choisissez un modèle local et vérifiez chaque connecteur. Le projet documente aussi une installation pour les sites sans accès à Internet."
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations du projet, pas le résultat d’un audit. Les [conditions](https://vigilsoc.org/terms/) fournissent le logiciel en l’état et préviennent que les réponses d’un modèle peuvent être fausses et doivent être relues par une personne qualifiée."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Ne pas choisir de fournisseur.** Le chat et les exécutions refusent tant qu’aucun n’est choisi.",
          "**Ouvrir la console par l’IP en http.** Les cookies de connexion sont sécurisés par défaut, la connexion échoue ; utilisez `localhost` ou HTTPS ([README](https://github.com/Vigil-SOC/vigil#readme)).",
          "**Arrêter avec `./shutdown_all.sh -d --full`.** Cela supprime définitivement les volumes de données ; `-d` seul les conserve.",
          "**Se fier à une intégration non vérifiée.** Selon le README, certaines n’ont jamais tourné face à une instance réelle.",
          "**Cloner sous /mnt/c avec WSL2.** Le README conseille le dossier personnel Linux."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui",
        items: [
          "**Les équipes disposant déjà d’un SIEM ou d’un EDR** qui veulent des agents sur leur file d’alertes, chez elles.",
          "**Les personnes à l’aise avec les conteneurs**, capables de gérer base de données, secrets et sauvegardes.",
          "**Les laboratoires et étudiants** qui veulent comprendre le câblage d’agents de sécurité, avec des données de test qu’ils ont le droit de traiter."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternatives",
        itemHeadings: true,
        columns: [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Agent Zero](/fr/power-local-llm/agent-zero-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "MIT",
            "Différence principale": "Agent autonome généraliste qui écrit du code"
          },
          {
            Application: "[Frona](/fr/power-local-llm/frona-review)",
            Plateformes: "Serveur Linux, Mac",
            Licence: "BSL 1.1",
            "Différence principale": "Assistant personnel avec agents en bac à sable"
          },
          {
            Application: "[IntentKit](/fr/power-local-llm/intentkit-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "MIT",
            "Différence principale": "Compose des équipes d’agents coopérants"
          }
        ],
        note: "Ce sont des plateformes d’agents généralistes de la même catégorie de l’annuaire, pas des produits SOC. Vérifiez licence et plateformes sur chaque page."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Vigil remplace-t-il un SIEM ?",
            a: "Non. Selon le README, il travaille sur les signalements de vos outils et ne collecte ni ne conserve la télémétrie brute."
          },
          {
            q: "Des règles de détection sont-elles fournies ?",
            a: "Non. Des recueils comme Sigma ou Splunk ESCU sont récupérés à part et indexés pour la recherche et la couverture ; Vigil ne les exécute pas."
          },
          {
            q: "Faut-il le modèle LogLM de DeepTempo ?",
            a: "Non. Le projet le présente comme une couche de détection facultative, branchée comme toute autre intégration."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Vigil est une façon ambitieuse, activement développée et sous licence permissive de confier une file de sécurité auto-hébergée à des agents IA. En échange : un vrai travail d’exploitation, un modèle à choisir et des connecteurs dont le comportement réel reste à confirmer. Commencez avec des données de test et ne tenez pour vérifiées ni ses conclusions ni ses propositions de confinement."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Page d’accueil de Vigil](https://vigilsoc.org), consultée le 1er janvier 2027.",
          "[README sur GitHub](https://github.com/Vigil-SOC/vigil#readme) : installation, limites, intégrations et licence.",
          "[Version 1.4.1](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1), 18 décembre 2026.",
          "[Politique de confidentialité](https://vigilsoc.org/privacy/) et [conditions d’utilisation](https://vigilsoc.org/terms/).",
          "[Guide de déploiement](https://vigilsoc.org/docs/deployment/) et [notes sur la passerelle](https://vigilsoc.org/docs/bifrost/).",
          "[Notice de confidentialité de DeepTempo](https://www.deeptempo.ai/privacy-policy) : la société derrière le nom."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Agent Zero](/fr/power-local-llm/agent-zero-review) : un agent local polyvalent.",
          "[Avis sur Frona](/fr/power-local-llm/frona-review) : des agents en bac à sable sur votre serveur.",
          "[Avis sur IntentKit](/fr/power-local-llm/intentkit-review) : des équipes d’agents auto-hébergées.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) : le catalogue complet des outils d’IA locale."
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
    title: "Vigil SOCレビュー：自社で動かすAIセキュリティ運用",
    seoTitle: "Vigil SOCレビュー：自社で動かすAIセキュリティ運用",
    intro: "[Vigil SOC](https://vigilsoc.org)は自己ホストできるオープンソースの基盤で、AIエージェントがセキュリティの検出結果を選別・調査・探索し、操作は人が承認します。Apache 2.0で公開され、DeepTempo.AIと支援者が保守し、ローカルモデルもクラウドも利用できます。内容は2027年1月1日時点の公式サイトとリポジトリに基づきます。",
    metaDescription: "Vigil SOCレビュー。自己ホストのAIエージェントがセキュリティの検出結果を選別・調査。Apache 2.0、ローカルのOllamaと承認手順に対応。",
    twitterDescription: "Apache 2.0の自己ホスト型AIエージェント。ローカルのOllamaに対応し、対応操作は承認制。",
    audience: "Vigilでできること、必要な環境、ネットワーク外に出るデータを知りたいセキュリティ担当者と小規模SOCチーム。",
    readTime: "6分で読める",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Vigil SOCレビュー",
    targetKeywords: [
      "vigil soc レビュー",
      "vigil soc",
      "オープンソース ai soc",
      "自己ホスト ai soc",
      "vigil soc ollama",
      "vigil soc インストール"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "RAM"
    ],
    leadAnswerBlock: "**Vigil SOCは自分で運用できる無料のApache 2.0 AIセキュリティ運用基盤で、エージェントが検出結果を選別・調査し、ローカルのOllamaモデルはAPIキーなしで動きます。** 対応操作は承認依頼として提案され、開発元によれば自律の範囲は利用者が決めます。",
    quickAnswerTop: {
      ja: {
        question: "Vigil SOCはローカルモデルで動きますか？",
        answer: "プロジェクトによれば動きます。ローカルのOllamaモデルはAPIキーなしで使え、既定のモデルは指定されていないため、プロバイダーは自分で選びます。Anthropic、OpenAI、Google Vertexなどのクラウドにも対応します。",
        bullets: [
          "Apache 2.0で無料。ライセンスキーも登録も不要です。",
          "バージョン1.4.1は2026年12月18日公開、最新のコード変更は2027年1月1日です。",
          "導入にはDocker、Node.js 20以上、Gitが必要です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐわかる回答",
        anchor: "quick-answer"
      },
      {
        label: "導入前の確認",
        anchor: "before-you-install"
      },
      {
        label: "Vigil SOCとは",
        anchor: "what-is-vigil-soc"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Vigil SOCのセットアップ手順",
        anchor: "setup-guide"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-model-support"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "よくある間違い",
        anchor: "common-mistakes"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "代替の選択肢",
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
        label: "情報源",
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
            text: "Vigil SOCは、AIエージェントがセキュリティの検出結果を処理し、人が操作を承認する、自己ホスト型のオープンソースコンソールです。"
          },
          {
            type: "plain-terms",
            text: "ログ収集はせず、すでに使っているセキュリティ製品に接続して、そこから届く内容の調査を助けます。"
          }
        ],
        items: [
          "用途：既存ツールの検出結果に対するトリアージ、調査、脅威ハンティング、報告。",
          "提供元：DeepTempo.AIと支援者が保守するVigilプロジェクト。",
          "導入の手間：Gitで取得して構築する開発者向けで、ワンクリックではありません。",
          "成熟度：プロジェクトは1.x系を正式版としています。",
          "SIEMでも検知ルール集でもなく、READMEによれば自律対応もしません。"
        ],
        callouts: [
          {
            type: "note",
            text: "2027年1月1日に公式サイト、ドキュメント、GitHubリポジトリを確認。PromptQuorumはVigilをインストール、実行、セキュリティ検査していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vigil SOCを導入する前に",
        content: "**システムに操作を加えられるツールと接続する前に、必要な連携と自律性の設定を確認してください。**",
        items: [
          "未実行の連携：[README](https://github.com/Vigil-SOC/vigil#readme)には、無料でテストできる環境がないため、一部の連携は稼働中の実環境で一度も実行されていないとあります。設定画面のHealth列で、自分の環境で動くかを確認できます。",
          "既定モデルなし：READMEによると、プロバイダーを選ぶまでチャットも実行も拒否されます。[ゲートウェイの資料](https://vigilsoc.org/docs/bifrost/)では、Ollama経由のツール呼び出しはモデル次第とされています。",
          "対応環境：スクリプトはLinuxとmacOS向けです。WindowsはWSL2経由ですが、READMEによるとWindows実機ではまだ試されていません。",
          "デスクトップ版：ソースから自分でビルドします。READMEによると公証されていないため、macOSが「壊れている」と表示する場合があります。",
          "操作の承認：READMEは信頼度スコアだけで操作が承認されることはないとする一方、[トップページ](https://vigilsoc.org)は、自律性の設定が実行を許していない限り人の承認を待つと説明しています。封じ込めツールをつなぐ前に設定を読んでください。",
          "代替案：以下のエージェントツールはいずれもSOC基盤ではありません。検出結果やケース管理が不要なら、[Agent Zero](/ja/power-local-llm/agent-zero-review)のような汎用エージェントのほうが小規模に運用できます。"
        ]
      },
      overview: {
        id: "what-is-vigil-soc",
        title: "Vigil SOCとは",
        content: [
          "**Vigil SOCは、Webコンソール、エージェント層、コネクターからなるセキュリティ運用向けの基盤です。** トリアージ、調査、相関分析、脅威ハンティング、フォレンジック、報告などを担う専門エージェントがあります。",
          "プロジェクトは、創設者のStackStormでの経験を出発点と説明しています。DeepTempoがスポンサーで、有償サポートVigil Assuredを提供します。同社の検知モデルLogLMは任意です。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**リポジトリを取得して起動スクリプトを実行し、ブラウザーで管理者アカウントを作ります。**"
        ],
        columns: [
          "方法",
          "手順"
        ],
        rows: [
          {
            "方法": "ローカル起動",
            "手順": "`git clone`後に`./start.sh`、画面はポート6988"
          },
          {
            "方法": "Docker Compose",
            "手順": "全構成または公開済みイメージ"
          },
          {
            "方法": "Kubernetes",
            "手順": "リポジトリのHelmチャート"
          },
          {
            "方法": "デスクトップ版",
            "手順": "DMGかAppImageを自分でビルド"
          },
          {
            "方法": "公式サイト",
            "手順": "[vigilsoc.org](https://vigilsoc.org)"
          },
          {
            "方法": "ソースコード",
            "手順": "[GitHub](https://github.com/Vigil-SOC/vigil)、Apache 2.0"
          },
          {
            "方法": "プライバシー",
            "手順": "[vigilsoc.org/privacy](https://vigilsoc.org/privacy/)"
          }
        ],
        note: "[バージョン1.4.1](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1)は2026年12月18日に公開されました。スクリプトには起動中のDocker、Node.js 20以上、Gitが必要です。[デプロイ手順](https://vigilsoc.org/docs/deployment/)は単一VMで最低4コア、RAM 8GB、SSD 50GBを目安としています。ローカルモデルには別途メモリが必要です。"
      },
      setup: {
        id: "setup-guide",
        title: "Vigil SOCのセットアップ手順",
        content: [
          "**[README](https://github.com/Vigil-SOC/vigil#readme)のスクリプトで起動し、コンソールでモデル提供元を選びます。**"
        ],
        numberedItems: [
          "起動中のDocker、Node.js 20以上、Gitを用意します。",
          "`git clone https://github.com/Vigil-SOC/vigil.git`の後、`cd vigil`と`./start.sh`を実行します。",
          "http://localhost:6988を開き、端末に表示されたコードで管理者アカウントを作ります。",
          "Settings、AI models、Providers & Keysで提供元を選びます。",
          "Settings、Integrationsで必要な連携だけを有効にし、Health列を確認します。",
          "アラートを取得して選別する常駐処理も使うなら`./start.sh -d`を使います。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        content: [
          "**小さなサーバーを想定し、ローカルモデルを使うならその分のメモリも必要です。**"
        ],
        items: [
          "**VM1台：**[導入ガイド](https://vigilsoc.org/docs/deployment/)は最低4コア、RAM 8GB、SSD 50GBとし、この値は一般的な目安だとしています。",
          "**本番：** 同じガイドは8コア、RAM 16GB、SSD 100GBを提案しています。",
          "**8GBのWindowsノート：**[README](https://github.com/Vigil-SOC/vigil#readme)はWSL2を6GBに制限し、`qwen2.5:1.5b`（約1GB）など小さなモデルを勧めています。"
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "ローカルモデル対応",
        content: [
          "**OllamaはAPIキー不要で、AMD Lemonadeサーバーにも対応します。**"
        ],
        items: [
          "**Ollama：** `start.sh`がホストのOllamaを起動します。Providers & Keysで選びます。",
          "**ツール呼び出し：**[ゲートウェイの説明](https://vigilsoc.org/docs/bifrost/)はOllamaではモデル次第とし、Llama 3.1以降とMistralを挙げています。",
          "**Lemonade（AMD）：** Add providerのプリセットで追加します（[README](https://github.com/Vigil-SOC/vigil#readme)）。",
          "**提供元キーがない場合：** `scripts/local_model.sh`が小さなローカルモデルを提供し、IDを表示します（[README](https://github.com/Vigil-SOC/vigil#readme)）。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**以下はすべて開発元による説明です。**"
        ],
        items: [
          "**テキストのワークフロー。** 短いヘッダーを持つMarkdownファイルで定義し、段階ごとに承認待ちを指定できます。",
          "**MCP連携。** SIEM、EDR、クラウド、ID管理、脅威情報、チケット管理に接続します。追加するまで各連携は無効です。",
          "**記憶。** 実行ごとに観察と結論を記録し、後の実行が参照できます。",
          "**画面なしの利用。** 独自のMCPサーバーとClaude Code用クライアントがあります。",
          "**常時監視。** 任意のデーモンがアラートを取得してトリアージします。指定した場合のみ起動します。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        content: [
          "**以下は開発元のページに基づく例で、テスト結果ではありません。**"
        ],
        items: [
          "**アラート選別：** 常駐処理が動いていると、新しい検出結果に判定、信頼度、背景情報が付きます。",
          "**チャットから開始：** 例「Run incident response on finding f-20260215-abc123」。",
          "**独自ワークフロー：** 段階を書いた`WORKFLOW.md`。`approval_required: true`で人の承認を待ちます。",
          "**脅威ハンティング：**[公式トップ](https://vigilsoc.org)は脅威情報を起点にした調査を紹介しています。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**2026年11月15日発効の[プライバシーポリシー](https://vigilsoc.org/privacy/)には、ソフトはVigilプロジェクトにもDeepTempoにも通信せず、分析や更新確認もないとあります。** プロジェクトによると、検出結果、ケース、監査記録は自分のデータベースに残ります。",
          "一方、設定した相手にはデータが出ます。クラウドのモデルにはエージェントのプロンプトと文脈が、有効にした連携にはその要求が送られます。ローカルだけで処理するには、ローカルモデルを選び、各コネクターを確認してください。インターネット接続のない拠点向けの導入手順も用意されています。"
        ],
        callouts: [
          {
            type: "note",
            text: "これは開発元の説明であり、監査の結果ではありません。[利用規約](https://vigilsoc.org/terms/)はソフトを現状のまま提供し、モデルの出力は誤る場合があるため有資格者の確認が必要だとしています。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**提供元を選ばない。** 選ぶまでチャットも実行も拒否されます。",
          "**IPアドレスのhttpで開く。** ログインCookieは既定で安全属性付きのため失敗します。`localhost`かHTTPSを使います（[README](https://github.com/Vigil-SOC/vigil#readme)）。",
          "**停止に`./shutdown_all.sh -d --full`を使う。** データ領域が完全に削除されます。`-d`だけなら残ります。",
          "**未確認の連携を頼る。** READMEによると、実環境で一度も動かしていないものがあります。",
          "**WSL2で/mnt/c配下にcloneする。** READMEはLinuxのホームを勧めています。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**SIEMやEDRを運用中で**、自社の基盤でエージェントの支援を受けたいチーム。",
          "**コンテナ運用に慣れ**、データベース、秘密情報、バックアップを管理できる人。",
          "**仕組みを学びたい研究室や学習者**で、取り扱いを許されたテストデータを使う人。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "代替の選択肢",
        itemHeadings: true,
        columns: [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Agent Zero](/ja/power-local-llm/agent-zero-review)",
            "対応環境": "Mac、Windows、Linux",
            "ライセンス": "MIT",
            "主な違い": "コードも書ける汎用の自律エージェント"
          },
          {
            "アプリ": "[Frona](/ja/power-local-llm/frona-review)",
            "対応環境": "Linuxサーバー、Mac",
            "ライセンス": "BSL 1.1",
            "主な違い": "サンドボックス内で動く個人向けアシスタント"
          },
          {
            "アプリ": "[IntentKit](/ja/power-local-llm/intentkit-review)",
            "対応環境": "Mac、Windows、Linux",
            "ライセンス": "MIT",
            "主な違い": "協調するエージェントのチームを構築"
          }
        ],
        note: "いずれもディレクトリの同じ分類にある汎用エージェント基盤で、SOC製品ではありません。ライセンスと対応環境は各ページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "VigilはSIEMの代わりになりますか？",
            a: "いいえ。READMEによると既存ツールの検出結果を扱うもので、生のログは取り込みも保存もしません。"
          },
          {
            q: "検知ルールは付属しますか？",
            a: "いいえ。SigmaやSplunk ESCUなどは別途取得して検索やカバレッジ確認用に索引化するもので、Vigilは実行しません。"
          },
          {
            q: "DeepTempoのLogLMは必須ですか？",
            a: "いいえ。ほかの連携と同じように接続する任意の検知層とされています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Vigilは、自分でホストするセキュリティ対応の列にAIエージェントを配置できる、意欲的で開発が活発な、制約の緩いライセンスの選択肢です。その分、実際の運用作業、モデル選び、連携の動作確認が必要です。まずテストデータで試し、結論や封じ込めの提案は未確認のものとして扱ってください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Vigil公式トップ](https://vigilsoc.org)、2027年1月1日確認。",
          "[GitHubのREADME](https://github.com/Vigil-SOC/vigil#readme)：導入、制限、連携、ライセンス",
          "[リリース1.4.1](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1)（2026年12月18日）",
          "[プライバシーポリシー](https://vigilsoc.org/privacy/)と[利用規約](https://vigilsoc.org/terms/)",
          "[デプロイ手順](https://vigilsoc.org/docs/deployment/)と[ゲートウェイの資料](https://vigilsoc.org/docs/bifrost/)",
          "[DeepTempoのプライバシー通知](https://www.deeptempo.ai/privacy-policy)：社名の確認"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review)：汎用のローカルエージェント",
          "[Fronaレビュー](/ja/power-local-llm/frona-review)：自分のサーバーで動くサンドボックス型エージェント",
          "[IntentKitレビュー](/ja/power-local-llm/intentkit-review)：自己ホスト型のエージェントチーム",
          "[ローカルLLMソフトウェア一覧](/ja/directory)：ローカルAIツールの全カタログ"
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
    title: "Vigil SOC Análise: agentes de IA para a segurança",
    seoTitle: "Vigil SOC Análise: agentes de IA para a segurança",
    intro: "[Vigil SOC](https://vigilsoc.org) é uma plataforma de código aberto e auto-hospedada em que agentes de IA triam, investigam e caçam ameaças em achados de segurança, e pessoas aprovam as ações. É publicada sob Apache 2.0, mantida pela DeepTempo.AI e apoiadores, e usa um modelo local ou um provedor em nuvem. Os dados vêm do site oficial e do repositório em 1º de janeiro de 2027.",
    metaDescription: "Análise do Vigil SOC: agentes de IA auto-hospedados que triam e investigam alertas de segurança, Apache 2.0, com Ollama local e aprovação humana.",
    twitterDescription: "Agentes de IA auto-hospedados e Apache 2.0 para seus alertas de segurança, com Ollama local e aprovação de ações.",
    audience: "Analistas e equipes SOC pequenas que querem saber o que o Vigil faz, o que exige e o que sai da rede.",
    readTime: "6 min de leitura",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Vigil SOC análise",
    targetKeywords: [
      "vigil soc análise",
      "vigil soc",
      "soc com ia open source",
      "soc ia auto-hospedado",
      "vigil soc ollama",
      "instalar vigil soc"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "RAM"
    ],
    leadAnswerBlock: "**O Vigil SOC é um centro de operações de segurança com IA, gratuito e Apache 2.0, que você mesmo executa: agentes triam e investigam achados, e um modelo Ollama local funciona sem chave de API.** As respostas são propostas como pedidos de aprovação e, segundo o projeto, você define até onde vai a autonomia.",
    quickAnswerTop: {
      pt: {
        question: "O Vigil SOC funciona com um modelo local?",
        answer: "Sim, segundo o projeto: um modelo local do Ollama funciona sem chave de API, e o Vigil não define nenhum como padrão, então você escolhe o provedor. Provedores na nuvem como Anthropic, OpenAI e Google Vertex também são aceitos.",
        bullets: [
          "Gratuito sob Apache 2.0, sem chave de licença nem cadastro.",
          "A versão 1.4.1 saiu em 18 de dezembro de 2026; a última mudança no código é de 1º de janeiro de 2027.",
          "A instalação exige Docker, Node.js 20 ou mais novo e Git."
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
        label: "O que é o Vigil SOC?",
        anchor: "what-is-vigil-soc"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Vigil SOC",
        anchor: "setup-guide"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-model-support"
      },
      {
        label: "Principais recursos",
        anchor: "key-features"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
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
        label: "Alternativas",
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
        label: "Leia também",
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
            text: "O Vigil SOC é um console de código aberto e auto-hospedado em que agentes de IA trabalham achados de segurança e uma pessoa aprova as ações."
          },
          {
            type: "plain-terms",
            text: "Ele não coleta seus logs: conecta-se às ferramentas de segurança que você já usa e ajuda a investigar o que elas reportam."
          }
        ],
        items: [
          "Função: triagem, investigação, caça a ameaças e relatórios sobre achados de ferramentas existentes.",
          "Responsável: o projeto Vigil, mantido pela DeepTempo.AI e apoiadores.",
          "Esforço: instalação de desenvolvedor a partir de um clone Git, sem instalador de um clique.",
          "Maturidade: o projeto declara a série 1.x disponível de forma geral.",
          "Não é SIEM nem pacote de regras e, segundo o README, não responde de forma autônoma."
        ],
        callouts: [
          {
            type: "note",
            text: "Lido em 1º de janeiro de 2027: site oficial, documentação e repositório no GitHub. A PromptQuorum não instalou, executou nem auditou o Vigil."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Vigil SOC",
        content: "**Confira as integrações de que você precisa e a configuração de autonomia antes de ligar o Vigil a algo capaz de agir nos seus sistemas.**",
        items: [
          "Integrações não testadas: o [README](https://github.com/Vigil-SOC/vigil#readme) diz que algumas nunca foram executadas contra uma instância real porque o projeto não tem uma gratuita para testar. A coluna Health nas configurações mostra o que funciona na sua instalação.",
          "Sem modelo padrão: segundo o README, o chat e as execuções se recusam a rodar até você escolher um provedor. As [notas do gateway](https://vigilsoc.org/docs/bifrost/) marcam o uso de ferramentas via Ollama como dependente do modelo.",
          "Plataformas: o script é voltado para Linux e macOS. No Windows usa-se o WSL2, que o README diz ainda não ter testado em uma máquina Windows.",
          "App de desktop: você compila a partir do código; o README avisa que essas compilações não são notarizadas e o macOS pode dizer que o app está danificado.",
          "Ações: o README afirma que nenhuma pontuação de confiança aprova uma ação sozinha, enquanto a [página inicial](https://vigilsoc.org) diz que as ações esperam uma pessoa a menos que sua configuração de autonomia deixe a execução agir. Leia essa configuração antes de conectar ferramentas de contenção.",
          "Alternativas: nenhuma das ferramentas de agentes abaixo é uma plataforma de SOC. Se você não precisa de achados e casos, um agente geral como o [Agent Zero](/pt/power-local-llm/agent-zero-review) é algo menor para manter."
        ]
      },
      overview: {
        id: "what-is-vigil-soc",
        title: "O que é o Vigil SOC?",
        content: [
          "**O Vigil SOC reúne um console web, uma camada de agentes e conectores para o trabalho de operações de segurança.** Agentes especializados cobrem triagem, investigação, correlação, caça a ameaças, forense e relatórios.",
          "O projeto atribui sua abordagem ao trabalho dos fundadores no StackStorm. A DeepTempo patrocina e vende suporte como Vigil Assured; o modelo de detecção dela, o LogLM, é opcional."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Clone o repositório, rode o script de início e crie a conta de administrador no navegador.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Script local",
            "Como obter": "`git clone` e `./start.sh`; console na porta 6988"
          },
          {
            "Opção": "Docker Compose",
            "Como obter": "Pilha completa ou imagens publicadas"
          },
          {
            "Opção": "Kubernetes",
            "Como obter": "Chart Helm do repositório"
          },
          {
            "Opção": "App de desktop",
            "Como obter": "Compile você o DMG ou AppImage"
          },
          {
            "Opção": "Site",
            "Como obter": "[vigilsoc.org](https://vigilsoc.org)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/Vigil-SOC/vigil), Apache 2.0"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[vigilsoc.org/privacy](https://vigilsoc.org/privacy/)"
          }
        ],
        note: "A versão [1.4.1](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1) foi publicada em 18 de dezembro de 2026. O script precisa do Docker em execução, Node.js 20+ e Git. O [guia de implantação](https://vigilsoc.org/docs/deployment/) sugere ao menos 4 núcleos, 8 GB de RAM e 50 GB de SSD para uma única máquina virtual; um modelo local pede memória extra."
      },
      setup: {
        id: "setup-guide",
        title: "Como instalar o Vigil SOC",
        content: [
          "**Comece pelo script do [README](https://github.com/Vigil-SOC/vigil#readme) e depois escolha um provedor de modelos no console.**"
        ],
        numberedItems: [
          "Instale o Docker (em execução), Node.js 20 ou superior e Git.",
          "Execute `git clone https://github.com/Vigil-SOC/vigil.git`, depois `cd vigil` e `./start.sh`.",
          "Abra http://localhost:6988 e crie a conta de administrador com o código mostrado no terminal.",
          "Escolha um provedor em Settings, AI models, Providers & Keys.",
          "Ative só as integrações necessárias em Settings, Integrations e confira a coluna Health.",
          "Use `./start.sh -d` para incluir o daemon que coleta e tria alertas."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**Planeje um servidor pequeno e, se usar um modelo local, memória para ele.**"
        ],
        items: [
          "**Uma única VM:** o [guia de implantação](https://vigilsoc.org/docs/deployment/) indica no mínimo 4 núcleos, 8 GB de RAM e 50 GB de SSD e apresenta os valores como orientação geral.",
          "**Produção:** o mesmo guia sugere 8 núcleos, 16 GB de RAM e 100 GB de SSD.",
          "**Notebook Windows com 8 GB:** o [README](https://github.com/Vigil-SOC/vigil#readme) recomenda limitar o WSL2 a 6 GB e usar um modelo pequeno como `qwen2.5:1.5b`, cerca de 1 GB."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "Suporte a modelos locais",
        content: [
          "**O Ollama funciona sem chave de API, e um servidor AMD Lemonade também é aceito.**"
        ],
        items: [
          "**Ollama:** o `start.sh` inicia um Ollama instalado na máquina; escolha-o em Providers & Keys.",
          "**Chamada de ferramentas:** as [notas do gateway](https://vigilsoc.org/docs/bifrost/) dizem que com o Ollama depende do modelo e citam Llama 3.1 ou mais novo e Mistral.",
          "**Lemonade (AMD):** adicione pelo preset em Add provider ([README](https://github.com/Vigil-SOC/vigil#readme)).",
          "**Sem chave de provedor:** o `scripts/local_model.sh` serve um modelo local pequeno e mostra o ID ([README](https://github.com/Vigil-SOC/vigil#readme))."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        content: [
          "**Cada item é a descrição do próprio projeto.**"
        ],
        items: [
          "**Fluxos em texto.** Um fluxo é um arquivo Markdown com um cabeçalho curto; uma fase pode ser marcada para esperar aprovação.",
          "**Integrações via MCP.** Conectores alcançam SIEM, EDR, nuvem, identidade, inteligência de ameaças e chamados. Cada um fica desligado até você adicioná-lo.",
          "**Memória.** Cada execução registra o que viu e concluiu, e as seguintes podem relembrar.",
          "**Uso sem interface.** O Vigil tem servidor MCP próprio e um cliente para Claude Code.",
          "**Monitoramento sem operador.** Um daemon opcional consulta alertas e faz a triagem; só inicia se você pedir."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        content: [
          "**Vêm das páginas do projeto e não são resultado de teste.**"
        ],
        items: [
          "**Triagem de alertas:** com o daemon ativo, cada achado novo recebe um veredito, uma pontuação de confiança e contexto.",
          "**Pelo chat:** por exemplo \"Run incident response on finding f-20260215-abc123\".",
          "**Fluxos próprios:** um arquivo `WORKFLOW.md` com fases; `approval_required: true` segura uma fase até uma pessoa aprovar.",
          "**Caça a ameaças:** a [página inicial](https://vigilsoc.org) descreve buscas a partir de alertas de inteligência."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**A [política de privacidade](https://vigilsoc.org/privacy/), em vigor desde 15 de novembro de 2026, diz que o software não contata o projeto Vigil nem a DeepTempo e não tem analytics nem verificação de atualizações.** Segundo o projeto, achados, casos e trilha de auditoria ficam no banco de dados que você opera.",
          "Dados saem da sua rede pelo que você configurar: um modelo na nuvem recebe os prompts e o contexto dos agentes, e cada integração ativa recebe suas requisições. Para processar só localmente, escolha um modelo local e revise cada conector. O projeto também documenta uma instalação para locais sem acesso à internet."
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do projeto, não o resultado de uma auditoria. Os [termos](https://vigilsoc.org/terms/) fornecem o software no estado em que se encontra e avisam que a saída de um modelo pode estar errada e precisa de revisão por pessoa qualificada."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Não escolher um provedor.** Chat e execuções se recusam até você escolher um.",
          "**Abrir o console pelo IP em http.** Os cookies de login são seguros por padrão e o login falha; use `localhost` ou HTTPS ([README](https://github.com/Vigil-SOC/vigil#readme)).",
          "**Parar com `./shutdown_all.sh -d --full`.** Isso apaga de vez os volumes de dados; `-d` sozinho os preserva.",
          "**Confiar em uma integração não verificada.** Segundo o README, algumas nunca rodaram contra uma instância real.",
          "**Clonar em /mnt/c no WSL2.** O README recomenda a pasta pessoal do Linux."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Equipes que já têm SIEM ou EDR** e querem ajuda de agentes na fila, na própria infraestrutura.",
          "**Quem sabe operar contêineres** e cuidar de banco de dados, segredos e backups.",
          "**Laboratórios e estudantes** que queiram ver como agentes de segurança são montados, usando dados de teste que possam tratar."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Alternativas",
        itemHeadings: true,
        columns: [
          "App",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Agent Zero](/pt/power-local-llm/agent-zero-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Agente autônomo geral que escreve código"
          },
          {
            App: "[Frona](/pt/power-local-llm/frona-review)",
            Plataformas: "Servidor Linux, Mac",
            "Licença": "BSL 1.1",
            "Principal diferença": "Assistente pessoal com agentes em sandbox"
          },
          {
            App: "[IntentKit](/pt/power-local-llm/intentkit-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Monta equipes de agentes que cooperam"
          }
        ],
        note: "São plataformas gerais de agentes da mesma categoria do diretório, não produtos de SOC. Confira licença e plataformas em cada página."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Vigil substitui um SIEM?",
            a: "Não. Segundo o README, ele trabalha com achados das suas ferramentas e não ingere nem guarda telemetria bruta."
          },
          {
            q: "Ele traz regras de detecção?",
            a: "Não. Coleções como Sigma ou Splunk ESCU são baixadas à parte e indexadas para busca e cobertura; o Vigil não as executa."
          },
          {
            q: "Preciso do modelo LogLM da DeepTempo?",
            a: "Não. O projeto o descreve como uma camada de detecção opcional, conectada como qualquer integração."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Vigil é uma forma ambiciosa, em desenvolvimento ativo e com licença permissiva de colocar agentes de IA sobre uma fila de segurança hospedada por você. Em troca vêm trabalho real de operação, a escolha do modelo e conectores cujo comportamento você precisa confirmar. Comece com dados de teste e não trate conclusões nem propostas de contenção como verificadas."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Página inicial do Vigil](https://vigilsoc.org), consultada em 1º de janeiro de 2027.",
          "[README no GitHub](https://github.com/Vigil-SOC/vigil#readme): instalação, limites, integrações e licença.",
          "[Versão 1.4.1](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1), 18 de dezembro de 2026.",
          "[Política de privacidade](https://vigilsoc.org/privacy/) e [termos de uso](https://vigilsoc.org/terms/).",
          "[Guia de implantação](https://vigilsoc.org/docs/deployment/) e [notas do gateway](https://vigilsoc.org/docs/bifrost/).",
          "[Aviso de privacidade da DeepTempo](https://www.deeptempo.ai/privacy-policy): a empresa por trás do nome."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review): um agente local de uso geral.",
          "[Análise do Frona](/pt/power-local-llm/frona-review): agentes em sandbox no seu servidor.",
          "[Análise do IntentKit](/pt/power-local-llm/intentkit-review): equipes de agentes auto-hospedadas.",
          "[Diretório de software LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    title: "مراجعة Vigil SOC: وكلاء ذكاء اصطناعي للأمن",
    seoTitle: "مراجعة Vigil SOC: وكلاء ذكاء اصطناعي للأمن",
    intro: "[Vigil SOC](https://vigilsoc.org) منصة مفتوحة المصدر تستضيفها بنفسك، يفرز فيها وكلاء الذكاء الاصطناعي نتائج الأمن ويحققون فيها ويبحثون عن التهديدات، ويوافق البشر على الإجراءات. تُنشر برخصة Apache 2.0 وتتولاها DeepTempo.AI وداعمون، وتستخدم نموذجًا محليًا أو مزوّدًا سحابيًا. المعلومات من الموقع الرسمي والمستودع حتى 1 يناير 2027.",
    metaDescription: "مراجعة Vigil SOC: وكلاء ذكاء اصطناعي تستضيفهم بنفسك يفرزون نتائج الأمن ويحققون فيها، برخصة Apache 2.0 ودعم Ollama المحلي وخطوات موافقة.",
    twitterDescription: "وكلاء ذكاء اصطناعي برخصة Apache 2.0 تستضيفهم بنفسك، مع دعم Ollama المحلي وموافقة على إجراءات الاستجابة.",
    audience: "محللو الأمن وفرق SOC الصغيرة الراغبة في معرفة ما يفعله Vigil وما يتطلبه وما يغادر شبكتهم.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Vigil SOC",
    targetKeywords: [
      "مراجعة vigil soc",
      "vigil soc",
      "مركز عمليات أمنية مفتوح المصدر",
      "soc بالذكاء الاصطناعي استضافة ذاتية",
      "vigil soc ollama",
      "تثبيت vigil soc"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "RAM"
    ],
    leadAnswerBlock: "**Vigil SOC مركز عمليات أمنية بالذكاء الاصطناعي، مجاني برخصة Apache 2.0، تشغّله بنفسك: يفرز الوكلاء النتائج ويحققون فيها، ويعمل نموذج Ollama المحلي دون مفتاح API.** تُقترح إجراءات الاستجابة كطلبات موافقة، وبحسب المشروع أنت من يحدد مدى الاستقلالية.",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Vigil SOC مع نموذج محلي؟",
        answer: "نعم بحسب المشروع: يعمل نموذج Ollama محلي دون مفتاح API، ولا تحدد Vigil نموذجًا افتراضيًا، فأنت من يختار المزوّد. كما تدعم مزوّدين سحابيين مثل Anthropic وOpenAI وGoogle Vertex.",
        bullets: [
          "مجانية برخصة Apache 2.0 دون مفتاح ترخيص أو تسجيل.",
          "صدر الإصدار 1.4.1 في 18 ديسمبر 2026، وآخر تغيير في الشيفرة بتاريخ 1 يناير 2027.",
          "يتطلب الإعداد Docker وNode.js بإصدار 20 أو أحدث وGit."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هي Vigil SOC؟",
        anchor: "what-is-vigil-soc"
      },
      {
        label: "كيف تحصل عليها",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Vigil SOC",
        anchor: "setup-guide"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-model-support"
      },
      {
        label: "الميزات الرئيسية",
        anchor: "key-features"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "لمن تصلح",
        anchor: "who-should-use"
      },
      {
        label: "البدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "أسئلة شائعة",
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
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Vigil SOC واجهة تحكم مفتوحة المصدر تستضيفها بنفسك، يعالج فيها وكلاء الذكاء الاصطناعي نتائج الأمن ويوافق إنسان على الإجراءات."
          },
          {
            type: "plain-terms",
            text: "لا تجمع سجلاتك بنفسها، بل تتصل بأدوات الأمن التي تستخدمها وتساعد في التحقيق فيما تبلّغ عنه."
          }
        ],
        items: [
          "الغرض: الفرز والتحقيق وتعقّب التهديدات وإعداد التقارير عن نتائج أدوات قائمة.",
          "الجهة: مشروع Vigil الذي تصونه DeepTempo.AI وداعمون.",
          "الجهد: إعداد للمطورين من نسخة Git، لا مثبّت بنقرة واحدة.",
          "النضج: يعلن المشروع أن سلسلة 1.x متاحة للعموم.",
          "ليست SIEM ولا حزمة قواعد كشف، ولا تستجيب ذاتيًا بحسب ملف README."
        ],
        callouts: [
          {
            type: "note",
            text: "قُرئ في 1 يناير 2027 الموقع الرسمي والوثائق ومستودع GitHub. لم تثبّت PromptQuorum تطبيق Vigil ولم تشغّله ولم تختبر أمنه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Vigil SOC",
        content: "**تحقق من التكاملات التي تحتاجها ومن إعداد الاستقلالية قبل ربط Vigil بأي أداة تستطيع التصرف في أنظمتك.**",
        items: [
          "تكاملات غير مجرَّبة: يقول ملف [README](https://github.com/Vigil-SOC/vigil#readme) إن بعضها لم يُشغَّل قط على نظام حي لعدم توفر نسخة مجانية للاختبار. ويبيّن عمود Health في الإعدادات ما يعمل لديك.",
          "لا نموذج افتراضيًا: بحسب README ترفض المحادثة وعمليات التشغيل العمل حتى تختار مزوّدًا. وتشير [ملاحظات البوابة](https://vigilsoc.org/docs/bifrost/) إلى أن استدعاء الأدوات عبر Ollama يتوقف على النموذج.",
          "المنصات: النص البرمجي موجّه إلى Linux وmacOS. أما Windows فعبر WSL2، ويقول README إنه لم يُختبر بعد على جهاز Windows.",
          "تطبيق سطح المكتب: تبنيه بنفسك من الشيفرة، وينبّه README إلى أن هذه النسخ غير موثَّقة لدى Apple فقد يصف macOS التطبيق بأنه تالف.",
          "الإجراءات: يقول README إن أي درجة ثقة لا توافق تلقائيًا على إجراء، بينما تقول [الصفحة الرئيسية](https://vigilsoc.org) إن الإجراءات تنتظر إنسانًا ما لم يسمح إعداد الاستقلالية لديك للتشغيل بالتنفيذ. اقرأ هذا الإعداد قبل ربط أدوات الاحتواء.",
          "البدائل: لا تُعد أي من أدوات الوكلاء أدناه منصة SOC. إن لم تكن بحاجة إلى نتائج وحالات، فوكيل عام مثل [Agent Zero](/ar/power-local-llm/agent-zero-review) أخف في التشغيل."
        ]
      },
      overview: {
        id: "what-is-vigil-soc",
        title: "ما هي Vigil SOC؟",
        content: [
          "**تجمع Vigil SOC واجهة ويب وطبقة وكلاء وموصلات لأعمال العمليات الأمنية.** ويغطي وكلاء متخصصون أدوارًا مثل الفرز والتحقيق والربط وتعقّب التهديدات والتحليل الجنائي وإعداد التقارير.",
          "يرجع المشروع أسلوبه إلى خبرة مؤسسيه في StackStorm. وترعاه DeepTempo وتبيع دعمًا باسم Vigil Assured، ونموذجها للكشف LogLM اختياري."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيف تحصل عليها",
        content: [
          "**انسخ المستودع وشغّل نص البدء ثم أنشئ حساب المدير في المتصفح.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "نص محلي",
            "طريقة الحصول": "`git clone` ثم `./start.sh`، الواجهة على المنفذ 6988"
          },
          {
            "الخيار": "Docker Compose",
            "طريقة الحصول": "المكدس كاملًا أو صور منشورة"
          },
          {
            "الخيار": "Kubernetes",
            "طريقة الحصول": "مخطط Helm من المستودع"
          },
          {
            "الخيار": "تطبيق سطح المكتب",
            "طريقة الحصول": "ابنِ ملف DMG أو AppImage بنفسك"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[vigilsoc.org](https://vigilsoc.org)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/Vigil-SOC/vigil)، Apache 2.0"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[vigilsoc.org/privacy](https://vigilsoc.org/privacy/)"
          }
        ],
        note: "نُشر [الإصدار 1.4.1](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1) في 18 ديسمبر 2026. يحتاج النص إلى Docker قيد التشغيل وNode.js 20 فأحدث وGit. ويقترح [دليل النشر](https://vigilsoc.org/docs/deployment/) لآلة افتراضية واحدة 4 أنوية وذاكرة 8 GB وقرص SSD بسعة 50 GB على الأقل، ويحتاج النموذج المحلي إلى ذاكرة إضافية."
      },
      setup: {
        id: "setup-guide",
        title: "كيفية إعداد Vigil SOC",
        content: [
          "**ابدأ بالسكربت الوارد في [README](https://github.com/Vigil-SOC/vigil#readme) ثم اختر مزوّد النماذج من وحدة التحكم.**"
        ],
        numberedItems: [
          "ثبّت Docker وشغّله، وثبّت Node.js 20 أو أحدث وGit.",
          "نفّذ `git clone https://github.com/Vigil-SOC/vigil.git` ثم `cd vigil` و`./start.sh`.",
          "افتح http://localhost:6988 وأنشئ حساب المدير برمز الإعداد الظاهر في الطرفية.",
          "اختر مزوّدًا من Settings ثم AI models ثم Providers & Keys.",
          "فعّل التكاملات التي تحتاجها فقط من Settings ثم Integrations وافحص عمود Health.",
          "استخدم `./start.sh -d` لتشغيل الخدمة الخلفية التي تجمع التنبيهات وتفرزها أيضًا."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**خطّط لخادم صغير، مع ذاكرة إضافية إن استخدمت نموذجًا محليًا.**"
        ],
        items: [
          "**جهاز افتراضي واحد:** يذكر [دليل النشر](https://vigilsoc.org/docs/deployment/) حدًا أدنى من 4 أنوية و8 GB من الذاكرة و50 GB SSD، ويصف القيم بأنها إرشاد عام.",
          "**الإنتاج:** يقترح الدليل نفسه 8 أنوية و16 GB و100 GB SSD.",
          "**حاسوب Windows بذاكرة 8 GB:** ينصح [README](https://github.com/Vigil-SOC/vigil#readme) بتقييد WSL2 بـ 6 GB واستخدام نموذج صغير مثل `qwen2.5:1.5b` بنحو 1 GB."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "دعم النماذج المحلية",
        content: [
          "**يعمل Ollama دون مفتاح API، ويُدعم أيضًا خادم AMD Lemonade.**"
        ],
        items: [
          "**Ollama:** يشغّل `start.sh` برنامج Ollama المثبت على الجهاز، وتختاره من Providers & Keys.",
          "**استدعاء الأدوات:** تقول [ملاحظات البوابة](https://vigilsoc.org/docs/bifrost/) إنه مع Ollama يعتمد على النموذج وتذكر Llama 3.1 أو أحدث وMistral.",
          "**Lemonade (AMD):** أضفه بالإعداد الجاهز ضمن Add provider ([README](https://github.com/Vigil-SOC/vigil#readme)).",
          "**دون مفتاح مزوّد:** يقدّم `scripts/local_model.sh` نموذجًا محليًا صغيرًا ويعرض معرّفه ([README](https://github.com/Vigil-SOC/vigil#readme))."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        content: [
          "**كل بند أدناه هو وصف المشروع نفسه.**"
        ],
        items: [
          "**مسارات عمل نصية.** المسار ملف Markdown بترويسة قصيرة، ويمكن جعل مرحلة تنتظر الموافقة.",
          "**تكاملات عبر MCP.** موصلات إلى SIEM وEDR والسحابة والهوية واستخبارات التهديدات والتذاكر، وكل منها معطّل حتى تضيفه.",
          "**الذاكرة.** يسجل كل تشغيل ما رآه وما خلص إليه، ويمكن لما بعده استرجاعه.",
          "**استخدام دون واجهة.** توفر Vigil خادم MCP خاصًا بها وعميلًا لـ Claude Code.",
          "**مراقبة دون إشراف.** خدمة خلفية اختيارية تجلب التنبيهات وتفرزها، ولا تبدأ إلا بطلبك."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        content: [
          "**هذه من صفحات المشروع وليست نتيجة اختبار.**"
        ],
        items: [
          "**فرز التنبيهات:** مع تشغيل الخدمة الخلفية تحصل كل نتيجة جديدة على حكم ودرجة ثقة وسياق.",
          "**من المحادثة:** مثلًا \"Run incident response on finding f-20260215-abc123\".",
          "**مهام سير خاصة:** ملف `WORKFLOW.md` بمراحل، و`approval_required: true` يوقف المرحلة حتى موافقة شخص.",
          "**صيد التهديدات:** تصف [الصفحة الرئيسية](https://vigilsoc.org) عمليات بحث تنطلق من تنبيهات الاستخبارات."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تقول [سياسة الخصوصية](https://vigilsoc.org/privacy/) السارية منذ 15 نوفمبر 2026 إن البرنامج لا يتصل بمشروع Vigil ولا بـ DeepTempo ولا يتضمن تحليلات أو فحص تحديثات.** وبحسب المشروع تبقى النتائج والحالات وسجل التدقيق في قاعدة بياناتك.",
          "لكن البيانات تغادر شبكتك عبر ما تضبطه: النموذج السحابي يتلقى الأوامر والسياق من الوكلاء، وكل تكامل مفعّل يتلقى طلباته. للمعالجة المحلية فقط اختر نموذجًا محليًا وراجع كل موصل. ويوثّق المشروع أيضًا طريقة تثبيت للمواقع المعزولة عن الإنترنت."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المشروع وليست نتيجة تدقيق. وتقدم [شروط الاستخدام](https://vigilsoc.org/terms/) البرنامج كما هو، وتنبّه إلى أن مخرجات النموذج قد تكون خاطئة وتحتاج إلى مراجعة شخص مؤهل."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**عدم اختيار مزوّد.** ترفض المحادثة وعمليات التشغيل حتى تختار.",
          "**فتح وحدة التحكم بعنوان IP عبر http.** ملفات تعريف الدخول آمنة افتراضيًا فيفشل الدخول؛ استخدم `localhost` أو HTTPS ([README](https://github.com/Vigil-SOC/vigil#readme)).",
          "**الإيقاف بالأمر `./shutdown_all.sh -d --full`.** يحذف وحدات البيانات نهائيًا، أما `-d` وحده فيبقيها.",
          "**الاعتماد على تكامل لم تتحقق منه.** يقول README إن بعضها لم يُشغَّل قط أمام نظام حقيقي.",
          "**الاستنساخ داخل /mnt/c في WSL2.** ينصح README بمجلد Linux الرئيسي."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن تصلح",
        items: [
          "**الفرق التي تشغّل SIEM أو EDR** وتريد مساعدة الوكلاء في طابور التنبيهات على بنيتها.",
          "**من يتقن تشغيل الحاويات** ويستطيع إدارة قاعدة البيانات والأسرار والنسخ الاحتياطية.",
          "**المختبرات والمتعلمون** الراغبون في فهم بناء وكلاء الأمن ببيانات تجريبية يحق لهم معالجتها."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "البدائل",
        itemHeadings: true,
        columns: [
          "التطبيق",
          "المنصات",
          "الرخصة",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Agent Zero](/ar/power-local-llm/agent-zero-review)",
            "المنصات": "Mac وWindows وLinux",
            "الرخصة": "MIT",
            "الفرق الأساسي": "وكيل ذاتي عام يستطيع كتابة الشيفرة"
          },
          {
            "التطبيق": "[Frona](/ar/power-local-llm/frona-review)",
            "المنصات": "خادم Linux وMac",
            "الرخصة": "BSL 1.1",
            "الفرق الأساسي": "مساعد شخصي بوكلاء في بيئة معزولة"
          },
          {
            "التطبيق": "[IntentKit](/ar/power-local-llm/intentkit-review)",
            "المنصات": "Mac وWindows وLinux",
            "الرخصة": "MIT",
            "الفرق الأساسي": "يبني فرقًا من وكلاء متعاونين"
          }
        ],
        note: "هذه منصات وكلاء عامة من الفئة نفسها في الدليل، وليست منتجات SOC. راجع الرخصة والمنصات في صفحة كل منها."
      },
      faq: {
        id: "faq",
        title: "أسئلة شائعة",
        faqs: [
          {
            q: "هل تحل Vigil محل SIEM؟",
            a: "لا. بحسب README تعمل على نتائج أدواتك الحالية ولا تستقبل بيانات القياس الخام ولا تحفظها."
          },
          {
            q: "هل تأتي بقواعد كشف؟",
            a: "لا. تُجلب مجموعات مثل Sigma أو Splunk ESCU على حدة وتُفهرس للبحث وقياس التغطية، ولا تنفذها Vigil."
          },
          {
            q: "هل يلزم نموذج LogLM من DeepTempo؟",
            a: "لا. يصفه المشروع بأنه طبقة كشف اختيارية تُوصل كأي تكامل آخر."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Vigil خيار طموح، نشط التطوير، برخصة متساهلة لوضع وكلاء الذكاء الاصطناعي على طابور أمني تستضيفه بنفسك. والمقابل عمل تشغيلي حقيقي، واختيار النموذج، والتأكد من سلوك الموصلات. ابدأ ببيانات تجريبية ولا تعامل استنتاجاتها أو مقترحات الاحتواء على أنها متحقق منها."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[الصفحة الرئيسية لـ Vigil](https://vigilsoc.org)، قُرئت في 1 يناير 2027.",
          "[ملف README على GitHub](https://github.com/Vigil-SOC/vigil#readme): الإعداد والحدود والتكاملات والرخصة.",
          "[الإصدار 1.4.1](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1)، 18 ديسمبر 2026.",
          "[سياسة الخصوصية](https://vigilsoc.org/privacy/) و[شروط الاستخدام](https://vigilsoc.org/terms/).",
          "[دليل النشر](https://vigilsoc.org/docs/deployment/) و[ملاحظات البوابة](https://vigilsoc.org/docs/bifrost/).",
          "[إشعار خصوصية DeepTempo](https://www.deeptempo.ai/privacy-policy): مصدر اسم الشركة."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review): وكيل محلي عام.",
          "[مراجعة Frona](/ar/power-local-llm/frona-review): وكلاء معزولون على خادمك.",
          "[مراجعة IntentKit](/ar/power-local-llm/intentkit-review): فرق وكلاء تستضيفها بنفسك.",
          "[دليل برامج LLM المحلية](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "Vigil SOC 评测：自托管的安全运营 AI 智能体",
    seoTitle: "Vigil SOC 评测：自托管的安全运营 AI 智能体",
    intro: "[Vigil SOC](https://vigilsoc.org) 是可自托管的开源平台，AI 智能体对安全告警进行分诊、调查和威胁搜寻，操作由人批准。它采用 Apache 2.0 许可，由 DeepTempo.AI 和支持者维护，可使用本地模型或云服务商。本文信息来自 2027年1月1日的官方网站和代码仓库。",
    metaDescription: "Vigil SOC 评测：自托管 AI 智能体对安全告警进行分诊和调查，采用 Apache 2.0 许可，支持本地 Ollama 模型，并设有审批步骤。",
    twitterDescription: "Apache 2.0 自托管 AI 智能体处理安全告警，支持本地 Ollama，响应操作需审批。",
    audience: "想了解 Vigil 能做什么、需要什么、哪些数据会离开网络的安全分析师和小型 SOC 团队。",
    readTime: "阅读约6分钟",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Vigil SOC 评测",
    targetKeywords: [
      "vigil soc 评测",
      "vigil soc",
      "开源 ai soc",
      "自托管 ai soc",
      "vigil soc ollama",
      "vigil soc 安装"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "RAM"
    ],
    leadAnswerBlock: "**Vigil SOC 是一套由你自己运行的免费 Apache 2.0 AI 安全运营中心：智能体对告警分诊和调查，本地 Ollama 模型无需 API 密钥即可使用。** 响应操作以审批请求的形式提出；据项目方介绍，自主程度由你决定。",
    quickAnswerTop: {
      zh: {
        question: "Vigil SOC 能用本地模型运行吗？",
        answer: "项目称可以：本地 Ollama 模型无需 API 密钥即可使用；Vigil 不指定默认模型，服务商由你选择。也支持 Anthropic、OpenAI、Google Vertex 等云端服务商。",
        bullets: [
          "Apache 2.0 许可，免费，无需许可证密钥或注册。",
          "1.4.1 版本发布于 2026年12月18日；最近一次代码改动是 2027年1月1日。",
          "安装需要 Docker、Node.js 20 或更高版本以及 Git。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速解答",
        anchor: "quick-answer"
      },
      {
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "什么是 Vigil SOC",
        anchor: "what-is-vigil-soc"
      },
      {
        label: "如何获取",
        anchor: "get-it"
      },
      {
        label: "如何安装 Vigil SOC",
        anchor: "setup-guide"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "本地模型支持",
        anchor: "local-model-support"
      },
      {
        label: "主要功能",
        anchor: "key-features"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "适合哪些人",
        anchor: "who-should-use"
      },
      {
        label: "替代方案",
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
        label: "资料来源",
        anchor: "sources"
      },
      {
        label: "延伸阅读",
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
            text: "Vigil SOC 是一个开源自托管控制台，AI 智能体处理安全告警，操作由人批准。"
          },
          {
            type: "plain-terms",
            text: "它本身不收集日志，而是连接你已有的安全工具，帮助调查这些工具上报的内容。"
          }
        ],
        items: [
          "用途：对现有工具的告警做分诊、调查、威胁狩猎和报告。",
          "维护方：DeepTempo.AI 及支持者维护的 Vigil 项目。",
          "上手难度：需要克隆 Git 仓库的开发者级安装，没有一键安装包。",
          "成熟度：项目宣布 1.x 系列已正式可用。",
          "它不是 SIEM，也不是检测规则包；README 称其不做自主响应。"
        ],
        callouts: [
          {
            type: "note",
            text: "2027年1月1日查阅官方网站、文档和 GitHub 仓库。PromptQuorum 未安装、运行或做过安全测试。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Vigil SOC 之前",
        content: "**在把 Vigil 连到能对系统执行操作的工具之前，请先核实所需集成和自主权限设置。**",
        items: [
          "未实测的集成：[README](https://github.com/Vigil-SOC/vigil#readme) 称，由于没有可免费测试的实例，部分集成从未在真实运行的实例上执行过。设置页的 Health 栏会显示在你的部署中哪些可用。",
          "没有默认模型：按 README，选定服务商之前，对话和任务都会拒绝执行。[网关说明](https://vigilsoc.org/docs/bifrost/)指出经 Ollama 的工具调用取决于具体模型。",
          "平台：启动脚本面向 Linux 和 macOS。Windows 需通过 WSL2，README 称尚未在 Windows 机器上测试过。",
          "桌面应用：需自行从源码构建；README 提示本地构建未经公证，macOS 可能提示应用已损坏。",
          "操作审批：README 称任何置信度分数都不会自动批准操作，而[官网首页](https://vigilsoc.org)称操作会等待人工批准，除非你的自主权限设置允许任务直接执行。接入处置类工具前请先阅读该设置。",
          "替代方案：下面列出的智能体工具都不是 SOC 平台。如果不需要告警和案件管理，[Agent Zero](/zh/power-local-llm/agent-zero-review) 这类通用智能体维护起来更轻。"
        ]
      },
      overview: {
        id: "what-is-vigil-soc",
        title: "什么是 Vigil SOC",
        content: [
          "**Vigil SOC 由网页控制台、智能体层和连接器组成，面向安全运营工作。** 专门的智能体分别负责分诊、调查、关联分析、威胁狩猎、取证和报告。",
          "项目称其思路源自创始人在 StackStorm 上的经验。DeepTempo 是赞助方，并以 Vigil Assured 名义出售支持服务；其检测模型 LogLM 为可选项。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "如何获取",
        content: [
          "**克隆仓库、运行启动脚本，然后在浏览器中创建管理员账户。**"
        ],
        columns: [
          "方式",
          "获取方法"
        ],
        rows: [
          {
            "方式": "本地脚本",
            "获取方法": "`git clone` 后执行 `./start.sh`，控制台端口 6988"
          },
          {
            "方式": "Docker Compose",
            "获取方法": "完整服务栈或已发布的镜像"
          },
          {
            "方式": "Kubernetes",
            "获取方法": "仓库中的 Helm chart"
          },
          {
            "方式": "桌面应用",
            "获取方法": "自行构建 DMG 或 AppImage"
          },
          {
            "方式": "官方网站",
            "获取方法": "[vigilsoc.org](https://vigilsoc.org)"
          },
          {
            "方式": "源代码",
            "获取方法": "[GitHub](https://github.com/Vigil-SOC/vigil)，Apache 2.0"
          },
          {
            "方式": "隐私政策",
            "获取方法": "[vigilsoc.org/privacy](https://vigilsoc.org/privacy/)"
          }
        ],
        note: "[1.4.1 版](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1)于 2026 年 12 月 18 日发布。脚本需要正在运行的 Docker、Node.js 20 以上和 Git。[部署指南](https://vigilsoc.org/docs/deployment/)建议单台虚拟机至少 4 核 CPU、8 GB 内存和 50 GB SSD；本地模型还需额外内存。"
      },
      setup: {
        id: "setup-guide",
        title: "如何安装 Vigil SOC",
        content: [
          "**按 [README](https://github.com/Vigil-SOC/vigil#readme) 用脚本启动，再在控制台选择模型服务商。**"
        ],
        numberedItems: [
          "安装并启动 Docker，装好 Node.js 20 以上版本和 Git。",
          "运行 `git clone https://github.com/Vigil-SOC/vigil.git`，然后 `cd vigil` 和 `./start.sh`。",
          "打开 http://localhost:6988，用终端打印的设置码创建管理员账户。",
          "在 Settings、AI models、Providers & Keys 中选择服务商。",
          "在 Settings、Integrations 中只启用需要的集成，并查看 Health 列。",
          "如需拉取并分诊告警的后台进程，使用 `./start.sh -d`。"
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**按一台小型服务器规划；若使用本地模型，还要预留其内存。**"
        ],
        items: [
          "**单台虚拟机：**[部署指南](https://vigilsoc.org/docs/deployment/)给出的最低配置是 4 核、8 GB 内存和 50 GB SSD，并称这是通用的运维参考。",
          "**生产环境：** 同一指南建议 8 核、16 GB 内存和 100 GB SSD。",
          "**8 GB 的 Windows 笔记本：**[README](https://github.com/Vigil-SOC/vigil#readme) 建议把 WSL2 限制为 6 GB，使用 `qwen2.5:1.5b`（约 1 GB）等小模型。"
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "本地模型支持",
        content: [
          "**Ollama 无需 API 密钥，也支持 AMD Lemonade 服务器。**"
        ],
        items: [
          "**Ollama：** `start.sh` 会启动主机上已装的 Ollama，在 Providers & Keys 中选用。",
          "**工具调用：**[网关说明](https://vigilsoc.org/docs/bifrost/)称使用 Ollama 时取决于模型，并举例 Llama 3.1 以上和 Mistral。",
          "**Lemonade（AMD）：** 用 Add provider 中的预设添加（[README](https://github.com/Vigil-SOC/vigil#readme)）。",
          "**没有服务商密钥时：** `scripts/local_model.sh` 会提供一个小型本地模型并打印其 ID（[README](https://github.com/Vigil-SOC/vigil#readme)）。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下各项均为项目方自己的描述。**"
        ],
        items: [
          "**文本化工作流。** 工作流是带简短头部的 Markdown 文件，可将某个阶段设为等待批准。",
          "**通过 MCP 集成。** 连接器对接 SIEM、EDR、云、身份、威胁情报和工单系统，添加前均为关闭状态。",
          "**记忆。** 每次运行记录所见与结论，之后的运行可以调用。",
          "**无界面使用。** Vigil 提供自己的 MCP 服务器和 Claude Code 客户端。",
          "**无人值守监控。** 可选的守护进程轮询并分诊告警，仅在你要求时启动。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        content: [
          "**以下来自项目页面，并非测试结果。**"
        ],
        items: [
          "**告警分诊：** 后台进程运行时，新告警会得到结论、置信度和上下文。",
          "**从对话启动：** 例如 \"Run incident response on finding f-20260215-abc123\"。",
          "**自定义流程：** 用 `WORKFLOW.md` 编写阶段；`approval_required: true` 让该阶段等待人工批准。",
          "**威胁搜寻：**[官网首页](https://vigilsoc.org)介绍了基于威胁情报通告发起的搜寻。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**2026 年 11 月 15 日生效的[隐私政策](https://vigilsoc.org/privacy/)称，软件不会联系 Vigil 项目或 DeepTempo，也没有分析统计和更新检查。** 项目称，告警、案件和审计记录保存在你自己运行的数据库中。",
          "数据会经由你配置的对象离开网络：云端模型会收到智能体发送的提示词和上下文，每个启用的集成会收到相应请求。若要只在本地处理，请选用本地模型并逐一检查连接器。项目还提供无外网环境的安装说明。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上是项目方的说法，并非审计结果。[使用条款](https://vigilsoc.org/terms/)以现状提供软件，并指出模型输出可能有误，需由具备资质的人员复核。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**不选服务商。** 未选择前对话和运行都会拒绝。",
          "**通过 IP 用 http 访问控制台。** 登录 Cookie 默认要求安全连接，会登录失败；请用 `localhost` 或 HTTPS（[README](https://github.com/Vigil-SOC/vigil#readme)）。",
          "**用 `./shutdown_all.sh -d --full` 停止。** 这会永久删除数据卷；只用 `-d` 则保留数据。",
          "**依赖未核对的集成。** README 称部分集成从未对真实实例运行过。",
          "**在 WSL2 中克隆到 /mnt/c。** README 建议放在 Linux 主目录。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合哪些人",
        items: [
          "**已经部署 SIEM 或 EDR**、希望在自有基础设施上让智能体协助处理队列的团队。",
          "**熟悉容器运维**、能管理数据库、密钥和备份的人。",
          "**想了解安全智能体如何搭建的实验室和学习者**，并使用获准处理的测试数据。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "替代方案",
        itemHeadings: true,
        columns: [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Agent Zero](/zh/power-local-llm/agent-zero-review)",
            "平台": "Mac、Windows、Linux",
            "许可证": "MIT",
            "主要区别": "能写代码的通用自主智能体"
          },
          {
            "应用": "[Frona](/zh/power-local-llm/frona-review)",
            "平台": "Linux 服务器、Mac",
            "许可证": "BSL 1.1",
            "主要区别": "智能体在沙箱中运行的个人助手"
          },
          {
            "应用": "[IntentKit](/zh/power-local-llm/intentkit-review)",
            "平台": "Mac、Windows、Linux",
            "许可证": "MIT",
            "主要区别": "构建协作式智能体团队"
          }
        ],
        note: "它们是目录中同一类别的通用智能体平台，并非 SOC 产品。请在各自页面核对许可证和平台。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Vigil 能替代 SIEM 吗？",
            a: "不能。README 称它处理现有工具的告警，不采集也不保存原始遥测数据。"
          },
          {
            q: "它自带检测规则吗？",
            a: "不带。Sigma、Splunk ESCU 等社区规则需另行获取，用于检索和覆盖分析，Vigil 不执行它们。"
          },
          {
            q: "必须使用 DeepTempo 的 LogLM 吗？",
            a: "不必。项目称它是可选的检测层，像其他集成一样接入。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Vigil 雄心不小、开发活跃、许可宽松，可以让 AI 智能体处理你自己托管的安全队列。代价是实打实的运维工作、需要自选模型，以及要亲自确认各连接器的实际表现。请先用测试数据试用，不要把它的结论和处置建议当作已核实的结果。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[Vigil 官网首页](https://vigilsoc.org)，2027年1月1日查阅。",
          "[GitHub README](https://github.com/Vigil-SOC/vigil#readme)：安装、限制、集成与许可证。",
          "[1.4.1 版本](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1)，2026 年 12 月 18 日。",
          "[隐私政策](https://vigilsoc.org/privacy/)与[使用条款](https://vigilsoc.org/terms/)。",
          "[部署指南](https://vigilsoc.org/docs/deployment/)与[网关说明](https://vigilsoc.org/docs/bifrost/)。",
          "[DeepTempo 隐私声明](https://www.deeptempo.ai/privacy-policy)：公司名称依据。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Agent Zero 评测](/zh/power-local-llm/agent-zero-review)：通用本地智能体。",
          "[Frona 评测](/zh/power-local-llm/frona-review)：在自有服务器上运行的沙箱智能体。",
          "[IntentKit 评测](/zh/power-local-llm/intentkit-review)：自托管智能体团队。",
          "[本地 LLM 软件目录](/zh/directory)：完整的本地 AI 工具清单。"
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
    title: "Vigil SOC 리뷰: 직접 운영하는 보안 AI 에이전트",
    seoTitle: "Vigil SOC 리뷰: 직접 운영하는 보안 AI 에이전트",
    intro: "[Vigil SOC](https://vigilsoc.org)는 직접 호스팅하는 오픈 소스 플랫폼으로, AI 에이전트가 보안 탐지 결과를 분류·조사·추적하고 조치는 사람이 승인합니다. Apache 2.0으로 공개되며 DeepTempo.AI와 후원자가 관리하고, 로컬 모델이나 클라우드를 쓸 수 있습니다. 내용은 2027년 1월 1일 기준 공식 사이트와 저장소에 근거합니다.",
    metaDescription: "Vigil SOC 리뷰: 직접 호스팅하는 AI 에이전트가 보안 탐지 결과를 분류·조사합니다. Apache 2.0, 로컬 Ollama와 승인 절차 지원.",
    twitterDescription: "Apache 2.0 자체 호스팅 AI 에이전트. 로컬 Ollama를 지원하고 대응 조치는 승인제입니다.",
    audience: "Vigil이 하는 일, 필요한 환경, 네트워크 밖으로 나가는 데이터를 알고 싶은 보안 분석가와 소규모 SOC 팀.",
    readTime: "6분 읽기",
    educationalLevel: "Advanced",
    affiliateDisclosure: false,
    primaryTerm: "Vigil SOC 리뷰",
    targetKeywords: [
      "vigil soc 리뷰",
      "vigil soc",
      "오픈소스 ai soc",
      "자체 호스팅 ai soc",
      "vigil soc ollama",
      "vigil soc 설치"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "CPU",
      "RAM"
    ],
    leadAnswerBlock: "**Vigil SOC는 직접 운영하는 무료 Apache 2.0 AI 보안 관제 센터로, 에이전트가 탐지 결과를 분류·조사하며 로컬 Ollama 모델은 API 키 없이 동작합니다.** 대응 조치는 승인 요청으로 제안되고, 프로젝트에 따르면 자율 범위는 사용자가 정합니다.",
    quickAnswerTop: {
      ko: {
        question: "Vigil SOC는 로컬 모델로 실행할 수 있습니까?",
        answer: "프로젝트에 따르면 가능합니다. 로컬 Ollama 모델은 API 키 없이 작동하며, 기본 모델을 지정하지 않으므로 제공업체를 직접 선택해야 합니다. Anthropic, OpenAI, Google Vertex 같은 클라우드도 지원합니다.",
        bullets: [
          "Apache 2.0으로 무료이며 라이선스 키나 가입이 필요 없습니다.",
          "버전 1.4.1은 2026년 12월 18일에 나왔고, 최근 코드 변경은 2027년 1월 1일입니다.",
          "설치에는 Docker, Node.js 20 이상, Git이 필요합니다."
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
        label: "설치 전 확인 사항",
        anchor: "before-you-install"
      },
      {
        label: "Vigil SOC란",
        anchor: "what-is-vigil-soc"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "Vigil SOC 설치 방법",
        anchor: "setup-guide"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-model-support"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
      },
      {
        label: "사용 예",
        anchor: "usage-examples"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "자주 하는 실수",
        anchor: "common-mistakes"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
      },
      {
        label: "대안",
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
        label: "함께 읽기",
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
            text: "Vigil SOC는 AI 에이전트가 보안 탐지 결과를 처리하고 사람이 조치를 승인하는 자체 호스팅 오픈소스 콘솔입니다."
          },
          {
            type: "plain-terms",
            text: "로그를 직접 수집하지 않고, 이미 사용 중인 보안 도구에 연결해 그 도구가 알리는 내용을 조사하도록 돕습니다."
          }
        ],
        items: [
          "용도: 기존 도구의 탐지 결과에 대한 분류, 조사, 위협 헌팅, 보고.",
          "제공: DeepTempo.AI와 후원자들이 관리하는 Vigil 프로젝트.",
          "설치 난이도: Git 저장소를 복제하는 개발자용 설치이며 원클릭 설치 파일이 아닙니다.",
          "성숙도: 프로젝트는 1.x 계열을 정식 출시 버전으로 밝힙니다.",
          "SIEM도 탐지 규칙 묶음도 아니며, README에 따르면 자율 대응을 하지 않습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2027년 1월 1일 공식 사이트, 문서, GitHub 저장소를 확인했습니다. PromptQuorum은 Vigil을 설치·실행·보안 테스트하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vigil SOC를 설치하기 전에",
        content: "**시스템에 조치를 가할 수 있는 도구와 연결하기 전에 필요한 연동과 자율성 설정을 확인하십시오.**",
        items: [
          "실환경 미실행 연동: [README](https://github.com/Vigil-SOC/vigil#readme)에는 무료로 시험할 인스턴스가 없어 일부 연동은 실제 가동 중인 인스턴스에서 실행된 적이 없다고 적혀 있습니다. 설정의 Health 열에서 내 환경의 작동 여부를 볼 수 있습니다.",
          "기본 모델 없음: README에 따르면 제공업체를 고르기 전에는 채팅과 실행이 거부됩니다. [게이트웨이 문서](https://vigilsoc.org/docs/bifrost/)는 Ollama를 통한 도구 호출이 모델에 따라 다르다고 표시합니다.",
          "플랫폼: 시작 스크립트는 Linux와 macOS용입니다. Windows는 WSL2를 거치며, README에 따르면 Windows 장비에서는 아직 시험되지 않았습니다.",
          "데스크톱 앱: 소스에서 직접 빌드해야 합니다. README는 공증되지 않은 빌드라 macOS가 손상된 앱이라고 표시할 수 있다고 안내합니다.",
          "조치 승인: README는 어떤 신뢰도 점수도 조치를 자동 승인하지 않는다고 하고, [홈페이지](https://vigilsoc.org)는 자율성 설정이 실행을 허용하지 않는 한 조치가 사람의 승인을 기다린다고 설명합니다. 차단 도구를 연결하기 전에 이 설정을 읽으십시오.",
          "대안: 아래 에이전트 도구는 모두 SOC 플랫폼이 아닙니다. 탐지 결과와 사건 관리가 필요 없다면 [Agent Zero](/ko/power-local-llm/agent-zero-review) 같은 범용 에이전트가 운영 부담이 작습니다."
        ]
      },
      overview: {
        id: "what-is-vigil-soc",
        title: "Vigil SOC란",
        content: [
          "**Vigil SOC는 웹 콘솔, 에이전트 계층, 커넥터로 구성된 보안 운영용 플랫폼입니다.** 분류, 조사, 상관 분석, 위협 헌팅, 포렌식, 보고를 맡는 전문 에이전트가 있습니다.",
          "프로젝트는 창립자들의 StackStorm 경험에서 출발했다고 설명합니다. DeepTempo가 후원하며 Vigil Assured라는 유료 지원을 판매합니다. 이 회사의 탐지 모델 LogLM은 선택 사항입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**저장소를 복제하고 시작 스크립트를 실행한 뒤 브라우저에서 관리자 계정을 만듭니다.**"
        ],
        columns: [
          "방식",
          "설치 방법"
        ],
        rows: [
          {
            "방식": "로컬 스크립트",
            "설치 방법": "`git clone` 후 `./start.sh`, 콘솔 포트 6988"
          },
          {
            "방식": "Docker Compose",
            "설치 방법": "전체 스택 또는 배포된 이미지"
          },
          {
            "방식": "Kubernetes",
            "설치 방법": "저장소의 Helm 차트"
          },
          {
            "방식": "데스크톱 앱",
            "설치 방법": "DMG 또는 AppImage 직접 빌드"
          },
          {
            "방식": "웹사이트",
            "설치 방법": "[vigilsoc.org](https://vigilsoc.org)"
          },
          {
            "방식": "소스 코드",
            "설치 방법": "[GitHub](https://github.com/Vigil-SOC/vigil), Apache 2.0"
          },
          {
            "방식": "개인정보 처리방침",
            "설치 방법": "[vigilsoc.org/privacy](https://vigilsoc.org/privacy/)"
          }
        ],
        note: "[1.4.1 버전](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1)은 2026년 12월 18일에 공개되었습니다. 스크립트에는 실행 중인 Docker, Node.js 20 이상, Git이 필요합니다. [배포 가이드](https://vigilsoc.org/docs/deployment/)는 단일 VM 기준 최소 4코어 CPU, RAM 8 GB, SSD 50 GB를 권합니다. 로컬 모델에는 추가 메모리가 필요합니다."
      },
      setup: {
        id: "setup-guide",
        title: "Vigil SOC 설치 방법",
        content: [
          "**[README](https://github.com/Vigil-SOC/vigil#readme)의 스크립트로 시작한 뒤 콘솔에서 모델 제공업체를 고릅니다.**"
        ],
        numberedItems: [
          "실행 중인 Docker, Node.js 20 이상, Git을 준비합니다.",
          "`git clone https://github.com/Vigil-SOC/vigil.git` 후 `cd vigil`과 `./start.sh`를 실행합니다.",
          "http://localhost:6988을 열고 터미널에 표시된 설정 코드로 관리자 계정을 만듭니다.",
          "Settings, AI models, Providers & Keys에서 제공업체를 선택합니다.",
          "Settings, Integrations에서 필요한 연동만 켜고 Health 열을 확인합니다.",
          "경보를 가져와 분류하는 백그라운드 프로세스도 쓰려면 `./start.sh -d`를 사용합니다."
        ]
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**작은 서버를 기준으로 하고, 로컬 모델을 쓴다면 그만큼 메모리를 더합니다.**"
        ],
        items: [
          "**VM 1대:** [배포 가이드](https://vigilsoc.org/docs/deployment/)는 최소 4코어, RAM 8GB, SSD 50GB를 제시하며 일반적인 운영 참고치라고 밝힙니다.",
          "**운영 환경:** 같은 가이드는 8코어, RAM 16GB, SSD 100GB를 제안합니다.",
          "**8GB Windows 노트북:** [README](https://github.com/Vigil-SOC/vigil#readme)는 WSL2를 6GB로 제한하고 `qwen2.5:1.5b`(약 1GB) 같은 작은 모델을 권합니다."
        ]
      },
      localModels: {
        id: "local-model-support",
        title: "로컬 모델 지원",
        content: [
          "**Ollama는 API 키 없이 쓸 수 있고 AMD Lemonade 서버도 지원합니다.**"
        ],
        items: [
          "**Ollama:** `start.sh`가 호스트에 설치된 Ollama를 실행합니다. Providers & Keys에서 선택합니다.",
          "**도구 호출:** [게이트웨이 안내](https://vigilsoc.org/docs/bifrost/)는 Ollama에서는 모델에 따라 다르다며 Llama 3.1 이상과 Mistral을 듭니다.",
          "**Lemonade(AMD):** Add provider의 프리셋으로 추가합니다([README](https://github.com/Vigil-SOC/vigil#readme)).",
          "**제공업체 키가 없을 때:** `scripts/local_model.sh`가 작은 로컬 모델을 제공하고 ID를 출력합니다([README](https://github.com/Vigil-SOC/vigil#readme))."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**아래 항목은 모두 프로젝트의 설명입니다.**"
        ],
        items: [
          "**텍스트 워크플로.** 짧은 헤더가 있는 Markdown 파일로 정의하며, 단계별로 승인 대기를 지정할 수 있습니다.",
          "**MCP 연동.** SIEM, EDR, 클라우드, 계정 관리, 위협 인텔리전스, 티켓 도구에 연결합니다. 추가하기 전에는 모두 꺼져 있습니다.",
          "**메모리.** 실행마다 관찰과 결론을 기록하고 이후 실행에서 불러올 수 있습니다.",
          "**화면 없는 사용.** 자체 MCP 서버와 Claude Code 클라이언트를 제공합니다.",
          "**무인 모니터링.** 선택형 데몬이 경보를 가져와 분류하며, 요청할 때만 시작합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예",
        content: [
          "**프로젝트 페이지의 내용이며 테스트 결과가 아닙니다.**"
        ],
        items: [
          "**경보 분류:** 백그라운드 프로세스가 실행 중이면 새 탐지 결과에 판정, 신뢰도, 맥락이 붙습니다.",
          "**채팅에서 시작:** 예: \"Run incident response on finding f-20260215-abc123\".",
          "**직접 만드는 워크플로:** 단계를 적은 `WORKFLOW.md`. `approval_required: true`는 사람의 승인을 기다립니다.",
          "**위협 추적:** [공식 첫 페이지](https://vigilsoc.org)는 위협 정보 권고에서 시작하는 조사를 소개합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**2026년 11월 15일부터 시행되는 [개인정보 처리방침](https://vigilsoc.org/privacy/)은 소프트웨어가 Vigil 프로젝트나 DeepTempo에 접속하지 않으며 분석이나 업데이트 확인도 없다고 밝힙니다.** 프로젝트에 따르면 탐지 결과, 사건, 감사 기록은 직접 운영하는 데이터베이스에 남습니다.",
          "설정한 대상에게는 데이터가 나갑니다. 클라우드 모델은 에이전트가 보내는 프롬프트와 맥락을, 켜 둔 연동은 해당 요청을 받습니다. 로컬에서만 처리하려면 로컬 모델을 고르고 커넥터를 하나씩 점검하십시오. 인터넷이 차단된 현장용 설치 방법도 문서에 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이는 프로젝트의 설명이며 감사 결과가 아닙니다. [이용약관](https://vigilsoc.org/terms/)은 소프트웨어를 있는 그대로 제공하며, 모델 출력은 틀릴 수 있어 자격 있는 사람이 검토해야 한다고 밝힙니다."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**제공업체를 고르지 않기.** 선택하기 전까지 채팅과 실행이 거부됩니다.",
          "**IP 주소의 http로 콘솔 열기.** 로그인 쿠키가 기본적으로 보안 연결을 요구해 로그인이 실패합니다. `localhost`나 HTTPS를 쓰세요([README](https://github.com/Vigil-SOC/vigil#readme)).",
          "**중지할 때 `./shutdown_all.sh -d --full` 사용.** 데이터 볼륨이 영구 삭제됩니다. `-d`만 쓰면 보존됩니다.",
          "**확인하지 않은 연동 의존.** README에 따르면 일부는 실제 환경에서 실행된 적이 없습니다.",
          "**WSL2에서 /mnt/c에 클론.** README는 Linux 홈 폴더를 권합니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**이미 SIEM이나 EDR을 운영하며** 자체 인프라에서 에이전트의 도움을 받으려는 팀.",
          "**컨테이너 운영에 익숙하고** 데이터베이스, 비밀 정보, 백업을 관리할 수 있는 사람.",
          "**보안 에이전트의 구성을 배우려는 연구실과 학습자**로서, 취급 권한이 있는 시험 데이터를 쓰는 경우."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "대안",
        itemHeadings: true,
        columns: [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Agent Zero](/ko/power-local-llm/agent-zero-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "코드를 작성하는 범용 자율 에이전트"
          },
          {
            "앱": "[Frona](/ko/power-local-llm/frona-review)",
            "플랫폼": "Linux 서버, Mac",
            "라이선스": "BSL 1.1",
            "주요 차이": "샌드박스 에이전트를 갖춘 개인 비서"
          },
          {
            "앱": "[IntentKit](/ko/power-local-llm/intentkit-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "협업하는 에이전트 팀 구성"
          }
        ],
        note: "디렉터리의 같은 분류에 있는 범용 에이전트 플랫폼이며 SOC 제품이 아닙니다. 라이선스와 플랫폼은 각 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Vigil이 SIEM을 대체합니까?",
            a: "아닙니다. README에 따르면 기존 도구의 탐지 결과를 다루며 원시 로그를 수집하거나 보관하지 않습니다."
          },
          {
            q: "탐지 규칙이 포함됩니까?",
            a: "아닙니다. Sigma나 Splunk ESCU 같은 규칙은 따로 받아 검색과 커버리지 분석용으로 색인하며, Vigil이 실행하지 않습니다."
          },
          {
            q: "DeepTempo의 LogLM이 필수입니까?",
            a: "아닙니다. 다른 연동처럼 연결하는 선택형 탐지 계층으로 설명됩니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Vigil은 직접 호스팅하는 보안 대응 대기열에 AI 에이전트를 배치하는, 야심 차고 개발이 활발하며 허용적 라이선스를 가진 선택지입니다. 그만큼 실제 운영 작업, 모델 선택, 커넥터 동작 확인이 필요합니다. 먼저 시험 데이터로 써 보고, 결론과 차단 제안은 검증되지 않은 것으로 다루십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Vigil 공식 첫 페이지](https://vigilsoc.org), 2027년 1월 1일 확인.",
          "[GitHub README](https://github.com/Vigil-SOC/vigil#readme): 설치, 제한, 연동, 라이선스.",
          "[1.4.1 릴리스](https://github.com/Vigil-SOC/vigil/releases/tag/v1.4.1), 2026년 12월 18일.",
          "[개인정보 처리방침](https://vigilsoc.org/privacy/)과 [이용약관](https://vigilsoc.org/terms/).",
          "[배포 가이드](https://vigilsoc.org/docs/deployment/)와 [게이트웨이 문서](https://vigilsoc.org/docs/bifrost/).",
          "[DeepTempo 개인정보 고지](https://www.deeptempo.ai/privacy-policy): 회사명 근거."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review): 범용 로컬 에이전트.",
          "[Frona 리뷰](/ko/power-local-llm/frona-review): 내 서버에서 도는 샌드박스 에이전트.",
          "[IntentKit 리뷰](/ko/power-local-llm/intentkit-review): 자체 호스팅 에이전트 팀.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
