// Mem0 Review — /power-local-llm/mem0-review
// Open-source memory layer for agents; library and self-hosted server, plus a hosted platform.
// Sources read 2026-12-25 (no hands-on testing): see docs/name-search-facts/mem0.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://mem0.ai",
    nugget: {
      angle: "runs on Ollama",
      fact: "The documentation shows the open-source Mem0 library running entirely on your own machine, with Ollama for the language model and embeddings and Qdrant for storage.",
      sourceUrl: "https://docs.mem0.ai/cookbooks/companions/local-companion-ollama",
      readDate: "2027-01-01"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Mem0 Review: Open-Source Agent Memory That Runs on Ollama",
    seoTitle: "Mem0 Review: Open-Source Agent Memory That Runs on Ollama",
    intro: "[Mem0](https://mem0.ai) is an open-source memory layer that stores facts from conversations and returns the relevant ones to an AI model later. It comes as a Python and a Node library, as a self-hosted server and as a hosted platform.",
    metaDescription: "Mem0 review: long-term memory for AI agents that you can run with Ollama and Qdrant on your own machine. Setup, model sizes, defaults to change.",
    twitterDescription: "Mem0 review: long-term memory for AI agents that you can run with Ollama and Qdrant on your own machine. Setup, model sizes, defaults to change.",
    audience: "Developers who want their agent or chatbot to remember facts between sessions and want to know what runs locally.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mem0 self hosted",
    targetKeywords: [
      "mem0 self hosted",
      "mem0 ollama",
      "mem0 telemetry",
      "mem0 local",
      "mem0 install",
      "mem0 open source",
      "mem0 openai"
    ],
    current_models_mentioned: [
      "llama3.1",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mem0 gives AI agents long-term memory that you can run on your own machine: its documentation shows Ollama for both the model and the embeddings, with Qdrant for storage.** **Set it up that way and switch telemetry off, because the defaults call OpenAI and send usage data.**",
    quickAnswerTop: {
      en: {
        question: "Can Mem0 run without a cloud service?",
        answer: "Yes, if you configure the library with Ollama for the model and embeddings and Qdrant on your own machine, as the documentation shows. Without that configuration it uses OpenAI, and telemetry stays on until `MEM0_TELEMETRY=False`.",
        bullets: [
          "Libraries for Python 3.10+ and Node.",
          "Default models come from OpenAI.",
          "Telemetry is on until `MEM0_TELEMETRY=False`.",
          "Licence: Apache-2.0."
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
        label: "Before You Install Mem0",
        anchor: "before-you-install"
      },
      {
        label: "What Is Mem0?",
        anchor: "what-is-mem0"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Running It With Local Models",
        anchor: "local-models"
      },
      {
        label: "Hardware Requirements",
        anchor: "hardware"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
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
            text: "Mem0 is an open-source memory layer that lets AI agents keep and search facts across sessions."
          },
          {
            type: "plain-terms",
            text: "It takes notes from your chats and hands the useful ones back to the AI the next time, so you do not repeat yourself."
          }
        ],
        items: [
          "Latest release: 2.2.1, 25 September 2026; last upstream commit: 1 January 2027.",
          "Runs locally only after you set the model, embeddings and vector store.",
          "Telemetry goes to PostHog unless you turn it off.",
          "The self-hosted server ships without an Ollama provider."
        ],
        callouts: [
          {
            type: "note",
            text: "This page is based on published material only, read on 25 December 2026 (commit dates on 1 January 2027). PromptQuorum has not installed or run Mem0, so quality and speed are not assessed."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Mem0",
        content: "**Check four points first.**",
        items: [
          "**Models:** the library defaults to an OpenAI model and `text-embedding-3-small`; set Ollama for both.",
          "**Telemetry:** the [source code](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) sends events to PostHog; set `MEM0_TELEMETRY=False`.",
          "**Server:** the [self-hosted server](https://github.com/mem0ai/mem0/blob/main/server/main.py) bundles OpenAI, Anthropic and Gemini; adding Ollama means extending it.",
          "**Storage:** by default the library writes to `/tmp/qdrant` and `~/.mem0/history.db`; choose a durable path."
        ]
      },
      overview: {
        id: "what-is-mem0",
        title: "What Is Mem0?",
        content: [
          "**Mem0 extracts facts from a conversation with a language model, embeds them and retrieves them by search.** The current algorithm only adds memories and does not overwrite earlier ones.",
          "An [open issue](https://github.com/mem0ai/mem0/issues/4956) reports that this can surface outdated or contradicting facts. That is a user report. The benchmark figures in the README describe the hosted platform, which differs from the open-source code."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Pick the library for your language, or the server with Docker Compose.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Website",
            "How to get it": "[mem0.ai](https://mem0.ai)"
          },
          {
            Option: "Python",
            "How to get it": "`pip install mem0ai` (extra: `mem0ai[nlp]`)"
          },
          {
            Option: "Node",
            "How to get it": "`npm install mem0ai`"
          },
          {
            Option: "Server",
            "How to get it": "the `server/` folder, Docker Compose, dashboard on port 3000, API on port 8888"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[mem0.ai/privacy-policy](https://mem0.ai/privacy-policy)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/mem0ai/mem0](https://github.com/mem0ai/mem0), Apache-2.0"
          }
        ],
        note: "The [pricing page](https://mem0.ai/pricing) shows a free plan and a custom plan for the hosted platform. The open-source code has no licence fee; model calls to a paid provider cost extra."
      },
      localModels: {
        id: "local-models",
        title: "Running It With Local Models",
        content: [
          "**The local route needs Ollama and a vector store on your machine.**"
        ],
        numberedItems: [
          "Install Ollama and pull a chat model and an embedding model; the [cookbook](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) uses `llama3.1` and `nomic-embed-text`.",
          "Run Qdrant on `localhost:6333`.",
          "In the Mem0 configuration set Ollama for both the LLM and the embedder, and set the embedding size to 768 as in the cookbook.",
          "Set `MEM0_TELEMETRY=False` before the program starts."
        ],
        items: [
          "One documentation example for Ollama still sets an OpenAI key for the embedder; check that your configuration names Ollama twice.",
          "Extraction quality depends on the local model.",
          "The server is a different path: its bundled providers do not include Ollama."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardware Requirements",
        content: "**Your models set the memory you need, because Mem0 runs them through Ollama or a provider.** Mem0 itself states no RAM or VRAM minimum.",
        items: [
          "[llama3.1](https://ollama.com/library/llama3.1), the chat model in the cookbook, is a 4.9 GB download in its default 8B tag.",
          "[nomic-embed-text](https://ollama.com/library/nomic-embed-text), the embedding model, is a 274 MB download.",
          "The library needs Python 3.10 or newer, or Node."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: "**Two calls do the daily work: add a conversation and search it later.**",
        items: [
          "Store: `m.add(\"I'm visiting Paris\", user_id=\"john\")`.",
          "Recall: `m.search(query=\"Where is John going?\", filters={\"user_id\": \"john\"}, top_k=3)`.",
          "List: `m.get_all(filters={\"user_id\": \"john\"})`.",
          "Put the returned memories into the system prompt of your model, as the [README](https://github.com/mem0ai/mem0#readme) example does."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**With the default settings, conversation text goes to OpenAI for extraction and embedding.** With models that Ollama runs on your machine (not its cloud models) and a local Qdrant, that text is not sent to OpenAI; switch telemetry off separately.",
          "The telemetry code lists the operating system, Python version and component class names among the event details. The hosted platform is run by Embedchain, Inc., which its [privacy policy](https://mem0.ai/privacy-policy) places in the United States. Memories can contain personal data, and you are responsible for how you store and delete it. This is not legal advice."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: "**Most surprises come from a default that stays in place.**",
        items: [
          "Naming Ollama for the model but not for the embedder: then embeddings still go to the default provider.",
          "Keeping another embedding size: the [cookbook](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) sets 768 for `nomic-embed-text`; match it to your model.",
          "Leaving the vector store in `/tmp/qdrant`, which the system may clear.",
          "Setting `MEM0_TELEMETRY=False` after the program has started: it is read when Mem0 is loaded."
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
            Tool: "[Letta](/power-local-llm/letta-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / Apache 2.0",
            "Key difference": "Agent platform with memory built in"
          },
          {
            Tool: "[Basic Memory](/power-local-llm/basic-memory-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Freemium / AGPL-3.0",
            "Key difference": "Memory kept as Markdown files, used over MCP"
          }
        ],
        note: "Compare where each tool stores data and which models it needs."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Mem0 free?",
            a: "The open-source code is free under Apache-2.0. The hosted platform has a free plan and a custom plan, and paid model providers bill separately."
          },
          {
            q: "Does the self-hosted server need a login?",
            a: "Authentication is on by default, according to the server setup."
          },
          {
            q: "Does Mem0 delete old facts?",
            a: "The current algorithm adds memories without overwriting them, so plan your own clean-up for facts that no longer apply."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Mem0 fits developers who build their own agent and are willing to configure models, storage and telemetry. If you want a self-hosted server with local models out of the box, compare Hindsight first."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Mem0 README](https://github.com/mem0ai/mem0#readme) — install routes and defaults",
          "[Telemetry source code](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) — events and opt-out",
          "[Local companion cookbook](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) — Ollama and Qdrant setup",
          "[Server source code](https://github.com/mem0ai/mem0/blob/main/server/main.py) — bundled providers",
          "[Issue 4956](https://github.com/mem0ai/mem0/issues/4956) — user report on outdated memories",
          "[Release 2.2.1](https://github.com/mem0ai/mem0/releases/tag/v2.2.1) — version and date",
          "[Mem0 pricing](https://mem0.ai/pricing) — hosted plans",
          "[Mem0 privacy policy](https://mem0.ai/privacy-policy) — operator and country"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Hindsight Review](/power-local-llm/hindsight-review) — memory server with local model options",
          "[Letta Review](/power-local-llm/letta-review) — agent platform with memory",
          "[Basic Memory Review](/power-local-llm/basic-memory-review) — Markdown memory over MCP",
          "[Local AI Software Directory](/directory) — the full catalogue of local AI tools"
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Mem0 Review: Open-Source Agent Memory That Runs on Ollama",
      description: "Mem0 review: long-term memory for AI agents that you can run with Ollama and Qdrant on your own machine. Setup, model sizes, defaults to change.",
      url: "https://www.promptquorum.com/power-local-llm/mem0-review",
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
          name: "Mem0",
          operatingSystem: "macOS, Windows, Linux",
          softwareVersion: "2.2.1",
          url: "https://mem0.ai"
        },
        {
          "@type": "Thing",
          name: "Agent memory"
        },
        {
          "@type": "Thing",
          name: "Retrieval-augmented generation"
        },
        {
          "@type": "Thing",
          name: "Vector database"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/mem0-review"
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
          name: "Mem0 Review",
          item: "https://www.promptquorum.com/power-local-llm/mem0-review"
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
    title: "Mem0 Review: Open-Source-Agentengedächtnis mit Ollama",
    seoTitle: "Mem0 Review: Open-Source-Agentengedächtnis mit Ollama",
    intro: "[Mem0](https://mem0.ai) ist eine quelloffene Gedächtnisschicht, die Fakten aus Gesprächen speichert und später die passenden an ein KI-Modell zurückgibt. Es gibt sie als Python- und Node-Bibliothek, als selbst betriebenen Server und als gehostete Plattform.",
    metaDescription: "Mem0 Review: Langzeitgedächtnis für KI-Agenten, das mit Ollama und Qdrant auf dem eigenen Rechner läuft. Einrichtung, Modellgrößen, Standardwerte.",
    twitterDescription: "Mem0 Review: Langzeitgedächtnis für KI-Agenten, das mit Ollama und Qdrant auf dem eigenen Rechner läuft. Einrichtung, Modellgrößen, Standardwerte.",
    audience: "Entwickler, deren Agent oder Chatbot sich Fakten über Sitzungen hinweg merken soll und die wissen wollen, was lokal läuft.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mem0 selbst hosten",
    targetKeywords: [
      "mem0 selbst hosten",
      "mem0 ollama",
      "mem0 telemetrie",
      "mem0 lokal",
      "mem0 installieren",
      "mem0 open source",
      "mem0 openai"
    ],
    current_models_mentioned: [
      "llama3.1",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mem0 gibt KI-Agenten ein Langzeitgedächtnis, das Sie auf dem eigenen Rechner betreiben können: Die Dokumentation zeigt Ollama für Modell und Embeddings und Qdrant als Speicher.** **Richten Sie es so ein und schalten Sie die Telemetrie ab, denn die Standardeinstellungen rufen OpenAI auf und senden Nutzungsdaten.**",
    quickAnswerTop: {
      de: {
        question: "Läuft Mem0 ohne Cloud-Dienst?",
        answer: "Ja, wenn Sie die Bibliothek mit Ollama für Modell und Embeddings und Qdrant auf dem eigenen Rechner konfigurieren, wie es die Dokumentation zeigt. Ohne diese Konfiguration nutzt sie OpenAI, und die Telemetrie bleibt an, bis `MEM0_TELEMETRY=False` gesetzt ist.",
        bullets: [
          "Bibliotheken für Python 3.10+ und Node.",
          "Die Standardmodelle stammen von OpenAI.",
          "Telemetrie ist an, bis `MEM0_TELEMETRY=False` gesetzt ist.",
          "Lizenz: Apache-2.0."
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
        label: "Vor der Installation von Mem0",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Mem0?",
        anchor: "what-is-mem0"
      },
      {
        label: "Bezug und Installation",
        anchor: "get-it"
      },
      {
        label: "Betrieb mit lokalen Modellen",
        anchor: "local-models"
      },
      {
        label: "Hardwareanforderungen",
        anchor: "hardware"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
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
            text: "Mem0 ist eine quelloffene Gedächtnisschicht, mit der KI-Agenten Fakten über Sitzungen hinweg behalten und durchsuchen."
          },
          {
            type: "plain-terms",
            text: "Sie macht Notizen aus Ihren Chats und gibt die nützlichen beim nächsten Mal an die KI zurück, damit Sie sich nicht wiederholen."
          }
        ],
        items: [
          "Neueste Version: 2.2.1 vom 25. September 2026; letzter Commit im Repository: 1. Januar 2027.",
          "Lokal nur, wenn Sie Modell, Embeddings und Vektorspeicher umstellen.",
          "Telemetrie geht an PostHog, solange Sie sie nicht abschalten.",
          "Der selbst betriebene Server bringt keinen Ollama-Anbieter mit."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Seite beruht nur auf veröffentlichtem Material, gelesen am 25. Dezember 2026 (Commit-Daten am 1. Januar 2027). PromptQuorum hat Mem0 weder installiert noch ausgeführt; Qualität und Tempo sind daher nicht bewertet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Mem0",
        content: "**Prüfen Sie zuerst vier Punkte.**",
        items: [
          "**Modelle:** Die Bibliothek nutzt standardmäßig ein OpenAI-Modell und `text-embedding-3-small`; stellen Sie beides auf Ollama um.",
          "**Telemetrie:** Laut [Quellcode](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) gehen Ereignisse an PostHog; setzen Sie `MEM0_TELEMETRY=False`.",
          "**Server:** Der [eigene Server](https://github.com/mem0ai/mem0/blob/main/server/main.py) bringt OpenAI, Anthropic und Gemini mit; für Ollama muss man ihn erweitern.",
          "**Speicher:** Standardmäßig schreibt die Bibliothek nach `/tmp/qdrant` und `~/.mem0/history.db`; wählen Sie einen dauerhaften Pfad."
        ]
      },
      overview: {
        id: "what-is-mem0",
        title: "Was ist Mem0?",
        content: [
          "**Mem0 zieht mit einem Sprachmodell Fakten aus Gesprächen, bettet sie ein und findet sie per Suche wieder.** Der aktuelle Algorithmus fügt Erinnerungen nur hinzu und überschreibt keine älteren.",
          "Eine [offene Meldung](https://github.com/mem0ai/mem0/issues/4956) berichtet, dass dadurch veraltete oder widersprüchliche Fakten auftauchen können. Das ist ein Nutzerbericht. Die Benchmarkwerte in der README beziehen sich auf die gehostete Plattform, die vom quelloffenen Code abweicht."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezug und Installation",
        content: [
          "**Wählen Sie die Bibliothek Ihrer Sprache oder den Server mit Docker Compose.**"
        ],
        columns: [
          "Weg",
          "So geht es"
        ],
        rows: [
          {
            Weg: "Website",
            "So geht es": "[mem0.ai](https://mem0.ai)"
          },
          {
            Weg: "Python",
            "So geht es": "`pip install mem0ai` (Zusatz: `mem0ai[nlp]`)"
          },
          {
            Weg: "Node",
            "So geht es": "`npm install mem0ai`"
          },
          {
            Weg: "Server",
            "So geht es": "Ordner `server/`, Docker Compose, Dashboard auf Port 3000, API auf Port 8888"
          },
          {
            Weg: "Datenschutzerklärung",
            "So geht es": "[mem0.ai/privacy-policy](https://mem0.ai/privacy-policy)"
          },
          {
            Weg: "Quellcode",
            "So geht es": "[github.com/mem0ai/mem0](https://github.com/mem0ai/mem0), Apache-2.0"
          }
        ],
        note: "Die [Preisseite](https://mem0.ai/pricing) zeigt für die gehostete Plattform einen kostenlosen und einen individuellen Tarif. Der quelloffene Code hat keine Lizenzgebühr; Aufrufe bei bezahlten Modellanbietern kosten extra."
      },
      localModels: {
        id: "local-models",
        title: "Betrieb mit lokalen Modellen",
        content: [
          "**Der lokale Weg braucht Ollama und einen Vektorspeicher auf Ihrem Rechner.**"
        ],
        numberedItems: [
          "Ollama installieren und ein Chat- sowie ein Embedding-Modell laden; das [Cookbook](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) nutzt `llama3.1` und `nomic-embed-text`.",
          "Qdrant auf `localhost:6333` starten.",
          "In der Mem0-Konfiguration Ollama für LLM und Embedder setzen und die Embedding-Größe wie im Cookbook auf 768 stellen.",
          "`MEM0_TELEMETRY=False` setzen, bevor das Programm startet."
        ],
        items: [
          "Ein Ollama-Beispiel der Dokumentation setzt für den Embedder noch einen OpenAI-Schlüssel; prüfen Sie, dass Ihre Konfiguration zweimal Ollama nennt.",
          "Die Qualität der Extraktion hängt vom lokalen Modell ab.",
          "Der Server ist ein anderer Weg: Ollama gehört nicht zu seinen mitgelieferten Anbietern."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Hardwareanforderungen",
        content: "**Den Speicherbedarf bestimmen Ihre Modelle, denn Mem0 ruft sie über Ollama oder einen Anbieter auf.** Mem0 selbst nennt kein Minimum für RAM oder VRAM.",
        items: [
          "[llama3.1](https://ollama.com/library/llama3.1), das Chatmodell aus dem Cookbook, ist im Standard-Tag mit 8B ein Download von 4,9 GB.",
          "[nomic-embed-text](https://ollama.com/library/nomic-embed-text), das Embedding-Modell, ist ein Download von 274 MB.",
          "Die Bibliothek braucht Python 3.10 oder neuer oder Node."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: "**Zwei Aufrufe erledigen den Alltag: ein Gespräch speichern und später durchsuchen.**",
        items: [
          "Speichern: `m.add(\"I'm visiting Paris\", user_id=\"john\")`.",
          "Abrufen: `m.search(query=\"Where is John going?\", filters={\"user_id\": \"john\"}, top_k=3)`.",
          "Auflisten: `m.get_all(filters={\"user_id\": \"john\"})`.",
          "Setzen Sie die gefundenen Erinnerungen in den System-Prompt Ihres Modells, wie es das Beispiel im [README](https://github.com/mem0ai/mem0#readme) tut."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Mit den Standardeinstellungen geht der Gesprächstext zur Extraktion und Einbettung an OpenAI.** Mit Modellen, die Ollama auf Ihrem Rechner ausführt (nicht den Cloud-Modellen), und lokalem Qdrant geht dieser Text nicht an OpenAI; die Telemetrie schalten Sie getrennt ab.",
          "Der Telemetrie-Code nennt unter anderem Betriebssystem, Python-Version und Klassennamen der Komponenten. Die gehostete Plattform betreibt Embedchain, Inc., laut [Datenschutzerklärung](https://mem0.ai/privacy-policy) in den USA. Erinnerungen können personenbezogene Daten enthalten; für Speicherung und Löschung sind Sie verantwortlich. Dies ist keine Rechtsberatung."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: "**Die meisten Überraschungen kommen von einem Standardwert, der stehen bleibt.**",
        items: [
          "Ollama nur für das Modell, nicht für die Embeddings eintragen: Dann laufen die Embeddings weiter über den Standardanbieter.",
          "Eine unpassende Embedding-Größe behalten: Das [Cookbook](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) setzt 768 für `nomic-embed-text`; passen Sie den Wert an Ihr Modell an.",
          "Den Vektorspeicher in `/tmp/qdrant` lassen, das das System leeren kann.",
          "`MEM0_TELEMETRY=False` erst nach dem Programmstart setzen: Der Wert wird beim Laden von Mem0 gelesen."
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
            Tool: "[Letta](/de/power-local-llm/letta-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / Apache 2.0",
            "Wichtigster Unterschied": "Agentenplattform mit eingebautem Gedächtnis"
          },
          {
            Tool: "[Basic Memory](/de/power-local-llm/basic-memory-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freemium / AGPL-3.0",
            "Wichtigster Unterschied": "Gedächtnis als Markdown-Dateien, Zugriff über MCP"
          }
        ],
        note: "Vergleichen Sie, wo jedes Werkzeug Daten speichert und welche Modelle es braucht."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Mem0 kostenlos?",
            a: "Der quelloffene Code ist unter Apache-2.0 kostenlos. Die gehostete Plattform hat einen kostenlosen und einen individuellen Tarif; bezahlte Modellanbieter rechnen getrennt ab."
          },
          {
            q: "Braucht der eigene Server eine Anmeldung?",
            a: "Laut Server-Einrichtung ist die Authentifizierung standardmäßig aktiv."
          },
          {
            q: "Löscht Mem0 alte Fakten?",
            a: "Der aktuelle Algorithmus fügt hinzu, ohne zu überschreiben; planen Sie selbst, wie Überholtes entfernt wird."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Mem0 passt zu Entwicklern, die einen eigenen Agenten bauen und Modelle, Speicher und Telemetrie selbst einstellen. Wer einen eigenen Server mit lokalen Modellen ohne Umbau sucht, sollte zuerst Hindsight vergleichen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[README von Mem0](https://github.com/mem0ai/mem0#readme) — Installationswege und Standards",
          "[Quellcode der Telemetrie](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) — Ereignisse und Abschalten",
          "[Cookbook für den lokalen Begleiter](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) — Einrichtung mit Ollama und Qdrant",
          "[Quellcode des Servers](https://github.com/mem0ai/mem0/blob/main/server/main.py) — mitgelieferte Anbieter",
          "[Meldung 4956](https://github.com/mem0ai/mem0/issues/4956) — Nutzerbericht zu veralteten Erinnerungen",
          "[Release 2.2.1](https://github.com/mem0ai/mem0/releases/tag/v2.2.1) — Version und Datum",
          "[Preise von Mem0](https://mem0.ai/pricing) — Tarife der Plattform",
          "[Datenschutzerklärung von Mem0](https://mem0.ai/privacy-policy) — Betreiber und Land"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Hindsight Review](/de/power-local-llm/hindsight-review) — Gedächtnisserver mit lokalen Modellen",
          "[Letta Review](/de/power-local-llm/letta-review) — Agentenplattform mit Gedächtnis",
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
    title: "Mem0 Avis : la mémoire d’agent open source avec Ollama",
    seoTitle: "Mem0 Avis : la mémoire d’agent open source avec Ollama",
    intro: "[Mem0](https://mem0.ai) est une couche de mémoire open source qui enregistre des faits issus de conversations et renvoie plus tard les plus utiles à un modèle d’IA. Elle existe en bibliothèques Python et Node, en serveur auto-hébergé et en plateforme hébergée.",
    metaDescription: "Mem0, notre avis : une mémoire à long terme pour agents IA, exécutable avec Ollama et Qdrant sur votre machine. Installation, modèles et réglages.",
    twitterDescription: "Mem0, notre avis : une mémoire à long terme pour agents IA, exécutable avec Ollama et Qdrant sur votre machine. Installation, modèles et réglages.",
    audience: "Les développeurs qui veulent qu’un agent ou un chatbot retienne des faits d’une session à l’autre et savoir ce qui tourne en local.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mem0 auto-hébergé",
    targetKeywords: [
      "mem0 auto-hébergé",
      "mem0 ollama",
      "mem0 télémétrie",
      "mem0 local",
      "installer mem0",
      "mem0 open source",
      "mem0 openai"
    ],
    current_models_mentioned: [
      "llama3.1",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mem0 donne aux agents IA une mémoire à long terme que vous pouvez faire tourner sur votre machine : la documentation montre Ollama pour le modèle et les embeddings, avec Qdrant pour le stockage.** **Configurez-le ainsi et coupez la télémétrie, car les réglages par défaut appellent OpenAI et envoient des données d’usage.**",
    quickAnswerTop: {
      fr: {
        question: "Mem0 peut-il fonctionner sans service cloud ?",
        answer: "Oui, si vous configurez la bibliothèque avec Ollama pour le modèle et les embeddings et Qdrant sur votre machine, comme le montre la documentation. Sans cette configuration, elle utilise OpenAI, et la télémétrie reste active jusqu’à `MEM0_TELEMETRY=False`.",
        bullets: [
          "Bibliothèques pour Python 3.10+ et Node.",
          "Les modèles par défaut viennent d’OpenAI.",
          "La télémétrie reste active jusqu’à `MEM0_TELEMETRY=False`.",
          "Licence : Apache-2.0."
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
        label: "Avant d’installer Mem0",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Mem0 ?",
        anchor: "what-is-mem0"
      },
      {
        label: "Obtenir l’outil",
        anchor: "get-it"
      },
      {
        label: "Utilisation avec des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Configuration matérielle",
        anchor: "hardware"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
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
            text: "Mem0 est une couche de mémoire open source qui permet aux agents de conserver et de rechercher des faits entre les sessions."
          },
          {
            type: "plain-terms",
            text: "Il prend des notes dans vos échanges et redonne les bonnes à l’IA la fois suivante, pour éviter de vous répéter."
          }
        ],
        items: [
          "Dernière version : 2.2.1, le 25 septembre 2026 ; dernier commit du dépôt : le 1er janvier 2027.",
          "Local seulement après réglage du modèle, des embeddings et de la base vectorielle.",
          "La télémétrie part vers PostHog tant qu’elle n’est pas désactivée.",
          "Le serveur auto-hébergé n’inclut pas de fournisseur Ollama."
        ],
        callouts: [
          {
            type: "note",
            text: "Cette page repose uniquement sur des documents publiés, lus le 25 décembre 2026 (dates des commits le 1er janvier 2027). PromptQuorum n’a ni installé ni exécuté Mem0 ; la qualité et la vitesse ne sont donc pas évaluées."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Mem0",
        content: "**Vérifiez d’abord quatre points.**",
        items: [
          "**Modèles :** la bibliothèque utilise par défaut un modèle OpenAI et `text-embedding-3-small` ; passez les deux sur Ollama.",
          "**Télémétrie :** le [code source](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) envoie des événements à PostHog ; définissez `MEM0_TELEMETRY=False`.",
          "**Serveur :** le [serveur auto-hébergé](https://github.com/mem0ai/mem0/blob/main/server/main.py) intègre OpenAI, Anthropic et Gemini ; Ollama demande de l’étendre.",
          "**Stockage :** par défaut la bibliothèque écrit dans `/tmp/qdrant` et `~/.mem0/history.db` ; choisissez un chemin durable."
        ]
      },
      overview: {
        id: "what-is-mem0",
        title: "Qu’est-ce que Mem0 ?",
        content: [
          "**Mem0 extrait des faits d’une conversation avec un modèle de langage, les vectorise et les retrouve par recherche.** L’algorithme actuel ajoute des souvenirs sans écraser les précédents.",
          "Un [ticket ouvert](https://github.com/mem0ai/mem0/issues/4956) signale que des faits périmés ou contradictoires peuvent ressortir. C’est un témoignage d’utilisateur. Les chiffres de benchmark du README décrivent la plateforme hébergée, différente du code open source."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Obtenir l’outil",
        content: [
          "**Choisissez la bibliothèque de votre langage, ou le serveur avec Docker Compose.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Site web",
            "Comment l’obtenir": "[mem0.ai](https://mem0.ai)"
          },
          {
            Option: "Python",
            "Comment l’obtenir": "`pip install mem0ai` (option : `mem0ai[nlp]`)"
          },
          {
            Option: "Node",
            "Comment l’obtenir": "`npm install mem0ai`"
          },
          {
            Option: "Serveur",
            "Comment l’obtenir": "dossier `server/`, Docker Compose, tableau de bord sur le port 3000, API sur le port 8888"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[mem0.ai/privacy-policy](https://mem0.ai/privacy-policy)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/mem0ai/mem0](https://github.com/mem0ai/mem0), Apache-2.0"
          }
        ],
        note: "La [page des tarifs](https://mem0.ai/pricing) affiche une offre gratuite et une offre sur mesure pour la plateforme hébergée. Le code open source est sans redevance ; les appels à un fournisseur payant sont facturés à part."
      },
      localModels: {
        id: "local-models",
        title: "Utilisation avec des modèles locaux",
        content: [
          "**La voie locale demande Ollama et une base vectorielle sur votre machine.**"
        ],
        numberedItems: [
          "Installez Ollama et téléchargez un modèle de chat et un modèle d’embedding ; le [guide](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) utilise `llama3.1` et `nomic-embed-text`.",
          "Lancez Qdrant sur `localhost:6333`.",
          "Dans la configuration de Mem0, choisissez Ollama pour le LLM et l’embedder, et réglez la taille d’embedding sur 768 comme dans le guide.",
          "Définissez `MEM0_TELEMETRY=False` avant le démarrage du programme."
        ],
        items: [
          "Un exemple Ollama de la documentation définit encore une clé OpenAI pour l’embedder ; vérifiez que votre configuration cite Ollama deux fois.",
          "La qualité d’extraction dépend du modèle local.",
          "Le serveur est une autre voie : Ollama ne fait pas partie de ses fournisseurs intégrés."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Configuration matérielle",
        content: "**La mémoire nécessaire dépend de vos modèles, car Mem0 les appelle via Ollama ou un fournisseur.** Mem0 n’indique aucun minimum de RAM ou de VRAM.",
        items: [
          "[llama3.1](https://ollama.com/library/llama3.1), le modèle de discussion du guide, pèse 4,9 GB au téléchargement avec le tag 8B par défaut.",
          "[nomic-embed-text](https://ollama.com/library/nomic-embed-text), le modèle d’embeddings, pèse 274 MB.",
          "La bibliothèque demande Python 3.10 ou plus récent, ou Node."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: "**Deux appels font l’essentiel : enregistrer une conversation, puis la rechercher.**",
        items: [
          "Enregistrer : `m.add(\"I'm visiting Paris\", user_id=\"john\")`.",
          "Rechercher : `m.search(query=\"Where is John going?\", filters={\"user_id\": \"john\"}, top_k=3)`.",
          "Lister : `m.get_all(filters={\"user_id\": \"john\"})`.",
          "Placez les souvenirs retrouvés dans le prompt système de votre modèle, comme dans l’exemple du [README](https://github.com/mem0ai/mem0#readme)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Avec les réglages par défaut, le texte des conversations part chez OpenAI pour l’extraction et les embeddings.** Avec des modèles qu’Ollama exécute sur votre machine (pas ses modèles cloud) et un Qdrant local, ce texte n’est pas envoyé à OpenAI ; la télémétrie se désactive séparément.",
          "Le code de télémétrie cite notamment le système d’exploitation, la version de Python et les noms de classes des composants. La plateforme hébergée est exploitée par Embedchain, Inc., que sa [politique de confidentialité](https://mem0.ai/privacy-policy) situe aux États-Unis. Les souvenirs peuvent contenir des données personnelles dont le stockage et la suppression relèvent de vous. Ceci n’est pas un conseil juridique."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        content: "**La plupart des surprises viennent d’un réglage par défaut resté en place.**",
        items: [
          "Indiquer Ollama pour le modèle mais pas pour les embeddings : ceux-ci passent alors encore par le fournisseur par défaut.",
          "Garder une autre taille d’embeddings : le [guide](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) fixe 768 pour `nomic-embed-text` ; adaptez-la à votre modèle.",
          "Laisser la base vectorielle dans `/tmp/qdrant`, que le système peut vider.",
          "Définir `MEM0_TELEMETRY=False` après le démarrage du programme : la valeur est lue au chargement de Mem0."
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
            Outil: "[Letta](/fr/power-local-llm/letta-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / Apache 2.0",
            "Différence principale": "Plateforme d’agents avec mémoire intégrée"
          },
          {
            Outil: "[Basic Memory](/fr/power-local-llm/basic-memory-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Freemium / AGPL-3.0",
            "Différence principale": "Mémoire en fichiers Markdown, utilisée via MCP"
          }
        ],
        note: "Comparez l’endroit où chaque outil stocke les données et les modèles requis."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Mem0 est-il gratuit ?",
            a: "Le code open source est gratuit sous Apache-2.0. La plateforme hébergée propose une offre gratuite et une offre sur mesure, et les fournisseurs de modèles payants facturent à part."
          },
          {
            q: "Le serveur auto-hébergé demande-t-il une connexion ?",
            a: "Selon l’installation du serveur, l’authentification est activée par défaut."
          },
          {
            q: "Mem0 supprime-t-il les anciens faits ?",
            a: "L’algorithme actuel ajoute sans écraser ; prévoyez vous-même le nettoyage des faits devenus faux."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Mem0 convient aux développeurs qui construisent leur agent et acceptent de régler modèles, stockage et télémétrie. Pour un serveur auto-hébergé avec modèles locaux sans adaptation, comparez d’abord Hindsight."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[README de Mem0](https://github.com/mem0ai/mem0#readme) — installation et réglages par défaut",
          "[Code source de la télémétrie](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) — événements et désactivation",
          "[Guide du compagnon local](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) — installation avec Ollama et Qdrant",
          "[Code source du serveur](https://github.com/mem0ai/mem0/blob/main/server/main.py) — fournisseurs intégrés",
          "[Ticket 4956](https://github.com/mem0ai/mem0/issues/4956) — témoignage sur les souvenirs périmés",
          "[Version 2.2.1](https://github.com/mem0ai/mem0/releases/tag/v2.2.1) — numéro et date",
          "[Tarifs de Mem0](https://mem0.ai/pricing) — offres hébergées",
          "[Politique de confidentialité de Mem0](https://mem0.ai/privacy-policy) — exploitant et pays"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Hindsight Review](/fr/power-local-llm/hindsight-review) — serveur de mémoire avec modèles locaux",
          "[Letta Review](/fr/power-local-llm/letta-review) — plateforme d’agents avec mémoire",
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
    title: "Mem0 Reseña: memoria de código abierto para IA con Ollama",
    seoTitle: "Mem0 Reseña: memoria de código abierto para IA con Ollama",
    intro: "[Mem0](https://mem0.ai) es una capa de memoria de código abierto que guarda datos de las conversaciones y devuelve después los relevantes a un modelo de IA. Existe como biblioteca de Python y Node, como servidor autoalojado y como plataforma en la nube.",
    metaDescription: "Reseña de Mem0: memoria a largo plazo para agentes de IA que puede funcionar con Ollama y Qdrant en tu equipo. Instalación, modelos y ajustes.",
    twitterDescription: "Reseña de Mem0: memoria a largo plazo para agentes de IA que puede funcionar con Ollama y Qdrant en tu equipo. Instalación, modelos y ajustes.",
    audience: "Desarrolladores que quieren que un agente o chatbot recuerde datos entre sesiones y saber qué se ejecuta en local.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mem0 autoalojado",
    targetKeywords: [
      "mem0 autoalojado",
      "mem0 ollama",
      "mem0 telemetría",
      "mem0 local",
      "instalar mem0",
      "mem0 código abierto",
      "mem0 openai"
    ],
    current_models_mentioned: [
      "llama3.1",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mem0 da a los agentes de IA una memoria a largo plazo que puedes ejecutar en tu equipo: la documentación muestra Ollama para el modelo y los embeddings, con Qdrant como almacén.** **Configúralo así y desactiva la telemetría, porque los valores predeterminados llaman a OpenAI y envían datos de uso.**",
    quickAnswerTop: {
      es: {
        question: "¿Puede Mem0 funcionar sin un servicio en la nube?",
        answer: "Sí, si configuras la biblioteca con Ollama para el modelo y los embeddings y Qdrant en tu equipo, como muestra la documentación. Sin esa configuración usa OpenAI, y la telemetría sigue activa hasta que fijas `MEM0_TELEMETRY=False`.",
        bullets: [
          "Bibliotecas para Python 3.10+ y Node.",
          "Los modelos por defecto son de OpenAI.",
          "La telemetría sigue activa hasta `MEM0_TELEMETRY=False`.",
          "Licencia: Apache-2.0."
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
        label: "Antes de instalar Mem0",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Mem0?",
        anchor: "what-is-mem0"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Uso con modelos locales",
        anchor: "local-models"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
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
            text: "Mem0 es una capa de memoria de código abierto que permite a los agentes conservar y buscar datos entre sesiones."
          },
          {
            type: "plain-terms",
            text: "Toma notas de tus chats y le devuelve las útiles a la IA la próxima vez, para que no tengas que repetirte."
          }
        ],
        items: [
          "Última versión: 2.2.1, del 25 de septiembre de 2026; último commit del repositorio: 1 de enero de 2027.",
          "Solo es local si configuras modelo, embeddings y base vectorial.",
          "La telemetría va a PostHog si no la desactivas.",
          "El servidor autoalojado no trae proveedor de Ollama."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta página se basa solo en material publicado, leído el 25 de diciembre de 2026 (fechas de commits el 1 de enero de 2027). PromptQuorum no ha instalado ni ejecutado Mem0, así que no valora su calidad ni su velocidad."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Mem0",
        content: "**Comprueba primero cuatro puntos.**",
        items: [
          "**Modelos:** la biblioteca usa por defecto un modelo de OpenAI y `text-embedding-3-small`; cambia ambos a Ollama.",
          "**Telemetría:** el [código fuente](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) envía eventos a PostHog; define `MEM0_TELEMETRY=False`.",
          "**Servidor:** el [servidor autoalojado](https://github.com/mem0ai/mem0/blob/main/server/main.py) incluye OpenAI, Anthropic y Gemini; añadir Ollama exige ampliarlo.",
          "**Almacenamiento:** por defecto la biblioteca escribe en `/tmp/qdrant` y `~/.mem0/history.db`; elige una ruta duradera."
        ]
      },
      overview: {
        id: "what-is-mem0",
        title: "¿Qué es Mem0?",
        content: [
          "**Mem0 extrae datos de una conversación con un modelo de lenguaje, los convierte en vectores y los recupera por búsqueda.** El algoritmo actual solo añade recuerdos y no sobrescribe los anteriores.",
          "Una [incidencia abierta](https://github.com/mem0ai/mem0/issues/4956) indica que así pueden aparecer datos desfasados o contradictorios. Es un informe de usuarios. Las cifras de benchmark del README describen la plataforma en la nube, distinta del código abierto."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Elige la biblioteca de tu lenguaje o el servidor con Docker Compose.**"
        ],
        columns: [
          "Opción",
          "Cómo se obtiene"
        ],
        rows: [
          {
            "Opción": "Sitio web",
            "Cómo se obtiene": "[mem0.ai](https://mem0.ai)"
          },
          {
            "Opción": "Python",
            "Cómo se obtiene": "`pip install mem0ai` (extra: `mem0ai[nlp]`)"
          },
          {
            "Opción": "Node",
            "Cómo se obtiene": "`npm install mem0ai`"
          },
          {
            "Opción": "Servidor",
            "Cómo se obtiene": "carpeta `server/`, Docker Compose, panel en el puerto 3000, API en el puerto 8888"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo se obtiene": "[mem0.ai/privacy-policy](https://mem0.ai/privacy-policy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo se obtiene": "[github.com/mem0ai/mem0](https://github.com/mem0ai/mem0), Apache-2.0"
          }
        ],
        note: "La [página de precios](https://mem0.ai/pricing) muestra un plan gratuito y uno a medida para la plataforma en la nube. El código abierto no tiene cuota de licencia; las llamadas a proveedores de pago se cobran aparte."
      },
      localModels: {
        id: "local-models",
        title: "Uso con modelos locales",
        content: [
          "**La vía local necesita Ollama y una base vectorial en tu equipo.**"
        ],
        numberedItems: [
          "Instala Ollama y descarga un modelo de chat y otro de embeddings; la [guía](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) usa `llama3.1` y `nomic-embed-text`.",
          "Ejecuta Qdrant en `localhost:6333`.",
          "En la configuración de Mem0 pon Ollama para el LLM y el embedder, y fija el tamaño del embedding en 768 como en la guía.",
          "Define `MEM0_TELEMETRY=False` antes de arrancar el programa."
        ],
        items: [
          "Un ejemplo de Ollama en la documentación todavía define una clave de OpenAI para el embedder; comprueba que tu configuración nombre Ollama dos veces.",
          "La calidad de la extracción depende del modelo local.",
          "El servidor es otra vía: Ollama no está entre sus proveedores incluidos."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**La memoria necesaria la marcan tus modelos, porque Mem0 los usa a través de Ollama o de un proveedor.** Mem0 no indica un mínimo de RAM ni de VRAM.",
        items: [
          "[llama3.1](https://ollama.com/library/llama3.1), el modelo de chat de la guía, ocupa 4,9 GB de descarga en su etiqueta 8B predeterminada.",
          "[nomic-embed-text](https://ollama.com/library/nomic-embed-text), el modelo de embeddings, ocupa 274 MB.",
          "La biblioteca requiere Python 3.10 o posterior, o Node."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: "**Dos llamadas hacen el trabajo diario: guardar una conversación y buscar en ella.**",
        items: [
          "Guardar: `m.add(\"I'm visiting Paris\", user_id=\"john\")`.",
          "Recuperar: `m.search(query=\"Where is John going?\", filters={\"user_id\": \"john\"}, top_k=3)`.",
          "Listar: `m.get_all(filters={\"user_id\": \"john\"})`.",
          "Añade los recuerdos devueltos al prompt de sistema de tu modelo, como hace el ejemplo del [README](https://github.com/mem0ai/mem0#readme)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Con los ajustes por defecto, el texto de las conversaciones va a OpenAI para la extracción y los embeddings.** Con modelos que Ollama ejecuta en tu equipo (no sus modelos en la nube) y un Qdrant local, ese texto no se envía a OpenAI; la telemetría se desactiva aparte.",
          "El código de telemetría menciona, entre otros, el sistema operativo, la versión de Python y los nombres de clase de los componentes. La plataforma en la nube la gestiona Embedchain, Inc., que según su [política de privacidad](https://mem0.ai/privacy-policy) está en Estados Unidos. Los recuerdos pueden contener datos personales y tú respondes de su conservación y borrado. Esto no es asesoramiento legal."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        content: "**Casi todas las sorpresas vienen de un valor predeterminado que se queda.**",
        items: [
          "Poner Ollama en el modelo pero no en los embeddings: entonces estos siguen yendo al proveedor predeterminado.",
          "Mantener otro tamaño de embeddings: la [guía](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) fija 768 para `nomic-embed-text`; ajústalo a tu modelo.",
          "Dejar la base vectorial en `/tmp/qdrant`, que el sistema puede vaciar.",
          "Fijar `MEM0_TELEMETRY=False` con el programa ya en marcha: el valor se lee al cargar Mem0."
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
            Herramienta: "[Letta](/es/power-local-llm/letta-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / Apache 2.0",
            "Diferencia principal": "Plataforma de agentes con memoria integrada"
          },
          {
            Herramienta: "[Basic Memory](/es/power-local-llm/basic-memory-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Freemium / AGPL-3.0",
            "Diferencia principal": "Memoria en archivos Markdown, usada vía MCP"
          }
        ],
        note: "Compara dónde guarda cada herramienta los datos y qué modelos necesita."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Mem0 es gratis?",
            a: "El código abierto es gratuito con licencia Apache-2.0. La plataforma en la nube tiene un plan gratuito y otro a medida, y los proveedores de modelos de pago cobran aparte."
          },
          {
            q: "¿El servidor propio pide iniciar sesión?",
            a: "Según la instalación del servidor, la autenticación viene activada."
          },
          {
            q: "¿Borra Mem0 los datos antiguos?",
            a: "El algoritmo actual añade sin sobrescribir; planifica tú la limpieza de lo que ya no sea válido."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Mem0 encaja con desarrolladores que construyen su propio agente y aceptan configurar modelos, almacenamiento y telemetría. Si buscas un servidor propio con modelos locales sin adaptaciones, compara antes Hindsight."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[README de Mem0](https://github.com/mem0ai/mem0#readme) — instalación y valores por defecto",
          "[Código fuente de la telemetría](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) — eventos y desactivación",
          "[Guía del compañero local](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) — configuración con Ollama y Qdrant",
          "[Código fuente del servidor](https://github.com/mem0ai/mem0/blob/main/server/main.py) — proveedores incluidos",
          "[Incidencia 4956](https://github.com/mem0ai/mem0/issues/4956) — informe sobre recuerdos desfasados",
          "[Versión 2.2.1](https://github.com/mem0ai/mem0/releases/tag/v2.2.1) — número y fecha",
          "[Precios de Mem0](https://mem0.ai/pricing) — planes en la nube",
          "[Política de privacidad de Mem0](https://mem0.ai/privacy-policy) — operador y país"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Hindsight Review](/es/power-local-llm/hindsight-review) — servidor de memoria con modelos locales",
          "[Letta Review](/es/power-local-llm/letta-review) — plataforma de agentes con memoria",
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
    title: "Mem0 Análise: memória de agentes open source com Ollama",
    seoTitle: "Mem0 Análise: memória de agentes open source com Ollama",
    intro: "O [Mem0](https://mem0.ai) é uma camada de memória de código aberto que guarda fatos das conversas e depois devolve os relevantes a um modelo de IA. Existe como biblioteca Python e Node, como servidor auto-hospedado e como plataforma na nuvem.",
    metaDescription: "Análise do Mem0: memória de longo prazo para agentes de IA que pode rodar com Ollama e Qdrant na sua máquina. Configuração, modelos e ajustes.",
    twitterDescription: "Análise do Mem0: memória de longo prazo para agentes de IA que pode rodar com Ollama e Qdrant na sua máquina. Configuração, modelos e ajustes.",
    audience: "Desenvolvedores que querem que um agente ou chatbot lembre fatos entre sessões e saber o que roda localmente.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mem0 auto-hospedado",
    targetKeywords: [
      "mem0 auto-hospedado",
      "mem0 ollama",
      "mem0 telemetria",
      "mem0 local",
      "instalar mem0",
      "mem0 código aberto",
      "mem0 openai"
    ],
    current_models_mentioned: [
      "llama3.1",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**O Mem0 dá aos agentes de IA uma memória de longo prazo que você pode rodar na sua máquina: a documentação mostra o Ollama para o modelo e os embeddings, com o Qdrant para armazenamento.** **Configure assim e desligue a telemetria, porque os padrões chamam a OpenAI e enviam dados de uso.**",
    quickAnswerTop: {
      pt: {
        question: "O Mem0 funciona sem serviço em nuvem?",
        answer: "Sim, se você configurar a biblioteca com Ollama para o modelo e os embeddings e Qdrant na sua máquina, como mostra a documentação. Sem essa configuração ela usa a OpenAI, e a telemetria fica ligada até `MEM0_TELEMETRY=False`.",
        bullets: [
          "Bibliotecas para Python 3.10+ e Node.",
          "Os modelos padrão são da OpenAI.",
          "A telemetria fica ligada até `MEM0_TELEMETRY=False`.",
          "Licença: Apache-2.0."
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
        label: "Antes de instalar o Mem0",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Mem0?",
        anchor: "what-is-mem0"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Uso com modelos locais",
        anchor: "local-models"
      },
      {
        label: "Requisitos de hardware",
        anchor: "hardware"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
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
            text: "O Mem0 é uma camada de memória de código aberto que permite a agentes guardar e buscar fatos entre sessões."
          },
          {
            type: "plain-terms",
            text: "Ele anota o que importa nas conversas e devolve à IA na próxima vez, para você não se repetir."
          }
        ],
        items: [
          "Versão mais recente: 2.2.1, de 25 de setembro de 2026; último commit no repositório: 1 de janeiro de 2027.",
          "Só é local depois de ajustar modelo, embeddings e banco vetorial.",
          "A telemetria vai para o PostHog se você não a desligar.",
          "O servidor auto-hospedado não traz provedor Ollama."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta página se baseia apenas em material publicado, lido em 25 de dezembro de 2026 (datas dos commits em 1º de janeiro de 2027). O PromptQuorum não instalou nem executou o Mem0; por isso, qualidade e velocidade não são avaliadas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Mem0",
        content: "**Confira primeiro quatro pontos.**",
        items: [
          "**Modelos:** por padrão a biblioteca usa um modelo da OpenAI e o `text-embedding-3-small`; troque os dois pelo Ollama.",
          "**Telemetria:** o [código-fonte](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) envia eventos ao PostHog; defina `MEM0_TELEMETRY=False`.",
          "**Servidor:** o [servidor próprio](https://github.com/mem0ai/mem0/blob/main/server/main.py) traz OpenAI, Anthropic e Gemini; para usar Ollama é preciso estendê-lo.",
          "**Armazenamento:** por padrão a biblioteca grava em `/tmp/qdrant` e `~/.mem0/history.db`; escolha um caminho durável."
        ]
      },
      overview: {
        id: "what-is-mem0",
        title: "O que é o Mem0?",
        content: [
          "**O Mem0 extrai fatos de uma conversa com um modelo de linguagem, gera vetores e os recupera por busca.** O algoritmo atual só adiciona memórias e não sobrescreve as antigas.",
          "Um [chamado aberto](https://github.com/mem0ai/mem0/issues/4956) relata que assim podem aparecer fatos desatualizados ou contraditórios. É um relato de usuários. Os números de benchmark do README descrevem a plataforma na nuvem, diferente do código aberto."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Escolha a biblioteca da sua linguagem ou o servidor com Docker Compose.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Site",
            "Como obter": "[mem0.ai](https://mem0.ai)"
          },
          {
            "Opção": "Python",
            "Como obter": "`pip install mem0ai` (extra: `mem0ai[nlp]`)"
          },
          {
            "Opção": "Node",
            "Como obter": "`npm install mem0ai`"
          },
          {
            "Opção": "Servidor",
            "Como obter": "pasta `server/`, Docker Compose, painel na porta 3000, API na porta 8888"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[mem0.ai/privacy-policy](https://mem0.ai/privacy-policy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/mem0ai/mem0](https://github.com/mem0ai/mem0), Apache-2.0"
          }
        ],
        note: "A [página de preços](https://mem0.ai/pricing) mostra um plano gratuito e um sob medida para a plataforma na nuvem. O código aberto não tem taxa de licença; chamadas a provedores pagos são cobradas à parte."
      },
      localModels: {
        id: "local-models",
        title: "Uso com modelos locais",
        content: [
          "**O caminho local precisa do Ollama e de um banco vetorial na sua máquina.**"
        ],
        numberedItems: [
          "Instale o Ollama e baixe um modelo de chat e um de embeddings; o [guia](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) usa `llama3.1` e `nomic-embed-text`.",
          "Rode o Qdrant em `localhost:6333`.",
          "Na configuração do Mem0, use Ollama no LLM e no embedder e defina o tamanho do embedding como 768, como no guia.",
          "Defina `MEM0_TELEMETRY=False` antes de iniciar o programa."
        ],
        items: [
          "Um exemplo de Ollama na documentação ainda define uma chave da OpenAI para o embedder; confira se sua configuração cita o Ollama duas vezes.",
          "A qualidade da extração depende do modelo local.",
          "O servidor é outro caminho: o Ollama não está entre os provedores incluídos."
        ]
      },
      hardware: {
        id: "hardware",
        title: "Requisitos de hardware",
        content: "**A memória necessária depende dos seus modelos, porque o Mem0 os usa pelo Ollama ou por um provedor.** O Mem0 não informa um mínimo de RAM ou VRAM.",
        items: [
          "[llama3.1](https://ollama.com/library/llama3.1), o modelo de chat do guia, é um download de 4,9 GB na tag 8B padrão.",
          "[nomic-embed-text](https://ollama.com/library/nomic-embed-text), o modelo de embeddings, é um download de 274 MB.",
          "A biblioteca exige Python 3.10 ou mais recente, ou Node."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: "**Duas chamadas fazem o trabalho do dia a dia: guardar uma conversa e buscar nela.**",
        items: [
          "Guardar: `m.add(\"I'm visiting Paris\", user_id=\"john\")`.",
          "Recuperar: `m.search(query=\"Where is John going?\", filters={\"user_id\": \"john\"}, top_k=3)`.",
          "Listar: `m.get_all(filters={\"user_id\": \"john\"})`.",
          "Coloque as memórias retornadas no prompt de sistema do seu modelo, como no exemplo do [README](https://github.com/mem0ai/mem0#readme)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Com os ajustes padrão, o texto das conversas vai para a OpenAI para extração e embeddings.** Com modelos que o Ollama executa na sua máquina (não os em nuvem) e um Qdrant local, esse texto não vai para a OpenAI; a telemetria se desliga à parte.",
          "O código de telemetria cita, entre outros, o sistema operacional, a versão do Python e os nomes de classe dos componentes. A plataforma na nuvem é operada pela Embedchain, Inc., que sua [política de privacidade](https://mem0.ai/privacy-policy) situa nos Estados Unidos. As memórias podem conter dados pessoais, e o armazenamento e a exclusão são sua responsabilidade. Isto não é aconselhamento jurídico."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: "**A maioria das surpresas vem de um padrão que ficou como estava.**",
        items: [
          "Indicar o Ollama no modelo, mas não nos embeddings: assim eles continuam indo ao provedor padrão.",
          "Manter outro tamanho de embedding: o [guia](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) define 768 para `nomic-embed-text`; ajuste ao seu modelo.",
          "Deixar o banco vetorial em `/tmp/qdrant`, que o sistema pode limpar.",
          "Definir `MEM0_TELEMETRY=False` depois de o programa iniciar: o valor é lido quando o Mem0 é carregado."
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
            Ferramenta: "[Letta](/pt/power-local-llm/letta-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / Apache 2.0",
            "Principal diferença": "Plataforma de agentes com memória integrada"
          },
          {
            Ferramenta: "[Basic Memory](/pt/power-local-llm/basic-memory-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Freemium / AGPL-3.0",
            "Principal diferença": "Memória em arquivos Markdown, usada via MCP"
          }
        ],
        note: "Compare onde cada ferramenta guarda os dados e que modelos exige."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Mem0 é gratuito?",
            a: "O código aberto é gratuito sob Apache-2.0. A plataforma na nuvem tem um plano gratuito e um sob medida, e provedores de modelos pagos cobram à parte."
          },
          {
            q: "O servidor próprio pede login?",
            a: "Segundo a instalação do servidor, a autenticação vem ligada."
          },
          {
            q: "O Mem0 apaga fatos antigos?",
            a: "O algoritmo atual adiciona sem sobrescrever; planeje você mesmo a limpeza do que não vale mais."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Mem0 serve a desenvolvedores que constroem o próprio agente e aceitam configurar modelos, armazenamento e telemetria. Se você quer um servidor próprio com modelos locais sem adaptações, compare antes o Hindsight."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[README do Mem0](https://github.com/mem0ai/mem0#readme) — instalação e padrões",
          "[Código-fonte da telemetria](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) — eventos e desativação",
          "[Guia do companheiro local](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) — configuração com Ollama e Qdrant",
          "[Código-fonte do servidor](https://github.com/mem0ai/mem0/blob/main/server/main.py) — provedores incluídos",
          "[Chamado 4956](https://github.com/mem0ai/mem0/issues/4956) — relato sobre memórias desatualizadas",
          "[Versão 2.2.1](https://github.com/mem0ai/mem0/releases/tag/v2.2.1) — número e data",
          "[Preços do Mem0](https://mem0.ai/pricing) — planos na nuvem",
          "[Política de privacidade do Mem0](https://mem0.ai/privacy-policy) — operadora e país"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Hindsight Review](/pt/power-local-llm/hindsight-review) — servidor de memória com modelos locais",
          "[Letta Review](/pt/power-local-llm/letta-review) — plataforma de agentes com memória",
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
    title: "Mem0レビュー：Ollamaで動かせるAI記憶レイヤー",
    seoTitle: "Mem0レビュー：Ollamaで動かせるAI記憶レイヤー",
    intro: "[Mem0](https://mem0.ai)は、会話から事実を保存し、後で関連するものをAIモデルに渡すオープンソースの記憶レイヤーです。PythonとNodeのライブラリ、自前で動かすサーバー、ホスト型サービスがあります。",
    metaDescription: "Mem0レビュー。AIエージェントの長期記憶を、OllamaとQdrantで手元のPC上で動かす方法と、変更すべき初期設定、使うモデルの容量を解説します。",
    twitterDescription: "Mem0レビュー。AIエージェントの長期記憶を、OllamaとQdrantで手元のPC上で動かす方法と、変更すべき初期設定、使うモデルの容量を解説します。",
    audience: "エージェントやチャットボットにセッションをまたいで記憶させたく、何がローカルで動くかを知りたい開発者。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mem0 セルフホスト",
    targetKeywords: [
      "mem0 セルフホスト",
      "mem0 ollama",
      "mem0 テレメトリ",
      "mem0 ローカル",
      "mem0 インストール",
      "mem0 オープンソース",
      "mem0 openai"
    ],
    current_models_mentioned: [
      "llama3.1",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mem0は、手元のPCで動かせる長期記憶をAIエージェントに与えます。公式文書はモデルと埋め込みにOllama、保存にQdrantを使う構成を示しています。** **この構成にしてテレメトリを無効にしてください。初期設定ではOpenAIを呼び出し、利用状況を送信します。**",
    quickAnswerTop: {
      ja: {
        question: "Mem0はクラウドなしで使えますか。",
        answer: "使えます。公式文書のとおり、モデルと埋め込みにOllama、保存先に手元のQdrantを設定する必要があります。この設定がなければOpenAIを使い、テレメトリは`MEM0_TELEMETRY=False`を指定するまで有効です。",
        bullets: [
          "Python 3.10以降とNode向けのライブラリがあります。",
          "初期モデルはOpenAIのものです。",
          "`MEM0_TELEMETRY=False`を指定するまで送信されます。",
          "ライセンスはApache-2.0です。"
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
        label: "Mem0を導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "Mem0とは",
        anchor: "what-is-mem0"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "ローカルモデルで使う",
        anchor: "local-models"
      },
      {
        label: "ハードウェア要件",
        anchor: "hardware"
      },
      {
        label: "使い方の例",
        anchor: "usage"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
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
            text: "Mem0は、AIエージェントが事実をセッションをまたいで保持し検索できる、オープンソースの記憶レイヤーです。"
          },
          {
            type: "plain-terms",
            text: "会話からメモを取り、次回に役立つものをAIに渡すので、同じ説明を繰り返さずに済みます。"
          }
        ],
        items: [
          "最新版は2.2.1（2026年9月25日公開）、リポジトリの最新コミットは2027年1月1日です。",
          "モデル、埋め込み、ベクトル保存先を変えて初めてローカルになります。",
          "無効にしない限り、テレメトリはPostHogに送られます。",
          "自前サーバーにはOllamaの接続機能が同梱されていません。"
        ],
        callouts: [
          {
            type: "note",
            text: "このページは2026年12月25日（コミット日は2027年1月1日）に閲覧した公開資料のみに基づきます。PromptQuorumはMem0を導入も実行もしていないため、品質と速度は評価していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Mem0を導入する前に",
        content: "**まず次の4点を確認してください。**",
        items: [
          "**モデル：**初期設定はOpenAIのモデルと`text-embedding-3-small`です。両方をOllamaに変えます。",
          "**テレメトリ：**[ソースコード](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py)はPostHogにイベントを送ります。`MEM0_TELEMETRY=False`を指定します。",
          "**サーバー：**[自前サーバー](https://github.com/mem0ai/mem0/blob/main/server/main.py)の同梱はOpenAI、Anthropic、Geminiで、Ollamaには拡張が必要です。",
          "**保存先：**初期設定は`/tmp/qdrant`と`~/.mem0/history.db`です。消えない場所を指定してください。"
        ]
      },
      overview: {
        id: "what-is-mem0",
        title: "Mem0とは",
        content: [
          "**Mem0は言語モデルで会話から事実を抽出し、埋め込みにして検索で呼び出します。**現在の方式は記憶を追加するだけで、古いものを上書きしません。",
          "そのため古い事実や矛盾する事実が出ることがあるという[未解決の報告](https://github.com/mem0ai/mem0/issues/4956)があります。これは利用者の報告です。READMEのベンチマーク値はホスト型サービスのもので、公開コードとは異なります。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**使う言語のライブラリか、Docker Composeのサーバーを選びます。**"
        ],
        columns: [
          "項目",
          "入手先・方法"
        ],
        rows: [
          {
            "項目": "公式サイト",
            "入手先・方法": "[mem0.ai](https://mem0.ai)"
          },
          {
            "項目": "Python",
            "入手先・方法": "`pip install mem0ai`（追加：`mem0ai[nlp]`）"
          },
          {
            "項目": "Node",
            "入手先・方法": "`npm install mem0ai`"
          },
          {
            "項目": "サーバー",
            "入手先・方法": "`server/`フォルダーをDocker Composeで起動。画面はポート3000、APIは8888"
          },
          {
            "項目": "プライバシーポリシー",
            "入手先・方法": "[mem0.ai/privacy-policy](https://mem0.ai/privacy-policy)"
          },
          {
            "項目": "ソースコード",
            "入手先・方法": "[github.com/mem0ai/mem0](https://github.com/mem0ai/mem0)、Apache-2.0"
          }
        ],
        note: "[料金ページ](https://mem0.ai/pricing)にはホスト型の無料プランと個別見積もりプランがあります。公開コードにライセンス料はありませんが、有料モデル提供元の利用料は別にかかります。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルで使う",
        content: [
          "**ローカル構成には、手元のOllamaとベクトル保存先が必要です。**"
        ],
        numberedItems: [
          "Ollamaを入れ、対話モデルと埋め込みモデルを取得します。[手順書](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama)は`llama3.1`と`nomic-embed-text`を使います。",
          "Qdrantを`localhost:6333`で起動します。",
          "Mem0の設定でLLMと埋め込みの両方にOllamaを指定し、手順書どおり次元数を768にします。",
          "プログラム起動前に`MEM0_TELEMETRY=False`を設定します。"
        ],
        items: [
          "文書のOllama例の一つは、埋め込み用にOpenAIのキーを設定したままです。設定で2か所ともOllamaになっているか確認してください。",
          "抽出の品質はローカルモデル次第です。",
          "サーバーは別の経路で、同梱の接続先にOllamaはありません。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "ハードウェア要件",
        content: "**必要なメモリは使うモデルで決まります。Mem0はOllamaやプロバイダー経由でモデルを呼び出すためです。** Mem0自体はRAMやVRAMの最小値を示していません。",
        items: [
          "クックブックのチャットモデル[llama3.1](https://ollama.com/library/llama3.1)は、既定の8Bタグで4.9 GBのダウンロードです。",
          "埋め込みモデル[nomic-embed-text](https://ollama.com/library/nomic-embed-text)は274 MBです。",
          "ライブラリにはPython 3.10以降、またはNodeが必要です。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        content: "**日常の操作は、会話の追加と後からの検索の二つです。**",
        items: [
          "保存：`m.add(\"I'm visiting Paris\", user_id=\"john\")`。",
          "検索：`m.search(query=\"Where is John going?\", filters={\"user_id\": \"john\"}, top_k=3)`。",
          "一覧：`m.get_all(filters={\"user_id\": \"john\"})`。",
          "取得した記憶は、[README](https://github.com/mem0ai/mem0#readme)の例のようにモデルのシステムプロンプトに入れます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**初期設定では、会話の本文が抽出と埋め込みのためにOpenAIへ送られます。**手元でOllamaが実行するモデル（クラウドモデルを除く）とローカルのQdrantなら、本文はOpenAIに送られません。テレメトリは別に停止します。",
          "テレメトリのコードには、OS、Pythonの版、部品のクラス名などが含まれます。ホスト型サービスの運営はEmbedchain, Inc.で、[プライバシーポリシー](https://mem0.ai/privacy-policy)は所在地を米国としています。記憶には個人情報が含まれうるため、保存と削除は利用者の責任です。これは法的助言ではありません。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: "**つまずきの多くは、初期値が残っていることが原因です。**",
        items: [
          "モデルだけOllamaにして埋め込みを指定しないと、埋め込みは既定のプロバイダーに送られます。",
          "埋め込みの次元数が合わないままにすること。[クックブック](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama)は`nomic-embed-text`に768を指定しています。使うモデルに合わせてください。",
          "ベクトル保存先を`/tmp/qdrant`のままにすること。システムが消去する場合があります。",
          "プログラム起動後に`MEM0_TELEMETRY=False`を設定すること。値はMem0の読み込み時に参照されます。"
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
            "ツール": "[Letta](/ja/power-local-llm/letta-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "フリーミアム／Apache 2.0",
            "主な違い": "記憶機能を内蔵したエージェント基盤"
          },
          {
            "ツール": "[Basic Memory](/ja/power-local-llm/basic-memory-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格／ライセンス": "フリーミアム／AGPL-3.0",
            "主な違い": "Markdownファイルの記憶をMCPで利用"
          }
        ],
        note: "データの保存場所と必要なモデルを比べてください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Mem0は無料ですか。",
            a: "公開コードはApache-2.0で無料です。ホスト型には無料と個別見積もりのプランがあり、有料モデルの料金は別です。"
          },
          {
            q: "自前サーバーはログインが必要ですか。",
            a: "サーバーの構成では、認証が初期状態で有効です。"
          },
          {
            q: "古い事実は削除されますか。",
            a: "現在の方式は上書きせず追加します。無効になった情報の整理は自分で計画してください。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "自分でエージェントを作り、モデル、保存先、テレメトリを設定できる開発者に向きます。手を加えずにローカルモデルで使える自前サーバーが欲しいなら、先にHindsightと比べてください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Mem0のREADME](https://github.com/mem0ai/mem0#readme) — 導入方法と初期値",
          "[テレメトリのソースコード](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) — 送信内容と停止方法",
          "[ローカル構成の手順書](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) — OllamaとQdrantの構成",
          "[サーバーのソースコード](https://github.com/mem0ai/mem0/blob/main/server/main.py) — 同梱の接続先",
          "[報告4956](https://github.com/mem0ai/mem0/issues/4956) — 古い記憶に関する利用者の報告",
          "[リリース2.2.1](https://github.com/mem0ai/mem0/releases/tag/v2.2.1) — 版番号と公開日",
          "[Mem0の料金](https://mem0.ai/pricing) — ホスト型のプラン",
          "[Mem0のプライバシーポリシー](https://mem0.ai/privacy-policy) — 運営者と国"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Hindsight Review](/ja/power-local-llm/hindsight-review) — ローカルモデル対応の記憶サーバー",
          "[Letta Review](/ja/power-local-llm/letta-review) — 記憶付きエージェント基盤",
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
    title: "Mem0 评测：可用 Ollama 运行的开源 AI 记忆层",
    seoTitle: "Mem0 评测：可用 Ollama 运行的开源 AI 记忆层",
    intro: "[Mem0](https://mem0.ai) 是开源的记忆层，保存对话中的事实，之后把相关内容交给 AI 模型。提供 Python 和 Node 库、自托管服务以及托管平台。",
    metaDescription: "Mem0 评测：为 AI 智能体提供长期记忆，可用 Ollama 和 Qdrant 在自己的电脑上运行。介绍安装步骤、所需模型大小、需要修改的默认设置与替代方案。",
    twitterDescription: "Mem0 评测：为 AI 智能体提供长期记忆，可用 Ollama 和 Qdrant 在自己的电脑上运行。介绍安装步骤、所需模型大小、需要修改的默认设置与替代方案。",
    audience: "希望智能体或聊天机器人跨会话记住信息，并想弄清哪些部分在本地运行的开发者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mem0 自托管",
    targetKeywords: [
      "mem0 自托管",
      "mem0 ollama",
      "mem0 遥测",
      "mem0 本地",
      "mem0 安装",
      "mem0 开源",
      "mem0 openai"
    ],
    current_models_mentioned: [
      "llama3.1",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mem0 为 AI 智能体提供可在自己电脑上运行的长期记忆：官方文档展示了用 Ollama 运行语言模型和嵌入模型、用 Qdrant 存储的方案。** **请按此配置并关闭遥测，因为默认设置会调用 OpenAI 并发送使用数据。**",
    quickAnswerTop: {
      zh: {
        question: "Mem0 能脱离云服务运行吗？",
        answer: "可以。按照官方文档，把模型和嵌入模型设为 Ollama，并在本机运行 Qdrant。不做此配置时它使用 OpenAI；遥测在设置 `MEM0_TELEMETRY=False` 之前一直开启。",
        bullets: [
          "提供 Python 3.10+ 和 Node 库。",
          "默认模型来自 OpenAI。",
          "设置 `MEM0_TELEMETRY=False` 之前遥测保持开启。",
          "许可证为 Apache-2.0。"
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
        label: "安装 Mem0 之前",
        anchor: "before-you-install"
      },
      {
        label: "Mem0 是什么",
        anchor: "what-is-mem0"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "搭配本地模型运行",
        anchor: "local-models"
      },
      {
        label: "硬件要求",
        anchor: "hardware"
      },
      {
        label: "使用示例",
        anchor: "usage"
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
            text: "Mem0 是开源记忆层，让 AI 智能体跨会话保存并检索事实。"
          },
          {
            type: "plain-terms",
            text: "它从聊天中做笔记，下次把有用的内容交给 AI，省得你重复说明。"
          }
        ],
        items: [
          "最新版本 2.2.1，发布于 2026 年 9 月 25 日；代码仓库最近一次提交为 2027 年 1 月 1 日。",
          "只有改好模型、嵌入和向量库后才算本地运行。",
          "不关闭时，遥测数据发往 PostHog。",
          "自托管服务未内置 Ollama 提供方。"
        ],
        callouts: [
          {
            type: "note",
            text: "本页仅依据 2026 年 12 月 25 日（提交日期于 2027 年 1 月 1 日核对）读取的公开资料。PromptQuorum 未安装或运行 Mem0，因此不评价其质量和速度。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Mem0 之前",
        content: "**先确认以下四点。**",
        items: [
          "**模型：**库默认使用 OpenAI 模型和 `text-embedding-3-small`，两者都要改为 Ollama。",
          "**遥测：**[源代码](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py)会向 PostHog 发送事件，请设置 `MEM0_TELEMETRY=False`。",
          "**服务端：**[自托管服务](https://github.com/mem0ai/mem0/blob/main/server/main.py)内置 OpenAI、Anthropic 和 Gemini，接 Ollama 需要自行扩展。",
          "**存储：**默认写入 `/tmp/qdrant` 和 `~/.mem0/history.db`，请换成持久目录。"
        ]
      },
      overview: {
        id: "what-is-mem0",
        title: "Mem0 是什么",
        content: [
          "**Mem0 用语言模型从对话中提取事实，生成向量并通过搜索取回。**当前算法只新增记忆，不覆盖旧内容。",
          "一条[未关闭的问题](https://github.com/mem0ai/mem0/issues/4956)反映，这样可能返回过时或相互矛盾的事实。这是用户报告。README 中的基准数字针对托管平台，与开源代码不同。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**按语言选择库，或用 Docker Compose 运行服务端。**"
        ],
        columns: [
          "项目",
          "获取途径"
        ],
        rows: [
          {
            "项目": "官网",
            "获取途径": "[mem0.ai](https://mem0.ai)"
          },
          {
            "项目": "Python",
            "获取途径": "`pip install mem0ai`（扩展：`mem0ai[nlp]`）"
          },
          {
            "项目": "Node",
            "获取途径": "`npm install mem0ai`"
          },
          {
            "项目": "服务端",
            "获取途径": "`server/` 目录，Docker Compose，控制台端口 3000，API 端口 8888"
          },
          {
            "项目": "隐私政策",
            "获取途径": "[mem0.ai/privacy-policy](https://mem0.ai/privacy-policy)"
          },
          {
            "项目": "源代码",
            "获取途径": "[github.com/mem0ai/mem0](https://github.com/mem0ai/mem0)，Apache-2.0"
          }
        ],
        note: "[价格页面](https://mem0.ai/pricing)显示托管平台有免费套餐和定制套餐。开源代码不收授权费，调用付费模型服务另行计费。"
      },
      localModels: {
        id: "local-models",
        title: "搭配本地模型运行",
        content: [
          "**本地方案需要本机的 Ollama 和向量库。**"
        ],
        numberedItems: [
          "安装 Ollama，下载对话模型和嵌入模型；[示例教程](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama)使用 `llama3.1` 和 `nomic-embed-text`。",
          "在 `localhost:6333` 运行 Qdrant。",
          "在 Mem0 配置中让 LLM 和嵌入都使用 Ollama，并按教程把向量维度设为 768。",
          "在程序启动前设置 `MEM0_TELEMETRY=False`。"
        ],
        items: [
          "文档里有一个 Ollama 示例仍为嵌入设置了 OpenAI 密钥，请确认配置中两处都是 Ollama。",
          "提取质量取决于本地模型。",
          "服务端是另一条路线，内置提供方里没有 Ollama。"
        ]
      },
      hardware: {
        id: "hardware",
        title: "硬件要求",
        content: "**需要多少内存取决于所用模型，因为 Mem0 通过 Ollama 或服务商调用模型。** Mem0 本身没有给出内存或显存下限。",
        items: [
          "教程中的对话模型 [llama3.1](https://ollama.com/library/llama3.1) 默认 8B 标签下载约 4.9 GB。",
          "嵌入模型 [nomic-embed-text](https://ollama.com/library/nomic-embed-text) 下载约 274 MB。",
          "该库需要 Python 3.10 或更高版本，或 Node。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: "**日常使用主要是两个调用：写入对话，之后检索。**",
        items: [
          "写入：`m.add(\"I'm visiting Paris\", user_id=\"john\")`。",
          "检索：`m.search(query=\"Where is John going?\", filters={\"user_id\": \"john\"}, top_k=3)`。",
          "列出：`m.get_all(filters={\"user_id\": \"john\"})`。",
          "像 [README](https://github.com/mem0ai/mem0#readme) 示例那样，把返回的记忆放进模型的系统提示词。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**默认设置下，对话文本会发给 OpenAI 做提取和嵌入。**若使用 Ollama 在本机运行的模型（非其云端模型）和本地 Qdrant，这些文本不会发给 OpenAI；遥测需另行关闭。",
          "遥测代码记录的事件信息包括操作系统、Python 版本和组件类名等。托管平台由 Embedchain, Inc. 运营，其[隐私政策](https://mem0.ai/privacy-policy)称公司位于美国。记忆中可能含有个人信息，存储和删除由使用者负责。本文不构成法律建议。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: "**多数意外来自保留了默认值。**",
        items: [
          "只把语言模型设为 Ollama、没有设置嵌入模型：嵌入请求仍会发给默认服务商。",
          "嵌入维度不匹配：[教程](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama)为 `nomic-embed-text` 设置 768，请按所用模型调整。",
          "把向量库留在 `/tmp/qdrant`，系统可能清空该目录。",
          "程序启动后才设置 `MEM0_TELEMETRY=False`：该值在加载 Mem0 时读取。"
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
            "工具": "[Letta](/zh/power-local-llm/letta-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费增值／Apache 2.0",
            "主要区别": "内置记忆的智能体平台"
          },
          {
            "工具": "[Basic Memory](/zh/power-local-llm/basic-memory-review)",
            "平台": "Mac, Windows, Linux",
            "价格／许可证": "免费增值／AGPL-3.0",
            "主要区别": "以 Markdown 文件保存记忆，经 MCP 调用"
          }
        ],
        note: "请比较各工具的数据存放位置和所需模型。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Mem0 免费吗？",
            a: "开源代码按 Apache-2.0 免费提供。托管平台有免费和定制套餐，付费模型服务另行收费。"
          },
          {
            q: "自托管服务需要登录吗？",
            a: "按服务端的配置，身份验证默认开启。"
          },
          {
            q: "Mem0 会删除旧事实吗？",
            a: "当前算法只新增不覆盖，过期信息的清理需要你自己安排。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "适合自己搭建智能体、愿意配置模型、存储和遥测的开发者。如果想要无需改造就能用本地模型的自托管服务，建议先对比 Hindsight。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Mem0 README](https://github.com/mem0ai/mem0#readme) — 安装方式与默认值",
          "[遥测源代码](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) — 事件内容与关闭方法",
          "[本地示例教程](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) — Ollama 与 Qdrant 配置",
          "[服务端源代码](https://github.com/mem0ai/mem0/blob/main/server/main.py) — 内置提供方",
          "[问题 4956](https://github.com/mem0ai/mem0/issues/4956) — 关于过时记忆的用户报告",
          "[2.2.1 版本发布](https://github.com/mem0ai/mem0/releases/tag/v2.2.1) — 版本号与日期",
          "[Mem0 价格](https://mem0.ai/pricing) — 托管套餐",
          "[Mem0 隐私政策](https://mem0.ai/privacy-policy) — 运营方与国家"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Hindsight Review](/zh/power-local-llm/hindsight-review) — 支持本地模型的记忆服务",
          "[Letta Review](/zh/power-local-llm/letta-review) — 带记忆的智能体平台",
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
    title: "مراجعة Mem0: ذاكرة مفتوحة المصدر للوكلاء مع Ollama",
    seoTitle: "مراجعة Mem0: ذاكرة مفتوحة المصدر للوكلاء مع Ollama",
    intro: "[Mem0](https://mem0.ai) طبقة ذاكرة مفتوحة المصدر تحفظ الحقائق من المحادثات وتعيد المناسب منها لاحقًا إلى نموذج الذكاء الاصطناعي. تتوفر مكتبةً لـ Python وNode، وخادمًا تستضيفه بنفسك، ومنصة مستضافة.",
    metaDescription: "مراجعة Mem0: ذاكرة طويلة الأمد لوكلاء الذكاء الاصطناعي تعمل مع Ollama وQdrant على جهازك. خطوات الإعداد وأحجام النماذج والإعدادات التي تغيّرها.",
    twitterDescription: "مراجعة Mem0: ذاكرة طويلة الأمد لوكلاء الذكاء الاصطناعي تعمل مع Ollama وQdrant على جهازك. خطوات الإعداد وأحجام النماذج والإعدادات التي تغيّرها.",
    audience: "المطورون الذين يريدون أن يتذكر وكيلهم المعلومات بين الجلسات ويريدون معرفة ما يعمل محليًا.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mem0 استضافة ذاتية",
    targetKeywords: [
      "mem0 استضافة ذاتية",
      "mem0 ollama",
      "mem0 telemetry",
      "mem0 محلي",
      "تثبيت mem0",
      "mem0 مفتوح المصدر",
      "mem0 openai"
    ],
    current_models_mentioned: [
      "llama3.1",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يمنح Mem0 وكلاء الذكاء الاصطناعي ذاكرة طويلة الأمد يمكنك تشغيلها على جهازك: توضّح الوثائق استخدام Ollama للنموذج والتضمين، وQdrant للتخزين.** **اضبطه بهذه الطريقة وأوقف القياس عن بُعد، لأن الإعدادات الافتراضية تستدعي OpenAI وترسل بيانات الاستخدام.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Mem0 دون خدمة سحابية؟",
        answer: "نعم، إذا ضبطت المكتبة على Ollama للنموذج والتضمين وعلى Qdrant على جهازك، كما توضّح الوثائق. من دون هذا الضبط تستخدم OpenAI، ويبقى القياس عن بُعد مفعّلًا إلى أن تضبط `MEM0_TELEMETRY=False`.",
        bullets: [
          "مكتبات لـ Python 3.10 أو أحدث ولـ Node.",
          "النماذج الافتراضية من OpenAI.",
          "يبقى الإرسال مفعّلًا حتى تضبط `MEM0_TELEMETRY=False`.",
          "الرخصة: Apache-2.0."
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
        label: "قبل تثبيت Mem0",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Mem0؟",
        anchor: "what-is-mem0"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "التشغيل مع نماذج محلية",
        anchor: "local-models"
      },
      {
        label: "متطلبات العتاد",
        anchor: "hardware"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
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
            text: "Mem0 طبقة ذاكرة مفتوحة المصدر تتيح للوكلاء حفظ الحقائق والبحث فيها عبر الجلسات."
          },
          {
            type: "plain-terms",
            text: "يدوّن ملاحظات من محادثاتك ويعيد المفيد منها إلى النموذج في المرة التالية، فلا تكرر كلامك."
          }
        ],
        items: [
          "أحدث إصدار: 2.2.1 بتاريخ 25 سبتمبر 2026؛ وآخر تعديل في المستودع في 1 يناير 2027.",
          "لا يصبح محليًا إلا بعد ضبط النموذج والتضمينات وقاعدة المتجهات.",
          "تُرسل بيانات القياس إلى PostHog ما لم توقفها.",
          "الخادم الذاتي لا يتضمن مزوّد Ollama."
        ],
        callouts: [
          {
            type: "note",
            text: "تعتمد هذه الصفحة على مواد منشورة فقط، قُرئت في 25 ديسمبر 2026 (تواريخ الإيداعات في 1 يناير 2027). لم يثبّت PromptQuorum أداة Mem0 ولم يشغّلها، ولذلك لا يقيّم جودتها أو سرعتها."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Mem0",
        content: "**تحقّق أولًا من أربع نقاط.**",
        items: [
          "**النماذج:** تستخدم المكتبة افتراضيًا نموذجًا من OpenAI و`text-embedding-3-small`؛ حوّل الاثنين إلى Ollama.",
          "**القياس عن بُعد:** ترسل [الشيفرة](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) أحداثًا إلى PostHog؛ اضبط `MEM0_TELEMETRY=False`.",
          "**الخادم:** يتضمن [الخادم الذاتي](https://github.com/mem0ai/mem0/blob/main/server/main.py) OpenAI وAnthropic وGemini، وإضافة Ollama تتطلب توسيعه.",
          "**التخزين:** تكتب المكتبة افتراضيًا في `/tmp/qdrant` و`~/.mem0/history.db`؛ اختر مسارًا دائمًا."
        ]
      },
      overview: {
        id: "what-is-mem0",
        title: "ما هو Mem0؟",
        content: [
          "**يستخلص Mem0 الحقائق من المحادثة بنموذج لغوي ويحوّلها إلى متجهات ويسترجعها بالبحث.** والخوارزمية الحالية تضيف الذكريات دون الكتابة فوق السابقة.",
          "يفيد [بلاغ مفتوح](https://github.com/mem0ai/mem0/issues/4956) بأن ذلك قد يُظهر حقائق قديمة أو متناقضة. وهذا تقرير من مستخدمين. وأرقام الأداء في ملف README تخص المنصة المستضافة المختلفة عن الشيفرة المفتوحة."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**اختر مكتبة لغتك أو الخادم عبر Docker Compose.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[mem0.ai](https://mem0.ai)"
          },
          {
            "الخيار": "Python",
            "طريقة الحصول": "`pip install mem0ai` (إضافة: `mem0ai[nlp]`)"
          },
          {
            "الخيار": "Node",
            "طريقة الحصول": "`npm install mem0ai`"
          },
          {
            "الخيار": "الخادم",
            "طريقة الحصول": "مجلد `server/` عبر Docker Compose، اللوحة على المنفذ 3000 وواجهة API على 8888"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[mem0.ai/privacy-policy](https://mem0.ai/privacy-policy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/mem0ai/mem0](https://github.com/mem0ai/mem0) برخصة Apache-2.0"
          }
        ],
        note: "تعرض [صفحة الأسعار](https://mem0.ai/pricing) خطة مجانية وخطة مخصصة للمنصة المستضافة. لا رسوم ترخيص على الشيفرة المفتوحة، أما استدعاءات المزوّدين المدفوعين فتُحتسب منفصلة."
      },
      localModels: {
        id: "local-models",
        title: "التشغيل مع نماذج محلية",
        content: [
          "**يتطلب المسار المحلي Ollama وقاعدة متجهات على جهازك.**"
        ],
        numberedItems: [
          "ثبّت Ollama ونزّل نموذج محادثة ونموذج تضمين؛ ويستخدم [الدليل](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) `llama3.1` و`nomic-embed-text`.",
          "شغّل Qdrant على `localhost:6333`.",
          "في إعداد Mem0 اختر Ollama للنموذج وللتضمين، واضبط حجم التضمين على 768 كما في الدليل.",
          "اضبط `MEM0_TELEMETRY=False` قبل تشغيل البرنامج."
        ],
        items: [
          "ما زال أحد أمثلة Ollama في الوثائق يضبط مفتاح OpenAI للتضمين؛ تأكد من أن إعدادك يذكر Ollama في الموضعين.",
          "تعتمد جودة الاستخلاص على النموذج المحلي.",
          "الخادم مسار مختلف: Ollama ليس ضمن مزوّديه المضمَّنين."
        ]
      },
      hardware: {
        id: "hardware",
        title: "متطلبات العتاد",
        content: "**تحدّد نماذجك مقدار الذاكرة المطلوب، لأن Mem0 يستدعيها عبر Ollama أو عبر مزوّد.** ولا يذكر Mem0 حدًا أدنى من RAM أو VRAM.",
        items: [
          "نموذج المحادثة [llama3.1](https://ollama.com/library/llama3.1) المستخدم في الدليل حجم تنزيله 4.9 GB بوسم 8B الافتراضي.",
          "نموذج التضمين [nomic-embed-text](https://ollama.com/library/nomic-embed-text) حجم تنزيله 274 MB.",
          "تحتاج المكتبة إلى Python 3.10 أو أحدث، أو إلى Node."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: "**استدعاءان يقومان بالعمل اليومي: حفظ المحادثة ثم البحث فيها لاحقًا.**",
        items: [
          "الحفظ: `m.add(\"I'm visiting Paris\", user_id=\"john\")`.",
          "الاسترجاع: `m.search(query=\"Where is John going?\", filters={\"user_id\": \"john\"}, top_k=3)`.",
          "العرض: `m.get_all(filters={\"user_id\": \"john\"})`.",
          "ضع الذكريات المسترجعة في موجّه النظام لنموذجك، كما في مثال [README](https://github.com/mem0ai/mem0#readme)."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**مع الإعدادات الافتراضية يُرسل نص المحادثات إلى OpenAI للاستخلاص والتضمين.** ومع نماذج يشغّلها Ollama على جهازك (لا نماذجه السحابية) وQdrant محلي لا يُرسل النص إلى OpenAI، ويُوقف القياس عن بُعد بصورة منفصلة.",
          "تذكر شيفرة القياس ضمن تفاصيل الأحداث نظام التشغيل وإصدار Python وأسماء أصناف المكوّنات. وتشغّل المنصةَ المستضافة شركة Embedchain, Inc. التي تقول [سياسة الخصوصية](https://mem0.ai/privacy-policy) إن مقرها في الولايات المتحدة. قد تحتوي الذكريات بيانات شخصية، وأنت مسؤول عن تخزينها وحذفها. ولا يُعد هذا استشارة قانونية."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: "**معظم المفاجآت سببها إعداد افتراضي بقي كما هو.**",
        items: [
          "تحديد Ollama للنموذج دون التضمين: عندها تبقى طلبات التضمين موجّهة إلى المزوّد الافتراضي.",
          "إبقاء حجم تضمين غير مناسب: يضبط [الدليل](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) القيمة 768 لنموذج `nomic-embed-text`، فاجعلها مطابقة لنموذجك.",
          "ترك قاعدة المتجهات في `/tmp/qdrant` التي قد يمسحها النظام.",
          "ضبط `MEM0_TELEMETRY=False` بعد تشغيل البرنامج: تُقرأ القيمة عند تحميل Mem0."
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
            "الأداة": "[Letta](/ar/power-local-llm/letta-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني جزئيًا / Apache 2.0",
            "الفرق الرئيسي": "منصة وكلاء بذاكرة مدمجة"
          },
          {
            "الأداة": "[Basic Memory](/ar/power-local-llm/basic-memory-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الرخصة": "مجاني جزئيًا / AGPL-3.0",
            "الفرق الرئيسي": "ذاكرة في ملفات Markdown عبر MCP"
          }
        ],
        note: "قارن مكان تخزين البيانات والنماذج المطلوبة لكل أداة."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Mem0 مجاني؟",
            a: "الشيفرة المفتوحة مجانية برخصة Apache-2.0. وللمنصة المستضافة خطة مجانية وأخرى مخصصة، ويحاسب مزوّدو النماذج المدفوعة بشكل منفصل."
          },
          {
            q: "هل يتطلب الخادم الذاتي تسجيل دخول؟",
            a: "وفق إعداد الخادم تكون المصادقة مفعّلة افتراضيًا."
          },
          {
            q: "هل يحذف Mem0 الحقائق القديمة؟",
            a: "الخوارزمية الحالية تضيف دون كتابة فوق السابق، فخطّط بنفسك لإزالة ما لم يعد صحيحًا."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Mem0 المطورين الذين يبنون وكيلهم بأنفسهم ويقبلون ضبط النماذج والتخزين والقياس. وإن أردت خادمًا ذاتيًا بنماذج محلية دون تعديلات فقارن Hindsight أولًا."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[ملف README لـ Mem0](https://github.com/mem0ai/mem0#readme) — طرق التثبيت والإعدادات الافتراضية",
          "[شيفرة القياس عن بُعد](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) — الأحداث وطريقة الإيقاف",
          "[دليل المرافق المحلي](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) — إعداد Ollama وQdrant",
          "[شيفرة الخادم](https://github.com/mem0ai/mem0/blob/main/server/main.py) — المزوّدون المضمَّنون",
          "[البلاغ 4956](https://github.com/mem0ai/mem0/issues/4956) — تقرير مستخدم عن ذكريات قديمة",
          "[الإصدار 2.2.1](https://github.com/mem0ai/mem0/releases/tag/v2.2.1) — رقم الإصدار وتاريخه",
          "[أسعار Mem0](https://mem0.ai/pricing) — خطط المنصة",
          "[سياسة خصوصية Mem0](https://mem0.ai/privacy-policy) — المشغّل والبلد"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءة ذات صلة",
        items: [
          "[Hindsight Review](/ar/power-local-llm/hindsight-review) — خادم ذاكرة بنماذج محلية",
          "[Letta Review](/ar/power-local-llm/letta-review) — منصة وكلاء بذاكرة",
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
    title: "Mem0 리뷰: Ollama로 돌리는 오픈소스 에이전트 메모리",
    seoTitle: "Mem0 리뷰: Ollama로 돌리는 오픈소스 에이전트 메모리",
    intro: "[Mem0](https://mem0.ai)는 대화에서 사실을 저장해 두었다가 관련 내용을 AI 모델에 다시 전달하는 오픈소스 기억 계층입니다. Python·Node 라이브러리, 자체 호스팅 서버, 호스팅 플랫폼이 있습니다.",
    metaDescription: "Mem0 리뷰: Ollama와 Qdrant로 내 컴퓨터에서 운영할 수 있는 AI 에이전트 장기 기억입니다. 설정 단계, 모델 용량, 바꿔야 할 기본값을 정리했습니다.",
    twitterDescription: "Mem0 리뷰: Ollama와 Qdrant로 내 컴퓨터에서 운영할 수 있는 AI 에이전트 장기 기억입니다. 설정 단계, 모델 용량, 바꿔야 할 기본값을 정리했습니다.",
    audience: "에이전트나 챗봇이 세션을 넘어 정보를 기억하게 하려 하며 무엇이 로컬에서 도는지 알고 싶은 개발자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "mem0 셀프호스팅",
    targetKeywords: [
      "mem0 셀프호스팅",
      "mem0 ollama",
      "mem0 원격 분석",
      "mem0 로컬",
      "mem0 설치",
      "mem0 오픈소스",
      "mem0 openai"
    ],
    current_models_mentioned: [
      "llama3.1",
      "nomic-embed-text"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mem0는 AI 에이전트에 내 컴퓨터에서 운영할 수 있는 장기 기억을 제공합니다. 공식 문서는 모델과 임베딩에 Ollama, 저장에 Qdrant를 쓰는 구성을 보여 줍니다.** **이렇게 설정하고 텔레메트리를 끄십시오. 기본값은 OpenAI를 호출하고 사용 데이터를 전송합니다.**",
    quickAnswerTop: {
      ko: {
        question: "Mem0는 클라우드 없이 쓸 수 있습니까?",
        answer: "가능합니다. 공식 문서처럼 모델과 임베딩을 Ollama로, 저장소를 내 컴퓨터의 Qdrant로 설정해야 합니다. 이 설정이 없으면 OpenAI를 사용하며, 텔레메트리는 `MEM0_TELEMETRY=False`를 지정하기 전까지 켜져 있습니다.",
        bullets: [
          "Python 3.10 이상과 Node용 라이브러리가 있습니다.",
          "기본 모델은 OpenAI 모델입니다.",
          "`MEM0_TELEMETRY=False`를 설정하기 전까지 전송됩니다.",
          "라이선스는 Apache-2.0입니다."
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
        label: "Mem0 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Mem0란",
        anchor: "what-is-mem0"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "로컬 모델로 실행하기",
        anchor: "local-models"
      },
      {
        label: "하드웨어 요구 사항",
        anchor: "hardware"
      },
      {
        label: "사용 예",
        anchor: "usage"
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
            text: "Mem0는 AI 에이전트가 세션을 넘어 사실을 보관하고 검색하게 해 주는 오픈소스 기억 계층입니다."
          },
          {
            type: "plain-terms",
            text: "대화에서 메모를 남겨 다음에 유용한 내용을 AI에 건네므로 같은 말을 반복하지 않아도 됩니다."
          }
        ],
        items: [
          "최신 버전은 2.2.1(2026년 9월 25일 공개), 저장소의 최신 커밋은 2027년 1월 1일입니다.",
          "모델, 임베딩, 벡터 저장소를 바꿔야 로컬이 됩니다.",
          "끄지 않으면 원격 분석이 PostHog로 전송됩니다.",
          "자체 호스팅 서버에는 Ollama 공급자가 들어 있지 않습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 페이지는 2026년 12월 25일(커밋 날짜는 2027년 1월 1일)에 읽은 공개 자료만을 근거로 합니다. PromptQuorum은 Mem0를 설치하거나 실행하지 않았으므로 품질과 속도는 평가하지 않습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Mem0 설치 전에",
        content: "**먼저 네 가지를 확인하시기 바랍니다.**",
        items: [
          "**모델:** 라이브러리 기본값은 OpenAI 모델과 `text-embedding-3-small`입니다. 둘 다 Ollama로 바꿉니다.",
          "**원격 분석:** [소스 코드](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py)는 PostHog로 이벤트를 보냅니다. `MEM0_TELEMETRY=False`를 설정합니다.",
          "**서버:** [자체 서버](https://github.com/mem0ai/mem0/blob/main/server/main.py)에는 OpenAI, Anthropic, Gemini가 포함되며 Ollama는 확장해야 합니다.",
          "**저장:** 기본 경로는 `/tmp/qdrant`와 `~/.mem0/history.db`입니다. 지워지지 않는 경로를 지정하시기 바랍니다."
        ]
      },
      overview: {
        id: "what-is-mem0",
        title: "Mem0란",
        content: [
          "**Mem0는 언어 모델로 대화에서 사실을 뽑아 임베딩하고 검색으로 불러옵니다.** 현재 알고리즘은 기억을 추가만 하며 이전 것을 덮어쓰지 않습니다.",
          "이 때문에 오래되었거나 모순된 사실이 나올 수 있다는 [미해결 이슈](https://github.com/mem0ai/mem0/issues/4956)가 있습니다. 사용자 보고입니다. README의 벤치마크 수치는 호스팅 플랫폼 기준이며 오픈소스 코드와 다릅니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**사용 언어의 라이브러리나 Docker Compose 서버를 고릅니다.**"
        ],
        columns: [
          "항목",
          "방법"
        ],
        rows: [
          {
            "항목": "웹사이트",
            "방법": "[mem0.ai](https://mem0.ai)"
          },
          {
            "항목": "Python",
            "방법": "`pip install mem0ai` (추가: `mem0ai[nlp]`)"
          },
          {
            "항목": "Node",
            "방법": "`npm install mem0ai`"
          },
          {
            "항목": "서버",
            "방법": "`server/` 폴더, Docker Compose, 대시보드 3000 포트, API 8888 포트"
          },
          {
            "항목": "개인정보 처리방침",
            "방법": "[mem0.ai/privacy-policy](https://mem0.ai/privacy-policy)"
          },
          {
            "항목": "소스 코드",
            "방법": "[github.com/mem0ai/mem0](https://github.com/mem0ai/mem0), Apache-2.0"
          }
        ],
        note: "[요금 페이지](https://mem0.ai/pricing)는 호스팅 플랫폼의 무료 요금제와 맞춤 요금제를 보여 줍니다. 오픈소스 코드에는 라이선스 비용이 없으며 유료 모델 공급자 호출 비용은 별도입니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델로 실행하기",
        content: [
          "**로컬 구성에는 내 컴퓨터의 Ollama와 벡터 저장소가 필요합니다.**"
        ],
        numberedItems: [
          "Ollama를 설치하고 대화 모델과 임베딩 모델을 받습니다. [안내서](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama)는 `llama3.1`과 `nomic-embed-text`를 씁니다.",
          "`localhost:6333`에서 Qdrant를 실행합니다.",
          "Mem0 설정에서 LLM과 임베더 모두 Ollama로 지정하고 안내서대로 임베딩 크기를 768로 맞춥니다.",
          "프로그램 시작 전에 `MEM0_TELEMETRY=False`를 설정합니다."
        ],
        items: [
          "문서의 Ollama 예제 하나는 임베더에 여전히 OpenAI 키를 설정합니다. 설정의 두 곳 모두 Ollama인지 확인하시기 바랍니다.",
          "추출 품질은 로컬 모델에 달려 있습니다.",
          "서버는 다른 경로입니다. 포함된 공급자에 Ollama가 없습니다."
        ]
      },
      hardware: {
        id: "hardware",
        title: "하드웨어 요구 사항",
        content: "**필요한 메모리는 사용하는 모델이 결정합니다. Mem0는 Ollama나 제공업체를 통해 모델을 호출하기 때문입니다.** Mem0 자체는 RAM이나 VRAM 최소 사양을 밝히지 않습니다.",
        items: [
          "쿡북의 대화 모델 [llama3.1](https://ollama.com/library/llama3.1)은 기본 8B 태그 기준 4.9 GB를 내려받습니다.",
          "임베딩 모델 [nomic-embed-text](https://ollama.com/library/nomic-embed-text)는 274 MB입니다.",
          "라이브러리에는 Python 3.10 이상 또는 Node가 필요합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예",
        content: "**일상적인 작업은 대화를 저장하고 나중에 검색하는 두 가지 호출입니다.**",
        items: [
          "저장: `m.add(\"I'm visiting Paris\", user_id=\"john\")`.",
          "검색: `m.search(query=\"Where is John going?\", filters={\"user_id\": \"john\"}, top_k=3)`.",
          "목록: `m.get_all(filters={\"user_id\": \"john\"})`.",
          "[README](https://github.com/mem0ai/mem0#readme) 예제처럼 돌려받은 기억을 모델의 시스템 프롬프트에 넣습니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**기본 설정에서는 대화 본문이 추출과 임베딩을 위해 OpenAI로 전송됩니다.** 내 컴퓨터에서 Ollama가 실행하는 모델(클라우드 모델 제외)과 로컬 Qdrant를 쓰면 이 본문은 OpenAI로 가지 않습니다. 원격 분석은 따로 꺼야 합니다.",
          "원격 분석 코드는 운영체제, Python 버전, 구성 요소의 클래스 이름 등을 이벤트 정보로 담습니다. 호스팅 플랫폼은 Embedchain, Inc.가 운영하며 [개인정보 처리방침](https://mem0.ai/privacy-policy)은 소재지를 미국으로 밝힙니다. 기억에는 개인정보가 들어갈 수 있고 보관과 삭제 책임은 이용자에게 있습니다. 이 글은 법률 자문이 아닙니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        content: "**예상치 못한 동작은 대부분 남아 있는 기본값에서 생깁니다.**",
        items: [
          "모델만 Ollama로 지정하고 임베딩은 지정하지 않으면 임베딩 요청은 계속 기본 제공업체로 갑니다.",
          "맞지 않는 임베딩 차원을 그대로 두는 경우입니다. [쿡북](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama)은 `nomic-embed-text`에 768을 지정하므로 모델에 맞춰 조정하십시오.",
          "벡터 저장소를 시스템이 비울 수 있는 `/tmp/qdrant`에 두는 경우입니다.",
          "프로그램을 시작한 뒤에 `MEM0_TELEMETRY=False`를 설정하는 경우입니다. 이 값은 Mem0를 불러올 때 읽습니다."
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
            "도구": "[Letta](/ko/power-local-llm/letta-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / Apache 2.0",
            "핵심 차이": "기억이 내장된 에이전트 플랫폼"
          },
          {
            "도구": "[Basic Memory](/ko/power-local-llm/basic-memory-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "부분 유료 / AGPL-3.0",
            "핵심 차이": "Markdown 파일 기억을 MCP로 사용"
          }
        ],
        note: "도구마다 데이터 저장 위치와 필요한 모델을 비교하시기 바랍니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Mem0는 무료입니까?",
            a: "오픈소스 코드는 Apache-2.0으로 무료입니다. 호스팅 플랫폼에는 무료와 맞춤 요금제가 있고 유료 모델 비용은 별도입니다."
          },
          {
            q: "자체 서버는 로그인이 필요합니까?",
            a: "서버 구성상 인증이 기본으로 켜져 있습니다."
          },
          {
            q: "Mem0는 오래된 사실을 지웁니까?",
            a: "현재 알고리즘은 덮어쓰지 않고 추가하므로 유효하지 않은 정보의 정리는 직접 계획해야 합니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "직접 에이전트를 만들고 모델, 저장소, 원격 분석을 설정할 수 있는 개발자에게 맞습니다. 손대지 않고 로컬 모델을 쓰는 자체 서버를 원한다면 먼저 Hindsight와 비교하시기 바랍니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Mem0 README](https://github.com/mem0ai/mem0#readme) — 설치 방법과 기본값",
          "[원격 분석 소스 코드](https://github.com/mem0ai/mem0/blob/main/mem0/memory/telemetry.py) — 이벤트와 끄는 방법",
          "[로컬 컴패니언 안내서](https://docs.mem0.ai/cookbooks/companions/local-companion-ollama) — Ollama와 Qdrant 설정",
          "[서버 소스 코드](https://github.com/mem0ai/mem0/blob/main/server/main.py) — 포함된 공급자",
          "[이슈 4956](https://github.com/mem0ai/mem0/issues/4956) — 오래된 기억에 관한 사용자 보고",
          "[릴리스 2.2.1](https://github.com/mem0ai/mem0/releases/tag/v2.2.1) — 버전과 날짜",
          "[Mem0 요금](https://mem0.ai/pricing) — 호스팅 요금제",
          "[Mem0 개인정보 처리방침](https://mem0.ai/privacy-policy) — 운영사와 국가"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Hindsight Review](/ko/power-local-llm/hindsight-review) — 로컬 모델을 쓰는 기억 서버",
          "[Letta Review](/ko/power-local-llm/letta-review) — 기억을 갖춘 에이전트 플랫폼",
          "[Basic Memory Review](/ko/power-local-llm/basic-memory-review) — MCP로 쓰는 Markdown 기억",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 전체 로컬 AI 도구 목록"
        ]
      }
    }
  }
}
