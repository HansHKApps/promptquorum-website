// PentAGI review
// Slug: pentagi-review
// Sources read 2026-12-25 (no hands-on testing): https://pentagi.com, https://github.com/vxcontrol/pentagi, https://github.com/vxcontrol/pentagi/blob/main/EULA.md, https://pentagi.com/privacy/, https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0, https://github.com/vxcontrol/pentagi/issues/477
// No pictures (owner rule 2026-12-25).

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
    originalSource: "https://pentagi.com",
    nugget: {
      angle: "AI pentest agents on your own server",
      fact: "Per its README, PentAGI runs on your own servers with 10+ cloud providers, your own OpenAI-compatible gateway or local models through Ollama or vLLM, and its agents run 20+ security tools in an isolated Docker sandbox.",
      sourceUrl: "https://github.com/vxcontrol/pentagi",
      readDate: "2027-01-01"
    },
    theme: "Local AI Agents & Tool Use",
    title: "PentAGI Review: AI Pentest Agents on Your Own Server",
    seoTitle: "PentAGI Review: AI Pentest Agents on Your Own Server",
    intro: "[PentAGI](https://pentagi.com) puts a team of AI agents on your own server: you describe an authorised target, and they plan the work, run security tools inside a Docker sandbox and write a report. It is MIT-licensed, works with cloud or local models, and is only for systems you own or have explicit written permission to test.",
    metaDescription: "PentAGI review: open-source AI agents run 20+ security tools in a Docker sandbox on your own server, with cloud or local models. Setup and hardware needs.",
    twitterDescription: "PentAGI runs AI pentest agents on your own server, with local models through Ollama or vLLM. Setup, hardware needs and what to check first.",
    audience: "Security staff and administrators who want to host an agent platform themselves and plan to use local models.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pentagi review",
    targetKeywords: [
      "pentagi review",
      "pentagi ollama",
      "pentagi install",
      "pentagi local llm",
      "pentagi requirements",
      "vxcontrol pentagi",
      "self-hosted ai pentest"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PentAGI runs a team of AI agents on your own server that carry out authorised penetration tests in a Docker sandbox and hand you a report.** **You can point it at cloud providers or at local models through Ollama or vLLM.**",
    quickAnswerTop: {
      en: {
        question: "Can PentAGI run with local models?",
        answer: "Yes. PentAGI runs on your own server and the [README](https://github.com/vxcontrol/pentagi) documents Ollama and vLLM for local models. It asks for a much larger context window than Ollama’s defaults and describes custom models with 110K context.",
        bullets: [
          "Needs Docker and Docker Compose, or Podman.",
          "The platform minimum excludes the model itself.",
          "Only for authorised testing."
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
        label: "Before You Install PentAGI",
        anchor: "before-you-install"
      },
      {
        label: "What Is PentAGI?",
        anchor: "what-is-pentagi"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up PentAGI",
        anchor: "setup"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Key Features",
        anchor: "key-features"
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
        label: "Limits",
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
            text: "PentAGI takes a target and a goal in plain language, lets several AI agents plan and run the test in a container, and writes a report."
          },
          {
            type: "plain-terms",
            text: "It is a small security team in software that you host yourself: you say what you are allowed to test and it works through the steps."
          }
        ],
        items: [
          "Hosting: your own server with Docker; web console included.",
          "Models: cloud providers, your own compatible gateway, or local Ollama and vLLM.",
          "Licence: MIT code plus an end user agreement; a paid Enterprise edition exists.",
          "Version: 2.3.0 of 8 December 2026, the latest upstream update.",
          "Data: flow content stays local unless a cloud feature or provider receives it; update checks report a summary."
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on the sources listed below, read on 25 December 2026. PromptQuorum has not installed or tested PentAGI."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install PentAGI",
        content: "**Check the update setting, Docker access and your model’s context first.**",
        items: [
          "The [privacy policy](https://pentagi.com/privacy/) says the server sends version, platform and a summary of settings and usage every three hours. `UPDATE_CHECK_INTERVAL=0` stops the server checks, not the installer’s.",
          "Local models: the [README](https://github.com/vxcontrol/pentagi) names a 110K context size and gives a 32B example that needs about 71 GB of video memory.",
          "Small models: the maker calls execution monitoring and task planning essential below 32B parameters, at two to three times the tokens and time.",
          "Be careful: access to the Docker socket is close to root access on the host. The README recommends a separate worker machine for agent containers.",
          "Alternatives: [Strix](/power-local-llm/strix-review) for a command-line tool, or [garak](/power-local-llm/garak-review) if the target is a language model."
        ],
        note: "Read on 25 December 2026. Figures on model needs are the maker’s."
      },
      overview: {
        id: "what-is-pentagi",
        title: "What Is PentAGI?",
        content: [
          "**PentAGI is developed by VXControl, a company in Dubai, as a multi-agent system for authorised penetration testing.** According to the README, you describe a target and a goal, agents plan and execute steps with more than 20 security tools in an isolated Docker container, and a report is produced. These are the maker’s statements.",
          "Results and earlier approaches are stored in PostgreSQL with vector search, and an optional knowledge graph links hosts and findings. REST and GraphQL interfaces allow automation."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The open-source edition is free; you supply the server and the model.**"
        ],
        columns: [
          "Item",
          "Details"
        ],
        rows: [
          {
            Item: "Install",
            Details: "[pentagi.com](https://pentagi.com) installer for Linux, macOS, Windows (Docker Compose)"
          },
          {
            Item: "Website",
            Details: "[pentagi.com](https://pentagi.com)"
          },
          {
            Item: "Source code",
            Details: "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            Item: "Version",
            Details: "[2.3.0, 8 December 2026](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            Item: "Last update",
            Details: "8 December 2026 (release)"
          },
          {
            Item: "Privacy policy",
            Details: "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        note: "The documented minimum is 2 vCPU, 4 GB RAM and 20 GB of free disk, plus internet access for images and updates. The README also notes that macOS may flag a downloaded installer as malware and says to use only official links; the maintainers report no detections in their checks."
      },
      setup: {
        id: "setup",
        title: "How to Set Up PentAGI",
        content: [
          "**The README offers an interactive installer for Linux, macOS and Windows.**"
        ],
        numberedItems: [
          "Install Docker with Docker Compose, or Podman.",
          "Download the installer for your system from the links in the [README](https://github.com/vxcontrol/pentagi) and unzip it.",
          "Run it with access to the Docker API. The README recommends root for production and warns that membership in the `docker` group grants root-equivalent rights.",
          "Choose at least one model provider, for example a cloud key or your Ollama server.",
          "Open the web console, go to Flows and create a new flow in Automation or Assistant mode.",
          "Describe the authorised target, the scope and the result you expect."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        columns: [
          "Part",
          "Documented need"
        ],
        rows: [
          {
            Part: "Platform",
            "Documented need": "2 vCPU, 4 GB RAM, 20 GB free disk, plus Docker"
          },
          {
            Part: "Network",
            "Documented need": "Internet access to download images and updates"
          },
          {
            Part: "Local model",
            "Documented need": "Not included in the platform minimum; the README example with QwQ 32B FP16 needs about 71.3 GB of video memory"
          },
          {
            Part: "Production",
            "Documented need": "README recommends a separate worker machine for the agent containers"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        columns: [
          "Runtime",
          "What the README documents"
        ],
        rows: [
          {
            Runtime: "Ollama",
            "What the README documents": "Set `OLLAMA_SERVER_URL` and `OLLAMA_SERVER_MODEL`; create a model with a larger `num_ctx` through a Modelfile"
          },
          {
            Runtime: "vLLM",
            "What the README documents": "A vLLM guide with Qwen3.5-27B-FP8 for production local use"
          },
          {
            Runtime: "llama.cpp, SGLang",
            "What the README documents": "Through the OpenAI-compatible endpoint; a matching tool-call parser and chat template may be needed"
          }
        ],
        note: "The README says PentAGI uses a 110K context for safety margin, and that `num_ctx` is set when the Ollama model is created."
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: [
          "A first prompt from the README, translated here only in the text around it:",
          "`Assess https://target.example for common web application weaknesses. Focus on authentication, file handling and injection. Stay within this target and report confirmed findings with reproduction steps.`"
        ],
        items: [
          "**Templates.** Save a prompt as a flow template for similar assessments.",
          "**Assistant mode.** Steer an investigation step by step, optionally letting it delegate to sub-agents.",
          "**APIs.** REST and GraphQL with bearer tokens for automation."
        ]
      },
      features: {
        id: "key-features",
        title: "Key Features",
        items: [
          "**Agent roles.** Separate agents for research, coding, installation and testing.",
          "**Sandbox.** Commands run in containers, not on the host.",
          "**Memory.** Stored results can be searched by later runs.",
          "**Limits.** Turn limits and repeat detection stop stuck agents.",
          "**Reports.** Web view with Markdown and PDF download."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Data of your runs stays in your installation unless you send it on.** The privacy policy says prompts and results go to the AI providers and search engines you configure, and to PentAGI Cloud only for features that use it. With a local model and no such services, the model traffic stays on your network.",
          "The [End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md), version 1.0 of 2 December 2026, applies on top of the MIT licence to the Docker images and web interface. It allows use only for lawful penetration testing with permission and places responsibility for agent actions on the user."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Too small a context window.** In [issue 477](https://github.com/vxcontrol/pentagi/issues/477) a maintainer answers a user report of stalled runs (tool calls came back as plain text): Ollama gives a model 4K tokens on a machine without a GPU and cuts the rest without an error, while the first agent prompts already take 3K to 9K.",
          "**Expecting a small model to finish every job.** The same reply (reproduced with 2.3.0) suggests `qwen2.5:7b` with `OLLAMA_CONTEXT_LENGTH=32000` and says a model of that size will finish only part of the flows. PentAGI does not guess tool calls from plain text.",
          "**Wrong tool-call parser.** For llama.cpp, SGLang or vLLM the README says a missing or mismatched parser can corrupt tool calls; test the provider with `ctester` first.",
          "**Small models without supervision.** The README calls execution monitoring and task planning essential below 32B parameters, at two to three times the tokens and time.",
          "**macOS warning.** The README says macOS may flag a downloaded installer; use only the official links and verify the source before allowing it."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Security teams** that want to host the platform on their own servers.",
          "**Researchers** with written permission for the targets they test.",
          "**Operators with a strong GPU or a cloud model,** given the context requirement."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limits",
        items: [
          "**No guarantee.** A finished report does not show that a system is secure.",
          "**Not a simulation product.** The README says it is not a breach and attack simulation tool with predefined campaigns."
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
            App: "[Strix](/power-local-llm/strix-review)",
            Platforms: "macOS / Windows / Linux + Docker",
            License: "Apache-2.0",
            "Key difference": "Command-line tool for testing applications, lighter to set up"
          },
          {
            App: "[garak](/power-local-llm/garak-review)",
            Platforms: "macOS / Windows / Linux",
            License: "Apache-2.0",
            "Key difference": "Tests a language model for weaknesses rather than a system"
          }
        ],
        note: "These tools differ in scope."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is PentAGI free?",
            a: "The open-source edition under MIT is free. PentAGI Enterprise is proprietary; the release notes mention a free key for personal, non-commercial evaluation."
          },
          {
            q: "Does PentAGI need the internet?",
            a: "The README lists internet access for images and updates. It also describes air-gapped use with local inference as a goal of its supervision features."
          },
          {
            q: "Who is behind PentAGI?",
            a: "VXControl L.L.C-FZ, a company registered in the Meydan Free Zone in Dubai, per the privacy policy and terms."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "PentAGI suits teams that want a full self-hosted platform and can operate Docker safely. Plan model hardware around the context requirement, decide on update checks before first start and test only with written permission."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[PentAGI website](https://pentagi.com) — official site, read 25 December 2026",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README: requirements, installation and local models",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — acceptable use and data statements",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — data handling and update checks",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — current version, 8 December 2026",
          "[GitHub issue 477](https://github.com/vxcontrol/pentagi/issues/477) — user report and maintainer reply on local Ollama tool calls, closed 28 December 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Strix Review](/power-local-llm/strix-review) — a command-line agent tool for application testing.",
          "[garak Review](/power-local-llm/garak-review) — a scanner for testing language models.",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "PentAGI Review: AI Pentest Agents on Your Own Server",
      description: "PentAGI review: open-source AI agents run 20+ security tools in a Docker sandbox on your own server, with cloud or local models. Setup and hardware needs.",
      url: "https://www.promptquorum.com/power-local-llm/pentagi-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "PentAGI",
          url: "https://pentagi.com"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/pentagi-review"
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
          name: "PentAGI Review",
          item: "https://www.promptquorum.com/power-local-llm/pentagi-review"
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
    title: "PentAGI Rezension: KI-Pentest-Agenten auf eigenem Server",
    seoTitle: "PentAGI Rezension: KI-Pentest-Agenten auf eigenem Server",
    intro: "[PentAGI](https://pentagi.com) stellt ein Team von KI-Agenten auf Ihren eigenen Server: Sie beschreiben ein autorisiertes Ziel, die Agenten planen die Arbeit, führen Sicherheitswerkzeuge in einer Docker-Sandbox aus und schreiben einen Bericht. Der Code steht unter der MIT-Lizenz, läuft mit Cloud- oder lokalen Modellen und ist nur für Systeme gedacht, die Ihnen gehören oder für die eine ausdrückliche schriftliche Erlaubnis vorliegt.",
    metaDescription: "PentAGI Rezension: Open-Source-KI-Agenten führen über 20 Sicherheitstools in einer Docker-Sandbox auf Ihrem Server aus, mit Cloud- oder lokalen Modellen.",
    twitterDescription: "PentAGI betreibt KI-Pentest-Agenten auf Ihrem Server, auch mit lokalen Modellen über Ollama oder vLLM. Einrichtung, Hardwarebedarf und Prüfpunkte.",
    audience: "Sicherheitsverantwortliche und Administratoren, die eine Agentenplattform selbst betreiben und lokale Modelle nutzen wollen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pentagi rezension",
    targetKeywords: [
      "pentagi rezension",
      "pentagi ollama",
      "pentagi installieren",
      "pentagi lokales llm",
      "pentagi anforderungen",
      "vxcontrol pentagi",
      "ki pentest selbst hosten"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PentAGI lässt auf Ihrem eigenen Server ein Team von KI-Agenten autorisierte Penetrationstests in einer Docker-Sandbox durchführen und liefert einen Bericht.** **Als Modelle dienen Cloud-Anbieter oder lokale Modelle über Ollama oder vLLM.**",
    quickAnswerTop: {
      de: {
        question: "Läuft PentAGI mit lokalen Modellen?",
        answer: "Ja. PentAGI läuft auf Ihrem eigenen Server, und das [README](https://github.com/vxcontrol/pentagi) dokumentiert Ollama und vLLM für lokale Modelle. Es verlangt ein deutlich größeres Kontextfenster als die Ollama-Voreinstellungen und beschreibt eigene Modelle mit 110K Kontext.",
        bullets: [
          "Benötigt Docker mit Docker Compose oder Podman.",
          "Die Mindestanforderungen enthalten das Modell nicht.",
          "Nur für genehmigte Tests."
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
        label: "Vor der Installation von PentAGI",
        anchor: "before-you-install"
      },
      {
        label: "Was ist PentAGI?",
        anchor: "what-is-pentagi"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "PentAGI einrichten",
        anchor: "setup"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware"
      },
      {
        label: "Lokale Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Wichtige Funktionen",
        anchor: "key-features"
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
        label: "Für wen es sich eignet",
        anchor: "who-should-use"
      },
      {
        label: "Grenzen",
        anchor: "limits"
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
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "PentAGI nimmt Ziel und Auftrag in Alltagssprache entgegen, lässt mehrere KI-Agenten den Test in einem Container planen und ausführen und erstellt einen Bericht."
          },
          {
            type: "plain-terms",
            text: "Es ist eine kleine Sicherheitsabteilung als Software, die Sie selbst betreiben: Sie nennen, was Sie testen dürfen, und sie arbeitet die Schritte ab."
          }
        ],
        items: [
          "Betrieb: eigener Server mit Docker; Webkonsole inbegriffen.",
          "Modelle: Cloud-Anbieter, eigener kompatibler Gateway oder lokal Ollama und vLLM.",
          "Lizenz: MIT-Code plus Endnutzervereinbarung; dazu eine kostenpflichtige Enterprise-Edition.",
          "Version: 2.3.0 vom 8. Dezember 2026, das letzte Update des Projekts.",
          "Daten: Inhalte bleiben lokal, sofern kein Cloud-Dienst oder Anbieter sie erhält; Update-Checks melden eine Zusammenfassung."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Rezension beruht auf den unten genannten Quellen, gelesen am 25. Dezember 2026. PromptQuorum hat PentAGI weder installiert noch getestet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von PentAGI",
        content: "**Prüfen Sie zuerst Update-Einstellung, Docker-Zugriff und den Kontext Ihres Modells.**",
        items: [
          "Laut [Datenschutzerklärung](https://pentagi.com/privacy/) sendet der Server alle drei Stunden Version, Plattform und eine Zusammenfassung von Einstellungen und Nutzung. `UPDATE_CHECK_INTERVAL=0` stoppt die Server-Checks, nicht die des Installers.",
          "Lokale Modelle: Das [README](https://github.com/vxcontrol/pentagi) nennt 110K Kontext und zeigt ein 32B-Beispiel mit rund 71 GB Grafikspeicher.",
          "Kleine Modelle: Unter 32B Parametern nennt der Hersteller Ausführungsüberwachung und Aufgabenplanung unverzichtbar, bei zwei- bis dreifachem Token- und Zeitbedarf.",
          "Vorsicht: Zugriff auf den Docker-Socket kommt Root-Rechten auf dem Host nahe. Das README empfiehlt eine separate Worker-Maschine für Agenten-Container.",
          "Alternativen: [Strix](/de/power-local-llm/strix-review) als Kommandozeilenwerkzeug oder [garak](/de/power-local-llm/garak-review), wenn das Ziel ein Sprachmodell ist."
        ],
        note: "Gelesen am 25. Dezember 2026. Angaben zum Modellbedarf stammen vom Hersteller."
      },
      overview: {
        id: "what-is-pentagi",
        title: "Was ist PentAGI?",
        content: [
          "**PentAGI wird von VXControl, einem Unternehmen in Dubai, als Multi-Agenten-System für genehmigte Penetrationstests entwickelt.** Laut README beschreiben Sie Ziel und Auftrag, die Agenten planen und führen Schritte mit über 20 Sicherheitswerkzeugen in einem isolierten Docker-Container aus und erstellen einen Bericht. Das sind Herstellerangaben.",
          "Ergebnisse und frühere Vorgehensweisen liegen in PostgreSQL mit Vektorsuche, ein optionaler Wissensgraph verknüpft Hosts und Funde. REST und GraphQL erlauben Automatisierung."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Die Open-Source-Edition ist kostenlos; Server und Modell stellen Sie selbst.**"
        ],
        columns: [
          "Punkt",
          "Details"
        ],
        rows: [
          {
            Punkt: "Installation",
            Details: "Installer von [pentagi.com](https://pentagi.com) für Linux, macOS, Windows (Docker Compose)"
          },
          {
            Punkt: "Website",
            Details: "[pentagi.com](https://pentagi.com)"
          },
          {
            Punkt: "Quellcode",
            Details: "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            Punkt: "Version",
            Details: "[2.3.0, 8. Dezember 2026](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            Punkt: "Letztes Update",
            Details: "8. Dezember 2026 (Release)"
          },
          {
            Punkt: "Datenschutzerklärung",
            Details: "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        note: "Dokumentiertes Minimum sind 2 vCPU, 4 GB RAM und 20 GB freier Speicher, dazu Internet für Images und Updates. Das README weist außerdem darauf hin, dass macOS einen Installer als Schadsoftware melden kann, und rät zu offiziellen Links; die Betreuer berichten, in ihren Prüfungen nichts gefunden zu haben."
      },
      setup: {
        id: "setup",
        title: "PentAGI einrichten",
        content: [
          "**Das README bietet einen interaktiven Installer für Linux, macOS und Windows.**"
        ],
        numberedItems: [
          "Docker mit Docker Compose oder Podman installieren.",
          "Den Installer für Ihr System über die Links im [README](https://github.com/vxcontrol/pentagi) herunterladen und entpacken.",
          "Mit Zugriff auf die Docker-API ausführen. Für den Produktivbetrieb empfiehlt das README Root und warnt, dass die Gruppe `docker` Root-gleiche Rechte gibt.",
          "Mindestens einen Modellanbieter wählen, etwa einen Cloud-Schlüssel oder Ihren Ollama-Server.",
          "Die Web-Konsole öffnen, zu Flows gehen und einen neuen Flow im Modus Automation oder Assistant anlegen.",
          "Das autorisierte Ziel, den Umfang und das erwartete Ergebnis beschreiben."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardwareanforderungen",
        columns: [
          "Teil",
          "Dokumentierter Bedarf"
        ],
        rows: [
          {
            Teil: "Plattform",
            "Dokumentierter Bedarf": "2 vCPU, 4 GB RAM, 20 GB freier Speicher, dazu Docker"
          },
          {
            Teil: "Netzwerk",
            "Dokumentierter Bedarf": "Internetzugang zum Laden von Images und Updates"
          },
          {
            Teil: "Lokales Modell",
            "Dokumentierter Bedarf": "Nicht im Plattform-Minimum enthalten; das README-Beispiel mit QwQ 32B FP16 braucht rund 71,3 GB Grafikspeicher"
          },
          {
            Teil: "Produktivbetrieb",
            "Dokumentierter Bedarf": "Das README empfiehlt eine separate Worker-Maschine für die Agenten-Container"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Lokale Modelle",
        columns: [
          "Laufzeit",
          "Was das README dokumentiert"
        ],
        rows: [
          {
            Laufzeit: "Ollama",
            "Was das README dokumentiert": "`OLLAMA_SERVER_URL` und `OLLAMA_SERVER_MODEL` setzen; per Modelfile ein Modell mit größerem `num_ctx` anlegen"
          },
          {
            Laufzeit: "vLLM",
            "Was das README dokumentiert": "Ein vLLM-Leitfaden mit Qwen3.5-27B-FP8 für den lokalen Produktivbetrieb"
          },
          {
            Laufzeit: "llama.cpp, SGLang",
            "Was das README dokumentiert": "Über den OpenAI-kompatiblen Endpunkt; eventuell sind passender Tool-Call-Parser und Chat-Template nötig"
          }
        ],
        note: "Laut README nutzt PentAGI als Sicherheitsreserve 110K Kontext; `num_ctx` wird beim Anlegen des Ollama-Modells festgelegt."
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: [
          "Ein erster Prompt nach dem Beispiel im README:",
          "`Assess https://target.example for common web application weaknesses. Focus on authentication, file handling and injection. Stay within this target and report confirmed findings with reproduction steps.`"
        ],
        items: [
          "**Vorlagen.** Einen Prompt als Flow-Vorlage für ähnliche Prüfungen speichern.",
          "**Assistant-Modus.** Eine Untersuchung Schritt für Schritt lenken, auf Wunsch mit Delegation an Unter-Agenten.",
          "**APIs.** REST und GraphQL mit Bearer-Token zur Automatisierung."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtige Funktionen",
        items: [
          "**Agentenrollen.** Eigene Agenten für Recherche, Programmierung, Installation und Tests.",
          "**Sandbox.** Befehle laufen in Containern, nicht auf dem Host.",
          "**Gedächtnis.** Gespeicherte Ergebnisse sind in späteren Läufen durchsuchbar.",
          "**Grenzen.** Rundenlimits und Wiederholungserkennung stoppen festhängende Agenten.",
          "**Berichte.** Webansicht mit Download als Markdown und PDF."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Die Daten Ihrer Läufe bleiben in Ihrer Installation, solange Sie sie nicht weitergeben.** Laut Datenschutzerklärung gehen Prompts und Ergebnisse an die konfigurierten KI-Anbieter und Suchdienste und an PentAGI Cloud nur bei Funktionen, die sie nutzen. Mit lokalem Modell und ohne solche Dienste bleibt der Modellverkehr in Ihrem Netz.",
          "Die [Endnutzervereinbarung](https://github.com/vxcontrol/pentagi/blob/main/EULA.md), Version 1.0 vom 2. Dezember 2026, gilt für Docker-Images und Weboberfläche zusätzlich zur MIT-Lizenz. Sie erlaubt nur rechtmäßige, genehmigte Penetrationstests und weist die Verantwortung für Aktionen der Agenten dem Nutzer zu."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Zu kleines Kontextfenster.** In [Issue 477](https://github.com/vxcontrol/pentagi/issues/477) antwortet ein Maintainer auf einen Nutzerbericht über stockende Läufe (Werkzeugaufrufe kamen als Klartext zurück), dass Ollama einem Modell auf einem Rechner ohne GPU 4K Token gibt und den Rest ohne Fehlermeldung abschneidet, während schon die ersten Agenten-Prompts 3K bis 9K belegen.",
          "**Erwarten, dass ein kleines Modell jede Aufgabe beendet.** Dieselbe Antwort (mit 2.3.0 nachgestellt) empfiehlt `qwen2.5:7b` mit `OLLAMA_CONTEXT_LENGTH=32000` und sagt, ein Modell dieser Größe beende nur einen Teil der Flows. PentAGI errät keine Werkzeugaufrufe aus Klartext.",
          "**Falscher Tool-Call-Parser.** Bei llama.cpp, SGLang oder vLLM kann laut README ein fehlender oder unpassender Parser Werkzeugaufrufe beschädigen; den Anbieter zuerst mit `ctester` prüfen.",
          "**Kleine Modelle ohne Aufsicht.** Unter 32B Parametern nennt das README Ausführungsüberwachung und Aufgabenplanung unverzichtbar, bei zwei- bis dreifachem Token- und Zeitbedarf.",
          "**macOS-Warnung.** Laut README kann macOS einen heruntergeladenen Installer melden; nur die offiziellen Links nutzen und die Quelle vor dem Zulassen prüfen."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es sich eignet",
        items: [
          "**Sicherheitsteams,** die die Plattform auf eigenen Servern betreiben wollen.",
          "**Forschende** mit schriftlicher Erlaubnis für ihre Testziele.",
          "**Betreiber mit starker GPU oder Cloud-Modell,** wegen des Kontextbedarfs."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Grenzen",
        items: [
          "**Keine Garantie.** Ein fertiger Bericht belegt nicht, dass ein System sicher ist.",
          "**Kein Simulationsprodukt.** Laut README ist es kein Breach-and-Attack-Simulation-Werkzeug mit vordefinierten Kampagnen."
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
            App: "[Strix](/de/power-local-llm/strix-review)",
            Plattformen: "macOS / Windows / Linux + Docker",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Kommandozeilenwerkzeug für Anwendungstests, einfacher einzurichten"
          },
          {
            App: "[garak](/de/power-local-llm/garak-review)",
            Plattformen: "macOS / Windows / Linux",
            Lizenz: "Apache-2.0",
            "Wichtigster Unterschied": "Prüft ein Sprachmodell auf Schwächen statt ein System"
          }
        ],
        note: "Die Werkzeuge haben unterschiedliche Aufgaben."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist PentAGI kostenlos?",
            a: "Die Open-Source-Edition unter MIT ist kostenlos. PentAGI Enterprise ist proprietär; die Release-Notizen nennen einen kostenlosen Schlüssel zur privaten, nicht kommerziellen Erprobung."
          },
          {
            q: "Braucht PentAGI Internet?",
            a: "Das README nennt Internet für Images und Updates und beschreibt den abgeschotteten Betrieb mit lokalen Modellen als Ziel seiner Überwachungsfunktionen."
          },
          {
            q: "Wer steht hinter PentAGI?",
            a: "VXControl L.L.C-FZ, laut Datenschutzerklärung und Bedingungen in der Meydan Free Zone in Dubai registriert."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "PentAGI passt zu Teams, die eine vollständige selbst gehostete Plattform wollen und Docker sicher betreiben können. Planen Sie die Modell-Hardware nach dem Kontextbedarf, entscheiden Sie vor dem ersten Start über Update-Checks und testen Sie nur mit schriftlicher Erlaubnis."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[PentAGI website](https://pentagi.com) — offizielle Website, gelesen am 25. Dezember 2026",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README: Anforderungen, Installation, lokale Modelle",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — zulässige Nutzung und Datenangaben",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — Datenverarbeitung und Update-Checks",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — aktuelle Version vom 8. Dezember 2026",
          "[GitHub-Issue 477](https://github.com/vxcontrol/pentagi/issues/477) — Nutzerbericht und Antwort eines Maintainers zu Werkzeugaufrufen mit lokalem Ollama, geschlossen am 28. Dezember 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Strix Rezension](/de/power-local-llm/strix-review) — Agentenwerkzeug für die Kommandozeile zum Testen von Anwendungen.",
          "[garak Rezension](/de/power-local-llm/garak-review) — Scanner zum Prüfen von Sprachmodellen.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — das vollständige Verzeichnis lokaler KI-Werkzeuge."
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
    title: "Avis PentAGI : des agents IA de pentest sur votre serveur",
    seoTitle: "Avis PentAGI : des agents IA de pentest sur votre serveur",
    intro: "[PentAGI](https://pentagi.com) installe une équipe d’agents IA sur votre propre serveur : vous décrivez une cible autorisée, ils planifient le travail, lancent des outils de sécurité dans un bac à sable Docker et rédigent un rapport. Le code est sous licence MIT, fonctionne avec des modèles cloud ou locaux et ne vise que les systèmes qui vous appartiennent ou pour lesquels vous avez une autorisation écrite explicite.",
    metaDescription: "Avis PentAGI : des agents IA open source lancent plus de 20 outils de sécurité en bac à sable Docker sur votre serveur, modèles cloud ou locaux.",
    twitterDescription: "PentAGI fait tourner des agents IA de pentest sur votre serveur, y compris avec Ollama ou vLLM. Installation, matériel et points à vérifier.",
    audience: "Responsables sécurité et administrateurs qui veulent héberger eux-mêmes une plateforme d’agents et utiliser des modèles locaux.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis pentagi",
    targetKeywords: [
      "avis pentagi",
      "pentagi ollama",
      "installer pentagi",
      "pentagi llm local",
      "pentagi configuration requise",
      "vxcontrol pentagi",
      "pentest ia auto-hébergé"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PentAGI fait travailler sur votre serveur une équipe d’agents IA qui mènent des tests d’intrusion autorisés dans un bac à sable Docker et vous remettent un rapport.** **Vous pouvez utiliser des fournisseurs cloud ou des modèles locaux via Ollama ou vLLM.**",
    quickAnswerTop: {
      fr: {
        question: "PentAGI fonctionne-t-il avec des modèles locaux ?",
        answer: "Oui. PentAGI tourne sur votre serveur et le [README](https://github.com/vxcontrol/pentagi) documente Ollama et vLLM pour les modèles locaux. Il demande une fenêtre de contexte bien plus grande que les réglages par défaut d’Ollama et décrit des modèles personnalisés avec 110K de contexte.",
        bullets: [
          "Nécessite Docker avec Docker Compose, ou Podman.",
          "Le minimum de la plateforme n’inclut pas le modèle.",
          "Réservé aux tests autorisés."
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
        label: "Avant d’installer PentAGI",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que PentAGI ?",
        anchor: "what-is-pentagi"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer PentAGI",
        anchor: "setup"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware"
      },
      {
        label: "Modèles locaux pris en charge",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Fonctions principales",
        anchor: "key-features"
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
        label: "À qui il s’adresse",
        anchor: "who-should-use"
      },
      {
        label: "Limites",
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
        label: "Lectures associées",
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
            text: "PentAGI reçoit une cible et un objectif en langage courant, fait planifier et exécuter le test par plusieurs agents IA dans un conteneur, puis rédige un rapport."
          },
          {
            type: "plain-terms",
            text: "C’est une petite équipe de sécurité logicielle que vous hébergez : vous indiquez ce que vous avez le droit de tester et elle déroule les étapes."
          }
        ],
        items: [
          "Hébergement : votre propre serveur avec Docker ; console web incluse.",
          "Modèles : fournisseurs cloud, passerelle compatible, ou Ollama et vLLM en local.",
          "Licence : code MIT plus contrat d’utilisateur final ; une édition Enterprise payante existe.",
          "Version : 2.3.0 du 8 décembre 2026, dernière mise à jour du projet.",
          "Données : le contenu reste local sauf envoi à un service cloud ou fournisseur ; les vérifications de mise à jour transmettent un résumé."
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis repose sur les sources listées ci-dessous, lues le 25 décembre 2026. PromptQuorum n’a ni installé ni testé PentAGI."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer PentAGI",
        content: "**Vérifiez d’abord le réglage de mise à jour, l’accès Docker et le contexte de votre modèle.**",
        items: [
          "La [politique de confidentialité](https://pentagi.com/privacy/) indique que le serveur envoie toutes les trois heures version, plateforme et résumé des réglages et de l’usage. `UPDATE_CHECK_INTERVAL=0` arrête les vérifications du serveur, pas celles de l’installateur.",
          "Modèles locaux : le [README](https://github.com/vxcontrol/pentagi) cite un contexte de 110K et un exemple 32B demandant environ 71 Go de mémoire vidéo.",
          "Petits modèles : sous 32B de paramètres, l’éditeur juge indispensables la surveillance d’exécution et la planification des tâches, pour deux à trois fois plus de jetons et de temps.",
          "Prudence : l’accès au socket Docker équivaut presque à un accès root à la machine. Le README recommande une machine worker séparée.",
          "Alternatives : [Strix](/fr/power-local-llm/strix-review) en ligne de commande, ou [garak](/fr/power-local-llm/garak-review) si la cible est un modèle de langage."
        ],
        note: "Lu le 25 décembre 2026. Les chiffres sur les modèles viennent de l’éditeur."
      },
      overview: {
        id: "what-is-pentagi",
        title: "Qu’est-ce que PentAGI ?",
        content: [
          "**PentAGI est développé par VXControl, société de Dubaï, comme système multi-agents pour des tests d’intrusion autorisés.** Selon le README, vous décrivez cible et objectif, les agents planifient et exécutent les étapes avec plus de 20 outils de sécurité dans un conteneur Docker isolé, puis produisent un rapport. Ce sont les déclarations de l’éditeur.",
          "Les résultats et approches passées sont stockés dans PostgreSQL avec recherche vectorielle, et un graphe de connaissances optionnel relie hôtes et constats. Des interfaces REST et GraphQL permettent l’automatisation."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**L’édition open source est gratuite ; vous fournissez le serveur et le modèle.**"
        ],
        columns: [
          "Élément",
          "Détails"
        ],
        rows: [
          {
            "Élément": "Installation",
            "Détails": "Installateur [pentagi.com](https://pentagi.com) pour Linux, macOS, Windows (Docker Compose)"
          },
          {
            "Élément": "Site web",
            "Détails": "[pentagi.com](https://pentagi.com)"
          },
          {
            "Élément": "Code source",
            "Détails": "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            "Élément": "Version",
            "Détails": "[2.3.0, 8 décembre 2026](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            "Élément": "Dernière mise à jour",
            "Détails": "8 décembre 2026 (publication)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        note: "Le minimum documenté est de 2 vCPU, 4 Go de RAM et 20 Go d’espace libre, plus Internet pour les images et mises à jour. Le README signale aussi que macOS peut déclarer un installateur comme logiciel malveillant et demande d’utiliser les liens officiels ; les mainteneurs disent n’avoir rien détecté."
      },
      setup: {
        id: "setup",
        title: "Installer PentAGI",
        content: [
          "**Le README propose un installateur interactif pour Linux, macOS et Windows.**"
        ],
        numberedItems: [
          "Installer Docker avec Docker Compose, ou Podman.",
          "Télécharger l’installateur de votre système via les liens du [README](https://github.com/vxcontrol/pentagi) et le décompresser.",
          "Le lancer avec un accès à l’API Docker. Le README recommande root en production et prévient que le groupe `docker` donne des droits équivalents à root.",
          "Choisir au moins un fournisseur de modèle, par exemple une clé cloud ou votre serveur Ollama.",
          "Ouvrir la console web, aller dans Flows et créer un flux en mode Automation ou Assistant.",
          "Décrire la cible autorisée, le périmètre et le résultat attendu."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle",
        columns: [
          "Élément",
          "Besoin documenté"
        ],
        rows: [
          {
            "Élément": "Plateforme",
            "Besoin documenté": "2 vCPU, 4 Go de RAM, 20 Go d’espace libre, avec Docker"
          },
          {
            "Élément": "Réseau",
            "Besoin documenté": "Accès Internet pour télécharger images et mises à jour"
          },
          {
            "Élément": "Modèle local",
            "Besoin documenté": "Non compris dans le minimum ; l’exemple du README avec QwQ 32B FP16 demande environ 71,3 Go de mémoire vidéo"
          },
          {
            "Élément": "Production",
            "Besoin documenté": "Le README recommande une machine worker séparée pour les conteneurs des agents"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux pris en charge",
        columns: [
          "Moteur",
          "Ce que documente le README"
        ],
        rows: [
          {
            Moteur: "Ollama",
            "Ce que documente le README": "Définir `OLLAMA_SERVER_URL` et `OLLAMA_SERVER_MODEL` ; créer via un Modelfile un modèle avec un `num_ctx` plus grand"
          },
          {
            Moteur: "vLLM",
            "Ce que documente le README": "Un guide vLLM avec Qwen3.5-27B-FP8 pour un usage local en production"
          },
          {
            Moteur: "llama.cpp, SGLang",
            "Ce que documente le README": "Via le point d’accès compatible OpenAI ; un analyseur d’appels d’outils et un modèle de chat adaptés peuvent être nécessaires"
          }
        ],
        note: "Le README indique que PentAGI utilise 110K de contexte comme marge de sécurité et que `num_ctx` se fixe à la création du modèle Ollama."
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: [
          "Un premier prompt d’après l’exemple du README :",
          "`Assess https://target.example for common web application weaknesses. Focus on authentication, file handling and injection. Stay within this target and report confirmed findings with reproduction steps.`"
        ],
        items: [
          "**Modèles de flux.** Enregistrer un prompt pour des analyses similaires.",
          "**Mode Assistant.** Piloter une enquête pas à pas, avec délégation facultative à des sous-agents.",
          "**API.** REST et GraphQL avec jetons Bearer pour automatiser."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        items: [
          "**Rôles d’agents.** Agents distincts pour la recherche, le code, l’installation et le test.",
          "**Bac à sable.** Les commandes s’exécutent dans des conteneurs et non sur l’hôte.",
          "**Mémoire.** Les résultats enregistrés sont consultables par les analyses suivantes.",
          "**Limites.** Nombre de tours et détection de répétitions stoppent les agents bloqués.",
          "**Rapports.** Vue web avec téléchargement en Markdown et PDF."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Les données de vos analyses restent dans votre installation sauf transmission de votre part.** Selon la politique de confidentialité, requêtes et résultats vont aux fournisseurs d’IA et moteurs de recherche que vous configurez, et à PentAGI Cloud seulement pour les fonctions qui l’utilisent. Avec un modèle local et sans ces services, le trafic du modèle reste sur votre réseau.",
          "Le [contrat d’utilisateur final](https://github.com/vxcontrol/pentagi/blob/main/EULA.md), version 1.0 du 2 décembre 2026, s’ajoute à la licence MIT pour les images Docker et l’interface web. Il n’autorise que des tests d’intrusion licites et autorisés et laisse à l’utilisateur la responsabilité des actions des agents."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Fenêtre de contexte trop petite.** Dans le [ticket 477](https://github.com/vxcontrol/pentagi/issues/477), un mainteneur répond à un utilisateur dont les analyses se bloquaient (appels d’outils renvoyés en texte brut) qu’Ollama donne 4K jetons à un modèle sur une machine sans GPU et coupe le reste sans erreur, alors que les premiers prompts des agents occupent déjà 3K à 9K.",
          "**Attendre qu’un petit modèle finisse tout.** La même réponse (reproduite avec la 2.3.0) conseille `qwen2.5:7b` avec `OLLAMA_CONTEXT_LENGTH=32000` et précise qu’un modèle de cette taille ne terminera qu’une partie des flux. PentAGI ne devine pas les appels d’outils dans du texte brut.",
          "**Mauvais analyseur d’appels d’outils.** Avec llama.cpp, SGLang ou vLLM, le README signale qu’un analyseur absent ou inadapté peut corrompre les appels ; testez d’abord le fournisseur avec `ctester`.",
          "**Petits modèles sans supervision.** Le README juge la surveillance d’exécution et la planification indispensables sous 32B de paramètres, pour deux à trois fois plus de jetons et de temps.",
          "**Alerte macOS.** Selon le README, macOS peut signaler l’installateur téléchargé ; utilisez les liens officiels et vérifiez la source avant de l’autoriser."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il s’adresse",
        items: [
          "**Équipes sécurité** voulant héberger la plateforme sur leurs serveurs.",
          "**Chercheurs** disposant d’une autorisation écrite pour leurs cibles.",
          "**Exploitants avec un GPU puissant ou un modèle cloud,** vu le contexte requis."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limites",
        items: [
          "**Aucune garantie.** Un rapport terminé ne prouve pas qu’un système est sûr.",
          "**Pas un outil de simulation.** Le README dit qu’il ne s’agit pas d’un produit de simulation d’attaques à campagnes prédéfinies."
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
            Application: "[Strix](/fr/power-local-llm/strix-review)",
            Plateformes: "macOS / Windows / Linux + Docker",
            Licence: "Apache-2.0",
            "Différence principale": "Outil en ligne de commande pour tester des applications, plus simple à installer"
          },
          {
            Application: "[garak](/fr/power-local-llm/garak-review)",
            Plateformes: "macOS / Windows / Linux",
            Licence: "Apache-2.0",
            "Différence principale": "Teste les faiblesses d’un modèle de langage et non d’un système"
          }
        ],
        note: "Ces outils n’ont pas le même périmètre."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "PentAGI est-il gratuit ?",
            a: "L’édition open source sous MIT est gratuite. PentAGI Enterprise est propriétaire ; les notes de version mentionnent une clé gratuite pour une évaluation personnelle non commerciale."
          },
          {
            q: "PentAGI a-t-il besoin d’Internet ?",
            a: "Le README cite Internet pour les images et mises à jour et présente l’usage isolé avec modèles locaux comme un objectif de ses fonctions de supervision."
          },
          {
            q: "Qui est derrière PentAGI ?",
            a: "VXControl L.L.C-FZ, société enregistrée dans la Meydan Free Zone à Dubaï, selon la politique de confidentialité et les conditions."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "PentAGI convient aux équipes qui veulent une plateforme complète auto-hébergée et savent exploiter Docker sans risque. Dimensionnez le matériel selon le contexte requis, réglez les vérifications de mise à jour avant le premier démarrage et ne testez qu’avec une autorisation écrite."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[PentAGI website](https://pentagi.com) — site officiel, lu le 25 décembre 2026",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README : prérequis, installation, modèles locaux",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — usage autorisé et données",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — traitement des données et mises à jour",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — version actuelle du 8 décembre 2026",
          "[Ticket GitHub 477](https://github.com/vxcontrol/pentagi/issues/477) — retour d’utilisateur et réponse d’un mainteneur sur les appels d’outils avec Ollama local, fermé le 28 décembre 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis sur Strix](/fr/power-local-llm/strix-review) — un outil d’agents en ligne de commande pour tester des applications.",
          "[Avis sur garak](/fr/power-local-llm/garak-review) — un scanner pour tester des modèles de langage.",
          "[Répertoire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    title: "Reseña de PentAGI: agentes de pentest en tu servidor",
    seoTitle: "Reseña de PentAGI: agentes de pentest en tu servidor",
    intro: "[PentAGI](https://pentagi.com) pone un equipo de agentes de IA en tu propio servidor: describes un objetivo autorizado y los agentes planifican el trabajo, ejecutan herramientas de seguridad en un sandbox de Docker y redactan un informe. El código usa la licencia MIT, funciona con modelos en la nube o locales y solo es para sistemas propios o con permiso explícito por escrito.",
    metaDescription: "Reseña de PentAGI: agentes de IA de código abierto ejecutan más de 20 herramientas de seguridad en un sandbox Docker en tu servidor, con modelos locales.",
    twitterDescription: "PentAGI ejecuta agentes de pentest con IA en tu servidor, también con Ollama o vLLM. Instalación, hardware y qué revisar antes.",
    audience: "Responsables de seguridad y administradores que quieren alojar una plataforma de agentes y usar modelos locales.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña pentagi",
    targetKeywords: [
      "reseña pentagi",
      "pentagi ollama",
      "instalar pentagi",
      "pentagi llm local",
      "pentagi requisitos",
      "vxcontrol pentagi",
      "pentest ia autoalojado"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PentAGI ejecuta en tu propio servidor un equipo de agentes de IA que hacen pruebas de penetración autorizadas en un sandbox de Docker y te entregan un informe.** **Puedes usar proveedores en la nube o modelos locales con Ollama o vLLM.**",
    quickAnswerTop: {
      es: {
        question: "¿Funciona PentAGI con modelos locales?",
        answer: "Sí. PentAGI se ejecuta en tu servidor y el [README](https://github.com/vxcontrol/pentagi) documenta Ollama y vLLM para modelos locales. Pide una ventana de contexto mucho mayor que los valores por defecto de Ollama y describe modelos personalizados con 110K de contexto.",
        bullets: [
          "Necesita Docker con Docker Compose, o Podman.",
          "El mínimo de la plataforma no incluye el modelo.",
          "Solo para pruebas autorizadas."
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
        label: "Antes de instalar PentAGI",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es PentAGI?",
        anchor: "what-is-pentagi"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar PentAGI",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Modelos locales compatibles",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Funciones principales",
        anchor: "key-features"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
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
        label: "Límites",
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
            text: "PentAGI recibe un objetivo en lenguaje corriente, deja que varios agentes de IA planifiquen y ejecuten la prueba en un contenedor y redacta un informe."
          },
          {
            type: "plain-terms",
            text: "Es un pequeño equipo de seguridad en software que alojas tú: indicas lo que puedes probar y va ejecutando los pasos."
          }
        ],
        items: [
          "Alojamiento: tu propio servidor con Docker; incluye consola web.",
          "Modelos: proveedores en la nube, una pasarela compatible u Ollama y vLLM en local.",
          "Licencia: código MIT más un acuerdo de usuario final; existe una edición Enterprise de pago.",
          "Versión: 2.3.0 del 8 de diciembre de 2026, la última actualización del proyecto.",
          "Datos: el contenido queda en local salvo envío a la nube o a un proveedor; las comprobaciones de actualización envían un resumen."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en las fuentes citadas abajo, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado PentAGI."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar PentAGI",
        content: "**Comprueba antes el ajuste de actualización, el acceso a Docker y el contexto de tu modelo.**",
        items: [
          "La [política de privacidad](https://pentagi.com/privacy/) dice que el servidor envía cada tres horas versión, plataforma y un resumen de ajustes y uso. `UPDATE_CHECK_INTERVAL=0` detiene las del servidor, no las del instalador.",
          "Modelos locales: el [README](https://github.com/vxcontrol/pentagi) cita un contexto de 110K y un ejemplo de 32B que necesita unos 71 GB de memoria de vídeo.",
          "Modelos pequeños: por debajo de 32B parámetros el fabricante considera esenciales la supervisión de ejecución y la planificación, a cambio de dos o tres veces más tokens y tiempo.",
          "Cuidado: el acceso al socket de Docker equivale casi a ser root en la máquina. El README recomienda una máquina worker aparte.",
          "Alternativas: [Strix](/es/power-local-llm/strix-review) como herramienta de terminal, o [garak](/es/power-local-llm/garak-review) si el objetivo es un modelo de lenguaje."
        ],
        note: "Leído el 25 de diciembre de 2026. Las cifras sobre modelos son del fabricante."
      },
      overview: {
        id: "what-is-pentagi",
        title: "¿Qué es PentAGI?",
        content: [
          "**PentAGI lo desarrolla VXControl, una empresa de Dubái, como sistema multiagente para pruebas de penetración autorizadas.** Según el README, describes el objetivo, los agentes planifican y ejecutan pasos con más de 20 herramientas de seguridad en un contenedor Docker aislado y generan un informe. Son afirmaciones del fabricante.",
          "Los resultados y enfoques anteriores se guardan en PostgreSQL con búsqueda vectorial y un grafo de conocimiento opcional enlaza equipos y hallazgos. Las interfaces REST y GraphQL permiten automatizar."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**La edición de código abierto es gratuita; tú pones el servidor y el modelo.**"
        ],
        columns: [
          "Elemento",
          "Detalles"
        ],
        rows: [
          {
            Elemento: "Instalación",
            Detalles: "Instalador de [pentagi.com](https://pentagi.com) para Linux, macOS y Windows (Docker Compose)"
          },
          {
            Elemento: "Sitio web",
            Detalles: "[pentagi.com](https://pentagi.com)"
          },
          {
            Elemento: "Código fuente",
            Detalles: "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            Elemento: "Versión",
            Detalles: "[2.3.0, 8 de diciembre de 2026](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            Elemento: "Última actualización",
            Detalles: "8 de diciembre de 2026 (versión)"
          },
          {
            Elemento: "Política de privacidad",
            Detalles: "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        note: "El mínimo documentado es de 2 vCPU, 4 GB de RAM y 20 GB libres, además de Internet para imágenes y actualizaciones. El README advierte también de que macOS puede marcar un instalador como malware y pide usar solo enlaces oficiales; los responsables dicen no haber detectado nada."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar PentAGI",
        content: [
          "**El README ofrece un instalador interactivo para Linux, macOS y Windows.**"
        ],
        numberedItems: [
          "Instala Docker con Docker Compose, o Podman.",
          "Descarga el instalador de tu sistema desde los enlaces del [README](https://github.com/vxcontrol/pentagi) y descomprímelo.",
          "Ejecútalo con acceso a la API de Docker. El README recomienda root en producción y advierte que el grupo `docker` da privilegios equivalentes a root.",
          "Elige al menos un proveedor de modelos, por ejemplo una clave de la nube o tu servidor Ollama.",
          "Abre la consola web, entra en Flows y crea un flujo en modo Automation o Assistant.",
          "Describe el objetivo autorizado, el alcance y el resultado que esperas."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        columns: [
          "Parte",
          "Necesidad documentada"
        ],
        rows: [
          {
            Parte: "Plataforma",
            "Necesidad documentada": "2 vCPU, 4 GB de RAM, 20 GB de disco libre y Docker"
          },
          {
            Parte: "Red",
            "Necesidad documentada": "Acceso a Internet para descargar imágenes y actualizaciones"
          },
          {
            Parte: "Modelo local",
            "Necesidad documentada": "No entra en el mínimo; el ejemplo del README con QwQ 32B FP16 necesita unos 71,3 GB de memoria de vídeo"
          },
          {
            Parte: "Producción",
            "Necesidad documentada": "El README recomienda una máquina worker aparte para los contenedores de los agentes"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales compatibles",
        columns: [
          "Motor",
          "Qué documenta el README"
        ],
        rows: [
          {
            Motor: "Ollama",
            "Qué documenta el README": "Define `OLLAMA_SERVER_URL` y `OLLAMA_SERVER_MODEL`; crea con un Modelfile un modelo con un `num_ctx` mayor"
          },
          {
            Motor: "vLLM",
            "Qué documenta el README": "Una guía de vLLM con Qwen3.5-27B-FP8 para uso local en producción"
          },
          {
            Motor: "llama.cpp, SGLang",
            "Qué documenta el README": "A través del endpoint compatible con OpenAI; puede hacer falta un analizador de llamadas y una plantilla de chat adecuados"
          }
        ],
        note: "Según el README, PentAGI usa 110K de contexto como margen de seguridad y `num_ctx` se fija al crear el modelo en Ollama."
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: [
          "Un primer prompt según el ejemplo del README:",
          "`Assess https://target.example for common web application weaknesses. Focus on authentication, file handling and injection. Stay within this target and report confirmed findings with reproduction steps.`"
        ],
        items: [
          "**Plantillas.** Guarda un prompt como plantilla para evaluaciones parecidas.",
          "**Modo Assistant.** Dirige la investigación paso a paso, con delegación opcional en subagentes.",
          "**APIs.** REST y GraphQL con tokens Bearer para automatizar."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        items: [
          "**Roles de agentes.** Agentes distintos para investigar, programar, instalar y probar.",
          "**Entorno aislado.** Los comandos se ejecutan en contenedores, no en el equipo anfitrión.",
          "**Memoria.** Los resultados guardados se pueden consultar en ejecuciones posteriores.",
          "**Límites.** Topes de turnos y detección de repeticiones frenan agentes atascados.",
          "**Informes.** Vista web con descarga en Markdown y PDF."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Los datos de tus ejecuciones se quedan en tu instalación salvo que los envíes.** Según la política de privacidad, las peticiones y resultados van a los proveedores de IA y buscadores que configures, y a PentAGI Cloud solo en las funciones que lo usan. Con un modelo local y sin esos servicios, el tráfico del modelo queda en tu red.",
          "El [acuerdo de usuario final](https://github.com/vxcontrol/pentagi/blob/main/EULA.md), versión 1.0 del 2 de diciembre de 2026, se suma a la licencia MIT en las imágenes Docker y la interfaz web. Solo permite pruebas de penetración lícitas y autorizadas y hace responsable al usuario de las acciones de los agentes."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Ventana de contexto demasiado pequeña.** En la [incidencia 477](https://github.com/vxcontrol/pentagi/issues/477) un mantenedor responde a un usuario cuyas ejecuciones se atascaban (las llamadas a herramientas llegaban como texto) que Ollama da 4K tokens a un modelo en un equipo sin GPU y recorta el resto sin error, cuando los primeros prompts de los agentes ya ocupan de 3K a 9K.",
          "**Esperar que un modelo pequeño lo termine todo.** La misma respuesta (reproducida con la 2.3.0) sugiere `qwen2.5:7b` con `OLLAMA_CONTEXT_LENGTH=32000` y advierte que un modelo de ese tamaño solo terminará parte de los flujos. PentAGI no adivina llamadas a herramientas en texto.",
          "**Analizador de llamadas equivocado.** Con llama.cpp, SGLang o vLLM, el README avisa de que un analizador ausente o inadecuado puede corromper las llamadas; prueba antes el proveedor con `ctester`.",
          "**Modelos pequeños sin supervisión.** El README considera esenciales la supervisión de ejecución y la planificación por debajo de 32B parámetros, con dos o tres veces más tokens y tiempo.",
          "**Aviso de macOS.** Según el README, macOS puede marcar el instalador descargado; usa solo los enlaces oficiales y verifica el origen antes de permitirlo."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Equipos de seguridad** que quieran alojar la plataforma en sus servidores.",
          "**Investigadores** con permiso escrito para sus objetivos.",
          "**Operadores con una GPU potente o un modelo en la nube,** por el contexto exigido."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Límites",
        items: [
          "**Sin garantías.** Un informe terminado no demuestra que un sistema sea seguro.",
          "**No es un simulador.** El README aclara que no es un producto de simulación de ataques con campañas predefinidas."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Aplicación",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            "Aplicación": "[Strix](/es/power-local-llm/strix-review)",
            Plataformas: "macOS / Windows / Linux + Docker",
            Licencia: "Apache-2.0",
            "Diferencia principal": "Herramienta de terminal para probar aplicaciones, más fácil de instalar"
          },
          {
            "Aplicación": "[garak](/es/power-local-llm/garak-review)",
            Plataformas: "macOS / Windows / Linux",
            Licencia: "Apache-2.0",
            "Diferencia principal": "Prueba las debilidades de un modelo de lenguaje, no de un sistema"
          }
        ],
        note: "Estas herramientas tienen alcances distintos."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿PentAGI es gratis?",
            a: "La edición de código abierto bajo MIT es gratuita. PentAGI Enterprise es propietaria; las notas de versión mencionan una clave gratuita para evaluación personal no comercial."
          },
          {
            q: "¿Necesita PentAGI Internet?",
            a: "El README cita Internet para imágenes y actualizaciones y presenta el uso aislado con modelos locales como objetivo de sus funciones de supervisión."
          },
          {
            q: "¿Quién está detrás de PentAGI?",
            a: "VXControl L.L.C-FZ, registrada en la Meydan Free Zone de Dubái, según la política de privacidad y los términos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "PentAGI encaja en equipos que quieren una plataforma completa autoalojada y saben manejar Docker con seguridad. Dimensiona el hardware según el contexto exigido, decide las comprobaciones de actualización antes del primer arranque y prueba solo con permiso escrito."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[PentAGI website](https://pentagi.com) — sitio oficial, leído el 25 de diciembre de 2026",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README: requisitos, instalación y modelos locales",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — uso permitido y datos",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — tratamiento de datos y actualizaciones",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — versión actual del 8 de diciembre de 2026",
          "[Incidencia 477 de GitHub](https://github.com/vxcontrol/pentagi/issues/477) — informe de un usuario y respuesta de un mantenedor sobre llamadas a herramientas con Ollama local, cerrada el 28 de diciembre de 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de Strix](/es/power-local-llm/strix-review) — una herramienta de agentes de terminal para probar aplicaciones.",
          "[Reseña de garak](/es/power-local-llm/garak-review) — un escáner para probar modelos de lenguaje.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "Análise do PentAGI: agentes de pentest no seu servidor",
    seoTitle: "Análise do PentAGI: agentes de pentest no seu servidor",
    intro: "O [PentAGI](https://pentagi.com) coloca uma equipe de agentes de IA no seu próprio servidor: você descreve um alvo autorizado e os agentes planejam o trabalho, executam ferramentas de segurança em um sandbox Docker e escrevem um relatório. O código usa a licença MIT, funciona com modelos na nuvem ou locais e serve apenas para sistemas seus ou com autorização explícita por escrito.",
    metaDescription: "Análise do PentAGI: agentes de IA de código aberto executam mais de 20 ferramentas de segurança em sandbox Docker no seu servidor, com modelos locais.",
    twitterDescription: "O PentAGI roda agentes de pentest com IA no seu servidor, também com Ollama ou vLLM. Instalação, hardware e o que conferir antes.",
    audience: "Equipes de segurança e administradores que querem hospedar uma plataforma de agentes e usar modelos locais.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise pentagi",
    targetKeywords: [
      "análise pentagi",
      "pentagi ollama",
      "instalar pentagi",
      "pentagi llm local",
      "pentagi requisitos",
      "vxcontrol pentagi",
      "pentest ia auto-hospedado"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O PentAGI roda no seu próprio servidor uma equipe de agentes de IA que fazem testes de intrusão autorizados em um sandbox Docker e entregam um relatório.** **Você pode usar provedores na nuvem ou modelos locais via Ollama ou vLLM.**",
    quickAnswerTop: {
      pt: {
        question: "O PentAGI funciona com modelos locais?",
        answer: "Sim. O PentAGI roda no seu servidor e o [README](https://github.com/vxcontrol/pentagi) documenta Ollama e vLLM para modelos locais. Ele pede uma janela de contexto bem maior que o padrão do Ollama e descreve modelos personalizados com 110K de contexto.",
        bullets: [
          "Exige Docker com Docker Compose ou Podman.",
          "O mínimo da plataforma não inclui o modelo.",
          "Apenas para testes autorizados."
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
        label: "Antes de instalar o PentAGI",
        anchor: "before-you-install"
      },
      {
        label: "O que é o PentAGI?",
        anchor: "what-is-pentagi"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o PentAGI",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Modelos locais compatíveis",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Principais recursos",
        anchor: "key-features"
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
        label: "Para quem é",
        anchor: "who-should-use"
      },
      {
        label: "Limites",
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
            text: "O PentAGI recebe um alvo e um objetivo em linguagem comum, deixa vários agentes de IA planejarem e executarem o teste em um contêiner e gera um relatório."
          },
          {
            type: "plain-terms",
            text: "É uma pequena equipe de segurança em software que você hospeda: você diz o que pode testar e ela executa os passos."
          }
        ],
        items: [
          "Hospedagem: seu próprio servidor com Docker; console web incluído.",
          "Modelos: provedores na nuvem, um gateway compatível ou Ollama e vLLM locais.",
          "Licença: código MIT mais um contrato de usuário final; há uma edição Enterprise paga.",
          "Versão: 2.3.0 de 8 de dezembro de 2026, a última atualização do projeto.",
          "Dados: o conteúdo fica local, salvo envio à nuvem ou a um provedor; as checagens de atualização enviam um resumo."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia nas fontes listadas abaixo, lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o PentAGI."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o PentAGI",
        content: "**Confira antes o ajuste de atualização, o acesso ao Docker e o contexto do seu modelo.**",
        items: [
          "A [política de privacidade](https://pentagi.com/privacy/) diz que o servidor envia a cada três horas versão, plataforma e um resumo de configurações e uso. `UPDATE_CHECK_INTERVAL=0` para as checagens do servidor, não as do instalador.",
          "Modelos locais: o [README](https://github.com/vxcontrol/pentagi) cita contexto de 110K e um exemplo de 32B que exige cerca de 71 GB de memória de vídeo.",
          "Modelos pequenos: abaixo de 32B de parâmetros, o fabricante considera essenciais o monitoramento de execução e o planejamento de tarefas, com duas a três vezes mais tokens e tempo.",
          "Cuidado: o acesso ao socket do Docker equivale quase a acesso root na máquina. O README recomenda uma máquina worker separada.",
          "Alternativas: [Strix](/pt/power-local-llm/strix-review) como ferramenta de terminal, ou [garak](/pt/power-local-llm/garak-review) se o alvo for um modelo de linguagem."
        ],
        note: "Lido em 25 de dezembro de 2026. Os números sobre modelos são do fabricante."
      },
      overview: {
        id: "what-is-pentagi",
        title: "O que é o PentAGI?",
        content: [
          "**O PentAGI é desenvolvido pela VXControl, empresa de Dubai, como sistema multiagente para testes de intrusão autorizados.** Segundo o README, você descreve o alvo e o objetivo, os agentes planejam e executam os passos com mais de 20 ferramentas de segurança em um contêiner Docker isolado e geram um relatório. São afirmações do fabricante.",
          "Resultados e abordagens anteriores ficam em PostgreSQL com busca vetorial, e um grafo de conhecimento opcional liga máquinas e achados. Interfaces REST e GraphQL permitem automação."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**A edição open source é gratuita; você fornece o servidor e o modelo.**"
        ],
        columns: [
          "Item",
          "Detalhes"
        ],
        rows: [
          {
            Item: "Instalação",
            Detalhes: "Instalador de [pentagi.com](https://pentagi.com) para Linux, macOS e Windows (Docker Compose)"
          },
          {
            Item: "Site",
            Detalhes: "[pentagi.com](https://pentagi.com)"
          },
          {
            Item: "Código-fonte",
            Detalhes: "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            Item: "Versão",
            Detalhes: "[2.3.0, 8 de dezembro de 2026](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            Item: "Última atualização",
            Detalhes: "8 de dezembro de 2026 (versão)"
          },
          {
            Item: "Política de privacidade",
            Detalhes: "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        note: "O mínimo documentado é de 2 vCPU, 4 GB de RAM e 20 GB livres, além de internet para imagens e atualizações. O README também avisa que o macOS pode marcar um instalador como malware e pede o uso de links oficiais; os mantenedores dizem não ter detectado nada."
      },
      setup: {
        id: "setup",
        title: "Como instalar o PentAGI",
        content: [
          "**O README oferece um instalador interativo para Linux, macOS e Windows.**"
        ],
        numberedItems: [
          "Instale o Docker com Docker Compose, ou o Podman.",
          "Baixe o instalador do seu sistema pelos links do [README](https://github.com/vxcontrol/pentagi) e descompacte.",
          "Execute com acesso à API do Docker. O README recomenda root em produção e avisa que o grupo `docker` concede privilégios equivalentes a root.",
          "Escolha ao menos um provedor de modelos, por exemplo uma chave de nuvem ou o seu servidor Ollama.",
          "Abra o console web, vá em Flows e crie um fluxo no modo Automation ou Assistant.",
          "Descreva o alvo autorizado, o escopo e o resultado esperado."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        columns: [
          "Item",
          "Necessidade documentada"
        ],
        rows: [
          {
            Item: "Plataforma",
            "Necessidade documentada": "2 vCPU, 4 GB de RAM, 20 GB de disco livre, além do Docker"
          },
          {
            Item: "Rede",
            "Necessidade documentada": "Acesso à internet para baixar imagens e atualizações"
          },
          {
            Item: "Modelo local",
            "Necessidade documentada": "Não entra no mínimo; o exemplo do README com QwQ 32B FP16 exige cerca de 71,3 GB de memória de vídeo"
          },
          {
            Item: "Produção",
            "Necessidade documentada": "O README recomenda uma máquina worker separada para os contêineres dos agentes"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais compatíveis",
        columns: [
          "Motor",
          "O que o README documenta"
        ],
        rows: [
          {
            Motor: "Ollama",
            "O que o README documenta": "Defina `OLLAMA_SERVER_URL` e `OLLAMA_SERVER_MODEL`; crie por Modelfile um modelo com `num_ctx` maior"
          },
          {
            Motor: "vLLM",
            "O que o README documenta": "Um guia de vLLM com Qwen3.5-27B-FP8 para uso local em produção"
          },
          {
            Motor: "llama.cpp, SGLang",
            "O que o README documenta": "Pelo endpoint compatível com OpenAI; pode ser preciso um parser de chamadas e um modelo de chat adequados"
          }
        ],
        note: "Segundo o README, o PentAGI usa 110K de contexto como margem de segurança e o `num_ctx` é definido na criação do modelo no Ollama."
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: [
          "Um primeiro prompt conforme o exemplo do README:",
          "`Assess https://target.example for common web application weaknesses. Focus on authentication, file handling and injection. Stay within this target and report confirmed findings with reproduction steps.`"
        ],
        items: [
          "**Modelos de fluxo.** Salve um prompt como modelo para avaliações parecidas.",
          "**Modo Assistant.** Conduza a investigação passo a passo, com delegação opcional a subagentes.",
          "**APIs.** REST e GraphQL com tokens Bearer para automação."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais recursos",
        items: [
          "**Papéis de agentes.** Agentes separados para pesquisa, código, instalação e teste.",
          "**Sandbox.** Os comandos rodam em contêineres, não no host.",
          "**Memória.** Resultados salvos podem ser consultados em execuções futuras.",
          "**Limites.** Teto de turnos e detecção de repetição param agentes travados.",
          "**Relatórios.** Visão web com download em Markdown e PDF."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Os dados das execuções ficam na sua instalação, a menos que você os envie.** Segundo a política de privacidade, prompts e resultados vão para os provedores de IA e buscadores que você configurar, e para o PentAGI Cloud só nos recursos que o usam. Com modelo local e sem esses serviços, o tráfego do modelo fica na sua rede.",
          "O [contrato de usuário final](https://github.com/vxcontrol/pentagi/blob/main/EULA.md), versão 1.0 de 2 de dezembro de 2026, soma-se à licença MIT nas imagens Docker e na interface web. Ele só permite testes de intrusão lícitos e autorizados e responsabiliza o usuário pelas ações dos agentes."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Janela de contexto pequena demais.** Na [issue 477](https://github.com/vxcontrol/pentagi/issues/477), um mantenedor responde a um usuário com execuções travadas (chamadas de ferramentas voltavam como texto) que o Ollama dá 4K tokens a um modelo em máquina sem GPU e corta o resto sem erro, enquanto os primeiros prompts dos agentes já ocupam de 3K a 9K.",
          "**Esperar que um modelo pequeno conclua tudo.** A mesma resposta (reproduzida com a 2.3.0) sugere `qwen2.5:7b` com `OLLAMA_CONTEXT_LENGTH=32000` e avisa que um modelo desse porte concluirá só parte dos fluxos. O PentAGI não adivinha chamadas de ferramentas em texto.",
          "**Parser de chamadas errado.** Com llama.cpp, SGLang ou vLLM, o README avisa que um parser ausente ou inadequado pode corromper as chamadas; teste antes o provedor com `ctester`.",
          "**Modelos pequenos sem supervisão.** O README considera essenciais o monitoramento de execução e o planejamento de tarefas abaixo de 32B de parâmetros, com duas a três vezes mais tokens e tempo.",
          "**Alerta do macOS.** Segundo o README, o macOS pode sinalizar o instalador baixado; use só os links oficiais e verifique a origem antes de liberar."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Times de segurança** que querem hospedar a plataforma nos próprios servidores.",
          "**Pesquisadores** com autorização escrita para seus alvos.",
          "**Operadores com GPU forte ou modelo na nuvem,** por causa do contexto exigido."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "Limites",
        items: [
          "**Sem garantia.** Um relatório concluído não prova que um sistema é seguro.",
          "**Não é simulador.** O README diz que não é um produto de simulação de ataques com campanhas predefinidas."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Aplicativo",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            Aplicativo: "[Strix](/pt/power-local-llm/strix-review)",
            Plataformas: "macOS / Windows / Linux + Docker",
            "Licença": "Apache-2.0",
            "Principal diferença": "Ferramenta de terminal para testar aplicações, mais simples de instalar"
          },
          {
            Aplicativo: "[garak](/pt/power-local-llm/garak-review)",
            Plataformas: "macOS / Windows / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Testa fraquezas de um modelo de linguagem, não de um sistema"
          }
        ],
        note: "As ferramentas têm escopos diferentes."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O PentAGI é gratuito?",
            a: "A edição open source sob MIT é gratuita. O PentAGI Enterprise é proprietário; as notas da versão citam uma chave grátis para avaliação pessoal não comercial."
          },
          {
            q: "O PentAGI precisa de internet?",
            a: "O README cita internet para imagens e atualizações e apresenta o uso isolado com modelos locais como objetivo de suas funções de supervisão."
          },
          {
            q: "Quem está por trás do PentAGI?",
            a: "A VXControl L.L.C-FZ, registrada na Meydan Free Zone de Dubai, conforme a política de privacidade e os termos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O PentAGI serve a equipes que querem uma plataforma completa auto-hospedada e sabem operar o Docker com segurança. Dimensione o hardware pelo contexto exigido, decida as checagens de atualização antes da primeira partida e teste somente com autorização escrita."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[PentAGI website](https://pentagi.com) — site oficial, lido em 25 de dezembro de 2026",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README: requisitos, instalação e modelos locais",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — uso permitido e dados",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — tratamento de dados e atualizações",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — versão atual de 8 de dezembro de 2026",
          "[Issue 477 no GitHub](https://github.com/vxcontrol/pentagi/issues/477) — relato de usuário e resposta de um mantenedor sobre chamadas de ferramentas com Ollama local, fechada em 28 de dezembro de 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do Strix](/pt/power-local-llm/strix-review) — ferramenta de agentes no terminal para testar aplicações.",
          "[Análise do garak](/pt/power-local-llm/garak-review) — scanner para testar modelos de linguagem.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "PentAGIレビュー：自前サーバーで動くAIペンテスト",
    seoTitle: "PentAGIレビュー：自前サーバーで動くAIペンテスト",
    intro: "[PentAGI](https://pentagi.com)は、AIエージェントのチームを自分のサーバーに置くツールです。許可を得た対象を伝えると、作業を計画し、Dockerサンドボックス内でセキュリティツールを実行してレポートを作ります。コードはMITライセンスで、クラウドまたはローカルのモデルを使えます。自分が所有するシステムか、書面で明確な許可を得たシステムだけが対象です。",
    metaDescription: "PentAGIレビュー：オープンソースのAIエージェントが、自前サーバーのDocker内で20以上のセキュリティツールを実行。クラウドとローカルモデルに対応。導入手順と必要ハードも解説。",
    twitterDescription: "PentAGIは自前サーバーでAIペンテストエージェントを動かせます。OllamaやvLLMのローカルモデルにも対応。導入と必要ハードを解説します。",
    audience: "エージェント基盤を自社で運用し、ローカルモデルを使いたいセキュリティ担当者と管理者。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pentagi レビュー",
    targetKeywords: [
      "pentagi レビュー",
      "pentagi ollama",
      "pentagi インストール",
      "pentagi ローカルLLM",
      "pentagi 要件",
      "vxcontrol pentagi",
      "AI ペンテスト 自前ホスト"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PentAGIは自分のサーバーでAIエージェントのチームを動かし、許可されたペネトレーションテストをDockerサンドボックス内で行ってレポートを返します。** **モデルはクラウドか、OllamaやvLLMによるローカルモデルを選べます。**",
    quickAnswerTop: {
      ja: {
        question: "PentAGIはローカルモデルで動きますか？",
        answer: "はい。PentAGIは自分のサーバーで動き、[README](https://github.com/vxcontrol/pentagi)はローカルモデル向けにOllamaとvLLMを説明しています。Ollamaの初期設定よりずっと大きいコンテキストが必要で、110Kのカスタムモデルの作り方が載っています。",
        bullets: [
          "DockerとDocker Compose、またはPodmanが必要です。",
          "基盤の最小要件にモデルは含まれません。",
          "許可されたテスト専用です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "PentAGIをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "PentAGIとは",
        anchor: "what-is-pentagi"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "PentAGIの導入手順",
        anchor: "setup"
      },
      {
        label: "必要なハードウェア",
        anchor: "hardware"
      },
      {
        label: "対応するローカルモデル",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "主な機能",
        anchor: "key-features"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "限界",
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
        label: "まとめ",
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
            text: "PentAGIは対象と目的を自然な言葉で受け取り、複数のAIエージェントがコンテナ内でテストを計画・実行してレポートを作ります。"
          },
          {
            type: "plain-terms",
            text: "自分で運用する小さなセキュリティチームのソフト版で、テストしてよい対象を伝えると手順を進めます。"
          }
        ],
        items: [
          "運用：Dockerを使う自前サーバー。Webコンソール付き。",
          "モデル：クラウド事業者、互換ゲートウェイ、ローカルのOllamaやvLLM。",
          "ライセンス：コードはMITに加えてエンドユーザー契約。有料のEnterprise版があります。",
          "バージョン：2.3.0（2026年12月8日）。これが最新の更新です。",
          "データ：クラウドや事業者に送らない限り内容は手元に残ります。更新確認は概要を送ります。"
        ],
        callouts: [
          {
            type: "note",
            text: "このレビューは下記の情報源（2026年12月25日確認）に基づきます。PromptQuorumはPentAGIをインストールもテストもしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "PentAGIをインストールする前に",
        content: "**先に更新設定、Dockerへのアクセス、モデルのコンテキスト長を確認してください。**",
        items: [
          "[プライバシーポリシー](https://pentagi.com/privacy/)によると、サーバーは3時間ごとにバージョン、環境、設定と利用状況の概要を送ります。`UPDATE_CHECK_INTERVAL=0`はサーバー分を止めますが、インストーラー分は止めません。",
          "ローカルモデル：[README](https://github.com/vxcontrol/pentagi)は110Kのコンテキストを挙げ、32Bモデルの例では約71GBのVRAMが必要としています。",
          "小型モデル：32B未満では実行監視とタスク計画が不可欠と開発元は述べ、トークンと時間は2〜3倍になるとしています。",
          "注意：Dockerソケットへのアクセスはホストのroot権限に近い力を持ちます。READMEは別のワーカーマシンを推奨しています。",
          "代替：端末で使うなら[Strix](/ja/power-local-llm/strix-review)、対象が言語モデルなら[garak](/ja/power-local-llm/garak-review)です。"
        ],
        note: "2026年12月25日に確認。モデル要件の数値は開発元のものです。"
      },
      overview: {
        id: "what-is-pentagi",
        title: "PentAGIとは",
        content: [
          "**PentAGIは、ドバイの企業VXControlが開発する、許可されたペネトレーションテスト向けのマルチエージェントシステムです。** READMEによれば、対象と目的を伝えると、エージェントが隔離されたDockerコンテナで20以上のセキュリティツールを使って手順を実行し、レポートを作ります。これは開発元の説明です。",
          "結果や過去の手法はPostgreSQLにベクトル検索付きで保存され、任意の知識グラフがホストと発見を結びます。RESTとGraphQLで自動化できます。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**オープンソース版は無料で、サーバーとモデルは自分で用意します。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "インストール",
            "内容": "[pentagi.com](https://pentagi.com)のインストーラー（Linux、macOS、Windows、Docker Compose）"
          },
          {
            "項目": "公式サイト",
            "内容": "[pentagi.com](https://pentagi.com)"
          },
          {
            "項目": "ソースコード",
            "内容": "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            "項目": "バージョン",
            "内容": "[2.3.0（2026年12月8日）](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            "項目": "最終更新",
            "内容": "2026年12月8日（リリース）"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        note: "文書上の最小要件は2 vCPU、RAM 4GB、空き容量20GBで、イメージと更新のためのインターネット接続も必要です。READMEは、macOSがインストーラーをマルウェアと判定することがあるとして公式リンクの利用を求め、メンテナーは自らの確認では検出がなかったとしています。"
      },
      setup: {
        id: "setup",
        title: "PentAGIの導入手順",
        content: [
          "**READMEにはLinux、macOS、Windows向けの対話型インストーラーがあります。**"
        ],
        numberedItems: [
          "Docker ComposeつきのDocker、またはPodmanを入れます。",
          "[README](https://github.com/vxcontrol/pentagi)のリンクから自分の環境向けインストーラーを取得して展開します。",
          "Docker APIにアクセスできる状態で実行します。本番ではrootが推奨で、`docker`グループはroot相当の権限になると注意されています。",
          "クラウドのAPIキーやOllamaサーバーなど、モデル提供元を最低1つ設定します。",
          "WebコンソールのFlowsで、AutomationかAssistantモードの新しいフローを作ります。",
          "許可された対象、範囲、期待する結果を入力します。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "必要なハードウェア",
        columns: [
          "項目",
          "公表されている要件"
        ],
        rows: [
          {
            "項目": "本体",
            "公表されている要件": "2 vCPU、RAM 4 GB、空き20 GB、加えてDocker"
          },
          {
            "項目": "ネットワーク",
            "公表されている要件": "イメージと更新の取得にインターネット接続が必要"
          },
          {
            "項目": "ローカルモデル",
            "公表されている要件": "本体の最小要件には含まれません。READMEのQwQ 32B FP16の例は約71.3 GBのVRAMが必要"
          },
          {
            "項目": "本番運用",
            "公表されている要件": "エージェントのコンテナは別のワーカーマシンに置くことをREADMEは推奨"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "対応するローカルモデル",
        columns: [
          "実行環境",
          "READMEの説明"
        ],
        rows: [
          {
            "実行環境": "Ollama",
            "READMEの説明": "`OLLAMA_SERVER_URL`と`OLLAMA_SERVER_MODEL`を設定し、Modelfileで`num_ctx`を大きくしたモデルを作る"
          },
          {
            "実行環境": "vLLM",
            "READMEの説明": "本番向けにQwen3.5-27B-FP8を使うvLLMガイドあり"
          },
          {
            "実行環境": "llama.cpp、SGLang",
            "READMEの説明": "OpenAI互換エンドポイント経由。合ったツール呼び出しパーサーとチャットテンプレートが必要な場合あり"
          }
        ],
        note: "READMEによると、PentAGIは余裕をみて110Kのコンテキストを使い、`num_ctx`はOllamaモデルの作成時に決まります。"
      },
      usage: {
        id: "usage",
        title: "使用例",
        content: [
          "READMEの例に沿った最初のプロンプト：",
          "`Assess https://target.example for common web application weaknesses. Focus on authentication, file handling and injection. Stay within this target and report confirmed findings with reproduction steps.`"
        ],
        items: [
          "**テンプレート。** 似た診断向けにプロンプトを保存できます。",
          "**Assistantモード。** 段階ごとに指示し、必要ならサブエージェントに任せられます。",
          "**API。** BearerトークンつきのRESTとGraphQLで自動化できます。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        items: [
          "**エージェントの役割。** 調査、コード、導入、テストを別々のエージェントが担当します。",
          "**サンドボックス。** コマンドはホストではなくコンテナで実行されます。",
          "**記憶。** 保存した結果を後の実行で検索できます。",
          "**上限。** ターン数の上限と反復検出で停滞を止めます。",
          "**レポート。** Web表示とMarkdown・PDFのダウンロードに対応します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**実行データは、送らない限り自分の環境に残ります。** プライバシーポリシーによれば、プロンプトと結果は設定したAI事業者や検索サービスに送られ、PentAGI Cloudにはその機能を使う場合のみ送られます。ローカルモデルでこれらを使わなければ、モデルの通信はネットワーク内にとどまります。",
          "[エンドユーザー契約](https://github.com/vxcontrol/pentagi/blob/main/EULA.md)（2026年12月2日付の1.0版）は、DockerイメージとWeb画面についてMITに加えて適用されます。許可を得た適法なペネトレーションテストのみを認め、エージェントの行為の責任は利用者にあるとしています。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**コンテキストが小さすぎる。** [issue 477](https://github.com/vxcontrol/pentagi/issues/477)では、ツール呼び出しが本文として返り実行が止まったという利用者報告に対し、メンテナーがGPUのない環境ではOllamaがモデルに4Kトークンしか与えず、残りをエラーなしで切り捨てると説明しています。エージェントの最初のプロンプトだけで3K〜9Kあります。",
          "**小型モデルで全部終わると期待する。** 同じ回答（2.3.0で再現）は`OLLAMA_CONTEXT_LENGTH=32000`の`qwen2.5:7b`を勧め、この規模のモデルはフローの一部しか完了できないとしています。PentAGIは本文からツール呼び出しを推測しません。",
          "**パーサーの不一致。** llama.cpp、SGLang、vLLMではパーサーがないか合わないと呼び出しが壊れることがあります。先に`ctester`で確認します。",
          "**監視なしの小型モデル。** 32B未満では実行監視とタスク計画が不可欠で、トークンと時間は2〜3倍になるとREADMEは述べています。",
          "**macOSの警告。** ダウンロードしたインストーラーが警告される場合があります。公式リンクだけを使い、入手元を確認してから許可してください。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**自社サーバーで基盤を運用したいセキュリティチーム。**",
          "**対象について書面の許可を持つ研究者。**",
          "**必要なコンテキストを考え、強力なGPUかクラウドモデルを使える運用者。**"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "限界",
        items: [
          "**保証ではありません。** レポートができても安全とは言えません。",
          "**シミュレーション製品ではありません。** READMEは、定義済みの攻撃シナリオを持つ侵害シミュレーションではないと述べています。"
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
            "アプリ": "[Strix](/ja/power-local-llm/strix-review)",
            "対応OS": "macOS / Windows / Linux + Docker",
            "ライセンス": "Apache-2.0",
            "主な違い": "アプリ検査用の端末ツールで、導入がより簡単"
          },
          {
            "アプリ": "[garak](/ja/power-local-llm/garak-review)",
            "対応OS": "macOS / Windows / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "システムではなく言語モデルの弱点を検査"
          }
        ],
        note: "用途が異なるツールです。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "PentAGIは無料ですか？",
            a: "MITのオープンソース版は無料です。PentAGI Enterpriseは商用ソフトで、リリースノートは個人の非商用評価向け無料キーに触れています。"
          },
          {
            q: "インターネットは必要ですか？",
            a: "READMEはイメージと更新のための接続を挙げ、ローカルモデルによる隔離環境での利用を監視機能の狙いとして説明しています。"
          },
          {
            q: "運営元はどこですか？",
            a: "プライバシーポリシーと規約によれば、ドバイのMeydan Free Zoneに登記されたVXControl L.L.C-FZです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "自前ホストの本格的な基盤を求め、Dockerを安全に運用できるチームに向きます。必要なコンテキストに合わせてハードを決め、初回起動前に更新確認の扱いを決め、書面の許可がある対象だけをテストしてください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[PentAGI website](https://pentagi.com) — 公式サイト、2026年12月25日確認",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README：要件、導入、ローカルモデル",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — 許可される利用とデータの記述",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — データの扱いと更新確認",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — 現行版（2026年12月8日）",
          "[GitHub issue 477](https://github.com/vxcontrol/pentagi/issues/477) — ローカルOllamaのツール呼び出しに関する利用者報告とメンテナーの回答（2026年12月28日クローズ）"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Strixレビュー](/ja/power-local-llm/strix-review) — アプリ検査用の端末エージェントツール。",
          "[garakレビュー](/ja/power-local-llm/garak-review) — 言語モデルを検査するスキャナー。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの総合一覧。"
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
    title: "PentAGI 评测：部署在自己服务器上的 AI 渗透测试",
    seoTitle: "PentAGI 评测：部署在自己服务器上的 AI 渗透测试",
    intro: "[PentAGI](https://pentagi.com) 把一组 AI 智能体部署在你自己的服务器上：你描述已获授权的目标，它们规划任务、在 Docker 沙箱中运行安全工具并生成报告。代码采用 MIT 许可，可使用云端或本地模型，只适用于你拥有或已获得明确书面授权的系统。",
    metaDescription: "PentAGI 评测：开源 AI 智能体在你服务器的 Docker 沙箱中运行 20 多种安全工具，支持云端模型，也可通过 Ollama 或 vLLM 使用本地模型。含部署步骤与硬件要求。",
    twitterDescription: "PentAGI 可在自己的服务器上运行 AI 渗透测试智能体，也支持 Ollama 和 vLLM。介绍部署、硬件要求和事前检查。",
    audience: "想自行部署智能体平台并使用本地模型的安全人员和管理员。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pentagi 评测",
    targetKeywords: [
      "pentagi 评测",
      "pentagi ollama",
      "pentagi 安装",
      "pentagi 本地模型",
      "pentagi 配置要求",
      "vxcontrol pentagi",
      "自托管 AI 渗透测试"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PentAGI 在你自己的服务器上运行一组 AI 智能体，在 Docker 沙箱中执行经授权的渗透测试并交付报告。** **模型可以用云服务商，也可以通过 Ollama 或 vLLM 使用本地模型。**",
    quickAnswerTop: {
      zh: {
        question: "PentAGI 能用本地模型吗？",
        answer: "可以。PentAGI 运行在你自己的服务器上，[README](https://github.com/vxcontrol/pentagi) 说明了用 Ollama 和 vLLM 跑本地模型的方法。它需要远大于 Ollama 默认值的上下文窗口，并给出了 110K 上下文的自定义模型做法。",
        bullets: [
          "需要 Docker 和 Docker Compose，或 Podman。",
          "平台最低配置不包含模型本身。",
          "仅限授权测试。"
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
        label: "安装 PentAGI 之前",
        anchor: "before-you-install"
      },
      {
        label: "什么是 PentAGI？",
        anchor: "what-is-pentagi"
      },
      {
        label: "如何获取",
        anchor: "get-it"
      },
      {
        label: "PentAGI 部署步骤",
        anchor: "setup"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "主要功能",
        anchor: "key-features"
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
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "局限",
        anchor: "limits"
      },
      {
        label: "同类工具与替代方案",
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
            text: "PentAGI 接收用自然语言描述的目标，由多个 AI 智能体在容器中规划并执行测试，最后生成报告。"
          },
          {
            type: "plain-terms",
            text: "它像一个由你自行部署的小型软件安全团队：你说明可以测试什么，它按步骤完成。"
          }
        ],
        items: [
          "部署：自有服务器加 Docker，附带 Web 控制台。",
          "模型：云端服务商、兼容网关，或本地 Ollama 和 vLLM。",
          "许可：代码为 MIT，另有最终用户协议；设有付费企业版。",
          "版本：2.3.0（2026年12月8日），为项目最近一次更新。",
          "数据：除非发送给云端或服务商，内容留在本地；更新检查会发送概况。"
        ],
        callouts: [
          {
            type: "note",
            text: "本评测依据下列资料（2026年12月25日查阅）。PromptQuorum 未安装也未测试 PentAGI。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 PentAGI 之前",
        content: "**请先确认更新检查设置、Docker 访问权限和模型上下文。**",
        items: [
          "[隐私政策](https://pentagi.com/privacy/)称服务器每三小时发送版本、平台及设置和使用情况的概况。`UPDATE_CHECK_INTERVAL=0` 可停止服务器端检查，但不影响安装程序的检查。",
          "本地模型：[README](https://github.com/vxcontrol/pentagi) 提到 110K 上下文，并举出约需 71 GB 显存的 32B 模型示例。",
          "小模型：厂商称参数量低于 32B 时必须启用执行监控和任务规划，令牌和时间消耗为两到三倍。",
          "注意：访问 Docker 套接字几乎等同于拥有主机 root 权限。README 建议使用单独的工作节点。",
          "替代方案：想用命令行工具可看 [Strix](/zh/power-local-llm/strix-review)；测试对象是语言模型可看 [garak](/zh/power-local-llm/garak-review)。"
        ],
        note: "2026年12月25日查阅。模型需求数据来自厂商。"
      },
      overview: {
        id: "what-is-pentagi",
        title: "什么是 PentAGI？",
        content: [
          "**PentAGI 由迪拜公司 VXControl 开发，是面向授权渗透测试的多智能体系统。** README 称，你描述目标后，智能体在隔离的 Docker 容器中使用20多种安全工具规划并执行步骤，再生成报告。这是厂商说法。",
          "结果和以往做法存入带向量检索的 PostgreSQL，可选的知识图谱关联主机与发现。REST 和 GraphQL 接口支持自动化。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "如何获取",
        content: [
          "**开源版免费，服务器和模型需自行提供。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "安装",
            "说明": "[pentagi.com](https://pentagi.com) 安装程序（Linux、macOS、Windows，Docker Compose）"
          },
          {
            "项目": "官网",
            "说明": "[pentagi.com](https://pentagi.com)"
          },
          {
            "项目": "源代码",
            "说明": "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            "项目": "版本",
            "说明": "[2.3.0（2026年12月8日）](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            "项目": "最近更新",
            "说明": "2026年12月8日（发布版本）"
          },
          {
            "项目": "隐私政策",
            "说明": "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        note: "文档列出的最低配置为 2 vCPU、4 GB 内存和 20 GB 可用磁盘，另需联网下载镜像和更新。README 还提示 macOS 可能把安装程序标记为恶意软件，应只用官方链接；维护者称其检查未发现问题。"
      },
      setup: {
        id: "setup",
        title: "PentAGI 部署步骤",
        content: [
          "**README 提供适用于 Linux、macOS 和 Windows 的交互式安装程序。**"
        ],
        numberedItems: [
          "安装带 Docker Compose 的 Docker，或安装 Podman。",
          "从 [README](https://github.com/vxcontrol/pentagi) 中的链接下载对应系统的安装程序并解压。",
          "在能访问 Docker API 的条件下运行。README 建议生产环境用 root，并提醒加入 `docker` 组等同于拥有 root 权限。",
          "至少选择一个模型来源，例如云端密钥或你的 Ollama 服务器。",
          "打开 Web 控制台，进入 Flows，以 Automation 或 Assistant 模式新建流程。",
          "描述已授权的目标、范围和期望结果。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        columns: [
          "部分",
          "文档要求"
        ],
        rows: [
          {
            "部分": "平台",
            "文档要求": "2 vCPU、4 GB 内存、20 GB 可用磁盘，另需 Docker"
          },
          {
            "部分": "网络",
            "文档要求": "下载镜像和更新需要联网"
          },
          {
            "部分": "本地模型",
            "文档要求": "不含在平台最低要求内；README 的 QwQ 32B FP16 示例约需 71.3 GB 显存"
          },
          {
            "部分": "生产环境",
            "文档要求": "README 建议智能体容器放在单独的工作节点上"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        columns: [
          "运行方式",
          "README 的说明"
        ],
        rows: [
          {
            "运行方式": "Ollama",
            "README 的说明": "设置 `OLLAMA_SERVER_URL` 和 `OLLAMA_SERVER_MODEL`；用 Modelfile 创建 `num_ctx` 更大的模型"
          },
          {
            "运行方式": "vLLM",
            "README 的说明": "提供用于生产本地部署的 Qwen3.5-27B-FP8 vLLM 指南"
          },
          {
            "运行方式": "llama.cpp、SGLang",
            "README 的说明": "通过 OpenAI 兼容接口接入；可能需要匹配的工具调用解析器和对话模板"
          }
        ],
        note: "README 称 PentAGI 为留余量使用 110K 上下文，`num_ctx` 在创建 Ollama 模型时设定。"
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: [
          "参照 README 示例的首个提示词：",
          "`Assess https://target.example for common web application weaknesses. Focus on authentication, file handling and injection. Stay within this target and report confirmed findings with reproduction steps.`"
        ],
        items: [
          "**模板。** 把提示词保存为流程模板，用于同类评估。",
          "**Assistant 模式。** 逐步引导调查，可选择让它分派给子智能体。",
          "**API。** 带 Bearer 令牌的 REST 和 GraphQL 可用于自动化。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        items: [
          "**智能体分工。** 研究、编码、安装和测试由不同智能体负责。",
          "**沙箱。** 命令在容器中而非主机上执行。",
          "**记忆。** 保存的结果可供之后的运行检索。",
          "**上限。** 轮次上限和重复检测会终止卡住的智能体。",
          "**报告。** 支持网页查看及 Markdown、PDF 下载。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**除非你主动发送，运行数据保留在自己的部署中。** 隐私政策称，提示词和结果会发给你配置的 AI 服务商和搜索引擎，只有使用相关功能时才发给 PentAGI Cloud。使用本地模型且不接这些服务时，模型流量留在你的网络内。",
          "[最终用户协议](https://github.com/vxcontrol/pentagi/blob/main/EULA.md)（2026年12月2日的1.0版）对 Docker 镜像和 Web 界面在 MIT 之外另行适用，只允许合法且获授权的渗透测试，并由用户对智能体行为负责。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**上下文窗口太小。** 有用户在 [issue 477](https://github.com/vxcontrol/pentagi/issues/477) 中反映工具调用以纯文本返回、运行停滞；维护者回复称，没有 GPU 的机器上 Ollama 只给模型 4K 令牌，并且不报错地截掉其余内容，而智能体最初的提示词就占 3K 到 9K。",
          "**指望小模型完成所有任务。** 同一回复（用 2.3.0 复现）建议使用 `qwen2.5:7b` 并设 `OLLAMA_CONTEXT_LENGTH=32000`，且称这种规模的模型只能完成部分流程。PentAGI 不会从纯文本里猜测工具调用。",
          "**工具调用解析器不匹配。** README 称使用 llama.cpp、SGLang 或 vLLM 时，缺少或不匹配的解析器会损坏调用；请先用 `ctester` 测试。",
          "**小模型没有监督。** README 称参数量低于 32B 时执行监控和任务规划是必需的，令牌和时间消耗为两到三倍。",
          "**macOS 警告。** README 称 macOS 可能标记下载的安装程序；只用官方链接，放行前核实来源。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**希望在自有服务器上部署平台的安全团队。**",
          "**持有测试目标书面授权的研究人员。**",
          "**考虑上下文需求、拥有强 GPU 或云端模型的运维者。**"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "局限",
        items: [
          "**不是保证。** 生成报告并不代表系统安全。",
          "**不是模拟产品。** README 称它并非带预设攻击活动的入侵与攻击模拟工具。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类工具与替代方案",
        columns: [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Strix](/zh/power-local-llm/strix-review)",
            "平台": "macOS / Windows / Linux + Docker",
            "许可证": "Apache-2.0",
            "主要区别": "用于应用测试的命令行工具，安装更简单"
          },
          {
            "应用": "[garak](/zh/power-local-llm/garak-review)",
            "平台": "macOS / Windows / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "检测语言模型的弱点，而非系统"
          }
        ],
        note: "这些工具定位不同。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "PentAGI 免费吗？",
            a: "MIT 开源版免费。PentAGI Enterprise 为专有软件，发布说明提到个人非商业评估可申请免费密钥。"
          },
          {
            q: "PentAGI 需要联网吗？",
            a: "README 列出下载镜像和更新需要联网，并把借助本地模型在隔离环境中使用作为其监督功能的目标。"
          },
          {
            q: "PentAGI 背后是谁？",
            a: "隐私政策和条款写明为 VXControl L.L.C-FZ，注册于迪拜 Meydan 自由区。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "PentAGI 适合想要完整自托管平台、并能安全运维 Docker 的团队。请按上下文需求规划硬件，首次启动前决定是否关闭更新检查，且只在获得书面授权时测试。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[PentAGI website](https://pentagi.com) — 官网，2026年12月25日查阅",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README：配置要求、安装和本地模型",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — 许可使用范围与数据说明",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — 数据处理与更新检查",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — 当前版本，2026年12月8日",
          "[GitHub issue 477](https://github.com/vxcontrol/pentagi/issues/477) — 关于本地 Ollama 工具调用的用户反馈与维护者回复（2026年12月28日关闭）"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Strix 评测](/zh/power-local-llm/strix-review) — 用于应用测试的命令行智能体工具。",
          "[garak 评测](/zh/power-local-llm/garak-review) — 用于测试语言模型的扫描器。",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    title: "مراجعة PentAGI: وكلاء اختبار اختراق على خادمك",
    seoTitle: "مراجعة PentAGI: وكلاء اختبار اختراق على خادمك",
    intro: "يضع [PentAGI](https://pentagi.com) فريقا من وكلاء الذكاء الاصطناعي على خادمك: تصف هدفا مصرّحا به فيخطّط الوكلاء للعمل ويشغّلون أدوات الأمان داخل بيئة Docker معزولة ويكتبون تقريرا. الشيفرة برخصة MIT، ويعمل مع نماذج سحابية أو محلية، وهو مخصص فقط لأنظمة تملكها أو لديك إذن كتابي صريح باختبارها.",
    metaDescription: "مراجعة PentAGI: وكلاء ذكاء اصطناعي مفتوحو المصدر يشغّلون أكثر من 20 أداة أمنية داخل Docker على خادمك، بنماذج سحابية أو محلية، والإعداد والعتاد.",
    twitterDescription: "يشغّل PentAGI وكلاء اختبار الاختراق على خادمك، ويدعم Ollama وvLLM. الإعداد والعتاد وما يجب التحقق منه.",
    audience: "مسؤولو الأمن والمديرون الذين يريدون استضافة منصة وكلاء واستخدام نماذج محلية.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة pentagi",
    targetKeywords: [
      "مراجعة pentagi",
      "pentagi ollama",
      "تثبيت pentagi",
      "pentagi نموذج محلي",
      "pentagi المتطلبات",
      "vxcontrol pentagi",
      "اختبار اختراق ذاتي الاستضافة"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يشغّل PentAGI على خادمك فريقا من وكلاء الذكاء الاصطناعي ينفّذون اختبارات اختراق مصرّحا بها داخل بيئة Docker معزولة ويسلّمونك تقريرا.** **ويمكنك استخدام مزوّدين سحابيين أو نماذج محلية عبر Ollama أو vLLM.**",
    quickAnswerTop: {
      ar: {
        question: "هل تعمل PentAGI مع نماذج محلية؟",
        answer: "نعم. يعمل PentAGI على خادمك، ويوثّق [README](https://github.com/vxcontrol/pentagi) استخدام Ollama وvLLM للنماذج المحلية. ويطلب نافذة سياق أكبر بكثير من إعدادات Ollama الافتراضية ويشرح نماذج مخصصة بسياق 110K.",
        bullets: [
          "تحتاج Docker مع Docker Compose أو Podman.",
          "الحد الأدنى للمنصة لا يشمل النموذج.",
          "للاختبارات المصرّح بها فقط."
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
        label: "قبل تثبيت PentAGI",
        anchor: "before-you-install"
      },
      {
        label: "ما هو PentAGI؟",
        anchor: "what-is-pentagi"
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "إعداد PentAGI",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "الميزات الرئيسية",
        anchor: "key-features"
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
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "الحدود",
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
            text: "تستقبل PentAGI هدفا بلغة عادية، وتترك عدة وكلاء يخططون للاختبار وينفذونه داخل حاوية ثم تكتب تقريرا."
          },
          {
            type: "plain-terms",
            text: "فريق أمني صغير على هيئة برنامج تستضيفه بنفسك: تحدد ما يُسمح لك باختباره فينفّذ الخطوات."
          }
        ],
        items: [
          "الاستضافة: خادمك الخاص مع Docker، وتشمل لوحة ويب.",
          "النماذج: مزودون سحابيون أو بوابة متوافقة أو Ollama وvLLM محليا.",
          "الرخصة: شيفرة MIT مع اتفاقية مستخدم نهائي، وتوجد نسخة Enterprise مدفوعة.",
          "الإصدار: 2.3.0 بتاريخ 8 ديسمبر 2026، وهو آخر تحديث للمشروع.",
          "البيانات: يبقى المحتوى محليا ما لم يُرسل إلى السحابة أو مزود، وفحوص التحديث ترسل ملخصا."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند هذه المراجعة إلى المصادر أدناه، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة PentAGI ولم تختبرها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت PentAGI",
        content: "**تحقّق أولا من إعداد التحديث وصلاحية Docker وسياق النموذج.**",
        items: [
          "تقول [سياسة الخصوصية](https://pentagi.com/privacy/) إن الخادم يرسل كل ثلاث ساعات الإصدار والمنصة وملخص الإعدادات والاستخدام. `UPDATE_CHECK_INTERVAL=0` يوقف فحوص الخادم لا فحوص المثبّت.",
          "النماذج المحلية: يذكر [README](https://github.com/vxcontrol/pentagi) سياقا بحجم 110K ومثالا لنموذج 32B يحتاج نحو 71 GB من ذاكرة الرسوميات.",
          "النماذج الصغيرة: دون 32B من المعاملات يعدّ المطوّر مراقبة التنفيذ وتخطيط المهام ضروريين، مع ضعفين إلى ثلاثة أضعاف الرموز والوقت.",
          "تنبيه: الوصول إلى مقبس Docker يقارب صلاحيات الجذر على الجهاز. يوصي README بجهاز عامل منفصل.",
          "البدائل: [Strix](/ar/power-local-llm/strix-review) كأداة طرفية، أو [garak](/ar/power-local-llm/garak-review) إذا كان الهدف نموذجا لغويا."
        ],
        note: "قُرئ في 25 ديسمبر 2026. أرقام متطلبات النماذج من المطوّر."
      },
      overview: {
        id: "what-is-pentagi",
        title: "ما هو PentAGI؟",
        content: [
          "**تطوّر PentAGI شركة VXControl في دبي بوصفها نظاما متعدد الوكلاء لاختبارات اختراق مصرّح بها.** وفق README تصف الهدف فيخطط الوكلاء وينفذون الخطوات بأكثر من 20 أداة أمنية داخل حاوية Docker معزولة ثم يصدرون تقريرا. هذه أقوال المطوّر.",
          "تُحفظ النتائج والأساليب السابقة في PostgreSQL مع بحث متجهي، ويربط رسم معرفي اختياري الأجهزة بالنتائج. وتتيح واجهتا REST وGraphQL الأتمتة."
        ]
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**النسخة مفتوحة المصدر مجانية، وأنت توفّر الخادم والنموذج.**"
        ],
        columns: [
          "العنصر",
          "التفاصيل"
        ],
        rows: [
          {
            "العنصر": "التثبيت",
            "التفاصيل": "مثبّت [pentagi.com](https://pentagi.com) لأنظمة Linux وmacOS وWindows (Docker Compose)"
          },
          {
            "العنصر": "الموقع الرسمي",
            "التفاصيل": "[pentagi.com](https://pentagi.com)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "التفاصيل": "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            "العنصر": "الإصدار",
            "التفاصيل": "[2.3.0، 8 ديسمبر 2026](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            "العنصر": "آخر تحديث",
            "التفاصيل": "8 ديسمبر 2026 (إصدار)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "التفاصيل": "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        note: "الحد الأدنى الموثّق 2 vCPU وذاكرة 4 GB ومساحة 20 GB، إضافة إلى اتصال لتنزيل الصور والتحديثات. ويشير README إلى أن macOS قد يصنّف المثبّت برنامجا ضارا ويطلب استخدام الروابط الرسمية، ويقول القائمون على المشروع إن فحوصهم لم ترصد شيئا."
      },
      setup: {
        id: "setup",
        title: "إعداد PentAGI",
        content: [
          "**يقدّم README مثبّتا تفاعليا لأنظمة Linux وmacOS وWindows.**"
        ],
        numberedItems: [
          "ثبّت Docker مع Docker Compose، أو Podman.",
          "نزّل مثبّت نظامك من روابط [README](https://github.com/vxcontrol/pentagi) وفكّ ضغطه.",
          "شغّله مع صلاحية الوصول إلى واجهة Docker. يوصي README بالجذر للإنتاج وينبّه إلى أن مجموعة `docker` تمنح صلاحيات تعادل الجذر.",
          "اختر مزوّد نماذج واحدا على الأقل، مثل مفتاح سحابي أو خادم Ollama لديك.",
          "افتح لوحة الويب وادخل Flows وأنشئ تدفقا بوضع Automation أو Assistant.",
          "صف الهدف المصرّح به والنطاق والنتيجة المتوقعة."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        columns: [
          "الجزء",
          "المتطلب الموثّق"
        ],
        rows: [
          {
            "الجزء": "المنصة",
            "المتطلب الموثّق": "2 vCPU و4 GB من الذاكرة و20 GB مساحة حرة مع Docker"
          },
          {
            "الجزء": "الشبكة",
            "المتطلب الموثّق": "اتصال بالإنترنت لتنزيل الصور والتحديثات"
          },
          {
            "الجزء": "النموذج المحلي",
            "المتطلب الموثّق": "غير محسوب ضمن الحد الأدنى؛ مثال README مع QwQ 32B FP16 يحتاج نحو 71.3 GB من ذاكرة الرسوميات"
          },
          {
            "الجزء": "الإنتاج",
            "المتطلب الموثّق": "يوصي README بجهاز عامل منفصل لحاويات الوكلاء"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        columns: [
          "المحرّك",
          "ما يوثّقه README"
        ],
        rows: [
          {
            "المحرّك": "Ollama",
            "ما يوثّقه README": "اضبط `OLLAMA_SERVER_URL` و`OLLAMA_SERVER_MODEL`، وأنشئ عبر Modelfile نموذجا بقيمة `num_ctx` أكبر"
          },
          {
            "المحرّك": "vLLM",
            "ما يوثّقه README": "دليل vLLM مع Qwen3.5-27B-FP8 للاستخدام المحلي في الإنتاج"
          },
          {
            "المحرّك": "llama.cpp وSGLang",
            "ما يوثّقه README": "عبر نقطة النهاية المتوافقة مع OpenAI؛ قد يلزم محلّل استدعاءات أدوات وقالب محادثة مناسبان"
          }
        ],
        note: "يذكر README أن PentAGI يستخدم سياقا بحجم 110K كهامش أمان، وأن `num_ctx` يُحدَّد عند إنشاء نموذج Ollama."
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: [
          "أول مطالبة وفق مثال README:",
          "`Assess https://target.example for common web application weaknesses. Focus on authentication, file handling and injection. Stay within this target and report confirmed findings with reproduction steps.`"
        ],
        items: [
          "**القوالب.** احفظ مطالبة كقالب لتقييمات مشابهة.",
          "**وضع Assistant.** وجّه التحقيق خطوة بخطوة مع تفويض اختياري لوكلاء فرعيين.",
          "**واجهات البرمجة.** REST وGraphQL برموز Bearer للأتمتة."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات الرئيسية",
        items: [
          "**أدوار الوكلاء.** وكلاء منفصلون للبحث والبرمجة والتثبيت والاختبار.",
          "**بيئة معزولة.** تُنفَّذ الأوامر في حاويات لا على الجهاز المضيف.",
          "**الذاكرة.** يمكن للتشغيلات اللاحقة البحث في النتائج المحفوظة.",
          "**الحدود.** حد للجولات وكشف للتكرار يوقفان الوكلاء العالقين.",
          "**التقارير.** عرض على الويب وتنزيل بصيغتي Markdown وPDF."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تبقى بيانات تشغيلك داخل تثبيتك ما لم ترسلها.** تقول سياسة الخصوصية إن المطالبات والنتائج تذهب إلى مزودي الذكاء الاصطناعي ومحركات البحث التي تضبطها، وإلى PentAGI Cloud فقط في الميزات التي تستخدمها. ومع نموذج محلي دون تلك الخدمات تبقى حركة النموذج داخل شبكتك.",
          "تسري [اتفاقية المستخدم النهائي](https://github.com/vxcontrol/pentagi/blob/main/EULA.md)، الإصدار 1.0 بتاريخ 2 ديسمبر 2026، على صور Docker وواجهة الويب إضافة إلى رخصة MIT. ولا تسمح إلا باختبارات اختراق قانونية ومصرّح بها وتحمّل المستخدم مسؤولية أفعال الوكلاء."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**نافذة سياق صغيرة جدا.** ردّ أحد المشرفين في [المشكلة 477](https://github.com/vxcontrol/pentagi/issues/477) على بلاغ عن تعثّر التشغيل (عادت استدعاءات الأدوات كنص) بأن Ollama يمنح النموذج 4K رمزا على جهاز بلا GPU ويقطع الباقي دون خطأ، بينما تشغل أولى مطالبات الوكلاء من 3K إلى 9K.",
          "**توقّع أن ينهي نموذج صغير كل المهام.** يقترح الرد نفسه (أُعيد إنتاج الحالة مع 2.3.0) استخدام `qwen2.5:7b` مع `OLLAMA_CONTEXT_LENGTH=32000` ويقول إن نموذجا بهذا الحجم سينهي جزءا من التدفقات فقط. ولا يخمّن PentAGI استدعاءات الأدوات من النص العادي.",
          "**محلّل استدعاءات غير مناسب.** مع llama.cpp أو SGLang أو vLLM قد يُفسد غيابُ المحلّل أو عدم توافقه الاستدعاءاتِ؛ اختبر المزوّد أولا بأداة `ctester`.",
          "**نماذج صغيرة بلا إشراف.** يعدّ README مراقبة التنفيذ وتخطيط المهام ضروريين دون 32B من المعاملات، مع ضعفين إلى ثلاثة أضعاف الرموز والوقت.",
          "**تحذير macOS.** قد يحذّر macOS من المثبّت المنزّل؛ استخدم الروابط الرسمية فقط وتحقق من المصدر قبل السماح له."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**فرق الأمن** التي تريد استضافة المنصة على خوادمها.",
          "**الباحثون** الحاصلون على إذن كتابي لأهدافهم.",
          "**المشغّلون ذوو وحدة رسوميات قوية أو نموذج سحابي،** بسبب متطلب السياق."
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "الحدود",
        items: [
          "**لا ضمان.** اكتمال التقرير لا يثبت أن النظام آمن.",
          "**ليست منتج محاكاة.** يذكر README أنها ليست أداة محاكاة اختراق بحملات محددة مسبقا."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "الرخصة",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[Strix](/ar/power-local-llm/strix-review)",
            "المنصات": "macOS / Windows / Linux + Docker",
            "الرخصة": "Apache-2.0",
            "الفرق الرئيسي": "أداة طرفية لاختبار التطبيقات أسهل في الإعداد"
          },
          {
            "التطبيق": "[garak](/ar/power-local-llm/garak-review)",
            "المنصات": "macOS / Windows / Linux",
            "الرخصة": "Apache-2.0",
            "الفرق الرئيسي": "يفحص ضعف نموذج لغوي لا نظام"
          }
        ],
        note: "تختلف هذه الأدوات في النطاق."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل PentAGI مجانية؟",
            a: "النسخة مفتوحة المصدر برخصة MIT مجانية. نسخة Enterprise مملوكة، وتذكر ملاحظات الإصدار مفتاحا مجانيا للتقييم الشخصي غير التجاري."
          },
          {
            q: "هل تحتاج PentAGI إلى الإنترنت؟",
            a: "يذكر README الاتصال لتنزيل الصور والتحديثات، ويعرض الاستخدام المعزول بنماذج محلية هدفا لميزات الإشراف."
          },
          {
            q: "من يقف وراء PentAGI؟",
            a: "شركة VXControl L.L.C-FZ المسجلة في منطقة ميدان الحرة بدبي وفق سياسة الخصوصية والشروط."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "تناسب PentAGI الفرق التي تريد منصة كاملة تستضيفها بنفسها وتستطيع تشغيل Docker بأمان. خطط للعتاد وفق السياق المطلوب، وقرر أمر فحوص التحديث قبل أول تشغيل، ولا تختبر إلا بإذن كتابي."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[PentAGI website](https://pentagi.com) — الموقع الرسمي، قُرئ في 25 ديسمبر 2026",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README: المتطلبات والتثبيت والنماذج المحلية",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — الاستخدام المسموح وبيانات الخصوصية",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — معالجة البيانات وفحوص التحديث",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — الإصدار الحالي بتاريخ 8 ديسمبر 2026",
          "[مشكلة GitHub رقم 477](https://github.com/vxcontrol/pentagi/issues/477) — بلاغ مستخدم ورد أحد المشرفين حول استدعاءات الأدوات مع Ollama المحلي، أُغلقت في 28 ديسمبر 2026"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Strix](/ar/power-local-llm/strix-review) — أداة وكلاء طرفية لاختبار التطبيقات.",
          "[مراجعة garak](/ar/power-local-llm/garak-review) — أداة لفحص النماذج اللغوية.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "PentAGI 리뷰: 내 서버에서 돌리는 AI 모의해킹",
    seoTitle: "PentAGI 리뷰: 내 서버에서 돌리는 AI 모의해킹",
    intro: "[PentAGI](https://pentagi.com)는 AI 에이전트 팀을 직접 운영하는 서버에 올려 줍니다. 허가받은 대상을 설명하면 작업을 계획하고 Docker 샌드박스에서 보안 도구를 실행한 뒤 보고서를 작성합니다. 코드는 MIT 라이선스이며 클라우드 또는 로컬 모델을 쓸 수 있습니다. 본인 소유이거나 명시적인 서면 허가를 받은 시스템에만 사용해야 합니다.",
    metaDescription: "PentAGI 리뷰: 오픈소스 AI 에이전트가 내 서버의 Docker 샌드박스에서 20개 이상의 보안 도구를 실행합니다. 클라우드와 로컬 모델 지원, 설치 방법과 하드웨어 요건.",
    twitterDescription: "PentAGI는 내 서버에서 AI 모의해킹 에이전트를 돌리며 Ollama와 vLLM도 지원합니다. 설치, 하드웨어, 확인할 점을 정리했습니다.",
    audience: "에이전트 플랫폼을 직접 운영하며 로컬 모델을 쓰려는 보안 담당자와 관리자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "pentagi 리뷰",
    targetKeywords: [
      "pentagi 리뷰",
      "pentagi ollama",
      "pentagi 설치",
      "pentagi 로컬 LLM",
      "pentagi 사양",
      "vxcontrol pentagi",
      "자체 호스팅 AI 침투 테스트"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**PentAGI는 직접 운영하는 서버에서 AI 에이전트 팀을 돌려, 허가받은 침투 테스트를 Docker 샌드박스에서 수행하고 보고서를 제공합니다.** **모델은 클라우드 제공업체나 Ollama·vLLM 기반 로컬 모델을 쓸 수 있습니다.**",
    quickAnswerTop: {
      ko: {
        question: "PentAGI는 로컬 모델로 작동합니까?",
        answer: "네. PentAGI는 내 서버에서 실행되며 [README](https://github.com/vxcontrol/pentagi)는 로컬 모델용 Ollama와 vLLM을 안내합니다. Ollama 기본값보다 훨씬 큰 컨텍스트 창이 필요하고, 110K 컨텍스트의 사용자 지정 모델 만드는 법이 나와 있습니다.",
        bullets: [
          "Docker와 Docker Compose 또는 Podman이 필요합니다.",
          "플랫폼 최소 사양에는 모델이 포함되지 않습니다.",
          "허가된 테스트 전용입니다."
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
        label: "PentAGI 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "PentAGI 소개",
        anchor: "what-is-pentagi"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "PentAGI 설치 방법",
        anchor: "setup"
      },
      {
        label: "하드웨어 요건",
        anchor: "hardware"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "주요 기능",
        anchor: "key-features"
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
        label: "이런 분께 맞습니다",
        anchor: "who-should-use"
      },
      {
        label: "한계",
        anchor: "limits"
      },
      {
        label: "경쟁 도구와 대안",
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
            text: "PentAGI는 일상 언어로 대상과 목표를 받아 여러 AI 에이전트가 컨테이너에서 테스트를 계획·실행하고 보고서를 만듭니다."
          },
          {
            type: "plain-terms",
            text: "직접 운영하는 소프트웨어 보안팀과 같아서, 테스트해도 되는 대상을 알려 주면 단계를 수행합니다."
          }
        ],
        items: [
          "운영: Docker를 쓰는 자체 서버이며 웹 콘솔이 포함됩니다.",
          "모델: 클라우드 제공업체, 호환 게이트웨이, 로컬 Ollama와 vLLM.",
          "라이선스: MIT 코드에 최종 사용자 계약이 더해지며 유료 Enterprise 판이 있습니다.",
          "버전: 2.3.0(2026년 12월 8일)이며 프로젝트의 최근 업데이트입니다.",
          "데이터: 클라우드나 제공업체로 보내지 않으면 로컬에 남고, 업데이트 확인은 요약을 보냅니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 아래 출처(2026년 12월 25일 확인)를 바탕으로 합니다. PromptQuorum은 PentAGI를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "PentAGI 설치 전에",
        content: "**먼저 업데이트 설정, Docker 접근 권한, 모델 컨텍스트를 확인하십시오.**",
        items: [
          "[개인정보 처리방침](https://pentagi.com/privacy/)은 서버가 3시간마다 버전, 플랫폼, 설정·사용 요약을 보낸다고 합니다. `UPDATE_CHECK_INTERVAL=0`은 서버 확인만 끄며 설치 프로그램 확인은 끄지 않습니다.",
          "로컬 모델: [README](https://github.com/vxcontrol/pentagi)는 110K 컨텍스트를 언급하고 약 71 GB의 비디오 메모리가 필요한 32B 예시를 듭니다.",
          "소형 모델: 32B 미만에서는 실행 감시와 작업 계획이 필수라고 개발사는 말하며 토큰과 시간이 2~3배 듭니다.",
          "주의: Docker 소켓 접근은 호스트의 root 권한에 가깝습니다. README는 별도 워커 장비를 권장합니다.",
          "대안: 명령줄 도구는 [Strix](/ko/power-local-llm/strix-review), 대상이 언어 모델이면 [garak](/ko/power-local-llm/garak-review)입니다."
        ],
        note: "2026년 12월 25일 확인. 모델 요구 수치는 개발사 자료입니다."
      },
      overview: {
        id: "what-is-pentagi",
        title: "PentAGI 소개",
        content: [
          "**PentAGI는 두바이의 VXControl이 개발하는, 허가된 침투 테스트용 다중 에이전트 시스템입니다.** README에 따르면 대상과 목표를 설명하면 에이전트가 격리된 Docker 컨테이너에서 20개 이상의 보안 도구로 단계를 계획·실행하고 보고서를 만듭니다. 개발사의 설명입니다.",
          "결과와 이전 접근은 벡터 검색이 되는 PostgreSQL에 저장되고, 선택형 지식 그래프가 호스트와 발견을 연결합니다. REST와 GraphQL로 자동화할 수 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**오픈소스 판은 무료이며 서버와 모델은 직접 준비합니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "설치",
            "내용": "[pentagi.com](https://pentagi.com) 설치 프로그램(Linux, macOS, Windows, Docker Compose)"
          },
          {
            "항목": "웹사이트",
            "내용": "[pentagi.com](https://pentagi.com)"
          },
          {
            "항목": "소스 코드",
            "내용": "[vxcontrol/pentagi](https://github.com/vxcontrol/pentagi), MIT + EULA"
          },
          {
            "항목": "버전",
            "내용": "[2.3.0, 2026년 12월 8일](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0)"
          },
          {
            "항목": "최근 업데이트",
            "내용": "2026년 12월 8일(릴리스)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[pentagi.com/privacy](https://pentagi.com/privacy/)"
          }
        ],
        note: "문서의 최소 사양은 2 vCPU, RAM 4 GB, 여유 디스크 20 GB이며 이미지와 업데이트용 인터넷이 필요합니다. README는 macOS가 설치 파일을 악성코드로 표시할 수 있다며 공식 링크만 쓰라고 하고, 관리자들은 자체 점검에서 탐지된 것이 없다고 밝혔습니다."
      },
      setup: {
        id: "setup",
        title: "PentAGI 설치 방법",
        content: [
          "**README는 Linux, macOS, Windows용 대화형 설치 프로그램을 제공합니다.**"
        ],
        numberedItems: [
          "Docker Compose가 포함된 Docker 또는 Podman을 설치합니다.",
          "[README](https://github.com/vxcontrol/pentagi)의 링크에서 운영체제에 맞는 설치 프로그램을 내려받아 압축을 풉니다.",
          "Docker API에 접근할 수 있는 상태로 실행합니다. README는 운영 환경에서 root를 권장하며 `docker` 그룹은 root에 준하는 권한이라고 경고합니다.",
          "클라우드 키나 Ollama 서버 등 모델 제공처를 하나 이상 선택합니다.",
          "웹 콘솔의 Flows에서 Automation 또는 Assistant 모드로 새 플로를 만듭니다.",
          "허가받은 대상, 범위, 원하는 결과를 입력합니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요건",
        columns: [
          "구분",
          "문서상 요건"
        ],
        rows: [
          {
            "구분": "플랫폼",
            "문서상 요건": "2 vCPU, RAM 4 GB, 여유 디스크 20 GB, Docker 필요"
          },
          {
            "구분": "네트워크",
            "문서상 요건": "이미지와 업데이트를 받으려면 인터넷 필요"
          },
          {
            "구분": "로컬 모델",
            "문서상 요건": "플랫폼 최소 사양에 포함되지 않음. README의 QwQ 32B FP16 예시는 약 71.3 GB의 비디오 메모리 필요"
          },
          {
            "구분": "운영 환경",
            "문서상 요건": "README는 에이전트 컨테이너용 별도 워커 장비를 권장"
          }
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        columns: [
          "실행 환경",
          "README 안내"
        ],
        rows: [
          {
            "실행 환경": "Ollama",
            "README 안내": "`OLLAMA_SERVER_URL`과 `OLLAMA_SERVER_MODEL`을 설정하고 Modelfile로 `num_ctx`가 큰 모델을 만듭니다"
          },
          {
            "실행 환경": "vLLM",
            "README 안내": "운영용 Qwen3.5-27B-FP8 vLLM 안내서 제공"
          },
          {
            "실행 환경": "llama.cpp, SGLang",
            "README 안내": "OpenAI 호환 엔드포인트로 연결. 맞는 도구 호출 파서와 채팅 템플릿이 필요할 수 있음"
          }
        ],
        note: "README에 따르면 PentAGI는 여유를 두어 110K 컨텍스트를 쓰며, `num_ctx`는 Ollama 모델을 만들 때 정해집니다."
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: [
          "README 예시를 따른 첫 프롬프트:",
          "`Assess https://target.example for common web application weaknesses. Focus on authentication, file handling and injection. Stay within this target and report confirmed findings with reproduction steps.`"
        ],
        items: [
          "**템플릿.** 비슷한 점검용 프롬프트를 플로 템플릿으로 저장합니다.",
          "**Assistant 모드.** 단계별로 조사를 이끌며 하위 에이전트에 맡길 수도 있습니다.",
          "**API.** Bearer 토큰을 쓰는 REST와 GraphQL로 자동화합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        items: [
          "**에이전트 역할.** 조사, 코딩, 설치, 테스트를 각각의 에이전트가 맡습니다.",
          "**샌드박스.** 명령은 호스트가 아닌 컨테이너에서 실행됩니다.",
          "**메모리.** 저장된 결과를 이후 실행에서 검색할 수 있습니다.",
          "**제한.** 턴 제한과 반복 감지가 멈춘 에이전트를 끝냅니다.",
          "**보고서.** 웹 화면과 Markdown·PDF 내려받기를 지원합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**실행 데이터는 보내지 않는 한 내 설치 환경에 남습니다.** 처리방침에 따르면 프롬프트와 결과는 설정한 AI 제공업체와 검색 서비스로 가며, PentAGI Cloud로는 해당 기능을 쓸 때만 갑니다. 로컬 모델을 쓰고 이런 서비스를 쓰지 않으면 모델 통신은 내 네트워크에 머뭅니다.",
          "[최종 사용자 계약](https://github.com/vxcontrol/pentagi/blob/main/EULA.md)(2026년 12월 2일자 1.0판)은 Docker 이미지와 웹 화면에 MIT와 함께 적용됩니다. 합법적이고 허가된 침투 테스트만 허용하며 에이전트 행위의 책임은 사용자에게 있습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**컨텍스트 창이 너무 작음.** 도구 호출이 일반 텍스트로 돌아와 실행이 멈췄다는 [issue 477](https://github.com/vxcontrol/pentagi/issues/477)의 사용자 보고에 관리자는 GPU가 없는 장비의 Ollama는 모델에 4K 토큰만 주고 나머지를 오류 없이 잘라내는데, 에이전트의 첫 프롬프트만 3K~9K라고 설명합니다.",
          "**소형 모델이 모든 작업을 끝낼 것이라 기대함.** 같은 답변(2.3.0에서 재현)은 `OLLAMA_CONTEXT_LENGTH=32000`의 `qwen2.5:7b`를 제안하며 이 크기의 모델은 플로의 일부만 끝낸다고 합니다. PentAGI는 일반 텍스트에서 도구 호출을 추측하지 않습니다.",
          "**맞지 않는 도구 호출 파서.** llama.cpp, SGLang, vLLM에서는 파서가 없거나 맞지 않으면 호출이 깨질 수 있으니 먼저 `ctester`로 확인합니다.",
          "**감독 없는 소형 모델.** README는 32B 미만에서 실행 감시와 작업 계획이 필수라고 하며 토큰과 시간이 2~3배 듭니다.",
          "**macOS 경고.** README에 따르면 macOS가 내려받은 설치 프로그램을 경고할 수 있습니다. 공식 링크만 쓰고 출처를 확인한 뒤 허용합니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 맞습니다",
        items: [
          "**자체 서버에서 플랫폼을 운영하려는 보안팀.**",
          "**대상에 대한 서면 허가를 가진 연구자.**",
          "**컨텍스트 요구를 감안해 강력한 GPU나 클라우드 모델을 쓸 수 있는 운영자.**"
        ]
      },
      whoShouldNotUse: {
        id: "limits",
        title: "한계",
        items: [
          "**보증이 아닙니다.** 보고서가 나왔다고 시스템이 안전한 것은 아닙니다.",
          "**시뮬레이션 제품이 아닙니다.** README는 미리 정의된 공격 캠페인이 있는 침해 시뮬레이션 도구가 아니라고 합니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Strix](/ko/power-local-llm/strix-review)",
            "플랫폼": "macOS / Windows / Linux + Docker",
            "라이선스": "Apache-2.0",
            "주요 차이": "애플리케이션 점검용 명령줄 도구로 설치가 더 간단함"
          },
          {
            "앱": "[garak](/ko/power-local-llm/garak-review)",
            "플랫폼": "macOS / Windows / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "시스템이 아닌 언어 모델의 약점을 점검"
          }
        ],
        note: "도구마다 범위가 다릅니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "PentAGI는 무료입니까?",
            a: "MIT 오픈소스 판은 무료입니다. PentAGI Enterprise는 독점 소프트웨어이며 릴리스 노트는 개인 비상업 평가용 무료 키를 언급합니다."
          },
          {
            q: "인터넷이 필요합니까?",
            a: "README는 이미지와 업데이트용 연결을 언급하며, 로컬 모델을 이용한 격리 환경 사용을 감독 기능의 목표로 설명합니다."
          },
          {
            q: "PentAGI는 누가 만듭니까?",
            a: "처리방침과 약관에 따르면 두바이 Meydan Free Zone에 등록된 VXControl L.L.C-FZ입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "완전한 자체 호스팅 플랫폼을 원하고 Docker를 안전하게 운영할 수 있는 팀에 맞습니다. 컨텍스트 요구에 맞춰 하드웨어를 계획하고, 첫 실행 전에 업데이트 확인 여부를 정하고, 서면 허가가 있는 대상만 테스트하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[PentAGI website](https://pentagi.com) — 공식 사이트, 2026년 12월 25일 확인",
          "[vxcontrol/pentagi on GitHub](https://github.com/vxcontrol/pentagi) — README: 사양, 설치, 로컬 모델",
          "[PentAGI End User License Agreement](https://github.com/vxcontrol/pentagi/blob/main/EULA.md) — 허용 사용과 데이터 관련 조항",
          "[PentAGI privacy policy](https://pentagi.com/privacy/) — 데이터 처리와 업데이트 확인",
          "[PentAGI 2.3.0 release](https://github.com/vxcontrol/pentagi/releases/tag/v2.3.0) — 현재 버전, 2026년 12월 8일",
          "[GitHub issue 477](https://github.com/vxcontrol/pentagi/issues/477) — 로컬 Ollama 도구 호출에 관한 사용자 보고와 관리자 답변(2026년 12월 28일 종료)"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Strix 리뷰](/ko/power-local-llm/strix-review) — 애플리케이션 점검용 명령줄 에이전트 도구.",
          "[garak 리뷰](/ko/power-local-llm/garak-review) — 언어 모델을 점검하는 스캐너.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
