// Agno Review
// Slug: agno-review
// Sources read 2026-12-25, no hands-on testing: docs.agno.com (llms.txt, SDK setup, Ollama, control plane), agno.com/pricing, os.agno.com/legal (privacy, terms),
// github.com/agno-agi/agno (README, release v3.3.6 of 2026-12-23, security advisories, open issues), agentos-docker README. Pricing is vendor-billed USD SaaS.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://docs.agno.com",
    nugget: {
      angle: "Python agents on your own runtime",
      fact: "Per the README, Agno is an SDK for agents, teams and workflows plus AgentOS, a runtime that serves them in your own cloud with an API and MCP.",
      sourceUrl: "https://github.com/agno-agi/agno#readme",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Agno Review: Build Python Agents on Your Own Runtime",
    seoTitle: "Agno Review: Build Python Agents on Your Own Runtime",
    intro: "[Agno](https://docs.agno.com) is an open-source Python framework and runtime for AI agents, made by Agno Inc. in New York. It can run with local models through Ollama, LM Studio, llama.cpp or vLLM. This review covers the 3.3 line and rests on the official docs, the repository and the company’s pricing and legal pages.",
    metaDescription: "Agno review: write agents in Python, serve them from your own machine or cloud with AgentOS and use local models. Setup, costs, telemetry and alternatives.",
    twitterDescription: "Agno review: write agents in Python, serve them from your own machine or cloud with AgentOS and use local models. Setup, costs, telemetry and alternatives.",
    audience: "Python developers who want to run agents on their own machine or servers and want to know what costs money and what leaves the machine.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "agno review",
    targetKeywords: [
      "agno review",
      "agno framework",
      "agno ollama",
      "agno local models",
      "agno pricing",
      "agno telemetry"
    ],
    current_models_mentioned: [
      "gpt-oss",
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agno lets you write AI agents in Python and serve them from your own machine or cloud through its AgentOS runtime, with sessions, memory and tracing.** **The toolkit is Apache 2.0; connecting the web control plane to a live deployment needs the Pro plan, $150 per month on the pricing page.**",
    quickAnswerTop: {
      en: {
        question: "Can Agno run with a local model?",
        answer: "Yes. The Agno docs describe local use through Ollama, LM Studio, llama.cpp and vLLM. The starter templates ask for an OpenAI API key by default, so switching to a local model is a step you make yourself.",
        bullets: [
          "Needs Python 3.9 or newer.",
          "Open source under Apache 2.0.",
          "Telemetry can be switched off with AGNO_TELEMETRY=false.",
          "The latest release is 3.3.7, dated 31 December 2026."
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
        label: "Before You Install Agno",
        anchor: "before-you-install"
      },
      {
        label: "What Is Agno?",
        anchor: "what-is-agno"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Agno With a Local Model",
        anchor: "setup"
      },
      {
        label: "Hardware and Software Requirements",
        anchor: "requirements"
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
        label: "Main Features",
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
        label: "Security and Limits to Know",
        anchor: "who-should-not-use"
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
            text: "Agno is a Python framework plus a self-hosted runtime for AI agents that can use local or cloud models."
          },
          {
            type: "plain-terms",
            text: "You write agents in Python, run them on your own computer or servers, and pick which model answers."
          }
        ],
        items: [
          "Free: the SDK and the AgentOS runtime are open source.",
          "Paid: per the pricing page, Pro costs $150 per month.",
          "Privacy: per the README, a telemetry event is sent per agent; prompts, messages and outputs are never sent.",
          "Maker: Agno Inc., New York.",
          "Maintenance: release 3.3.7 is dated 31 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: this review rests on the docs, the repository and the company’s public pages."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Agno",
        content: "**Decide where the model runs and whether you need the paid control plane before you build on Agno.**",
        items: [
          "Cost: the Pro plan, which connects the control plane to a live deployment, is $150 per month, per the [pricing page](https://www.agno.com/pricing).",
          "Known limit: an open [issue report](https://github.com/agno-agi/agno/issues/12421) says the Ollama adapter can drop answers that contain literal think tags.",
          "Be careful: if `OLLAMA_API_KEY` is set, the [Ollama docs](https://docs.agno.com/models/providers/local/ollama/overview) say the host defaults to Ollama Cloud, not your computer.",
          "Alternatives: [CrewAI](/power-local-llm/crewai-review), [Pydantic AI](/power-local-llm/pydantic-ai-review) or [LangGraph](/power-local-llm/langgraph-review)."
        ],
        note: "Based on the maker’s statements and user reports, read on 1 January 2027."
      },
      overview: {
        id: "what-is-agno",
        title: "What Is Agno?",
        content: [
          "**Agno has two main parts: an SDK for writing agents, teams and workflows in Python, and AgentOS, a runtime that serves them over an API.** The README also lists Super Agent, which delegates work, and CompanyOS, which tracks goals and tasks.",
          "Agno describes the product as a proactive agent platform that runs in your cloud. It can be reached from Claude and ChatGPT over MCP, or from Slack. The code is at [agno-agi/agno](https://github.com/agno-agi/agno)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        itemHeadings: true,
        content: [
          "**Agno is installed as a Python package; there is no desktop installer.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Package",
            "How to get it": "`pip install -U agno`"
          },
          {
            Option: "Runtime extras",
            "How to get it": "`pip install -U 'agno[os]'`"
          },
          {
            Option: "Local models",
            "How to get it": "Install [Ollama](https://ollama.com), then `pip install -U ollama`"
          },
          {
            Option: "Website",
            "How to get it": "[docs.agno.com](https://docs.agno.com)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/agno-agi/agno](https://github.com/agno-agi/agno)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[os.agno.com/legal/privacy](https://os.agno.com/legal/privacy)"
          }
        ],
        note: "Version 3.3.7 is dated 31 December 2026 on GitHub. A terminal and a Python environment are required."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Agno With a Local Model",
        content: [
          "**The steps follow the SDK setup and Ollama pages of the docs.**"
        ],
        numberedItems: [
          "Create a virtual environment with Python 3.9 or newer.",
          "Install the packages: `pip install -U agno ollama`.",
          "Install Ollama, run `ollama pull llama3.1` and clear `OLLAMA_API_KEY` in that terminal.",
          "In your agent, set `model=Ollama(id=\"llama3.1\", host=\"http://localhost:11434\", api_key=None)`.",
          "Set `AGNO_TELEMETRY=false` if you do not want telemetry.",
          "To serve agents over HTTP, install `agno[os]` and start AgentOS; it runs at `http://localhost:7777`.",
          "Optional: sign in at os.agno.com, choose Add OS, then Local, and enter that address."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware and Software Requirements",
        itemHeadings: true,
        content: [
          "**A supported Python version is the one stated requirement; hardware needs depend on the model you pick.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Python",
            "What the sources say": "3.9 or newer"
          },
          {
            Item: "Local model",
            "What the sources say": "Ollama app running on port 11434, or another supported server"
          },
          {
            Item: "Starter template",
            "What the sources say": "Git, Docker and, by default, an OpenAI API key"
          },
          {
            Item: "Price",
            "What the sources say": "Free plan $0; Pro $150 per month; Enterprise custom"
          }
        ],
        note: "No RAM or graphics memory figure was found for Agno itself. Pro add-ons on the pricing page: $30 per extra seat and $95 per extra live connection, per month."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**The docs have pages for four local routes.**"
        ],
        items: [
          "**Ollama:** local server on port 11434, no key.",
          "**LM Studio:** start its [API server](https://docs.agno.com/models/providers/local/lmstudio/overview) on port 1234.",
          "**llama.cpp:** through its OpenAI-compatible server.",
          "**vLLM:** examples use port 8000; Agno still wants a non-empty `VLLM_API_KEY`, and tool use needs vLLM’s [tool-calling flags](https://docs.agno.com/models/providers/local/vllm/overview).",
          "The setup page notes that its agent example needs a model that supports tool calling."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Folder inventory:** the [setup guide](https://docs.agno.com/sdk/setup) gives an agent read, list and search access to a folder and asks it to propose a structure.",
          "**Goals for a team:** the README names goals such as “fix issues reported in #bugs” or “keep our docs in sync”.",
          "**Inside your chat apps:** connect Claude or ChatGPT over MCP, or talk to agents in Slack."
        ]
      },
      features: {
        id: "key-features",
        title: "Main Features",
        content: [
          "**These come from the README, the docs and the release notes.**"
        ],
        items: [
          "**Agents, teams, workflows.** Built in Python, with tools and a knowledge base.",
          "**MCP.** AgentOS can be used from Claude and ChatGPT over MCP.",
          "**Local model providers.** Docs pages exist for Ollama, LM Studio, llama.cpp and vLLM.",
          "**Control plane.** A web interface to inspect conversations and traces and to review approvals.",
          "**Evaluations.** Release 3.3.6 adds evaluation suites that compare runs."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Your agents’ data is stored in the databases you configure, and the control plane sends requests from your browser to the runtime address you select.** The model provider you choose receives the prompts; with a local model server and no cloud tools configured they stay on your machine.",
          "Per the README, Agno sends a telemetry event per agent to learn which model providers to prioritize, and says prompts, messages and outputs are never sent. Setting `AGNO_TELEMETRY=false` turns it off."
        ],
        callouts: [
          {
            type: "note",
            text: "The [privacy policy](https://os.agno.com/legal/privacy) of Agno Inc. lists data collected by its web services, including session replays; read it before you sign in to os.agno.com."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Leaving `OLLAMA_API_KEY` set.** Requests then go to Ollama Cloud.",
          "**Copying the quickstart as it is.** Its examples use an OpenAI model and key; change `model=` for a local one.",
          "**Streaming structured output from Ollama.** An open [issue report](https://github.com/agno-agi/agno/issues/9262) says the format is dropped.",
          "**Running an old install.** Several published flaws were fixed in later versions."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Python developers** who want agents served over an API on their own infrastructure.",
          "**Teams starting on a local model** who accept that the templates default to a cloud key.",
          "**People who can budget for Pro** if they need the control plane on a live deployment."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Security and Limits to Know",
        items: [
          "**Security.** The [advisories](https://github.com/agno-agi/agno/security/advisories) list a code-execution flaw fixed in 2.3.24 and a SQL injection in the ClickHouse backend fixed in 2.8.5; upgrade old installs.",
          "**Stability.** An open [report](https://github.com/agno-agi/agno/issues/9262) says Ollama structured output is dropped when streaming."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competitors and Alternatives",
        itemHeadings: true,
        columns: [
          "Tool",
          "License",
          "Key difference"
        ],
        rows: [
          {
            Tool: "[CrewAI](/power-local-llm/crewai-review)",
            License: "MIT",
            "Key difference": "Role-based crews of agents"
          },
          {
            Tool: "[Pydantic AI](/power-local-llm/pydantic-ai-review)",
            License: "MIT",
            "Key difference": "Typed agents with schema validation"
          },
          {
            Tool: "[LangGraph](/power-local-llm/langgraph-review)",
            License: "MIT",
            "Key difference": "Graph-based, stateful agent flows"
          }
        ],
        note: "Licences as listed in our directory."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Agno free?",
            a: "The code is Apache 2.0 and the free plan is $0. Charges apply to the Pro and Enterprise plans."
          },
          {
            q: "Does Agno work without internet?",
            a: "The sources do not promise it. With a local model server the prompts stay local, but telemetry should be switched off and no cloud tools configured."
          },
          {
            q: "Who makes Agno?",
            a: "Agno Inc., with an address on Madison Avenue in New York, per its privacy policy and terms."
          },
          {
            q: "Is Agno a desktop app?",
            a: "No. It is a Python library and a runtime; the control plane is a web page."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Agno suits Python developers who want one toolkit for agents and a self-hosted runtime, and who can live with a paid plan for connecting the control plane to live deployments. Before using it for private data, switch off telemetry, point it at a local model server explicitly and keep it updated."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Agno docs](https://docs.agno.com) — official documentation.",
          "[Agno repository and README](https://github.com/agno-agi/agno) — README, licence and telemetry note.",
          "[Release v3.3.6](https://github.com/agno-agi/agno/releases/tag/v3.3.6) — release notes dated 23 December 2026.",
          "[Ollama setup](https://docs.agno.com/models/providers/local/ollama/overview) — local and cloud Ollama use.",
          "[Agno pricing](https://www.agno.com/pricing) — plans and prices, read 25 December 2026.",
          "[Privacy policy](https://os.agno.com/legal/privacy) — company address and data collected.",
          "[Security advisories](https://github.com/agno-agi/agno/security/advisories) — published advisories.",
          "[Release v3.3.7](https://github.com/agno-agi/agno/releases/tag/v3.3.7) — latest release, dated 31 December 2026.",
          "[SDK setup](https://docs.agno.com/sdk/setup) — install and quickstart, read 1 January 2027.",
          "[vLLM page](https://docs.agno.com/models/providers/local/vllm/overview) — local server settings, read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[CrewAI](/power-local-llm/crewai-review) — Role-based crews of agents",
          "[Pydantic AI](/power-local-llm/pydantic-ai-review) — Typed agents with schema validation",
          "[LangGraph](/power-local-llm/langgraph-review) — Graph-based, stateful agent flows",
          "[Local AI software directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Agno Review: Build Python Agents on Your Own Runtime",
      description: "Agno review: write agents in Python, serve them from your own machine or cloud with AgentOS and use local models. Setup, costs, telemetry and alternatives.",
      url: "https://www.promptquorum.com/power-local-llm/agno-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Agno",
          url: "https://docs.agno.com",
          operatingSystem: "macOS, Windows, Linux",
          license: "Apache-2.0",
          softwareVersion: "3.3.7"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/agno-review"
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
          name: "Agno Review",
          item: "https://www.promptquorum.com/power-local-llm/agno-review"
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
    title: "Agno Review: Python-Agenten auf eigener Laufzeit",
    seoTitle: "Agno Review: Python-Agenten auf eigener Laufzeit",
    intro: "[Agno](https://docs.agno.com) ist ein quelloffenes Python-Framework mit Laufzeit für KI-Agenten von Agno Inc. aus New York. Es arbeitet mit lokalen Modellen über Ollama, LM Studio, llama.cpp oder vLLM. Diese Rezension behandelt die Version-3.3-Reihe und stützt sich auf die offizielle Dokumentation, das Repository sowie Preis- und Rechtsseiten.",
    metaDescription: "Agno Review: Agenten in Python schreiben, mit AgentOS auf eigenem Rechner oder in eigener Cloud betreiben und lokale Modelle nutzen. Setup und Kosten.",
    twitterDescription: "Agno Review: Agenten in Python schreiben, mit AgentOS auf eigenem Rechner oder in eigener Cloud betreiben und lokale Modelle nutzen. Setup und Kosten.",
    audience: "Python-Entwickler, die Agenten auf eigenen Rechnern oder Servern betreiben und wissen möchten, was Geld kostet und was den Rechner verlässt.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "agno rezension",
    targetKeywords: [
      "agno rezension",
      "agno framework",
      "agno ollama",
      "agno lokale modelle",
      "agno preise",
      "agno telemetrie"
    ],
    current_models_mentioned: [
      "gpt-oss",
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mit Agno schreiben Sie KI-Agenten in Python und betreiben sie über die Laufzeit AgentOS auf eigenem Rechner oder in eigener Cloud, mit Sitzungen, Gedächtnis und Tracing.** **Der Baukasten steht unter Apache 2.0; um die Web-Konsole an eine Live-Installation anzubinden, braucht es den Pro-Tarif, laut Preisseite 150 $ im Monat.**",
    quickAnswerTop: {
      de: {
        question: "Läuft Agno mit einem lokalen Modell?",
        answer: "Ja. Die Agno-Dokumentation beschreibt den lokalen Betrieb mit Ollama, LM Studio, llama.cpp und vLLM. Die Startvorlagen verlangen standardmäßig einen OpenAI-API-Schlüssel, den Wechsel auf ein lokales Modell nehmen Sie selbst vor.",
        bullets: [
          "Benötigt Python 3.9 oder neuer.",
          "Quelloffen unter Apache 2.0.",
          "Telemetrie lässt sich mit AGNO_TELEMETRY=false abschalten.",
          "Die neueste Version ist 3.3.7 vom 31. Dezember 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation von Agno",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Agno?",
        anchor: "what-is-agno"
      },
      {
        label: "Bezug und Download",
        anchor: "get-it"
      },
      {
        label: "Agno mit lokalem Modell einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware- und Software-Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Wichtigste Funktionen",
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
        label: "Sicherheit und Grenzen",
        anchor: "who-should-not-use"
      },
      {
        label: "Konkurrenten und Alternativen",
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
            text: "Agno ist ein Python-Framework mit selbst gehosteter Laufzeit für KI-Agenten, die lokale oder Cloud-Modelle nutzen."
          },
          {
            type: "plain-terms",
            text: "Sie schreiben Agenten in Python, betreiben sie auf eigenen Rechnern und wählen, welches Modell antwortet."
          }
        ],
        items: [
          "Kostenlos: SDK und Laufzeit AgentOS sind quelloffen.",
          "Kostenpflichtig: Pro kostet laut Preisseite 150 $ im Monat.",
          "Datenschutz: Laut README wird je Agent ein Telemetrie-Ereignis gesendet; Prompts, Nachrichten und Ausgaben nie.",
          "Anbieter: Agno Inc., New York.",
          "Pflege: Version 3.3.7 ist auf den 31. Dezember 2026 datiert."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: Diese Rezension stützt sich auf Dokumentation, Repository und öffentliche Seiten des Anbieters."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Agno",
        content: "**Klären Sie vor dem Aufbau, wo das Modell läuft und ob Sie die kostenpflichtige Konsole brauchen.**",
        items: [
          "Kosten: Der Pro-Tarif, der die Konsole an eine Live-Installation anbindet, kostet laut [Preisseite](https://www.agno.com/pricing) 150 $ im Monat.",
          "Bekannte Grenze: Laut einem offenen [Fehlerbericht](https://github.com/agno-agi/agno/issues/12421) kann der Ollama-Adapter Antworten mit wörtlichen Think-Tags verwerfen.",
          "Vorsicht: Ist `OLLAMA_API_KEY` gesetzt, zielt der Host laut [Ollama-Dokumentation](https://docs.agno.com/models/providers/local/ollama/overview) auf Ollama Cloud statt auf Ihren Rechner.",
          "Alternativen: [CrewAI](/de/power-local-llm/crewai-review), [Pydantic AI](/de/power-local-llm/pydantic-ai-review) oder [LangGraph](/de/power-local-llm/langgraph-review)."
        ],
        note: "Angaben des Anbieters und Nutzerberichte, gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is-agno",
        title: "Was ist Agno?",
        content: [
          "**Agno besteht aus zwei Hauptteilen: einem SDK für Agenten, Teams und Workflows in Python und AgentOS, einer Laufzeit, die sie über eine API bereitstellt.** Die README nennt außerdem den Super Agent, der Arbeit verteilt, und CompanyOS zur Verfolgung von Zielen und Aufgaben.",
          "Agno beschreibt das Produkt als proaktive Agentenplattform, die in Ihrer Cloud läuft. Erreichbar ist sie aus Claude und ChatGPT über MCP oder über Slack. Der Code liegt unter [agno-agi/agno](https://github.com/agno-agi/agno)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezug und Download",
        itemHeadings: true,
        content: [
          "**Agno wird als Python-Paket installiert; ein Desktop-Installationsprogramm gibt es nicht.**"
        ],
        columns: [
          "Weg",
          "So bekommst du es"
        ],
        rows: [
          {
            Weg: "Paket",
            "So bekommst du es": "`pip install -U agno`"
          },
          {
            Weg: "Laufzeit-Extras",
            "So bekommst du es": "`pip install -U 'agno[os]'`"
          },
          {
            Weg: "Lokale Modelle",
            "So bekommst du es": "[Ollama](https://ollama.com) installieren, dann `pip install -U ollama`"
          },
          {
            Weg: "Website",
            "So bekommst du es": "[docs.agno.com](https://docs.agno.com)"
          },
          {
            Weg: "Quellcode",
            "So bekommst du es": "[github.com/agno-agi/agno](https://github.com/agno-agi/agno)"
          },
          {
            Weg: "Datenschutzerklärung",
            "So bekommst du es": "[os.agno.com/legal/privacy](https://os.agno.com/legal/privacy)"
          }
        ],
        note: "Version 3.3.7 ist auf GitHub auf den 31. Dezember 2026 datiert. Nötig sind Terminal und Python-Umgebung."
      },
      setup: {
        id: "setup",
        title: "Agno mit lokalem Modell einrichten",
        content: [
          "**Die Schritte folgen den Seiten zu SDK-Einrichtung und Ollama in der Dokumentation.**"
        ],
        numberedItems: [
          "Eine virtuelle Umgebung mit Python 3.9 oder neuer anlegen.",
          "Pakete installieren: `pip install -U agno ollama`.",
          "Ollama installieren, `ollama pull llama3.1` ausführen und `OLLAMA_API_KEY` in diesem Terminal leeren.",
          "Im Agenten `model=Ollama(id=\"llama3.1\", host=\"http://localhost:11434\", api_key=None)` setzen.",
          "`AGNO_TELEMETRY=false` setzen, wenn Sie keine Telemetrie wollen.",
          "Für HTTP-Zugriff `agno[os]` installieren und AgentOS starten; es läuft unter `http://localhost:7777`.",
          "Optional: Bei os.agno.com anmelden, Add OS und dann Local wählen und diese Adresse eintragen."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware- und Software-Anforderungen",
        itemHeadings: true,
        content: [
          "**Als einzige Voraussetzung wird eine passende Python-Version genannt; der Hardwarebedarf hängt vom gewählten Modell ab.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "Python",
            "Laut Quellen": "3.9 oder neuer"
          },
          {
            Punkt: "Lokales Modell",
            "Laut Quellen": "Ollama-App auf Port 11434 oder ein anderer unterstützter Server"
          },
          {
            Punkt: "Startvorlage",
            "Laut Quellen": "Git, Docker und standardmäßig ein OpenAI-API-Schlüssel"
          },
          {
            Punkt: "Preis",
            "Laut Quellen": "Gratis 0 $; Pro 150 $ pro Monat; Enterprise auf Anfrage"
          }
        ],
        note: "Zum RAM- oder Grafikspeicherbedarf von Agno selbst wurde nichts gefunden. Zusatzkosten laut Preisseite je Monat: 30 $ pro weiterem Platz und 95 $ pro weiterer Live-Verbindung. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Die Dokumentation beschreibt vier lokale Wege.**"
        ],
        items: [
          "**Ollama:** lokaler Server auf Port 11434 ohne Schlüssel.",
          "**LM Studio:** den [API-Server](https://docs.agno.com/models/providers/local/lmstudio/overview) auf Port 1234 starten.",
          "**llama.cpp:** über den OpenAI-kompatiblen Server.",
          "**vLLM:** Beispiele nutzen Port 8000; Agno verlangt trotzdem einen nicht leeren `VLLM_API_KEY`, und Werkzeugnutzung braucht die [Tool-Calling-Optionen](https://docs.agno.com/models/providers/local/vllm/overview) von vLLM.",
          "Laut Einrichtungsseite braucht das Agentenbeispiel ein Modell mit Tool-Calling."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Ordner-Inventur:** Die [Einrichtungsanleitung](https://docs.agno.com/sdk/setup) gibt einem Agenten Lese-, Auflist- und Suchzugriff auf einen Ordner und lässt ihn eine Struktur vorschlagen.",
          "**Ziele für ein Team:** Das README nennt Ziele wie „fix issues reported in #bugs“ oder „keep our docs in sync“.",
          "**In Ihren Chat-Apps:** Claude oder ChatGPT per MCP verbinden oder in Slack mit Agenten sprechen."
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtigste Funktionen",
        content: [
          "**Sie stammen aus README, Dokumentation und Versionshinweisen.**"
        ],
        items: [
          "**Agenten, Teams, Workflows.** In Python gebaut, mit Werkzeugen und Wissensbasis.",
          "**MCP.** AgentOS lässt sich aus Claude und ChatGPT über MCP nutzen.",
          "**Lokale Anbieter.** Dokumentationsseiten gibt es für Ollama, LM Studio, llama.cpp und vLLM.",
          "**Konsole.** Weboberfläche zum Prüfen von Gesprächen, Traces und Freigaben.",
          "**Evaluationen.** Version 3.3.6 ergänzt Testsuiten, die Läufe vergleichen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Die Daten Ihrer Agenten liegen in den von Ihnen eingerichteten Datenbanken, und die Konsole schickt Anfragen aus Ihrem Browser an die gewählte Laufzeit-Adresse.** Der Modellanbieter erhält die Prompts; mit lokalem Modellserver und ohne Cloud-Werkzeuge bleiben sie auf Ihrem Rechner.",
          "Laut README sendet Agno je Agent ein Telemetrie-Ereignis, um Modellanbieter zu priorisieren, und überträgt nie Prompts, Nachrichten oder Ausgaben. Mit `AGNO_TELEMETRY=false` schalten Sie es ab."
        ],
        callouts: [
          {
            type: "note",
            text: "Die [Datenschutzerklärung](https://os.agno.com/legal/privacy) von Agno Inc. führt Daten auf, die die Webdienste erheben, darunter Sitzungsaufzeichnungen; lesen Sie sie vor der Anmeldung bei os.agno.com."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**`OLLAMA_API_KEY` gesetzt lassen.** Anfragen gehen dann an Ollama Cloud.",
          "**Den Quickstart unverändert übernehmen.** Die Beispiele nutzen ein OpenAI-Modell samt Schlüssel; ändern Sie `model=` für ein lokales.",
          "**Strukturierte Ausgabe von Ollama streamen.** Laut einem offenen [Fehlerbericht](https://github.com/agno-agi/agno/issues/9262) geht das Format verloren.",
          "**Eine alte Installation betreiben.** Mehrere veröffentlichte Lücken wurden erst in neueren Versionen behoben."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es sich eignet",
        items: [
          "**Python-Entwickler**, die Agenten über eine API auf eigener Infrastruktur bereitstellen möchten.",
          "**Teams mit lokalem Modell**, die akzeptieren, dass die Vorlagen standardmäßig einen Cloud-Schlüssel vorsehen.",
          "**Wer Pro einplanen kann**, falls die Konsole an einem Live-Deployment gebraucht wird."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Sicherheit und Grenzen",
        items: [
          "**Sicherheit.** Die [Sicherheitshinweise](https://github.com/agno-agi/agno/security/advisories) nennen eine in 2.3.24 behobene Codeausführung und eine in 2.8.5 behobene SQL-Injection im ClickHouse-Backend; aktualisieren Sie alte Installationen.",
          "**Stabilität.** Laut einem offenen [Bericht](https://github.com/agno-agi/agno/issues/9262) geht strukturierte Ausgabe von Ollama beim Streaming verloren."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Konkurrenten und Alternativen",
        itemHeadings: true,
        columns: [
          "Tool",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            Tool: "[CrewAI](/de/power-local-llm/crewai-review)",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Rollenbasierte Agenten-Crews"
          },
          {
            Tool: "[Pydantic AI](/de/power-local-llm/pydantic-ai-review)",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Typisierte Agenten mit Schemaprüfung"
          },
          {
            Tool: "[LangGraph](/de/power-local-llm/langgraph-review)",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Graphbasierte, zustandsbehaftete Abläufe"
          }
        ],
        note: "Lizenzen laut unserem Verzeichnis."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Agno kostenlos?",
            a: "Der Code steht unter Apache 2.0 und der Gratistarif kostet nichts. Pro und Enterprise sind kostenpflichtig."
          },
          {
            q: "Funktioniert Agno ohne Internet?",
            a: "Die Quellen sagen das nicht zu. Mit lokalem Modellserver bleiben die Prompts lokal, Telemetrie sollte aus und keine Cloud-Werkzeuge eingebunden sein."
          },
          {
            q: "Wer entwickelt Agno?",
            a: "Agno Inc. mit Anschrift an der Madison Avenue in New York, laut Datenschutzerklärung und Nutzungsbedingungen."
          },
          {
            q: "Ist Agno eine Desktop-App?",
            a: "Nein. Es ist eine Python-Bibliothek mit Laufzeit; die Konsole ist eine Webseite."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Agno eignet sich für Python-Entwickler, die Agenten und eine selbst gehostete Laufzeit aus einer Hand möchten und für die Anbindung der Konsole an Live-Deployments bezahlen können. Für vertrauliche Daten sollten Sie die Telemetrie abschalten, ausdrücklich auf einen lokalen Modellserver verweisen und aktuell bleiben."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Agno-Dokumentation](https://docs.agno.com) — offizielle Dokumentation.",
          "[Agno-Repository und README](https://github.com/agno-agi/agno) — README, Lizenz und Telemetriehinweis.",
          "[Version v3.3.6](https://github.com/agno-agi/agno/releases/tag/v3.3.6) — Versionshinweise vom 23. Dezember 2026.",
          "[Ollama-Einrichtung](https://docs.agno.com/models/providers/local/ollama/overview) — lokale Nutzung und Cloud mit Ollama.",
          "[Agno-Preise](https://www.agno.com/pricing) — Tarife und Preise, gelesen am 25. Dezember 2026.",
          "[Datenschutzerklärung](https://os.agno.com/legal/privacy) — Firmenanschrift und erhobene Daten.",
          "[Sicherheitshinweise](https://github.com/agno-agi/agno/security/advisories) — veröffentlichte Sicherheitshinweise.",
          "[Release v3.3.7](https://github.com/agno-agi/agno/releases/tag/v3.3.7) — neueste Version vom 31. Dezember 2026.",
          "[SDK-Einrichtung](https://docs.agno.com/sdk/setup) — Installation und Quickstart, gelesen am 1. Januar 2027.",
          "[vLLM-Seite](https://docs.agno.com/models/providers/local/vllm/overview) — Einstellungen für den lokalen Server, gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[CrewAI](/de/power-local-llm/crewai-review) — Rollenbasierte Agenten-Crews",
          "[Pydantic AI](/de/power-local-llm/pydantic-ai-review) — Typisierte Agenten mit Schemaprüfung",
          "[LangGraph](/de/power-local-llm/langgraph-review) — Graphbasierte, zustandsbehaftete Abläufe",
          "[Verzeichnis für Software für lokale KI](/de/directory) — der vollständige Katalog der Werkzeuge für lokale KI."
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
    title: "Avis Agno : agents Python sur votre propre runtime",
    seoTitle: "Avis Agno : agents Python sur votre propre runtime",
    intro: "[Agno](https://docs.agno.com) est un framework Python open source doté d’un runtime pour agents IA, édité par Agno Inc. à New York. Il fonctionne avec des modèles locaux via Ollama, LM Studio, llama.cpp ou vLLM. Cet avis porte sur la série 3.3 et s’appuie sur la documentation officielle, le dépôt et les pages tarifaires et légales de l’éditeur.",
    metaDescription: "Avis Agno : écrivez des agents en Python, servez-les depuis votre machine ou cloud avec AgentOS et utilisez des modèles locaux. Installation et coûts.",
    twitterDescription: "Avis Agno : écrivez des agents en Python, servez-les depuis votre machine ou cloud avec AgentOS et utilisez des modèles locaux. Installation et coûts.",
    audience: "Développeurs Python qui veulent exécuter des agents sur leurs machines et savoir ce qui est payant et ce qui quitte la machine.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis agno",
    targetKeywords: [
      "avis agno",
      "agno framework",
      "agno ollama",
      "agno modèles locaux",
      "agno tarifs",
      "agno télémétrie"
    ],
    current_models_mentioned: [
      "gpt-oss",
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agno vous permet d’écrire des agents IA en Python et de les servir depuis votre machine ou votre cloud avec le runtime AgentOS, avec sessions, mémoire et traçage.** **La boîte à outils est sous Apache 2.0 ; relier la console web à un déploiement en production demande l’offre Pro, 150 $ par mois d’après la page des tarifs.**",
    quickAnswerTop: {
      fr: {
        question: "Agno peut-il utiliser un modèle local ?",
        answer: "Oui. La documentation décrit l’usage local avec Ollama, LM Studio, llama.cpp et vLLM. Les modèles de démarrage demandent par défaut une clé API OpenAI ; le passage au local reste à faire vous-même.",
        bullets: [
          "Nécessite Python 3.9 ou plus récent.",
          "Open source sous Apache 2.0.",
          "La télémétrie se coupe avec AGNO_TELEMETRY=false.",
          "La dernière version est la 3.3.7, datée du 31 décembre 2026."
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
        label: "Avant d’installer Agno",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Agno ?",
        anchor: "what-is-agno"
      },
      {
        label: "Obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer Agno avec un modèle local",
        anchor: "setup"
      },
      {
        label: "Matériel et logiciels requis",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage-examples"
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
        label: "À qui il convient",
        anchor: "who-should-use"
      },
      {
        label: "Sécurité et limites à connaître",
        anchor: "who-should-not-use"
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
            text: "Agno est un framework Python avec moteur auto-hébergé pour des agents IA utilisant des modèles locaux ou cloud."
          },
          {
            type: "plain-terms",
            text: "Vous écrivez des agents en Python, les exécutez chez vous et choisissez le modèle qui répond."
          }
        ],
        items: [
          "Gratuit : le SDK et le runtime AgentOS sont open source.",
          "Payant : selon la page tarifaire, Pro coûte 150 $ par mois.",
          "Confidentialité : selon le README, un événement de télémétrie part par agent ; les prompts, messages et sorties ne sont jamais envoyés.",
          "Éditeur : Agno Inc., New York.",
          "Maintenance : la version 3.3.7 est datée du 31 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nos soins : cet avis repose sur la documentation, le dépôt et les pages publiques de l’éditeur."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Agno",
        content: "**Avant de construire sur Agno, décidez où tourne le modèle et si la console payante vous est nécessaire.**",
        items: [
          "Coût : l’offre Pro, qui relie la console à un déploiement en production, coûte 150 $ par mois selon la [page des tarifs](https://www.agno.com/pricing).",
          "Limite connue : un [signalement ouvert](https://github.com/agno-agi/agno/issues/12421) indique que l’adaptateur Ollama peut perdre des réponses contenant des balises think littérales.",
          "Attention : si `OLLAMA_API_KEY` est définie, la [documentation Ollama](https://docs.agno.com/models/providers/local/ollama/overview) indique que l’hôte pointe par défaut vers Ollama Cloud et non votre ordinateur.",
          "Alternatives : [CrewAI](/fr/power-local-llm/crewai-review), [Pydantic AI](/fr/power-local-llm/pydantic-ai-review) ou [LangGraph](/fr/power-local-llm/langgraph-review)."
        ],
        note: "Déclarations de l’éditeur et signalements d’utilisateurs, lus le 1er janvier 2027."
      },
      overview: {
        id: "what-is-agno",
        title: "Qu’est-ce que Agno ?",
        content: [
          "**Agno comprend deux parties principales : un SDK pour écrire agents, équipes et workflows en Python, et AgentOS, un moteur qui les expose via une API.** Le README cite aussi Super Agent, qui délègue le travail, et CompanyOS, qui suit objectifs et tâches.",
          "Agno se présente comme une plateforme d’agents proactifs exécutée dans votre cloud, accessible depuis Claude et ChatGPT via MCP ou depuis Slack. Le code est sur [agno-agi/agno](https://github.com/agno-agi/agno)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir",
        itemHeadings: true,
        content: [
          "**Agno s’installe comme paquet Python ; il n’existe pas d’installateur de bureau.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Paquet",
            "Comment l’obtenir": "`pip install -U agno`"
          },
          {
            Option: "Extras du moteur",
            "Comment l’obtenir": "`pip install -U 'agno[os]'`"
          },
          {
            Option: "Modèles locaux",
            "Comment l’obtenir": "Installer [Ollama](https://ollama.com), puis `pip install -U ollama`"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[docs.agno.com](https://docs.agno.com)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/agno-agi/agno](https://github.com/agno-agi/agno)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[os.agno.com/legal/privacy](https://os.agno.com/legal/privacy)"
          }
        ],
        note: "La version 3.3.7 est datée du 31 décembre 2026 sur GitHub. Un terminal et un environnement Python sont nécessaires."
      },
      setup: {
        id: "setup",
        title: "Installer Agno avec un modèle local",
        content: [
          "**Les étapes suivent les pages d’installation du SDK et d’Ollama de la documentation.**"
        ],
        numberedItems: [
          "Créez un environnement virtuel avec Python 3.9 ou plus récent.",
          "Installez les paquets : `pip install -U agno ollama`.",
          "Installez Ollama, lancez `ollama pull llama3.1` et videz `OLLAMA_API_KEY` dans ce terminal.",
          "Dans votre agent, indiquez `model=Ollama(id=\"llama3.1\", host=\"http://localhost:11434\", api_key=None)`.",
          "Définissez `AGNO_TELEMETRY=false` si vous refusez la télémétrie.",
          "Pour servir les agents en HTTP, installez `agno[os]` et démarrez AgentOS ; il écoute sur `http://localhost:7777`.",
          "Facultatif : connectez-vous à os.agno.com, choisissez Add OS puis Local et saisissez cette adresse."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Matériel et logiciels requis",
        itemHeadings: true,
        content: [
          "**La seule exigence annoncée est une version de Python compatible ; le matériel dépend du modèle choisi.**"
        ],
        columns: [
          "Élément",
          "Selon les sources"
        ],
        rows: [
          {
            "Élément": "Python",
            "Selon les sources": "3.9 ou plus récent"
          },
          {
            "Élément": "Modèle local",
            "Selon les sources": "Application Ollama sur le port 11434 ou autre serveur pris en charge"
          },
          {
            "Élément": "Modèle de démarrage",
            "Selon les sources": "Git, Docker et par défaut une clé API OpenAI"
          },
          {
            "Élément": "Prix",
            "Selon les sources": "Gratuit 0 $ ; Pro 150 $ par mois ; Enterprise sur devis"
          }
        ],
        note: "Aucune exigence de RAM ou de mémoire graphique propre à Agno n’a été trouvée. Suppléments mensuels selon les tarifs : 30 $ par siège et 95 $ par connexion en direct supplémentaire. Prix en dollars US ; les prix en France peuvent varier."
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**La documentation décrit quatre voies locales.**"
        ],
        items: [
          "**Ollama :** serveur local sur le port 11434, sans clé.",
          "**LM Studio :** démarrez son [serveur API](https://docs.agno.com/models/providers/local/lmstudio/overview) sur le port 1234.",
          "**llama.cpp :** via son serveur compatible OpenAI.",
          "**vLLM :** les exemples utilisent le port 8000 ; Agno exige tout de même une `VLLM_API_KEY` non vide, et les outils demandent les [options d’appel d’outils](https://docs.agno.com/models/providers/local/vllm/overview) de vLLM.",
          "La page d’installation précise que son exemple d’agent exige un modèle capable d’appeler des outils."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Inventaire d’un dossier :** le [guide d’installation](https://docs.agno.com/sdk/setup) donne à un agent l’accès en lecture, liste et recherche à un dossier et lui demande une organisation.",
          "**Objectifs pour une équipe :** le README cite des objectifs comme « fix issues reported in #bugs » ou « keep our docs in sync ».",
          "**Dans vos messageries :** connectez Claude ou ChatGPT par MCP, ou parlez aux agents dans Slack."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Elles proviennent du README, de la documentation et des notes de version.**"
        ],
        items: [
          "**Agents, équipes, workflows.** Écrits en Python, avec outils et base de connaissances.",
          "**MCP.** AgentOS s’utilise depuis Claude et ChatGPT via MCP.",
          "**Fournisseurs locaux.** Des pages existent pour Ollama, LM Studio, llama.cpp et vLLM.",
          "**Console.** Interface web pour examiner conversations, traces et approbations.",
          "**Évaluations.** La version 3.3.6 ajoute des suites qui comparent les exécutions."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Les données des agents sont stockées dans les bases que vous configurez, et la console envoie les requêtes depuis votre navigateur à l’adresse du moteur choisie.** Le fournisseur du modèle reçoit les prompts ; avec un serveur local et sans outil cloud, ils restent sur votre machine.",
          "Selon le README, Agno envoie un événement de télémétrie par agent pour orienter ses choix de fournisseurs, sans jamais envoyer prompts, messages ni sorties. `AGNO_TELEMETRY=false` le désactive."
        ],
        callouts: [
          {
            type: "note",
            text: "La [politique de confidentialité](https://os.agno.com/legal/privacy) d’Agno Inc. énumère les données collectées par ses services web, dont des enregistrements de session ; lisez-la avant de vous connecter à os.agno.com."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Laisser `OLLAMA_API_KEY` définie.** Les requêtes partent alors vers Ollama Cloud.",
          "**Copier le démarrage rapide tel quel.** Ses exemples utilisent un modèle et une clé OpenAI ; changez `model=` pour un modèle local.",
          "**Diffuser en continu une sortie structurée d’Ollama.** Un [signalement ouvert](https://github.com/agno-agi/agno/issues/9262) indique que le format est perdu.",
          "**Garder une vieille installation.** Plusieurs failles publiées ont été corrigées dans des versions plus récentes."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il convient",
        items: [
          "**Développeurs Python** voulant servir des agents par API sur leur propre infrastructure.",
          "**Équipes en modèle local** acceptant que les modèles de démarrage prévoient une clé cloud.",
          "**Ceux qui peuvent payer Pro** s’il leur faut la console sur un déploiement en direct."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Sécurité et limites à connaître",
        items: [
          "**Sécurité.** Les [avis de sécurité](https://github.com/agno-agi/agno/security/advisories) citent une exécution de code corrigée en 2.3.24 et une injection SQL du backend ClickHouse corrigée en 2.8.5 ; mettez à jour les anciennes installations.",
          "**Stabilité.** Un [signalement ouvert](https://github.com/agno-agi/agno/issues/9262) indique que la sortie structurée d’Ollama est perdue en streaming."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concurrents et alternatives",
        itemHeadings: true,
        columns: [
          "Outil",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Outil: "[CrewAI](/fr/power-local-llm/crewai-review)",
            Licence: "MIT",
            "Différence principale": "Équipes d’agents à rôles"
          },
          {
            Outil: "[Pydantic AI](/fr/power-local-llm/pydantic-ai-review)",
            Licence: "MIT",
            "Différence principale": "Agents typés avec validation de schéma"
          },
          {
            Outil: "[LangGraph](/fr/power-local-llm/langgraph-review)",
            Licence: "MIT",
            "Différence principale": "Flux d’agents en graphe, avec état"
          }
        ],
        note: "Licences telles qu’elles figurent dans notre répertoire."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Agno est-il gratuit ?",
            a: "Le code est sous Apache 2.0 et l’offre gratuite coûte 0 $. Les offres Pro et Enterprise sont payantes."
          },
          {
            q: "Agno fonctionne-t-il hors ligne ?",
            a: "Les sources ne le promettent pas. Avec un serveur local, les prompts restent chez vous, à condition de couper la télémétrie et d’éviter les outils cloud."
          },
          {
            q: "Qui édite Agno ?",
            a: "Agno Inc., dont l’adresse est sur Madison Avenue à New York selon sa politique de confidentialité et ses conditions."
          },
          {
            q: "Agno est-il une application de bureau ?",
            a: "Non. C’est une bibliothèque Python avec un moteur ; la console est une page web."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Agno convient aux développeurs Python qui veulent un seul outil pour les agents et leur hébergement, et peuvent payer pour relier la console à la production. Pour des données sensibles, coupez la télémétrie, désignez explicitement un serveur local et tenez le paquet à jour."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Documentation Agno](https://docs.agno.com) — documentation officielle.",
          "[Dépôt et README d’Agno](https://github.com/agno-agi/agno) — README, licence et note sur la télémétrie.",
          "[Version v3.3.6](https://github.com/agno-agi/agno/releases/tag/v3.3.6) — notes de version du 23 décembre 2026.",
          "[Configuration d’Ollama](https://docs.agno.com/models/providers/local/ollama/overview) — usage d’Ollama en local et dans le cloud.",
          "[Tarifs Agno](https://www.agno.com/pricing) — offres et prix, lus le 25 décembre 2026.",
          "[Politique de confidentialité](https://os.agno.com/legal/privacy) — adresse de la société et données collectées.",
          "[Avis de sécurité](https://github.com/agno-agi/agno/security/advisories) — avis de sécurité publiés.",
          "[Version v3.3.7](https://github.com/agno-agi/agno/releases/tag/v3.3.7) — dernière version, datée du 31 décembre 2026.",
          "[Installation du SDK](https://docs.agno.com/sdk/setup) — installation et démarrage, lu le 1er janvier 2027.",
          "[Page vLLM](https://docs.agno.com/models/providers/local/vllm/overview) — réglages du serveur local, lu le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[CrewAI](/fr/power-local-llm/crewai-review) — Équipes d’agents à rôles",
          "[Pydantic AI](/fr/power-local-llm/pydantic-ai-review) — Agents typés avec validation de schéma",
          "[LangGraph](/fr/power-local-llm/langgraph-review) — Flux d’agents en graphe, avec état",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    title: "Reseña Agno: agentes Python en tu propio runtime",
    seoTitle: "Reseña Agno: agentes Python en tu propio runtime",
    intro: "[Agno](https://docs.agno.com) es un framework de Python de código abierto con runtime para agentes de IA, de Agno Inc., Nueva York. Funciona con modelos locales mediante Ollama, LM Studio, llama.cpp o vLLM. Esta reseña cubre la serie 3.3 y se basa en la documentación oficial, el repositorio y las páginas de precios y legales de la empresa.",
    metaDescription: "Reseña de Agno: escribe agentes en Python, sírvelos desde tu equipo o tu nube con AgentOS y usa modelos locales. Instalación, costes y alternativas.",
    twitterDescription: "Reseña de Agno: escribe agentes en Python, sírvelos desde tu equipo o tu nube con AgentOS y usa modelos locales. Instalación, costes y alternativas.",
    audience: "Desarrolladores de Python que quieren ejecutar agentes en sus equipos y saber qué se paga y qué sale de la máquina.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña agno",
    targetKeywords: [
      "reseña agno",
      "agno framework",
      "agno ollama",
      "agno modelos locales",
      "agno precios",
      "agno telemetría"
    ],
    current_models_mentioned: [
      "gpt-oss",
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agno te permite escribir agentes de IA en Python y servirlos desde tu equipo o tu nube con su runtime AgentOS, con sesiones, memoria y trazas.** **El conjunto de herramientas es Apache 2.0; conectar la consola web a un despliegue en producción requiere el plan Pro, 150 $ al mes según la página de precios.**",
    quickAnswerTop: {
      es: {
        question: "¿Puede Agno usar un modelo local?",
        answer: "Sí. La documentación describe el uso local con Ollama, LM Studio, llama.cpp y vLLM. Las plantillas iniciales piden por defecto una clave de API de OpenAI, así que el cambio a un modelo local lo haces tú.",
        bullets: [
          "Requiere Python 3.9 o posterior.",
          "Código abierto con Apache 2.0.",
          "La telemetría se desactiva con AGNO_TELEMETRY=false.",
          "La última versión es la 3.3.7, del 31 de diciembre de 2026."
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
        label: "Antes de instalar Agno",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Agno?",
        anchor: "what-is-agno"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Agno con un modelo local",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware y software",
        anchor: "requirements"
      },
      {
        label: "Compatibilidad con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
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
        label: "Seguridad y límites a tener en cuenta",
        anchor: "who-should-not-use"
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
            text: "Agno es un framework de Python con entorno autoalojado para agentes de IA que usan modelos locales o en la nube."
          },
          {
            type: "plain-terms",
            text: "Escribes agentes en Python, los ejecutas en tus equipos y eliges qué modelo responde."
          }
        ],
        items: [
          "Gratis: el SDK y el runtime AgentOS son de código abierto.",
          "De pago: según la página de precios, Pro cuesta 150 $ al mes.",
          "Privacidad: según el README, se envía un evento de telemetría por agente; nunca prompts, mensajes ni salidas.",
          "Fabricante: Agno Inc., Nueva York.",
          "Mantenimiento: la versión 3.3.7 está fechada el 31 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin pruebas propias: esta reseña se basa en la documentación, el repositorio y las páginas públicas de la empresa."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Agno",
        content: "**Antes de construir sobre Agno, decide dónde corre el modelo y si necesitas la consola de pago.**",
        items: [
          "Coste: el plan Pro, que conecta la consola a un despliegue en producción, cuesta 150 $ al mes según la [página de precios](https://www.agno.com/pricing).",
          "Límite conocido: un [informe abierto](https://github.com/agno-agi/agno/issues/12421) indica que el adaptador de Ollama puede descartar respuestas con etiquetas think literales.",
          "Cuidado: si `OLLAMA_API_KEY` está definida, la [documentación de Ollama](https://docs.agno.com/models/providers/local/ollama/overview) dice que el host apunta por defecto a Ollama Cloud y no a tu equipo.",
          "Alternativas: [CrewAI](/es/power-local-llm/crewai-review), [Pydantic AI](/es/power-local-llm/pydantic-ai-review) o [LangGraph](/es/power-local-llm/langgraph-review)."
        ],
        note: "Declaraciones del fabricante e informes de usuarios, leídos el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-agno",
        title: "¿Qué es Agno?",
        content: [
          "**Agno tiene dos partes principales: un SDK para escribir agentes, equipos y flujos en Python, y AgentOS, un entorno que los sirve mediante una API.** El README cita además Super Agent, que reparte el trabajo, y CompanyOS, que sigue objetivos y tareas.",
          "Agno lo describe como una plataforma de agentes proactivos que se ejecuta en tu nube, accesible desde Claude y ChatGPT por MCP o desde Slack. El código está en [agno-agi/agno](https://github.com/agno-agi/agno)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        itemHeadings: true,
        content: [
          "**Agno se instala como paquete de Python; no hay instalador de escritorio.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Paquete",
            "Cómo conseguirlo": "`pip install -U agno`"
          },
          {
            "Opción": "Extras del entorno",
            "Cómo conseguirlo": "`pip install -U 'agno[os]'`"
          },
          {
            "Opción": "Modelos locales",
            "Cómo conseguirlo": "Instala [Ollama](https://ollama.com) y luego `pip install -U ollama`"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[docs.agno.com](https://docs.agno.com)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[github.com/agno-agi/agno](https://github.com/agno-agi/agno)"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[os.agno.com/legal/privacy](https://os.agno.com/legal/privacy)"
          }
        ],
        note: "La versión 3.3.7 está fechada el 31 de diciembre de 2026 en GitHub. Hacen falta un terminal y un entorno Python."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Agno con un modelo local",
        content: [
          "**Los pasos siguen las páginas de instalación del SDK y de Ollama de la documentación.**"
        ],
        numberedItems: [
          "Crea un entorno virtual con Python 3.9 o posterior.",
          "Instala los paquetes: `pip install -U agno ollama`.",
          "Instala Ollama, ejecuta `ollama pull llama3.1` y vacía `OLLAMA_API_KEY` en ese terminal.",
          "En tu agente, indica `model=Ollama(id=\"llama3.1\", host=\"http://localhost:11434\", api_key=None)`.",
          "Define `AGNO_TELEMETRY=false` si no quieres telemetría.",
          "Para servir agentes por HTTP, instala `agno[os]` y arranca AgentOS; funciona en `http://localhost:7777`.",
          "Opcional: entra en os.agno.com, elige Add OS y luego Local, e introduce esa dirección."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de hardware y software",
        itemHeadings: true,
        content: [
          "**El único requisito declarado es una versión compatible de Python; el hardware depende del modelo que elijas.**"
        ],
        columns: [
          "Elemento",
          "Según las fuentes"
        ],
        rows: [
          {
            Elemento: "Python",
            "Según las fuentes": "3.9 o posterior"
          },
          {
            Elemento: "Modelo local",
            "Según las fuentes": "App de Ollama en el puerto 11434 u otro servidor compatible"
          },
          {
            Elemento: "Plantilla inicial",
            "Según las fuentes": "Git, Docker y por defecto una clave de OpenAI"
          },
          {
            Elemento: "Precio",
            "Según las fuentes": "Gratis 0 $; Pro 150 $ al mes; Enterprise a medida"
          }
        ],
        note: "No se encontraron requisitos de RAM o memoria gráfica de Agno. Extras mensuales según los precios: 30 $ por puesto adicional y 95 $ por conexión en vivo adicional. Los precios en tu país pueden variar según impuestos locales."
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**La documentación describe cuatro vías locales.**"
        ],
        items: [
          "**Ollama:** servidor local en el puerto 11434, sin clave.",
          "**LM Studio:** arranca su [servidor API](https://docs.agno.com/models/providers/local/lmstudio/overview) en el puerto 1234.",
          "**llama.cpp:** mediante su servidor compatible con OpenAI.",
          "**vLLM:** los ejemplos usan el puerto 8000; Agno exige igualmente una `VLLM_API_KEY` no vacía, y las herramientas requieren las [opciones de llamada a herramientas](https://docs.agno.com/models/providers/local/vllm/overview) de vLLM.",
          "La página de instalación señala que su ejemplo de agente necesita un modelo con llamada a herramientas."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Inventario de una carpeta:** la [guía de instalación](https://docs.agno.com/sdk/setup) da a un agente acceso de lectura, listado y búsqueda a una carpeta y le pide una organización.",
          "**Objetivos para un equipo:** el README cita metas como «fix issues reported in #bugs» o «keep our docs in sync».",
          "**En tus chats:** conecta Claude o ChatGPT por MCP, o habla con los agentes en Slack."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Proceden del README, la documentación y las notas de versión.**"
        ],
        items: [
          "**Agentes, equipos, flujos.** Escritos en Python, con herramientas y base de conocimiento.",
          "**MCP.** AgentOS se usa desde Claude y ChatGPT mediante MCP.",
          "**Proveedores locales.** Hay páginas para Ollama, LM Studio, llama.cpp y vLLM.",
          "**Consola.** Interfaz web para revisar conversaciones, trazas y aprobaciones.",
          "**Evaluaciones.** La versión 3.3.6 añade suites que comparan ejecuciones."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Los datos de los agentes se guardan en las bases que configures, y la consola envía las peticiones desde tu navegador a la dirección del entorno que elijas.** El proveedor del modelo recibe los prompts; con un servidor local y sin herramientas en la nube no salen de tu equipo.",
          "Según el README, Agno envía un evento de telemetría por agente para priorizar proveedores de modelos y nunca envía prompts, mensajes ni respuestas. `AGNO_TELEMETRY=false` lo desactiva."
        ],
        callouts: [
          {
            type: "note",
            text: "La [política de privacidad](https://os.agno.com/legal/privacy) de Agno Inc. enumera los datos que recogen sus servicios web, incluidas grabaciones de sesión; léela antes de entrar en os.agno.com."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Dejar `OLLAMA_API_KEY` definida.** Las peticiones van entonces a Ollama Cloud.",
          "**Copiar el inicio rápido tal cual.** Sus ejemplos usan un modelo y una clave de OpenAI; cambia `model=` para uno local.",
          "**Transmitir en streaming salida estructurada de Ollama.** Un [informe abierto](https://github.com/agno-agi/agno/issues/9262) dice que se pierde el formato.",
          "**Seguir con una instalación antigua.** Varias vulnerabilidades publicadas se corrigieron en versiones posteriores."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Desarrolladores de Python** que quieren servir agentes por API en su propia infraestructura.",
          "**Equipos con modelo local** que aceptan que las plantillas usen por defecto una clave en la nube.",
          "**Quien pueda pagar Pro** si necesita la consola en un despliegue en vivo."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Seguridad y límites a tener en cuenta",
        items: [
          "**Seguridad.** Los [avisos](https://github.com/agno-agi/agno/security/advisories) recogen una ejecución de código corregida en 2.3.24 y una inyección SQL del backend ClickHouse corregida en 2.8.5; actualiza instalaciones antiguas.",
          "**Estabilidad.** Un [informe abierto](https://github.com/agno-agi/agno/issues/9262) dice que la salida estructurada de Ollama se pierde en streaming."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Competidores y alternativas",
        itemHeadings: true,
        columns: [
          "Herramienta",
          "Licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            Herramienta: "[CrewAI](/es/power-local-llm/crewai-review)",
            Licencia: "MIT",
            "Diferencia principal": "Equipos de agentes por roles"
          },
          {
            Herramienta: "[Pydantic AI](/es/power-local-llm/pydantic-ai-review)",
            Licencia: "MIT",
            "Diferencia principal": "Agentes tipados con validación de esquema"
          },
          {
            Herramienta: "[LangGraph](/es/power-local-llm/langgraph-review)",
            Licencia: "MIT",
            "Diferencia principal": "Flujos de agentes en grafo y con estado"
          }
        ],
        note: "Licencias según nuestro directorio."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Agno es gratis?",
            a: "El código es Apache 2.0 y el plan gratuito cuesta 0 $. Los planes Pro y Enterprise son de pago."
          },
          {
            q: "¿Funciona Agno sin internet?",
            a: "Las fuentes no lo prometen. Con un servidor local los prompts no salen, si desactivas la telemetría y evitas herramientas en la nube."
          },
          {
            q: "¿Quién desarrolla Agno?",
            a: "Agno Inc., con dirección en Madison Avenue, Nueva York, según su política de privacidad y sus condiciones."
          },
          {
            q: "¿Es Agno una app de escritorio?",
            a: "No. Es una biblioteca de Python con un entorno de ejecución; la consola es una página web."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Agno encaja con desarrolladores de Python que quieren una sola herramienta para agentes y alojamiento propio, y pueden pagar por conectar la consola a producción. Con datos sensibles, desactiva la telemetría, apunta de forma explícita a un servidor local y mantén el paquete actualizado."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Documentación de Agno](https://docs.agno.com) — documentación oficial.",
          "[Repositorio y README de Agno](https://github.com/agno-agi/agno) — README, licencia y nota de telemetría.",
          "[Versión v3.3.6](https://github.com/agno-agi/agno/releases/tag/v3.3.6) — notas de versión del 23 de diciembre de 2026.",
          "[Configuración de Ollama](https://docs.agno.com/models/providers/local/ollama/overview) — uso de Ollama en local y en la nube.",
          "[Precios de Agno](https://www.agno.com/pricing) — planes y precios, leídos el 25 de diciembre de 2026.",
          "[Política de privacidad](https://os.agno.com/legal/privacy) — dirección de la empresa y datos recogidos.",
          "[Avisos de seguridad](https://github.com/agno-agi/agno/security/advisories) — avisos de seguridad publicados.",
          "[Versión v3.3.7](https://github.com/agno-agi/agno/releases/tag/v3.3.7) — última versión, del 31 de diciembre de 2026.",
          "[Instalación del SDK](https://docs.agno.com/sdk/setup) — instalación e inicio rápido, leído el 1 de enero de 2027.",
          "[Página de vLLM](https://docs.agno.com/models/providers/local/vllm/overview) — ajustes del servidor local, leído el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[CrewAI](/es/power-local-llm/crewai-review) — Equipos de agentes por roles",
          "[Pydantic AI](/es/power-local-llm/pydantic-ai-review) — Agentes tipados con validación de esquema",
          "[LangGraph](/es/power-local-llm/langgraph-review) — Flujos de agentes en grafo y con estado",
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
    title: "Análise Agno: agentes Python no seu próprio runtime",
    seoTitle: "Análise Agno: agentes Python no seu próprio runtime",
    intro: "O [Agno](https://docs.agno.com) é um framework Python de código aberto com runtime para agentes de IA, da Agno Inc., de Nova York. Funciona com modelos locais via Ollama, LM Studio, llama.cpp ou vLLM. Esta análise cobre a série 3.3 e se baseia na documentação oficial, no repositório e nas páginas de preços e legais da empresa.",
    metaDescription: "Análise do Agno: escreva agentes em Python, sirva-os do seu computador ou nuvem com o AgentOS e use modelos locais. Instalação, custos e alternativas.",
    twitterDescription: "Análise do Agno: escreva agentes em Python, sirva-os do seu computador ou nuvem com o AgentOS e use modelos locais. Instalação, custos e alternativas.",
    audience: "Desenvolvedores Python que querem rodar agentes nos próprios computadores e saber o que é pago e o que sai da máquina.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise agno",
    targetKeywords: [
      "análise agno",
      "agno framework",
      "agno ollama",
      "agno modelos locais",
      "agno preços",
      "agno telemetria"
    ],
    current_models_mentioned: [
      "gpt-oss",
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Com o Agno você escreve agentes de IA em Python e os serve do seu computador ou da sua nuvem pelo runtime AgentOS, com sessões, memória e rastreamento.** **O kit é Apache 2.0; ligar o console web a um ambiente em produção exige o plano Pro, US$ 150 por mês segundo a página de preços.**",
    quickAnswerTop: {
      pt: {
        question: "O Agno funciona com um modelo local?",
        answer: "Sim. A documentação descreve o uso local com Ollama, LM Studio, llama.cpp e vLLM. Os modelos iniciais pedem por padrão uma chave de API da OpenAI, então a troca para um modelo local fica por sua conta.",
        bullets: [
          "Exige Python 3.9 ou mais recente.",
          "Código aberto sob Apache 2.0.",
          "A telemetria pode ser desligada com AGNO_TELEMETRY=false.",
          "A versão mais recente é a 3.3.7, de 31 de dezembro de 2026."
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
        label: "Antes de instalar o Agno",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Agno?",
        anchor: "what-is-agno"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Agno com um modelo local",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware e software",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Principais funções",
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
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "Segurança e limites a conhecer",
        anchor: "who-should-not-use"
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
            text: "O Agno é um framework Python com ambiente auto-hospedado para agentes de IA que usam modelos locais ou na nuvem."
          },
          {
            type: "plain-terms",
            text: "Você escreve agentes em Python, roda nos seus computadores e escolhe qual modelo responde."
          }
        ],
        items: [
          "Grátis: o SDK e o runtime AgentOS são de código aberto.",
          "Pago: segundo a página de preços, o Pro custa US$ 150 por mês.",
          "Privacidade: segundo o README, um evento de telemetria é enviado por agente; prompts, mensagens e saídas nunca.",
          "Fabricante: Agno Inc., Nova York.",
          "Manutenção: a versão 3.3.7 é datada de 31 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste prático próprio: esta análise se baseia na documentação, no repositório e nas páginas públicas da empresa."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Agno",
        content: "**Antes de construir sobre o Agno, decida onde o modelo roda e se você precisa do console pago.**",
        items: [
          "Custo: o plano Pro, que liga o console a um ambiente em produção, custa US$ 150 por mês segundo a [página de preços](https://www.agno.com/pricing).",
          "Limite conhecido: um [relato em aberto](https://github.com/agno-agi/agno/issues/12421) diz que o adaptador do Ollama pode descartar respostas com tags think literais.",
          "Cuidado: se `OLLAMA_API_KEY` estiver definida, a [documentação do Ollama](https://docs.agno.com/models/providers/local/ollama/overview) diz que o host aponta por padrão para o Ollama Cloud, não para o seu computador.",
          "Alternativas: [CrewAI](/pt/power-local-llm/crewai-review), [Pydantic AI](/pt/power-local-llm/pydantic-ai-review) ou [LangGraph](/pt/power-local-llm/langgraph-review)."
        ],
        note: "Declarações do fabricante e relatos de usuários, lidos em 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is-agno",
        title: "O que é o Agno?",
        content: [
          "**O Agno tem duas partes principais: um SDK para escrever agentes, equipes e fluxos em Python e o AgentOS, um ambiente que os expõe por API.** O README cita ainda o Super Agent, que delega trabalho, e o CompanyOS, que acompanha metas e tarefas.",
          "A empresa o descreve como uma plataforma de agentes proativos que roda na sua nuvem, acessível pelo Claude e ChatGPT via MCP ou pelo Slack. O código está em [agno-agi/agno](https://github.com/agno-agi/agno)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        itemHeadings: true,
        content: [
          "**O Agno é instalado como pacote Python; não há instalador para desktop.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Pacote",
            "Como obter": "`pip install -U agno`"
          },
          {
            "Opção": "Extras do ambiente",
            "Como obter": "`pip install -U 'agno[os]'`"
          },
          {
            "Opção": "Modelos locais",
            "Como obter": "Instale o [Ollama](https://ollama.com) e depois `pip install -U ollama`"
          },
          {
            "Opção": "Site",
            "Como obter": "[docs.agno.com](https://docs.agno.com)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/agno-agi/agno](https://github.com/agno-agi/agno)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[os.agno.com/legal/privacy](https://os.agno.com/legal/privacy)"
          }
        ],
        note: "A versão 3.3.7 é datada de 31 de dezembro de 2026 no GitHub. É preciso terminal e ambiente Python."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Agno com um modelo local",
        content: [
          "**Os passos seguem as páginas de instalação do SDK e do Ollama na documentação.**"
        ],
        numberedItems: [
          "Crie um ambiente virtual com Python 3.9 ou mais novo.",
          "Instale os pacotes: `pip install -U agno ollama`.",
          "Instale o Ollama, rode `ollama pull llama3.1` e limpe `OLLAMA_API_KEY` nesse terminal.",
          "No seu agente, defina `model=Ollama(id=\"llama3.1\", host=\"http://localhost:11434\", api_key=None)`.",
          "Defina `AGNO_TELEMETRY=false` se não quiser telemetria.",
          "Para servir agentes por HTTP, instale `agno[os]` e inicie o AgentOS; ele roda em `http://localhost:7777`.",
          "Opcional: entre em os.agno.com, escolha Add OS e depois Local e informe esse endereço."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de hardware e software",
        itemHeadings: true,
        content: [
          "**O único requisito declarado é uma versão compatível de Python; o hardware depende do modelo escolhido.**"
        ],
        columns: [
          "Item",
          "Segundo as fontes"
        ],
        rows: [
          {
            Item: "Python",
            "Segundo as fontes": "3.9 ou mais recente"
          },
          {
            Item: "Modelo local",
            "Segundo as fontes": "App do Ollama na porta 11434 ou outro servidor compatível"
          },
          {
            Item: "Modelo inicial",
            "Segundo as fontes": "Git, Docker e, por padrão, uma chave da OpenAI"
          },
          {
            Item: "Preço",
            "Segundo as fontes": "Grátis US$ 0; Pro US$ 150 por mês; Enterprise sob consulta"
          }
        ],
        note: "Não encontramos requisitos de RAM ou memória de vídeo do próprio Agno. Adicionais mensais na página de preços: US$ 30 por assento extra e US$ 95 por conexão ao vivo extra. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**A documentação descreve quatro caminhos locais.**"
        ],
        items: [
          "**Ollama:** servidor local na porta 11434, sem chave.",
          "**LM Studio:** inicie o [servidor de API](https://docs.agno.com/models/providers/local/lmstudio/overview) na porta 1234.",
          "**llama.cpp:** pelo servidor compatível com OpenAI.",
          "**vLLM:** os exemplos usam a porta 8000; o Agno ainda pede uma `VLLM_API_KEY` não vazia, e o uso de ferramentas exige as [opções de tool calling](https://docs.agno.com/models/providers/local/vllm/overview) do vLLM.",
          "A página de instalação avisa que o exemplo de agente precisa de um modelo com chamada de ferramentas."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Inventário de pasta:** o [guia de instalação](https://docs.agno.com/sdk/setup) dá a um agente acesso de leitura, listagem e busca a uma pasta e pede uma organização.",
          "**Metas para uma equipe:** o README cita metas como “fix issues reported in #bugs” ou “keep our docs in sync”.",
          "**Nos seus chats:** conecte Claude ou ChatGPT via MCP, ou fale com os agentes no Slack."
        ]
      },
      features: {
        id: "key-features",
        title: "Principais funções",
        content: [
          "**Vêm do README, da documentação e das notas de versão.**"
        ],
        items: [
          "**Agentes, equipes, fluxos.** Feitos em Python, com ferramentas e base de conhecimento.",
          "**MCP.** O AgentOS pode ser usado pelo Claude e ChatGPT via MCP.",
          "**Provedores locais.** Há páginas para Ollama, LM Studio, llama.cpp e vLLM.",
          "**Console.** Interface web para ver conversas, rastros e aprovações.",
          "**Avaliações.** A versão 3.3.6 adiciona suítes que comparam execuções."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Os dados dos agentes ficam nos bancos que você configurar, e o console envia as requisições do seu navegador para o endereço do ambiente escolhido.** O provedor do modelo recebe os prompts; com um servidor local e sem ferramentas na nuvem, eles ficam no seu computador.",
          "Segundo o README, o Agno envia um evento de telemetria por agente para priorizar provedores de modelos e nunca envia prompts, mensagens nem respostas. `AGNO_TELEMETRY=false` desliga."
        ],
        callouts: [
          {
            type: "note",
            text: "A [política de privacidade](https://os.agno.com/legal/privacy) da Agno Inc. lista os dados coletados pelos serviços web, inclusive gravações de sessão; leia antes de entrar em os.agno.com."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Deixar `OLLAMA_API_KEY` definida.** Os pedidos vão então para o Ollama Cloud.",
          "**Copiar o início rápido sem mudar.** Os exemplos usam modelo e chave da OpenAI; troque `model=` para um local.",
          "**Fazer streaming de saída estruturada do Ollama.** Um [relato em aberto](https://github.com/agno-agi/agno/issues/9262) diz que o formato se perde.",
          "**Manter uma instalação antiga.** Várias falhas publicadas foram corrigidas em versões posteriores."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Desenvolvedores Python** que querem servir agentes por API na própria infraestrutura.",
          "**Equipes com modelo local** que aceitam que os modelos iniciais usem uma chave de nuvem por padrão.",
          "**Quem pode pagar o Pro** caso precise do console em um deploy ao vivo."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Segurança e limites a conhecer",
        items: [
          "**Segurança.** Os [alertas](https://github.com/agno-agi/agno/security/advisories) listam uma execução de código corrigida na 2.3.24 e uma injeção de SQL no backend ClickHouse corrigida na 2.8.5; atualize instalações antigas.",
          "**Estabilidade.** Um [relato em aberto](https://github.com/agno-agi/agno/issues/9262) diz que a saída estruturada do Ollama se perde no streaming."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "Concorrentes e alternativas",
        itemHeadings: true,
        columns: [
          "Ferramenta",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            Ferramenta: "[CrewAI](/pt/power-local-llm/crewai-review)",
            "Licença": "MIT",
            "Principal diferença": "Equipes de agentes com papéis"
          },
          {
            Ferramenta: "[Pydantic AI](/pt/power-local-llm/pydantic-ai-review)",
            "Licença": "MIT",
            "Principal diferença": "Agentes tipados com validação de esquema"
          },
          {
            Ferramenta: "[LangGraph](/pt/power-local-llm/langgraph-review)",
            "Licença": "MIT",
            "Principal diferença": "Fluxos de agentes em grafo, com estado"
          }
        ],
        note: "Licenças conforme nosso diretório."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Agno é grátis?",
            a: "O código é Apache 2.0 e o plano gratuito custa US$ 0. Os planos Pro e Enterprise são pagos."
          },
          {
            q: "O Agno funciona sem internet?",
            a: "As fontes não prometem isso. Com um servidor local os prompts não saem, desde que a telemetria esteja desligada e não haja ferramentas na nuvem."
          },
          {
            q: "Quem desenvolve o Agno?",
            a: "A Agno Inc., com endereço na Madison Avenue, em Nova York, segundo a política de privacidade e os termos."
          },
          {
            q: "O Agno é um app de desktop?",
            a: "Não. É uma biblioteca Python com um ambiente de execução; o console é uma página web."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Agno serve a desenvolvedores Python que querem uma só ferramenta para agentes e hospedagem própria e podem pagar para ligar o console à produção. Com dados sensíveis, desligue a telemetria, aponte explicitamente para um servidor local e mantenha o pacote atualizado."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Documentação do Agno](https://docs.agno.com) — documentação oficial.",
          "[Repositório e README do Agno](https://github.com/agno-agi/agno) — README, licença e nota de telemetria.",
          "[Versão v3.3.6](https://github.com/agno-agi/agno/releases/tag/v3.3.6) — notas de versão de 23 de dezembro de 2026.",
          "[Configuração do Ollama](https://docs.agno.com/models/providers/local/ollama/overview) — uso do Ollama local e na nuvem.",
          "[Preços do Agno](https://www.agno.com/pricing) — planos e preços, lidos em 25 de dezembro de 2026.",
          "[Política de privacidade](https://os.agno.com/legal/privacy) — endereço da empresa e dados coletados.",
          "[Alertas de segurança](https://github.com/agno-agi/agno/security/advisories) — alertas de segurança publicados.",
          "[Versão v3.3.7](https://github.com/agno-agi/agno/releases/tag/v3.3.7) — versão mais recente, de 31 de dezembro de 2026.",
          "[Instalação do SDK](https://docs.agno.com/sdk/setup) — instalação e início rápido, lido em 1º de janeiro de 2027.",
          "[Página do vLLM](https://docs.agno.com/models/providers/local/vllm/overview) — ajustes do servidor local, lido em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[CrewAI](/pt/power-local-llm/crewai-review) — Equipes de agentes com papéis",
          "[Pydantic AI](/pt/power-local-llm/pydantic-ai-review) — Agentes tipados com validação de esquema",
          "[LangGraph](/pt/power-local-llm/langgraph-review) — Fluxos de agentes em grafo, com estado",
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
    title: "Agnoレビュー：Pythonエージェントを自前で運用",
    seoTitle: "Agnoレビュー：Pythonエージェントを自前で運用",
    intro: "[Agno](https://docs.agno.com)はニューヨークのAgno Inc.による、AIエージェント向けのオープンソースPythonフレームワーク兼ランタイムです。Ollama、LM Studio、llama.cpp、vLLMでローカルモデルを使えます。本レビューは3.3系を対象とし、公式ドキュメント、リポジトリ、料金と法務のページに基づきます。",
    metaDescription: "Agnoレビュー：PythonでAIエージェントを書き、AgentOSで自分のPCやクラウドから提供。ローカルモデルの設定、料金、テレメトリ、代替ツールを解説します。",
    twitterDescription: "Agnoレビュー：PythonでAIエージェントを書き、AgentOSで自分のPCやクラウドから提供。ローカルモデルの設定、料金、テレメトリ、代替ツールを解説します。",
    audience: "自分のPCやサーバーでエージェントを動かしたいPython開発者で、何が有料で何が外部に出るかを知りたい方。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "agno レビュー",
    targetKeywords: [
      "agno レビュー",
      "agno フレームワーク",
      "agno ollama",
      "agno ローカルモデル",
      "agno 料金",
      "agno テレメトリ"
    ],
    current_models_mentioned: [
      "gpt-oss",
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agnoでは、PythonでAIエージェントを書き、ランタイムAgentOSで自分のPCやクラウドから、セッション・記憶・トレース付きで提供できます。** **ツール群はApache 2.0です。Web管理画面を本番環境につなぐにはProプランが必要で、料金ページでは月150ドルです。**",
    quickAnswerTop: {
      ja: {
        question: "Agnoはローカルモデルで動きますか？",
        answer: "はい。公式文書にはOllama、LM Studio、llama.cpp、vLLMでのローカル利用が説明されています。ただし初期テンプレートはOpenAIのAPIキーを前提としているため、ローカルへの切り替えは自分で行います。",
        bullets: [
          "Python 3.9以上が必要です。",
          "Apache 2.0のオープンソースです。",
          "テレメトリはAGNO_TELEMETRY=falseで停止できます。",
          "最新版は2026年12月31日付の3.3.7です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "簡単な答え",
        anchor: "quick-answer"
      },
      {
        label: "Agnoをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Agnoとは",
        anchor: "what-is-agno"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "ローカルモデルでAgnoを導入する手順",
        anchor: "setup"
      },
      {
        label: "ハードウェアとソフトウェアの要件",
        anchor: "requirements"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage-examples"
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
        label: "セキュリティと制限",
        anchor: "who-should-not-use"
      },
      {
        label: "競合と代替",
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
            text: "Agnoは、ローカルまたはクラウドのモデルを使うAIエージェント向けの、Pythonフレームワークと自己ホスト型実行環境です。"
          },
          {
            type: "plain-terms",
            text: "Pythonでエージェントを書き、自分の環境で動かし、応答するモデルを選びます。"
          }
        ],
        items: [
          "無料：SDKとランタイムAgentOSはオープンソースです。",
          "有料：料金ページによるとProは月150ドルです。",
          "プライバシー：READMEによると、エージェントごとにテレメトリが送られ、プロンプト、メッセージ、出力は送られません。",
          "開発元：Agno Inc.（ニューヨーク）。",
          "メンテナンス：3.3.7の日付は2026年12月31日です。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機では試していません。本レビューはドキュメント、リポジトリ、開発元の公開ページに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Agnoをインストールする前に",
        content: "**Agnoで開発を始める前に、モデルの実行場所と有料の管理画面が必要かを決めてください。**",
        items: [
          "費用：管理画面を本番環境につなぐProプランは、[料金ページ](https://www.agno.com/pricing)によると月150ドルです。",
          "既知の制限：未解決の[不具合報告](https://github.com/agno-agi/agno/issues/12421)では、Ollamaアダプターがthinkタグの文字列を含む回答を落とすことがあるとされています。",
          "注意：`OLLAMA_API_KEY`が設定されていると、[Ollamaのドキュメント](https://docs.agno.com/models/providers/local/ollama/overview)では接続先がPCではなくOllama Cloudになるとあります。",
          "代替：[CrewAI](/ja/power-local-llm/crewai-review)、[Pydantic AI](/ja/power-local-llm/pydantic-ai-review)、[LangGraph](/ja/power-local-llm/langgraph-review)。"
        ],
        note: "開発元の説明と利用者の報告に基づく（2027年1月1日確認）。"
      },
      overview: {
        id: "what-is-agno",
        title: "Agnoとは",
        content: [
          "**Agnoの中心は二つです。エージェント、チーム、ワークフローをPythonで書くSDKと、それらをAPIで提供する実行環境AgentOSです。** READMEには、作業を割り振るSuper Agentと、目標とタスクを追うCompanyOSも挙げられています。",
          "開発元は、自社クラウドで動く能動型エージェント基盤と説明しています。ClaudeやChatGPTからMCPで、またはSlackから利用できます。コードは[agno-agi/agno](https://github.com/agno-agi/agno)にあります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        itemHeadings: true,
        content: [
          "**AgnoはPythonパッケージとして導入します。デスクトップ用インストーラーはありません。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "パッケージ",
            "入手方法": "`pip install -U agno`"
          },
          {
            "項目": "実行環境の追加",
            "入手方法": "`pip install -U 'agno[os]'`"
          },
          {
            "項目": "ローカルモデル",
            "入手方法": "[Ollama](https://ollama.com)を導入し`pip install -U ollama`"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[docs.agno.com](https://docs.agno.com)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/agno-agi/agno](https://github.com/agno-agi/agno)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[os.agno.com/legal/privacy](https://os.agno.com/legal/privacy)"
          }
        ],
        note: "GitHubでの3.3.7の日付は2026年12月31日です。ターミナルとPython環境が必要です。"
      },
      setup: {
        id: "setup",
        title: "ローカルモデルでAgnoを導入する手順",
        content: [
          "**手順はドキュメントのSDK導入ページとOllamaのページに沿っています。**"
        ],
        numberedItems: [
          "Python 3.9以降で仮想環境を作ります。",
          "パッケージを入れます：`pip install -U agno ollama`。",
          "Ollamaを入れて`ollama pull llama3.1`を実行し、そのターミナルの`OLLAMA_API_KEY`を消します。",
          "エージェントで`model=Ollama(id=\"llama3.1\", host=\"http://localhost:11434\", api_key=None)`を指定します。",
          "テレメトリを止めるなら`AGNO_TELEMETRY=false`を設定します。",
          "HTTPで提供するには`agno[os]`を入れてAgentOSを起動します。`http://localhost:7777`で動きます。",
          "任意：os.agno.comにログインし、Add OS→Localを選んでそのアドレスを入力します。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "ハードウェアとソフトウェアの要件",
        itemHeadings: true,
        content: [
          "**明記された要件は対応するPythonのバージョンのみで、必要なハードウェアは選ぶモデル次第です。**"
        ],
        columns: [
          "項目",
          "情報源の記載"
        ],
        rows: [
          {
            "項目": "Python",
            "情報源の記載": "3.9以上"
          },
          {
            "項目": "ローカルモデル",
            "情報源の記載": "ポート11434のOllamaアプリまたは他の対応サーバー"
          },
          {
            "項目": "初期テンプレート",
            "情報源の記載": "Git、Docker、初期状態ではOpenAIのキー"
          },
          {
            "項目": "料金",
            "情報源の記載": "無料0ドル、Proは月150ドル、Enterpriseは個別見積もり"
          }
        ],
        note: "Agno本体のRAMやVRAM要件は見つかりませんでした。料金ページの追加費用は月あたり、追加席30ドル、追加の本番接続95ドルです。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**ドキュメントには4つのローカル接続方法があります。**"
        ],
        items: [
          "**Ollama：** ポート11434のローカルサーバー、キー不要。",
          "**LM Studio：** [APIサーバー](https://docs.agno.com/models/providers/local/lmstudio/overview)をポート1234で起動します。",
          "**llama.cpp：** OpenAI互換サーバー経由。",
          "**vLLM：** 例はポート8000です。Agnoは空でない`VLLM_API_KEY`を求め、ツール利用にはvLLMの[ツール呼び出し設定](https://docs.agno.com/models/providers/local/vllm/overview)が必要です。",
          "導入ページは、エージェント例にはツール呼び出し対応モデルが必要としています。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**フォルダの棚卸し：** [導入ガイド](https://docs.agno.com/sdk/setup)の例では、エージェントにフォルダの読み取り・一覧・検索を許可し、整理案を作らせます。",
          "**チームの目標：** READMEは「fix issues reported in #bugs」「keep our docs in sync」などの目標を挙げます。",
          "**チャットアプリから：** ClaudeやChatGPTをMCPで接続するか、Slackで会話します。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**README、ドキュメント、リリースノートの記載です。**"
        ],
        items: [
          "**エージェント、チーム、ワークフロー。** Pythonで作り、ツールと知識ベースを使います。",
          "**MCP。** ClaudeやChatGPTからAgentOSを利用できます。",
          "**ローカル対応。** Ollama、LM Studio、llama.cpp、vLLMの解説ページがあります。",
          "**管理画面。** 会話やトレースの確認、承認の審査を行うWeb画面です。",
          "**評価機能。** 3.3.6で実行結果を比較する評価スイートが追加されました。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**エージェントのデータは設定したデータベースに保存され、管理画面はブラウザから指定した実行環境のアドレスへ要求を送ります。** プロンプトはモデル提供元に渡り、ローカルサーバーを使いクラウドのツールを設定しなければ手元にとどまります。",
          "READMEによると、Agnoは優先すべきモデル提供元を知るためエージェントごとにテレメトリを1件送り、プロンプト、メッセージ、出力は送らないとしています。`AGNO_TELEMETRY=false`で停止できます。"
        ],
        callouts: [
          {
            type: "note",
            text: "Agno Inc.の[プライバシーポリシー](https://os.agno.com/legal/privacy)には、Webサービスが収集するデータ（セッション記録を含む）が列挙されています。os.agno.comにログインする前にご確認ください。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**`OLLAMA_API_KEY`を残したままにする。** リクエストがOllama Cloudに送られます。",
          "**クイックスタートをそのまま使う。** 例はOpenAIのモデルとキー前提です。ローカルでは`model=`を変えます。",
          "**Ollamaの構造化出力をストリーミングする。** 未解決の[不具合報告](https://github.com/agno-agi/agno/issues/9262)では形式が失われるとされています。",
          "**古いインストールを使い続ける。** 公開された脆弱性の修正は新しい版に含まれます。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**自社環境でエージェントをAPI提供したいPython開発者。**",
          "**初期テンプレートがクラウドのキーを前提とする点を理解した、ローカルモデル利用チーム。**",
          "**本番環境で管理画面が必要で、Proの費用を払える方。**"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "セキュリティと制限",
        items: [
          "**セキュリティ。** [勧告](https://github.com/agno-agi/agno/security/advisories)には2.3.24で修正されたコード実行の欠陥と、2.8.5で修正されたClickHouseバックエンドのSQLインジェクションがあります。古い環境は更新してください。",
          "**安定性。** 未解決の[報告](https://github.com/agno-agi/agno/issues/9262)では、ストリーミング時にOllamaの構造化出力が失われるとされています。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "競合と代替",
        itemHeadings: true,
        columns: [
          "ツール",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "ツール": "[CrewAI](/ja/power-local-llm/crewai-review)",
            "ライセンス": "MIT",
            "主な違い": "役割分担型のエージェントチーム"
          },
          {
            "ツール": "[Pydantic AI](/ja/power-local-llm/pydantic-ai-review)",
            "ライセンス": "MIT",
            "主な違い": "スキーマ検証付きの型安全なエージェント"
          },
          {
            "ツール": "[LangGraph](/ja/power-local-llm/langgraph-review)",
            "ライセンス": "MIT",
            "主な違い": "状態を持つグラフ型のフロー"
          }
        ],
        note: "ライセンスは当サイトのディレクトリに基づきます。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Agnoは無料ですか？",
            a: "コードはApache 2.0で、無料プランは0ドルです。ProとEnterpriseは有料です。"
          },
          {
            q: "インターネットなしで使えますか？",
            a: "情報源に保証はありません。ローカルサーバーを使い、テレメトリを止め、クラウドのツールを設定しなければプロンプトは外に出ません。"
          },
          {
            q: "開発元はどこですか？",
            a: "プライバシーポリシーと利用規約によると、ニューヨークのマディソン街に所在するAgno Inc.です。"
          },
          {
            q: "デスクトップアプリですか？",
            a: "いいえ。Pythonライブラリと実行環境で、管理画面はWebページです。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Agnoは、エージェント開発と自己ホストを一つにまとめたいPython開発者向けで、管理画面を本番環境につなぐ費用を負担できる場合に適します。機密データを扱うなら、テレメトリを止め、ローカルサーバーを明示的に指定し、最新版を保ってください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Agno公式ドキュメント](https://docs.agno.com) — 公式ドキュメント。",
          "[AgnoのリポジトリとREADME](https://github.com/agno-agi/agno) — README、ライセンス、テレメトリの記載。",
          "[リリースv3.3.6](https://github.com/agno-agi/agno/releases/tag/v3.3.6) — 2026年12月23日のリリースノート。",
          "[Ollamaの設定](https://docs.agno.com/models/providers/local/ollama/overview) — Ollamaのローカル利用とクラウド利用。",
          "[Agnoの料金](https://www.agno.com/pricing) — プランと価格（2026年12月25日確認）。",
          "[プライバシーポリシー](https://os.agno.com/legal/privacy) — 会社の所在地と収集データ。",
          "[セキュリティ情報](https://github.com/agno-agi/agno/security/advisories) — 公開されている脆弱性情報。",
          "[リリースv3.3.7](https://github.com/agno-agi/agno/releases/tag/v3.3.7) — 最新版（2026年12月31日付）。",
          "[SDK導入](https://docs.agno.com/sdk/setup) — インストールとクイックスタート（2027年1月1日確認）。",
          "[vLLMページ](https://docs.agno.com/models/providers/local/vllm/overview) — ローカルサーバー設定（2027年1月1日確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[CrewAI](/ja/power-local-llm/crewai-review) — 役割分担型のエージェントチーム",
          "[Pydantic AI](/ja/power-local-llm/pydantic-ai-review) — スキーマ検証付きの型安全なエージェント",
          "[LangGraph](/ja/power-local-llm/langgraph-review) — 状態を持つグラフ型のフロー",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    title: "Agno评测：在自己的运行时里部署Python智能体",
    seoTitle: "Agno评测：在自己的运行时里部署Python智能体",
    intro: "[Agno](https://docs.agno.com)是纽约Agno Inc.推出的开源Python智能体框架与运行时，可通过Ollama、LM Studio、llama.cpp或vLLM使用本地模型。本评测针对3.3系列，依据官方文档、代码仓库以及公司的定价和法律页面。",
    metaDescription: "Agno评测：用Python编写智能体，通过AgentOS在自己的电脑或云上提供服务，并接入本地模型。本文介绍安装步骤、费用、遥测和替代方案。",
    twitterDescription: "Agno评测：用Python编写智能体，通过AgentOS在自己的电脑或云上提供服务，并接入本地模型。本文介绍安装步骤、费用、遥测和替代方案。",
    audience: "希望在自己的电脑或服务器上运行智能体、并想知道哪些要付费、哪些数据会离开本机的 Python 开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "agno 评测",
    targetKeywords: [
      "agno 评测",
      "agno 框架",
      "agno ollama",
      "agno 本地模型",
      "agno 价格",
      "agno 遥测"
    ],
    current_models_mentioned: [
      "gpt-oss",
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**用Agno可以用Python编写AI智能体，并通过AgentOS运行时在自己的电脑或云上提供服务，带会话、记忆和链路追踪。** **工具包采用Apache 2.0；把网页控制台连接到线上部署需要Pro套餐，定价页标价每月150美元。**",
    quickAnswerTop: {
      zh: {
        question: "Agno 能用本地模型吗？",
        answer: "可以。官方文档介绍了通过 Ollama、LM Studio、llama.cpp 和 vLLM 的本地用法。不过入门模板默认要求 OpenAI API 密钥，切换到本地模型需要您自己完成。",
        bullets: [
          "需要 Python 3.9 或更高版本。",
          "以 Apache 2.0 开源。",
          "设置 AGNO_TELEMETRY=false 可关闭遥测。",
          "最新版本是2026年12月31日的3.3.7。"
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
        label: "安装 Agno 之前",
        anchor: "before-you-install"
      },
      {
        label: "Agno 是什么？",
        anchor: "what-is-agno"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何用本地模型安装Agno",
        anchor: "setup"
      },
      {
        label: "硬件与软件要求",
        anchor: "requirements"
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
        label: "安全与限制",
        anchor: "who-should-not-use"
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
            text: "Agno 是一个 Python 框架和自托管运行时，让 AI 智能体使用本地或云端模型。"
          },
          {
            type: "plain-terms",
            text: "用 Python 编写智能体，在自己的环境中运行，并选择由哪个模型回答。"
          }
        ],
        items: [
          "免费：SDK和AgentOS运行时开源。",
          "付费：定价页显示Pro每月150美元。",
          "隐私：README称每个智能体会发送一条遥测事件，提示词、消息和输出从不发送。",
          "开发商：Agno Inc.（纽约）。",
          "维护情况：3.3.7版日期为2026年12月31日。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实机测试：本评测依据文档、仓库和开发商公开页面。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Agno 之前",
        content: "**用 Agno 开发前，先确定模型在哪里运行，以及是否需要付费控制台。**",
        items: [
          "费用：据[定价页](https://www.agno.com/pricing)，把控制台连接到线上部署的Pro套餐每月150美元。",
          "已知限制：一个未关闭的[问题报告](https://github.com/agno-agi/agno/issues/12421)称，Ollama适配器可能丢弃包含字面think标签的整段回答。",
          "注意：若设置了`OLLAMA_API_KEY`，[Ollama文档](https://docs.agno.com/models/providers/local/ollama/overview)称默认主机为Ollama Cloud，而非你的电脑。",
          "替代方案：[CrewAI](/zh/power-local-llm/crewai-review)、[Pydantic AI](/zh/power-local-llm/pydantic-ai-review)或[LangGraph](/zh/power-local-llm/langgraph-review)。"
        ],
        note: "依据开发商说明和用户报告，2027年1月1日读取。"
      },
      overview: {
        id: "what-is-agno",
        title: "Agno 是什么？",
        content: [
          "**Agno 主要有两部分：用 Python 编写智能体、团队和工作流的 SDK，以及通过 API 提供它们的运行时 AgentOS。** README 还列出负责分派工作的 Super Agent 和跟踪目标与任务的 CompanyOS。",
          "厂商称其为在您自己云环境中运行的主动式智能体平台，可通过 MCP 从 Claude 和 ChatGPT 访问，也可从 Slack 访问。代码位于 [agno-agi/agno](https://github.com/agno-agi/agno)。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        itemHeadings: true,
        content: [
          "**Agno 以 Python 包形式安装，没有桌面安装程序。**"
        ],
        columns: [
          "项目",
          "获取方法"
        ],
        rows: [
          {
            "项目": "安装包",
            "获取方法": "`pip install -U agno`"
          },
          {
            "项目": "运行时扩展",
            "获取方法": "`pip install -U 'agno[os]'`"
          },
          {
            "项目": "本地模型",
            "获取方法": "安装 [Ollama](https://ollama.com)，再执行 `pip install -U ollama`"
          },
          {
            "项目": "官网",
            "获取方法": "[docs.agno.com](https://docs.agno.com)"
          },
          {
            "项目": "源代码",
            "获取方法": "[github.com/agno-agi/agno](https://github.com/agno-agi/agno)"
          },
          {
            "项目": "隐私政策",
            "获取方法": "[os.agno.com/legal/privacy](https://os.agno.com/legal/privacy)"
          }
        ],
        note: "GitHub上3.3.7版日期为2026年12月31日。需要终端和Python环境。"
      },
      setup: {
        id: "setup",
        title: "如何用本地模型安装Agno",
        content: [
          "**步骤依据文档中的SDK安装页和Ollama页。**"
        ],
        numberedItems: [
          "用Python 3.9或更新版本创建虚拟环境。",
          "安装软件包：`pip install -U agno ollama`。",
          "安装Ollama，运行`ollama pull llama3.1`，并在该终端清除`OLLAMA_API_KEY`。",
          "在智能体中设置`model=Ollama(id=\"llama3.1\", host=\"http://localhost:11434\", api_key=None)`。",
          "如不想发送遥测，设置`AGNO_TELEMETRY=false`。",
          "要通过HTTP提供服务，安装`agno[os]`并启动AgentOS，地址为`http://localhost:7777`。",
          "可选：登录os.agno.com，选择Add OS再选Local，填入该地址。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "硬件与软件要求",
        itemHeadings: true,
        content: [
          "**明确列出的要求只有受支持的 Python 版本；硬件需求取决于所选模型。**"
        ],
        columns: [
          "项目",
          "来源说明"
        ],
        rows: [
          {
            "项目": "Python",
            "来源说明": "3.9 或更高"
          },
          {
            "项目": "本地模型",
            "来源说明": "监听 11434 端口的 Ollama 应用或其他受支持的服务器"
          },
          {
            "项目": "入门模板",
            "来源说明": "Git、Docker，默认还需 OpenAI 密钥"
          },
          {
            "项目": "价格",
            "来源说明": "免费 0 美元；Pro 每月 150 美元；企业版定制"
          }
        ],
        note: "未找到 Agno 本身的内存或显存要求。价格页列出的每月附加费：每增加一个席位 30 美元，每增加一个线上连接 95 美元。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**文档提供四种本地接入方式。**"
        ],
        items: [
          "**Ollama：** 本地服务端口11434，无需密钥。",
          "**LM Studio：** 在端口1234启动其[API服务](https://docs.agno.com/models/providers/local/lmstudio/overview)。",
          "**llama.cpp：** 通过其OpenAI兼容服务。",
          "**vLLM：** 示例使用端口8000；Agno仍要求非空的`VLLM_API_KEY`，工具调用需vLLM的[工具调用参数](https://docs.agno.com/models/providers/local/vllm/overview)。",
          "安装页指出其智能体示例需要支持工具调用的模型。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**文件夹盘点：** [安装指南](https://docs.agno.com/sdk/setup)的示例让智能体对某个文件夹拥有读取、列出和搜索权限，并提出整理方案。",
          "**团队目标：** README列举了“fix issues reported in #bugs”“keep our docs in sync”等目标。",
          "**在聊天工具中：** 通过MCP连接Claude或ChatGPT，或在Slack里与智能体对话。"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**来自README、文档和发布说明。**"
        ],
        items: [
          "**智能体、团队、工作流。** 用 Python 构建，可连接工具和知识库。",
          "**MCP。** 可从 Claude 和 ChatGPT 使用 AgentOS。",
          "**本地提供方。** 有 Ollama、LM Studio、llama.cpp 和 vLLM 的文档页面。",
          "**控制台。** 用于查看对话与追踪记录、处理审批的网页界面。",
          "**评测。** 3.3.6 版新增可比较运行结果的评测套件。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**智能体数据存放在您配置的数据库中，控制台由浏览器向您选定的运行时地址发送请求。** 模型提供方会收到提示词；使用本地服务器且不配置云端工具时，提示词留在本机。",
          "README 称 Agno 为确定应优先支持哪些模型提供方，会按智能体发送一条遥测事件，从不发送提示词、消息或输出。设置 `AGNO_TELEMETRY=false` 即可关闭。"
        ],
        callouts: [
          {
            type: "note",
            text: "Agno Inc. 的[隐私政策](https://os.agno.com/legal/privacy)列出了其网页服务收集的数据，包括会话录制；登录 os.agno.com 前请阅读。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**保留`OLLAMA_API_KEY`。** 请求会发往Ollama Cloud。",
          "**原样照抄快速上手。** 示例使用OpenAI模型和密钥，本地模型需修改`model=`。",
          "**对Ollama结构化输出做流式传输。** 一个未关闭的[问题报告](https://github.com/agno-agi/agno/issues/9262)称格式会丢失。",
          "**继续使用旧版本。** 多个已公开漏洞在后续版本才修复。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**希望在自有基础设施上通过 API 提供智能体的 Python 开发者。**",
          "**使用本地模型、并接受模板默认使用云端密钥的团队。**",
          "**线上部署需要控制台且能承担 Pro 费用的用户。**"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "安全与限制",
        items: [
          "**安全。** [安全公告](https://github.com/agno-agi/agno/security/advisories)列出2.3.24修复的代码执行漏洞和2.8.5修复的ClickHouse后端SQL注入，旧安装请升级。",
          "**稳定性。** 一个未关闭的[报告](https://github.com/agno-agi/agno/issues/9262)称Ollama结构化输出在流式传输时丢失。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "竞品与替代方案",
        itemHeadings: true,
        columns: [
          "工具",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "工具": "[CrewAI](/zh/power-local-llm/crewai-review)",
            "许可证": "MIT",
            "主要区别": "按角色分工的智能体团队"
          },
          {
            "工具": "[Pydantic AI](/zh/power-local-llm/pydantic-ai-review)",
            "许可证": "MIT",
            "主要区别": "带结构校验的类型化智能体"
          },
          {
            "工具": "[LangGraph](/zh/power-local-llm/langgraph-review)",
            "许可证": "MIT",
            "主要区别": "有状态的图结构流程"
          }
        ],
        note: "许可证以本站目录记载为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Agno 免费吗？",
            a: "代码采用 Apache 2.0 许可，免费方案为 0 美元；Pro 和企业版收费。"
          },
          {
            q: "Agno 能离线使用吗？",
            a: "资料并未保证。使用本地模型服务器、关闭遥测且不配置云端工具时，提示词不会外传。"
          },
          {
            q: "谁开发 Agno？",
            a: "根据隐私政策和服务条款，是位于纽约 Madison Avenue 的 Agno Inc.。"
          },
          {
            q: "Agno 是桌面应用吗？",
            a: "不是。它是带运行时的 Python 库，控制台是网页。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Agno 适合想用一套工具开发并自托管智能体、且愿意为控制台连接线上部署付费的 Python 开发者。处理敏感数据时，请关闭遥测、明确指向本地模型服务器并保持更新。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Agno 文档](https://docs.agno.com) — 官方文档。",
          "[Agno 代码仓库与 README](https://github.com/agno-agi/agno) — README、许可证和遥测说明。",
          "[v3.3.6 版本发布](https://github.com/agno-agi/agno/releases/tag/v3.3.6) — 2026年12月23日的版本说明。",
          "[Ollama 配置](https://docs.agno.com/models/providers/local/ollama/overview) — Ollama 本地与云端用法。",
          "[Agno 价格](https://www.agno.com/pricing) — 方案与价格，2026年12月25日查阅。",
          "[隐私政策](https://os.agno.com/legal/privacy) — 公司地址与收集的数据。",
          "[安全公告](https://github.com/agno-agi/agno/security/advisories) — 已发布的安全公告。",
          "[v3.3.7版本](https://github.com/agno-agi/agno/releases/tag/v3.3.7) — 最新版本，2026年12月31日。",
          "[SDK安装](https://docs.agno.com/sdk/setup) — 安装与快速上手，2027年1月1日读取。",
          "[vLLM页面](https://docs.agno.com/models/providers/local/vllm/overview) — 本地服务设置，2027年1月1日读取。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[CrewAI](/zh/power-local-llm/crewai-review) — 按角色分工的智能体团队",
          "[Pydantic AI](/zh/power-local-llm/pydantic-ai-review) — 带结构校验的类型化智能体",
          "[LangGraph](/zh/power-local-llm/langgraph-review) — 有状态的图结构流程",
          "[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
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
    title: "مراجعة Agno: وكلاء Python على بيئة تشغيل تملكها",
    seoTitle: "مراجعة Agno: وكلاء Python على بيئة تشغيل تملكها",
    intro: "[Agno](https://docs.agno.com) إطار وبيئة تشغيل Python مفتوحة المصدر لوكلاء الذكاء الاصطناعي من Agno Inc. في نيويورك. يعمل مع النماذج المحلية عبر Ollama أو LM Studio أو llama.cpp أو vLLM. تغطي هذه المراجعة سلسلة 3.3 وتستند إلى الوثائق الرسمية والمستودع وصفحات الأسعار والصفحات القانونية.",
    metaDescription: "مراجعة Agno: اكتب وكلاء بلغة Python وشغّلهم من جهازك أو سحابتك عبر AgentOS مع نماذج محلية. خطوات التثبيت والتكلفة والقياس عن بُعد والبدائل.",
    twitterDescription: "مراجعة Agno: اكتب وكلاء بلغة Python وشغّلهم من جهازك أو سحابتك عبر AgentOS مع نماذج محلية. خطوات التثبيت والتكلفة والقياس عن بُعد والبدائل.",
    audience: "مطورو Python الذين يريدون تشغيل الوكلاء على أجهزتهم ومعرفة ما هو مدفوع وما الذي يغادر الجهاز.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة agno",
    targetKeywords: [
      "مراجعة agno",
      "إطار agno",
      "agno ollama",
      "agno نماذج محلية",
      "أسعار agno",
      "قياس agno عن بعد"
    ],
    current_models_mentioned: [
      "gpt-oss",
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يتيح لك Agno كتابة وكلاء ذكاء اصطناعي بلغة Python وتشغيلهم من جهازك أو سحابتك عبر بيئة AgentOS مع الجلسات والذاكرة والتتبع.** **الأدوات برخصة Apache 2.0؛ أما ربط لوحة التحكم بنشر مباشر فيتطلب خطة Pro، 150 دولارًا شهريًا بحسب صفحة الأسعار.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Agno مع نموذج محلي؟",
        answer: "نعم. تصف الوثائق الاستخدام المحلي عبر Ollama وLM Studio وllama.cpp وvLLM. لكن قوالب البدء تطلب افتراضياً مفتاح API من OpenAI، فالانتقال إلى نموذج محلي خطوة تنفذها بنفسك.",
        bullets: [
          "يتطلب Python 3.9 أو أحدث.",
          "مفتوح المصدر برخصة Apache 2.0.",
          "يمكن إيقاف القياس عن بعد بـ AGNO_TELEMETRY=false.",
          "أحدث إصدار هو 3.3.7 بتاريخ 31 ديسمبر 2026."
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
        label: "قبل تثبيت Agno",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Agno؟",
        anchor: "what-is-agno"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة تثبيت Agno مع نموذج محلي",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد والبرمجيات",
        anchor: "requirements"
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
        label: "الوظائف الرئيسية",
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
        label: "الأمان والقيود",
        anchor: "who-should-not-use"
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
            text: "Agno إطار Python مع بيئة تشغيل ذاتية الاستضافة لوكلاء يستخدمون نماذج محلية أو سحابية."
          },
          {
            type: "plain-terms",
            text: "تكتب الوكلاء بلغة Python وتشغلها في بيئتك وتختار النموذج الذي يجيب."
          }
        ],
        items: [
          "مجانًا: مكتبة SDK وبيئة AgentOS مفتوحتا المصدر.",
          "مدفوع: بحسب صفحة الأسعار تكلف خطة Pro 150 دولارًا شهريًا.",
          "الخصوصية: بحسب README يُرسل حدث قياس عن بُعد لكل وكيل، ولا تُرسل المطالبات أو الرسائل أو المخرجات أبدًا.",
          "الشركة: Agno Inc.، نيويورك.",
          "الصيانة: الإصدار 3.3.7 مؤرخ في 31 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عمليًا: تستند هذه المراجعة إلى الوثائق والمستودع وصفحات الشركة العامة."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Agno",
        content: "**قبل البناء على Agno، حدد أين يعمل النموذج وهل تحتاج إلى لوحة التحكم المدفوعة.**",
        items: [
          "التكلفة: خطة Pro التي تربط لوحة التحكم بنشر مباشر تكلف 150 دولارًا شهريًا بحسب [صفحة الأسعار](https://www.agno.com/pricing).",
          "قيد معروف: يذكر [بلاغ مفتوح](https://github.com/agno-agi/agno/issues/12421) أن موائم Ollama قد يسقط إجابات تحتوي وسوم think حرفية.",
          "تنبيه: إذا ضُبط `OLLAMA_API_KEY` تقول [وثائق Ollama](https://docs.agno.com/models/providers/local/ollama/overview) إن المضيف الافتراضي يصبح Ollama Cloud لا جهازك.",
          "البدائل: [CrewAI](/ar/power-local-llm/crewai-review) أو [Pydantic AI](/ar/power-local-llm/pydantic-ai-review) أو [LangGraph](/ar/power-local-llm/langgraph-review)."
        ],
        note: "تصريحات الشركة وبلاغات المستخدمين، قُرئت في 1 يناير 2027."
      },
      overview: {
        id: "what-is-agno",
        title: "ما هو Agno؟",
        content: [
          "**يتكون Agno من جزأين رئيسيين: حزمة SDK لكتابة الوكلاء والفرق وسير العمل بلغة Python، وبيئة AgentOS التي تقدمها عبر API.** ويذكر ملف README أيضاً Super Agent الذي يوزع العمل، وCompanyOS لمتابعة الأهداف والمهام.",
          "تصفه الشركة بأنه منصة وكلاء استباقية تعمل في سحابتك، ويمكن الوصول إليها من Claude وChatGPT عبر MCP أو من Slack. الشيفرة في [agno-agi/agno](https://github.com/agno-agi/agno)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        itemHeadings: true,
        content: [
          "**يُثبّت Agno كحزمة Python، ولا يوجد مثبّت لسطح المكتب.**"
        ],
        columns: [
          "الخيار",
          "كيفية الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "الحزمة",
            "كيفية الحصول عليه": "`pip install -U agno`"
          },
          {
            "الخيار": "إضافات التشغيل",
            "كيفية الحصول عليه": "`pip install -U 'agno[os]'`"
          },
          {
            "الخيار": "النماذج المحلية",
            "كيفية الحصول عليه": "ثبّت [Ollama](https://ollama.com) ثم `pip install -U ollama`"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[docs.agno.com](https://docs.agno.com)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[github.com/agno-agi/agno](https://github.com/agno-agi/agno)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول عليه": "[os.agno.com/legal/privacy](https://os.agno.com/legal/privacy)"
          }
        ],
        note: "الإصدار 3.3.7 مؤرخ في 31 ديسمبر 2026 على GitHub. يلزم طرفية وبيئة Python."
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت Agno مع نموذج محلي",
        content: [
          "**تتبع الخطوات صفحتي تثبيت SDK وOllama في الوثائق.**"
        ],
        numberedItems: [
          "أنشئ بيئة افتراضية بـ Python 3.9 أو أحدث.",
          "ثبّت الحزم: `pip install -U agno ollama`.",
          "ثبّت Ollama ونفّذ `ollama pull llama3.1` وأفرغ `OLLAMA_API_KEY` في تلك الطرفية.",
          "في وكيلك حدّد `model=Ollama(id=\"llama3.1\", host=\"http://localhost:11434\", api_key=None)`.",
          "اضبط `AGNO_TELEMETRY=false` إن لم ترغب بالقياس عن بُعد.",
          "لتقديم الوكلاء عبر HTTP ثبّت `agno[os]` وشغّل AgentOS على `http://localhost:7777`.",
          "اختياري: سجّل الدخول إلى os.agno.com واختر Add OS ثم Local وأدخل العنوان."
        ]
      },
      requirements: {
        id: "requirements",
        title: "متطلبات العتاد والبرمجيات",
        itemHeadings: true,
        content: [
          "**المتطلب المعلن الوحيد هو إصدار Python مدعوم، أما العتاد فيتوقف على النموذج المختار.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "Python",
            "ما تقوله المصادر": "3.9 أو أحدث"
          },
          {
            "البند": "النموذج المحلي",
            "ما تقوله المصادر": "تطبيق Ollama على المنفذ 11434 أو خادم مدعوم آخر"
          },
          {
            "البند": "قالب البدء",
            "ما تقوله المصادر": "Git وDocker ومفتاح OpenAI افتراضياً"
          },
          {
            "البند": "السعر",
            "ما تقوله المصادر": "مجاني 0$؛ Pro بـ 150$ شهرياً؛ المؤسسات حسب الطلب"
          }
        ],
        note: "لم نجد متطلبات ذاكرة RAM أو ذاكرة رسوميات خاصة بـ Agno. الإضافات الشهرية في صفحة الأسعار: 30$ لكل مقعد إضافي و95$ لكل اتصال مباشر إضافي."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**تصف الوثائق أربعة مسارات محلية.**"
        ],
        items: [
          "**Ollama:** خادم محلي على المنفذ 11434 بلا مفتاح.",
          "**LM Studio:** شغّل [خادم API](https://docs.agno.com/models/providers/local/lmstudio/overview) على المنفذ 1234.",
          "**llama.cpp:** عبر خادمه المتوافق مع OpenAI.",
          "**vLLM:** تستخدم الأمثلة المنفذ 8000؛ ويشترط Agno قيمة غير فارغة لـ `VLLM_API_KEY`، واستخدام الأدوات يحتاج [خيارات استدعاء الأدوات](https://docs.agno.com/models/providers/local/vllm/overview) في vLLM.",
          "تشير صفحة التثبيت إلى أن مثال الوكيل يحتاج نموذجًا يدعم استدعاء الأدوات."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**جرد مجلد:** يمنح [دليل التثبيت](https://docs.agno.com/sdk/setup) وكيلًا صلاحية القراءة والسرد والبحث في مجلد ويطلب منه تنظيمًا مقترحًا.",
          "**أهداف لفريق:** يذكر README أهدافًا مثل «fix issues reported in #bugs» و«keep our docs in sync».",
          "**داخل تطبيقات المحادثة:** اربط Claude أو ChatGPT عبر MCP أو تحدث مع الوكلاء في Slack."
        ]
      },
      features: {
        id: "key-features",
        title: "الوظائف الرئيسية",
        content: [
          "**مأخوذة من README والوثائق وملاحظات الإصدار.**"
        ],
        items: [
          "**وكلاء وفرق وسير عمل.** تُبنى بلغة Python مع أدوات وقاعدة معرفة.",
          "**MCP.** يمكن استخدام AgentOS من Claude وChatGPT.",
          "**مزودون محليون.** توجد صفحات وثائق لـ Ollama وLM Studio وllama.cpp وvLLM.",
          "**لوحة التحكم.** واجهة ويب لفحص المحادثات والتتبعات ومراجعة الموافقات.",
          "**التقييمات.** يضيف الإصدار 3.3.6 مجموعات تقييم تقارن التشغيلات."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تُخزن بيانات الوكلاء في قواعد البيانات التي تضبطها، وترسل لوحة التحكم الطلبات من متصفحك إلى عنوان بيئة التشغيل الذي تختاره.** يستقبل مزود النموذج الأوامر؛ ومع خادم محلي ودون أدوات سحابية تبقى على جهازك.",
          "وفق ملف README يرسل Agno حدث قياس لكل وكيل لمعرفة أي مزودي النماذج يعطيهم الأولوية، ولا يرسل الأوامر أو الرسائل أو المخرجات. ويوقفه `AGNO_TELEMETRY=false`."
        ],
        callouts: [
          {
            type: "note",
            text: "تسرد [سياسة خصوصية](https://os.agno.com/legal/privacy) شركة Agno Inc. البيانات التي تجمعها خدماتها على الويب، ومنها تسجيلات الجلسات؛ اقرأها قبل تسجيل الدخول إلى os.agno.com."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**ترك `OLLAMA_API_KEY` مضبوطًا.** تذهب الطلبات حينها إلى Ollama Cloud.",
          "**نسخ البدء السريع كما هو.** أمثلته تستخدم نموذج ومفتاح OpenAI؛ غيّر `model=` للنموذج المحلي.",
          "**بث المخرجات المنظمة من Ollama.** يذكر [بلاغ مفتوح](https://github.com/agno-agi/agno/issues/9262) أن التنسيق يُفقد.",
          "**البقاء على تثبيت قديم.** أُصلحت عدة ثغرات منشورة في إصدارات لاحقة."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مطورو Python** الراغبون في تقديم الوكلاء عبر API على بنيتهم الخاصة.",
          "**فرق النماذج المحلية** التي تقبل أن القوالب تفترض مفتاحاً سحابياً.",
          "**من يستطيع دفع Pro** إذا احتاج إلى لوحة التحكم على نشر مباشر."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "الأمان والقيود",
        items: [
          "**الأمان.** تسرد [التنبيهات الأمنية](https://github.com/agno-agi/agno/security/advisories) ثغرة تنفيذ شيفرة أُصلحت في 2.3.24 وحقن SQL في خلفية ClickHouse أُصلح في 2.8.5؛ حدّث التثبيتات القديمة.",
          "**الاستقرار.** يذكر [بلاغ مفتوح](https://github.com/agno-agi/agno/issues/9262) أن المخرجات المنظمة من Ollama تُفقد أثناء البث."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "المنافسون والبدائل",
        itemHeadings: true,
        columns: [
          "الأداة",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "الأداة": "[CrewAI](/ar/power-local-llm/crewai-review)",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "فرق وكلاء قائمة على الأدوار"
          },
          {
            "الأداة": "[Pydantic AI](/ar/power-local-llm/pydantic-ai-review)",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "وكلاء محددو الأنواع مع التحقق من المخطط"
          },
          {
            "الأداة": "[LangGraph](/ar/power-local-llm/langgraph-review)",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "تدفقات وكلاء على شكل رسم بياني مع حالة"
          }
        ],
        note: "الرخص كما وردت في دليلنا."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Agno مجاني؟",
            a: "الشيفرة برخصة Apache 2.0 والخطة المجانية بسعر 0$. أما Pro وخطة المؤسسات فمدفوعتان."
          },
          {
            q: "هل يعمل دون إنترنت؟",
            a: "لا تعد المصادر بذلك. مع خادم محلي وإيقاف القياس عن بعد ودون أدوات سحابية لا تغادر الأوامر جهازك."
          },
          {
            q: "من يطور Agno؟",
            a: "شركة Agno Inc. وعنوانها في Madison Avenue بنيويورك وفق سياسة الخصوصية وشروط الخدمة."
          },
          {
            q: "هل هو تطبيق سطح مكتب؟",
            a: "لا. إنه مكتبة Python مع بيئة تشغيل، ولوحة التحكم صفحة ويب."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Agno مطوري Python الذين يريدون أداة واحدة للوكلاء واستضافتها ذاتياً ويمكنهم الدفع لربط لوحة التحكم بالنشر المباشر. عند التعامل مع بيانات حساسة أوقف القياس عن بعد، ووجّه الأداة صراحةً إلى خادم محلي، وحدّثها باستمرار."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[وثائق Agno](https://docs.agno.com) — الوثائق الرسمية.",
          "[مستودع Agno وملف README](https://github.com/agno-agi/agno) — ملف README والرخصة وملاحظة القياس عن بعد.",
          "[الإصدار v3.3.6](https://github.com/agno-agi/agno/releases/tag/v3.3.6) — ملاحظات الإصدار بتاريخ 23 ديسمبر 2026.",
          "[إعداد Ollama](https://docs.agno.com/models/providers/local/ollama/overview) — استخدام Ollama محلياً وسحابياً.",
          "[أسعار Agno](https://www.agno.com/pricing) — الخطط والأسعار، قُرئت في 25 ديسمبر 2026.",
          "[سياسة الخصوصية](https://os.agno.com/legal/privacy) — عنوان الشركة والبيانات المجموعة.",
          "[التنبيهات الأمنية](https://github.com/agno-agi/agno/security/advisories) — التنبيهات الأمنية المنشورة.",
          "[الإصدار v3.3.7](https://github.com/agno-agi/agno/releases/tag/v3.3.7) — أحدث إصدار بتاريخ 31 ديسمبر 2026.",
          "[تثبيت SDK](https://docs.agno.com/sdk/setup) — التثبيت والبدء السريع، قُرئ في 1 يناير 2027.",
          "[صفحة vLLM](https://docs.agno.com/models/providers/local/vllm/overview) — إعدادات الخادم المحلي، قُرئ في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[CrewAI](/ar/power-local-llm/crewai-review) — فرق وكلاء قائمة على الأدوار",
          "[Pydantic AI](/ar/power-local-llm/pydantic-ai-review) — وكلاء محددو الأنواع مع التحقق من المخطط",
          "[LangGraph](/ar/power-local-llm/langgraph-review) — تدفقات وكلاء على شكل رسم بياني مع حالة",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "Agno 리뷰: 내 런타임에서 돌리는 Python 에이전트",
    seoTitle: "Agno 리뷰: 내 런타임에서 돌리는 Python 에이전트",
    intro: "[Agno](https://docs.agno.com)는 뉴욕의 Agno Inc.가 만든 AI 에이전트용 오픈소스 Python 프레임워크 겸 런타임입니다. Ollama, LM Studio, llama.cpp, vLLM으로 로컬 모델을 쓸 수 있습니다. 이 리뷰는 3.3 계열을 다루며 공식 문서, 저장소, 회사의 가격·법률 페이지를 바탕으로 합니다.",
    metaDescription: "Agno 리뷰: Python으로 에이전트를 작성해 AgentOS로 내 PC나 클라우드에서 제공하고 로컬 모델을 씁니다. 설치 단계, 비용, 텔레메트리, 대안을 정리했습니다.",
    twitterDescription: "Agno 리뷰: Python으로 에이전트를 작성해 AgentOS로 내 PC나 클라우드에서 제공하고 로컬 모델을 씁니다. 설치 단계, 비용, 텔레메트리, 대안을 정리했습니다.",
    audience: "자신의 컴퓨터나 서버에서 에이전트를 실행하려 하며, 무엇이 유료이고 무엇이 외부로 나가는지 알고 싶은 Python 개발자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "agno 리뷰",
    targetKeywords: [
      "agno 리뷰",
      "agno 프레임워크",
      "agno ollama",
      "agno 로컬 모델",
      "agno 요금",
      "agno 텔레메트리"
    ],
    current_models_mentioned: [
      "gpt-oss",
      "Llama 3.1"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Agno로는 Python으로 AI 에이전트를 작성하고 AgentOS 런타임으로 내 PC나 클라우드에서 세션, 메모리, 트레이싱과 함께 제공할 수 있습니다.** **도구 모음은 Apache 2.0이며, 웹 콘솔을 운영 배포에 연결하려면 Pro 요금제가 필요하고 가격 페이지 기준 월 150달러입니다.**",
    quickAnswerTop: {
      ko: {
        question: "Agno는 로컬 모델로 동작합니까?",
        answer: "그렇습니다. 공식 문서에는 Ollama, LM Studio, llama.cpp, vLLM을 이용한 로컬 사용법이 설명되어 있습니다. 다만 시작 템플릿은 기본적으로 OpenAI API 키를 요구하므로 로컬 모델 전환은 직접 해야 합니다.",
        bullets: [
          "Python 3.9 이상이 필요합니다.",
          "Apache 2.0 오픈소스입니다.",
          "AGNO_TELEMETRY=false로 텔레메트리를 끌 수 있습니다.",
          "최신 버전은 2026년 12월 31일자 3.3.7입니다."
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
        label: "Agno 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Agno란?",
        anchor: "what-is-agno"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "로컬 모델로 Agno 설치하기",
        anchor: "setup"
      },
      {
        label: "하드웨어 및 소프트웨어 요구 사항",
        anchor: "requirements"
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
        label: "누구에게 적합한가",
        anchor: "who-should-use"
      },
      {
        label: "보안과 제한",
        anchor: "who-should-not-use"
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
            text: "Agno는 로컬 또는 클라우드 모델을 쓰는 AI 에이전트를 위한 Python 프레임워크이자 자체 호스팅 런타임입니다."
          },
          {
            type: "plain-terms",
            text: "Python으로 에이전트를 작성해 자신의 환경에서 실행하고 답할 모델을 선택합니다."
          }
        ],
        items: [
          "무료: SDK와 AgentOS 런타임은 오픈소스입니다.",
          "유료: 가격 페이지에 따르면 Pro는 월 150달러입니다.",
          "개인정보: README에 따르면 에이전트마다 텔레메트리 이벤트를 보내며 프롬프트, 메시지, 출력은 보내지 않습니다.",
          "제작사: Agno Inc.(뉴욕).",
          "유지보수: 3.3.7 버전 날짜는 2026년 12월 31일입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 사용해 보지 않았습니다. 이 리뷰는 문서, 저장소, 회사의 공개 페이지를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Agno 설치 전에",
        content: "**Agno로 개발하기 전에 모델 실행 위치와 유료 콘솔 필요 여부를 정하십시오.**",
        items: [
          "비용: 콘솔을 운영 배포에 연결하는 Pro 요금제는 [가격 페이지](https://www.agno.com/pricing) 기준 월 150달러입니다.",
          "알려진 제한: 열려 있는 [이슈 보고](https://github.com/agno-agi/agno/issues/12421)에 따르면 Ollama 어댑터가 think 태그 문자열이 든 답변 전체를 버릴 수 있습니다.",
          "주의: `OLLAMA_API_KEY`가 설정돼 있으면 [Ollama 문서](https://docs.agno.com/models/providers/local/ollama/overview)에 따라 기본 호스트가 내 PC가 아닌 Ollama Cloud가 됩니다.",
          "대안: [CrewAI](/ko/power-local-llm/crewai-review), [Pydantic AI](/ko/power-local-llm/pydantic-ai-review), [LangGraph](/ko/power-local-llm/langgraph-review)."
        ],
        note: "제작사 설명과 사용자 보고 기준(2027년 1월 1일 확인)."
      },
      overview: {
        id: "what-is-agno",
        title: "Agno란?",
        content: [
          "**Agno는 크게 두 부분입니다. 에이전트, 팀, 워크플로를 Python으로 작성하는 SDK와 이를 API로 제공하는 런타임 AgentOS입니다.** README에는 작업을 배분하는 Super Agent와 목표와 과제를 추적하는 CompanyOS도 소개되어 있습니다.",
          "개발사는 자체 클라우드에서 실행되는 능동형 에이전트 플랫폼이라고 설명합니다. Claude와 ChatGPT에서 MCP로, 또는 Slack에서 접근할 수 있습니다. 코드는 [agno-agi/agno](https://github.com/agno-agi/agno)에 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        itemHeadings: true,
        content: [
          "**Agno는 Python 패키지로 설치하며 데스크톱 설치 파일은 없습니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "패키지",
            "받는 방법": "`pip install -U agno`"
          },
          {
            "항목": "런타임 추가 기능",
            "받는 방법": "`pip install -U 'agno[os]'`"
          },
          {
            "항목": "로컬 모델",
            "받는 방법": "[Ollama](https://ollama.com) 설치 후 `pip install -U ollama`"
          },
          {
            "항목": "공식 사이트",
            "받는 방법": "[docs.agno.com](https://docs.agno.com)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/agno-agi/agno](https://github.com/agno-agi/agno)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[os.agno.com/legal/privacy](https://os.agno.com/legal/privacy)"
          }
        ],
        note: "GitHub의 3.3.7 날짜는 2026년 12월 31일입니다. 터미널과 Python 환경이 필요합니다."
      },
      setup: {
        id: "setup",
        title: "로컬 모델로 Agno 설치하기",
        content: [
          "**문서의 SDK 설치 페이지와 Ollama 페이지를 따른 순서입니다.**"
        ],
        numberedItems: [
          "Python 3.9 이상으로 가상 환경을 만듭니다.",
          "패키지를 설치합니다: `pip install -U agno ollama`.",
          "Ollama를 설치하고 `ollama pull llama3.1`을 실행한 뒤 그 터미널의 `OLLAMA_API_KEY`를 비웁니다.",
          "에이전트에 `model=Ollama(id=\"llama3.1\", host=\"http://localhost:11434\", api_key=None)`를 지정합니다.",
          "텔레메트리를 원치 않으면 `AGNO_TELEMETRY=false`를 설정합니다.",
          "HTTP로 제공하려면 `agno[os]`를 설치하고 AgentOS를 실행합니다. 주소는 `http://localhost:7777`입니다.",
          "선택: os.agno.com에 로그인해 Add OS, Local을 선택하고 그 주소를 입력합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "하드웨어 및 소프트웨어 요구 사항",
        itemHeadings: true,
        content: [
          "**명시된 요구 사항은 지원되는 Python 버전뿐이며 하드웨어는 선택한 모델에 따라 다릅니다.**"
        ],
        columns: [
          "항목",
          "출처 내용"
        ],
        rows: [
          {
            "항목": "Python",
            "출처 내용": "3.9 이상"
          },
          {
            "항목": "로컬 모델",
            "출처 내용": "11434 포트의 Ollama 앱 또는 다른 지원 서버"
          },
          {
            "항목": "시작 템플릿",
            "출처 내용": "Git, Docker, 기본적으로 OpenAI 키"
          },
          {
            "항목": "가격",
            "출처 내용": "무료 0달러, Pro 월 150달러, Enterprise 별도 협의"
          }
        ],
        note: "Agno 자체의 RAM이나 VRAM 요구 사항은 찾지 못했습니다. 요금 페이지의 월 추가 비용은 좌석당 30달러, 운영 연결당 95달러입니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**문서에는 네 가지 로컬 연결 방식이 있습니다.**"
        ],
        items: [
          "**Ollama:** 11434 포트의 로컬 서버, 키 불필요.",
          "**LM Studio:** [API 서버](https://docs.agno.com/models/providers/local/lmstudio/overview)를 1234 포트에서 실행합니다.",
          "**llama.cpp:** OpenAI 호환 서버를 통해 연결합니다.",
          "**vLLM:** 예시는 8000 포트를 씁니다. Agno는 비어 있지 않은 `VLLM_API_KEY`를 요구하며, 도구 사용에는 vLLM의 [tool calling 옵션](https://docs.agno.com/models/providers/local/vllm/overview)이 필요합니다.",
          "설치 페이지는 에이전트 예시에 tool calling을 지원하는 모델이 필요하다고 밝힙니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**폴더 정리안:** [설치 가이드](https://docs.agno.com/sdk/setup) 예시는 에이전트에 폴더 읽기·목록·검색 권한을 주고 정리안을 요청합니다.",
          "**팀 목표:** README는 “fix issues reported in #bugs”, “keep our docs in sync” 같은 목표를 예로 듭니다.",
          "**채팅 앱에서:** Claude나 ChatGPT를 MCP로 연결하거나 Slack에서 대화합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**README, 문서, 릴리스 노트의 내용입니다.**"
        ],
        items: [
          "**에이전트, 팀, 워크플로.** Python으로 만들며 도구와 지식 베이스를 사용합니다.",
          "**MCP.** Claude와 ChatGPT에서 AgentOS를 사용할 수 있습니다.",
          "**로컬 제공자.** Ollama, LM Studio, llama.cpp, vLLM 문서 페이지가 있습니다.",
          "**콘솔.** 대화와 추적 기록을 살피고 승인을 검토하는 웹 화면입니다.",
          "**평가.** 3.3.6에서 실행 결과를 비교하는 평가 스위트가 추가됐습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**에이전트 데이터는 직접 설정한 데이터베이스에 저장되고, 콘솔은 브라우저에서 선택한 런타임 주소로 요청을 보냅니다.** 모델 제공자는 프롬프트를 받으며, 로컬 서버를 쓰고 클라우드 도구를 설정하지 않으면 내 컴퓨터에 남습니다.",
          "README에 따르면 Agno는 어떤 모델 제공자를 우선할지 파악하려고 에이전트마다 텔레메트리 이벤트를 1건 보내며 프롬프트, 메시지, 출력은 보내지 않습니다. `AGNO_TELEMETRY=false`로 끌 수 있습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "Agno Inc.의 [개인정보 처리방침](https://os.agno.com/legal/privacy)은 웹 서비스가 수집하는 데이터(세션 녹화 포함)를 나열합니다. os.agno.com에 로그인하기 전에 읽어 보십시오."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**`OLLAMA_API_KEY`를 남겨 두기.** 요청이 Ollama Cloud로 갑니다.",
          "**빠른 시작 코드를 그대로 쓰기.** 예시는 OpenAI 모델과 키를 씁니다. 로컬 모델은 `model=`을 바꾸십시오.",
          "**Ollama 구조화 출력을 스트리밍하기.** 열려 있는 [이슈 보고](https://github.com/agno-agi/agno/issues/9262)에 따르면 형식이 사라집니다.",
          "**구버전 유지.** 공개된 여러 취약점은 이후 버전에서 수정됐습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "누구에게 적합한가",
        items: [
          "**자체 인프라에서 API로 에이전트를 제공하려는 Python 개발자.**",
          "**템플릿이 클라우드 키를 기본으로 한다는 점을 감수하는 로컬 모델 팀.**",
          "**운영 배포에 콘솔이 필요하고 Pro 비용을 낼 수 있는 사용자.**"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "보안과 제한",
        items: [
          "**보안.** [보안 권고](https://github.com/agno-agi/agno/security/advisories)에는 2.3.24에서 고친 코드 실행 결함과 2.8.5에서 고친 ClickHouse 백엔드 SQL 인젝션이 있습니다. 오래된 설치는 업데이트하십시오.",
          "**안정성.** 열려 있는 [보고](https://github.com/agno-agi/agno/issues/9262)에 따르면 스트리밍 시 Ollama 구조화 출력이 사라집니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        title: "경쟁 도구와 대안",
        itemHeadings: true,
        columns: [
          "도구",
          "라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "도구": "[CrewAI](/ko/power-local-llm/crewai-review)",
            "라이선스": "MIT",
            "주요 차이": "역할 기반 에이전트 팀"
          },
          {
            "도구": "[Pydantic AI](/ko/power-local-llm/pydantic-ai-review)",
            "라이선스": "MIT",
            "주요 차이": "스키마 검증이 있는 타입 지정 에이전트"
          },
          {
            "도구": "[LangGraph](/ko/power-local-llm/langgraph-review)",
            "라이선스": "MIT",
            "주요 차이": "상태를 갖는 그래프형 흐름"
          }
        ],
        note: "라이선스는 당사 디렉터리 기재 기준입니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Agno는 무료입니까?",
            a: "코드는 Apache 2.0이며 무료 요금제는 0달러입니다. Pro와 Enterprise는 유료입니다."
          },
          {
            q: "인터넷 없이 동작합니까?",
            a: "자료에서 보장하지 않습니다. 로컬 서버를 쓰고 텔레메트리를 끄고 클라우드 도구를 설정하지 않으면 프롬프트는 밖으로 나가지 않습니다."
          },
          {
            q: "누가 만듭니까?",
            a: "개인정보 처리방침과 이용약관에 따르면 뉴욕 Madison Avenue에 주소를 둔 Agno Inc.입니다."
          },
          {
            q: "데스크톱 앱입니까?",
            a: "아닙니다. 런타임을 갖춘 Python 라이브러리이며 콘솔은 웹 페이지입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Agno는 에이전트 개발과 자체 호스팅을 한 도구로 처리하려 하고, 콘솔을 운영 배포에 연결하는 비용을 낼 수 있는 Python 개발자에게 맞습니다. 민감한 데이터를 다룬다면 텔레메트리를 끄고 로컬 모델 서버를 명시적으로 지정하며 최신 상태를 유지하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Agno 문서](https://docs.agno.com) — 공식 문서.",
          "[Agno 저장소와 README](https://github.com/agno-agi/agno) — README, 라이선스, 텔레메트리 안내.",
          "[v3.3.6 릴리스](https://github.com/agno-agi/agno/releases/tag/v3.3.6) — 2026년 12월 23일 릴리스 노트.",
          "[Ollama 설정](https://docs.agno.com/models/providers/local/ollama/overview) — Ollama 로컬 및 클라우드 사용.",
          "[Agno 요금](https://www.agno.com/pricing) — 요금제와 가격, 2026년 12월 25일 확인.",
          "[개인정보 처리방침](https://os.agno.com/legal/privacy) — 회사 주소와 수집 데이터.",
          "[보안 권고](https://github.com/agno-agi/agno/security/advisories) — 공개된 보안 권고.",
          "[릴리스 v3.3.7](https://github.com/agno-agi/agno/releases/tag/v3.3.7) — 최신 버전, 2026년 12월 31일.",
          "[SDK 설치](https://docs.agno.com/sdk/setup) — 설치와 빠른 시작, 2027년 1월 1일 확인.",
          "[vLLM 페이지](https://docs.agno.com/models/providers/local/vllm/overview) — 로컬 서버 설정, 2027년 1월 1일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[CrewAI](/ko/power-local-llm/crewai-review) — 역할 기반 에이전트 팀",
          "[Pydantic AI](/ko/power-local-llm/pydantic-ai-review) — 스키마 검증이 있는 타입 지정 에이전트",
          "[LangGraph](/ko/power-local-llm/langgraph-review) — 상태를 갖는 그래프형 흐름",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
