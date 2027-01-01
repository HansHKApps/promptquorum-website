// TradingAgents Review: command-line research agent for markets (Tauric Research)
// Slug: tradingagents-review. Companion to: vibe-research-review, agent-zero-review
// Sources (read 2026-12-25, no hands-on testing): tauric.ai (+/terms, /privacy), docs.tauric.ai limits page, GitHub README, docs/, src/data/routes.ts, release 1.0.4 (2026-12-23).
// Neutral finance wording: no return claims; not investment advice. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://tauric.ai",
    nugget: {
      angle: "numbered source for every figure",
      fact: "Each figure in an answer carries a number that points to the tool, the data origin and the date, per the usage guide.",
      sourceUrl: "https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md",
      readDate: "2027-01-01"
    },
    title: "TradingAgents Review: Tauric Research Agent That Cites Figures",
    seoTitle: "TradingAgents Review: Tauric Research Agent, Cited Figures",
    intro: "TradingAgents is an Apache-2.0 command-line agent from Tauric Research that researches companies and markets. This review covers installation, local model servers, data sources, usage, common problems and alternatives, based on the repository, documentation and policies read on 1 January 2027.",
    metaDescription: "TradingAgents review: Tauric Research’s open-source terminal agent numbers every figure with its source. Setup, local models, data key and limits.",
    twitterDescription: "TradingAgents review: Tauric Research’s open-source terminal agent numbers every figure with its source. Setup, local models, data key and limits.",
    audience: "Developers and self-directed researchers on macOS or Linux who want to know what a local model covers before installing.",
    readTime: "4 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "tradingagents review",
    targetKeywords: [
      "tradingagents review",
      "tradingagents ollama",
      "tradingagents local llm",
      "tauric api key",
      "ai stock research agent"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Linux"
    ],
    leadAnswerBlock: "**TradingAgents, from Tauric Research, marks each figure in its answers with a numbered source and date, so you can check where a number came from.** It runs in the terminal on macOS and Linux and works with a model on your own server. Company filings, statements and news need a Tauric API key. Research output only, not investment advice.",
    quickAnswerTop: {
      en: {
        question: "What is TradingAgents best at?",
        answer: "Sourced market research in the terminal: every figure in an answer carries a numbered reference showing the tool, the data origin and the date.",
        bullets: [
          "Latest release 1.0.4 of 23 December 2026; repository updated 29 December 2026.",
          "Models: Tauric, a ChatGPT plan, hosted APIs or your own vLLM, Ollama or LM Studio server.",
          "Without a Tauric key only quotes, daily prices and prediction-market odds are fetched.",
          "Research output only, not investment advice."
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
        label: "Before You Install TradingAgents",
        anchor: "before-you-install"
      },
      {
        label: "What Is TradingAgents?",
        anchor: "what-is-tradingagents"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Install and Set Up TradingAgents",
        anchor: "setup"
      },
      {
        label: "Hardware and System Requirements",
        anchor: "requirements"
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
        label: "Features",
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
            text: "TradingAgents answers market questions in your terminal with agents that plan, fetch data and calculate."
          },
          {
            type: "plain-terms",
            text: "You ask about a company or market, the agent collects numbers, lets specialist sub-agents look at them and writes an answer with numbered sources."
          }
        ],
        items: [
          "Standout: numbered sources with dates for each figure, plus a plan mode that shows the research plan first.",
          "Specialists: equity research, macro strategy, quant research and risk analysis, with sixteen research skills.",
          "Output: PDF report or Markdown transcript.",
          "Publisher: Tauric Research; its terms are governed by California law.",
          "Maintenance: 1.0.4 of 23 December 2026; repository updated 29 December 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested: PromptQuorum has not installed or run TradingAgents. Nothing here is investment advice, and no return is promised."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install TradingAgents",
        content: "**Decide where your data will come from before you pick a model.**",
        items: [
          "Data: company statements, filings, news and macro series are served only by the Tauric API, per the [routing table](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts). Yahoo covers quotes and daily prices.",
          "Allowance: the Standard tier gives 10,000 credits per UTC day (3,000 data, 7,000 AI) and 60 requests per minute, per the [limits page](https://docs.tauric.ai/get-started/limits-and-usage).",
          "Privacy: the model you choose receives your questions. With a hosted provider or the Tauric API, they leave your machine.",
          "Accuracy: the [Tauric terms](https://tauric.ai/terms) say AI output may contain errors or confident but incorrect results.",
          "Alternatives: [Vibe-Research](/power-local-llm/vibe-research-review) for a browser workbench for China, US and Hong Kong shares."
        ],
        note: "Sources read on 1 January 2027."
      },
      overview: {
        id: "what-is-tradingagents",
        title: "What Is TradingAgents?",
        content: [
          "**TradingAgents is a research tool for the terminal, published by Tauric Research together with a [paper on multi-agent trading frameworks](https://arxiv.org/abs/2412.20138).** You type a question; a main agent plans the work and can brief four specialists.",
          "It ships sixteen research methods, such as an earnings review or a discounted cash flow valuation, and you can add your own as Markdown files. A plan mode shows the research plan before it runs."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Get It",
        content: [
          "**The project publishes a single executable that you install with one terminal command.**"
        ],
        columns: [
          "Option",
          "Details"
        ],
        rows: [
          {
            Option: "Installer script",
            Details: "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` (macOS and Linux)"
          },
          {
            Option: "npm",
            Details: "`npm i -g @tauric/tradingagents`"
          },
          {
            Option: "Release files",
            Details: "[GitHub releases](https://github.com/TauricResearch/TradingAgents/releases) with SHA256SUMS"
          },
          {
            Option: "Price",
            Details: "Code is free under Apache-2.0; model and data providers have their own terms"
          },
          {
            Option: "Website",
            Details: "[tauric.ai](https://tauric.ai)"
          },
          {
            Option: "Privacy policy",
            Details: "[tauric.ai/privacy](https://tauric.ai/privacy)"
          },
          {
            Option: "Source",
            Details: "[GitHub](https://github.com/TauricResearch/TradingAgents)"
          }
        ],
        note: "A terminal is required. On macOS a file downloaded in a browser may need to be allowed once in the system settings, per the install guide."
      },
      setup: {
        id: "setup",
        title: "Install and Set Up TradingAgents",
        content: "**Install one executable, then choose a model in the first session.**",
        numberedItems: [
          "Run `curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` or `npm i -g @tauric/tradingagents`; release files with SHA256SUMS are on the [releases page](https://github.com/TauricResearch/TradingAgents/releases).",
          "Start it with `tradingagents`; the first session walks through the model choice.",
          "For your own server, set it in config.json: `{ \"model\": \"openai-compatible/your-model\", \"providers\": { \"openai-compatible\": { \"baseURL\": \"https://your-server/v1\" } } }`.",
          "Add a Tauric API key with `/login` or `tradingagents key tauric` if you want filings, statements and news.",
          "Type a question and press Enter; press Shift+Tab first for plan mode."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware and System Requirements",
        content: "**Builds exist for Linux and macOS; no Windows build is listed.**",
        items: [
          "Linux x64 and arm64 (glibc) and macOS on Intel and Apple silicon, per the [install guide](https://github.com/TauricResearch/TradingAgents/blob/main/docs/install.md).",
          "The documentation publishes no minimum RAM or GPU for the program itself; a local model’s needs depend on the model and the server you run it on.",
          "An internet connection is needed for market data, even with a local model."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: "**A local model handles the reasoning step; the data step still goes to data providers.**",
        items: [
          "vLLM, Ollama, LM Studio and similar servers work through their OpenAI-style API, per [docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md).",
          "The context window is read from the server when it reports one; otherwise set contextWindow in config.json.",
          "For Qwen-type models served by vLLM, the \"chat-template\" thinking setting switches thinking on and off.",
          "Keys are stored in a file readable only by you and are sent only to their own provider, per the documentation."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Interactive:** ask about a company or market and watch the plan, tool calls and specialist agents as they run.",
          "**One-off question:** `tradingagents -p \"question\"`, add `--json` for machine-readable events.",
          "**Limits:** `tradingagents -p \"Full analysis of AAPL\" --limit question.time=20m`, as in the [usage guide](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md).",
          "**Export:** `/export` saves the last answer as a PDF report or the transcript as Markdown."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        content: [
          "**The features below are described in the README, the documentation and the source code.**"
        ],
        items: [
          "**Local models.** Set the address of an OpenAI-style server and the model name in the config file.",
          "**Sources.** Each figure carries a number that points to the tool, the data origin and the date.",
          "**Sessions.** Every session is kept and can be resumed or deleted.",
          "**Scripting.** A one-question mode prints the answer, optionally as JSON.",
          "**Limits.** You can cap time, tokens and steps per question."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Settings, keys and sessions are stored in a folder in your home directory, and syncing sessions to a Tauric account is off until you turn it on.** A synced copy holds your questions, the answers, tool results and recalled memory.",
          "Per the documentation, the update check sends no identifier and can be switched off with TRADINGAGENTS_NO_UPDATE_CHECK=1. On DeepSeek models the model’s earlier reasoning is kept in sessions, synced copies included. The [privacy policy](https://tauric.ai/privacy) for Tauric services says prompts, results and activity records are collected there and may be processed in the United States."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Expecting filings with a local model only:** without a Tauric key the routing table serves no statements, filings or news.",
          "**Using Windows:** the project publishes Linux and macOS builds only.",
          "**Command not found:** add ~/.local/bin to your PATH (install guide).",
          "**macOS blocks a browser download:** allow it under System Settings, Privacy & Security (install guide).",
          "**/copy does nothing:** macOS Terminal and GNOME Terminal do not let programs set the clipboard; use `/export md` (usage guide).",
          "**Partial answer:** exit code 3 means a time, step or token limit stopped the run (usage guide)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "Tool",
          "Platforms",
          "License",
          "Key difference"
        ],
        rows: [
          {
            Tool: "[Vibe-Research](/power-local-llm/vibe-research-review)",
            Platforms: "macOS, Windows, Linux",
            License: "MIT",
            "Key difference": "Browser workbench for stock research with a Chinese-language interface"
          },
          {
            Tool: "[Agent Zero](/power-local-llm/agent-zero-review)",
            Platforms: "macOS, Windows, Linux",
            License: "MIT",
            "Key difference": "General autonomous agent, not specialised in finance"
          }
        ],
        note: "Competitor details change often; check each project’s own page."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does TradingAgents run on Windows?",
            a: "The documentation lists builds for Linux (x64 and arm64) and macOS only."
          },
          {
            q: "Does a ChatGPT plan work instead of an API key?",
            a: "Yes, you can sign in from the terminal with tradingagents login chatgpt; questions count toward the plan’s usage limits."
          },
          {
            q: "Can I use only a local model?",
            a: "For the model step yes, through an OpenAI-compatible server. Filings, statements and news still need a Tauric API key."
          },
          {
            q: "Will it tell me what to buy?",
            a: "It produces research text. Tauric’s terms state that nothing in its services is investment advice, and decisions remain yours."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "TradingAgents is worth it if you work in a terminal and want research answers whose figures you can trace to a source. A local model keeps the model step on your own server, not the data step, so plan for a Tauric API key if you need filings and news. Check every figure, and do not read an answer as investment advice."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[tauric.ai](https://tauric.ai) — publisher site",
          "[README](https://github.com/TauricResearch/TradingAgents) — quick start and providers",
          "[docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md) — model providers and local servers",
          "[docs/usage.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md) — commands, sources, sync",
          "[routes.ts](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts) — which provider serves which data",
          "[Tauric API limits](https://docs.tauric.ai/get-started/limits-and-usage) — daily allowance",
          "[Terms](https://tauric.ai/terms) — no investment advice, governing law",
          "[Privacy](https://tauric.ai/privacy) — data handling",
          "[Releases](https://github.com/TauricResearch/TradingAgents/releases) — version 1.0.4 and files"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Vibe-Research](/power-local-llm/vibe-research-review) — a stock research workbench on your computer.",
          "[Agent Zero](/power-local-llm/agent-zero-review) — a general autonomous agent.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "TradingAgents Review: Tauric Research Agent That Cites Figures",
      description: "TradingAgents review: Tauric Research’s open-source terminal agent numbers every figure with its source. Setup, local models, data key and limits.",
      url: "https://www.promptquorum.com/power-local-llm/tradingagents-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      about: [
        {
          "@type": "Thing",
          name: "TradingAgents"
        },
        {
          "@type": "Thing",
          name: "AI research agents"
        },
        {
          "@type": "Thing",
          name: "Financial data"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/tradingagents-review"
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
          name: "TradingAgents Review",
          item: "https://www.promptquorum.com/power-local-llm/tradingagents-review"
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
    title: "TradingAgents-Rezension: Agent von Tauric Research mit Quellen",
    seoTitle: "TradingAgents-Rezension: Zahlen mit nummerierten Quellen",
    intro: "TradingAgents ist ein Kommandozeilen-Agent von Tauric Research unter Apache-2.0, der Unternehmen und Märkte recherchiert. Diese Rezension behandelt Installation, lokale Modellserver, Datenquellen, Nutzung, häufige Probleme und Alternativen anhand von Repository, Dokumentation und Richtlinien, gelesen am 1. Januar 2027.",
    metaDescription: "TradingAgents-Rezension: Der quelloffene Terminal-Agent von Tauric Research belegt Zahlen mit Quellen. Einrichtung, lokale Modelle und Grenzen.",
    twitterDescription: "TradingAgents-Rezension: Der quelloffene Terminal-Agent von Tauric Research belegt Zahlen mit Quellen. Einrichtung, lokale Modelle und Grenzen.",
    audience: "Entwickler und eigenständig Recherchierende unter macOS oder Linux, die vor der Installation wissen wollen, was ein lokales Modell abdeckt.",
    readTime: "4 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "tradingagents rezension",
    targetKeywords: [
      "tradingagents rezension",
      "tradingagents ollama",
      "tradingagents lokales llm",
      "tauric api key",
      "ki aktienrecherche agent"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Linux"
    ],
    leadAnswerBlock: "**TradingAgents von Tauric Research versieht jede Zahl in seinen Antworten mit einer nummerierten Quelle samt Datum, sodass Sie ihre Herkunft prüfen können.** Es läuft im Terminal unter macOS und Linux und arbeitet mit einem Modell auf Ihrem eigenen Server. Geschäftszahlen, Pflichtberichte und Nachrichten brauchen einen Tauric-API-Key. Reine Recherche, keine Anlageberatung.",
    quickAnswerTop: {
      de: {
        question: "Worin ist TradingAgents am stärksten?",
        answer: "In belegter Marktrecherche im Terminal: Jede Zahl einer Antwort trägt einen nummerierten Verweis mit Werkzeug, Datenherkunft und Datum.",
        bullets: [
          "Neuestes Release 1.0.4 vom 23. Dezember 2026; Repository am 29. Dezember 2026 aktualisiert.",
          "Modelle: Tauric, ein ChatGPT-Abo, gehostete APIs oder ein eigener vLLM-, Ollama- oder LM-Studio-Server.",
          "Ohne Tauric-Key werden nur Kurse, Tagespreise und Prognosemarkt-Quoten abgerufen.",
          "Nur Recherche, keine Anlageberatung."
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
        label: "Vor der Installation von TradingAgents",
        anchor: "before-you-install"
      },
      {
        label: "Was ist TradingAgents?",
        anchor: "what-is-tradingagents"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "TradingAgents installieren und einrichten",
        anchor: "setup"
      },
      {
        label: "Hardware- und Systemanforderungen",
        anchor: "requirements"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Funktionen",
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
            text: "TradingAgents beantwortet Marktfragen im Terminal mit Agenten, die planen, Daten abrufen und rechnen."
          },
          {
            type: "plain-terms",
            text: "Sie fragen nach einem Unternehmen oder Markt, der Agent sammelt Zahlen, lässt spezialisierte Unteragenten darauf schauen und schreibt eine Antwort mit nummerierten Quellen."
          }
        ],
        items: [
          "Besonderheit: nummerierte Quellen mit Datum zu jeder Zahl, dazu ein Planmodus, der zuerst den Rechercheplan zeigt.",
          "Spezialisten: Aktienanalyse, Makrostrategie, quantitative Analyse und Risikoanalyse mit sechzehn Recherche-Skills.",
          "Ausgabe: PDF-Bericht oder Markdown-Protokoll.",
          "Herausgeber: Tauric Research; seine Bedingungen unterliegen kalifornischem Recht.",
          "Pflege: 1.0.4 vom 23. Dezember 2026; Repository am 29. Dezember 2026 aktualisiert."
        ],
        callouts: [
          {
            type: "note",
            text: "Nicht selbst getestet: PromptQuorum hat TradingAgents weder installiert noch ausgeführt. Nichts hier ist Anlageberatung, und es wird keine Rendite versprochen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von TradingAgents",
        content: "**Klären Sie vor der Modellwahl, woher Ihre Daten kommen sollen.**",
        items: [
          "Daten: Abschlüsse, Pflichtberichte, Nachrichten und Makroreihen liefert laut [Routing-Tabelle](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts) nur die Tauric-API. Yahoo deckt Kurse und Tagespreise ab.",
          "Kontingent: Der Standard-Tarif bietet 10.000 Credits pro UTC-Tag (3.000 Daten, 7.000 KI) und 60 Anfragen pro Minute, laut [Limit-Seite](https://docs.tauric.ai/get-started/limits-and-usage).",
          "Datenschutz: Das gewählte Modell erhält Ihre Fragen. Bei einem gehosteten Anbieter oder der Tauric-API verlassen sie Ihren Rechner.",
          "Genauigkeit: Laut [Tauric-Bedingungen](https://tauric.ai/terms) können KI-Ausgaben Fehler oder selbstsicher falsche Ergebnisse enthalten.",
          "Alternativen: [Vibe-Research](/de/power-local-llm/vibe-research-review) für eine Browser-Werkbank zu Aktien aus China, den USA und Hongkong."
        ],
        note: "Quellen gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is-tradingagents",
        title: "Was ist TradingAgents?",
        content: [
          "**TradingAgents ist ein Recherchewerkzeug für das Terminal, das Tauric Research zusammen mit einem [Fachartikel über Multi-Agenten-Handelsframeworks](https://arxiv.org/abs/2412.20138) veröffentlicht.** Sie tippen eine Frage; ein Hauptagent plant die Arbeit und kann vier Spezialisten beauftragen.",
          "Mitgeliefert sind sechzehn Recherchemethoden, etwa eine Quartalsanalyse oder eine Discounted-Cashflow-Bewertung; eigene ergänzen Sie als Markdown-Dateien. Ein Planmodus zeigt den Rechercheplan vor der Ausführung."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Bezugsquelle",
        content: [
          "**Das Projekt liefert eine einzelne ausführbare Datei, die Sie mit einem Terminalbefehl installieren.**"
        ],
        columns: [
          "Option",
          "Angaben"
        ],
        rows: [
          {
            Option: "Installationsskript",
            Angaben: "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` (macOS und Linux)"
          },
          {
            Option: "npm",
            Angaben: "`npm i -g @tauric/tradingagents`"
          },
          {
            Option: "Release-Dateien",
            Angaben: "[GitHub-Releases](https://github.com/TauricResearch/TradingAgents/releases) mit SHA256SUMS"
          },
          {
            Option: "Preis",
            Angaben: "Code kostenlos unter Apache-2.0; Modell- und Datenanbieter haben eigene Bedingungen"
          },
          {
            Option: "Website",
            Angaben: "[tauric.ai](https://tauric.ai)"
          },
          {
            Option: "Datenschutzerklärung",
            Angaben: "[tauric.ai/privacy](https://tauric.ai/privacy)"
          },
          {
            Option: "Quellcode",
            Angaben: "[GitHub](https://github.com/TauricResearch/TradingAgents)"
          }
        ],
        note: "Ein Terminal ist nötig. Unter macOS muss eine im Browser geladene Datei laut Installationsanleitung eventuell einmal in den Systemeinstellungen erlaubt werden."
      },
      setup: {
        id: "setup",
        title: "TradingAgents installieren und einrichten",
        content: "**Installieren Sie eine ausführbare Datei und wählen Sie in der ersten Sitzung ein Modell.**",
        numberedItems: [
          "Führen Sie `curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` oder `npm i -g @tauric/tradingagents` aus; Release-Dateien mit SHA256SUMS gibt es auf der [Release-Seite](https://github.com/TauricResearch/TradingAgents/releases).",
          "Starten Sie mit `tradingagents`; die erste Sitzung führt durch die Modellwahl.",
          "Für einen eigenen Server tragen Sie ihn in config.json ein: `{ \"model\": \"openai-compatible/your-model\", \"providers\": { \"openai-compatible\": { \"baseURL\": \"https://your-server/v1\" } } }`.",
          "Fügen Sie mit `/login` oder `tradingagents key tauric` einen Tauric-API-Key hinzu, wenn Sie Berichte, Abschlüsse und Nachrichten möchten.",
          "Frage eintippen und Enter drücken; für den Planmodus vorher Umschalt+Tab."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Hardware- und Systemanforderungen",
        content: "**Es gibt Builds für Linux und macOS; ein Windows-Build ist nicht aufgeführt.**",
        items: [
          "Linux x64 und arm64 (glibc) sowie macOS auf Intel und Apple Silicon, laut [Installationsanleitung](https://github.com/TauricResearch/TradingAgents/blob/main/docs/install.md).",
          "Die Dokumentation nennt kein Mindest-RAM und keine GPU für das Programm selbst; der Bedarf eines lokalen Modells hängt von Modell und Server ab.",
          "Für Marktdaten ist auch mit lokalem Modell eine Internetverbindung nötig."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: "**Ein lokales Modell übernimmt das Denken; die Daten kommen weiterhin von Datenanbietern.**",
        items: [
          "vLLM, Ollama, LM Studio und ähnliche Server funktionieren über ihre OpenAI-ähnliche API, laut [docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md).",
          "Die Kontextgröße wird vom Server gelesen, wenn er sie meldet; sonst setzen Sie contextWindow in config.json.",
          "Bei Qwen-artigen Modellen auf vLLM schaltet die Einstellung \"chat-template\" das Nachdenken ein und aus.",
          "Schlüssel liegen laut Dokumentation in einer nur für Sie lesbaren Datei und werden nur an den jeweiligen Anbieter gesendet."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Interaktiv:** nach einem Unternehmen oder Markt fragen und Plan, Werkzeugaufrufe und Spezialagenten mitverfolgen.",
          "**Einzelfrage:** `tradingagents -p \"Frage\"`, mit `--json` für maschinenlesbare Ereignisse.",
          "**Limits:** `tradingagents -p \"Full analysis of AAPL\" --limit question.time=20m`, wie in der [Nutzungsanleitung](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md).",
          "**Export:** `/export` speichert die letzte Antwort als PDF-Bericht oder das Protokoll als Markdown."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        content: [
          "**Die folgenden Funktionen beschreiben README, Dokumentation und Quellcode.**"
        ],
        items: [
          "**Lokale Modelle.** Adresse eines OpenAI-kompatiblen Servers und Modellname kommen in die Konfigurationsdatei.",
          "**Quellen.** Jede Zahl trägt eine Nummer, die auf Werkzeug, Datenherkunft und Datum verweist.",
          "**Sitzungen.** Jede Sitzung bleibt erhalten und lässt sich fortsetzen oder löschen.",
          "**Skripte.** Ein Einzelfrage-Modus gibt die Antwort aus, auf Wunsch als JSON.",
          "**Grenzen.** Zeit, Tokens und Schritte pro Frage lassen sich begrenzen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Einstellungen, Schlüssel und Sitzungen liegen in einem Ordner in Ihrem Benutzerverzeichnis, und die Synchronisation von Sitzungen mit einem Tauric-Konto bleibt aus, bis Sie sie einschalten.** Eine synchronisierte Kopie enthält Ihre Fragen, die Antworten, Werkzeugergebnisse und abgerufene Erinnerungen.",
          "Die Update-Prüfung sendet laut Dokumentation keine Kennung und lässt sich mit TRADINGAGENTS_NO_UPDATE_CHECK=1 abschalten. Bei DeepSeek-Modellen bleibt das frühere Reasoning in Sitzungen erhalten, auch in synchronisierten Kopien. Die [Datenschutzerklärung](https://tauric.ai/privacy) für Tauric-Dienste sagt, dass dort Eingaben, Ergebnisse und Aktivitätsdaten erfasst und in den USA verarbeitet werden können."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Berichte mit reinem lokalem Modell erwarten:** Ohne Tauric-Key liefert die Routing-Tabelle weder Abschlüsse noch Pflichtberichte oder Nachrichten.",
          "**Windows verwenden:** Das Projekt veröffentlicht nur Builds für Linux und macOS.",
          "**Befehl nicht gefunden:** ~/.local/bin zum PATH hinzufügen (Installationsanleitung).",
          "**macOS blockiert einen Browser-Download:** unter Systemeinstellungen, Datenschutz & Sicherheit erlauben (Installationsanleitung).",
          "**/copy bewirkt nichts:** macOS Terminal und GNOME Terminal lassen Programme nicht in die Zwischenablage schreiben; nutzen Sie `/export md` (Nutzungsanleitung).",
          "**Teilantwort:** Exit-Code 3 bedeutet, dass ein Zeit-, Schritt- oder Token-Limit den Lauf beendet hat (Nutzungsanleitung)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "Tool",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            Tool: "[Vibe-Research](/de/power-local-llm/vibe-research-review)",
            Plattformen: "macOS, Windows, Linux",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Browser-Werkbank für Aktienrecherche mit chinesischer Oberfläche"
          },
          {
            Tool: "[Agent Zero](/de/power-local-llm/agent-zero-review)",
            Plattformen: "macOS, Windows, Linux",
            Lizenz: "MIT",
            "Wichtigster Unterschied": "Allgemeiner autonomer Agent ohne Finanzschwerpunkt"
          }
        ],
        note: "Angaben zu Wettbewerbern ändern sich oft; prüfen Sie die Seite des jeweiligen Projekts."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Läuft TradingAgents unter Windows?",
            a: "Die Dokumentation führt nur Builds für Linux (x64 und arm64) und macOS auf."
          },
          {
            q: "Funktioniert ein ChatGPT-Abo statt eines API-Keys?",
            a: "Ja, Sie melden sich mit tradingagents login chatgpt im Terminal an; Fragen zählen gegen die Nutzungsgrenzen des Abos."
          },
          {
            q: "Kann ich nur ein lokales Modell nutzen?",
            a: "Für das Denken ja, über einen OpenAI-kompatiblen Server. Für Pflichtberichte, Abschlüsse und Nachrichten braucht es weiterhin einen Tauric-API-Key."
          },
          {
            q: "Sagt mir das Tool, was ich kaufen soll?",
            a: "Es erzeugt Recherchetexte. Laut Tauric-Bedingungen ist nichts davon Anlageberatung, und Entscheidungen bleiben bei Ihnen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "TradingAgents lohnt sich, wenn Sie im Terminal arbeiten und Rechercheantworten möchten, deren Zahlen Sie bis zur Quelle zurückverfolgen können. Ein lokales Modell hält das Denken auf Ihrem Server, nicht aber die Daten; für Berichte und Nachrichten brauchen Sie einen Tauric-API-Key. Prüfen Sie jede Zahl und verstehen Sie keine Antwort als Anlageberatung."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[tauric.ai](https://tauric.ai) — Website des Herausgebers",
          "[README](https://github.com/TauricResearch/TradingAgents) — Schnellstart und Anbieter",
          "[docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md) — Modellanbieter und lokale Server",
          "[docs/usage.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md) — Befehle, Quellen, Synchronisierung",
          "[routes.ts](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts) — welcher Anbieter welche Daten liefert",
          "[Tauric API limits](https://docs.tauric.ai/get-started/limits-and-usage) — Tageskontingent",
          "[Terms](https://tauric.ai/terms) — keine Anlageberatung, geltendes Recht",
          "[Privacy](https://tauric.ai/privacy) — Umgang mit Daten",
          "[Releases](https://github.com/TauricResearch/TradingAgents/releases) — Version 1.0.4 und Dateien"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Vibe-Research](/de/power-local-llm/vibe-research-review) — Aktienrecherche auf dem eigenen Rechner.",
          "[Agent Zero](/de/power-local-llm/agent-zero-review) — ein allgemeiner autonomer Agent.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — weitere Tools für lokale KI."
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
    title: "Avis TradingAgents : l’agent de Tauric Research qui cite ses chiffres",
    seoTitle: "Avis TradingAgents : chiffres avec sources numérotées",
    intro: "TradingAgents est un agent en ligne de commande de Tauric Research, sous Apache-2.0, qui étudie entreprises et marchés. Cet avis couvre l’installation, les serveurs de modèles locaux, les sources de données, l’usage, les problèmes courants et les alternatives, d’après le dépôt, la documentation et les politiques lus le 1er janvier 2027.",
    metaDescription: "Avis TradingAgents : l’agent open source de Tauric Research en terminal numérote chaque chiffre avec sa source. Installation, modèles et limites.",
    twitterDescription: "Avis TradingAgents : l’agent open source de Tauric Research en terminal numérote chaque chiffre avec sa source. Installation, modèles et limites.",
    audience: "Développeurs et chercheurs autonomes sous macOS ou Linux qui veulent savoir ce qu’un modèle local couvre avant d’installer.",
    readTime: "4 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "tradingagents avis",
    targetKeywords: [
      "tradingagents avis",
      "tradingagents ollama",
      "tradingagents llm local",
      "clé api tauric",
      "agent ia recherche actions"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Linux"
    ],
    leadAnswerBlock: "**TradingAgents, de Tauric Research, associe à chaque chiffre de ses réponses une source numérotée et datée, pour vérifier d’où vient un nombre.** Il fonctionne dans le terminal sous macOS et Linux avec un modèle sur votre propre serveur. Les comptes, dépôts réglementaires et actualités demandent une clé API Tauric. Recherche uniquement, pas un conseil en investissement.",
    quickAnswerTop: {
      fr: {
        question: "Quel est le point fort de TradingAgents ?",
        answer: "La recherche de marché sourcée dans le terminal : chaque chiffre d’une réponse porte une référence numérotée indiquant l’outil, l’origine des données et la date.",
        bullets: [
          "Dernière version 1.0.4 du 23 décembre 2026 ; dépôt mis à jour le 29 décembre 2026.",
          "Modèles : Tauric, un abonnement ChatGPT, des API hébergées ou votre serveur vLLM, Ollama ou LM Studio.",
          "Sans clé Tauric, seuls les cotations, les cours quotidiens et les cotes de marchés prédictifs sont récupérés.",
          "Recherche uniquement, pas un conseil en investissement."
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
        label: "Avant d’installer TradingAgents",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que TradingAgents ?",
        anchor: "what-is-tradingagents"
      },
      {
        label: "Obtenir l’outil",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer TradingAgents",
        anchor: "setup"
      },
      {
        label: "Matériel et configuration requise",
        anchor: "requirements"
      },
      {
        label: "Prise en charge des modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Fonctions",
        anchor: "key-features"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Erreurs courantes",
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
            text: "TradingAgents répond aux questions de marché dans le terminal avec des agents qui planifient, collectent et calculent."
          },
          {
            type: "plain-terms",
            text: "Vous interrogez une entreprise ou un marché, l’agent rassemble les chiffres, les confie à des sous-agents spécialisés et rédige une réponse avec des sources numérotées."
          }
        ],
        items: [
          "Point fort : sources numérotées et datées pour chaque chiffre, et un mode plan qui montre d’abord le plan de recherche.",
          "Spécialistes : analyse actions, stratégie macro, recherche quantitative et analyse des risques, avec seize méthodes de recherche.",
          "Sortie : rapport PDF ou transcription Markdown.",
          "Éditeur : Tauric Research ; ses conditions relèvent du droit californien.",
          "Entretien : 1.0.4 du 23 décembre 2026 ; dépôt mis à jour le 29 décembre 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé par nous : PromptQuorum n’a ni installé ni exécuté TradingAgents. Rien ici n’est un conseil en investissement et aucun rendement n’est promis."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer TradingAgents",
        content: "**Décidez d’où viendront vos données avant de choisir un modèle.**",
        items: [
          "Données : comptes, dépôts, actualités et séries macro ne sont servis que par l’API Tauric, selon la [table de routage](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts). Yahoo couvre cotations et cours quotidiens.",
          "Quota : l’offre Standard donne 10 000 crédits par jour UTC (3 000 données, 7 000 IA) et 60 requêtes par minute, selon la [page des limites](https://docs.tauric.ai/get-started/limits-and-usage).",
          "Confidentialité : le modèle choisi reçoit vos questions. Avec un fournisseur hébergé ou l’API Tauric, elles quittent votre ordinateur.",
          "Exactitude : les [conditions de Tauric](https://tauric.ai/terms) précisent que les sorties d’IA peuvent contenir des erreurs ou des résultats faux mais assurés.",
          "Alternatives : [Vibe-Research](/fr/power-local-llm/vibe-research-review), un atelier dans le navigateur pour les actions chinoises, américaines et de Hong Kong."
        ],
        note: "Sources lues le 1er janvier 2027."
      },
      overview: {
        id: "what-is-tradingagents",
        title: "Qu’est-ce que TradingAgents ?",
        content: [
          "**TradingAgents est un outil de recherche pour le terminal, publié par Tauric Research avec un [article sur les systèmes multi-agents de trading](https://arxiv.org/abs/2412.20138).** Vous tapez une question ; un agent principal planifie et peut solliciter quatre spécialistes.",
          "Seize méthodes sont fournies, comme une revue de résultats ou une valorisation par flux actualisés, et vous pouvez ajouter les vôtres en fichiers Markdown. Un mode plan montre la démarche avant exécution."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Obtenir l’outil",
        content: [
          "**Le projet publie un exécutable unique que l’on installe avec une seule commande.**"
        ],
        columns: [
          "Option",
          "Détails"
        ],
        rows: [
          {
            Option: "Script d’installation",
            "Détails": "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` (macOS et Linux)"
          },
          {
            Option: "npm",
            "Détails": "`npm i -g @tauric/tradingagents`"
          },
          {
            Option: "Fichiers de version",
            "Détails": "[versions GitHub](https://github.com/TauricResearch/TradingAgents/releases) avec SHA256SUMS"
          },
          {
            Option: "Prix",
            "Détails": "Code gratuit sous Apache-2.0 ; les fournisseurs de modèles et de données ont leurs conditions"
          },
          {
            Option: "Site web",
            "Détails": "[tauric.ai](https://tauric.ai)"
          },
          {
            Option: "Confidentialité",
            "Détails": "[tauric.ai/privacy](https://tauric.ai/privacy)"
          },
          {
            Option: "Code source",
            "Détails": "[GitHub](https://github.com/TauricResearch/TradingAgents)"
          }
        ],
        note: "Un terminal est nécessaire. Sous macOS, un fichier téléchargé par navigateur peut devoir être autorisé une fois dans les réglages, selon le guide d’installation."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer TradingAgents",
        content: "**Installez un exécutable, puis choisissez un modèle à la première session.**",
        numberedItems: [
          "Lancez `curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` ou `npm i -g @tauric/tradingagents` ; les fichiers de version avec SHA256SUMS sont sur la [page des versions](https://github.com/TauricResearch/TradingAgents/releases).",
          "Démarrez avec `tradingagents` ; la première session guide le choix du modèle.",
          "Pour votre propre serveur, déclarez-le dans config.json : `{ \"model\": \"openai-compatible/your-model\", \"providers\": { \"openai-compatible\": { \"baseURL\": \"https://your-server/v1\" } } }`.",
          "Ajoutez une clé API Tauric avec `/login` ou `tradingagents key tauric` pour les dépôts, comptes et actualités.",
          "Saisissez une question puis Entrée ; Maj+Tab active le mode plan."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Matériel et configuration requise",
        content: "**Des builds existent pour Linux et macOS ; aucun build Windows n’est listé.**",
        items: [
          "Linux x64 et arm64 (glibc) et macOS sur Intel et Apple Silicon, selon le [guide d’installation](https://github.com/TauricResearch/TradingAgents/blob/main/docs/install.md).",
          "La documentation ne publie ni RAM minimale ni GPU pour le programme ; les besoins d’un modèle local dépendent du modèle et du serveur.",
          "Une connexion Internet est nécessaire pour les données de marché, même avec un modèle local."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: "**Un modèle local assure le raisonnement ; les données viennent toujours de fournisseurs.**",
        items: [
          "vLLM, Ollama, LM Studio et serveurs similaires fonctionnent via leur API de type OpenAI, selon [docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md).",
          "La taille de contexte est lue sur le serveur s’il l’indique ; sinon, réglez contextWindow dans config.json.",
          "Pour les modèles de type Qwen servis par vLLM, le réglage \"chat-template\" active ou coupe la réflexion.",
          "Les clés sont stockées, selon la documentation, dans un fichier lisible par vous seul et envoyées uniquement à leur fournisseur."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Interactif :** posez une question sur une entreprise ou un marché et suivez le plan, les outils appelés et les agents spécialistes.",
          "**Question unique :** `tradingagents -p \"question\"`, avec `--json` pour des événements lisibles par machine.",
          "**Limites :** `tradingagents -p \"Full analysis of AAPL\" --limit question.time=20m`, comme dans le [guide d’utilisation](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md).",
          "**Export :** `/export` enregistre la dernière réponse en rapport PDF ou la transcription en Markdown."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        content: [
          "**Les fonctions ci-dessous sont décrites par le README, la documentation et le code source.**"
        ],
        items: [
          "**Modèles locaux.** L’adresse d’un serveur compatible OpenAI et le nom du modèle vont dans le fichier de configuration.",
          "**Sources.** Chaque chiffre porte un numéro qui renvoie à l’outil, à l’origine et à la date.",
          "**Sessions.** Chaque session est conservée, reprenable ou supprimable.",
          "**Scripts.** Un mode à question unique imprime la réponse, au besoin en JSON.",
          "**Limites.** Durée, jetons et étapes peuvent être plafonnés."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Réglages, clés et sessions sont stockés dans un dossier de votre répertoire personnel, et la synchronisation avec un compte Tauric reste désactivée tant que vous ne l’activez pas.** Une copie synchronisée contient vos questions, les réponses, les résultats d’outils et la mémoire rappelée.",
          "La vérification des mises à jour n’envoie aucun identifiant, selon la documentation, et se coupe avec TRADINGAGENTS_NO_UPDATE_CHECK=1. Avec les modèles DeepSeek, le raisonnement antérieur est conservé dans les sessions, copies synchronisées comprises. La [politique de confidentialité](https://tauric.ai/privacy) des services Tauric indique que requêtes, résultats et journaux d’activité y sont collectés et peuvent être traités aux États-Unis."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Attendre des dépôts avec un modèle local seul :** sans clé Tauric, la table de routage ne fournit ni comptes, ni dépôts, ni actualités.",
          "**Utiliser Windows :** le projet ne publie que des builds Linux et macOS.",
          "**Commande introuvable :** ajoutez ~/.local/bin au PATH (guide d’installation).",
          "**macOS bloque un fichier téléchargé par navigateur :** autorisez-le dans Réglages Système, Confidentialité et sécurité (guide d’installation).",
          "**/copy sans effet :** Terminal de macOS et GNOME Terminal n’autorisent pas l’écriture dans le presse-papiers ; utilisez `/export md` (guide d’utilisation).",
          "**Réponse partielle :** le code de sortie 3 signale l’arrêt par une limite de temps, d’étapes ou de jetons (guide d’utilisation)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Outil",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        rows: [
          {
            Outil: "[Vibe-Research](/fr/power-local-llm/vibe-research-review)",
            Plateformes: "macOS, Windows, Linux",
            Licence: "MIT",
            "Différence principale": "Atelier dans le navigateur pour l’analyse d’actions, interface en chinois"
          },
          {
            Outil: "[Agent Zero](/fr/power-local-llm/agent-zero-review)",
            Plateformes: "macOS, Windows, Linux",
            Licence: "MIT",
            "Différence principale": "Agent autonome généraliste, sans spécialité financière"
          }
        ],
        note: "Les informations sur les concurrents changent souvent ; consultez la page de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "TradingAgents fonctionne-t-il sous Windows ?",
            a: "La documentation ne liste que des builds pour Linux (x64 et arm64) et macOS."
          },
          {
            q: "Un abonnement ChatGPT remplace-t-il une clé API ?",
            a: "Oui, connectez-vous depuis le terminal avec tradingagents login chatgpt ; les questions comptent dans les limites de l’abonnement."
          },
          {
            q: "Puis-je n’utiliser qu’un modèle local ?",
            a: "Pour le raisonnement oui, via un serveur compatible OpenAI. Les dépôts, comptes et actualités demandent toujours une clé API Tauric."
          },
          {
            q: "Me dira-t-il quoi acheter ?",
            a: "Il produit du texte de recherche. Les conditions de Tauric indiquent que rien n’est un conseil en investissement ; les décisions vous reviennent."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "TradingAgents vaut la peine si vous travaillez dans un terminal et voulez des réponses dont chaque chiffre renvoie à une source. Un modèle local garde le raisonnement sur votre serveur, pas les données : prévoyez une clé API Tauric pour les dépôts et actualités. Vérifiez chaque chiffre et ne lisez aucune réponse comme un conseil en investissement."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[tauric.ai](https://tauric.ai) — site de l’éditeur",
          "[README](https://github.com/TauricResearch/TradingAgents) — démarrage et fournisseurs",
          "[docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md) — fournisseurs de modèles et serveurs locaux",
          "[docs/usage.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md) — commandes, sources, synchronisation",
          "[routes.ts](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts) — quel fournisseur sert quelles données",
          "[Tauric API limits](https://docs.tauric.ai/get-started/limits-and-usage) — quota quotidien",
          "[Terms](https://tauric.ai/terms) — pas de conseil, droit applicable",
          "[Privacy](https://tauric.ai/privacy) — traitement des données",
          "[Releases](https://github.com/TauricResearch/TradingAgents/releases) — version 1.0.4 et fichiers"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Vibe-Research](/fr/power-local-llm/vibe-research-review) — un atelier de recherche boursière sur votre ordinateur.",
          "[Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent autonome généraliste.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    title: "Reseña de TradingAgents: agente de Tauric Research con fuentes",
    seoTitle: "Reseña de TradingAgents: cifras con fuentes numeradas",
    intro: "TradingAgents es un agente de línea de comandos de Tauric Research, con licencia Apache-2.0, que investiga empresas y mercados. Esta reseña cubre instalación, servidores de modelos locales, fuentes de datos, uso, problemas habituales y alternativas, según el repositorio, la documentación y las políticas leídos el 1 de enero de 2027.",
    metaDescription: "Reseña de TradingAgents: el agente de terminal de código abierto de Tauric Research numera cada cifra con su fuente. Instalación, modelos y límites.",
    twitterDescription: "Reseña de TradingAgents: el agente de terminal de código abierto de Tauric Research numera cada cifra con su fuente. Instalación, modelos y límites.",
    audience: "Desarrolladores e investigadores independientes en macOS o Linux que quieren saber qué cubre un modelo local antes de instalar.",
    readTime: "4 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "tradingagents opiniones",
    targetKeywords: [
      "tradingagents opiniones",
      "tradingagents ollama",
      "tradingagents llm local",
      "clave api tauric",
      "agente ia análisis de acciones"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Linux"
    ],
    leadAnswerBlock: "**TradingAgents, de Tauric Research, marca cada cifra de sus respuestas con una fuente numerada y fechada, para que puedas comprobar de dónde sale.** Funciona en el terminal en macOS y Linux con un modelo en tu propio servidor. Cuentas, informes regulatorios y noticias requieren una clave API de Tauric. Solo investigación, no es asesoramiento de inversión.",
    quickAnswerTop: {
      es: {
        question: "¿En qué destaca TradingAgents?",
        answer: "En investigación de mercado con fuentes en el terminal: cada cifra lleva una referencia numerada con la herramienta, el origen de los datos y la fecha.",
        bullets: [
          "Última versión 1.0.4 del 23 de diciembre de 2026; repositorio actualizado el 29 de diciembre de 2026.",
          "Modelos: Tauric, un plan de ChatGPT, API alojadas o tu servidor vLLM, Ollama o LM Studio.",
          "Sin clave de Tauric solo se obtienen cotizaciones, precios diarios y cuotas de mercados de predicción.",
          "Solo investigación, no es asesoramiento de inversión."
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
        label: "Antes de instalar TradingAgents",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es TradingAgents?",
        anchor: "what-is-tradingagents"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Instalar y configurar TradingAgents",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware y sistema",
        anchor: "requirements"
      },
      {
        label: "Soporte de modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Funciones",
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
            text: "TradingAgents responde preguntas de mercado en tu terminal con agentes que planifican, buscan datos y calculan."
          },
          {
            type: "plain-terms",
            text: "Preguntas por una empresa o un mercado, el agente reúne cifras, deja que subagentes especializados las revisen y redacta una respuesta con fuentes numeradas."
          }
        ],
        items: [
          "Destaca: fuentes numeradas y fechadas en cada cifra, y un modo plan que muestra antes el plan de investigación.",
          "Especialistas: análisis de renta variable, estrategia macro, investigación cuantitativa y análisis de riesgos, con dieciséis métodos.",
          "Salida: informe PDF o transcripción en Markdown.",
          "Editor: Tauric Research; sus condiciones se rigen por la ley de California.",
          "Mantenimiento: 1.0.4 del 23 de diciembre de 2026; repositorio actualizado el 29 de diciembre de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Sin prueba propia: PromptQuorum no ha instalado ni ejecutado TradingAgents. Nada de esto es asesoramiento de inversión y no se promete ninguna rentabilidad."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar TradingAgents",
        content: "**Decide de dónde saldrán tus datos antes de elegir modelo.**",
        items: [
          "Datos: cuentas, informes, noticias y series macro solo los sirve la API de Tauric, según la [tabla de enrutado](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts). Yahoo cubre cotizaciones y precios diarios.",
          "Cupo: el plan Standard da 10.000 créditos por día UTC (3.000 de datos, 7.000 de IA) y 60 solicitudes por minuto, según la [página de límites](https://docs.tauric.ai/get-started/limits-and-usage).",
          "Privacidad: el modelo que elijas recibe tus preguntas. Con un proveedor alojado o la API de Tauric, salen de tu equipo.",
          "Precisión: las [condiciones de Tauric](https://tauric.ai/terms) avisan de que la salida de IA puede contener errores o resultados falsos pero seguros de sí mismos.",
          "Alternativas: [Vibe-Research](/es/power-local-llm/vibe-research-review), un banco de trabajo en el navegador para acciones de China, EE. UU. y Hong Kong."
        ],
        note: "Fuentes leídas el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-tradingagents",
        title: "¿Qué es TradingAgents?",
        content: [
          "**TradingAgents es una herramienta de investigación para la terminal que Tauric Research publica junto a un [artículo sobre marcos multiagente de trading](https://arxiv.org/abs/2412.20138).** Escribes una pregunta; un agente principal planifica y puede encargar trabajo a cuatro especialistas.",
          "Incluye dieciséis métodos, como una revisión de resultados o una valoración por flujo de caja descontado, y puedes añadir los tuyos como archivos Markdown. Un modo plan muestra el plan antes de ejecutarlo."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Cómo conseguirlo",
        content: [
          "**El proyecto publica un único ejecutable que se instala con un comando.**"
        ],
        columns: [
          "Opción",
          "Detalles"
        ],
        rows: [
          {
            "Opción": "Script de instalación",
            Detalles: "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` (macOS y Linux)"
          },
          {
            "Opción": "npm",
            Detalles: "`npm i -g @tauric/tradingagents`"
          },
          {
            "Opción": "Archivos de versión",
            Detalles: "[versiones en GitHub](https://github.com/TauricResearch/TradingAgents/releases) con SHA256SUMS"
          },
          {
            "Opción": "Precio",
            Detalles: "Código gratuito bajo Apache-2.0; los proveedores de modelos y datos tienen sus condiciones"
          },
          {
            "Opción": "Sitio web",
            Detalles: "[tauric.ai](https://tauric.ai)"
          },
          {
            "Opción": "Privacidad",
            Detalles: "[tauric.ai/privacy](https://tauric.ai/privacy)"
          },
          {
            "Opción": "Código fuente",
            Detalles: "[GitHub](https://github.com/TauricResearch/TradingAgents)"
          }
        ],
        note: "Se necesita un terminal. En macOS, un archivo descargado con el navegador puede requerir permiso una vez en los ajustes, según la guía de instalación."
      },
      setup: {
        id: "setup",
        title: "Instalar y configurar TradingAgents",
        content: "**Instala un ejecutable y elige un modelo en la primera sesión.**",
        numberedItems: [
          "Ejecuta `curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` o `npm i -g @tauric/tradingagents`; los archivos de cada versión con SHA256SUMS están en la [página de versiones](https://github.com/TauricResearch/TradingAgents/releases).",
          "Inícialo con `tradingagents`; la primera sesión guía la elección del modelo.",
          "Para tu propio servidor, decláralo en config.json: `{ \"model\": \"openai-compatible/your-model\", \"providers\": { \"openai-compatible\": { \"baseURL\": \"https://your-server/v1\" } } }`.",
          "Añade una clave API de Tauric con `/login` o `tradingagents key tauric` si quieres informes, cuentas y noticias.",
          "Escribe una pregunta y pulsa Intro; Mayús+Tab activa el modo plan."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de hardware y sistema",
        content: "**Hay compilaciones para Linux y macOS; no se lista ninguna para Windows.**",
        items: [
          "Linux x64 y arm64 (glibc) y macOS en Intel y Apple Silicon, según la [guía de instalación](https://github.com/TauricResearch/TradingAgents/blob/main/docs/install.md).",
          "La documentación no publica RAM ni GPU mínimas para el programa; lo que pide un modelo local depende del modelo y del servidor.",
          "Los datos de mercado necesitan conexión a internet, incluso con un modelo local."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Soporte de modelos locales",
        content: "**Un modelo local razona; los datos siguen viniendo de proveedores.**",
        items: [
          "vLLM, Ollama, LM Studio y servidores parecidos funcionan por su API de estilo OpenAI, según [docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md).",
          "El tamaño de contexto se lee del servidor si lo indica; si no, fija contextWindow en config.json.",
          "Con modelos tipo Qwen en vLLM, el ajuste \"chat-template\" activa o desactiva el razonamiento.",
          "Según la documentación, las claves se guardan en un archivo que solo tú puedes leer y solo se envían a su proveedor."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Interactivo:** pregunta por una empresa o un mercado y sigue el plan, las herramientas y los agentes especialistas.",
          "**Pregunta única:** `tradingagents -p \"pregunta\"`, con `--json` para eventos legibles por máquina.",
          "**Límites:** `tradingagents -p \"Full analysis of AAPL\" --limit question.time=20m`, como en la [guía de uso](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md).",
          "**Exportar:** `/export` guarda la última respuesta como informe PDF o la transcripción en Markdown."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        content: [
          "**Las funciones siguientes están descritas en el README, la documentación y el código fuente.**"
        ],
        items: [
          "**Modelos locales.** La dirección de un servidor compatible con OpenAI y el nombre del modelo van en el archivo de configuración.",
          "**Fuentes.** Cada cifra lleva un número que remite a la herramienta, el origen y la fecha.",
          "**Sesiones.** Cada sesión se guarda y se puede reanudar o borrar.",
          "**Scripts.** Un modo de una pregunta imprime la respuesta, opcionalmente en JSON.",
          "**Límites.** Puedes limitar tiempo, tokens y pasos."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Ajustes, claves y sesiones se guardan en una carpeta de tu directorio personal, y la sincronización con una cuenta de Tauric está desactivada hasta que la actives.** Una copia sincronizada contiene tus preguntas, las respuestas, los resultados de herramientas y la memoria recuperada.",
          "Según la documentación, la búsqueda de actualizaciones no envía ningún identificador y se desactiva con TRADINGAGENTS_NO_UPDATE_CHECK=1. Con modelos DeepSeek se conserva el razonamiento anterior en las sesiones, copias sincronizadas incluidas. La [política de privacidad](https://tauric.ai/privacy) de los servicios de Tauric dice que allí se recogen consultas, resultados y registros de actividad, que pueden tratarse en Estados Unidos."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Esperar informes solo con un modelo local:** sin clave de Tauric, la tabla de enrutado no ofrece cuentas, informes ni noticias.",
          "**Usar Windows:** el proyecto solo publica compilaciones para Linux y macOS.",
          "**Comando no encontrado:** añade ~/.local/bin al PATH (guía de instalación).",
          "**macOS bloquea una descarga del navegador:** permítela en Ajustes del Sistema, Privacidad y seguridad (guía de instalación).",
          "**/copy no hace nada:** Terminal de macOS y GNOME Terminal no dejan escribir en el portapapeles; usa `/export md` (guía de uso).",
          "**Respuesta parcial:** el código de salida 3 indica que un límite de tiempo, pasos o tokens detuvo la ejecución (guía de uso)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            Herramienta: "[Vibe-Research](/es/power-local-llm/vibe-research-review)",
            Plataformas: "macOS, Windows, Linux",
            Licencia: "MIT",
            "Diferencia clave": "Banco de trabajo en el navegador para acciones, con interfaz en chino"
          },
          {
            Herramienta: "[Agent Zero](/es/power-local-llm/agent-zero-review)",
            Plataformas: "macOS, Windows, Linux",
            Licencia: "MIT",
            "Diferencia clave": "Agente autónomo generalista, sin especialidad financiera"
          }
        ],
        note: "Los datos de la competencia cambian a menudo; revisa la página de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona TradingAgents en Windows?",
            a: "La documentación solo lista compilaciones para Linux (x64 y arm64) y macOS."
          },
          {
            q: "¿Sirve un plan de ChatGPT en lugar de una clave API?",
            a: "Sí, inicia sesión desde el terminal con tradingagents login chatgpt; las preguntas cuentan en los límites del plan."
          },
          {
            q: "¿Puedo usar solo un modelo local?",
            a: "Para razonar sí, mediante un servidor compatible con OpenAI. Los informes, cuentas y noticias siguen necesitando una clave API de Tauric."
          },
          {
            q: "¿Me dirá qué comprar?",
            a: "Produce texto de investigación. Las condiciones de Tauric indican que nada es asesoramiento de inversión y las decisiones son tuyas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "TradingAgents merece la pena si trabajas en el terminal y quieres respuestas cuyas cifras puedas rastrear hasta una fuente. Un modelo local mantiene el razonamiento en tu servidor, no los datos: cuenta con una clave API de Tauric si necesitas informes y noticias. Comprueba cada cifra y no tomes ninguna respuesta como asesoramiento de inversión."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[tauric.ai](https://tauric.ai) — web del editor",
          "[README](https://github.com/TauricResearch/TradingAgents) — inicio rápido y proveedores",
          "[docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md) — proveedores de modelos y servidores locales",
          "[docs/usage.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md) — comandos, fuentes, sincronización",
          "[routes.ts](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts) — qué proveedor sirve cada dato",
          "[Tauric API limits](https://docs.tauric.ai/get-started/limits-and-usage) — cupo diario",
          "[Terms](https://tauric.ai/terms) — sin asesoramiento, ley aplicable",
          "[Privacy](https://tauric.ai/privacy) — tratamiento de datos",
          "[Releases](https://github.com/TauricResearch/TradingAgents/releases) — versión 1.0.4 y archivos"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Vibe-Research](/es/power-local-llm/vibe-research-review) — investigación bursátil en tu ordenador.",
          "[Agent Zero](/es/power-local-llm/agent-zero-review) — un agente autónomo generalista.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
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
    title: "Análise do TradingAgents: agente da Tauric Research com fontes",
    seoTitle: "Análise do TradingAgents: números com fontes numeradas",
    intro: "O TradingAgents é um agente de linha de comando da Tauric Research, sob Apache-2.0, que pesquisa empresas e mercados. Esta análise cobre instalação, servidores de modelos locais, fontes de dados, uso, problemas comuns e alternativas, com base no repositório, na documentação e nas políticas lidos em 1 de janeiro de 2027.",
    metaDescription: "Análise do TradingAgents: o agente de terminal de código aberto da Tauric Research numera cada número com a fonte. Instalação, modelos e limites.",
    twitterDescription: "Análise do TradingAgents: o agente de terminal de código aberto da Tauric Research numera cada número com a fonte. Instalação, modelos e limites.",
    audience: "Desenvolvedores e pesquisadores independentes em macOS ou Linux que querem saber o que um modelo local cobre antes de instalar.",
    readTime: "4 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "tradingagents análise",
    targetKeywords: [
      "tradingagents análise",
      "tradingagents ollama",
      "tradingagents llm local",
      "chave api tauric",
      "agente ia pesquisa de ações"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Linux"
    ],
    leadAnswerBlock: "**O TradingAgents, da Tauric Research, marca cada número das respostas com uma fonte numerada e datada, para você conferir de onde ele vem.** Roda no terminal no macOS e no Linux com um modelo no seu próprio servidor. Demonstrações, documentos regulatórios e notícias exigem uma chave de API da Tauric. Apenas pesquisa, não é recomendação de investimento.",
    quickAnswerTop: {
      pt: {
        question: "No que o TradingAgents se destaca?",
        answer: "Em pesquisa de mercado com fontes no terminal: cada número traz uma referência numerada com a ferramenta, a origem dos dados e a data.",
        bullets: [
          "Versão mais recente 1.0.4, de 23 de dezembro de 2026; repositório atualizado em 29 de dezembro de 2026.",
          "Modelos: Tauric, um plano ChatGPT, APIs hospedadas ou seu servidor vLLM, Ollama ou LM Studio.",
          "Sem chave da Tauric, só são obtidos cotações, preços diários e probabilidades de mercados de previsão.",
          "Apenas pesquisa, não é recomendação de investimento."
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
        label: "Antes de instalar o TradingAgents",
        anchor: "before-you-install"
      },
      {
        label: "O que é o TradingAgents?",
        anchor: "what-is-tradingagents"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Instalar e configurar o TradingAgents",
        anchor: "setup"
      },
      {
        label: "Requisitos de hardware e sistema",
        anchor: "requirements"
      },
      {
        label: "Suporte a modelos locais",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Recursos",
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
            text: "O TradingAgents responde perguntas de mercado no terminal com agentes que planejam, buscam dados e calculam."
          },
          {
            type: "plain-terms",
            text: "Você pergunta sobre uma empresa ou um mercado, o agente reúne números, deixa subagentes especializados analisarem e escreve uma resposta com fontes numeradas."
          }
        ],
        items: [
          "Destaque: fontes numeradas e datadas em cada número, e um modo de plano que mostra antes o plano da pesquisa.",
          "Especialistas: análise de ações, estratégia macro, pesquisa quantitativa e análise de risco, com dezesseis métodos.",
          "Saída: relatório em PDF ou transcrição em Markdown.",
          "Editora: Tauric Research; os termos seguem a lei da Califórnia.",
          "Manutenção: 1.0.4 de 23 de dezembro de 2026; repositório atualizado em 29 de dezembro de 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "Sem teste próprio: a PromptQuorum não instalou nem executou o TradingAgents. Nada aqui é recomendação de investimento e nenhum retorno é prometido."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o TradingAgents",
        content: "**Decida de onde virão seus dados antes de escolher o modelo.**",
        items: [
          "Dados: demonstrações, documentos, notícias e séries macro são servidos só pela API da Tauric, segundo a [tabela de rotas](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts). O Yahoo cobre cotações e preços diários.",
          "Cota: o plano Standard dá 10.000 créditos por dia UTC (3.000 de dados, 7.000 de IA) e 60 requisições por minuto, segundo a [página de limites](https://docs.tauric.ai/get-started/limits-and-usage).",
          "Privacidade: o modelo escolhido recebe suas perguntas. Com um provedor hospedado ou a API da Tauric, elas saem do seu computador.",
          "Precisão: os [termos da Tauric](https://tauric.ai/terms) avisam que a saída de IA pode ter erros ou resultados falsos apresentados com segurança.",
          "Alternativas: [Vibe-Research](/pt/power-local-llm/vibe-research-review), um ambiente no navegador para ações da China, dos EUA e de Hong Kong."
        ],
        note: "Fontes lidas em 1 de janeiro de 2027."
      },
      overview: {
        id: "what-is-tradingagents",
        title: "O que é o TradingAgents?",
        content: [
          "**O TradingAgents é uma ferramenta de pesquisa para o terminal, publicada pela Tauric Research junto de um [artigo sobre estruturas multiagente de trading](https://arxiv.org/abs/2412.20138).** Você digita uma pergunta; um agente principal planeja e pode acionar quatro especialistas.",
          "Vêm dezesseis métodos, como revisão de resultados ou avaliação por fluxo de caixa descontado, e você pode criar os seus em arquivos Markdown. Um modo de plano mostra o roteiro antes de executar."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "Como obter",
        content: [
          "**O projeto publica um único executável, instalado com um comando.**"
        ],
        columns: [
          "Opção",
          "Detalhes"
        ],
        rows: [
          {
            "Opção": "Script de instalação",
            Detalhes: "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` (macOS e Linux)"
          },
          {
            "Opção": "npm",
            Detalhes: "`npm i -g @tauric/tradingagents`"
          },
          {
            "Opção": "Arquivos de release",
            Detalhes: "[releases no GitHub](https://github.com/TauricResearch/TradingAgents/releases) com SHA256SUMS"
          },
          {
            "Opção": "Preço",
            Detalhes: "Código gratuito sob Apache-2.0; provedores de modelos e dados têm seus próprios termos"
          },
          {
            "Opção": "Site",
            Detalhes: "[tauric.ai](https://tauric.ai)"
          },
          {
            "Opção": "Privacidade",
            Detalhes: "[tauric.ai/privacy](https://tauric.ai/privacy)"
          },
          {
            "Opção": "Código-fonte",
            Detalhes: "[GitHub](https://github.com/TauricResearch/TradingAgents)"
          }
        ],
        note: "É preciso um terminal. No macOS, um arquivo baixado pelo navegador pode precisar ser liberado uma vez nos ajustes, segundo o guia de instalação."
      },
      setup: {
        id: "setup",
        title: "Instalar e configurar o TradingAgents",
        content: "**Instale um executável e escolha um modelo na primeira sessão.**",
        numberedItems: [
          "Rode `curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` ou `npm i -g @tauric/tradingagents`; os arquivos das versões com SHA256SUMS estão na [página de versões](https://github.com/TauricResearch/TradingAgents/releases).",
          "Inicie com `tradingagents`; a primeira sessão orienta a escolha do modelo.",
          "Para o seu próprio servidor, declare-o no config.json: `{ \"model\": \"openai-compatible/your-model\", \"providers\": { \"openai-compatible\": { \"baseURL\": \"https://your-server/v1\" } } }`.",
          "Adicione uma chave de API da Tauric com `/login` ou `tradingagents key tauric` se quiser documentos, demonstrações e notícias.",
          "Digite uma pergunta e tecle Enter; Shift+Tab ativa o modo de plano."
        ]
      },
      requirements: {
        id: "requirements",
        title: "Requisitos de hardware e sistema",
        content: "**Há versões para Linux e macOS; nenhuma versão para Windows é listada.**",
        items: [
          "Linux x64 e arm64 (glibc) e macOS em Intel e Apple Silicon, segundo o [guia de instalação](https://github.com/TauricResearch/TradingAgents/blob/main/docs/install.md).",
          "A documentação não publica RAM nem GPU mínimas para o programa; o que um modelo local exige depende do modelo e do servidor.",
          "Os dados de mercado precisam de internet, mesmo com modelo local."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: "**Um modelo local faz o raciocínio; os dados continuam vindo de provedores.**",
        items: [
          "vLLM, Ollama, LM Studio e servidores semelhantes funcionam pela API no estilo OpenAI, segundo [docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md).",
          "O tamanho do contexto é lido do servidor quando ele informa; caso contrário, defina contextWindow no config.json.",
          "Em modelos do tipo Qwen no vLLM, o ajuste \"chat-template\" liga e desliga o raciocínio.",
          "Segundo a documentação, as chaves ficam em um arquivo legível só por você e são enviadas apenas ao respectivo provedor."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Interativo:** pergunte sobre uma empresa ou mercado e acompanhe o plano, as ferramentas e os agentes especialistas.",
          "**Pergunta única:** `tradingagents -p \"pergunta\"`, com `--json` para eventos legíveis por máquina.",
          "**Limites:** `tradingagents -p \"Full analysis of AAPL\" --limit question.time=20m`, como no [guia de uso](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md).",
          "**Exportar:** `/export` salva a última resposta como relatório PDF ou a transcrição em Markdown."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        content: [
          "**Os recursos abaixo são descritos no README, na documentação e no código-fonte.**"
        ],
        items: [
          "**Modelos locais.** O endereço de um servidor compatível com OpenAI e o nome do modelo vão no arquivo de configuração.",
          "**Fontes.** Cada número leva uma marca que aponta a ferramenta, a origem e a data.",
          "**Sessões.** Cada sessão é guardada e pode ser retomada ou apagada.",
          "**Scripts.** Um modo de pergunta única imprime a resposta, se quiser em JSON.",
          "**Limites.** Dá para limitar tempo, tokens e passos."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Configurações, chaves e sessões ficam em uma pasta no seu diretório pessoal, e a sincronização com uma conta Tauric fica desligada até você ativá-la.** Uma cópia sincronizada contém suas perguntas, as respostas, resultados de ferramentas e a memória recuperada.",
          "Segundo a documentação, a verificação de atualizações não envia identificador e pode ser desligada com TRADINGAGENTS_NO_UPDATE_CHECK=1. Com modelos DeepSeek, o raciocínio anterior é mantido nas sessões, inclusive nas cópias sincronizadas. A [política de privacidade](https://tauric.ai/privacy) dos serviços Tauric diz que ali são coletados perguntas, resultados e registros de atividade, que podem ser processados nos Estados Unidos."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Esperar documentos só com modelo local:** sem chave da Tauric, a tabela de rotas não entrega demonstrações, documentos nem notícias.",
          "**Usar Windows:** o projeto publica apenas versões para Linux e macOS.",
          "**Comando não encontrado:** adicione ~/.local/bin ao PATH (guia de instalação).",
          "**macOS bloqueia um download do navegador:** libere em Ajustes do Sistema, Privacidade e Segurança (guia de instalação).",
          "**/copy não faz nada:** o Terminal do macOS e o GNOME Terminal não deixam programas escrever na área de transferência; use `/export md` (guia de uso).",
          "**Resposta parcial:** o código de saída 3 indica que um limite de tempo, passos ou tokens parou a execução (guia de uso)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        rows: [
          {
            Ferramenta: "[Vibe-Research](/pt/power-local-llm/vibe-research-review)",
            Plataformas: "macOS, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Bancada no navegador para pesquisa de ações, com interface em chinês"
          },
          {
            Ferramenta: "[Agent Zero](/pt/power-local-llm/agent-zero-review)",
            Plataformas: "macOS, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Agente autônomo genérico, sem foco em finanças"
          }
        ],
        note: "Os dados de concorrentes mudam com frequência; confira a página de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O TradingAgents roda no Windows?",
            a: "A documentação lista apenas versões para Linux (x64 e arm64) e macOS."
          },
          {
            q: "Um plano ChatGPT substitui a chave de API?",
            a: "Sim, entre pelo terminal com tradingagents login chatgpt; as perguntas contam nos limites do plano."
          },
          {
            q: "Posso usar só um modelo local?",
            a: "Para o raciocínio sim, por um servidor compatível com OpenAI. Documentos, demonstrações e notícias continuam exigindo uma chave de API da Tauric."
          },
          {
            q: "Ele vai dizer o que comprar?",
            a: "Ele produz texto de pesquisa. Os termos da Tauric dizem que nada é recomendação de investimento, e a decisão é sua."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O TradingAgents vale a pena se você trabalha no terminal e quer respostas cujos números possa rastrear até a fonte. Um modelo local mantém o raciocínio no seu servidor, não os dados: conte com uma chave de API da Tauric se precisar de documentos e notícias. Confira cada número e não trate nenhuma resposta como recomendação de investimento."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[tauric.ai](https://tauric.ai) — site do publicador",
          "[README](https://github.com/TauricResearch/TradingAgents) — início rápido e provedores",
          "[docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md) — provedores de modelos e servidores locais",
          "[docs/usage.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md) — comandos, fontes, sincronização",
          "[routes.ts](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts) — qual provedor entrega quais dados",
          "[Tauric API limits](https://docs.tauric.ai/get-started/limits-and-usage) — cota diária",
          "[Terms](https://tauric.ai/terms) — sem recomendação, lei aplicável",
          "[Privacy](https://tauric.ai/privacy) — tratamento de dados",
          "[Releases](https://github.com/TauricResearch/TradingAgents/releases) — versão 1.0.4 e arquivos"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Vibe-Research](/pt/power-local-llm/vibe-research-review) — pesquisa de ações no seu computador.",
          "[Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente autônomo genérico.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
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
    title: "TradingAgentsレビュー：出典番号付きの市場調査エージェント",
    seoTitle: "TradingAgentsレビュー：数値に出典番号",
    intro: "TradingAgentsは、Tauric ResearchがApache-2.0で公開する、企業と市場を調べるコマンドライン型エージェントです。本レビューでは導入、ローカルモデルサーバー、データ元、使い方、よくある問題、代替ツールを扱います。内容は2027年1月1日に確認したリポジトリ、文書、各ポリシーに基づきます。",
    metaDescription: "TradingAgentsレビュー。Tauric Researchのオープンソース端末エージェントは数値に出典番号を付けます。導入、ローカルモデル、APIキー、制限を解説。",
    twitterDescription: "TradingAgentsレビュー。Tauric Researchのオープンソース端末エージェントは数値に出典番号を付けます。導入、ローカルモデル、APIキー、制限を解説。",
    audience: "導入前にローカルモデルでどこまで使えるかを知りたい、macOSやLinuxの開発者と個人の調査者。",
    readTime: "4分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "tradingagents レビュー",
    targetKeywords: [
      "tradingagents レビュー",
      "tradingagents ollama",
      "tradingagents ローカルllm",
      "tauric apiキー",
      "ai 株式調査 エージェント"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Linux"
    ],
    leadAnswerBlock: "**Tauric ResearchのTradingAgentsは、回答中の数値ごとに出典番号と日付を付けるため、数字の出どころを確認できます。** macOSとLinuxの端末で動き、自分のサーバー上のモデルも使えます。決算書、開示資料、ニュースにはTauricのAPIキーが必要です。調査結果であり、投資助言ではありません。",
    quickAnswerTop: {
      ja: {
        question: "TradingAgentsの強みは何ですか？",
        answer: "出典付きの市場調査を端末で行える点です。回答の数値には、ツール名、データ元、日付を示す番号が付きます。",
        bullets: [
          "最新版は2026年12月23日の1.0.4で、リポジトリは12月29日に更新されています。",
          "モデル：Tauric、ChatGPTプラン、各社API、自分のvLLM・Ollama・LM Studioサーバー。",
          "Tauricキーがないと取得できるのは気配値、日次価格、予測市場の確率のみです。",
          "調査結果であり、投資助言ではありません。"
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
        label: "TradingAgentsを入れる前に",
        anchor: "before-you-install"
      },
      {
        label: "TradingAgentsとは",
        anchor: "what-is-tradingagents"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "TradingAgentsの導入と設定",
        anchor: "setup"
      },
      {
        label: "ハードウェアとシステム要件",
        anchor: "requirements"
      },
      {
        label: "ローカルモデルへの対応",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "機能",
        anchor: "key-features"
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
            text: "TradingAgentsは、計画・データ取得・計算を行うエージェントが端末で市場の質問に答えるツールです。"
          },
          {
            type: "plain-terms",
            text: "企業や市場について質問すると、エージェントが数値を集め、専門のサブエージェントに確認させて、番号付きの出典がある回答を書きます。"
          }
        ],
        items: [
          "特長：数値ごとの番号付き出典と日付、調査計画を先に示すプランモード。",
          "専門エージェント：株式調査、マクロ戦略、定量調査、リスク分析と16の調査手法。",
          "出力：PDFレポートまたはMarkdownの記録。",
          "提供元：Tauric Research。利用規約はカリフォルニア州法に準拠します。",
          "保守状況：2026年12月23日の1.0.4、リポジトリは12月29日更新。"
        ],
        callouts: [
          {
            type: "note",
            text: "実機テストは行っていません。PromptQuorumはTradingAgentsをインストール・実行していません。本ページは投資助言ではなく、利益を約束するものではありません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "TradingAgentsを入れる前に",
        content: "**モデルを選ぶ前に、データの取得元を決めてください。**",
        items: [
          "データ：[ルーティング表](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts)によると、決算書、開示資料、ニュース、マクロ系列はTauric APIのみが提供します。Yahooは気配値と日次価格です。",
          "利用枠：[制限ページ](https://docs.tauric.ai/get-started/limits-and-usage)によると、Standardプランは1UTC日あたり10,000クレジット（データ3,000、AI 7,000）、毎分60リクエストです。",
          "プライバシー：選んだモデルに質問が送られます。外部プロバイダーやTauric APIを使う場合、内容はPCの外に出ます。",
          "正確性：[Tauricの利用規約](https://tauric.ai/terms)は、AIの出力に誤りや自信ありげな誤答が含まれ得るとしています。",
          "代替：中国、米国、香港株向けのブラウザ型ツール[Vibe-Research](/ja/power-local-llm/vibe-research-review)。"
        ],
        note: "出典は2027年1月1日に確認しました。"
      },
      overview: {
        id: "what-is-tradingagents",
        title: "TradingAgentsとは",
        content: [
          "**TradingAgentsは端末向けの調査ツールで、Tauric Researchが[マルチエージェント取引フレームワークの論文](https://arxiv.org/abs/2412.20138)とともに公開しています。** 質問を入力すると、主エージェントが計画し、4つの専門担当に依頼できます。",
          "決算レビューやDCF評価など16の調査手順が同梱され、独自の手順もMarkdownファイルで追加できます。プランモードでは実行前に調査計画を確認できます。"
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "入手方法",
        content: [
          "**配布物は単一の実行ファイルで、端末のコマンド1つで導入できます。**"
        ],
        columns: [
          "項目",
          "内容"
        ],
        rows: [
          {
            "項目": "インストールスクリプト",
            "内容": "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh`（macOS・Linux）"
          },
          {
            "項目": "npm",
            "内容": "`npm i -g @tauric/tradingagents`"
          },
          {
            "項目": "リリースファイル",
            "内容": "[GitHubのリリース](https://github.com/TauricResearch/TradingAgents/releases)（SHA256SUMS付き）"
          },
          {
            "項目": "価格",
            "内容": "コードはApache-2.0で無料。モデルやデータの提供元には各社の条件があります"
          },
          {
            "項目": "公式サイト",
            "内容": "[tauric.ai](https://tauric.ai)"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[tauric.ai/privacy](https://tauric.ai/privacy)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHub](https://github.com/TauricResearch/TradingAgents)"
          }
        ],
        note: "端末が必要です。インストールガイドによると、macOSでブラウザから取得したファイルは、システム設定で一度許可が必要な場合があります。"
      },
      setup: {
        id: "setup",
        title: "TradingAgentsの導入と設定",
        content: "**実行ファイルを1つ入れ、最初のセッションでモデルを選びます。**",
        numberedItems: [
          "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` または `npm i -g @tauric/tradingagents` を実行します。SHA256SUMS付きの配布ファイルは[リリースページ](https://github.com/TauricResearch/TradingAgents/releases)にあります。",
          "`tradingagents` で起動すると、初回はモデル選択の案内が出ます。",
          "自分のサーバーを使う場合はconfig.jsonに指定します：`{ \"model\": \"openai-compatible/your-model\", \"providers\": { \"openai-compatible\": { \"baseURL\": \"https://your-server/v1\" } } }`。",
          "開示資料、決算書、ニュースが必要なら `/login` か `tradingagents key tauric` でTauricのAPIキーを追加します。",
          "質問を入力してEnter。Shift+Tabでプランモードに切り替えます。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "ハードウェアとシステム要件",
        content: "**ビルドはLinuxとmacOS向けで、Windows版は掲載されていません。**",
        items: [
          "[インストールガイド](https://github.com/TauricResearch/TradingAgents/blob/main/docs/install.md)によると、Linux x64・arm64（glibc）と、IntelおよびApple SiliconのmacOSに対応します。",
          "本体の最小RAMやGPUは公開されていません。ローカルモデルの必要性能はモデルとサーバーによります。",
          "ローカルモデルを使う場合でも、市場データにはインターネット接続が必要です。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルへの対応",
        content: "**ローカルモデルは推論を担当し、データは引き続き提供元から取得します。**",
        items: [
          "[docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md)によると、vLLM、Ollama、LM StudioなどはOpenAI形式のAPIで利用できます。",
          "サーバーが文脈長を返せば自動で読み取り、返さない場合はconfig.jsonのcontextWindowで指定します。",
          "vLLMで動かすQwen系モデルは、\"chat-template\"設定で思考の有無を切り替えます。",
          "文書によると、鍵は本人だけが読めるファイルに保存され、各提供元にのみ送られます。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        items: [
          "**対話形式：** 企業や市場について質問し、計画、ツール呼び出し、専門エージェントの動きを確認します。",
          "**単発の質問：** `tradingagents -p \"質問\"`。`--json`で機械可読な出力になります。",
          "**上限指定：** [利用ガイド](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md)の例のように `tradingagents -p \"Full analysis of AAPL\" --limit question.time=20m`。",
          "**書き出し：** `/export` で直前の回答をPDF、または記録をMarkdownで保存します。"
        ]
      },
      features: {
        id: "key-features",
        title: "機能",
        content: [
          "**以下はREADME、文書、ソースコードに記載された機能です。**"
        ],
        items: [
          "**ローカルモデル。** OpenAI互換サーバーのアドレスとモデル名を設定ファイルに書きます。",
          "**出典表示。** 各数値の番号が、ツール、データの出所、日付を指します。",
          "**セッション。** すべて保存され、再開や削除ができます。",
          "**スクリプト利用。** 1問モードは回答を出力し、JSONも選べます。",
          "**上限設定。** 質問ごとの時間、トークン、手順数を制限できます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**設定、鍵、セッションはホームディレクトリ内のフォルダに保存され、Tauricアカウントへの同期は有効にするまでオフです。** 同期されたコピーには質問、回答、ツールの結果、呼び出した記憶が含まれます。",
          "文書によると、更新確認は識別子を送らず、TRADINGAGENTS_NO_UPDATE_CHECK=1で無効化できます。DeepSeekのモデルでは以前の推論がセッションに残り、同期コピーにも含まれます。Tauricサービスの[プライバシーポリシー](https://tauric.ai/privacy)は、プロンプト、結果、操作記録を収集し、米国で処理する場合があるとしています。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある間違い",
        items: [
          "**ローカルモデルだけで開示資料を期待する：** Tauricキーがないと決算書、開示資料、ニュースは取得されません。",
          "**Windowsで使おうとする：** 公開ビルドはLinuxとmacOSのみです。",
          "**コマンドが見つからない：** ~/.local/binをPATHに追加します（インストールガイド）。",
          "**macOSがブラウザでのダウンロードを止める：** システム設定の「プライバシーとセキュリティ」で許可します（インストールガイド）。",
          "**/copyが動かない：** macOSのターミナルとGNOME Terminalはクリップボードへの書き込みを許可しないため、`/export md`を使います（利用ガイド）。",
          "**回答が途中で終わる：** 終了コード3は時間、ステップ、トークンの上限で停止したことを示します（利用ガイド）。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "ツール",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "ツール": "[Vibe-Research](/ja/power-local-llm/vibe-research-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "中国語画面の株式調査用ブラウザーツール"
          },
          {
            "ツール": "[Agent Zero](/ja/power-local-llm/agent-zero-review)",
            "対応環境": "macOS, Windows, Linux",
            "ライセンス": "MIT",
            "主な違い": "金融に特化しない汎用の自律エージェント"
          }
        ],
        note: "競合の情報は変わりやすいため、各プロジェクトのページで確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "TradingAgentsはWindowsで動きますか？",
            a: "文書に掲載されているビルドはLinux（x64とarm64）とmacOSのみです。"
          },
          {
            q: "APIキーの代わりにChatGPTプランは使えますか？",
            a: "はい。端末で tradingagents login chatgpt からサインインできます。質問はプランの利用上限に含まれます。"
          },
          {
            q: "ローカルモデルだけで使えますか？",
            a: "推論はOpenAI互換サーバー経由で可能です。開示資料、決算書、ニュースには引き続きTauricのAPIキーが必要です。"
          },
          {
            q: "何を買うべきか教えてくれますか？",
            a: "調査文章を作るツールです。Tauricの規約は投資助言ではないとしており、判断はご自身で行います。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "端末で作業し、数値を出典までたどれる調査結果が欲しい人には、TradingAgentsは使う価値があります。ローカルモデルで自分のサーバーに置けるのは推論だけで、データは別です。開示資料やニュースが必要ならTauricのAPIキーを用意してください。数値は必ず確認し、回答を投資助言と受け取らないでください。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[tauric.ai](https://tauric.ai)：公開元サイト",
          "[README](https://github.com/TauricResearch/TradingAgents)：導入と対応事業者",
          "[docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md)：モデル事業者とローカルサーバー",
          "[docs/usage.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md)：コマンド、出典、同期",
          "[routes.ts](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts)：データごとの提供元",
          "[Tauric API limits](https://docs.tauric.ai/get-started/limits-and-usage)：1日の利用枠",
          "[Terms](https://tauric.ai/terms)：投資助言でないこと、準拠法",
          "[Privacy](https://tauric.ai/privacy)：データの扱い",
          "[Releases](https://github.com/TauricResearch/TradingAgents/releases)：バージョン1.0.4と配布ファイル"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Vibe-Research](/ja/power-local-llm/vibe-research-review)：手元の端末で使う株式調査ツール。",
          "[Agent Zero](/ja/power-local-llm/agent-zero-review)：汎用の自律エージェント。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — その他のローカルAIツール。"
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
    title: "TradingAgents 评测：给数字标注出处的研究智能体",
    seoTitle: "TradingAgents 评测：每个数字带出处",
    intro: "TradingAgents 是 Tauric Research 以 Apache-2.0 许可发布的命令行研究智能体，用于研究公司和市场。本文介绍安装、本地模型服务器、数据来源、使用方法、常见问题和替代工具，内容依据 2027 年 1 月 1 日查阅的代码仓库、文档和政策。",
    metaDescription: "TradingAgents 评测：Tauric Research 的开源终端智能体为每个数字标注来源和日期。介绍安装、本地模型、API 密钥、使用限制和替代工具。",
    twitterDescription: "TradingAgents 评测：Tauric Research 的开源终端智能体为每个数字标注来源和日期。介绍安装、本地模型、API 密钥、使用限制和替代工具。",
    audience: "想在安装前了解本地模型能覆盖到什么程度的 macOS、Linux 开发者和个人研究者。",
    readTime: "阅读约4分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "tradingagents 评测",
    targetKeywords: [
      "tradingagents 评测",
      "tradingagents ollama",
      "tradingagents 本地模型",
      "tauric api 密钥",
      "ai 股票研究智能体"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Linux"
    ],
    leadAnswerBlock: "**Tauric Research 的 TradingAgents 为回答中的每个数字标注编号来源和日期，方便你核对数字出处。** 它在 macOS 和 Linux 的终端中运行，可使用你自己服务器上的模型。财报、监管文件和新闻需要 Tauric API 密钥。仅为研究输出，不构成投资建议。",
    quickAnswerTop: {
      zh: {
        question: "TradingAgents 的强项是什么？",
        answer: "在终端里做带出处的市场研究：回答中的每个数字都带编号引用，标明工具、数据来源和日期。",
        bullets: [
          "最新版本为 2026 年 12 月 23 日的 1.0.4，仓库于 12 月 29 日更新。",
          "模型：Tauric、ChatGPT 订阅、托管 API，或自建的 vLLM、Ollama、LM Studio 服务器。",
          "没有 Tauric 密钥时，只能获取报价、日线价格和预测市场赔率。",
          "仅为研究输出，不构成投资建议。"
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
        label: "安装 TradingAgents 之前",
        anchor: "before-you-install"
      },
      {
        label: "TradingAgents 是什么",
        anchor: "what-is-tradingagents"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "安装与配置 TradingAgents",
        anchor: "setup"
      },
      {
        label: "硬件与系统要求",
        anchor: "requirements"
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
        label: "功能",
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
            text: "TradingAgents 在终端里用会规划、取数和计算的智能体回答市场问题。"
          },
          {
            type: "plain-terms",
            text: "你询问某家公司或某个市场，智能体收集数据，交给专门的子智能体分析，再写出带编号来源的回答。"
          }
        ],
        items: [
          "亮点：每个数字带编号来源和日期，计划模式可先显示研究计划。",
          "专家智能体：股票研究、宏观策略、量化研究和风险分析，内置十六种研究方法。",
          "输出：PDF 报告或 Markdown 记录。",
          "发布方：Tauric Research，其条款适用加利福尼亚州法律。",
          "维护情况：2026 年 12 月 23 日发布 1.0.4，仓库于 12 月 29 日更新。"
        ],
        callouts: [
          {
            type: "note",
            text: "未经实机测试：PromptQuorum 没有安装或运行过 TradingAgents。本页内容不构成投资建议，也不承诺任何收益。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 TradingAgents 之前",
        content: "**选模型之前，先确定数据从哪里来。**",
        items: [
          "数据：据[路由表](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts)，财报、监管文件、新闻和宏观数据只由 Tauric API 提供；Yahoo 提供报价和日线价格。",
          "额度：据[限额页面](https://docs.tauric.ai/get-started/limits-and-usage)，Standard 档每个 UTC 日 10,000 积分（数据 3,000、AI 7,000），每分钟 60 次请求。",
          "隐私：你选择的模型会收到你的问题；使用托管服务或 Tauric API 时，内容会离开你的电脑。",
          "准确性：[Tauric 条款](https://tauric.ai/terms)称 AI 输出可能包含错误，或看似笃定却不正确的结果。",
          "替代方案：面向中国、美国和香港股票的浏览器研究工具 [Vibe-Research](/zh/power-local-llm/vibe-research-review)。"
        ],
        note: "资料查阅日期：2027 年 1 月 1 日。"
      },
      overview: {
        id: "what-is-tradingagents",
        title: "TradingAgents 是什么",
        content: [
          "**TradingAgents 是面向终端的研究工具，由 Tauric Research 随[一篇多智能体交易框架论文](https://arxiv.org/abs/2412.20138)一起发布。** 你输入问题，主智能体负责规划，并可调用四个专门角色。",
          "内置十六种研究方法，例如财报回顾或现金流折现估值，也可以用 Markdown 文件添加自己的方法。计划模式会在执行前展示研究计划。"
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "获取方式",
        content: [
          "**项目提供单个可执行文件，用一条终端命令即可安装。**"
        ],
        columns: [
          "项目",
          "说明"
        ],
        rows: [
          {
            "项目": "安装脚本",
            "说明": "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh`（macOS 和 Linux）"
          },
          {
            "项目": "npm",
            "说明": "`npm i -g @tauric/tradingagents`"
          },
          {
            "项目": "发布文件",
            "说明": "[GitHub 发布页](https://github.com/TauricResearch/TradingAgents/releases)，附 SHA256SUMS"
          },
          {
            "项目": "价格",
            "说明": "代码依 Apache-2.0 免费；模型和数据服务商各有条款"
          },
          {
            "项目": "官网",
            "说明": "[tauric.ai](https://tauric.ai)"
          },
          {
            "项目": "隐私政策",
            "说明": "[tauric.ai/privacy](https://tauric.ai/privacy)"
          },
          {
            "项目": "源代码",
            "说明": "[GitHub](https://github.com/TauricResearch/TradingAgents)"
          }
        ],
        note: "需要使用终端。安装指南称，在 macOS 上用浏览器下载的文件可能需要在系统设置中放行一次。"
      },
      setup: {
        id: "setup",
        title: "安装与配置 TradingAgents",
        content: "**安装一个可执行文件，然后在首次会话中选择模型。**",
        numberedItems: [
          "运行 `curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` 或 `npm i -g @tauric/tradingagents`；带 SHA256SUMS 的发布文件见[发布页面](https://github.com/TauricResearch/TradingAgents/releases)。",
          "用 `tradingagents` 启动，首次会话会引导选择模型。",
          "使用自建服务器时，在 config.json 中设置：`{ \"model\": \"openai-compatible/your-model\", \"providers\": { \"openai-compatible\": { \"baseURL\": \"https://your-server/v1\" } } }`。",
          "如需监管文件、财报和新闻，用 `/login` 或 `tradingagents key tauric` 添加 Tauric API 密钥。",
          "输入问题后按 Enter；按 Shift+Tab 切换到计划模式。"
        ]
      },
      requirements: {
        id: "requirements",
        title: "硬件与系统要求",
        content: "**提供 Linux 和 macOS 版本，未列出 Windows 版本。**",
        items: [
          "据[安装指南](https://github.com/TauricResearch/TradingAgents/blob/main/docs/install.md)，支持 Linux x64 与 arm64（glibc），以及 Intel 和 Apple 芯片的 macOS。",
          "文档没有公布程序本身的最低内存或显卡要求；本地模型的需求取决于模型和运行它的服务器。",
          "即使使用本地模型，获取市场数据仍需联网。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: "**本地模型负责推理，数据仍来自数据提供方。**",
        items: [
          "据 [docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md)，vLLM、Ollama、LM Studio 等服务器可通过 OpenAI 兼容 API 使用。",
          "服务器返回上下文长度时会自动读取，否则在 config.json 中设置 contextWindow。",
          "在 vLLM 上运行 Qwen 类模型时，\"chat-template\" 设置用于开关思考。",
          "文档称密钥保存在只有你能读取的文件中，且只发送给对应的提供方。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**交互模式：** 询问某家公司或市场，查看计划、工具调用和专家智能体的执行过程。",
          "**单次提问：** `tradingagents -p \"问题\"`，加 `--json` 输出机器可读事件。",
          "**设置上限：** 如[使用指南](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md)所示：`tradingagents -p \"Full analysis of AAPL\" --limit question.time=20m`。",
          "**导出：** `/export` 把上一条回答存为 PDF 报告，或把会话记录存为 Markdown。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        content: [
          "**以下功能来自 README、文档和源代码的说明。**"
        ],
        items: [
          "**本地模型。** 在配置文件中填写 OpenAI 兼容服务器地址和模型名称。",
          "**来源标注。** 每个数字的编号指向所用工具、数据出处和日期。",
          "**会话。** 所有会话都会保存，可继续或删除。",
          "**脚本调用。** 单问题模式直接输出回答，可选 JSON。",
          "**上限。** 可限制每个问题的时间、token 和步骤数。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**设置、密钥和会话保存在你主目录下的文件夹中，与 Tauric 账户的会话同步默认关闭，需手动开启。** 同步副本包含你的问题、回答、工具结果以及调用的记忆。",
          "文档称更新检查不发送标识符，可用 TRADINGAGENTS_NO_UPDATE_CHECK=1 关闭。使用 DeepSeek 模型时，先前的推理内容会保留在会话中（包括同步副本）。Tauric 服务的[隐私政策](https://tauric.ai/privacy)称会收集提示词、结果和活动记录，并可能在美国处理。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**只用本地模型却期待监管文件：** 没有 Tauric 密钥时，路由表不提供财报、监管文件或新闻。",
          "**在 Windows 上使用：** 项目只发布 Linux 和 macOS 版本。",
          "**找不到命令：** 把 ~/.local/bin 加入 PATH（安装指南）。",
          "**macOS 拦截浏览器下载的文件：** 在“系统设置 > 隐私与安全性”中放行（安装指南）。",
          "**/copy 没反应：** macOS 终端和 GNOME Terminal 不允许程序写入剪贴板，请用 `/export md`（使用指南）。",
          "**回答不完整：** 退出码 3 表示因时间、步数或 token 上限而停止（使用指南）。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "工具",
          "平台",
          "许可证",
          "主要区别"
        ],
        rows: [
          {
            "工具": "[Vibe-Research](/zh/power-local-llm/vibe-research-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "MIT",
            "主要区别": "中文界面的股票研究浏览器工作台"
          },
          {
            "工具": "[Agent Zero](/zh/power-local-llm/agent-zero-review)",
            "平台": "macOS, Windows, Linux",
            "许可证": "MIT",
            "主要区别": "通用自主智能体，不专注金融"
          }
        ],
        note: "竞品信息经常变化，请以各项目自己的页面为准。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "TradingAgents 能在 Windows 上运行吗？",
            a: "文档只列出 Linux（x64 和 arm64）和 macOS 版本。"
          },
          {
            q: "可以用 ChatGPT 订阅代替 API 密钥吗？",
            a: "可以，在终端中用 tradingagents login chatgpt 登录；提问会计入订阅的使用限额。"
          },
          {
            q: "可以只用本地模型吗？",
            a: "推理可以通过 OpenAI 兼容服务器完成；监管文件、财报和新闻仍需要 Tauric API 密钥。"
          },
          {
            q: "它会告诉我买什么吗？",
            a: "它只生成研究文本。Tauric 条款称其内容不是投资建议，决定由你自己做出。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "如果你习惯用终端，并希望研究结论里的每个数字都能追溯来源，TradingAgents 值得使用。本地模型只能让推理留在自己的服务器上，数据并非如此；需要监管文件和新闻时请准备 Tauric API 密钥。请核对每个数字，不要把任何回答当作投资建议。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[tauric.ai](https://tauric.ai)：发布方网站",
          "[README](https://github.com/TauricResearch/TradingAgents)：快速上手与服务商",
          "[docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md)：模型服务商与本地服务器",
          "[docs/usage.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md)：命令、来源、同步",
          "[routes.ts](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts)：各类数据由谁提供",
          "[Tauric API limits](https://docs.tauric.ai/get-started/limits-and-usage)：每日额度",
          "[Terms](https://tauric.ai/terms)：非投资建议与适用法律",
          "[Privacy](https://tauric.ai/privacy)：数据处理",
          "[Releases](https://github.com/TauricResearch/TradingAgents/releases)：1.0.4 版本与文件"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Vibe-Research](/zh/power-local-llm/vibe-research-review)：在本机运行的股票研究工作台。",
          "[Agent Zero](/zh/power-local-llm/agent-zero-review)：通用自主智能体。",
          "[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。"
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
    title: "مراجعة TradingAgents: وكيل Tauric Research يذكر مصدر كل رقم",
    seoTitle: "مراجعة TradingAgents: أرقام بمصادر مرقّمة",
    intro: "TradingAgents وكيل سطر أوامر من Tauric Research بترخيص Apache-2.0 يبحث في الشركات والأسواق. تتناول هذه المراجعة التثبيت وخوادم النماذج المحلية ومصادر البيانات والاستخدام والمشكلات الشائعة والبدائل، استنادًا إلى المستودع والوثائق والسياسات التي قُرئت في 1 يناير 2027.",
    metaDescription: "مراجعة TradingAgents: وكيل طرفية مفتوح المصدر من Tauric Research يرقّم مصدر كل رقم. الإعداد والنماذج المحلية ومفتاح البيانات والحدود.",
    twitterDescription: "مراجعة TradingAgents: وكيل طرفية مفتوح المصدر من Tauric Research يرقّم مصدر كل رقم. الإعداد والنماذج المحلية ومفتاح البيانات والحدود.",
    audience: "المطورون والباحثون المستقلون على macOS أو Linux الذين يريدون معرفة ما يغطيه النموذج المحلي قبل التثبيت.",
    readTime: "4 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة tradingagents",
    targetKeywords: [
      "مراجعة tradingagents",
      "tradingagents ollama",
      "tradingagents نموذج محلي",
      "مفتاح tauric api",
      "وكيل ذكاء اصطناعي لأبحاث الأسهم"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Linux"
    ],
    leadAnswerBlock: "**يضع TradingAgents من Tauric Research لكل رقم في إجاباته مصدرًا مرقّمًا بتاريخه، فتستطيع التحقق من أين جاء.** يعمل في الطرفية على macOS وLinux مع نموذج على خادمك. وتحتاج القوائم المالية والإفصاحات والأخبار إلى مفتاح Tauric API. ناتج بحثي فقط وليس نصيحة استثمارية.",
    quickAnswerTop: {
      ar: {
        question: "ما أبرز ما يجيده TradingAgents؟",
        answer: "البحث في الأسواق مع توثيق المصادر في الطرفية: كل رقم يحمل مرجعًا مرقّمًا يبيّن الأداة ومصدر البيانات والتاريخ.",
        bullets: [
          "أحدث إصدار 1.0.4 بتاريخ 23 ديسمبر 2026، وحُدّث المستودع في 29 ديسمبر 2026.",
          "النماذج: Tauric أو اشتراك ChatGPT أو واجهات مستضافة أو خادمك vLLM أو Ollama أو LM Studio.",
          "دون مفتاح Tauric تُجلب أسعار الأسهم والأسعار اليومية واحتمالات أسواق التنبؤ فقط.",
          "ناتج بحثي فقط وليس نصيحة استثمارية."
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
        label: "قبل تثبيت TradingAgents",
        anchor: "before-you-install"
      },
      {
        label: "ما هو TradingAgents؟",
        anchor: "what-is-tradingagents"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "تثبيت TradingAgents وإعداده",
        anchor: "setup"
      },
      {
        label: "متطلبات العتاد والنظام",
        anchor: "requirements"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة الاستخدام",
        anchor: "usage"
      },
      {
        label: "الميزات",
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
            text: "يجيب TradingAgents عن أسئلة السوق في الطرفية بوكلاء يخططون ويجلبون البيانات ويحسبون."
          },
          {
            type: "plain-terms",
            text: "تسأل عن شركة أو سوق، فيجمع الوكيل الأرقام ويكلف وكلاء متخصصين بفحصها ثم يكتب إجابة بمصادر مرقمة."
          }
        ],
        items: [
          "الميزة: مصادر مرقّمة ومؤرخة لكل رقم، ووضع خطة يعرض خطة البحث أولًا.",
          "وكلاء متخصصون: بحث الأسهم واستراتيجية الاقتصاد الكلي والبحث الكمي وتحليل المخاطر مع ستة عشر أسلوب بحث.",
          "المخرجات: تقرير PDF أو سجل Markdown.",
          "الناشر: Tauric Research، وتخضع شروطه لقانون كاليفورنيا.",
          "الصيانة: الإصدار 1.0.4 في 23 ديسمبر 2026، وتحديث المستودع في 29 ديسمبر 2026."
        ],
        callouts: [
          {
            type: "note",
            text: "لم نختبره عمليًا: لم تثبّت PromptQuorum أداة TradingAgents ولم تشغّلها. لا شيء هنا نصيحة استثمارية ولا وعد بأي عائد."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت TradingAgents",
        content: "**قرّر من أين ستأتي بياناتك قبل اختيار النموذج.**",
        items: [
          "البيانات: القوائم والإفصاحات والأخبار وسلاسل الاقتصاد الكلي تقدّمها واجهة Tauric API وحدها بحسب [جدول التوجيه](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts)، ويغطي Yahoo الأسعار اللحظية واليومية.",
          "الحصة: الفئة Standard تمنح 10,000 رصيد لكل يوم UTC (3,000 للبيانات و7,000 للذكاء) و60 طلبًا في الدقيقة بحسب [صفحة الحدود](https://docs.tauric.ai/get-started/limits-and-usage).",
          "الخصوصية: النموذج الذي تختاره يستقبل أسئلتك، ومع مزوّد مستضاف أو Tauric API تغادر جهازك.",
          "الدقة: تقول [شروط Tauric](https://tauric.ai/terms) إن مخرجات الذكاء قد تحوي أخطاء أو نتائج واثقة لكنها غير صحيحة.",
          "البدائل: [Vibe-Research](/ar/power-local-llm/vibe-research-review) بيئة عمل في المتصفح لأسهم الصين والولايات المتحدة وهونغ كونغ."
        ],
        note: "قُرئت المصادر في 1 يناير 2027."
      },
      overview: {
        id: "what-is-tradingagents",
        title: "ما هو TradingAgents؟",
        content: [
          "**TradingAgents أداة بحث للطرفية تنشرها Tauric Research مع [ورقة علمية عن أطر التداول متعددة الوكلاء](https://arxiv.org/abs/2412.20138).** تكتب سؤالًا فيخطط الوكيل الرئيسي ويمكنه تكليف أربعة متخصصين.",
          "تأتي معها ست عشرة طريقة بحث، مثل مراجعة الأرباح أو التقييم بالتدفقات النقدية المخصومة، ويمكنك إضافة طرقك بملفات Markdown. ويعرض وضع التخطيط الخطة قبل تنفيذها."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "طريقة الحصول عليه",
        content: [
          "**ينشر المشروع ملفًا تنفيذيًا واحدًا يُثبَّت بأمر واحد.**"
        ],
        columns: [
          "الخيار",
          "التفاصيل"
        ],
        rows: [
          {
            "الخيار": "سكربت التثبيت",
            "التفاصيل": "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` (macOS وLinux)"
          },
          {
            "الخيار": "npm",
            "التفاصيل": "`npm i -g @tauric/tradingagents`"
          },
          {
            "الخيار": "ملفات الإصدار",
            "التفاصيل": "[إصدارات GitHub](https://github.com/TauricResearch/TradingAgents/releases) مع SHA256SUMS"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "الشيفرة مجانية بترخيص Apache-2.0، ولمزودي النماذج والبيانات شروطهم"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[tauric.ai](https://tauric.ai)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "التفاصيل": "[tauric.ai/privacy](https://tauric.ai/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التفاصيل": "[GitHub](https://github.com/TauricResearch/TradingAgents)"
          }
        ],
        note: "يلزم استخدام الطرفية. وبحسب دليل التثبيت قد يحتاج ملف نُزّل بالمتصفح على macOS إلى السماح به مرة من الإعدادات."
      },
      setup: {
        id: "setup",
        title: "تثبيت TradingAgents وإعداده",
        content: "**ثبّت ملفًا تنفيذيًا واحدًا ثم اختر النموذج في الجلسة الأولى.**",
        numberedItems: [
          "نفّذ `curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` أو `npm i -g @tauric/tradingagents`؛ وملفات الإصدارات مع SHA256SUMS في [صفحة الإصدارات](https://github.com/TauricResearch/TradingAgents/releases).",
          "شغّله بالأمر `tradingagents`، وترشدك الجلسة الأولى إلى اختيار النموذج.",
          "لاستخدام خادمك عرّفه في config.json: `{ \"model\": \"openai-compatible/your-model\", \"providers\": { \"openai-compatible\": { \"baseURL\": \"https://your-server/v1\" } } }`.",
          "أضف مفتاح Tauric API بالأمر `/login` أو `tradingagents key tauric` إن أردت الإفصاحات والقوائم والأخبار.",
          "اكتب سؤالًا واضغط Enter، واضغط Shift+Tab للانتقال إلى وضع الخطة."
        ]
      },
      requirements: {
        id: "requirements",
        title: "متطلبات العتاد والنظام",
        content: "**توجد نسخ لنظامي Linux وmacOS، ولا تُدرج نسخة لـ Windows.**",
        items: [
          "بحسب [دليل التثبيت](https://github.com/TauricResearch/TradingAgents/blob/main/docs/install.md): Linux x64 وarm64 (glibc) وmacOS على Intel وApple Silicon.",
          "لا تنشر الوثائق حدًا أدنى للذاكرة أو بطاقة الرسوميات للبرنامج نفسه، ومتطلبات النموذج المحلي تتوقف على النموذج والخادم.",
          "تحتاج بيانات السوق إلى اتصال بالإنترنت حتى مع نموذج محلي."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: "**النموذج المحلي يتولى الاستدلال، أما البيانات فتأتي من مزوّديها.**",
        items: [
          "بحسب [docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md) تعمل خوادم vLLM وOllama وLM Studio وما يشبهها عبر واجهة بنمط OpenAI.",
          "يُقرأ طول السياق من الخادم إن أعلنه، وإلا فحدّده بقيمة contextWindow في config.json.",
          "مع نماذج مثل Qwen على vLLM يتحكم الإعداد \"chat-template\" بتشغيل التفكير وإيقافه.",
          "بحسب الوثائق تُحفظ المفاتيح في ملف لا يقرؤه سواك ولا تُرسل إلا إلى مزوّدها."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة الاستخدام",
        items: [
          "**تفاعلي:** اسأل عن شركة أو سوق وتابع الخطة واستدعاءات الأدوات والوكلاء المتخصصين.",
          "**سؤال واحد:** `tradingagents -p \"question\"`، ومع `--json` تحصل على أحداث تقرؤها البرامج.",
          "**الحدود:** `tradingagents -p \"Full analysis of AAPL\" --limit question.time=20m` كما في [دليل الاستخدام](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md).",
          "**التصدير:** يحفظ `/export` آخر إجابة تقرير PDF أو السجل بصيغة Markdown."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        content: [
          "**الميزات التالية كما يصفها README والوثائق والشيفرة المصدرية.**"
        ],
        items: [
          "**النماذج المحلية.** تضع عنوان خادم متوافق مع OpenAI واسم النموذج في ملف الإعداد.",
          "**المصادر.** يحمل كل رقم مرجعًا إلى الأداة ومصدر البيانات والتاريخ.",
          "**الجلسات.** تُحفظ كل جلسة ويمكن استئنافها أو حذفها.",
          "**البرمجة النصية.** وضع السؤال الواحد يطبع الإجابة، ويمكن بصيغة JSON.",
          "**الحدود.** يمكن تقييد الوقت والرموز والخطوات."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تُحفظ الإعدادات والمفاتيح والجلسات في مجلد ضمن دليلك الشخصي، وتبقى مزامنة الجلسات مع حساب Tauric متوقفة حتى تفعّلها.** وتضم النسخة المتزامنة أسئلتك والإجابات ونتائج الأدوات وما استُرجع من الذاكرة.",
          "بحسب الوثائق لا يرسل فحص التحديثات أي معرّف، ويمكن إيقافه بـ TRADINGAGENTS_NO_UPDATE_CHECK=1. ومع نماذج DeepSeek يُحتفظ بالاستدلال السابق في الجلسات ومنها النسخ المتزامنة. وتقول [سياسة خصوصية](https://tauric.ai/privacy) خدمات Tauric إن المطالبات والنتائج وسجلات النشاط تُجمع هناك وقد تُعالج في الولايات المتحدة."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**توقّع الإفصاحات مع نموذج محلي وحده:** دون مفتاح Tauric لا يقدّم جدول التوجيه قوائم أو إفصاحات أو أخبارًا.",
          "**استخدام Windows:** المشروع ينشر نسخ Linux وmacOS فقط.",
          "**الأمر غير موجود:** أضف ~/.local/bin إلى PATH (دليل التثبيت).",
          "**يمنع macOS ملفًا نُزّل بالمتصفح:** اسمح به من إعدادات النظام ثم الخصوصية والأمان (دليل التثبيت).",
          "**لا يعمل /copy:** لا تسمح طرفية macOS وGNOME Terminal للبرامج بالكتابة في الحافظة، فاستخدم `/export md` (دليل الاستخدام).",
          "**إجابة ناقصة:** رمز الخروج 3 يعني توقف التشغيل عند حدّ الوقت أو الخطوات أو الرموز (دليل الاستخدام)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "الأداة",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "الأداة": "[Vibe-Research](/ar/power-local-llm/vibe-research-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "MIT",
            "الفرق الأساسي": "منصة في المتصفح لأبحاث الأسهم بواجهة صينية"
          },
          {
            "الأداة": "[Agent Zero](/ar/power-local-llm/agent-zero-review)",
            "المنصات": "macOS, Windows, Linux",
            "الترخيص": "MIT",
            "الفرق الأساسي": "وكيل مستقل عام غير متخصص في المال"
          }
        ],
        note: "تتغير بيانات المنافسين كثيرًا، فراجع صفحة كل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل TradingAgents على Windows؟",
            a: "تذكر الوثائق نسخًا لنظامي Linux (x64 وarm64) وmacOS فقط."
          },
          {
            q: "هل يغني اشتراك ChatGPT عن مفتاح API؟",
            a: "نعم، سجّل الدخول من الطرفية بالأمر tradingagents login chatgpt، وتُحتسب الأسئلة ضمن حدود الاشتراك."
          },
          {
            q: "هل يمكنني استخدام نموذج محلي فقط؟",
            a: "للاستدلال نعم عبر خادم متوافق مع OpenAI، أما الإفصاحات والقوائم والأخبار فتظل تحتاج مفتاح Tauric API."
          },
          {
            q: "هل سيخبرني بما أشتري؟",
            a: "إنه ينتج نصوصًا بحثية، وتنص شروط Tauric على أن لا شيء منها نصيحة استثمارية، والقرار لك."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يستحق TradingAgents الاستخدام إن كنت تعمل في الطرفية وتريد إجابات تستطيع تتبّع أرقامها إلى مصدرها. النموذج المحلي يبقي الاستدلال على خادمك لا البيانات، فجهّز مفتاح Tauric API إن احتجت الإفصاحات والأخبار. تحقّق من كل رقم ولا تعدّ أي إجابة نصيحة استثمارية."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[tauric.ai](https://tauric.ai) — موقع الناشر",
          "[README](https://github.com/TauricResearch/TradingAgents) — البدء السريع والمزودون",
          "[docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md) — مزودو النماذج والخوادم المحلية",
          "[docs/usage.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md) — الأوامر والمصادر والمزامنة",
          "[routes.ts](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts) — أي مزود يقدم أي بيانات",
          "[Tauric API limits](https://docs.tauric.ai/get-started/limits-and-usage) — الحصة اليومية",
          "[Terms](https://tauric.ai/terms) — ليست نصيحة، والقانون الحاكم",
          "[Privacy](https://tauric.ai/privacy) — معالجة البيانات",
          "[Releases](https://github.com/TauricResearch/TradingAgents/releases) — الإصدار 1.0.4 وملفاته"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Vibe-Research](/ar/power-local-llm/vibe-research-review) — منصة لأبحاث الأسهم على حاسوبك.",
          "[Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستقل عام.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    title: "TradingAgents 리뷰: 수치마다 출처를 다는 Tauric 에이전트",
    seoTitle: "TradingAgents 리뷰: 수치마다 번호 출처",
    intro: "TradingAgents는 Tauric Research가 Apache-2.0으로 공개한, 기업과 시장을 조사하는 명령줄 에이전트입니다. 이 리뷰는 설치, 로컬 모델 서버, 데이터 출처, 사용법, 자주 생기는 문제, 대안을 다루며, 2027년 1월 1일에 확인한 저장소·문서·정책을 바탕으로 합니다.",
    metaDescription: "TradingAgents 리뷰: Tauric Research의 오픈소스 터미널 에이전트는 수치마다 출처 번호를 답니다. 설치, 로컬 모델, API 키, 한도를 정리.",
    twitterDescription: "TradingAgents 리뷰: Tauric Research의 오픈소스 터미널 에이전트는 수치마다 출처 번호를 답니다. 설치, 로컬 모델, API 키, 한도를 정리.",
    audience: "설치 전에 로컬 모델로 어디까지 되는지 알고 싶은 macOS, Linux 개발자와 개인 조사자.",
    readTime: "4분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "tradingagents 리뷰",
    targetKeywords: [
      "tradingagents 리뷰",
      "tradingagents ollama",
      "tradingagents 로컬 llm",
      "tauric api 키",
      "ai 주식 조사 에이전트"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "macOS",
      "Linux"
    ],
    leadAnswerBlock: "**Tauric Research의 TradingAgents는 답변의 수치마다 번호가 붙은 출처와 날짜를 표시해, 숫자가 어디서 왔는지 확인할 수 있습니다.** macOS와 Linux 터미널에서 동작하며 자체 서버의 모델도 쓸 수 있습니다. 재무제표, 공시, 뉴스에는 Tauric API 키가 필요합니다. 조사 결과일 뿐 투자 조언이 아닙니다.",
    quickAnswerTop: {
      ko: {
        question: "TradingAgents의 강점은 무엇입니까?",
        answer: "터미널에서 출처가 붙은 시장 조사를 할 수 있다는 점입니다. 수치마다 도구, 데이터 출처, 날짜를 담은 번호 참조가 붙습니다.",
        bullets: [
          "최신 릴리스는 2026년 12월 23일의 1.0.4이며 저장소는 12월 29일에 갱신되었습니다.",
          "모델: Tauric, ChatGPT 요금제, 호스팅 API, 자체 vLLM·Ollama·LM Studio 서버.",
          "Tauric 키가 없으면 시세, 일별 가격, 예측시장 확률만 가져옵니다.",
          "조사 결과일 뿐 투자 조언이 아닙니다."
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
        label: "TradingAgents 설치 전에 확인할 것",
        anchor: "before-you-install"
      },
      {
        label: "TradingAgents이란",
        anchor: "what-is-tradingagents"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "TradingAgents 설치와 설정",
        anchor: "setup"
      },
      {
        label: "하드웨어 및 시스템 요구 사항",
        anchor: "requirements"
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
        label: "기능",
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
            text: "TradingAgents는 계획, 데이터 수집, 계산을 하는 에이전트로 터미널에서 시장 질문에 답합니다."
          },
          {
            type: "plain-terms",
            text: "기업이나 시장을 물으면 에이전트가 수치를 모으고 전문 하위 에이전트에게 검토시킨 뒤 번호가 붙은 출처와 함께 답을 작성합니다."
          }
        ],
        items: [
          "강점: 수치마다 번호 출처와 날짜, 조사 계획을 먼저 보여 주는 플랜 모드.",
          "전문 에이전트: 주식 분석, 거시 전략, 퀀트 분석, 위험 분석과 16가지 조사 방법.",
          "출력: PDF 보고서 또는 Markdown 기록.",
          "제공사: Tauric Research이며 약관은 캘리포니아 법을 따릅니다.",
          "유지 관리: 2026년 12월 23일 1.0.4, 저장소는 12월 29일 갱신."
        ],
        callouts: [
          {
            type: "note",
            text: "직접 테스트하지 않았습니다. PromptQuorum은 TradingAgents를 설치하거나 실행하지 않았습니다. 이 글은 투자 조언이 아니며 수익을 약속하지 않습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "TradingAgents 설치 전에 확인할 것",
        content: "**모델을 고르기 전에 데이터를 어디서 받을지 정하십시오.**",
        items: [
          "데이터: [라우팅 표](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts)에 따르면 재무제표, 공시, 뉴스, 거시 지표는 Tauric API만 제공하며, Yahoo는 시세와 일별 가격을 담당합니다.",
          "한도: [한도 페이지](https://docs.tauric.ai/get-started/limits-and-usage)에 따르면 Standard 등급은 UTC 하루 10,000 크레딧(데이터 3,000, AI 7,000)과 분당 60회 요청입니다.",
          "개인정보: 선택한 모델이 질문을 받습니다. 호스팅 제공자나 Tauric API를 쓰면 질문이 컴퓨터 밖으로 나갑니다.",
          "정확성: [Tauric 약관](https://tauric.ai/terms)은 AI 출력에 오류나 확신에 찬 잘못된 결과가 있을 수 있다고 밝힙니다.",
          "대안: 중국·미국·홍콩 주식용 브라우저 작업 도구 [Vibe-Research](/ko/power-local-llm/vibe-research-review)."
        ],
        note: "출처 확인일: 2027년 1월 1일."
      },
      overview: {
        id: "what-is-tradingagents",
        title: "TradingAgents이란",
        content: [
          "**TradingAgents는 터미널용 조사 도구로, Tauric Research가 [다중 에이전트 트레이딩 프레임워크 논문](https://arxiv.org/abs/2412.20138)과 함께 공개했습니다.** 질문을 입력하면 주 에이전트가 계획하고 네 전문 담당에게 맡길 수 있습니다.",
          "실적 검토, 현금흐름할인 평가 등 16가지 조사 방법이 들어 있고 Markdown 파일로 직접 추가할 수 있습니다. 계획 모드는 실행 전에 조사 계획을 보여 줍니다."
        ]
      },
      getIt: {
        id: "get-it",
        itemHeadings: true,
        title: "받는 방법",
        content: [
          "**배포물은 실행 파일 하나이며 터미널 명령 한 줄로 설치합니다.**"
        ],
        columns: [
          "항목",
          "내용"
        ],
        rows: [
          {
            "항목": "설치 스크립트",
            "내용": "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` (macOS, Linux)"
          },
          {
            "항목": "npm",
            "내용": "`npm i -g @tauric/tradingagents`"
          },
          {
            "항목": "릴리스 파일",
            "내용": "[GitHub 릴리스](https://github.com/TauricResearch/TradingAgents/releases), SHA256SUMS 포함"
          },
          {
            "항목": "가격",
            "내용": "코드는 Apache-2.0으로 무료이며 모델·데이터 업체에는 각자의 조건이 있습니다"
          },
          {
            "항목": "웹사이트",
            "내용": "[tauric.ai](https://tauric.ai)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[tauric.ai/privacy](https://tauric.ai/privacy)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub](https://github.com/TauricResearch/TradingAgents)"
          }
        ],
        note: "터미널이 필요합니다. 설치 안내에 따르면 macOS에서 브라우저로 받은 파일은 시스템 설정에서 한 번 허용해야 할 수 있습니다."
      },
      setup: {
        id: "setup",
        title: "TradingAgents 설치와 설정",
        content: "**실행 파일 하나를 설치하고 첫 세션에서 모델을 고릅니다.**",
        numberedItems: [
          "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` 또는 `npm i -g @tauric/tradingagents`를 실행합니다. SHA256SUMS가 포함된 릴리스 파일은 [릴리스 페이지](https://github.com/TauricResearch/TradingAgents/releases)에 있습니다.",
          "`tradingagents`로 실행하면 첫 세션에서 모델 선택을 안내합니다.",
          "자체 서버는 config.json에 지정합니다: `{ \"model\": \"openai-compatible/your-model\", \"providers\": { \"openai-compatible\": { \"baseURL\": \"https://your-server/v1\" } } }`.",
          "공시, 재무제표, 뉴스가 필요하면 `/login` 또는 `tradingagents key tauric`으로 Tauric API 키를 추가합니다.",
          "질문을 입력하고 Enter를 누릅니다. Shift+Tab으로 플랜 모드를 전환합니다."
        ]
      },
      requirements: {
        id: "requirements",
        title: "하드웨어 및 시스템 요구 사항",
        content: "**Linux와 macOS용 빌드가 있으며 Windows 빌드는 없습니다.**",
        items: [
          "[설치 안내](https://github.com/TauricResearch/TradingAgents/blob/main/docs/install.md)에 따르면 Linux x64·arm64(glibc)와 Intel 및 Apple Silicon macOS를 지원합니다.",
          "문서에는 프로그램 자체의 최소 RAM이나 GPU가 없습니다. 로컬 모델의 요구 사양은 모델과 서버에 따라 다릅니다.",
          "로컬 모델을 써도 시장 데이터에는 인터넷 연결이 필요합니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: "**로컬 모델은 추론을 담당하고, 데이터는 여전히 데이터 제공처에서 옵니다.**",
        items: [
          "[docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md)에 따르면 vLLM, Ollama, LM Studio 같은 서버는 OpenAI 방식 API로 연결됩니다.",
          "서버가 컨텍스트 길이를 알려 주면 읽어 오고, 아니면 config.json의 contextWindow로 지정합니다.",
          "vLLM의 Qwen 계열 모델은 \"chat-template\" 설정으로 사고 모드를 켜고 끕니다.",
          "문서에 따르면 키는 본인만 읽을 수 있는 파일에 저장되고 해당 제공처에만 전송됩니다."
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        items: [
          "**대화형:** 기업이나 시장을 물으면 계획, 도구 호출, 전문 에이전트의 진행을 볼 수 있습니다.",
          "**단일 질문:** `tradingagents -p \"질문\"`, `--json`을 붙이면 기계 판독 이벤트를 출력합니다.",
          "**한도 지정:** [사용 안내](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md)처럼 `tradingagents -p \"Full analysis of AAPL\" --limit question.time=20m`.",
          "**내보내기:** `/export`로 마지막 답변을 PDF 보고서로, 기록을 Markdown으로 저장합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "기능",
        content: [
          "**아래 기능은 README, 문서, 소스 코드의 설명입니다.**"
        ],
        items: [
          "**로컬 모델.** 설정 파일에 OpenAI 호환 서버 주소와 모델 이름을 적습니다.",
          "**출처 표시.** 수치마다 번호가 붙어 도구, 데이터 출처, 날짜를 가리킵니다.",
          "**세션.** 모두 저장되며 이어서 하거나 삭제할 수 있습니다.",
          "**스크립트.** 단일 질문 모드는 답을 출력하고 JSON도 지원합니다.",
          "**상한.** 질문별 시간, 토큰, 단계 수를 제한합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**설정, 키, 세션은 홈 디렉터리의 폴더에 저장되며, Tauric 계정과의 세션 동기화는 켜기 전까지 꺼져 있습니다.** 동기화 사본에는 질문, 답변, 도구 결과, 불러온 메모리가 담깁니다.",
          "문서에 따르면 업데이트 확인은 식별자를 보내지 않으며 TRADINGAGENTS_NO_UPDATE_CHECK=1로 끌 수 있습니다. DeepSeek 모델은 이전 추론이 세션에 남으며 동기화 사본에도 포함됩니다. Tauric 서비스의 [개인정보 처리방침](https://tauric.ai/privacy)은 프롬프트, 결과, 활동 기록을 수집하고 미국에서 처리할 수 있다고 밝힙니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**로컬 모델만으로 공시를 기대:** Tauric 키가 없으면 라우팅 표는 재무제표, 공시, 뉴스를 제공하지 않습니다.",
          "**Windows에서 사용:** 프로젝트는 Linux와 macOS 빌드만 배포합니다.",
          "**명령을 찾을 수 없음:** ~/.local/bin을 PATH에 추가합니다(설치 안내).",
          "**macOS가 브라우저 다운로드를 차단:** 시스템 설정의 개인정보 보호 및 보안에서 허용합니다(설치 안내).",
          "**/copy가 동작하지 않음:** macOS 터미널과 GNOME Terminal은 프로그램의 클립보드 쓰기를 허용하지 않으므로 `/export md`를 씁니다(사용 안내).",
          "**답변이 중간에 끝남:** 종료 코드 3은 시간, 단계, 토큰 한도로 멈췄다는 뜻입니다(사용 안내)."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "도구",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "도구": "[Vibe-Research](/ko/power-local-llm/vibe-research-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "중국어 화면의 주식 조사용 브라우저 도구"
          },
          {
            "도구": "[Agent Zero](/ko/power-local-llm/agent-zero-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "MIT",
            "주요 차이": "금융에 특화되지 않은 범용 자율 에이전트"
          }
        ],
        note: "경쟁 도구 정보는 자주 바뀌므로 각 프로젝트 페이지에서 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "TradingAgents는 Windows에서 실행됩니까?",
            a: "문서에는 Linux(x64, arm64)와 macOS 빌드만 있습니다."
          },
          {
            q: "API 키 대신 ChatGPT 요금제를 쓸 수 있습니까?",
            a: "네. 터미널에서 tradingagents login chatgpt로 로그인하며, 질문은 요금제 사용 한도에 포함됩니다."
          },
          {
            q: "로컬 모델만 쓸 수 있습니까?",
            a: "추론은 OpenAI 호환 서버로 가능합니다. 공시, 재무제표, 뉴스에는 여전히 Tauric API 키가 필요합니다."
          },
          {
            q: "무엇을 살지 알려 줍니까?",
            a: "조사 글을 만드는 도구입니다. Tauric 약관은 투자 조언이 아니라고 밝히며 결정은 본인의 몫입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "터미널에 익숙하고 수치를 출처까지 따라갈 수 있는 조사 결과를 원한다면 TradingAgents는 쓸 가치가 있습니다. 로컬 모델로 자체 서버에 두는 것은 추론뿐이며 데이터는 다릅니다. 공시와 뉴스가 필요하면 Tauric API 키를 준비하십시오. 모든 수치를 확인하고 답변을 투자 조언으로 받아들이지 마십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[tauric.ai](https://tauric.ai) — 배포사 사이트",
          "[README](https://github.com/TauricResearch/TradingAgents) — 빠른 시작과 업체",
          "[docs/models.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/models.md) — 모델 업체와 로컬 서버",
          "[docs/usage.md](https://github.com/TauricResearch/TradingAgents/blob/main/docs/usage.md) — 명령, 출처, 동기화",
          "[routes.ts](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts) — 데이터별 제공처",
          "[Tauric API limits](https://docs.tauric.ai/get-started/limits-and-usage) — 일일 사용량",
          "[Terms](https://tauric.ai/terms) — 투자 조언 아님, 준거법",
          "[Privacy](https://tauric.ai/privacy) — 데이터 처리",
          "[Releases](https://github.com/TauricResearch/TradingAgents/releases) — 버전 1.0.4와 파일"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Vibe-Research](/ko/power-local-llm/vibe-research-review) — 내 컴퓨터에서 쓰는 주식 조사 도구.",
          "[Agent Zero](/ko/power-local-llm/agent-zero-review) — 범용 자율 에이전트.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
