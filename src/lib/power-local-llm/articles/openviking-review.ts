// OpenViking Review — /power-local-llm/openviking-review
// Context database for AI agents (memory, resources, skills); self-hosted server with a separate desktop app.
// Sources read 2026-12-25 (no hands-on testing): see docs/name-search-facts/openviking.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://openviking.ai",
    nugget: {
      angle: "agent context as a browsable viking:// file system with summaries loaded first",
      fact: "OpenViking organizes memory, documents and skills as a virtual viking:// filesystem; directory abstracts (L0) and overviews (L1) are read before full content (L2), per the project.",
      sourceUrl: "https://github.com/volcengine/OpenViking#readme",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "OpenViking Review: File-System Memory for AI Agents",
    seoTitle: "OpenViking Review: File-System Memory for AI Agents",
    intro: "[OpenViking](https://openviking.ai) is an open-source context database for AI agents from the Viking team at ByteDance’s Volcengine. Memories, documents and skills live in a virtual `viking://` file system that an agent can list, read and search, and that you can open and edit yourself.",
    metaDescription: "OpenViking gives AI agents one viking:// file system for memory, documents and skills, loads summaries first and can run on local Ollama models.",
    twitterDescription: "OpenViking gives AI agents one viking:// file system for memory, documents and skills, loads summaries first and can run on local Ollama models.",
    audience: "Developers who run AI agents and want one self-hosted store for their memory, documents and skills.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openviking ollama",
    targetKeywords: [
      "openviking ollama",
      "openviking self hosted",
      "openviking docker",
      "openviking license",
      "openviking install",
      "openviking desktop",
      "openviking memory"
    ],
    current_models_mentioned: [
      "qwen3.5:4b",
      "qwen3-embedding:0.6b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenViking is an open-source context database that stores an AI agent’s memory, documents and skills as a browsable `viking://` file system, loading summaries first and full text only when needed.** **It can run with Ollama, using two models: one for embeddings and a vision-language model with tool calling.**",
    quickAnswerTop: {
      en: {
        question: "Can OpenViking run fully on local models?",
        answer: "Yes. The setup wizard offers local Ollama models for both roles, and the stored context stays browsable as a `viking://` file system. How well it works depends on the model; the wizard source advises at least 4B parameters.",
        bullets: [
          "Server for macOS, Windows, Linux or Docker.",
          "Needs an embedding model and a vision-language model.",
          "Smallest wizard preset asks for 8 GB of RAM.",
          "Main licence: AGPL-3.0."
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
        label: "Before You Install OpenViking",
        anchor: "before-you-install"
      },
      {
        label: "What Is OpenViking?",
        anchor: "what-is-openviking"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware-requirements"
      },
      {
        label: "How to Set Up OpenViking",
        anchor: "setup"
      },
      {
        label: "Running It With Local Models",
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
            text: "OpenViking is an open-source context database that gives AI agents one place for memory, documents and skills."
          },
          {
            type: "plain-terms",
            text: "It files away what your agent reads and learns in folders, so the agent can look things up instead of starting from zero."
          }
        ],
        items: [
          "Maintenance: version 0.6.0 was [released](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) on 24 December 2026, and the repository had commits on 1 January 2027.",
          "Local models are possible through Ollama.",
          "Two models are required, and size matters.",
          "AGPL-3.0 for the server; some components are Apache-2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum has not hands-on tested OpenViking. This review rests on the repository, its documentation and source code."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install OpenViking",
        content: "**Check four points first.**",
        items: [
          "**Models:** the [setup wizard](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) lists `qwen3.5:4b` (about 3.4 GB, 8 GB of RAM) with `qwen3-embedding:0.6b` as the smallest preset.",
          "**Desktop app:** it does not include a server; you need a hosted or self-hosted one.",
          "**Stored keys:** the API key synced to agents sits as plain JSON in `~/.openviking/ovcli.conf`, according to the README.",
          "**Licence:** read [LICENSING.md](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md); the README adds further conditions on rewriting and re-publishing."
        ]
      },
      overview: {
        id: "what-is-openviking",
        title: "What Is OpenViking?",
        content: [
          "**OpenViking exposes context as a `viking://` file system with three levels of detail, so an agent loads summaries first and full text only when needed.**",
          "An [open issue](https://github.com/volcengine/OpenViking/issues/4879) from a user of version 0.4.19 reports that local Qwen2.5 models produced no memories; a collaborator replied that this model does not work for the task. The report concerns version 0.4.19."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Install the server with Python tooling or Docker.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Website",
            "How to get it": "[openviking.ai](https://openviking.ai)"
          },
          {
            Option: "Python",
            "How to get it": "`uv tool install openviking --upgrade`, then `openviking-server init`"
          },
          {
            Option: "Docker",
            "How to get it": "`ghcr.io/volcengine/openviking:latest`, port 1933"
          },
          {
            Option: "Desktop app",
            "How to get it": "[Desktop guide with downloads](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md) for macOS, Windows, Linux"
          },
          {
            Option: "Agent plugins",
            "How to get it": "[Installer in the README](https://github.com/volcengine/OpenViking#use-it-with-your-agent); needs Node.js 18+ (22+ on Windows)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/volcengine/OpenViking](https://github.com/volcengine/OpenViking), AGPL-3.0"
          }
        ],
        note: "The open-source version needs no activation key. Volcengine also offers a hosted service and a commercial self-managed edition."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware Requirements",
        content: [
          "**The smallest local preset asks for 8 GB of RAM, according to the [setup wizard](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py).**"
        ],
        items: [
          "Up to 16 GB of RAM: `qwen3-embedding:0.6b` with `qwen3.5:4b`.",
          "16 to 32 GB: `qwen3-embedding:8b` with `qwen3.5:9b`.",
          "32 to 64 GB: `qwen3-embedding:8b` with `gemma4:e4b`.",
          "Above 64 GB: `qwen3-embedding:8b` with `qwen3.6:27b`.",
          "With a hosted model provider you run no local models; the sources state no minimum for the server itself."
        ]
      },
      setup: {
        id: "setup",
        title: "How to Set Up OpenViking",
        content: [
          "**The README route is two commands, then you connect your agent.**"
        ],
        numberedItems: [
          "Install `uv` and Python 3.10 or newer.",
          "Run `uv tool install openviking --upgrade`.",
          "Run `openviking-server init` and choose a model provider; pick Ollama for local models.",
          "Run `openviking-server doctor` to check configuration and model access.",
          "Start `openviking-server` and keep the terminal open; it listens on port 1933.",
          "Connect your coding agent with the [installer](https://github.com/volcengine/OpenViking#use-it-with-your-agent), using a user key rather than the root key."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Running It With Local Models",
        content: [
          "**Both model roles can point to Ollama.**"
        ],
        items: [
          "Pick an embedding model and a vision-language model with tool calling.",
          "Check that test conversations actually produce memories before you rely on them.",
          "The wizard source says smaller models than 4B copy the prompt examples into invented memories.",
          "Model providers such as OpenAI can be used instead; then content goes to that provider."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Import a repository.** `ov add-resource https://github.com/volcengine/OpenViking`, then check it with `ov task status`.",
          "**Browse the context.** `ov ls viking://resources/` and `ov tree` show what is stored.",
          "**Search it.** `ov find \"what is openviking\"` returns matching context with URIs you can open.",
          "**Agent memory.** Tell your connected agent a preference and ask about it in a new session a little later."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Choosing a very small model.** The wizard sets `qwen3.5:4b` as the smallest vision-language model it recommends.",
          "**Using the root key in a client.** Per the README, a root key cannot read or write memories.",
          "**Expecting a memory at once.** Memories are processed in the background.",
          "**Assuming encryption covers old or all data.** It protects new writes only, not separate vector databases or logs, per the [security guide](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md).",
          "**Opening the server to a network without authentication.** Set it up first, as the [self-hosting guide](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md) describes."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The server listens on your own machine by default (`127.0.0.1:1933`).** With models that run locally (not Ollama cloud models), stored content is processed on your hardware; with a hosted provider it is sent to that provider.",
          "The agent plugins recall context before a prompt and capture every turn into memory, per the README.",
          "The Docker image binds to all interfaces and requires authentication. Optional encryption at rest does not cover separate vector databases or logs, according to the documentation. Stored memories can contain personal data that you are responsible for. This is not legal advice."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "Tool",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            Tool: "[Hindsight](/power-local-llm/hindsight-review)",
            Platforms: "Docker, Linux, Mac, Windows",
            "Price / license": "Free self-hosting / MIT",
            "Key difference": "Memory server that documents Ollama and llama.cpp"
          },
          {
            Tool: "[Cognee](/power-local-llm/cognee-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Knowledge-graph memory for agents"
          },
          {
            Tool: "[Basic Memory](/power-local-llm/basic-memory-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / AGPL-3.0",
            "Key difference": "Memory kept as Markdown files, used over MCP"
          }
        ],
        note: "Compare the storage model and licence of each."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is OpenViking free?",
            a: "The open-source code can be self-hosted without a licence key. Hosted and commercial editions are separate offers."
          },
          {
            q: "Is the licence plain AGPL?",
            a: "Not only: components differ, and the README adds restrictions. Ask a lawyer before you build a product on it. This is not legal advice."
          },
          {
            q: "Who develops it?",
            a: "The repository names the Viking team at ByteDance’s Volcengine."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OpenViking suits developers who want a structured, self-hosted context store for agents and have the RAM for two local models. If you only need simple memory, compare Hindsight or Basic Memory first."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[OpenViking README](https://github.com/volcengine/OpenViking#readme) — install routes, desktop app and server",
          "[Setup wizard source](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) — model presets",
          "[Issue 4879](https://github.com/volcengine/OpenViking/issues/4879) — user report on local models",
          "[Licensing document](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md) — licences by component",
          "[About us](https://github.com/volcengine/OpenViking/blob/main/docs/en/about-us.md) — maker",
          "[Release 0.6.0](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) — version and date",
          "[OpenViking website](https://openviking.ai) — official site",
          "[Self-hosting guide](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md) and [security guide](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md), read 1 January 2027",
          "[Desktop guide](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md), read 1 January 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Hindsight Review](/power-local-llm/hindsight-review) — memory server with local model options",
          "[Cognee Review](/power-local-llm/cognee-review) — knowledge-graph memory",
          "[Basic Memory Review](/power-local-llm/basic-memory-review) — Markdown memory over MCP",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "OpenViking Review: File-System Memory for AI Agents",
      description: "OpenViking gives AI agents one viking:// file system for memory, documents and skills, loads summaries first and can run on local Ollama models.",
      url: "https://www.promptquorum.com/power-local-llm/openviking-review",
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
      proficiencyLevel: "Intermediate",
      about: [
        {
          "@type": "SoftwareApplication",
          name: "OpenViking",
          operatingSystem: "macOS, Windows, Linux",
          softwareVersion: "0.6.0",
          url: "https://openviking.ai"
        },
        {
          "@type": "Thing",
          name: "Agent memory"
        },
        {
          "@type": "Thing",
          name: "Context database"
        },
        {
          "@type": "Thing",
          name: "Retrieval-augmented generation"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/openviking-review"
      },
      speakable: {
        "@type": "SpeakableSpecification",
        cssSelector: [
          ".article-intro",
          ".key-takeaways"
        ]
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
          name: "OpenViking Review",
          item: "https://www.promptquorum.com/power-local-llm/openviking-review"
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
    title: "OpenViking Review: Dateisystem-Gedächtnis für KI-Agenten",
    seoTitle: "OpenViking Review: Dateisystem-Gedächtnis für KI-Agenten",
    intro: "[OpenViking](https://openviking.ai) ist eine quelloffene Kontextdatenbank für KI-Agenten vom Viking-Team bei Volcengine von ByteDance. Erinnerungen, Dokumente und Skills liegen in einem virtuellen `viking://`-Dateisystem, das ein Agent auflisten, lesen und durchsuchen kann und das Sie selbst öffnen und bearbeiten können.",
    metaDescription: "OpenViking gibt KI-Agenten ein viking://-Dateisystem für Gedächtnis, Dokumente und Skills, lädt erst Zusammenfassungen und läuft auch mit Ollama.",
    twitterDescription: "OpenViking gibt KI-Agenten ein viking://-Dateisystem für Gedächtnis, Dokumente und Skills, lädt erst Zusammenfassungen und läuft auch mit Ollama.",
    audience: "Entwickler, die KI-Agenten betreiben und einen selbst gehosteten Speicher für Gedächtnis, Dokumente und Skills wollen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openviking ollama",
    targetKeywords: [
      "openviking ollama",
      "openviking selbst hosten",
      "openviking docker",
      "openviking lizenz",
      "openviking installieren",
      "openviking desktop",
      "openviking gedächtnis"
    ],
    current_models_mentioned: [
      "qwen3.5:4b",
      "qwen3-embedding:0.6b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenViking ist eine quelloffene Kontextdatenbank, die Gedächtnis, Dokumente und Skills eines KI-Agenten als durchsuchbares `viking://`-Dateisystem speichert und erst Zusammenfassungen, den Volltext nur bei Bedarf lädt.** **Es läuft mit Ollama und nutzt dann zwei Modelle: eines für Embeddings und ein Vision-Sprachmodell mit Tool-Aufrufen.**",
    quickAnswerTop: {
      de: {
        question: "Läuft OpenViking vollständig mit lokalen Modellen?",
        answer: "Ja. Der Einrichtungsassistent bietet für beide Rollen lokale Ollama-Modelle an, und der gespeicherte Kontext bleibt als `viking://`-Dateisystem einsehbar. Wie gut es funktioniert, hängt vom Modell ab; der Quelltext des Assistenten rät zu mindestens 4B Parametern.",
        bullets: [
          "Server für macOS, Windows, Linux oder Docker.",
          "Braucht ein Embedding- und ein Vision-Sprachmodell.",
          "Die kleinste Voreinstellung verlangt 8 GB RAM.",
          "Hauptlizenz: AGPL-3.0."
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
        label: "Vor der Installation von OpenViking",
        anchor: "before-you-install"
      },
      {
        label: "Was ist OpenViking?",
        anchor: "what-is-openviking"
      },
      {
        label: "Bezug und Installation",
        anchor: "get-it"
      },
      {
        label: "Hardware-Anforderungen",
        anchor: "hardware-requirements"
      },
      {
        label: "OpenViking einrichten",
        anchor: "setup"
      },
      {
        label: "Betrieb mit lokalen Modellen",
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
            text: "OpenViking ist eine quelloffene Kontextdatenbank, die KI-Agenten einen Ort für Gedächtnis, Dokumente und Skills gibt."
          },
          {
            type: "plain-terms",
            text: "Sie sortiert, was Ihr Agent liest und lernt, in Ordner, damit er nachschlagen kann, statt bei null zu beginnen."
          }
        ],
        items: [
          "Pflege: Version 0.6.0 wurde am 24. Dezember 2026 [veröffentlicht](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0), und das Repository hatte Commits am 1. Januar 2027.",
          "Lokale Modelle sind über Ollama möglich.",
          "Zwei Modelle sind nötig, und die Größe zählt.",
          "AGPL-3.0 für den Server; manche Teile stehen unter Apache-2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum hat OpenViking nicht praktisch getestet. Diese Rezension stützt sich auf Repository, Dokumentation und Quellcode."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von OpenViking",
        content: "**Prüfen Sie zuerst vier Punkte.**",
        items: [
          "**Modelle:** Der [Einrichtungsassistent](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) nennt `qwen3.5:4b` (etwa 3,4 GB, 8 GB RAM) mit `qwen3-embedding:0.6b` als kleinste Voreinstellung.",
          "**Desktop-App:** Sie enthält keinen Server; Sie brauchen einen gehosteten oder selbst betriebenen.",
          "**Schlüssel:** Der an Agenten übertragene API-Schlüssel liegt laut README als Klartext-JSON in `~/.openviking/ovcli.conf`.",
          "**Lizenz:** Lesen Sie [LICENSING.md](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md); die README nennt weitere Bedingungen zum Umschreiben und Neuveröffentlichen."
        ]
      },
      overview: {
        id: "what-is-openviking",
        title: "Was ist OpenViking?",
        content: [
          "**OpenViking stellt Kontext als `viking://`-Dateisystem in drei Detailstufen bereit: Der Agent lädt erst Zusammenfassungen und den Volltext nur bei Bedarf.**",
          "Eine [offene Meldung](https://github.com/volcengine/OpenViking/issues/4879) eines Nutzers der Version 0.4.19 berichtet, dass lokale Qwen2.5-Modelle keine Erinnerungen erzeugten; ein Mitwirkender antwortete, dieses Modell eigne sich dafür nicht. Die Meldung betrifft Version 0.4.19."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezug und Installation",
        content: [
          "**Installieren Sie den Server mit Python-Werkzeugen oder Docker.**"
        ],
        columns: [
          "Weg",
          "So geht es"
        ],
        rows: [
          {
            Weg: "Website",
            "So geht es": "[openviking.ai](https://openviking.ai)"
          },
          {
            Weg: "Python",
            "So geht es": "`uv tool install openviking --upgrade`, danach `openviking-server init`"
          },
          {
            Weg: "Docker",
            "So geht es": "`ghcr.io/volcengine/openviking:latest`, Port 1933"
          },
          {
            Weg: "Desktop-App",
            "So geht es": "[Desktop-Anleitung mit Downloads](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md) für macOS, Windows, Linux"
          },
          {
            Weg: "Agenten-Plugins",
            "So geht es": "[Installer im README](https://github.com/volcengine/OpenViking#use-it-with-your-agent); braucht Node.js 18+ (22+ unter Windows)"
          },
          {
            Weg: "Quellcode",
            "So geht es": "[github.com/volcengine/OpenViking](https://github.com/volcengine/OpenViking), AGPL-3.0"
          }
        ],
        note: "Die quelloffene Version braucht keinen Aktivierungsschlüssel. Volcengine bietet zudem einen gehosteten Dienst und eine kommerzielle selbst verwaltete Ausgabe an."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Hardware-Anforderungen",
        content: [
          "**Das kleinste lokale Preset verlangt laut [Einrichtungsassistent](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) 8 GB RAM.**"
        ],
        items: [
          "Bis 16 GB RAM: `qwen3-embedding:0.6b` mit `qwen3.5:4b`.",
          "16 bis 32 GB: `qwen3-embedding:8b` mit `qwen3.5:9b`.",
          "32 bis 64 GB: `qwen3-embedding:8b` mit `gemma4:e4b`.",
          "Über 64 GB: `qwen3-embedding:8b` mit `qwen3.6:27b`.",
          "Bei einem gehosteten Modellanbieter laufen keine lokalen Modelle; für den Server selbst nennen die Quellen kein Minimum."
        ]
      },
      setup: {
        id: "setup",
        title: "OpenViking einrichten",
        content: [
          "**Der README-Weg sind zwei Befehle, danach verbinden Sie Ihren Agenten.**"
        ],
        numberedItems: [
          "`uv` und Python 3.10 oder neuer installieren.",
          "`uv tool install openviking --upgrade` ausführen.",
          "`openviking-server init` starten und einen Modellanbieter wählen; für lokale Modelle Ollama.",
          "Mit `openviking-server doctor` Konfiguration und Modellzugriff prüfen.",
          "`openviking-server` starten und das Terminal offen lassen; er lauscht auf Port 1933.",
          "Den Coding-Agenten mit dem [Installer](https://github.com/volcengine/OpenViking#use-it-with-your-agent) verbinden, mit einem Benutzerschlüssel statt dem Root-Schlüssel."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Betrieb mit lokalen Modellen",
        content: [
          "**Beide Modellrollen können auf Ollama zeigen.**"
        ],
        items: [
          "Ein Embedding-Modell und ein Vision-Sprachmodell mit Tool-Aufrufen wählen.",
          "Mit Testgesprächen prüfen, ob wirklich Erinnerungen entstehen, bevor Sie sich darauf verlassen.",
          "Laut Quelltext des Assistenten kopieren Modelle unter 4B die Beispiele aus dem Prompt in erfundene Erinnerungen.",
          "Stattdessen sind Anbieter wie OpenAI möglich; dann gehen Inhalte an diesen Anbieter."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Repository importieren.** `ov add-resource https://github.com/volcengine/OpenViking`, dann mit `ov task status` prüfen.",
          "**Kontext ansehen.** `ov ls viking://resources/` und `ov tree` zeigen, was gespeichert ist.",
          "**Durchsuchen.** `ov find \"what is openviking\"` liefert passenden Kontext mit URIs zum Öffnen.",
          "**Agentengedächtnis.** Dem verbundenen Agenten eine Vorliebe nennen und etwas später in einer neuen Sitzung danach fragen."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Ein sehr kleines Modell wählen.** `qwen3.5:4b` ist das kleinste Vision-Sprachmodell, das der Assistent empfiehlt.",
          "**Den Root-Schlüssel im Client verwenden.** Laut README kann er keine Erinnerungen lesen oder schreiben.",
          "**Sofort eine Erinnerung erwarten.** Erinnerungen werden im Hintergrund verarbeitet.",
          "**Annehmen, die Verschlüsselung decke alte oder alle Daten ab.** Sie schützt laut [Sicherheitsanleitung](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md) nur neue Schreibvorgänge, nicht separate Vektordatenbanken oder Logs.",
          "**Den Server ohne Authentifizierung ins Netz stellen.** Erst einrichten, wie die [Self-Hosting-Anleitung](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md) beschreibt."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Der Server lauscht standardmäßig nur auf dem eigenen Rechner (`127.0.0.1:1933`).** Mit lokal laufenden Modellen (nicht Ollama-Cloud-Modellen) werden Inhalte auf Ihrer Hardware verarbeitet; bei einem gehosteten Anbieter gehen sie dorthin.",
          "Laut README rufen die Agenten-Plugins vor jedem Prompt Kontext ab und erfassen jeden Gesprächsschritt im Gedächtnis.",
          "Das Docker-Image bindet an alle Schnittstellen und verlangt Authentifizierung. Die optionale Verschlüsselung gespeicherter Daten deckt laut Dokumentation separate Vektordatenbanken und Protokolle nicht ab. Erinnerungen können personenbezogene Daten enthalten, für die Sie verantwortlich sind. Dies ist keine Rechtsberatung."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: [
          "Tool",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            Tool: "[Hindsight](/de/power-local-llm/hindsight-review)",
            Plattformen: "Docker, Linux, Mac, Windows",
            "Preis / Lizenz": "Kostenlos selbst hosten / MIT",
            "Wichtigster Unterschied": "Gedächtnisserver mit dokumentiertem Ollama und llama.cpp"
          },
          {
            Tool: "[Cognee](/de/power-local-llm/cognee-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Wissensgraph-Gedächtnis für Agenten"
          },
          {
            Tool: "[Basic Memory](/de/power-local-llm/basic-memory-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / AGPL-3.0",
            "Wichtigster Unterschied": "Gedächtnis als Markdown-Dateien, Zugriff über MCP"
          }
        ],
        note: "Vergleichen Sie Speichermodell und Lizenz."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist OpenViking kostenlos?",
            a: "Der quelloffene Code lässt sich ohne Lizenzschlüssel selbst betreiben. Gehostete und kommerzielle Ausgaben sind eigene Angebote."
          },
          {
            q: "Ist die Lizenz reine AGPL?",
            a: "Nicht nur: Die Teile unterscheiden sich, und die README ergänzt Einschränkungen. Fragen Sie vor einem Produkt eine Anwältin oder einen Anwalt. Dies ist keine Rechtsberatung."
          },
          {
            q: "Wer entwickelt es?",
            a: "Das Repository nennt das Viking-Team bei Volcengine von ByteDance."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "OpenViking passt zu Entwicklern, die einen strukturierten, selbst gehosteten Kontextspeicher für Agenten wollen und RAM für zwei lokale Modelle haben. Wer nur einfaches Gedächtnis braucht, vergleicht zuerst Hindsight oder Basic Memory."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README von OpenViking](https://github.com/volcengine/OpenViking#readme) — Installation, Desktop-App und Server",
          "[Quellcode des Assistenten](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) — Modellvoreinstellungen",
          "[Meldung 4879](https://github.com/volcengine/OpenViking/issues/4879) — Nutzerbericht zu lokalen Modellen",
          "[Lizenzdokument](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md) — Lizenzen je Komponente",
          "[Über uns](https://github.com/volcengine/OpenViking/blob/main/docs/en/about-us.md) — Hersteller",
          "[Release 0.6.0](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) — Version und Datum",
          "[Website von OpenViking](https://openviking.ai) — offizielle Website",
          "[Self-Hosting-Anleitung](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md) und [Sicherheitsanleitung](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md), gelesen am 1. Januar 2027",
          "[Desktop-Anleitung](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md), gelesen am 1. Januar 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Hindsight Review](/de/power-local-llm/hindsight-review) — Gedächtnisserver mit lokalen Modellen",
          "[Cognee Review](/de/power-local-llm/cognee-review) — Wissensgraph-Gedächtnis",
          "[Basic Memory Review](/de/power-local-llm/basic-memory-review) — Markdown-Gedächtnis über MCP",
          "[Verzeichnis für lokale KI-Software](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge"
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
    title: "Avis OpenViking : mémoire en fichiers pour agents IA",
    seoTitle: "Avis OpenViking : mémoire en fichiers pour agents IA",
    intro: "[OpenViking](https://openviking.ai) est une base de contexte open source pour agents IA de l’équipe Viking chez Volcengine, de ByteDance. Souvenirs, documents et compétences vivent dans un système de fichiers virtuel `viking://` que l’agent peut lister, lire et interroger, et que vous pouvez ouvrir et modifier.",
    metaDescription: "OpenViking donne aux agents IA un système de fichiers viking:// pour mémoire, documents et compétences, lit d’abord les résumés et gère Ollama.",
    twitterDescription: "OpenViking donne aux agents IA un système de fichiers viking:// pour mémoire, documents et compétences, lit d’abord les résumés et gère Ollama.",
    audience: "Les développeurs qui font tourner des agents IA et veulent un stockage auto-hébergé pour mémoire, documents et compétences.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openviking ollama",
    targetKeywords: [
      "openviking ollama",
      "openviking auto-hébergé",
      "openviking docker",
      "openviking licence",
      "installer openviking",
      "openviking bureau",
      "openviking mémoire"
    ],
    current_models_mentioned: [
      "qwen3.5:4b",
      "qwen3-embedding:0.6b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenViking est une base de contexte open source qui stocke la mémoire, les documents et les compétences d’un agent IA dans un système de fichiers `viking://` consultable, en chargeant d’abord les résumés puis le texte complet au besoin.** **Il fonctionne avec Ollama avec deux modèles : un d’embedding et un vision-langage capable d’appeler des outils.**",
    quickAnswerTop: {
      fr: {
        question: "OpenViking peut-il fonctionner entièrement avec des modèles locaux ?",
        answer: "Oui. L’assistant d’installation propose des modèles Ollama locaux pour les deux rôles, et le contexte stocké reste consultable comme un système de fichiers `viking://`. Le résultat dépend du modèle ; le code de l’assistant conseille au moins 4B de paramètres.",
        bullets: [
          "Serveur pour macOS, Windows, Linux ou Docker.",
          "Demande un modèle d’embedding et un modèle vision-langage.",
          "Le plus petit préréglage exige 8 Go de RAM.",
          "Licence principale : AGPL-3.0."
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
        label: "Avant d’installer OpenViking",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que OpenViking ?",
        anchor: "what-is-openviking"
      },
      {
        label: "Obtenir l’outil",
        anchor: "get-it"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware-requirements"
      },
      {
        label: "Installer OpenViking",
        anchor: "setup"
      },
      {
        label: "Utilisation avec des modèles locaux",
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
            text: "OpenViking est une base de contexte open source qui réunit mémoire, documents et compétences pour les agents IA."
          },
          {
            type: "plain-terms",
            text: "Il classe dans des dossiers ce que votre agent lit et apprend, pour qu’il puisse le retrouver au lieu de repartir de zéro."
          }
        ],
        items: [
          "Maintenance : la version 0.6.0 a été [publiée](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) le 24 décembre 2026, et le dépôt a reçu des commits le 1er janvier 2027.",
          "Les modèles locaux passent par Ollama.",
          "Deux modèles sont requis et leur taille compte.",
          "AGPL-3.0 pour le serveur ; certains composants sont sous Apache-2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum n’a pas essayé OpenViking en main propre. Cet avis s’appuie sur le dépôt, la documentation et le code source."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer OpenViking",
        content: "**Vérifiez d’abord quatre points.**",
        items: [
          "**Modèles :** l’[assistant de configuration](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) cite `qwen3.5:4b` (environ 3,4 Go, 8 Go de RAM) avec `qwen3-embedding:0.6b` comme plus petit préréglage.",
          "**Application de bureau :** elle ne contient pas de serveur ; il en faut un, hébergé ou auto-hébergé.",
          "**Clés :** la clé API transmise aux agents est stockée, selon le README, en JSON en clair dans `~/.openviking/ovcli.conf`.",
          "**Licence :** lisez [LICENSING.md](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md) ; le README ajoute des conditions sur la réécriture et la republication."
        ]
      },
      overview: {
        id: "what-is-openviking",
        title: "Qu’est-ce que OpenViking ?",
        content: [
          "**OpenViking expose le contexte comme un système de fichiers `viking://` à trois niveaux de détail : l’agent charge d’abord les résumés, puis le texte complet au besoin.**",
          "Un [ticket ouvert](https://github.com/volcengine/OpenViking/issues/4879) d’un utilisateur de la version 0.4.19 signale que des modèles Qwen2.5 locaux n’ont produit aucun souvenir ; un collaborateur a répondu que ce modèle ne convient pas. Le signalement concerne la version 0.4.19."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir l’outil",
        content: [
          "**Installez le serveur avec les outils Python ou avec Docker.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Site web",
            "Comment l’obtenir": "[openviking.ai](https://openviking.ai)"
          },
          {
            Option: "Python",
            "Comment l’obtenir": "`uv tool install openviking --upgrade`, puis `openviking-server init`"
          },
          {
            Option: "Docker",
            "Comment l’obtenir": "`ghcr.io/volcengine/openviking:latest`, port 1933"
          },
          {
            Option: "Application de bureau",
            "Comment l’obtenir": "[Guide bureau avec téléchargements](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md) pour macOS, Windows, Linux"
          },
          {
            Option: "Plugins d’agents",
            "Comment l’obtenir": "[Installeur dans le README](https://github.com/volcengine/OpenViking#use-it-with-your-agent) ; Node.js 18+ requis (22+ sous Windows)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/volcengine/OpenViking](https://github.com/volcengine/OpenViking), AGPL-3.0"
          }
        ],
        note: "La version open source ne demande pas de clé d’activation. Volcengine propose aussi un service hébergé et une édition commerciale autogérée."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Configuration matérielle",
        content: [
          "**Le plus petit préréglage local demande 8 Go de RAM, selon l’[assistant d’installation](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py).**"
        ],
        items: [
          "Jusqu’à 16 Go de RAM : `qwen3-embedding:0.6b` avec `qwen3.5:4b`.",
          "De 16 à 32 Go : `qwen3-embedding:8b` avec `qwen3.5:9b`.",
          "De 32 à 64 Go : `qwen3-embedding:8b` avec `gemma4:e4b`.",
          "Au-delà de 64 Go : `qwen3-embedding:8b` avec `qwen3.6:27b`.",
          "Avec un fournisseur hébergé, aucun modèle local ne tourne ; les sources n’indiquent pas de minimum pour le serveur."
        ]
      },
      setup: {
        id: "setup",
        title: "Installer OpenViking",
        content: [
          "**La voie du README tient en deux commandes, puis vous connectez votre agent.**"
        ],
        numberedItems: [
          "Installez `uv` et Python 3.10 ou plus.",
          "Lancez `uv tool install openviking --upgrade`.",
          "Lancez `openviking-server init` et choisissez un fournisseur de modèles ; Ollama pour du local.",
          "Vérifiez la configuration et l’accès aux modèles avec `openviking-server doctor`.",
          "Démarrez `openviking-server` et laissez le terminal ouvert ; il écoute sur le port 1933.",
          "Connectez votre agent de code avec l’[installeur](https://github.com/volcengine/OpenViking#use-it-with-your-agent), avec une clé utilisateur et non la clé root."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Utilisation avec des modèles locaux",
        content: [
          "**Les deux rôles de modèle peuvent pointer vers Ollama.**"
        ],
        items: [
          "Choisissez un modèle d’embedding et un modèle vision-langage capable d’appeler des outils.",
          "Vérifiez avec des conversations d’essai que des souvenirs sont bien créés avant de vous y fier.",
          "Selon le code de l’assistant, les modèles de moins de 4B recopient les exemples du prompt dans des souvenirs inventés.",
          "Des fournisseurs comme OpenAI sont possibles ; le contenu leur est alors envoyé."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Importer un dépôt.** `ov add-resource https://github.com/volcengine/OpenViking`, puis suivez avec `ov task status`.",
          "**Parcourir le contexte.** `ov ls viking://resources/` et `ov tree` montrent ce qui est stocké.",
          "**Rechercher.** `ov find \"what is openviking\"` renvoie le contexte pertinent avec des URI à ouvrir.",
          "**Mémoire d’agent.** Donnez une préférence à l’agent connecté puis demandez-la un peu plus tard dans une nouvelle session."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Choisir un très petit modèle.** `qwen3.5:4b` est le plus petit modèle vision-langage que l’assistant recommande.",
          "**Utiliser la clé root dans un client.** Selon le README, elle ne peut ni lire ni écrire des souvenirs.",
          "**Attendre un souvenir immédiat.** Les souvenirs sont traités en arrière-plan.",
          "**Croire que le chiffrement couvre les anciennes données ou tout.** Selon le [guide de sécurité](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md), il protège les nouvelles écritures, pas les bases vectorielles séparées ni les journaux.",
          "**Ouvrir le serveur au réseau sans authentification.** Configurez-la d’abord, comme l’explique le [guide d’auto-hébergement](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Par défaut, le serveur n’écoute que sur votre machine (`127.0.0.1:1933`).** Avec des modèles exécutés localement (hors modèles cloud d’Ollama), le contenu est traité sur votre matériel ; avec un fournisseur hébergé, il lui est envoyé.",
          "Selon le README, les plugins d’agents rappellent du contexte avant chaque prompt et enregistrent chaque échange en mémoire.",
          "L’image Docker écoute sur toutes les interfaces et exige une authentification. D’après la documentation, le chiffrement au repos, facultatif, ne couvre ni les bases vectorielles séparées ni les journaux. Les souvenirs peuvent contenir des données personnelles dont vous êtes responsable. Ceci n’est pas un conseil juridique."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Outil",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Outil: "[Hindsight](/fr/power-local-llm/hindsight-review)",
            Plateformes: "Docker, Linux, Mac, Windows",
            "Prix / licence": "Auto-hébergement gratuit / MIT",
            "Différence principale": "Serveur de mémoire documentant Ollama et llama.cpp"
          },
          {
            Outil: "[Cognee](/fr/power-local-llm/cognee-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Mémoire en graphe de connaissances pour agents"
          },
          {
            Outil: "[Basic Memory](/fr/power-local-llm/basic-memory-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / AGPL-3.0",
            "Différence principale": "Mémoire en fichiers Markdown, utilisée via MCP"
          }
        ],
        note: "Comparez le mode de stockage et la licence."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "OpenViking est-il gratuit ?",
            a: "Le code open source s’auto-héberge sans clé de licence. Les éditions hébergée et commerciale sont des offres distinctes."
          },
          {
            q: "La licence est-elle une simple AGPL ?",
            a: "Pas seulement : les composants diffèrent et le README ajoute des restrictions. Consultez un juriste avant d’en faire un produit. Ceci n’est pas un conseil juridique."
          },
          {
            q: "Qui le développe ?",
            a: "Le dépôt désigne l’équipe Viking chez Volcengine, de ByteDance."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "OpenViking convient aux développeurs qui veulent un stockage de contexte structuré et auto-hébergé pour leurs agents et disposent de la RAM pour deux modèles locaux. Pour une mémoire simple, comparez d’abord Hindsight ou Basic Memory."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README d’OpenViking](https://github.com/volcengine/OpenViking#readme) — installation, application et serveur",
          "[Code de l’assistant](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) — préréglages de modèles",
          "[Ticket 4879](https://github.com/volcengine/OpenViking/issues/4879) — témoignage sur les modèles locaux",
          "[Document de licences](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md) — licences par composant",
          "[À propos](https://github.com/volcengine/OpenViking/blob/main/docs/en/about-us.md) — éditeur",
          "[Version 0.6.0](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) — numéro et date",
          "[Site d’OpenViking](https://openviking.ai) — site officiel",
          "[Guide d’auto-hébergement](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md) et [guide de sécurité](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md), lus le 1er janvier 2027",
          "[Guide bureau](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md), lu le 1er janvier 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Hindsight Review](/fr/power-local-llm/hindsight-review) — serveur de mémoire avec modèles locaux",
          "[Cognee Review](/fr/power-local-llm/cognee-review) — mémoire en graphe de connaissances",
          "[Basic Memory Review](/fr/power-local-llm/basic-memory-review) — mémoire Markdown via MCP",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale"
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
    title: "OpenViking Reseña: memoria en archivos para agentes de IA",
    seoTitle: "OpenViking Reseña: memoria en archivos para agentes de IA",
    intro: "[OpenViking](https://openviking.ai) es una base de contexto de código abierto para agentes de IA del equipo Viking de Volcengine, de ByteDance. Recuerdos, documentos y habilidades viven en un sistema de archivos virtual `viking://` que el agente puede listar, leer y consultar, y que tú puedes abrir y editar.",
    metaDescription: "OpenViking da a los agentes de IA un sistema de archivos viking:// para memoria, documentos y habilidades, carga antes resúmenes y usa Ollama.",
    twitterDescription: "OpenViking da a los agentes de IA un sistema de archivos viking:// para memoria, documentos y habilidades, carga antes resúmenes y usa Ollama.",
    audience: "Desarrolladores que usan agentes de IA y quieren un almacén autoalojado para memoria, documentos y habilidades.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openviking ollama",
    targetKeywords: [
      "openviking ollama",
      "openviking autoalojado",
      "openviking docker",
      "openviking licencia",
      "instalar openviking",
      "openviking escritorio",
      "openviking memoria"
    ],
    current_models_mentioned: [
      "qwen3.5:4b",
      "qwen3-embedding:0.6b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenViking es una base de contexto de código abierto que guarda la memoria, los documentos y las habilidades de un agente de IA como un sistema de archivos `viking://` explorable, y carga primero resúmenes y el texto completo solo si hace falta.** **Funciona con Ollama usando dos modelos: uno de embeddings y otro de visión y lenguaje con llamada a herramientas.**",
    quickAnswerTop: {
      es: {
        question: "¿Puede OpenViking funcionar solo con modelos locales?",
        answer: "Sí. El asistente de configuración ofrece modelos locales de Ollama para ambos papeles, y el contexto guardado sigue visible como sistema de archivos `viking://`. El resultado depende del modelo; el código del asistente aconseja al menos 4B parámetros.",
        bullets: [
          "Servidor para macOS, Windows, Linux o Docker.",
          "Necesita un modelo de embeddings y uno de visión y lenguaje.",
          "El ajuste más pequeño pide 8 GB de RAM.",
          "Licencia principal: AGPL-3.0."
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
        label: "Antes de instalar OpenViking",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es OpenViking?",
        anchor: "what-is-openviking"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Cómo configurar OpenViking",
        anchor: "setup"
      },
      {
        label: "Uso con modelos locales",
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
            text: "OpenViking es una base de contexto de código abierto que reúne memoria, documentos y habilidades para agentes de IA."
          },
          {
            type: "plain-terms",
            text: "Archiva en carpetas lo que tu agente lee y aprende, para que lo consulte en lugar de empezar de cero."
          }
        ],
        items: [
          "Mantenimiento: la versión 0.6.0 se [publicó](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) el 24 de diciembre de 2026 y el repositorio tuvo commits el 1 de enero de 2027.",
          "Los modelos locales se usan mediante Ollama.",
          "Se requieren dos modelos y el tamaño importa.",
          "AGPL-3.0 para el servidor; algunos componentes son Apache-2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no ha probado OpenViking de primera mano. Esta reseña se basa en el repositorio, la documentación y el código fuente."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar OpenViking",
        content: "**Comprueba primero cuatro puntos.**",
        items: [
          "**Modelos:** el [asistente de configuración](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) indica `qwen3.5:4b` (unos 3,4 GB, 8 GB de RAM) con `qwen3-embedding:0.6b` como ajuste más pequeño.",
          "**Aplicación de escritorio:** no incluye servidor; necesitas uno alojado o propio.",
          "**Claves:** la clave de API sincronizada con los agentes se guarda, según el README, como JSON sin cifrar en `~/.openviking/ovcli.conf`.",
          "**Licencia:** lee [LICENSING.md](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md); el README añade condiciones sobre reescritura y republicación."
        ]
      },
      overview: {
        id: "what-is-openviking",
        title: "¿Qué es OpenViking?",
        content: [
          "**OpenViking expone el contexto como un sistema de archivos `viking://` con tres niveles de detalle: el agente carga primero resúmenes y el texto completo solo si hace falta.**",
          "Una [incidencia abierta](https://github.com/volcengine/OpenViking/issues/4879) de un usuario de la versión 0.4.19 indica que modelos Qwen2.5 locales no generaron recuerdos; un colaborador respondió que ese modelo no sirve para la tarea. El informe se refiere a la versión 0.4.19."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Instala el servidor con herramientas de Python o con Docker.**"
        ],
        columns: [
          "Opción",
          "Cómo se obtiene"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            "Cómo se obtiene": "[openviking.ai](https://openviking.ai)"
          },
          {
            "Opción": "Python",
            "Cómo se obtiene": "`uv tool install openviking --upgrade` y después `openviking-server init`"
          },
          {
            "Opción": "Docker",
            "Cómo se obtiene": "`ghcr.io/volcengine/openviking:latest`, puerto 1933"
          },
          {
            "Opción": "App de escritorio",
            "Cómo se obtiene": "[Guía de escritorio con descargas](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md) para macOS, Windows, Linux"
          },
          {
            "Opción": "Plugins de agentes",
            "Cómo se obtiene": "[Instalador en el README](https://github.com/volcengine/OpenViking#use-it-with-your-agent); requiere Node.js 18+ (22+ en Windows)"
          },
          {
            "Opción": "Código fuente",
            "Cómo se obtiene": "[github.com/volcengine/OpenViking](https://github.com/volcengine/OpenViking), AGPL-3.0"
          }
        ],
        note: "La versión de código abierto no requiere clave de activación. Volcengine ofrece además un servicio alojado y una edición comercial autogestionada."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**El preset local más pequeño pide 8 GB de RAM, según el [asistente de configuración](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py).**"
        ],
        items: [
          "Hasta 16 GB de RAM: `qwen3-embedding:0.6b` con `qwen3.5:4b`.",
          "De 16 a 32 GB: `qwen3-embedding:8b` con `qwen3.5:9b`.",
          "De 32 a 64 GB: `qwen3-embedding:8b` con `gemma4:e4b`.",
          "Más de 64 GB: `qwen3-embedding:8b` con `qwen3.6:27b`.",
          "Con un proveedor alojado no ejecutas modelos locales; las fuentes no indican un mínimo para el servidor."
        ]
      },
      setup: {
        id: "setup",
        title: "Cómo configurar OpenViking",
        content: [
          "**La vía del README son dos comandos; después conectas tu agente.**"
        ],
        numberedItems: [
          "Instala `uv` y Python 3.10 o posterior.",
          "Ejecuta `uv tool install openviking --upgrade`.",
          "Ejecuta `openviking-server init` y elige un proveedor de modelos; Ollama para local.",
          "Comprueba la configuración y el acceso a los modelos con `openviking-server doctor`.",
          "Arranca `openviking-server` y deja la terminal abierta; escucha en el puerto 1933.",
          "Conecta tu agente de código con el [instalador](https://github.com/volcengine/OpenViking#use-it-with-your-agent), usando una clave de usuario y no la clave root."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Uso con modelos locales",
        content: [
          "**Las dos funciones de modelo pueden apuntar a Ollama.**"
        ],
        items: [
          "Elige un modelo de embeddings y uno de visión y lenguaje con llamada a herramientas.",
          "Comprueba con conversaciones de prueba que se crean recuerdos antes de confiar en ellos.",
          "Según el código del asistente, los modelos de menos de 4B copian los ejemplos del prompt en recuerdos inventados.",
          "Se pueden usar proveedores como OpenAI; entonces el contenido va a ese proveedor."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Importar un repositorio.** `ov add-resource https://github.com/volcengine/OpenViking` y compruébalo con `ov task status`.",
          "**Explorar el contexto.** `ov ls viking://resources/` y `ov tree` muestran lo guardado.",
          "**Buscar.** `ov find \"what is openviking\"` devuelve contexto relevante con URIs que puedes abrir.",
          "**Memoria del agente.** Dile una preferencia al agente conectado y pregúntala un poco después en una sesión nueva."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        items: [
          "**Elegir un modelo muy pequeño.** `qwen3.5:4b` es el modelo de visión y lenguaje más pequeño que recomienda el asistente.",
          "**Usar la clave root en un cliente.** Según el README, no puede leer ni escribir recuerdos.",
          "**Esperar un recuerdo al instante.** Los recuerdos se procesan en segundo plano.",
          "**Suponer que el cifrado cubre datos antiguos o todo.** Según la [guía de seguridad](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md), protege solo escrituras nuevas, no bases vectoriales separadas ni registros.",
          "**Abrir el servidor a la red sin autenticación.** Configúrala antes, como explica la [guía de autoalojamiento](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Por defecto, el servidor solo escucha en tu equipo (`127.0.0.1:1933`).** Con modelos ejecutados en local (no los modelos en la nube de Ollama) el contenido se procesa en tu hardware; con un proveedor alojado se envía a él.",
          "Según el README, los plugins de agentes recuperan contexto antes de cada prompt y guardan cada turno en la memoria.",
          "La imagen de Docker escucha en todas las interfaces y exige autenticación. Según la documentación, el cifrado en reposo, opcional, no cubre bases vectoriales separadas ni registros. Los recuerdos pueden contener datos personales de los que respondes. Esto no es asesoramiento legal."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Herramienta",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            Herramienta: "[Hindsight](/es/power-local-llm/hindsight-review)",
            Plataformas: "Docker, Linux, Mac, Windows",
            "Precio / licencia": "Autoalojamiento gratis / MIT",
            "Diferencia principal": "Servidor de memoria que documenta Ollama y llama.cpp"
          },
          {
            Herramienta: "[Cognee](/es/power-local-llm/cognee-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Memoria en grafo de conocimiento para agentes"
          },
          {
            Herramienta: "[Basic Memory](/es/power-local-llm/basic-memory-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / AGPL-3.0",
            "Diferencia principal": "Memoria en archivos Markdown, usada vía MCP"
          }
        ],
        note: "Compara el modo de almacenamiento y la licencia."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿OpenViking es gratis?",
            a: "El código abierto se puede autoalojar sin clave de licencia. Las ediciones alojada y comercial son ofertas aparte."
          },
          {
            q: "¿La licencia es solo AGPL?",
            a: "No solo: los componentes varían y el README añade restricciones. Consulta a un abogado antes de crear un producto. Esto no es asesoramiento legal."
          },
          {
            q: "¿Quién lo desarrolla?",
            a: "El repositorio nombra al equipo Viking de Volcengine, de ByteDance."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "OpenViking encaja con desarrolladores que quieren un almacén de contexto estructurado y propio para agentes y tienen RAM para dos modelos locales. Si solo necesitas memoria sencilla, compara antes Hindsight o Basic Memory."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README de OpenViking](https://github.com/volcengine/OpenViking#readme) — instalación, aplicación y servidor",
          "[Código del asistente](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) — ajustes de modelos",
          "[Incidencia 4879](https://github.com/volcengine/OpenViking/issues/4879) — informe sobre modelos locales",
          "[Documento de licencias](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md) — licencias por componente",
          "[Quiénes somos](https://github.com/volcengine/OpenViking/blob/main/docs/en/about-us.md) — fabricante",
          "[Versión 0.6.0](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) — número y fecha",
          "[Sitio de OpenViking](https://openviking.ai) — sitio oficial",
          "[Guía de autoalojamiento](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md) y [guía de seguridad](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md), leídas el 1 de enero de 2027",
          "[Guía de escritorio](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md), leída el 1 de enero de 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Hindsight Review](/es/power-local-llm/hindsight-review) — servidor de memoria con modelos locales",
          "[Cognee Review](/es/power-local-llm/cognee-review) — memoria en grafo de conocimiento",
          "[Basic Memory Review](/es/power-local-llm/basic-memory-review) — memoria en Markdown vía MCP",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local"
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
    title: "OpenViking Análise: memória em arquivos para agentes de IA",
    seoTitle: "OpenViking Análise: memória em arquivos para agentes de IA",
    intro: "O [OpenViking](https://openviking.ai) é um banco de contexto de código aberto para agentes de IA da equipe Viking da Volcengine, da ByteDance. Memórias, documentos e habilidades ficam em um sistema de arquivos virtual `viking://` que o agente pode listar, ler e consultar, e que você pode abrir e editar.",
    metaDescription: "O OpenViking dá a agentes de IA um sistema de arquivos viking:// para memória, documentos e habilidades, lê resumos primeiro e usa Ollama.",
    twitterDescription: "O OpenViking dá a agentes de IA um sistema de arquivos viking:// para memória, documentos e habilidades, lê resumos primeiro e usa Ollama.",
    audience: "Desenvolvedores que rodam agentes de IA e querem um armazenamento próprio para memória, documentos e habilidades.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openviking ollama",
    targetKeywords: [
      "openviking ollama",
      "openviking auto-hospedado",
      "openviking docker",
      "openviking licença",
      "instalar openviking",
      "openviking desktop",
      "openviking memória"
    ],
    current_models_mentioned: [
      "qwen3.5:4b",
      "qwen3-embedding:0.6b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O OpenViking é um banco de contexto de código aberto que guarda memória, documentos e habilidades de um agente de IA como um sistema de arquivos `viking://` navegável, carregando resumos primeiro e o texto completo só quando preciso.** **Ele roda com Ollama usando dois modelos: um de embeddings e um de visão e linguagem com chamada de ferramentas.**",
    quickAnswerTop: {
      pt: {
        question: "O OpenViking funciona só com modelos locais?",
        answer: "Sim. O assistente de configuração oferece modelos locais do Ollama para os dois papéis, e o contexto guardado continua navegável como sistema de arquivos `viking://`. O resultado depende do modelo; o código do assistente aconselha pelo menos 4B parâmetros.",
        bullets: [
          "Servidor para macOS, Windows, Linux ou Docker.",
          "Exige um modelo de embeddings e um de visão e linguagem.",
          "A menor predefinição pede 8 GB de RAM.",
          "Licença principal: AGPL-3.0."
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
        label: "Antes de instalar o OpenViking",
        anchor: "before-you-install"
      },
      {
        label: "O que é o OpenViking?",
        anchor: "what-is-openviking"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware-requirements"
      },
      {
        label: "Como configurar o OpenViking",
        anchor: "setup"
      },
      {
        label: "Uso com modelos locais",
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
            text: "O OpenViking é um banco de contexto de código aberto que reúne memória, documentos e habilidades para agentes de IA."
          },
          {
            type: "plain-terms",
            text: "Ele arquiva em pastas o que o agente lê e aprende, para que consulte em vez de começar do zero."
          }
        ],
        items: [
          "Manutenção: a versão 0.6.0 foi [publicada](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) em 24 de dezembro de 2026 e o repositório teve commits em 1º de janeiro de 2027.",
          "Modelos locais funcionam pelo Ollama.",
          "São exigidos dois modelos, e o tamanho importa.",
          "AGPL-3.0 para o servidor; alguns componentes são Apache-2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "A PromptQuorum não fez teste prático do OpenViking. Esta análise se baseia no repositório, na documentação e no código-fonte."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o OpenViking",
        content: "**Confira primeiro quatro pontos.**",
        items: [
          "**Modelos:** o [assistente de configuração](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) indica `qwen3.5:4b` (cerca de 3,4 GB, 8 GB de RAM) com `qwen3-embedding:0.6b` como menor predefinição.",
          "**Aplicativo de desktop:** não inclui servidor; é preciso um hospedado ou próprio.",
          "**Chaves:** a chave de API sincronizada com os agentes fica, segundo o README, em JSON sem criptografia em `~/.openviking/ovcli.conf`.",
          "**Licença:** leia o [LICENSING.md](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md); o README acrescenta condições sobre reescrita e republicação."
        ]
      },
      overview: {
        id: "what-is-openviking",
        title: "O que é o OpenViking?",
        content: [
          "**O OpenViking expõe o contexto como um sistema de arquivos `viking://` com três níveis de detalhe: o agente carrega resumos primeiro e o texto completo só quando precisa.**",
          "Um [chamado aberto](https://github.com/volcengine/OpenViking/issues/4879) de um usuário da versão 0.4.19 relata que modelos Qwen2.5 locais não geraram memórias; um colaborador respondeu que esse modelo não serve para a tarefa. O relato se refere à versão 0.4.19."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Instale o servidor com ferramentas Python ou com Docker.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Site",
            "Como obter": "[openviking.ai](https://openviking.ai)"
          },
          {
            "Opção": "Python",
            "Como obter": "`uv tool install openviking --upgrade` e depois `openviking-server init`"
          },
          {
            "Opção": "Docker",
            "Como obter": "`ghcr.io/volcengine/openviking:latest`, porta 1933"
          },
          {
            "Opção": "App de desktop",
            "Como obter": "[Guia do desktop com downloads](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md) para macOS, Windows, Linux"
          },
          {
            "Opção": "Plugins de agentes",
            "Como obter": "[Instalador no README](https://github.com/volcengine/OpenViking#use-it-with-your-agent); requer Node.js 18+ (22+ no Windows)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/volcengine/OpenViking](https://github.com/volcengine/OpenViking), AGPL-3.0"
          }
        ],
        note: "A versão de código aberto não exige chave de ativação. A Volcengine também oferece um serviço hospedado e uma edição comercial autogerenciada."
      },
      hardware: {
        id: "hardware-requirements",
        title: "Requisitos de hardware",
        content: [
          "**O menor preset local pede 8 GB de RAM, segundo o [assistente de configuração](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py).**"
        ],
        items: [
          "Até 16 GB de RAM: `qwen3-embedding:0.6b` com `qwen3.5:4b`.",
          "De 16 a 32 GB: `qwen3-embedding:8b` com `qwen3.5:9b`.",
          "De 32 a 64 GB: `qwen3-embedding:8b` com `gemma4:e4b`.",
          "Acima de 64 GB: `qwen3-embedding:8b` com `qwen3.6:27b`.",
          "Com um provedor hospedado não há modelos locais; as fontes não indicam mínimo para o servidor."
        ]
      },
      setup: {
        id: "setup",
        title: "Como configurar o OpenViking",
        content: [
          "**O caminho do README são dois comandos; depois você conecta seu agente.**"
        ],
        numberedItems: [
          "Instale o `uv` e o Python 3.10 ou mais novo.",
          "Execute `uv tool install openviking --upgrade`.",
          "Execute `openviking-server init` e escolha um provedor de modelos; Ollama para uso local.",
          "Confira configuração e acesso aos modelos com `openviking-server doctor`.",
          "Inicie o `openviking-server` e deixe o terminal aberto; ele escuta na porta 1933.",
          "Conecte seu agente de código com o [instalador](https://github.com/volcengine/OpenViking#use-it-with-your-agent), usando uma chave de usuário e não a chave root."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Uso com modelos locais",
        content: [
          "**As duas funções de modelo podem apontar para o Ollama.**"
        ],
        items: [
          "Escolha um modelo de embeddings e um de visão e linguagem com chamada de ferramentas.",
          "Confira com conversas de teste se memórias são criadas antes de confiar nelas.",
          "Segundo o código do assistente, modelos abaixo de 4B copiam os exemplos do prompt em memórias inventadas.",
          "Provedores como a OpenAI também servem; então o conteúdo vai para esse provedor."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Importar um repositório.** `ov add-resource https://github.com/volcengine/OpenViking` e acompanhe com `ov task status`.",
          "**Navegar no contexto.** `ov ls viking://resources/` e `ov tree` mostram o que está guardado.",
          "**Buscar.** `ov find \"what is openviking\"` devolve contexto relevante com URIs para abrir.",
          "**Memória do agente.** Conte uma preferência ao agente conectado e pergunte um pouco depois em uma nova sessão."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Escolher um modelo muito pequeno.** `qwen3.5:4b` é o menor modelo de visão e linguagem que o assistente recomenda.",
          "**Usar a chave root em um cliente.** Segundo o README, ela não lê nem grava memórias.",
          "**Esperar uma memória na hora.** As memórias são processadas em segundo plano.",
          "**Supor que a criptografia cobre dados antigos ou tudo.** Segundo o [guia de segurança](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md), protege só gravações novas, não bancos vetoriais separados nem logs.",
          "**Abrir o servidor à rede sem autenticação.** Configure-a antes, como explica o [guia de auto-hospedagem](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Por padrão, o servidor só escuta na sua máquina (`127.0.0.1:1933`).** Com modelos executados localmente (não os modelos em nuvem do Ollama) o conteúdo é processado no seu hardware; com um provedor hospedado ele é enviado a esse provedor.",
          "Segundo o README, os plugins de agentes recuperam contexto antes de cada prompt e registram cada turno na memória.",
          "A imagem Docker escuta em todas as interfaces e exige autenticação. Segundo a documentação, a criptografia em repouso, opcional, não cobre bancos vetoriais separados nem logs. As memórias podem conter dados pessoais pelos quais você responde. Isto não é aconselhamento jurídico."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Ferramenta",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            Ferramenta: "[Hindsight](/pt/power-local-llm/hindsight-review)",
            Plataformas: "Docker, Linux, Mac, Windows",
            "Preço / licença": "Auto-hospedagem grátis / MIT",
            "Principal diferença": "Servidor de memória com Ollama e llama.cpp documentados"
          },
          {
            Ferramenta: "[Cognee](/pt/power-local-llm/cognee-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Memória em grafo de conhecimento para agentes"
          },
          {
            Ferramenta: "[Basic Memory](/pt/power-local-llm/basic-memory-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / AGPL-3.0",
            "Principal diferença": "Memória em arquivos Markdown, usada via MCP"
          }
        ],
        note: "Compare o modelo de armazenamento e a licença."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O OpenViking é gratuito?",
            a: "O código aberto pode ser auto-hospedado sem chave de licença. As edições hospedada e comercial são ofertas separadas."
          },
          {
            q: "A licença é só AGPL?",
            a: "Não apenas: os componentes variam e o README acrescenta restrições. Consulte um advogado antes de criar um produto. Isto não é aconselhamento jurídico."
          },
          {
            q: "Quem desenvolve?",
            a: "O repositório cita a equipe Viking da Volcengine, da ByteDance."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O OpenViking serve a desenvolvedores que querem um armazenamento de contexto estruturado e próprio para agentes e têm RAM para dois modelos locais. Se você só precisa de memória simples, compare antes o Hindsight ou o Basic Memory."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README do OpenViking](https://github.com/volcengine/OpenViking#readme) — instalação, aplicativo e servidor",
          "[Código do assistente](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) — predefinições de modelos",
          "[Chamado 4879](https://github.com/volcengine/OpenViking/issues/4879) — relato sobre modelos locais",
          "[Documento de licenças](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md) — licenças por componente",
          "[Sobre nós](https://github.com/volcengine/OpenViking/blob/main/docs/en/about-us.md) — fabricante",
          "[Versão 0.6.0](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) — número e data",
          "[Site do OpenViking](https://openviking.ai) — site oficial",
          "[Guia de auto-hospedagem](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md) e [guia de segurança](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md), lidos em 1º de janeiro de 2027",
          "[Guia do desktop](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md), lido em 1º de janeiro de 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Hindsight Review](/pt/power-local-llm/hindsight-review) — servidor de memória com modelos locais",
          "[Cognee Review](/pt/power-local-llm/cognee-review) — memória em grafo de conhecimento",
          "[Basic Memory Review](/pt/power-local-llm/basic-memory-review) — memória em Markdown via MCP",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local"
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
    title: "OpenViking レビュー：ファイル型のAI記憶基盤",
    seoTitle: "OpenViking レビュー：ファイル型のAI記憶基盤",
    intro: "[OpenViking](https://openviking.ai)は、ByteDanceのVolcengineのVikingチームによるAIエージェント向けのオープンソースのコンテキストデータベースです。記憶、文書、スキルは仮想の`viking://`ファイルシステムに置かれ、エージェントは一覧・閲覧・検索ができ、利用者も開いて編集できます。",
    metaDescription: "OpenVikingはAIエージェントの記憶・文書・スキルをviking://のファイルシステムにまとめ、まず要約を読み込みます。Ollamaのローカルモデルでも動きます。",
    twitterDescription: "OpenVikingはAIエージェントの記憶・文書・スキルをviking://のファイルシステムにまとめ、まず要約を読み込みます。Ollamaのローカルモデルでも動きます。",
    audience: "AIエージェントの記憶、文書、スキルを自前で一か所に保管したい開発者。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openviking ollama",
    targetKeywords: [
      "openviking ollama",
      "openviking セルフホスト",
      "openviking docker",
      "openviking ライセンス",
      "openviking インストール",
      "openviking デスクトップ",
      "openviking 記憶"
    ],
    current_models_mentioned: [
      "qwen3.5:4b",
      "qwen3-embedding:0.6b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenVikingは、AIエージェントの記憶・文書・スキルをたどれる`viking://`ファイルシステムとして保存し、まず要約、必要なときだけ全文を読み込むオープンソースのコンテキストデータベースです。** **Ollamaで動き、埋め込みモデルとツール呼び出し対応の視覚言語モデルの2つを使います。**",
    quickAnswerTop: {
      ja: {
        question: "OpenVikingはローカルモデルだけで動きますか。",
        answer: "はい。セットアップウィザードは両方の役割にローカルのOllamaモデルを提示し、保存した内容は`viking://`ファイルシステムとして確認できます。性能はモデルによります。ウィザードのソースは4Bパラメータ以上を勧めています。",
        bullets: [
          "macOS、Windows、Linux、Dockerでサーバーが動きます。",
          "埋め込みモデルと視覚言語モデルが必要です。",
          "最小の構成でもRAM 8GBが目安です。",
          "主なライセンスはAGPL-3.0です。"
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
        label: "OpenVikingを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "OpenVikingとは",
        anchor: "what-is-openviking"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware-requirements"
      },
      {
        label: "OpenVikingの設定手順",
        anchor: "setup"
      },
      {
        label: "ローカルモデルで使う",
        anchor: "local-models"
      },
      {
        label: "使い方の例",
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
        label: "競合ツールと代替手段",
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
            text: "OpenVikingは、AIエージェントの記憶、文書、スキルをまとめて扱うオープンソースのコンテキストデータベースです。"
          },
          {
            type: "plain-terms",
            text: "エージェントが読んだり学んだりした内容をフォルダーに整理し、毎回ゼロから始めず参照できるようにします。"
          }
        ],
        items: [
          "保守状況：バージョン0.6.0は2026年12月24日に[公開](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0)され、2027年1月1日にもコミットがありました。",
          "Ollamaでローカルモデルを利用できます。",
          "2つのモデルが必須で、大きさも重要です。",
          "サーバーはAGPL-3.0、一部の部品はApache-2.0です。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumはOpenVikingを実機で検証していません。本レビューはリポジトリ、文書、ソースコードに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "OpenVikingを導入する前に",
        content: "**まず次の4点を確認してください。**",
        items: [
          "**モデル：**[設定ウィザード](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py)の最小構成は`qwen3.5:4b`（約3.4GB、RAM 8GB）と`qwen3-embedding:0.6b`です。",
          "**デスクトップ版：**サーバーは含まれず、ホスト型か自前のサーバーが必要です。",
          "**キー：**エージェントに同期するAPIキーは`~/.openviking/ovcli.conf`に平文のJSONで保存されます（READMEによる）。",
          "**ライセンス：**[LICENSING.md](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md)を確認してください。READMEは書き換えや再公開に追加条件を示しています。"
        ]
      },
      overview: {
        id: "what-is-openviking",
        title: "OpenVikingとは",
        content: [
          "**OpenVikingはコンテキストを`viking://`のファイルシステムとして3段階の詳しさで提供し、まず要約、必要なら全文を読み込みます。**",
          "バージョン0.4.19の利用者が、ローカルのQwen2.5では記憶が作られなかったと[未解決の報告](https://github.com/volcengine/OpenViking/issues/4879)をしています。協力者はこのモデルは適さないと回答しました。この報告はバージョン0.4.19に関するものです。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**PythonのツールかDockerでサーバーを導入します。**"
        ],
        columns: [
          "項目",
          "入手先・方法"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "入手先・方法": "[openviking.ai](https://openviking.ai)"
          },
          {
            "項目": "Python",
            "入手先・方法": "`uv tool install openviking --upgrade`の後に`openviking-server init`"
          },
          {
            "項目": "Docker",
            "入手先・方法": "`ghcr.io/volcengine/openviking:latest`、ポート1933"
          },
          {
            "項目": "デスクトップアプリ",
            "入手先・方法": "[デスクトップ版ガイドとダウンロード](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md)（macOS、Windows、Linux）"
          },
          {
            "項目": "エージェント用プラグイン",
            "入手先・方法": "[READMEのインストーラー](https://github.com/volcengine/OpenViking#use-it-with-your-agent)。Node.js 18以上（Windowsは22以上）"
          },
          {
            "項目": "ソースコード",
            "入手先・方法": "[github.com/volcengine/OpenViking](https://github.com/volcengine/OpenViking)、AGPL-3.0"
          }
        ],
        note: "オープンソース版に有効化キーは不要です。Volcengineはホスト型サービスと商用の自己管理版も提供しています。"
      },
      hardware: {
        id: "hardware-requirements",
        title: "ハードウェア要件",
        content: [
          "**[セットアップウィザード](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py)によると、最小のローカル構成はRAM 8GBを求めます。**"
        ],
        items: [
          "RAM 16GBまで：`qwen3-embedding:0.6b`と`qwen3.5:4b`。",
          "16～32GB：`qwen3-embedding:8b`と`qwen3.5:9b`。",
          "32～64GB：`qwen3-embedding:8b`と`gemma4:e4b`。",
          "64GB超：`qwen3-embedding:8b`と`qwen3.6:27b`。",
          "ホスト型の提供元を使う場合はローカルモデル不要です。サーバー自体の最低要件は資料にありません。"
        ]
      },
      setup: {
        id: "setup",
        title: "OpenVikingの設定手順",
        content: [
          "**READMEの手順はコマンド2つで、その後エージェントを接続します。**"
        ],
        numberedItems: [
          "`uv`とPython 3.10以上を導入します。",
          "`uv tool install openviking --upgrade`を実行します。",
          "`openviking-server init`でモデル提供元を選びます。ローカルならOllama。",
          "`openviking-server doctor`で設定とモデル接続を確認します。",
          "`openviking-server`を起動し、端末は開いたままにします。ポート1933で待ち受けます。",
          "[インストーラー](https://github.com/volcengine/OpenViking#use-it-with-your-agent)でコーディングエージェントを接続します。rootキーではなくユーザーキーを使います。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルで使う",
        content: [
          "**2つのモデルの役割はどちらもOllamaに向けられます。**"
        ],
        items: [
          "埋め込みモデルと、ツール呼び出しに対応した視覚言語モデルを選びます。",
          "頼る前に、試しの会話で記憶が実際に作られるか確認します。",
          "ウィザードのソースによると、4B未満のモデルはプロンプトの例を写して架空の記憶を作ります。",
          "OpenAIなどの提供元も使えますが、内容はその提供元に送られます。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**リポジトリを取り込む。** `ov add-resource https://github.com/volcengine/OpenViking`の後、`ov task status`で確認します。",
          "**内容をたどる。** `ov ls viking://resources/`や`ov tree`で保存内容を表示します。",
          "**検索する。** `ov find \"what is openviking\"`は関連する内容を開けるURI付きで返します。",
          "**エージェントの記憶。** 接続したエージェントに好みを伝え、少し後に新しいセッションで尋ねます。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**ごく小さいモデルを選ぶ。** ウィザードが勧める最小の視覚言語モデルは`qwen3.5:4b`です。",
          "**クライアントにrootキーを使う。** READMEによるとrootキーは記憶を読み書きできません。",
          "**すぐに記憶されると思う。** 記憶はバックグラウンドで処理されます。",
          "**暗号化が古いデータや全データを守ると思う。** [セキュリティガイド](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md)によると対象は新しい書き込みで、別のベクトルDBやログは含みません。",
          "**認証なしでサーバーをネットワークに公開する。** [自己ホストガイド](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md)に従い先に認証を設定します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**サーバーは初期状態で手元のPC（`127.0.0.1:1933`）だけで待ち受けます。**手元で動くモデル（Ollamaのクラウドモデルを除く）なら内容は自分の機器で処理され、ホスト型の提供元を使うとそこへ送られます。",
          "READMEによると、エージェント用プラグインはプロンプトの前に文脈を呼び出し、各やり取りを記憶に保存します。",
          "Dockerイメージは全インターフェースで待ち受け、認証が必須です。任意の保存時暗号化は、文書によると別のベクトルDBやログを対象外とします。記憶には個人情報が含まれうるため、管理は利用者の責任です。これは法的助言ではありません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合ツールと代替手段",
        columns: [
          "ツール",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "ツール": "[Hindsight](/ja/power-local-llm/hindsight-review)",
            "対応環境": "Docker, Linux, Mac, Windows",
            "価格／ライセンス": "自前運用は無料／MIT",
            "主な違い": "Ollamaとllama.cppの利用を案内する記憶サーバー"
          },
          {
            "ツール": "[Cognee](/ja/power-local-llm/cognee-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "知識グラフ型のエージェント記憶"
          },
          {
            "ツール": "[Basic Memory](/ja/power-local-llm/basic-memory-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "フリーミアム／AGPL-3.0",
            "主な違い": "Markdownファイルの記憶をMCPで利用"
          }
        ],
        note: "保存の仕組みとライセンスを比べてください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "OpenVikingは無料ですか。",
            a: "オープンソースのコードはライセンスキーなしで自前運用できます。ホスト型と商用版は別の提供です。"
          },
          {
            q: "ライセンスはAGPLだけですか。",
            a: "いいえ。部品ごとに異なり、READMEには追加の制限があります。製品化の前に専門家へ相談してください。これは法的助言ではありません。"
          },
          {
            q: "開発元はどこですか。",
            a: "リポジトリはByteDanceのVolcengineにあるVikingチームを挙げています。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "エージェント用の構造化された自前のコンテキスト保管庫が欲しく、ローカルモデル2つ分のRAMがある開発者に向きます。単純な記憶機能だけなら、先にHindsightやBasic Memoryと比べてください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[OpenVikingのREADME](https://github.com/volcengine/OpenViking#readme) — 導入方法、デスクトップ版、サーバー",
          "[設定ウィザードのソース](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) — モデル構成の候補",
          "[報告4879](https://github.com/volcengine/OpenViking/issues/4879) — ローカルモデルに関する利用者の報告",
          "[ライセンス文書](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md) — 部品ごとのライセンス",
          "[運営紹介](https://github.com/volcengine/OpenViking/blob/main/docs/en/about-us.md) — 開発元",
          "[リリース0.6.0](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) — 版番号と公開日",
          "[OpenViking公式サイト](https://openviking.ai) — 公式サイト",
          "[自己ホストガイド](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md)と[セキュリティガイド](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md)、2027年1月1日確認",
          "[デスクトップ版ガイド](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md)、2027年1月1日確認"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Hindsight Review](/ja/power-local-llm/hindsight-review) — ローカルモデル対応の記憶サーバー",
          "[Cognee Review](/ja/power-local-llm/cognee-review) — 知識グラフ型の記憶",
          "[Basic Memory Review](/ja/power-local-llm/basic-memory-review) — MCPで使うMarkdown記憶",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ"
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
    title: "OpenViking 评测：以文件系统管理 AI 智能体记忆",
    seoTitle: "OpenViking 评测：以文件系统管理 AI 智能体记忆",
    intro: "[OpenViking](https://openviking.ai) 是字节跳动火山引擎 Viking 团队推出的开源 AI 智能体上下文数据库。记忆、文档和技能存放在虚拟的 `viking://` 文件系统中，智能体可以列出、读取和检索，你也可以打开并编辑。",
    metaDescription: "OpenViking 用 viking:// 文件系统统一管理 AI 智能体的记忆、文档和技能，先读摘要、按需读全文，并可使用本地 Ollama 模型运行。",
    twitterDescription: "OpenViking 用 viking:// 文件系统统一管理 AI 智能体的记忆、文档和技能，先读摘要、按需读全文，并可使用本地 Ollama 模型运行。",
    audience: "运行 AI 智能体、想用一个自托管仓库保存记忆、文档和技能的开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openviking ollama",
    targetKeywords: [
      "openviking ollama",
      "openviking 自托管",
      "openviking docker",
      "openviking 许可证",
      "openviking 安装",
      "openviking 桌面版",
      "openviking 记忆"
    ],
    current_models_mentioned: [
      "qwen3.5:4b",
      "qwen3-embedding:0.6b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenViking 是开源的上下文数据库，把 AI 智能体的记忆、文档和技能存成可浏览的 `viking://` 文件系统，先加载摘要，需要时才读全文。** **它可配合 Ollama 运行，使用两个模型：嵌入模型和支持工具调用的视觉语言模型。**",
    quickAnswerTop: {
      zh: {
        question: "OpenViking 能完全用本地模型运行吗？",
        answer: "可以。设置向导为两种角色都提供本地 Ollama 模型，存入的上下文仍可作为 `viking://` 文件系统查看。效果取决于模型，向导源码建议至少 4B 参数。",
        bullets: [
          "服务端支持 macOS、Windows、Linux 和 Docker。",
          "需要嵌入模型和视觉语言模型。",
          "最小预设需要 8 GB 内存。",
          "主要许可证为 AGPL-3.0。"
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
        label: "安装 OpenViking 之前",
        anchor: "before-you-install"
      },
      {
        label: "OpenViking 是什么",
        anchor: "what-is-openviking"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "硬件要求",
        anchor: "hardware-requirements"
      },
      {
        label: "如何设置 OpenViking",
        anchor: "setup"
      },
      {
        label: "搭配本地模型运行",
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
            text: "OpenViking 是开源的上下文数据库，为 AI 智能体统一存放记忆、文档和技能。"
          },
          {
            type: "plain-terms",
            text: "它把智能体读到和学到的内容分门别类存进文件夹，需要时查阅，不必每次从零开始。"
          }
        ],
        items: [
          "维护情况：0.6.0 版于 2026 年 12 月 24 日[发布](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0)，代码仓库在 2027 年 1 月 1 日仍有提交。",
          "可通过 Ollama 使用本地模型。",
          "必须有两个模型，且大小很关键。",
          "服务端为 AGPL-3.0，部分组件为 Apache-2.0。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未实际上手测试 OpenViking。本评测依据代码仓库、文档和源代码。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 OpenViking 之前",
        content: "**先确认以下四点。**",
        items: [
          "**模型：**[安装向导](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py)列出的最小预设是 `qwen3.5:4b`（约 3.4 GB，需 8 GB 内存）加 `qwen3-embedding:0.6b`。",
          "**桌面应用：**不含服务端，需要托管或自建的服务。",
          "**密钥：**据 README，同步给智能体的 API 密钥以明文 JSON 存放在 `~/.openviking/ovcli.conf`。",
          "**许可证：**请阅读 [LICENSING.md](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md)；README 对改写和重新发布另有条件。"
        ]
      },
      overview: {
        id: "what-is-openviking",
        title: "OpenViking 是什么",
        content: [
          "**OpenViking 以 `viking://` 文件系统的形式提供上下文，分三个详细层级：智能体先读摘要，需要时才读全文。**",
          "一位 0.4.19 版本用户在[未关闭的问题](https://github.com/volcengine/OpenViking/issues/4879)中反映本地 Qwen2.5 模型没有生成记忆；协作者回复称该模型不适合此任务。该反馈针对 0.4.19 版本。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**可用 Python 工具或 Docker 安装服务端。**"
        ],
        columns: [
          "项目",
          "获取途径"
        ],
        rows: [
          {
            "项目": "官网",
            "获取途径": "[openviking.ai](https://openviking.ai)"
          },
          {
            "项目": "Python",
            "获取途径": "`uv tool install openviking --upgrade`，再运行 `openviking-server init`"
          },
          {
            "项目": "Docker",
            "获取途径": "`ghcr.io/volcengine/openviking:latest`，端口 1933"
          },
          {
            "项目": "桌面应用",
            "获取途径": "[桌面版指南及下载](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md)（macOS、Windows、Linux）"
          },
          {
            "项目": "智能体插件",
            "获取途径": "[README 中的安装脚本](https://github.com/volcengine/OpenViking#use-it-with-your-agent)；需 Node.js 18+（Windows 为 22+）"
          },
          {
            "项目": "源代码",
            "获取途径": "[github.com/volcengine/OpenViking](https://github.com/volcengine/OpenViking)，AGPL-3.0"
          }
        ],
        note: "开源版本无需激活密钥。火山引擎另提供托管服务和商业自管版本。"
      },
      hardware: {
        id: "hardware-requirements",
        title: "硬件要求",
        content: [
          "**据[设置向导](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py)，最小的本地预设要求 8 GB 内存。**"
        ],
        items: [
          "内存不超过 16 GB：`qwen3-embedding:0.6b` 搭配 `qwen3.5:4b`。",
          "16 至 32 GB：`qwen3-embedding:8b` 搭配 `qwen3.5:9b`。",
          "32 至 64 GB：`qwen3-embedding:8b` 搭配 `gemma4:e4b`。",
          "超过 64 GB：`qwen3-embedding:8b` 搭配 `qwen3.6:27b`。",
          "使用托管模型服务商时无需本地模型；资料未给出服务端本身的最低要求。"
        ]
      },
      setup: {
        id: "setup",
        title: "如何设置 OpenViking",
        content: [
          "**README 的做法是两条命令，然后连接你的智能体。**"
        ],
        numberedItems: [
          "安装 `uv` 和 Python 3.10 或更高版本。",
          "运行 `uv tool install openviking --upgrade`。",
          "运行 `openviking-server init` 并选择模型服务商；本地运行选 Ollama。",
          "用 `openviking-server doctor` 检查配置和模型连接。",
          "启动 `openviking-server` 并保持终端打开；监听端口 1933。",
          "用[安装脚本](https://github.com/volcengine/OpenViking#use-it-with-your-agent)连接编程智能体，使用用户密钥而非 root 密钥。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "搭配本地模型运行",
        content: [
          "**两种模型角色都可以指向 Ollama。**"
        ],
        items: [
          "选择一个嵌入模型和一个支持工具调用的视觉语言模型。",
          "依赖它之前，先用测试对话确认确实生成了记忆。",
          "向导源码称，小于 4B 的模型会把提示词里的示例抄成虚构的记忆。",
          "也可以使用 OpenAI 等服务商，此时内容会发送给对方。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**导入仓库。**运行 `ov add-resource https://github.com/volcengine/OpenViking`，再用 `ov task status` 查看进度。",
          "**浏览上下文。**`ov ls viking://resources/` 和 `ov tree` 显示已存内容。",
          "**检索。**`ov find \"what is openviking\"` 返回相关内容及可打开的 URI。",
          "**智能体记忆。**告诉已连接的智能体一项偏好，稍后在新会话中询问。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**选用过小的模型。**`qwen3.5:4b` 是向导推荐的最小视觉语言模型。",
          "**在客户端使用 root 密钥。**据 README，root 密钥无法读写记忆。",
          "**指望记忆立即出现。**记忆在后台处理。",
          "**以为加密覆盖旧数据或全部数据。**据[安全指南](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md)，只保护新写入内容，不包括独立的向量数据库和日志。",
          "**未开启认证就把服务端暴露到网络。**请先按[自托管指南](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md)设置认证。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**服务端默认只在本机监听（`127.0.0.1:1933`）。**使用在本机运行的模型（不含 Ollama 云端模型）时内容在你的硬件上处理；使用托管服务商时会发送给对方。",
          "据 README，智能体插件会在每次提示前召回上下文，并把每轮对话记入记忆。",
          "Docker 镜像监听所有网卡并要求身份验证。文档称可选的静态加密不覆盖独立的向量数据库和日志。记忆中可能含有个人信息，由使用者负责。本文不构成法律建议。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类工具与替代方案",
        columns: [
          "工具",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        rows: [
          {
            "工具": "[Hindsight](/zh/power-local-llm/hindsight-review)",
            "平台": "Docker, Linux, Mac, Windows",
            "价格／许可证": "自托管免费／MIT",
            "主要区别": "文档支持 Ollama 和 llama.cpp 的记忆服务"
          },
          {
            "工具": "[Cognee](/zh/power-local-llm/cognee-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费／Apache-2.0",
            "主要区别": "面向智能体的知识图谱记忆"
          },
          {
            "工具": "[Basic Memory](/zh/power-local-llm/basic-memory-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费增值／AGPL-3.0",
            "主要区别": "以 Markdown 文件保存记忆，经 MCP 调用"
          }
        ],
        note: "请比较各自的存储方式和许可证。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "OpenViking 免费吗？",
            a: "开源代码无需许可证密钥即可自托管。托管版和商业版是另外的产品。"
          },
          {
            q: "许可证只是 AGPL 吗？",
            a: "不只如此：各组件不同，README 另有限制。据此做产品前请咨询律师。本文不构成法律建议。"
          },
          {
            q: "由谁开发？",
            a: "代码仓库列明为字节跳动火山引擎的 Viking 团队。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "适合想为智能体搭建结构化自托管上下文库、且内存足够运行两个本地模型的开发者。如果只需要简单记忆，建议先对比 Hindsight 或 Basic Memory。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[OpenViking README](https://github.com/volcengine/OpenViking#readme) — 安装方式、桌面应用与服务端",
          "[安装向导源代码](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) — 模型预设",
          "[问题 4879](https://github.com/volcengine/OpenViking/issues/4879) — 关于本地模型的用户报告",
          "[许可说明文档](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md) — 各组件许可证",
          "[关于我们](https://github.com/volcengine/OpenViking/blob/main/docs/en/about-us.md) — 开发方",
          "[0.6.0 版本发布](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) — 版本号与日期",
          "[OpenViking 官网](https://openviking.ai) — 官方网站",
          "[自托管指南](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md)与[安全指南](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md)，2027 年 1 月 1 日查阅",
          "[桌面版指南](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md)，2027 年 1 月 1 日查阅"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Hindsight Review](/zh/power-local-llm/hindsight-review) — 支持本地模型的记忆服务",
          "[Cognee Review](/zh/power-local-llm/cognee-review) — 知识图谱记忆",
          "[Basic Memory Review](/zh/power-local-llm/basic-memory-review) — 经 MCP 使用的 Markdown 记忆",
          "[本地 AI 软件目录](/zh/directory) — 完整的本地 AI 工具目录"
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
    title: "مراجعة OpenViking: ذاكرة كملفات لوكلاء الذكاء الاصطناعي",
    seoTitle: "مراجعة OpenViking: ذاكرة كملفات لوكلاء الذكاء الاصطناعي",
    intro: "[OpenViking](https://openviking.ai) قاعدة سياق مفتوحة المصدر لوكلاء الذكاء الاصطناعي من فريق Viking في Volcengine التابعة لـ ByteDance. توضع الذكريات والمستندات والمهارات في نظام ملفات افتراضي `viking://` يستطيع الوكيل سرده وقراءته والبحث فيه، ويمكنك فتحه وتعديله.",
    metaDescription: "يجمع OpenViking ذاكرة وكلاء الذكاء الاصطناعي ومستنداتهم ومهاراتهم في نظام ملفات viking://، ويقرأ الملخصات أولًا، ويعمل مع Ollama محليًا.",
    twitterDescription: "يجمع OpenViking ذاكرة وكلاء الذكاء الاصطناعي ومستنداتهم ومهاراتهم في نظام ملفات viking://، ويقرأ الملخصات أولًا، ويعمل مع Ollama محليًا.",
    audience: "المطورون الذين يشغّلون وكلاء ويريدون مخزنًا ذاتي الاستضافة للذاكرة والمستندات والمهارات.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openviking ollama",
    targetKeywords: [
      "openviking ollama",
      "openviking استضافة ذاتية",
      "openviking docker",
      "رخصة openviking",
      "تثبيت openviking",
      "openviking سطح المكتب",
      "ذاكرة openviking"
    ],
    current_models_mentioned: [
      "qwen3.5:4b",
      "qwen3-embedding:0.6b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenViking قاعدة سياق مفتوحة المصدر تحفظ ذاكرة وكيل الذكاء الاصطناعي ومستنداته ومهاراته في نظام ملفات `viking://` قابل للتصفح، وتحمّل الملخصات أولًا والنص الكامل عند الحاجة فقط.** **يعمل مع Ollama بنموذجين: نموذج تضمين ونموذج رؤية ولغة يدعم استدعاء الأدوات.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل OpenViking بالكامل على نماذج محلية؟",
        answer: "نعم. يقترح معالج الإعداد نماذج Ollama محلية للدورين، ويبقى السياق المحفوظ قابلًا للتصفح كنظام ملفات `viking://`. تعتمد النتيجة على النموذج؛ ويوصي مصدر المعالج بما لا يقل عن 4B معلمة.",
        bullets: [
          "خادم لأنظمة macOS وWindows وLinux أو عبر Docker.",
          "يحتاج إلى نموذج تضمين ونموذج رؤية ولغة.",
          "أصغر إعداد جاهز يطلب ذاكرة 8 غيغابايت.",
          "الرخصة الأساسية: AGPL-3.0."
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
        label: "قبل تثبيت OpenViking",
        anchor: "before-you-install"
      },
      {
        label: "ما هو OpenViking؟",
        anchor: "what-is-openviking"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware-requirements"
      },
      {
        label: "كيفية إعداد OpenViking",
        anchor: "setup"
      },
      {
        label: "التشغيل مع نماذج محلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة الاستخدام",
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
            text: "OpenViking قاعدة سياق مفتوحة المصدر تجمع لوكلاء الذكاء الاصطناعي الذاكرة والمستندات والمهارات في مكان واحد."
          },
          {
            type: "plain-terms",
            text: "يرتّب ما يقرؤه وكيلك ويتعلمه في مجلدات، فيرجع إليه بدل أن يبدأ من الصفر."
          }
        ],
        items: [
          "الصيانة: [صدر](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) الإصدار 0.6.0 في 24 ديسمبر 2026، وشهد المستودع تعديلات في 1 يناير 2027.",
          "يمكن استخدام نماذج محلية عبر Ollama.",
          "يلزم نموذجان وللحجم أثر كبير.",
          "الخادم برخصة AGPL-3.0 وبعض المكوّنات برخصة Apache-2.0."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum أداة OpenViking عمليًا. تستند المراجعة إلى المستودع والوثائق والشيفرة المصدرية."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت OpenViking",
        content: "**تحقّق أولًا من أربع نقاط.**",
        items: [
          "**النماذج:** يذكر [معالج الإعداد](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) `qwen3.5:4b` (نحو 3.4 غيغابايت وذاكرة 8 غيغابايت) مع `qwen3-embedding:0.6b` أصغر إعداد.",
          "**تطبيق سطح المكتب:** لا يتضمن خادمًا؛ تحتاج إلى خادم مستضاف أو خاص.",
          "**المفاتيح:** يُحفظ مفتاح API المتزامن مع الوكلاء بصيغة JSON غير مشفّرة في `~/.openviking/ovcli.conf` وفق README.",
          "**الرخصة:** اقرأ [LICENSING.md](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md)؛ ويضيف ملف README شروطًا على إعادة الكتابة وإعادة النشر."
        ]
      },
      overview: {
        id: "what-is-openviking",
        title: "ما هو OpenViking؟",
        content: [
          "**يعرض OpenViking السياق نظام ملفات `viking://` بثلاثة مستويات من التفصيل: يقرأ الوكيل الملخصات أولًا والنص الكامل عند الحاجة.**",
          "أفاد مستخدم للإصدار 0.4.19 في [بلاغ مفتوح](https://github.com/volcengine/OpenViking/issues/4879) بأن نماذج Qwen2.5 المحلية لم تنتج ذكريات، وردّ أحد المساهمين بأن هذا النموذج لا يصلح للمهمة. يخص البلاغ الإصدار 0.4.19."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**ثبّت الخادم بأدوات Python أو عبر Docker.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[openviking.ai](https://openviking.ai)"
          },
          {
            "الخيار": "Python",
            "طريقة الحصول": "`uv tool install openviking --upgrade` ثم `openviking-server init`"
          },
          {
            "الخيار": "Docker",
            "طريقة الحصول": "`ghcr.io/volcengine/openviking:latest` على المنفذ 1933"
          },
          {
            "الخيار": "تطبيق سطح المكتب",
            "طريقة الحصول": "[دليل سطح المكتب مع التنزيلات](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md) لأنظمة macOS وWindows وLinux"
          },
          {
            "الخيار": "إضافات الوكلاء",
            "طريقة الحصول": "[المثبّت في README](https://github.com/volcengine/OpenViking#use-it-with-your-agent)؛ يتطلب Node.js 18 أو أحدث (22 على Windows)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/volcengine/OpenViking](https://github.com/volcengine/OpenViking) برخصة AGPL-3.0"
          }
        ],
        note: "لا تحتاج النسخة المفتوحة إلى مفتاح تفعيل. وتقدّم Volcengine أيضًا خدمة مستضافة وإصدارًا تجاريًا ذاتي الإدارة."
      },
      hardware: {
        id: "hardware-requirements",
        title: "متطلبات العتاد",
        content: [
          "**يطلب أصغر إعداد محلي 8 GB من الذاكرة وفق [معالج الإعداد](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py).**"
        ],
        items: [
          "حتى 16 GB: ‏`qwen3-embedding:0.6b` مع `qwen3.5:4b`.",
          "من 16 إلى 32 GB: ‏`qwen3-embedding:8b` مع `qwen3.5:9b`.",
          "من 32 إلى 64 GB: ‏`qwen3-embedding:8b` مع `gemma4:e4b`.",
          "أكثر من 64 GB: ‏`qwen3-embedding:8b` مع `qwen3.6:27b`.",
          "مع مزوّد مستضاف لا تشغّل نماذج محلية؛ ولا تذكر المصادر حدًا أدنى للخادم نفسه."
        ]
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد OpenViking",
        content: [
          "**طريقة README أمران، ثم توصل وكيلك.**"
        ],
        numberedItems: [
          "ثبّت `uv` وPython 3.10 أو أحدث.",
          "شغّل `uv tool install openviking --upgrade`.",
          "شغّل `openviking-server init` واختر مزوّد النماذج؛ Ollama للعمل محليًا.",
          "تحقّق من الإعداد والوصول إلى النماذج بالأمر `openviking-server doctor`.",
          "شغّل `openviking-server` واترك الطرفية مفتوحة؛ يستمع على المنفذ 1933.",
          "صِل وكيل البرمجة بواسطة [المثبّت](https://github.com/volcengine/OpenViking#use-it-with-your-agent) باستخدام مفتاح مستخدم لا مفتاح root."
        ]
      },
      localModels: {
        id: "local-models",
        title: "التشغيل مع نماذج محلية",
        content: [
          "**يمكن توجيه دوري النموذجين إلى Ollama.**"
        ],
        items: [
          "اختر نموذج تضمين ونموذج رؤية ولغة يدعم استدعاء الأدوات.",
          "تأكد بمحادثات تجريبية من أن الذكريات تُنشأ فعلًا قبل الاعتماد عليها.",
          "وفق مصدر المعالج، تنسخ النماذج الأصغر من 4B أمثلة الموجّه إلى ذكريات مختلقة.",
          "يمكن استخدام مزوّدين مثل OpenAI؛ وعندها يُرسل المحتوى إليهم."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة الاستخدام",
        items: [
          "**استيراد مستودع.** `ov add-resource https://github.com/volcengine/OpenViking` ثم تابع بالأمر `ov task status`.",
          "**تصفح السياق.** يعرض `ov ls viking://resources/` و`ov tree` المحتوى المحفوظ.",
          "**البحث.** يعيد `ov find \"what is openviking\"` السياق المطابق مع عناوين URI لفتحه.",
          "**ذاكرة الوكيل.** أخبر الوكيل المتصل بتفضيل ثم اسأله عنه بعد قليل في جلسة جديدة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**اختيار نموذج صغير جدًا.** `qwen3.5:4b` هو أصغر نموذج رؤية ولغة يوصي به المعالج.",
          "**استخدام مفتاح root في العميل.** وفق README لا يستطيع قراءة الذكريات أو كتابتها.",
          "**توقّع ظهور الذاكرة فورًا.** تُعالج الذكريات في الخلفية.",
          "**افتراض أن التشفير يشمل البيانات القديمة أو كل شيء.** وفق [دليل الأمان](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md) يحمي الكتابات الجديدة فقط، لا قواعد المتجهات المنفصلة ولا السجلات.",
          "**فتح الخادم على الشبكة دون مصادقة.** اضبطها أولًا كما يوضح [دليل الاستضافة الذاتية](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يستمع الخادم افتراضيًا على جهازك فقط (`127.0.0.1:1933`).** مع النماذج التي تعمل محليًا (لا نماذج Ollama السحابية) يُعالج المحتوى على عتادك، ومع مزوّد مستضاف يُرسل إليه.",
          "وفق README تستدعي إضافات الوكلاء السياق قبل كل موجّه وتسجّل كل دور من المحادثة في الذاكرة.",
          "تستمع صورة Docker على كل الواجهات وتشترط المصادقة. ووفق الوثائق لا يشمل التشفير الاختياري للبيانات المخزنة قواعد المتجهات المنفصلة ولا السجلات. قد تحتوي الذكريات بيانات شخصية أنت مسؤول عنها. ولا يُعد هذا استشارة قانونية."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "الأداة",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "الأداة": "[Hindsight](/ar/power-local-llm/hindsight-review)",
            "المنصات": "Docker, Linux, Mac, Windows",
            "السعر / الرخصة": "استضافة ذاتية مجانية / MIT",
            "الفرق الرئيسي": "خادم ذاكرة يوثّق Ollama وllama.cpp"
          },
          {
            "الأداة": "[Cognee](/ar/power-local-llm/cognee-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "ذاكرة وكلاء برسم معرفي"
          },
          {
            "الأداة": "[Basic Memory](/ar/power-local-llm/basic-memory-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني جزئيًا / AGPL-3.0",
            "الفرق الرئيسي": "ذاكرة في ملفات Markdown عبر MCP"
          }
        ],
        note: "قارن طريقة التخزين والرخصة."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل OpenViking مجاني؟",
            a: "يمكن استضافة الشيفرة المفتوحة ذاتيًا دون مفتاح ترخيص. أما النسختان المستضافة والتجارية فعرضان منفصلان."
          },
          {
            q: "هل الرخصة AGPL فقط؟",
            a: "ليس فقط: تختلف المكوّنات ويضيف README قيودًا. استشر محاميًا قبل بناء منتج عليه. ولا يُعد هذا استشارة قانونية."
          },
          {
            q: "من يطوّره؟",
            a: "يذكر المستودع فريق Viking في Volcengine التابعة لـ ByteDance."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب OpenViking المطورين الذين يريدون مخزن سياق منظمًا ذاتي الاستضافة للوكلاء ولديهم ذاكرة تكفي نموذجين محليين. وإن كنت تحتاج ذاكرة بسيطة فقارن Hindsight أو Basic Memory أولًا."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[ملف README لـ OpenViking](https://github.com/volcengine/OpenViking#readme) — التثبيت والتطبيق والخادم",
          "[شيفرة معالج الإعداد](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) — إعدادات النماذج",
          "[البلاغ 4879](https://github.com/volcengine/OpenViking/issues/4879) — تقرير مستخدم عن النماذج المحلية",
          "[وثيقة التراخيص](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md) — الرخص حسب المكوّن",
          "[من نحن](https://github.com/volcengine/OpenViking/blob/main/docs/en/about-us.md) — الجهة المطوّرة",
          "[الإصدار 0.6.0](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) — رقم الإصدار وتاريخه",
          "[موقع OpenViking](https://openviking.ai) — الموقع الرسمي",
          "[دليل الاستضافة الذاتية](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md) و[دليل الأمان](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md)، قُرئا في 1 يناير 2027",
          "[دليل سطح المكتب](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md)، قُرئ في 1 يناير 2027"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءة ذات صلة",
        items: [
          "[Hindsight Review](/ar/power-local-llm/hindsight-review) — خادم ذاكرة بنماذج محلية",
          "[Cognee Review](/ar/power-local-llm/cognee-review) — ذاكرة برسم معرفي",
          "[Basic Memory Review](/ar/power-local-llm/basic-memory-review) — ذاكرة Markdown عبر MCP",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي"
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
    title: "OpenViking 리뷰: 파일 시스템 방식의 AI 에이전트 메모리",
    seoTitle: "OpenViking 리뷰: 파일 시스템 방식의 AI 에이전트 메모리",
    intro: "[OpenViking](https://openviking.ai)은 ByteDance Volcengine의 Viking 팀이 만든 AI 에이전트용 오픈소스 컨텍스트 데이터베이스입니다. 기억, 문서, 스킬은 가상의 `viking://` 파일 시스템에 저장되며 에이전트가 목록을 보고 읽고 검색할 수 있고, 사용자도 열어 편집할 수 있습니다.",
    metaDescription: "OpenViking은 AI 에이전트의 기억, 문서, 스킬을 viking:// 파일 시스템에 모으고 요약부터 읽으며, Ollama 로컬 모델로도 실행할 수 있습니다.",
    twitterDescription: "OpenViking은 AI 에이전트의 기억, 문서, 스킬을 viking:// 파일 시스템에 모으고 요약부터 읽으며, Ollama 로컬 모델로도 실행할 수 있습니다.",
    audience: "AI 에이전트를 운영하며 기억, 문서, 스킬을 한곳의 자체 저장소에 두려는 개발자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "openviking ollama",
    targetKeywords: [
      "openviking ollama",
      "openviking 셀프호스팅",
      "openviking docker",
      "openviking 라이선스",
      "openviking 설치",
      "openviking 데스크톱",
      "openviking 기억"
    ],
    current_models_mentioned: [
      "qwen3.5:4b",
      "qwen3-embedding:0.6b"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**OpenViking은 AI 에이전트의 기억, 문서, 스킬을 탐색할 수 있는 `viking://` 파일 시스템으로 저장하고, 요약을 먼저 읽고 필요할 때만 전문을 읽는 오픈소스 컨텍스트 데이터베이스입니다.** **Ollama로 실행할 수 있으며 임베딩 모델과 도구 호출을 지원하는 비전 언어 모델, 두 개를 사용합니다.**",
    quickAnswerTop: {
      ko: {
        question: "OpenViking는 로컬 모델만으로 동작합니까?",
        answer: "네. 설정 마법사는 두 역할 모두에 로컬 Ollama 모델을 제시하며, 저장된 컨텍스트는 `viking://` 파일 시스템으로 계속 확인할 수 있습니다. 성능은 모델에 따라 다르며, 마법사 소스는 4B 파라미터 이상을 권합니다.",
        bullets: [
          "macOS, Windows, Linux, Docker용 서버가 있습니다.",
          "임베딩 모델과 비전 언어 모델이 필요합니다.",
          "가장 작은 구성도 RAM 8GB를 요구합니다.",
          "주 라이선스는 AGPL-3.0입니다."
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
        label: "OpenViking 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "OpenViking란",
        anchor: "what-is-openviking"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware-requirements"
      },
      {
        label: "OpenViking 설정 방법",
        anchor: "setup"
      },
      {
        label: "로컬 모델로 실행하기",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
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
            text: "OpenViking는 AI 에이전트의 기억, 문서, 스킬을 한곳에서 다루는 오픈소스 컨텍스트 데이터베이스입니다."
          },
          {
            type: "plain-terms",
            text: "에이전트가 읽고 배운 내용을 폴더에 정리해 두어 처음부터 다시 시작하지 않고 찾아보게 합니다."
          }
        ],
        items: [
          "유지 관리: 버전 0.6.0이 2026년 12월 24일 [공개](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0)되었고, 저장소에는 2027년 1월 1일에도 커밋이 있었습니다.",
          "Ollama로 로컬 모델을 쓸 수 있습니다.",
          "모델 두 개가 필요하며 크기가 중요합니다.",
          "서버는 AGPL-3.0, 일부 구성 요소는 Apache-2.0입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 OpenViking을 직접 테스트하지 않았습니다. 이 리뷰는 저장소, 문서, 소스 코드를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "OpenViking 설치 전에",
        content: "**먼저 네 가지를 확인하시기 바랍니다.**",
        items: [
          "**모델:** [설정 마법사](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py)의 가장 작은 구성은 `qwen3.5:4b`(약 3.4GB, RAM 8GB)와 `qwen3-embedding:0.6b`입니다.",
          "**데스크톱 앱:** 서버가 포함되지 않아 호스팅 또는 자체 서버가 필요합니다.",
          "**키:** 에이전트에 동기화하는 API 키는 `~/.openviking/ovcli.conf`에 평문 JSON으로 저장됩니다(README 기준).",
          "**라이선스:** [LICENSING.md](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md)를 읽어 보시기 바랍니다. README는 재작성과 재공개에 조건을 더합니다."
        ]
      },
      overview: {
        id: "what-is-openviking",
        title: "OpenViking란",
        content: [
          "**OpenViking는 컨텍스트를 `viking://` 파일 시스템으로 세 단계 상세도에 따라 제공하며, 요약을 먼저 읽고 필요할 때 전문을 읽습니다.**",
          "0.4.19 버전 사용자가 로컬 Qwen2.5 모델이 기억을 만들지 않았다는 [미해결 이슈](https://github.com/volcengine/OpenViking/issues/4879)를 올렸고 협력자는 이 모델이 적합하지 않다고 답했습니다. 이 보고는 0.4.19 버전에 관한 것입니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**Python 도구나 Docker로 서버를 설치합니다.**"
        ],
        columns: [
          "항목",
          "방법"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "방법": "[openviking.ai](https://openviking.ai)"
          },
          {
            "항목": "Python",
            "방법": "`uv tool install openviking --upgrade` 후 `openviking-server init`"
          },
          {
            "항목": "Docker",
            "방법": "`ghcr.io/volcengine/openviking:latest`, 1933 포트"
          },
          {
            "항목": "데스크톱 앱",
            "방법": "[데스크톱 가이드와 다운로드](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md) (macOS, Windows, Linux)"
          },
          {
            "항목": "에이전트 플러그인",
            "방법": "[README의 설치 스크립트](https://github.com/volcengine/OpenViking#use-it-with-your-agent); Node.js 18+ 필요(Windows는 22+)"
          },
          {
            "항목": "소스 코드",
            "방법": "[github.com/volcengine/OpenViking](https://github.com/volcengine/OpenViking), AGPL-3.0"
          }
        ],
        note: "오픈소스 버전에는 활성화 키가 필요 없습니다. Volcengine은 호스팅 서비스와 상용 자체 관리판도 제공합니다."
      },
      hardware: {
        id: "hardware-requirements",
        title: "하드웨어 요구 사항",
        content: [
          "**[설정 마법사](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py)에 따르면 가장 작은 로컬 프리셋은 RAM 8GB를 요구합니다.**"
        ],
        items: [
          "RAM 16GB까지: `qwen3-embedding:0.6b`와 `qwen3.5:4b`.",
          "16~32GB: `qwen3-embedding:8b`와 `qwen3.5:9b`.",
          "32~64GB: `qwen3-embedding:8b`와 `gemma4:e4b`.",
          "64GB 초과: `qwen3-embedding:8b`와 `qwen3.6:27b`.",
          "호스팅 모델 공급자를 쓰면 로컬 모델이 필요 없습니다. 서버 자체의 최소 사양은 자료에 없습니다."
        ]
      },
      setup: {
        id: "setup",
        title: "OpenViking 설정 방법",
        content: [
          "**README의 방법은 명령 두 개이며, 그다음 에이전트를 연결합니다.**"
        ],
        numberedItems: [
          "`uv`와 Python 3.10 이상을 설치합니다.",
          "`uv tool install openviking --upgrade`를 실행합니다.",
          "`openviking-server init`에서 모델 공급자를 고릅니다. 로컬은 Ollama입니다.",
          "`openviking-server doctor`로 설정과 모델 연결을 확인합니다.",
          "`openviking-server`를 실행하고 터미널을 열어 둡니다. 1933 포트에서 대기합니다.",
          "[설치 스크립트](https://github.com/volcengine/OpenViking#use-it-with-your-agent)로 코딩 에이전트를 연결하되 root 키 대신 사용자 키를 씁니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델로 실행하기",
        content: [
          "**두 모델 역할 모두 Ollama로 지정할 수 있습니다.**"
        ],
        items: [
          "임베딩 모델과 도구 호출을 지원하는 비전 언어 모델을 고릅니다.",
          "의존하기 전에 시험 대화로 기억이 실제로 만들어지는지 확인합니다.",
          "마법사 소스에 따르면 4B보다 작은 모델은 프롬프트 예시를 베껴 지어낸 기억을 만듭니다.",
          "OpenAI 같은 공급자도 쓸 수 있으며, 이 경우 내용이 해당 공급자로 전송됩니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**저장소 가져오기.** `ov add-resource https://github.com/volcengine/OpenViking` 후 `ov task status`로 확인합니다.",
          "**컨텍스트 살펴보기.** `ov ls viking://resources/`와 `ov tree`가 저장 내용을 보여 줍니다.",
          "**검색.** `ov find \"what is openviking\"`은 관련 컨텍스트를 열 수 있는 URI와 함께 돌려줍니다.",
          "**에이전트 기억.** 연결한 에이전트에게 선호를 알려 주고 잠시 후 새 세션에서 물어봅니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**아주 작은 모델 선택.** 마법사가 권하는 가장 작은 비전 언어 모델은 `qwen3.5:4b`입니다.",
          "**클라이언트에 root 키 사용.** README에 따르면 root 키는 기억을 읽거나 쓸 수 없습니다.",
          "**바로 기억되길 기대하기.** 기억은 백그라운드에서 처리됩니다.",
          "**암호화가 이전 데이터나 모든 데이터를 보호한다고 생각하기.** [보안 가이드](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md)에 따르면 새로 쓰는 데이터만 보호하며 별도의 벡터 DB와 로그는 제외됩니다.",
          "**인증 없이 서버를 네트워크에 열기.** [자체 호스팅 가이드](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md)에 따라 먼저 인증을 설정하세요."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**서버는 기본적으로 내 컴퓨터(`127.0.0.1:1933`)에서만 대기합니다.** 내 컴퓨터에서 실행되는 모델(Ollama 클라우드 모델 제외)이면 내 장비에서 처리하고, 호스팅 공급자를 쓰면 그곳으로 전송됩니다.",
          "README에 따르면 에이전트 플러그인은 프롬프트 전에 컨텍스트를 불러오고 모든 대화를 기억에 기록합니다.",
          "Docker 이미지는 모든 인터페이스에서 대기하며 인증을 요구합니다. 문서에 따르면 선택 사항인 저장 암호화는 별도 벡터 DB와 로그를 포함하지 않습니다. 기억에는 개인정보가 들어갈 수 있고 책임은 이용자에게 있습니다. 이 글은 법률 자문이 아닙니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "도구",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        rows: [
          {
            "도구": "[Hindsight](/ko/power-local-llm/hindsight-review)",
            "플랫폼": "Docker, Linux, Mac, Windows",
            "가격 / 라이선스": "자체 호스팅 무료 / MIT",
            "핵심 차이": "Ollama와 llama.cpp를 안내하는 기억 서버"
          },
          {
            "도구": "[Cognee](/ko/power-local-llm/cognee-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "핵심 차이": "지식 그래프 방식의 에이전트 기억"
          },
          {
            "도구": "[Basic Memory](/ko/power-local-llm/basic-memory-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / AGPL-3.0",
            "핵심 차이": "Markdown 파일 기억을 MCP로 사용"
          }
        ],
        note: "저장 방식과 라이선스를 비교하시기 바랍니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "OpenViking는 무료입니까?",
            a: "오픈소스 코드는 라이선스 키 없이 자체 호스팅할 수 있습니다. 호스팅판과 상용판은 별도 상품입니다."
          },
          {
            q: "라이선스는 AGPL뿐입니까?",
            a: "아닙니다. 구성 요소마다 다르고 README에 추가 제한이 있습니다. 제품을 만들기 전에 전문가에게 문의하시기 바랍니다. 이 글은 법률 자문이 아닙니다."
          },
          {
            q: "누가 개발합니까?",
            a: "저장소는 ByteDance Volcengine의 Viking 팀을 명시합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "에이전트용 구조화된 자체 컨텍스트 저장소가 필요하고 로컬 모델 두 개를 돌릴 RAM이 있는 개발자에게 맞습니다. 단순한 기억 기능만 필요하면 먼저 Hindsight나 Basic Memory와 비교하시기 바랍니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[OpenViking README](https://github.com/volcengine/OpenViking#readme) — 설치 방법, 데스크톱 앱, 서버",
          "[설정 마법사 소스](https://github.com/volcengine/OpenViking/blob/main/openviking_cli/setup_wizard.py) — 모델 구성",
          "[이슈 4879](https://github.com/volcengine/OpenViking/issues/4879) — 로컬 모델에 관한 사용자 보고",
          "[라이선스 문서](https://github.com/volcengine/OpenViking/blob/main/LICENSING.md) — 구성 요소별 라이선스",
          "[회사 소개](https://github.com/volcengine/OpenViking/blob/main/docs/en/about-us.md) — 개발사",
          "[릴리스 0.6.0](https://github.com/volcengine/OpenViking/releases/tag/v0.6.0) — 버전과 날짜",
          "[OpenViking 공식 사이트](https://openviking.ai) — 공식 사이트",
          "[자체 호스팅 가이드](https://github.com/volcengine/OpenViking/blob/main/docs/en/operate/deployment/self-hosted.md)와 [보안 가이드](https://github.com/volcengine/OpenViking/blob/main/docs/en/concepts/security-and-privacy.md), 2027년 1월 1일 확인",
          "[데스크톱 가이드](https://github.com/volcengine/OpenViking/blob/main/docs/en/agents/openviking-desktop.md), 2027년 1월 1일 확인"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Hindsight Review](/ko/power-local-llm/hindsight-review) — 로컬 모델을 쓰는 기억 서버",
          "[Cognee Review](/ko/power-local-llm/cognee-review) — 지식 그래프 기억",
          "[Basic Memory Review](/ko/power-local-llm/basic-memory-review) — MCP로 쓰는 Markdown 기억",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 전체 로컬 AI 도구 목록"
        ]
      }
    }
  }
}
