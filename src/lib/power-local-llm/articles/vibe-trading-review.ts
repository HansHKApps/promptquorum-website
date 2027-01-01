// Vibe-Trading Review: open-source finance research agent (HKUDS)
// Slug: vibe-trading-review
// Sources (all read 2026-12-25, no hands-on testing, not investment advice): vibetrading.wiki (linked by the README and the repo
// homepage field), github.com/HKUDS/Vibe-Trading (README incl. Disclaimer, guides/installation.md, SECURITY.md, agent/.env.example,
// releases, commits, security advisories). Free MIT software: no prices published, so no currency localisation applies.
// The website has no privacy policy or terms page (both 404). No returns or performance figures are repeated.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    originalSource: "https://vibetrading.wiki",
    nugget: {
      angle: "plain-English backtests",
      fact: "Per the README, you can ask for a backtest in plain English, and the agent turns finance questions into reports, runnable backtests and paper portfolios.",
      sourceUrl: "https://github.com/HKUDS/Vibe-Trading#readme",
      readDate: "2027-01-01"
    },
    title: "Vibe-Trading Review: Plain-English Backtests (GitHub)",
    seoTitle: "Vibe-Trading Review: Plain-English Backtests (GitHub)",
    intro: "Vibe-Trading is an open-source finance research agent from the HKUDS group, with code on GitHub and its own [project website](https://vibetrading.wiki): you ask a question, and it gathers market data, runs backtests and writes a report. Nothing on this page is investment advice.",
    metaDescription: "Vibe-Trading on GitHub turns a plain-English finance question into a backtest and report, with local Ollama support. Setup, local models and alternatives.",
    twitterDescription: "Vibe-Trading on GitHub turns a plain-English finance question into a backtest and report, with local Ollama support. Setup, local models and alternatives.",
    audience: "Technically able readers who want to explore financial research with an AI agent and understand its limits before connecting anything.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "vibe-trading review",
    targetKeywords: [
      "vibe-trading review",
      "vibe-trading ollama",
      "vibe-trading install",
      "vibe-trading docker",
      "hkuds vibe-trading",
      "ai backtesting agent local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Vibe-Trading lets you ask for a backtest in plain English and get it run and written up, according to the project, with the option of a local model through Ollama.** **It is free and MIT-licensed; it can also place orders through a broker you authorize, a function the maintainers call experimental.**",
    quickAnswerTop: {
      en: {
        question: "Does Vibe-Trading work with a local model?",
        answer: "Yes. The installation guide lists Ollama as a local provider that needs no API key; market data is still fetched from online sources.",
        bullets: [
          "Installs with pip on Python 3.11 to 3.14.",
          "Docker setup serves a web app on your machine.",
          "Software is free; hosted models bill separately."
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
        label: "Before You Install Vibe-Trading",
        anchor: "before-you-install"
      },
      {
        label: "What Is Vibe-Trading?",
        anchor: "what-is-vibe-trading"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Vibe-Trading",
        anchor: "setup"
      },
      {
        label: "Requirements",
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
            text: "Vibe-Trading is an AI agent for market research, backtesting and paper portfolios that you run on your own computer."
          },
          {
            type: "plain-terms",
            text: "You type a finance question, and the program collects data, tests ideas against past prices and writes up what it did."
          }
        ],
        items: [
          "Maintenance: version 0.1.21 was released on 18 December 2026, and the code was last changed on 1 January 2027.",
          "Price: MIT-licensed software; you pay any hosted model or paid data feed yourself.",
          "Scope: research, backtests, simulated trading and, only if you authorize a broker, live orders.",
          "Funds: the project states that it holds none and runs no exchange."
        ],
        callouts: [
          {
            type: "note",
            text: "Not investment advice. Backtests describe the past and do not predict future results. Not hands-on tested: this review rests on the project website and repository documentation."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Vibe-Trading",
        content: "**Treat it as research software, and decide about broker access separately.**",
        items: [
          "Broker trading: the [README disclaimer](https://github.com/HKUDS/Vibe-Trading#readme) says this capability is experimental and not verified by the maintainers against a real broker account.",
          "Market data: a local model does not make the tool offline. Data comes from sources such as Yahoo, Tencent or OKX, and some need keys, per the [installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md).",
          "Generated code: backtests may execute generated Python code on your machine; the [security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) says to review strategies and not run untrusted ones next to sensitive files.",
          "Alternatives: [Daily Stock Analysis](/power-local-llm/daily-stock-analysis-review) for scheduled stock reports with a desktop app, or [Vibe-Research](/power-local-llm/vibe-research-review) for a stock research workbench."
        ],
        note: "From the project’s own pages, read on 1 January 2027."
      },
      overview: {
        id: "what-is-vibe-trading",
        title: "What Is Vibe-Trading?",
        content: [
          "**Vibe-Trading connects a language model to market data, backtest engines and research skills, and keeps a record of what each run used.** It offers a command line, a web app, an API and an MCP server.",
          "Research can be run by preset teams such as an investment committee or a risk review, and saved into projects. A shadow account function reads a broker trade journal and compares your trades with a rule-based replay."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The terminal version is a pip install; the web app is built from the repository with Docker.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Terminal",
            "How to get it": "`pip install vibe-trading-ai`, then `vibe-trading init`"
          },
          {
            Option: "Web app",
            "How to get it": "`git clone`, set the provider in `agent/.env`, `docker compose up --build`"
          },
          {
            Option: "Local model",
            "How to get it": "`LANGCHAIN_PROVIDER=ollama` with `OLLAMA_BASE_URL`"
          },
          {
            Option: "Package",
            "How to get it": "[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)"
          },
          {
            Option: "Website",
            "How to get it": "[vibetrading.wiki](https://vibetrading.wiki)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "No privacy page found on the website"
          }
        ],
        note: "Version reviewed: 0.1.21. A terminal is required. The repository also contains a desktop shell that its own notes call an unofficial community build, so it is not listed as an install option here."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Vibe-Trading",
        content: [
          "**The terminal route takes four steps, per the README.**"
        ],
        numberedItems: [
          "Install Python 3.11 to 3.14.",
          "Run `pip install vibe-trading-ai`.",
          "Run `vibe-trading init` and choose a model provider; Ollama needs no API key.",
          "Start the interactive terminal with `vibe-trading`.",
          "For the web app instead: clone the repository, run `cp agent/.env.example agent/.env`, set the provider in that file, run `docker compose up --build` and open `http://localhost:8899`."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**The requirements depend mostly on the model you choose.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Python",
            "What the sources say": "3.11 to 3.14"
          },
          {
            Item: "Web app",
            "What the sources say": "Docker; published on 127.0.0.1 port 8899 by default"
          },
          {
            Item: "Model",
            "What the sources say": "An API key for a hosted provider, or a local Ollama server"
          },
          {
            Item: "Data",
            "What the sources say": "Public sources for common stocks and crypto; some feeds need their own credentials"
          }
        ],
        note: "No RAM or graphics memory figure is stated; the example configuration names a 32B model for Ollama."
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**Ollama is the documented local provider.**"
        ],
        items: [
          "Set `LANGCHAIN_PROVIDER=ollama`, a model name and `OLLAMA_BASE_URL=http://localhost:11434`; the example file names `qwen2.5:32b`.",
          "In Docker, reach Ollama on your computer through `host.docker.internal`, which the bundled compose file sets by default.",
          "Model choice matters: the [installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) advises against small or distilled models because their tool calling is unreliable."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Backtest from a sentence:** `vibe-trading run -p \"Backtest a BTC-USDT 20/50 moving-average crossover for 2024. Compare it with buy-and-hold and report maximum drawdown.\"`",
          "**Review your own trades:** in the terminal, `/journal` analyzes an exported trade history and `/shadow` compares it with a rule-based alternative.",
          "**Run a preset team:** `vibe-trading desk run investment_committee '{\"target\":\"TSLA\",\"market\":\"US\"}'`"
        ]
      },
      features: {
        id: "key-features",
        title: "Main Features",
        content: [
          "**The project describes these functions.**"
        ],
        items: [
          "**Backtesting.** Engines for equities in several countries, crypto, futures, forex and options.",
          "**Research teams.** Preset multi-agent workflows for committee, quant, risk and macro views.",
          "**Portfolio views.** Read-only broker holdings or an import, compared with target weights.",
          "**Paper trading.** Simulated orders with daily fills and value tracking.",
          "**Scheduled briefs.** Recurring research runs.",
          "**MCP.** The same package can serve its tools to MCP clients."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**With Ollama, the model prompts stay on your machine; data requests still go to the market data sources.** With a hosted provider, prompts and the material in them go to that company.",
          "The installation guide says Docker publishes the service only on your own computer by default. To open it to other devices it asks for a strong `API_AUTH_KEY`."
        ],
        callouts: [
          {
            type: "note",
            text: "The website shows no privacy policy. Past critical security advisories are marked fixed in version 0.1.7; run a current release."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Using a small model.** The guide says it may answer from memory instead of loading skills or running backtests.",
          "**Pointing Docker at `localhost` for Ollama.** Inside the container, `localhost` is the container itself.",
          "**Opening the web app from another device without a key.** Sensitive endpoints return 403 until you set a strong `API_AUTH_KEY`.",
          "**Running `docker compose down -v`.** It deletes the stored runs, memory and broker settings.",
          "**Trusting a wallet prompt.** The [security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) says the project never asks you to connect or sign with a crypto wallet."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Students and developers** studying how agent-based research and backtests are built.",
          "**Self-directed researchers** who can check data sources and assumptions themselves.",
          "**Users who want the model local** and accept that market data comes from outside."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Daily Stock Analysis](/power-local-llm/daily-stock-analysis-review)",
            "Price / license": "Free, MIT; model costs separate",
            "Key difference": "Scheduled stock reports and alerts, with Windows and macOS downloads"
          },
          {
            App: "[Vibe-Research](/power-local-llm/vibe-research-review)",
            "Price / license": "Free, MIT; model costs separate",
            "Key difference": "Stock research workbench with a Chinese-language interface"
          },
          {
            App: "[BankMCP](/power-local-llm/bankmcp-review)",
            "Price / license": "See its review",
            "Key difference": "Bank data access for AI tools, not market research"
          }
        ],
        note: "None of these is investment advice; check each project’s current terms."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Vibe-Trading free?",
            a: "The code is MIT-licensed. Hosted model usage and paid data feeds are billed by their providers."
          },
          {
            q: "Can it trade automatically with real money?",
            a: "Only through a broker you authorize, within limits you set and can halt; read-only is the default per the website. The maintainers call it experimental."
          },
          {
            q: "Does it hold my money?",
            a: "No. The project states that funds stay with the broker."
          },
          {
            q: "Can it run fully offline?",
            a: "A local model covers the reasoning, but market data is requested from online sources unless you supply local price files."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Vibe-Trading fits people who want to turn a question into a backtest and who can read code and question outputs. A local model is supported. Keep broker access off unless you understand the mandate settings and accept the experimental status. It is not investment advice, and no outcome is promised."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Vibe-Trading website](https://vibetrading.wiki) — product description and boundaries, read 25 December 2026.",
          "[README](https://github.com/HKUDS/Vibe-Trading#readme) — features and disclaimer, read 25 December 2026.",
          "[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — providers, Ollama and network defaults, read 25 December 2026.",
          "[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — generated code and official channels, read 25 December 2026.",
          "[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — version dates, read 25 December 2026.",
          "[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — past issues and fixed versions, read 25 December 2026.",
          "[Environment example file](https://github.com/HKUDS/Vibe-Trading/blob/main/agent/.env.example) — Ollama settings, read 1 January 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Daily Stock Analysis Review](/power-local-llm/daily-stock-analysis-review) — scheduled multi-market stock reports.",
          "[Vibe-Research Review](/power-local-llm/vibe-research-review) — a local stock research workbench.",
          "[BankMCP Review](/power-local-llm/bankmcp-review) — bank account access for AI assistants.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Vibe-Trading Review: Plain-English Backtests (GitHub)",
      description: "Vibe-Trading on GitHub turns a plain-English finance question into a backtest and report, with local Ollama support. Setup, local models and alternatives.",
      url: "https://www.promptquorum.com/power-local-llm/vibe-trading-review",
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
      audience: {
        "@type": "Audience",
        audienceType: "Technically able readers who want to explore financial research with an AI agent and understand its limits before connecting anything."
      },
      about: [
        {
          "@type": "Thing",
          name: "Vibe-Trading"
        },
        {
          "@type": "Thing",
          name: "Financial research"
        },
        {
          "@type": "Thing",
          name: "Backtesting"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/vibe-trading-review"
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
          name: "Vibe-Trading Review",
          item: "https://www.promptquorum.com/power-local-llm/vibe-trading-review"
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
    title: "Vibe-Trading Review: Backtests per Frage (GitHub)",
    seoTitle: "Vibe-Trading Review: Backtests per Frage (GitHub)",
    intro: "Vibe-Trading ist ein quelloffener Agent für Finanzrecherche der HKUDS-Gruppe, mit Code auf GitHub und eigener [Projektwebsite](https://vibetrading.wiki): Sie stellen eine Frage, er holt Marktdaten, führt Backtests aus und schreibt einen Bericht. Nichts auf dieser Seite ist Anlageberatung.",
    metaDescription: "Vibe-Trading auf GitHub macht aus einer Finanzfrage in Alltagssprache einen Backtest samt Bericht, auch mit lokalem Ollama. Einrichtung und Alternativen.",
    twitterDescription: "Vibe-Trading auf GitHub macht aus einer Finanzfrage in Alltagssprache einen Backtest samt Bericht, auch mit lokalem Ollama. Einrichtung und Alternativen.",
    audience: "Technisch versierte Leser, die Finanzrecherche mit einem KI-Agenten erkunden und seine Grenzen kennen wollen, bevor sie etwas verbinden.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "vibe-trading test",
    targetKeywords: [
      "vibe-trading test",
      "vibe-trading ollama",
      "vibe-trading installieren",
      "vibe-trading docker",
      "hkuds vibe-trading",
      "ki backtesting agent lokal"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Laut Projekt fordern Sie bei Vibe-Trading einen Backtest in Alltagssprache an und erhalten ihn ausgeführt und beschrieben, auf Wunsch mit einem lokalen Modell über Ollama.** **Die Software ist kostenlos (MIT-Lizenz); sie kann auch Aufträge über einen von Ihnen freigegebenen Broker platzieren, eine Funktion, die die Entwickler experimentell nennen.**",
    quickAnswerTop: {
      de: {
        question: "Funktioniert Vibe-Trading mit einem lokalen Modell?",
        answer: "Ja. Die Installationsanleitung führt Ollama als lokalen Anbieter ohne API-Schlüssel auf; Marktdaten kommen weiterhin aus Online-Quellen.",
        bullets: [
          "Installation mit pip unter Python 3.11 bis 3.14.",
          "Das Docker-Setup stellt eine Web-App auf Ihrem Rechner bereit.",
          "Die Software ist kostenlos; gehostete Modelle werden separat berechnet."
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
        label: "Bevor Sie Vibe-Trading installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Vibe-Trading?",
        anchor: "what-is-vibe-trading"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "Vibe-Trading einrichten",
        anchor: "setup"
      },
      {
        label: "Voraussetzungen",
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
        label: "Für wen geeignet",
        anchor: "who-should-use"
      },
      {
        label: "Konkurrenz und Alternativen",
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
            text: "Vibe-Trading ist ein KI-Agent für Marktrecherche, Backtests und Musterdepots, den Sie auf dem eigenen Rechner betreiben."
          },
          {
            type: "plain-terms",
            text: "Sie tippen eine Finanzfrage ein, und das Programm sammelt Daten, prüft Ideen an vergangenen Kursen und dokumentiert sein Vorgehen."
          }
        ],
        items: [
          "Pflege: Version 0.1.21 erschien am 18. Dezember 2026, die letzte Codeänderung war am 1. Januar 2027.",
          "Preis: Software unter MIT-Lizenz; gehostete Modelle oder bezahlte Datenfeeds zahlen Sie selbst.",
          "Umfang: Recherche, Backtests, simulierter Handel und, nur mit freigegebenem Broker, echte Aufträge.",
          "Gelder: Laut Projekt hält es keine und betreibt keine Börse."
        ],
        callouts: [
          {
            type: "note",
            text: "Keine Anlageberatung. Backtests beschreiben die Vergangenheit und sagen keine Ergebnisse voraus. Nicht selbst getestet: Diese Rezension stützt sich auf die Projektwebsite und die Dokumentation im Repository."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Vibe-Trading installieren",
        content: "**Behandeln Sie es als Forschungssoftware und entscheiden Sie über den Brokerzugang gesondert.**",
        items: [
          "Brokerhandel: Laut [Haftungshinweis im README](https://github.com/HKUDS/Vibe-Trading#readme) ist diese Funktion experimentell und von den Entwicklern nicht an einem echten Brokerkonto überprüft.",
          "Marktdaten: Ein lokales Modell macht das Werkzeug nicht offline. Daten kommen aus Quellen wie Yahoo, Tencent oder OKX, manche brauchen Schlüssel, so die [Installationsanleitung](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md).",
          "Erzeugter Code: Backtests können erzeugten Python-Code auf Ihrem Rechner ausführen; die [Sicherheitsrichtlinie](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) verlangt, Strategien zu prüfen und unbekannte nicht neben sensiblen Dateien laufen zu lassen.",
          "Alternativen: [Daily Stock Analysis](/de/power-local-llm/daily-stock-analysis-review) für geplante Aktienberichte mit Desktop-App oder [Vibe-Research](/de/power-local-llm/vibe-research-review) als Arbeitsplatz für Aktienrecherche."
        ],
        note: "Aus den Seiten des Projekts, gelesen am 1. Januar 2027."
      },
      overview: {
        id: "what-is-vibe-trading",
        title: "Was ist Vibe-Trading?",
        content: [
          "**Vibe-Trading verbindet ein Sprachmodell mit Marktdaten, Backtest-Engines und Recherche-Skills und protokolliert, was jeder Lauf verwendet hat.** Es bietet Kommandozeile, Web-App, API und einen MCP-Server.",
          "Recherchen können vordefinierte Teams wie ein Investmentkomitee oder eine Risikoprüfung übernehmen und in Projekten ablegen. Eine Schattenkonto-Funktion liest ein Handelsjournal und vergleicht Ihre Trades mit einer regelbasierten Nachrechnung."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Die Terminal-Version kommt per pip; die Web-App wird mit Docker aus dem Repository gebaut.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "Terminal",
            "So bekommen Sie es": "`pip install vibe-trading-ai`, dann `vibe-trading init`"
          },
          {
            Option: "Web-App",
            "So bekommen Sie es": "`git clone`, Anbieter in `agent/.env` setzen, `docker compose up --build`"
          },
          {
            Option: "Lokales Modell",
            "So bekommen Sie es": "`LANGCHAIN_PROVIDER=ollama` mit `OLLAMA_BASE_URL`"
          },
          {
            Option: "Paket",
            "So bekommen Sie es": "[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[vibetrading.wiki](https://vibetrading.wiki)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)"
          },
          {
            Option: "Datenschutzerklärung",
            "So bekommen Sie es": "Auf der Website keine Datenschutzseite gefunden"
          }
        ],
        note: "Geprüfte Version: 0.1.21. Ein Terminal ist erforderlich. Das Repository enthält auch eine Desktop-Hülle, die ihre eigenen Hinweise als inoffiziellen Community-Build bezeichnen; sie wird hier nicht als Installationsweg geführt."
      },
      setup: {
        id: "setup",
        title: "Vibe-Trading einrichten",
        content: [
          "**Der Weg über das Terminal umfasst laut README vier Schritte.**"
        ],
        numberedItems: [
          "Python 3.11 bis 3.14 installieren.",
          "`pip install vibe-trading-ai` ausführen.",
          "`vibe-trading init` starten und einen Modellanbieter wählen; Ollama braucht keinen API-Schlüssel.",
          "Das interaktive Terminal mit `vibe-trading` öffnen.",
          "Für die Web-App stattdessen: Repository klonen, `cp agent/.env.example agent/.env` ausführen, dort den Anbieter eintragen, `docker compose up --build` starten und `http://localhost:8899` öffnen."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Voraussetzungen",
        content: [
          "**Die Anforderungen hängen vor allem vom gewählten Modell ab.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "Python",
            "Laut Quellen": "3.11 bis 3.14"
          },
          {
            Punkt: "Web-App",
            "Laut Quellen": "Docker; standardmäßig auf 127.0.0.1, Port 8899"
          },
          {
            Punkt: "Modell",
            "Laut Quellen": "API-Schlüssel eines gehosteten Anbieters oder lokaler Ollama-Server"
          },
          {
            Punkt: "Daten",
            "Laut Quellen": "Öffentliche Quellen für gängige Aktien und Krypto; manche Feeds brauchen eigene Zugangsdaten"
          }
        ],
        note: "Angaben zu RAM oder Grafikspeicher fehlen; die Beispielkonfiguration nennt für Ollama ein 32B-Modell."
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Ollama ist der dokumentierte lokale Anbieter.**"
        ],
        items: [
          "Setzen Sie `LANGCHAIN_PROVIDER=ollama`, einen Modellnamen und `OLLAMA_BASE_URL=http://localhost:11434`; die Beispieldatei nennt `qwen2.5:32b`.",
          "Aus Docker erreichen Sie Ollama auf Ihrem Rechner über `host.docker.internal`; die mitgelieferte Compose-Datei stellt das standardmäßig ein.",
          "Die Modellwahl zählt: Die [Installationsanleitung](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) rät von kleinen oder destillierten Modellen ab, weil deren Werkzeugaufrufe unzuverlässig sind."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Backtest aus einem Satz:** `vibe-trading run -p \"Backtest a BTC-USDT 20/50 moving-average crossover for 2024. Compare it with buy-and-hold and report maximum drawdown.\"`",
          "**Eigene Trades prüfen:** Im Terminal wertet `/journal` einen exportierten Handelsverlauf aus, `/shadow` vergleicht ihn mit einer regelbasierten Alternative.",
          "**Vorgefertigtes Team starten:** `vibe-trading desk run investment_committee '{\"target\":\"TSLA\",\"market\":\"US\"}'`"
        ]
      },
      features: {
        id: "key-features",
        title: "Wichtigste Funktionen",
        content: [
          "**Diese Funktionen beschreibt das Projekt.**"
        ],
        items: [
          "**Backtests.** Engines für Aktien mehrerer Länder, Krypto, Futures, Devisen und Optionen.",
          "**Recherche-Teams.** Vordefinierte Multi-Agenten-Abläufe für Komitee-, Quant-, Risiko- und Makrosicht.",
          "**Depotansichten.** Nur lesender Brokerbestand oder Import, verglichen mit Zielgewichten.",
          "**Papierhandel.** Simulierte Aufträge mit täglicher Ausführung und Wertverlauf.",
          "**Geplante Briefings.** Wiederkehrende Rechercheläufe.",
          "**MCP.** Dasselbe Paket stellt seine Werkzeuge MCP-Clients bereit."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Mit Ollama bleiben die Modell-Prompts auf Ihrem Rechner; Datenabfragen gehen trotzdem an die Marktdatenquellen.** Bei gehosteten Anbietern gehen Prompts samt Inhalt an diese Firma.",
          "Laut Installationsanleitung stellt Docker den Dienst standardmäßig nur auf dem eigenen Rechner bereit. Für den Zugriff anderer Geräte verlangt sie einen starken `API_AUTH_KEY`."
        ],
        callouts: [
          {
            type: "note",
            text: "Die Website zeigt keine Datenschutzerklärung. Frühere kritische Sicherheitshinweise sind als in Version 0.1.7 behoben markiert; nutzen Sie eine aktuelle Version."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Ein kleines Modell verwenden.** Laut Anleitung antwortet es womöglich aus dem Gedächtnis, statt Skills zu laden oder Backtests auszuführen.",
          "**In Docker `localhost` für Ollama eintragen.** Im Container ist `localhost` der Container selbst.",
          "**Die Web-App ohne Schlüssel von einem anderen Gerät öffnen.** Sensible Endpunkte antworten mit 403, bis ein starker `API_AUTH_KEY` gesetzt ist.",
          "**`docker compose down -v` ausführen.** Das löscht gespeicherte Läufe, Speicher und Broker-Einstellungen.",
          "**Einer Wallet-Aufforderung vertrauen.** Laut [Sicherheitsrichtlinie](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) fordert das Projekt nie dazu auf, eine Krypto-Wallet zu verbinden oder damit zu signieren."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Studierende und Entwickler**, die agentenbasierte Recherche und Backtests nachvollziehen wollen.",
          "**Eigenständige Rechercheure**, die Datenquellen und Annahmen selbst prüfen können.",
          "**Wer das Modell lokal will** und akzeptiert, dass Marktdaten von außen kommen."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenz und Alternativen",
        columns: [
          "App",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        rows: [
          {
            App: "[Daily Stock Analysis](/de/power-local-llm/daily-stock-analysis-review)",
            "Preis / Lizenz": "Kostenlos, MIT; Modellkosten separat",
            "Wichtigster Unterschied": "Geplante Aktienberichte und Benachrichtigungen, Downloads für Windows und macOS"
          },
          {
            App: "[Vibe-Research](/de/power-local-llm/vibe-research-review)",
            "Preis / Lizenz": "Kostenlos, MIT; Modellkosten separat",
            "Wichtigster Unterschied": "Recherche-Werkbank für Aktien mit chinesischsprachiger Oberfläche"
          },
          {
            App: "[BankMCP](/de/power-local-llm/bankmcp-review)",
            "Preis / Lizenz": "Siehe Testbericht",
            "Wichtigster Unterschied": "Zugriff auf Bankdaten für KI-Werkzeuge, keine Marktrecherche"
          }
        ],
        note: "Keines davon ist Anlageberatung; prüfen Sie die aktuellen Bedingungen jedes Projekts."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Vibe-Trading kostenlos?",
            a: "Der Code steht unter MIT-Lizenz. Gehostete Modelle und Bezahldaten rechnen die jeweiligen Anbieter ab."
          },
          {
            q: "Kann es automatisch mit echtem Geld handeln?",
            a: "Nur über einen freigegebenen Broker, in Grenzen, die Sie festlegen und stoppen können; laut Website ist nur Lesen voreingestellt. Die Betreuer nennen die Funktion experimentell."
          },
          {
            q: "Verwahrt es mein Geld?",
            a: "Nein. Laut Projekt bleiben die Gelder beim Broker."
          },
          {
            q: "Läuft es vollständig offline?",
            a: "Ein lokales Modell übernimmt das Schlussfolgern, Marktdaten werden aber online abgefragt, sofern Sie keine eigenen Kursdateien liefern."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Vibe-Trading passt zu Menschen, die aus einer Frage einen Backtest machen wollen und Code lesen und Ergebnisse hinterfragen können. Ein lokales Modell wird unterstützt. Lassen Sie den Brokerzugang aus, solange Sie die Mandatseinstellungen nicht verstehen und den experimentellen Status nicht akzeptieren. Das ist keine Anlageberatung, und kein Ergebnis wird versprochen."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Vibe-Trading website](https://vibetrading.wiki) — Produktbeschreibung und Grenzen, gelesen am 25. Dezember 2026.",
          "[README](https://github.com/HKUDS/Vibe-Trading#readme) — Funktionen und Haftungsausschluss, gelesen am 25. Dezember 2026.",
          "[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — Anbieter, Ollama und Netzwerk-Voreinstellungen, gelesen am 25. Dezember 2026.",
          "[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — erzeugter Code und offizielle Kanäle, gelesen am 25. Dezember 2026.",
          "[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — Versionsdaten, gelesen am 25. Dezember 2026.",
          "[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — frühere Lücken und behobene Versionen, gelesen am 25. Dezember 2026.",
          "[Beispiel-Umgebungsdatei](https://github.com/HKUDS/Vibe-Trading/blob/main/agent/.env.example) — Ollama-Einstellungen, gelesen am 1. Januar 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Daily Stock Analysis im Test](/de/power-local-llm/daily-stock-analysis-review) — geplante Aktienberichte für mehrere Märkte.",
          "[Vibe-Research im Test](/de/power-local-llm/vibe-research-review) — eine lokale Recherche-Werkbank für Aktien.",
          "[BankMCP im Test](/de/power-local-llm/bankmcp-review) — Kontozugriff für KI-Assistenten.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    title: "Reseña Vibe-Trading: backtests con una frase (GitHub)",
    seoTitle: "Reseña Vibe-Trading: backtests con una frase (GitHub)",
    intro: "Vibe-Trading es un agente de código abierto para investigación financiera del grupo HKUDS, con código en GitHub y [web del proyecto](https://vibetrading.wiki): haces una pregunta y reúne datos de mercado, ejecuta backtests y redacta un informe. Nada en esta página es asesoramiento de inversión.",
    metaDescription: "Vibe-Trading, en GitHub, convierte una pregunta financiera en lenguaje corriente en un backtest y un informe, con Ollama local. Instalación y alternativas.",
    twitterDescription: "Vibe-Trading, en GitHub, convierte una pregunta financiera en lenguaje corriente en un backtest y un informe, con Ollama local. Instalación y alternativas.",
    audience: "Lectores con conocimientos técnicos que quieren explorar la investigación financiera con un agente de IA y conocer sus límites antes de conectar nada.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "vibe-trading opiniones",
    targetKeywords: [
      "vibe-trading opiniones",
      "vibe-trading ollama",
      "instalar vibe-trading",
      "vibe-trading docker",
      "hkuds vibe-trading",
      "agente backtesting ia local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Según el proyecto, en Vibe-Trading puedes pedir un backtest en lenguaje corriente y recibirlo ejecutado y explicado, con la opción de un modelo local mediante Ollama.** **Es gratuito y con licencia MIT; también puede enviar órdenes a través de un bróker que autorices, una función que sus responsables llaman experimental.**",
    quickAnswerTop: {
      es: {
        question: "¿Funciona Vibe-Trading con un modelo local?",
        answer: "Sí. La guía de instalación incluye Ollama como proveedor local sin clave API; los datos de mercado siguen llegando de fuentes en línea.",
        bullets: [
          "Se instala con pip en Python 3.11 a 3.14.",
          "La versión Docker ofrece una app web en tu equipo.",
          "El software es gratis; los modelos alojados se cobran aparte."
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
        label: "Antes de instalar Vibe-Trading",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Vibe-Trading?",
        anchor: "what-is-vibe-trading"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Vibe-Trading",
        anchor: "setup"
      },
      {
        label: "Requisitos",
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
            text: "Vibe-Trading es un agente de IA para investigar mercados, hacer backtests y carteras simuladas que ejecutas en tu ordenador."
          },
          {
            type: "plain-terms",
            text: "Escribes una pregunta financiera y el programa reúne datos, prueba ideas con precios pasados y deja constancia de lo que hizo."
          }
        ],
        items: [
          "Mantenimiento: la versión 0.1.21 se publicó el 18 de diciembre de 2026 y el código se cambió por última vez el 1 de enero de 2027.",
          "Precio: software con licencia MIT; los modelos alojados y datos de pago corren por tu cuenta.",
          "Alcance: investigación, backtests, operativa simulada y, solo si autorizas un bróker, órdenes reales.",
          "Fondos: el proyecto declara que no custodia ninguno ni opera un mercado."
        ],
        callouts: [
          {
            type: "note",
            text: "No es asesoramiento de inversión. Los backtests describen el pasado y no predicen resultados. Sin pruebas propias: esta reseña se basa en la web del proyecto y la documentación del repositorio."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Vibe-Trading",
        content: "**Trátalo como software de investigación y decide por separado el acceso al bróker.**",
        items: [
          "Bróker: el [aviso del README](https://github.com/HKUDS/Vibe-Trading#readme) dice que esta función es experimental y que sus responsables no la han verificado con una cuenta real.",
          "Datos de mercado: un modelo local no deja la herramienta sin conexión. Los datos vienen de fuentes como Yahoo, Tencent u OKX, y algunas exigen claves, según la [guía de instalación](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md).",
          "Código generado: los backtests pueden ejecutar código Python generado en tu equipo; la [política de seguridad](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) pide revisar las estrategias y no ejecutar código no fiable junto a archivos sensibles.",
          "Alternativas: [Daily Stock Analysis](/es/power-local-llm/daily-stock-analysis-review) para informes bursátiles programados con app de escritorio, o [Vibe-Research](/es/power-local-llm/vibe-research-review) como entorno de investigación de acciones."
        ],
        note: "Según las páginas del proyecto, leídas el 1 de enero de 2027."
      },
      overview: {
        id: "what-is-vibe-trading",
        title: "¿Qué es Vibe-Trading?",
        content: [
          "**Vibe-Trading une un modelo de lenguaje con datos de mercado, motores de backtest y habilidades de investigación, y registra lo que usó cada ejecución.** Ofrece línea de comandos, app web, API y servidor MCP.",
          "La investigación puede hacerla un equipo predefinido, como un comité de inversión o una revisión de riesgos, y guardarse en proyectos. La función de cuenta sombra lee un diario de operaciones y lo compara con una repetición basada en reglas."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**La versión de terminal se instala con pip; la app web se construye con Docker desde el repositorio.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Terminal",
            "Cómo obtenerlo": "`pip install vibe-trading-ai` y luego `vibe-trading init`"
          },
          {
            "Opción": "App web",
            "Cómo obtenerlo": "`git clone`, proveedor en `agent/.env`, `docker compose up --build`"
          },
          {
            "Opción": "Modelo local",
            "Cómo obtenerlo": "`LANGCHAIN_PROVIDER=ollama` con `OLLAMA_BASE_URL`"
          },
          {
            "Opción": "Paquete",
            "Cómo obtenerlo": "[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[vibetrading.wiki](https://vibetrading.wiki)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "No se encontró página de privacidad en la web"
          }
        ],
        note: "Versión analizada: 0.1.21. Se necesita terminal. El repositorio incluye además una app de escritorio que sus propias notas llaman compilación comunitaria no oficial, por lo que no figura aquí como opción."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Vibe-Trading",
        content: [
          "**La vía por terminal son cuatro pasos, según el README.**"
        ],
        numberedItems: [
          "Instala Python 3.11 a 3.14.",
          "Ejecuta `pip install vibe-trading-ai`.",
          "Ejecuta `vibe-trading init` y elige un proveedor de modelo; Ollama no necesita clave de API.",
          "Abre el terminal interactivo con `vibe-trading`.",
          "Para la app web: clona el repositorio, ejecuta `cp agent/.env.example agent/.env`, indica allí el proveedor, lanza `docker compose up --build` y abre `http://localhost:8899`."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Los requisitos dependen sobre todo del modelo que elijas.**"
        ],
        columns: [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Aspecto: "Python",
            "Qué dicen las fuentes": "3.11 a 3.14"
          },
          {
            Aspecto: "App web",
            "Qué dicen las fuentes": "Docker; publicada por defecto en 127.0.0.1, puerto 8899"
          },
          {
            Aspecto: "Modelo",
            "Qué dicen las fuentes": "Clave API de un proveedor alojado o un servidor Ollama local"
          },
          {
            Aspecto: "Datos",
            "Qué dicen las fuentes": "Fuentes públicas para acciones y cripto habituales; algunas requieren credenciales"
          }
        ],
        note: "No se indica RAM ni memoria gráfica; la configuración de ejemplo nombra un modelo 32B para Ollama."
      },
      localModels: {
        id: "local-models",
        title: "Compatibilidad con modelos locales",
        content: [
          "**Ollama es el proveedor local documentado.**"
        ],
        items: [
          "Define `LANGCHAIN_PROVIDER=ollama`, un nombre de modelo y `OLLAMA_BASE_URL=http://localhost:11434`; el archivo de ejemplo cita `qwen2.5:32b`.",
          "Desde Docker, se llega al Ollama de tu equipo por `host.docker.internal`, que el archivo compose incluido usa por defecto.",
          "El modelo importa: la [guía de instalación](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) desaconseja modelos pequeños o destilados porque sus llamadas a herramientas son poco fiables."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Backtest a partir de una frase:** `vibe-trading run -p \"Backtest a BTC-USDT 20/50 moving-average crossover for 2024. Compare it with buy-and-hold and report maximum drawdown.\"`",
          "**Revisar tus operaciones:** en el terminal, `/journal` analiza un historial exportado y `/shadow` lo compara con una alternativa basada en reglas.",
          "**Lanzar un equipo preconfigurado:** `vibe-trading desk run investment_committee '{\"target\":\"TSLA\",\"market\":\"US\"}'`"
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones principales",
        content: [
          "**Estas son las funciones que describe el proyecto.**"
        ],
        items: [
          "**Backtesting.** Motores para acciones de varios países, cripto, futuros, divisas y opciones.",
          "**Equipos de investigación.** Flujos multiagente para comité, cuantitativo, riesgo y macro.",
          "**Vistas de cartera.** Posiciones del bróker en solo lectura o importadas, frente a pesos objetivo.",
          "**Operativa simulada.** Órdenes ficticias con ejecuciones diarias y seguimiento de valor.",
          "**Informes programados.** Ejecuciones de investigación recurrentes.",
          "**MCP.** El mismo paquete ofrece sus herramientas a clientes MCP."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Con Ollama, los prompts al modelo se quedan en tu equipo; las consultas de datos siguen yendo a las fuentes de mercado.** Con un proveedor alojado, los prompts y su contenido van a esa empresa.",
          "La guía de instalación indica que Docker publica el servicio solo en tu ordenador por defecto. Para abrirlo a otros dispositivos pide una `API_AUTH_KEY` robusta."
        ],
        callouts: [
          {
            type: "note",
            text: "La web no muestra política de privacidad. Los avisos de seguridad críticos anteriores figuran como corregidos en la versión 0.1.7; usa una versión actual."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Usar un modelo pequeño.** Según la guía, puede responder de memoria en vez de cargar skills o ejecutar backtests.",
          "**Poner `localhost` para Ollama desde Docker.** Dentro del contenedor, `localhost` es el propio contenedor.",
          "**Abrir la app web desde otro dispositivo sin clave.** Los puntos de acceso sensibles devuelven 403 hasta definir una `API_AUTH_KEY` robusta.",
          "**Ejecutar `docker compose down -v`.** Borra las ejecuciones, la memoria y los ajustes de bróker.",
          "**Fiarse de una petición de monedero cripto.** Según la [política de seguridad](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md), el proyecto nunca pide conectar ni firmar con un monedero."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Estudiantes y desarrolladores** que quieren entender cómo se construyen la investigación con agentes y los backtests.",
          "**Investigadores autónomos** capaces de comprobar fuentes y supuestos.",
          "**Quien quiere el modelo en local** y acepta que los datos de mercado vienen de fuera."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[Daily Stock Analysis](/es/power-local-llm/daily-stock-analysis-review)",
            "Precio / licencia": "Gratis, MIT; modelo aparte",
            "Diferencia principal": "Informes de acciones programados con avisos y descargas para Windows y macOS"
          },
          {
            App: "[Vibe-Research](/es/power-local-llm/vibe-research-review)",
            "Precio / licencia": "Gratis, MIT; modelo aparte",
            "Diferencia principal": "Banco de trabajo de acciones con interfaz en chino"
          },
          {
            App: "[BankMCP](/es/power-local-llm/bankmcp-review)",
            "Precio / licencia": "Ver su análisis",
            "Diferencia principal": "Acceso a datos bancarios para herramientas de IA, no investigación de mercados"
          }
        ],
        note: "Ninguno es asesoramiento de inversión; revisa las condiciones actuales de cada proyecto."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Vibe-Trading es gratis?",
            a: "El código tiene licencia MIT. El uso de modelos alojados y los datos de pago los cobran sus proveedores."
          },
          {
            q: "¿Puede operar solo con dinero real?",
            a: "Solo mediante un bróker que autorices, con límites que fijas y puedes detener; según la web, por defecto es de solo lectura. Sus responsables lo llaman experimental."
          },
          {
            q: "¿Custodia mi dinero?",
            a: "No. El proyecto afirma que los fondos permanecen en el bróker."
          },
          {
            q: "¿Funciona totalmente sin conexión?",
            a: "El modelo local razona, pero los datos de mercado se piden en línea salvo que aportes archivos de precios propios."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Vibe-Trading encaja con quien quiere convertir una pregunta en un backtest y sabe leer código y cuestionar resultados. Admite un modelo local. Deja el acceso al bróker desactivado salvo que entiendas los ajustes del mandato y aceptes su estado experimental. No es asesoramiento de inversión y no se promete ningún resultado."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Vibe-Trading website](https://vibetrading.wiki) — descripción y límites del producto, leído el 25 de diciembre de 2026.",
          "[README](https://github.com/HKUDS/Vibe-Trading#readme) — funciones y descargo, leído el 25 de diciembre de 2026.",
          "[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — proveedores, Ollama y red por defecto, leído el 25 de diciembre de 2026.",
          "[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — código generado y canales oficiales, leído el 25 de diciembre de 2026.",
          "[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — fechas de versiones, leído el 25 de diciembre de 2026.",
          "[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — problemas anteriores y versiones corregidas, leído el 25 de diciembre de 2026.",
          "[Archivo de entorno de ejemplo](https://github.com/HKUDS/Vibe-Trading/blob/main/agent/.env.example) — ajustes de Ollama, leído el 1 de enero de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de Daily Stock Analysis](/es/power-local-llm/daily-stock-analysis-review) — informes programados de varios mercados.",
          "[Análisis de Vibe-Research](/es/power-local-llm/vibe-research-review) — un banco de trabajo local de acciones.",
          "[Análisis de BankMCP](/es/power-local-llm/bankmcp-review) — acceso a cuentas bancarias para asistentes de IA.",
          "[Directorio de software para LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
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
    title: "Avis Vibe-Trading : backtests en une phrase (GitHub)",
    seoTitle: "Avis Vibe-Trading : backtests en une phrase (GitHub)",
    intro: "Vibe-Trading est un agent open source de recherche financière du groupe HKUDS, avec son code sur GitHub et son [site de projet](https://vibetrading.wiki) : vous posez une question, il collecte des données de marché, lance des backtests et rédige un rapport. Rien sur cette page ne constitue un conseil en investissement.",
    metaDescription: "Vibe-Trading, sur GitHub, transforme une question financière en langage courant en backtest et rapport, avec Ollama en local. Installation et alternatives.",
    twitterDescription: "Vibe-Trading, sur GitHub, transforme une question financière en langage courant en backtest et rapport, avec Ollama en local. Installation et alternatives.",
    audience: "Lecteurs à l’aise avec la technique qui veulent explorer la recherche financière avec un agent d’IA et en connaître les limites avant de rien connecter.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "test vibe-trading",
    targetKeywords: [
      "test vibe-trading",
      "vibe-trading ollama",
      "installer vibe-trading",
      "vibe-trading docker",
      "hkuds vibe-trading",
      "agent backtesting ia local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selon le projet, Vibe-Trading permet de demander un backtest en langage courant et de le recevoir exécuté et commenté, au besoin avec un modèle local via Ollama.** **Le logiciel est gratuit, sous licence MIT ; il peut aussi passer des ordres chez un courtier que vous autorisez, une fonction que les auteurs qualifient d’expérimentale.**",
    quickAnswerTop: {
      fr: {
        question: "Vibe-Trading fonctionne-t-il avec un modèle local ?",
        answer: "Oui. Le guide d’installation cite Ollama comme fournisseur local sans clé API ; les données de marché viennent toujours de sources en ligne.",
        bullets: [
          "Installation par pip avec Python 3.11 à 3.14.",
          "La version Docker fournit une application web sur votre machine.",
          "Logiciel gratuit ; les modèles hébergés sont facturés à part."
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
        label: "Avant d’installer Vibe-Trading",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Vibe-Trading ?",
        anchor: "what-is-vibe-trading"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer Vibe-Trading",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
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
        label: "Circulation des données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Erreurs fréquentes",
        anchor: "common-mistakes"
      },
      {
        label: "À qui s’adresse l’outil",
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
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Vibe-Trading est un agent d’IA pour la recherche de marché, le backtest et les portefeuilles simulés, exécuté sur votre ordinateur."
          },
          {
            type: "plain-terms",
            text: "Vous saisissez une question financière, le programme réunit des données, teste des idées sur des cours passés et consigne ce qu’il a fait."
          }
        ],
        items: [
          "Maintenance : la version 0.1.21 est parue le 18 décembre 2026 et le code a été modifié pour la dernière fois le 1er janvier 2027.",
          "Prix : logiciel sous licence MIT ; les modèles hébergés et flux de données payants restent à votre charge.",
          "Périmètre : recherche, backtests, trading simulé et, seulement avec un courtier autorisé, ordres réels.",
          "Fonds : le projet déclare n’en détenir aucun et n’exploiter aucune place de marché."
        ],
        callouts: [
          {
            type: "note",
            text: "Pas un conseil en investissement. Les backtests décrivent le passé et ne prédisent pas les résultats. Non testé par nos soins : cet avis repose sur le site du projet et la documentation du dépôt."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Vibe-Trading",
        content: "**Traitez-le comme un logiciel de recherche et décidez à part de l’accès au courtier.**",
        items: [
          "Courtier : l’[avertissement du README](https://github.com/HKUDS/Vibe-Trading#readme) indique que cette fonction est expérimentale et que les auteurs ne l’ont pas vérifiée sur un compte réel.",
          "Données de marché : un modèle local ne rend pas l’outil hors ligne. Les données viennent de sources comme Yahoo, Tencent ou OKX, certaines exigent des clés, selon le [guide d’installation](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md).",
          "Code généré : les backtests peuvent exécuter du code Python généré sur votre machine ; la [politique de sécurité](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) demande de relire les stratégies et de ne pas lancer de code non fiable à côté de fichiers sensibles.",
          "Alternatives : [Daily Stock Analysis](/fr/power-local-llm/daily-stock-analysis-review) pour des rapports boursiers planifiés avec application de bureau, ou [Vibe-Research](/fr/power-local-llm/vibe-research-review) comme atelier de recherche actions."
        ],
        note: "D’après les pages du projet, lues le 1er janvier 2027."
      },
      overview: {
        id: "what-is-vibe-trading",
        title: "Qu’est-ce que Vibe-Trading ?",
        content: [
          "**Vibe-Trading relie un modèle de langage à des données de marché, des moteurs de backtest et des compétences de recherche, et garde trace de ce que chaque exécution a utilisé.** Il propose une ligne de commande, une application web, une API et un serveur MCP.",
          "La recherche peut être confiée à des équipes prédéfinies, comme un comité d’investissement ou une revue des risques, et enregistrée dans des projets. La fonction de compte fantôme lit un journal d’ordres et le compare à une relecture fondée sur des règles."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**La version terminal s’installe par pip ; l’application web se construit avec Docker depuis le dépôt.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Terminal",
            "Comment l’obtenir": "`pip install vibe-trading-ai`, puis `vibe-trading init`"
          },
          {
            Option: "Application web",
            "Comment l’obtenir": "`git clone`, fournisseur dans `agent/.env`, `docker compose up --build`"
          },
          {
            Option: "Modèle local",
            "Comment l’obtenir": "`LANGCHAIN_PROVIDER=ollama` avec `OLLAMA_BASE_URL`"
          },
          {
            Option: "Paquet",
            "Comment l’obtenir": "[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[vibetrading.wiki](https://vibetrading.wiki)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "Aucune page de confidentialité trouvée sur le site"
          }
        ],
        note: "Version examinée : 0.1.21. Un terminal est nécessaire. Le dépôt contient aussi une application de bureau que ses propres notes qualifient de version communautaire non officielle ; elle n’est pas proposée ici."
      },
      setup: {
        id: "setup",
        title: "Installer Vibe-Trading",
        content: [
          "**La voie par le terminal tient en quatre étapes, selon le README.**"
        ],
        numberedItems: [
          "Installez Python 3.11 à 3.14.",
          "Lancez `pip install vibe-trading-ai`.",
          "Lancez `vibe-trading init` et choisissez un fournisseur de modèle ; Ollama ne demande pas de clé API.",
          "Ouvrez le terminal interactif avec `vibe-trading`.",
          "Pour l’application web : clonez le dépôt, exécutez `cp agent/.env.example agent/.env`, indiquez-y le fournisseur, lancez `docker compose up --build` et ouvrez `http://localhost:8899`."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**Les besoins dépendent surtout du modèle choisi.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Python",
            "Ce que disent les sources": "3.11 à 3.14"
          },
          {
            "Élément": "Application web",
            "Ce que disent les sources": "Docker ; publiée par défaut sur 127.0.0.1, port 8899"
          },
          {
            "Élément": "Modèle",
            "Ce que disent les sources": "Clé API d’un fournisseur hébergé ou serveur Ollama local"
          },
          {
            "Élément": "Données",
            "Ce que disent les sources": "Sources publiques pour les actions et cryptos courantes ; certains flux exigent des identifiants"
          }
        ],
        note: "Aucune indication de RAM ou de mémoire graphique ; l’exemple de configuration cite un modèle 32B pour Ollama."
      },
      localModels: {
        id: "local-models",
        title: "Prise en charge des modèles locaux",
        content: [
          "**Ollama est le fournisseur local documenté.**"
        ],
        items: [
          "Définissez `LANGCHAIN_PROVIDER=ollama`, un nom de modèle et `OLLAMA_BASE_URL=http://localhost:11434` ; le fichier d’exemple cite `qwen2.5:32b`.",
          "Depuis Docker, Ollama sur votre ordinateur se joint par `host.docker.internal`, réglage par défaut du fichier compose fourni.",
          "Le choix du modèle compte : le [guide d’installation](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) déconseille les modèles petits ou distillés, dont les appels d’outils sont peu fiables."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’utilisation",
        items: [
          "**Un backtest à partir d’une phrase :** `vibe-trading run -p \"Backtest a BTC-USDT 20/50 moving-average crossover for 2024. Compare it with buy-and-hold and report maximum drawdown.\"`",
          "**Revoir vos propres transactions :** dans le terminal, `/journal` analyse un historique exporté et `/shadow` le compare à une alternative fondée sur des règles.",
          "**Lancer une équipe préconfigurée :** `vibe-trading desk run investment_committee '{\"target\":\"TSLA\",\"market\":\"US\"}'`"
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions principales",
        content: [
          "**Voici les fonctions décrites par le projet.**"
        ],
        items: [
          "**Backtests.** Moteurs pour les actions de plusieurs pays, cryptos, contrats à terme, devises et options.",
          "**Équipes de recherche.** Flux multi-agents pour comité, quantitatif, risque et macro.",
          "**Vues de portefeuille.** Positions du courtier en lecture seule ou importées, comparées à des pondérations cibles.",
          "**Ordres simulés.** Exécutions quotidiennes fictives et suivi de la valeur.",
          "**Notes planifiées.** Recherches récurrentes.",
          "**MCP.** Le même paquet expose ses outils aux clients MCP."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Circulation des données et confidentialité",
        content: [
          "**Avec Ollama, les prompts envoyés au modèle restent chez vous ; les requêtes de données partent vers les sources de marché.** Avec un fournisseur hébergé, les prompts et leur contenu vont à cette entreprise.",
          "Le guide d’installation précise que Docker ne publie le service que sur votre ordinateur par défaut. Pour l’ouvrir à d’autres appareils, il demande une `API_AUTH_KEY` solide."
        ],
        callouts: [
          {
            type: "note",
            text: "Le site n’affiche aucune politique de confidentialité. Les anciens avis de sécurité critiques sont marqués corrigés en version 0.1.7 ; utilisez une version récente."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs fréquentes",
        items: [
          "**Prendre un petit modèle.** Selon le guide, il risque de répondre de mémoire au lieu de charger des skills ou de lancer des backtests.",
          "**Indiquer `localhost` pour Ollama depuis Docker.** Dans le conteneur, `localhost` désigne le conteneur lui-même.",
          "**Ouvrir l’application web depuis un autre appareil sans clé.** Les points d’accès sensibles renvoient 403 tant qu’aucune `API_AUTH_KEY` robuste n’est définie.",
          "**Exécuter `docker compose down -v`.** La commande efface les exécutions, la mémoire et les réglages de courtier.",
          "**Se fier à une demande de portefeuille crypto.** Selon la [politique de sécurité](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md), le projet ne demande jamais de connecter ni de signer avec un portefeuille."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui s’adresse l’outil",
        items: [
          "**Étudiants et développeurs** qui veulent comprendre la recherche par agents et les backtests.",
          "**Chercheurs autonomes** capables de vérifier sources et hypothèses.",
          "**Ceux qui veulent le modèle en local** et acceptent que les données viennent de l’extérieur."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Daily Stock Analysis](/fr/power-local-llm/daily-stock-analysis-review)",
            "Prix / licence": "Gratuit, MIT ; modèle à part",
            "Différence principale": "Rapports boursiers planifiés avec alertes et téléchargements Windows et macOS"
          },
          {
            Application: "[Vibe-Research](/fr/power-local-llm/vibe-research-review)",
            "Prix / licence": "Gratuit, MIT ; modèle à part",
            "Différence principale": "Atelier de recherche sur les actions avec interface en chinois"
          },
          {
            Application: "[BankMCP](/fr/power-local-llm/bankmcp-review)",
            "Prix / licence": "Voir son test",
            "Différence principale": "Accès aux données bancaires pour outils d’IA, pas de recherche de marché"
          }
        ],
        note: "Aucun n’est un conseil en investissement ; vérifiez les conditions actuelles de chaque projet."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Vibe-Trading est-il gratuit ?",
            a: "Le code est sous licence MIT. Les modèles hébergés et les données payantes sont facturés par leurs fournisseurs."
          },
          {
            q: "Peut-il négocier seul avec de l’argent réel ?",
            a: "Uniquement via un courtier autorisé, dans des limites que vous fixez et pouvez arrêter ; d’après le site, la lecture seule est la règle par défaut. Les responsables jugent la fonction expérimentale."
          },
          {
            q: "Détient-il mon argent ?",
            a: "Non. Le projet indique que les fonds restent chez le courtier."
          },
          {
            q: "Fonctionne-t-il entièrement hors ligne ?",
            a: "Le modèle local raisonne, mais les données de marché sont demandées en ligne sauf si vous fournissez vos fichiers de cours."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Vibe-Trading convient à qui veut tirer un backtest d’une question et sait lire du code et douter des résultats. Un modèle local est pris en charge. Laissez l’accès courtier désactivé tant que vous ne maîtrisez pas les réglages du mandat et n’acceptez pas son statut expérimental. Ce n’est pas un conseil en investissement et aucun résultat n’est promis."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Vibe-Trading website](https://vibetrading.wiki) — description et limites du produit, lu le 25 décembre 2026.",
          "[README](https://github.com/HKUDS/Vibe-Trading#readme) — fonctions et clause de non-responsabilité, lu le 25 décembre 2026.",
          "[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — fournisseurs, Ollama et réseau par défaut, lu le 25 décembre 2026.",
          "[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — code généré et canaux officiels, lu le 25 décembre 2026.",
          "[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — dates des versions, lues le 25 décembre 2026.",
          "[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — anciennes failles et versions corrigées, lues le 25 décembre 2026.",
          "[Fichier d’environnement d’exemple](https://github.com/HKUDS/Vibe-Trading/blob/main/agent/.env.example) — réglages Ollama, lu le 1er janvier 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Test de Daily Stock Analysis](/fr/power-local-llm/daily-stock-analysis-review) — rapports boursiers planifiés sur plusieurs marchés.",
          "[Test de Vibe-Research](/fr/power-local-llm/vibe-research-review) — un atelier local de recherche sur les actions.",
          "[Test de BankMCP](/fr/power-local-llm/bankmcp-review) — accès aux comptes bancaires pour assistants d’IA.",
          "[Annuaire des logiciels pour LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    title: "Vibe-Tradingレビュー：質問文でバックテスト",
    seoTitle: "Vibe-Tradingレビュー：質問文でバックテスト",
    intro: "Vibe-TradingはHKUDSグループによるオープンソースの金融調査エージェントで、コードはGitHubにあり、[プロジェクトサイト](https://vibetrading.wiki)もあります。質問すると市場データを集め、バックテストを実行してレポートを書きます。このページは投資助言ではありません。",
    metaDescription: "GitHubのVibe-Tradingは、普段の言葉で書いた金融の質問をバックテストとレポートにします。ローカルのOllamaにも対応。導入手順と代替を解説。",
    twitterDescription: "GitHubのVibe-Tradingは、普段の言葉で書いた金融の質問をバックテストとレポートにします。ローカルのOllamaにも対応。導入手順と代替を解説。",
    audience: "AIエージェントによる金融調査を試したく、何かを接続する前に限界を理解したい技術に明るい読者。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "vibe-trading レビュー",
    targetKeywords: [
      "vibe-trading レビュー",
      "vibe-trading ollama",
      "vibe-trading インストール",
      "vibe-trading docker",
      "hkuds vibe-trading",
      "AI バックテスト ローカル"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**プロジェクトによると、Vibe-Tradingは普段の言葉でバックテストを依頼すると実行して結果をまとめ、Ollamaによるローカルモデルも選べます。** **MITライセンスの無料ソフトで、許可した証券会社を通じた発注もできますが、開発者はこの機能を実験的としています。**",
    quickAnswerTop: {
      ja: {
        question: "Vibe-Tradingはローカルモデルで使えますか。",
        answer: "使えます。導入手順書はOllamaをAPIキー不要のローカル提供元として挙げています。市場データは引き続きオンラインから取得します。",
        bullets: [
          "Python 3.11〜3.14でpip導入できます。",
          "Docker構成では自分のPCでWebアプリが動きます。",
          "ソフトは無料で、ホスト型モデルは別料金です。"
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
        label: "Vibe-Tradingを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "Vibe-Tradingとは",
        anchor: "what-is-vibe-trading"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Vibe-Tradingの導入手順",
        anchor: "setup"
      },
      {
        label: "動作要件",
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
            text: "Vibe-Tradingは、市場調査、バックテスト、模擬ポートフォリオ向けのAIエージェントで、自分のPCで動かします。"
          },
          {
            type: "plain-terms",
            text: "金融の質問を入力すると、データを集め、過去の価格で考えを試し、行った内容を記録します。"
          }
        ],
        items: [
          "メンテナンス：バージョン0.1.21は2026年12月18日公開、コードの最終更新は2027年1月1日です。",
          "価格：MITライセンス。ホスト型モデルや有料データは自己負担です。",
          "範囲：調査、バックテスト、模擬取引。証券会社を許可した場合のみ実注文。",
          "資金：プロジェクトは資金を預からず、取引所も運営しないとしています。"
        ],
        callouts: [
          {
            type: "note",
            text: "投資助言ではありません。バックテストは過去の記述であり、将来の結果を予測しません。実機では試していません。本レビューはプロジェクトサイトとリポジトリの文書に基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vibe-Tradingを導入する前に",
        content: "**研究用ソフトとして扱い、証券口座との接続は別に判断してください。**",
        items: [
          "証券取引：[READMEの免責事項](https://github.com/HKUDS/Vibe-Trading#readme)は、この機能は実験段階で、開発者が実際の証券口座で検証していないと述べています。",
          "市場データ：ローカルモデルでもオフラインにはなりません。[インストールガイド](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md)によると、データはYahoo、Tencent、OKXなどから取得し、キーが必要なものもあります。",
          "生成コード：バックテストは生成されたPythonコードをPC上で実行することがあります。[セキュリティポリシー](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md)は、戦略を確認し、信頼できないものを機密ファイルのそばで動かさないよう求めています。",
          "代替：デスクトップ版のある定期株式レポートなら[Daily Stock Analysis](/ja/power-local-llm/daily-stock-analysis-review)、株式調査の作業環境なら[Vibe-Research](/ja/power-local-llm/vibe-research-review)。"
        ],
        note: "プロジェクトの公式ページに基づく（2027年1月1日確認）。"
      },
      overview: {
        id: "what-is-vibe-trading",
        title: "Vibe-Tradingとは",
        content: [
          "**Vibe-Tradingは言語モデルを市場データ、バックテストエンジン、調査スキルにつなぎ、実行ごとに使ったものを記録します。** コマンドライン、Webアプリ、API、MCPサーバーがあります。",
          "投資委員会やリスク審査などの既定チームに調査を任せ、プロジェクトとして保存できます。シャドーアカウント機能は取引記録を読み、ルールに基づく再現と比較します。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**ターミナル版はpipで導入し、Webアプリはリポジトリから Dockerで構築します。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "ターミナル",
            "入手方法": "`pip install vibe-trading-ai`の後に`vibe-trading init`"
          },
          {
            "項目": "Webアプリ",
            "入手方法": "`git clone`し、`agent/.env`で提供元を設定して`docker compose up --build`"
          },
          {
            "項目": "ローカルモデル",
            "入手方法": "`LANGCHAIN_PROVIDER=ollama`と`OLLAMA_BASE_URL`"
          },
          {
            "項目": "パッケージ",
            "入手方法": "[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[vibetrading.wiki](https://vibetrading.wiki)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "サイトにプライバシーのページは見当たりません"
          }
        ],
        note: "確認したバージョンは0.1.21です。ターミナル操作が必要です。リポジトリにはデスクトップ版の外枠もありますが、付属の説明で非公式のコミュニティ版とされるため、導入方法には含めていません。"
      },
      setup: {
        id: "setup",
        title: "Vibe-Tradingの導入手順",
        content: [
          "**READMEによると、ターミナル版は4ステップです。**"
        ],
        numberedItems: [
          "Python 3.11〜3.14を入れます。",
          "`pip install vibe-trading-ai`を実行します。",
          "`vibe-trading init`を実行してモデル提供元を選びます。OllamaはAPIキー不要です。",
          "`vibe-trading`で対話型ターミナルを開きます。",
          "Webアプリを使う場合：リポジトリをクローンし、`cp agent/.env.example agent/.env`を実行して提供元を設定し、`docker compose up --build`の後に`http://localhost:8899`を開きます。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**必要な性能は、主に選ぶモデルで決まります。**"
        ],
        columns: [
          "条件",
          "情報源の記載"
        ],
        rows: [
          {
            "条件": "Python",
            "情報源の記載": "3.11〜3.14"
          },
          {
            "条件": "Webアプリ",
            "情報源の記載": "Docker。標準では127.0.0.1の8899番で公開"
          },
          {
            "条件": "モデル",
            "情報源の記載": "ホスト型のAPIキー、またはローカルのOllamaサーバー"
          },
          {
            "条件": "データ",
            "情報源の記載": "一般的な株式と暗号資産は公開ソース。一部は専用の認証情報が必要"
          }
        ],
        note: "RAMやVRAMの目安は示されていません。設定例はOllama向けに32Bモデルを挙げています。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**文書化されているローカル提供元はOllamaです。**"
        ],
        items: [
          "`LANGCHAIN_PROVIDER=ollama`、モデル名、`OLLAMA_BASE_URL=http://localhost:11434`を設定します。サンプルファイルの例は`qwen2.5:32b`です。",
          "Dockerからは`host.docker.internal`でPC上のOllamaに接続します。同梱のcomposeファイルは初期設定でこうなっています。",
          "モデル選びは重要です。[インストールガイド](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md)は、小型や蒸留モデルはツール呼び出しが不安定なため避けるよう勧めています。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用例",
        items: [
          "**一文からバックテスト：** `vibe-trading run -p \"Backtest a BTC-USDT 20/50 moving-average crossover for 2024. Compare it with buy-and-hold and report maximum drawdown.\"`",
          "**自分の取引を振り返る：** ターミナルの`/journal`で書き出した取引履歴を分析し、`/shadow`でルールに基づく代替と比較します。",
          "**定型チームを実行：** `vibe-trading desk run investment_committee '{\"target\":\"TSLA\",\"market\":\"US\"}'`"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: [
          "**以下はプロジェクトが説明している機能です。**"
        ],
        items: [
          "**バックテスト。** 複数国の株式、暗号資産、先物、為替、オプションに対応するエンジン。",
          "**調査チーム。** 委員会、クオンツ、リスク、マクロの視点を持つ複数エージェントの流れ。",
          "**ポートフォリオ表示。** 読み取り専用の保有状況や取込データを目標配分と比較します。",
          "**模擬取引。** 日次の約定と評価額の推移を記録します。",
          "**定期ブリーフ。** 調査を繰り返し実行します。",
          "**MCP。** 同じパッケージがMCPクライアントにツールを提供します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**Ollamaならモデルへの入力は自分のPCに留まりますが、データの問い合わせは市場データの提供元に送られます。** ホスト型の提供元では、入力内容がその事業者に送られます。",
          "導入手順書によると、Dockerは標準で自分のPCにのみ公開します。他の機器から使う場合は強い`API_AUTH_KEY`を求めています。"
        ],
        callouts: [
          {
            type: "note",
            text: "サイトにプライバシーポリシーはありません。過去の重大なセキュリティ勧告はバージョン0.1.7で修正済みとされています。最新版を使ってください。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**小型モデルを使う。** ガイドによると、スキルの読み込みやバックテストをせず、記憶で答えることがあります。",
          "**DockerでOllamaに`localhost`を指定する。** コンテナ内の`localhost`はコンテナ自身です。",
          "**キーなしで別の端末からWebアプリを開く。** 強力な`API_AUTH_KEY`を設定するまで、重要なエンドポイントは403を返します。",
          "**`docker compose down -v`を実行する。** 保存した実行結果、メモリ、証券会社の設定が削除されます。",
          "**ウォレット接続の誘いを信じる。** [セキュリティポリシー](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md)によると、プロジェクトが暗号資産ウォレットの接続や署名を求めることはありません。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**エージェント型の調査やバックテストの作りを学びたい学生や開発者。**",
          "**データ源と前提を自分で確認できる人。**",
          "**モデルはローカルにし、市場データは外部から取ることを受け入れる人。**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "価格・ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Daily Stock Analysis](/ja/power-local-llm/daily-stock-analysis-review)",
            "価格・ライセンス": "無料・MIT。モデル費用は別",
            "主な違い": "株式の定期レポートと通知。WindowsとmacOSの配布あり"
          },
          {
            "アプリ": "[Vibe-Research](/ja/power-local-llm/vibe-research-review)",
            "価格・ライセンス": "無料・MIT。モデル費用は別",
            "主な違い": "中国語の画面を持つ株式調査ワークベンチ"
          },
          {
            "アプリ": "[BankMCP](/ja/power-local-llm/bankmcp-review)",
            "価格・ライセンス": "各レビュー参照",
            "主な違い": "AIツール向けの銀行データ接続で、市場調査ではない"
          }
        ],
        note: "いずれも投資助言ではありません。各プロジェクトの最新の条件を確認してください。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "無料で使えますか。",
            a: "コードはMITライセンスです。ホスト型モデルと有料データは各事業者が請求します。"
          },
          {
            q: "実際の資金で自動売買できますか。",
            a: "許可した証券会社を通じ、自分で設定し停止できる範囲内に限られます。サイトによれば標準は読み取り専用で、開発側は実験段階としています。"
          },
          {
            q: "資金を預かりますか。",
            a: "いいえ。資金は証券会社に残るとしています。"
          },
          {
            q: "完全にオフラインで使えますか。",
            a: "推論はローカルモデルで行えますが、手元の価格ファイルを用意しない限り市場データはオンラインから取得します。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "Vibe-Tradingは、質問をバックテストにしたい人で、コードを読み結果を疑える人に向きます。ローカルモデルに対応します。委任設定を理解し実験段階であることを受け入れない限り、証券接続は切ったままにしてください。投資助言ではなく、成果は保証されません。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Vibe-Trading website](https://vibetrading.wiki) — 製品説明と範囲。2026年12月25日確認。",
          "[README](https://github.com/HKUDS/Vibe-Trading#readme) — 機能と免責事項。2026年12月25日確認。",
          "[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — 提供元、Ollama、通信の初期設定。2026年12月25日確認。",
          "[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — 生成コードと公式窓口。2026年12月25日確認。",
          "[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — 各版の日付。2026年12月25日確認。",
          "[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — 過去の問題と修正版。2026年12月25日確認。",
          "[環境ファイルのサンプル](https://github.com/HKUDS/Vibe-Trading/blob/main/agent/.env.example) — Ollamaの設定（2027年1月1日確認）。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Daily Stock Analysisレビュー](/ja/power-local-llm/daily-stock-analysis-review) — 複数市場の定期株式レポート。",
          "[Vibe-Researchレビュー](/ja/power-local-llm/vibe-research-review) — ローカルで動く株式調査ワークベンチ。",
          "[BankMCPレビュー](/ja/power-local-llm/bankmcp-review) — AIアシスタント向けの銀行口座接続。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログです。"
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
    title: "Análise Vibe-Trading: backtest com uma frase (GitHub)",
    seoTitle: "Análise Vibe-Trading: backtest com uma frase (GitHub)",
    intro: "O Vibe-Trading é um agente de código aberto para pesquisa financeira do grupo HKUDS, com código no GitHub e [site do projeto](https://vibetrading.wiki): você faz uma pergunta e ele reúne dados de mercado, roda backtests e escreve um relatório. Nada nesta página é recomendação de investimento.",
    metaDescription: "O Vibe-Trading, no GitHub, transforma uma pergunta financeira em linguagem comum em backtest e relatório, com Ollama local. Instalação e alternativas.",
    twitterDescription: "O Vibe-Trading, no GitHub, transforma uma pergunta financeira em linguagem comum em backtest e relatório, com Ollama local. Instalação e alternativas.",
    audience: "Leitores com base técnica que querem explorar pesquisa financeira com um agente de IA e conhecer os limites antes de conectar algo.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "vibe-trading análise",
    targetKeywords: [
      "vibe-trading análise",
      "vibe-trading ollama",
      "instalar vibe-trading",
      "vibe-trading docker",
      "hkuds vibe-trading",
      "agente de backtest ia local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Segundo o projeto, no Vibe-Trading você pede um backtest em linguagem comum e o recebe executado e explicado, com a opção de um modelo local via Ollama.** **O software é gratuito, sob licença MIT; também pode enviar ordens por uma corretora que você autorizar, função que os responsáveis chamam de experimental.**",
    quickAnswerTop: {
      pt: {
        question: "O Vibe-Trading funciona com um modelo local?",
        answer: "Sim. O guia de instalação lista o Ollama como provedor local sem chave de API; os dados de mercado continuam vindo de fontes online.",
        bullets: [
          "Instala com pip em Python 3.11 a 3.14.",
          "A versão Docker oferece um app web no seu computador.",
          "O software é gratuito; modelos hospedados são cobrados à parte."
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
        label: "Antes de instalar o Vibe-Trading",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Vibe-Trading?",
        anchor: "what-is-vibe-trading"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Vibe-Trading",
        anchor: "setup"
      },
      {
        label: "Requisitos",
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
        label: "Para quem é",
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
            text: "Vibe-Trading é um agente de IA para pesquisa de mercado, backtests e carteiras simuladas que você roda no seu computador."
          },
          {
            type: "plain-terms",
            text: "Você digita uma pergunta financeira, e o programa junta dados, testa ideias com preços passados e registra o que fez."
          }
        ],
        items: [
          "Manutenção: a versão 0.1.21 saiu em 18 de dezembro de 2026 e o código foi alterado pela última vez em 1º de janeiro de 2027.",
          "Preço: software sob licença MIT; modelos hospedados e dados pagos ficam por sua conta.",
          "Escopo: pesquisa, backtests, operações simuladas e, só com corretora autorizada, ordens reais.",
          "Recursos: o projeto afirma não custodiar dinheiro nem operar uma bolsa."
        ],
        callouts: [
          {
            type: "note",
            text: "Não é recomendação de investimento. Backtests descrevem o passado e não preveem resultados. Sem teste prático próprio: esta análise se baseia no site do projeto e na documentação do repositório."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Vibe-Trading",
        content: "**Trate-o como software de pesquisa e decida separadamente sobre o acesso à corretora.**",
        items: [
          "Corretora: o [aviso do README](https://github.com/HKUDS/Vibe-Trading#readme) diz que essa função é experimental e não foi verificada pelos responsáveis em uma conta real.",
          "Dados de mercado: um modelo local não deixa a ferramenta offline. Os dados vêm de fontes como Yahoo, Tencent ou OKX, e algumas exigem chaves, segundo o [guia de instalação](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md).",
          "Código gerado: backtests podem executar código Python gerado no seu computador; a [política de segurança](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) pede revisar as estratégias e não rodar código não confiável junto de arquivos sensíveis.",
          "Alternativas: [Daily Stock Analysis](/pt/power-local-llm/daily-stock-analysis-review) para relatórios de ações agendados com app de desktop, ou [Vibe-Research](/pt/power-local-llm/vibe-research-review) como bancada de pesquisa de ações."
        ],
        note: "Conforme as páginas do projeto, lidas em 1º de janeiro de 2027."
      },
      overview: {
        id: "what-is-vibe-trading",
        title: "O que é o Vibe-Trading?",
        content: [
          "**Vibe-Trading liga um modelo de linguagem a dados de mercado, motores de backtest e habilidades de pesquisa, e registra o que cada execução usou.** Oferece linha de comando, app web, API e servidor MCP.",
          "A pesquisa pode ser feita por equipes predefinidas, como um comitê de investimentos ou uma revisão de risco, e salva em projetos. A função de conta-sombra lê um diário de operações e compara com uma reprodução baseada em regras."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**A versão de terminal é instalada com pip; o app web é montado com Docker a partir do repositório.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Terminal",
            "Como obter": "`pip install vibe-trading-ai` e depois `vibe-trading init`"
          },
          {
            "Opção": "App web",
            "Como obter": "`git clone`, provedor em `agent/.env`, `docker compose up --build`"
          },
          {
            "Opção": "Modelo local",
            "Como obter": "`LANGCHAIN_PROVIDER=ollama` com `OLLAMA_BASE_URL`"
          },
          {
            "Opção": "Pacote",
            "Como obter": "[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)"
          },
          {
            "Opção": "Site",
            "Como obter": "[vibetrading.wiki](https://vibetrading.wiki)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Nenhuma página de privacidade encontrada no site"
          }
        ],
        note: "Versão analisada: 0.1.21. É preciso usar o terminal. O repositório traz também um app de desktop que as próprias notas chamam de versão comunitária não oficial; por isso não aparece como opção."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Vibe-Trading",
        content: [
          "**O caminho pelo terminal tem quatro passos, segundo o README.**"
        ],
        numberedItems: [
          "Instale o Python 3.11 a 3.14.",
          "Rode `pip install vibe-trading-ai`.",
          "Rode `vibe-trading init` e escolha um provedor de modelo; o Ollama não precisa de chave de API.",
          "Abra o terminal interativo com `vibe-trading`.",
          "Para o app web: clone o repositório, rode `cp agent/.env.example agent/.env`, informe ali o provedor, execute `docker compose up --build` e abra `http://localhost:8899`."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Os requisitos dependem principalmente do modelo escolhido.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Python",
            "O que dizem as fontes": "3.11 a 3.14"
          },
          {
            Item: "App web",
            "O que dizem as fontes": "Docker; publicado por padrão em 127.0.0.1, porta 8899"
          },
          {
            Item: "Modelo",
            "O que dizem as fontes": "Chave de API de um provedor hospedado ou servidor Ollama local"
          },
          {
            Item: "Dados",
            "O que dizem as fontes": "Fontes públicas para ações e cripto comuns; alguns feeds pedem credenciais"
          }
        ],
        note: "Não há indicação de RAM ou memória de vídeo; o exemplo de configuração cita um modelo 32B para o Ollama."
      },
      localModels: {
        id: "local-models",
        title: "Suporte a modelos locais",
        content: [
          "**O Ollama é o provedor local documentado.**"
        ],
        items: [
          "Defina `LANGCHAIN_PROVIDER=ollama`, um nome de modelo e `OLLAMA_BASE_URL=http://localhost:11434`; o arquivo de exemplo cita `qwen2.5:32b`.",
          "No Docker, o Ollama do seu computador é acessado por `host.docker.internal`, que o arquivo compose incluído usa por padrão.",
          "A escolha do modelo pesa: o [guia de instalação](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) desaconselha modelos pequenos ou destilados, cujas chamadas de ferramentas são pouco confiáveis."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Backtest a partir de uma frase:** `vibe-trading run -p \"Backtest a BTC-USDT 20/50 moving-average crossover for 2024. Compare it with buy-and-hold and report maximum drawdown.\"`",
          "**Revisar suas operações:** no terminal, `/journal` analisa um histórico exportado e `/shadow` o compara com uma alternativa baseada em regras.",
          "**Rodar uma equipe pronta:** `vibe-trading desk run investment_committee '{\"target\":\"TSLA\",\"market\":\"US\"}'`"
        ]
      },
      features: {
        id: "key-features",
        title: "Principais funções",
        content: [
          "**Estas são as funções descritas pelo projeto.**"
        ],
        items: [
          "**Backtests.** Motores para ações de vários países, cripto, futuros, câmbio e opções.",
          "**Equipes de pesquisa.** Fluxos multiagente para comitê, quantitativo, risco e macro.",
          "**Visões de carteira.** Posições da corretora somente leitura ou importadas, comparadas a pesos-alvo.",
          "**Operação simulada.** Ordens fictícias com execuções diárias e acompanhamento de valor.",
          "**Resumos agendados.** Pesquisas recorrentes.",
          "**MCP.** O mesmo pacote oferece suas ferramentas a clientes MCP."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Com o Ollama, os prompts ao modelo ficam no seu computador; consultas de dados ainda vão às fontes de mercado.** Com um provedor hospedado, prompts e conteúdo vão para essa empresa.",
          "O guia de instalação diz que o Docker publica o serviço apenas no seu computador por padrão. Para abrir a outros aparelhos, pede uma `API_AUTH_KEY` forte."
        ],
        callouts: [
          {
            type: "note",
            text: "O site não exibe política de privacidade. Alertas de segurança críticos anteriores constam como corrigidos na versão 0.1.7; use uma versão atual."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Usar um modelo pequeno.** Segundo o guia, ele pode responder de memória em vez de carregar skills ou rodar backtests.",
          "**Apontar para `localhost` no Docker.** Dentro do contêiner, `localhost` é o próprio contêiner.",
          "**Abrir o app web de outro aparelho sem chave.** Os endpoints sensíveis retornam 403 até você definir uma `API_AUTH_KEY` forte.",
          "**Executar `docker compose down -v`.** O comando apaga execuções, memória e ajustes de corretora.",
          "**Confiar em um pedido de carteira cripto.** Segundo a [política de segurança](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md), o projeto nunca pede para conectar ou assinar com uma carteira."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Estudantes e desenvolvedores** que querem entender pesquisa com agentes e backtests.",
          "**Pesquisadores independentes** capazes de conferir fontes e premissas.",
          "**Quem quer o modelo local** e aceita que os dados de mercado venham de fora."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[Daily Stock Analysis](/pt/power-local-llm/daily-stock-analysis-review)",
            "Preço / licença": "Gratuito, MIT; modelo à parte",
            "Principal diferença": "Relatórios de ações agendados com alertas e downloads para Windows e macOS"
          },
          {
            App: "[Vibe-Research](/pt/power-local-llm/vibe-research-review)",
            "Preço / licença": "Gratuito, MIT; modelo à parte",
            "Principal diferença": "Bancada de pesquisa de ações com interface em chinês"
          },
          {
            App: "[BankMCP](/pt/power-local-llm/bankmcp-review)",
            "Preço / licença": "Veja a análise",
            "Principal diferença": "Acesso a dados bancários para ferramentas de IA, não pesquisa de mercado"
          }
        ],
        note: "Nenhum deles é recomendação de investimento; confira os termos atuais de cada projeto."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Vibe-Trading é gratuito?",
            a: "O código é MIT. Modelos hospedados e dados pagos são cobrados pelos provedores."
          },
          {
            q: "Pode operar sozinho com dinheiro real?",
            a: "Só por uma corretora autorizada, dentro de limites que você define e pode interromper; segundo o site, o padrão é somente leitura. Os mantenedores chamam de experimental."
          },
          {
            q: "Ele guarda meu dinheiro?",
            a: "Não. O projeto afirma que os recursos ficam na corretora."
          },
          {
            q: "Roda totalmente offline?",
            a: "O modelo local faz o raciocínio, mas os dados de mercado são buscados online, a menos que você forneça arquivos de preços."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Vibe-Trading serve a quem quer transformar uma pergunta em backtest e sabe ler código e questionar resultados. Há suporte a modelo local. Mantenha o acesso à corretora desligado, a menos que entenda os ajustes do mandato e aceite o status experimental. Não é recomendação de investimento e nenhum resultado é prometido."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Vibe-Trading website](https://vibetrading.wiki) — descrição e limites do produto, lido em 25 de dezembro de 2026.",
          "[README](https://github.com/HKUDS/Vibe-Trading#readme) — recursos e aviso legal, lido em 25 de dezembro de 2026.",
          "[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — provedores, Ollama e rede padrão, lido em 25 de dezembro de 2026.",
          "[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — código gerado e canais oficiais, lido em 25 de dezembro de 2026.",
          "[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — datas das versões, lidas em 25 de dezembro de 2026.",
          "[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — problemas antigos e versões corrigidas, lidos em 25 de dezembro de 2026.",
          "[Arquivo de ambiente de exemplo](https://github.com/HKUDS/Vibe-Trading/blob/main/agent/.env.example) — ajustes do Ollama, lido em 1º de janeiro de 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do Daily Stock Analysis](/pt/power-local-llm/daily-stock-analysis-review) — relatórios agendados de vários mercados.",
          "[Análise do Vibe-Research](/pt/power-local-llm/vibe-research-review) — uma bancada local de pesquisa de ações.",
          "[Análise do BankMCP](/pt/power-local-llm/bankmcp-review) — acesso a contas bancárias para assistentes de IA.",
          "[Diretório de software para LLMs locais](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    title: "مراجعة Vibe-Trading: اختبار رجعي بجملة (GitHub)",
    seoTitle: "مراجعة Vibe-Trading: اختبار رجعي بجملة (GitHub)",
    intro: "Vibe-Trading وكيل مفتوح المصدر للبحث المالي من مجموعة HKUDS، شيفرته على GitHub وله [موقع للمشروع](https://vibetrading.wiki): تطرح سؤالًا فيجمع بيانات السوق ويشغّل اختبارات رجعية ويكتب تقريرًا. لا شيء في هذه الصفحة نصيحة استثمارية.",
    metaDescription: "يحوّل Vibe-Trading على GitHub سؤالًا ماليًا بلغة عادية إلى اختبار رجعي وتقرير، مع دعم Ollama محليًا. خطوات التثبيت والنماذج المحلية والبدائل.",
    twitterDescription: "يحوّل Vibe-Trading على GitHub سؤالًا ماليًا بلغة عادية إلى اختبار رجعي وتقرير، مع دعم Ollama محليًا. خطوات التثبيت والنماذج المحلية والبدائل.",
    audience: "قرّاء لديهم خبرة تقنية يريدون استكشاف البحث المالي بوكيل ذكاء اصطناعي وفهم حدوده قبل ربط أي شيء.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة vibe-trading",
    targetKeywords: [
      "مراجعة vibe-trading",
      "vibe-trading ollama",
      "تثبيت vibe-trading",
      "vibe-trading docker",
      "hkuds vibe-trading",
      "وكيل اختبار رجعي محلي"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**وفق المشروع، يمكنك في Vibe-Trading أن تطلب اختبارًا رجعيًا بلغة عادية فيشغّله ويكتب نتائجه، مع خيار نموذج محلي عبر Ollama.** **البرنامج مجاني برخصة MIT؛ ويمكنه أيضًا إرسال أوامر عبر وسيط تأذن له، وهي وظيفة يصفها القائمون عليه بأنها تجريبية.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Vibe-Trading بنموذج محلي؟",
        answer: "نعم. يذكر دليل التثبيت Ollama مزوّدًا محليًا دون مفتاح API، وتظل بيانات السوق تُجلب من مصادر على الإنترنت.",
        bullets: [
          "يُثبّت عبر pip مع Python من 3.11 إلى 3.14.",
          "إعداد Docker يقدّم تطبيق ويب على جهازك.",
          "البرنامج مجاني، والنماذج المستضافة تُحاسب منفصلة."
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
        label: "قبل تثبيت Vibe-Trading",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Vibe-Trading؟",
        anchor: "what-is-vibe-trading"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة تثبيت Vibe-Trading",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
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
            text: "Vibe-Trading وكيل ذكاء اصطناعي لأبحاث السوق والاختبار الرجعي والمحافظ التجريبية تشغّله على جهازك."
          },
          {
            type: "plain-terms",
            text: "تكتب سؤالًا ماليًا فيجمع البرنامج البيانات ويختبر الأفكار على أسعار سابقة ويسجّل ما فعله."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار 0.1.21 في 18 ديسمبر 2026، وآخر تغيير في الشيفرة كان في 1 يناير 2027.",
          "السعر: برنامج برخصة MIT؛ تدفع بنفسك كلفة النماذج المستضافة ومصادر البيانات المدفوعة.",
          "النطاق: البحث والاختبار الرجعي والتداول المحاكى، والأوامر الحقيقية فقط عند الإذن لوسيط.",
          "الأموال: يذكر المشروع أنه لا يحتفظ بأي أموال ولا يدير سوق تداول."
        ],
        callouts: [
          {
            type: "note",
            text: "ليست نصيحة استثمارية. الاختبارات الرجعية تصف الماضي ولا تتنبأ بالنتائج. لم نختبره عمليًا: تستند هذه المراجعة إلى موقع المشروع ووثائق المستودع."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Vibe-Trading",
        content: "**تعامل معه كبرنامج بحثي، وقرر الوصول إلى الوسيط على حدة.**",
        items: [
          "التداول عبر الوسيط: يذكر [تنبيه README](https://github.com/HKUDS/Vibe-Trading#readme) أن هذه الوظيفة تجريبية وأن القائمين لم يتحققوا منها على حساب وسيط حقيقي.",
          "بيانات السوق: النموذج المحلي لا يجعل الأداة غير متصلة. تأتي البيانات من مصادر مثل Yahoo وTencent وOKX ويحتاج بعضها إلى مفاتيح، وفق [دليل التثبيت](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md).",
          "الشيفرة المولّدة: قد تنفّذ الاختبارات شيفرة Python مولّدة على جهازك؛ وتطلب [سياسة الأمان](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) مراجعة الاستراتيجيات وعدم تشغيل غير الموثوق منها بجوار ملفات حساسة.",
          "البدائل: [Daily Stock Analysis](/ar/power-local-llm/daily-stock-analysis-review) لتقارير أسهم مجدولة مع تطبيق مكتبي، أو [Vibe-Research](/ar/power-local-llm/vibe-research-review) كبيئة عمل لبحث الأسهم."
        ],
        note: "من صفحات المشروع نفسه، قُرئت في 1 يناير 2027."
      },
      overview: {
        id: "what-is-vibe-trading",
        title: "ما هو Vibe-Trading؟",
        content: [
          "**يربط Vibe-Trading نموذجًا لغويًا ببيانات السوق ومحركات الاختبار الرجعي ومهارات البحث، ويسجّل ما استخدمه كل تشغيل.** ويقدّم سطر أوامر وتطبيق ويب وواجهة برمجية وخادم MCP.",
          "يمكن إسناد البحث إلى فرق جاهزة مثل لجنة استثمار أو مراجعة مخاطر وحفظه في مشاريع. ووظيفة الحساب الظلي تقرأ سجل صفقاتك وتقارنه بإعادة محاكاة قائمة على قواعد."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**تُثبّت نسخة الطرفية عبر pip، ويُبنى تطبيق الويب بـ Docker من المستودع.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "الطرفية",
            "طريقة الحصول": "`pip install vibe-trading-ai` ثم `vibe-trading init`"
          },
          {
            "الخيار": "تطبيق الويب",
            "طريقة الحصول": "`git clone` ثم ضبط المزوّد في `agent/.env` و`docker compose up --build`"
          },
          {
            "الخيار": "نموذج محلي",
            "طريقة الحصول": "`LANGCHAIN_PROVIDER=ollama` مع `OLLAMA_BASE_URL`"
          },
          {
            "الخيار": "الحزمة",
            "طريقة الحصول": "[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[vibetrading.wiki](https://vibetrading.wiki)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "لم نجد صفحة خصوصية في الموقع"
          }
        ],
        note: "الإصدار المراجَع: 0.1.21. يلزم استخدام الطرفية. يضم المستودع أيضًا تطبيق سطح مكتب تصفه ملاحظاته بأنه نسخة مجتمعية غير رسمية، لذا لا نعرضه خيارًا للتثبيت."
      },
      setup: {
        id: "setup",
        title: "طريقة تثبيت Vibe-Trading",
        content: [
          "**مسار الطرفية أربع خطوات وفق README.**"
        ],
        numberedItems: [
          "ثبّت Python من 3.11 إلى 3.14.",
          "نفّذ `pip install vibe-trading-ai`.",
          "نفّذ `vibe-trading init` واختر مزوّد النموذج؛ لا يحتاج Ollama إلى مفتاح API.",
          "افتح الطرفية التفاعلية بالأمر `vibe-trading`.",
          "لتطبيق الويب: انسخ المستودع، ونفّذ `cp agent/.env.example agent/.env`، وحدّد المزوّد في الملف، ثم شغّل `docker compose up --build` وافتح `http://localhost:8899`."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**المتطلبات تتوقف أساسًا على النموذج الذي تختاره.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "Python",
            "ما تقوله المصادر": "من 3.11 إلى 3.14"
          },
          {
            "البند": "تطبيق الويب",
            "ما تقوله المصادر": "Docker، ويُنشر افتراضيًا على 127.0.0.1 بالمنفذ 8899"
          },
          {
            "البند": "النموذج",
            "ما تقوله المصادر": "مفتاح API لمزوّد مستضاف أو خادم Ollama محلي"
          },
          {
            "البند": "البيانات",
            "ما تقوله المصادر": "مصادر عامة للأسهم والعملات المشفرة الشائعة، وبعضها يحتاج بيانات دخول"
          }
        ],
        note: "لا يُذكر رقم للذاكرة أو ذاكرة الرسوميات، ويسمّي مثال الإعداد نموذج 32B لـ Ollama."
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**Ollama هو المزوّد المحلي الموثّق.**"
        ],
        items: [
          "اضبط `LANGCHAIN_PROVIDER=ollama` واسم النموذج و`OLLAMA_BASE_URL=http://localhost:11434`؛ يذكر ملف المثال `qwen2.5:32b`.",
          "من داخل Docker يُوصل إلى Ollama على جهازك عبر `host.docker.internal`، وهو الإعداد الافتراضي في ملف compose المرفق.",
          "اختيار النموذج مهم: ينصح [دليل التثبيت](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) بتجنب النماذج الصغيرة أو المقطّرة لأن استدعاءها للأدوات غير موثوق."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**اختبار رجعي من جملة:** `vibe-trading run -p \"Backtest a BTC-USDT 20/50 moving-average crossover for 2024. Compare it with buy-and-hold and report maximum drawdown.\"`",
          "**مراجعة صفقاتك:** في الطرفية يحلل `/journal` سجل تداول مُصدَّرًا، ويقارنه `/shadow` ببديل قائم على القواعد.",
          "**تشغيل فريق جاهز:** `vibe-trading desk run investment_committee '{\"target\":\"TSLA\",\"market\":\"US\"}'`"
        ]
      },
      features: {
        id: "key-features",
        title: "الوظائف الرئيسية",
        content: [
          "**هذه هي الوظائف التي يصفها المشروع.**"
        ],
        items: [
          "**الاختبار الرجعي.** محركات لأسهم عدة دول والعملات المشفرة والعقود الآجلة والعملات والخيارات.",
          "**فرق البحث.** مسارات متعددة الوكلاء للجنة والتحليل الكمي والمخاطر والاقتصاد الكلي.",
          "**عرض المحفظة.** حيازات الوسيط للقراءة فقط أو المستوردة مقارنة بأوزان مستهدفة.",
          "**التداول التجريبي.** أوامر محاكاة بتنفيذ يومي ومتابعة للقيمة.",
          "**موجزات مجدولة.** تشغيلات بحث متكررة.",
          "**MCP.** تقدّم الحزمة نفسها أدواتها لعملاء MCP."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**مع Ollama تبقى تعليمات النموذج على جهازك، لكن طلبات البيانات تذهب إلى مصادر السوق.** ومع مزوّد مستضاف تذهب التعليمات ومحتواها إلى تلك الشركة.",
          "يذكر دليل التثبيت أن Docker ينشر الخدمة على جهازك فقط افتراضيًا، ويطلب `API_AUTH_KEY` قويًا لفتحها لأجهزة أخرى."
        ],
        callouts: [
          {
            type: "note",
            text: "لا يعرض الموقع سياسة خصوصية. التنبيهات الأمنية الحرجة السابقة مُعلّمة بأنها أُصلحت في الإصدار 0.1.7؛ استخدم إصدارًا حديثًا."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**استخدام نموذج صغير.** وفق الدليل قد يجيب من ذاكرته بدل تحميل المهارات أو تشغيل الاختبارات.",
          "**كتابة `localhost` لعنوان Ollama داخل Docker.** داخل الحاوية تعني `localhost` الحاوية نفسها.",
          "**فتح تطبيق الويب من جهاز آخر بلا مفتاح.** تعيد النقاط الحساسة الخطأ 403 حتى تضبط `API_AUTH_KEY` قويًا.",
          "**تنفيذ `docker compose down -v`.** يحذف عمليات التشغيل المحفوظة والذاكرة وإعدادات الوسيط.",
          "**الوثوق بطلب ربط محفظة.** وفق [سياسة الأمان](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) لا يطلب المشروع أبدًا ربط محفظة عملات رقمية أو التوقيع بها."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**الطلاب والمطورون** الراغبون في فهم بناء البحث بالوكلاء والاختبار الرجعي.",
          "**الباحثون المستقلون** القادرون على فحص المصادر والافتراضات.",
          "**من يريد النموذج محليًا** ويقبل أن تأتي بيانات السوق من الخارج."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        rows: [
          {
            "التطبيق": "[Daily Stock Analysis](/ar/power-local-llm/daily-stock-analysis-review)",
            "السعر / الترخيص": "مجاني برخصة MIT، وتكلفة النموذج منفصلة",
            "الفرق الأساسي": "تقارير أسهم مجدولة وتنبيهات وتنزيلات لـ Windows وmacOS"
          },
          {
            "التطبيق": "[Vibe-Research](/ar/power-local-llm/vibe-research-review)",
            "السعر / الترخيص": "مجاني برخصة MIT، وتكلفة النموذج منفصلة",
            "الفرق الأساسي": "منصة أبحاث أسهم بواجهة صينية"
          },
          {
            "التطبيق": "[BankMCP](/ar/power-local-llm/bankmcp-review)",
            "السعر / الترخيص": "راجع مراجعته",
            "الفرق الأساسي": "وصول أدوات الذكاء الاصطناعي إلى البيانات المصرفية لا أبحاث سوق"
          }
        ],
        note: "لا يعدّ أي منها نصيحة استثمارية، فراجع الشروط الحالية لكل مشروع."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل Vibe-Trading مجاني؟",
            a: "الشيفرة برخصة MIT، ويحاسبك مزوّدو النماذج المستضافة والبيانات المدفوعة على خدماتهم."
          },
          {
            q: "هل يتداول تلقائيًا بأموال حقيقية؟",
            a: "فقط عبر وسيط تأذن له وضمن حدود تضعها ويمكنك إيقافها، والقراءة فقط هي الافتراضية وفق الموقع. ويصفه القائمون عليه بأنه تجريبي."
          },
          {
            q: "هل يحتفظ بأموالي؟",
            a: "لا. يذكر المشروع أن الأموال تبقى لدى الوسيط."
          },
          {
            q: "هل يعمل دون اتصال تمامًا؟",
            a: "يتولى النموذج المحلي الاستدلال، لكن بيانات السوق تُطلب من الإنترنت ما لم تزوّده بملفات أسعار محلية."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Vibe-Trading من يريد تحويل سؤال إلى اختبار رجعي ويستطيع قراءة الشيفرة والتشكيك في النتائج. النموذج المحلي مدعوم. أبقِ الوصول إلى الوسيط معطّلًا ما لم تفهم إعدادات التفويض وتقبل الوضع التجريبي. ليست هذه نصيحة استثمارية ولا وعد بأي نتيجة."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Vibe-Trading website](https://vibetrading.wiki) — وصف المنتج وحدوده، قُرئ في 25 ديسمبر 2026.",
          "[README](https://github.com/HKUDS/Vibe-Trading#readme) — الوظائف وإخلاء المسؤولية، قُرئ في 25 ديسمبر 2026.",
          "[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — المزوّدون وOllama وإعدادات الشبكة، قُرئ في 25 ديسمبر 2026.",
          "[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — الشيفرة المولّدة والقنوات الرسمية، قُرئ في 25 ديسمبر 2026.",
          "[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — تواريخ الإصدارات، قُرئت في 25 ديسمبر 2026.",
          "[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — المشكلات السابقة والإصدارات المصلَحة، قُرئت في 25 ديسمبر 2026.",
          "[ملف البيئة النموذجي](https://github.com/HKUDS/Vibe-Trading/blob/main/agent/.env.example) — إعدادات Ollama، قُرئ في 1 يناير 2027."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Daily Stock Analysis](/ar/power-local-llm/daily-stock-analysis-review) — تقارير أسهم مجدولة لعدة أسواق.",
          "[مراجعة Vibe-Research](/ar/power-local-llm/vibe-research-review) — منصة محلية لأبحاث الأسهم.",
          "[مراجعة BankMCP](/ar/power-local-llm/bankmcp-review) — وصول المساعدين إلى الحسابات المصرفية.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    title: "Vibe-Trading评测：一句话做回测（GitHub）",
    seoTitle: "Vibe-Trading评测：一句话做回测（GitHub）",
    intro: "Vibe-Trading是HKUDS团队的开源金融研究智能体，代码在GitHub上，并有[项目网站](https://vibetrading.wiki)：你提出问题，它收集行情数据、运行回测并写出报告。本页内容不构成投资建议。",
    metaDescription: "GitHub上的Vibe-Trading可把日常语言提出的金融问题变成回测和报告，支持本地Ollama。本文介绍安装步骤、本地模型和替代方案。",
    twitterDescription: "GitHub上的Vibe-Trading可把日常语言提出的金融问题变成回测和报告，支持本地Ollama。本文介绍安装步骤、本地模型和替代方案。",
    audience: "有一定技术基础、想用 AI 智能体探索金融研究，并希望在接入任何账户前了解其局限的读者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "vibe-trading 评测",
    targetKeywords: [
      "vibe-trading 评测",
      "vibe-trading ollama",
      "vibe-trading 安装",
      "vibe-trading docker",
      "hkuds vibe-trading",
      "本地 ai 回测智能体"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**项目称，在Vibe-Trading里用日常语言即可要求做回测，它会运行并写出结果，也可通过Ollama使用本地模型。** **软件免费、采用MIT许可；它还能通过你授权的券商下单，开发者称该功能为实验性。**",
    quickAnswerTop: {
      zh: {
        question: "Vibe-Trading 能用本地模型吗？",
        answer: "可以。安装指南把 Ollama 列为无需 API 密钥的本地提供方；市场数据仍从在线来源获取。",
        bullets: [
          "在 Python 3.11 至 3.14 上用 pip 安装。",
          "Docker 方式在本机提供网页应用。",
          "软件免费，托管模型另行计费。"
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
        label: "安装 Vibe-Trading 之前",
        anchor: "before-you-install"
      },
      {
        label: "Vibe-Trading 是什么？",
        anchor: "what-is-vibe-trading"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装Vibe-Trading",
        anchor: "setup"
      },
      {
        label: "运行要求",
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
            text: "Vibe-Trading 是在自己电脑上运行的 AI 智能体，用于市场研究、回测和模拟组合。"
          },
          {
            type: "plain-terms",
            text: "输入一个金融问题，程序收集数据、用历史价格检验想法，并记录它做了什么。"
          }
        ],
        items: [
          "维护情况：0.1.21版于2026年12月18日发布，代码最后一次修改在2027年1月1日。",
          "价格：MIT许可软件；托管模型和付费数据源费用自付。",
          "范围：研究、回测、模拟交易，以及仅在授权券商后的实盘下单。",
          "资金：项目声明不持有资金，也不运营交易场所。"
        ],
        callouts: [
          {
            type: "note",
            text: "不构成投资建议。回测描述的是过去，不能预测结果。未经实机测试：本评测依据项目网站和仓库文档。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Vibe-Trading 之前",
        content: "**把它当作研究软件，是否接入券商请单独决定。**",
        items: [
          "券商交易：[README免责声明](https://github.com/HKUDS/Vibe-Trading#readme)称该功能为实验性，开发者未在真实券商账户上验证。",
          "行情数据：本地模型并不能让工具离线。据[安装指南](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md)，数据来自Yahoo、腾讯或OKX等来源，部分需要密钥。",
          "生成代码：回测可能在你的电脑上执行生成的Python代码；[安全政策](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md)要求审查策略，不要在敏感文件旁运行不可信代码。",
          "替代方案：需要带桌面应用的定时股票报告可选[Daily Stock Analysis](/zh/power-local-llm/daily-stock-analysis-review)，股票研究工作台可选[Vibe-Research](/zh/power-local-llm/vibe-research-review)。"
        ],
        note: "依据项目自己的页面，2027年1月1日读取。"
      },
      overview: {
        id: "what-is-vibe-trading",
        title: "Vibe-Trading 是什么？",
        content: [
          "**Vibe-Trading 把语言模型接到市场数据、回测引擎和研究技能上，并记录每次运行用了什么。** 提供命令行、网页应用、API 和 MCP 服务器。",
          "可让投资委员会、风险审查等预设团队做研究并保存为项目。影子账户功能读取交易记录，与按规则重演的结果做对比。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**终端版用 pip 安装，网页应用从仓库用 Docker 构建。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "终端",
            "获取方式": "`pip install vibe-trading-ai`，然后 `vibe-trading init`"
          },
          {
            "项目": "网页应用",
            "获取方式": "`git clone`，在 `agent/.env` 设置提供方，运行 `docker compose up --build`"
          },
          {
            "项目": "本地模型",
            "获取方式": "`LANGCHAIN_PROVIDER=ollama` 和 `OLLAMA_BASE_URL`"
          },
          {
            "项目": "软件包",
            "获取方式": "[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)"
          },
          {
            "项目": "官网",
            "获取方式": "[vibetrading.wiki](https://vibetrading.wiki)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "官网未找到隐私政策页面"
          }
        ],
        note: "本文查看的版本为 0.1.21。需要使用终端。仓库中还有桌面外壳，其说明称之为非官方社区版本，因此这里不把它列为安装方式。"
      },
      setup: {
        id: "setup",
        title: "如何安装Vibe-Trading",
        content: [
          "**据README，终端版分四步。**"
        ],
        numberedItems: [
          "安装Python 3.11至3.14。",
          "运行`pip install vibe-trading-ai`。",
          "运行`vibe-trading init`并选择模型提供方；Ollama无需API密钥。",
          "用`vibe-trading`打开交互式终端。",
          "如需网页应用：克隆仓库，运行`cp agent/.env.example agent/.env`，在其中设置提供方，运行`docker compose up --build`后打开`http://localhost:8899`。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "运行要求",
        content: [
          "**硬件要求主要取决于所选模型。**"
        ],
        columns: [
          "条件",
          "来源说明"
        ],
        rows: [
          {
            "条件": "Python",
            "来源说明": "3.11 至 3.14"
          },
          {
            "条件": "网页应用",
            "来源说明": "Docker；默认发布在 127.0.0.1 的 8899 端口"
          },
          {
            "条件": "模型",
            "来源说明": "托管服务的 API 密钥，或本地 Ollama 服务器"
          },
          {
            "条件": "数据",
            "来源说明": "常见股票和加密资产使用公开来源，部分数据源需要单独凭据"
          }
        ],
        note: "未给出内存或显存数字；示例配置为 Ollama 列出一个 32B 模型。"
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**文档中的本地提供方是Ollama。**"
        ],
        items: [
          "设置`LANGCHAIN_PROVIDER=ollama`、模型名称和`OLLAMA_BASE_URL=http://localhost:11434`；示例文件写的是`qwen2.5:32b`。",
          "在Docker中通过`host.docker.internal`访问本机Ollama，自带的compose文件默认如此。",
          "模型选择很重要：[安装指南](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md)不建议使用小模型或蒸馏模型，因为其工具调用不可靠。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**一句话做回测：** `vibe-trading run -p \"Backtest a BTC-USDT 20/50 moving-average crossover for 2024. Compare it with buy-and-hold and report maximum drawdown.\"`",
          "**复盘自己的交易：** 在终端用`/journal`分析导出的交易记录，用`/shadow`与基于规则的方案比较。",
          "**运行预设团队：** `vibe-trading desk run investment_committee '{\"target\":\"TSLA\",\"market\":\"US\"}'`"
        ]
      },
      features: {
        id: "key-features",
        title: "主要功能",
        content: [
          "**以下是项目说明的功能。**"
        ],
        items: [
          "**回测。** 覆盖多国股票、加密资产、期货、外汇和期权的引擎。",
          "**研究团队。** 委员会、量化、风险、宏观等预设多智能体流程。",
          "**组合视图。** 只读的券商持仓或导入数据，与目标权重对比。",
          "**模拟交易。** 模拟订单，按日成交并跟踪净值。",
          "**定时简报。** 周期性研究任务。",
          "**MCP。** 同一软件包可向 MCP 客户端提供工具。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**使用 Ollama 时模型提示词留在本机，但数据请求仍会发往市场数据来源。** 使用托管提供方时，提示词及其内容会发给该公司。",
          "安装指南称 Docker 默认只在本机发布服务；若要让其他设备访问，需要设置强度足够的 `API_AUTH_KEY`。"
        ],
        callouts: [
          {
            type: "note",
            text: "网站上没有隐私政策。过去的严重安全公告标注为已在0.1.7版修复；请使用当前版本。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**使用小模型。** 指南称它可能凭记忆作答，而不加载技能或运行回测。",
          "**在Docker中把Ollama地址写成`localhost`。** 容器内的`localhost`指容器本身。",
          "**不设密钥就从其他设备打开网页应用。** 在设置强`API_AUTH_KEY`之前，敏感接口返回403。",
          "**执行`docker compose down -v`。** 这会删除已保存的运行记录、记忆和券商设置。",
          "**轻信钱包连接请求。** [安全政策](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md)称项目绝不会要求连接加密钱包或用其签名。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**想了解智能体研究和回测如何构建的学生与开发者。**",
          "**能自行核对数据来源和假设的研究者。**",
          "**希望模型本地运行、并接受市场数据来自外部的用户。**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类工具与替代方案",
        columns: [
          "应用",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[Daily Stock Analysis](/zh/power-local-llm/daily-stock-analysis-review)",
            "价格 / 许可证": "免费，MIT；模型费用另计",
            "主要区别": "定时股票报告与推送，提供 Windows 和 macOS 下载"
          },
          {
            "应用": "[Vibe-Research](/zh/power-local-llm/vibe-research-review)",
            "价格 / 许可证": "免费，MIT；模型费用另计",
            "主要区别": "中文界面的股票研究工作台"
          },
          {
            "应用": "[BankMCP](/zh/power-local-llm/bankmcp-review)",
            "价格 / 许可证": "见对应评测",
            "主要区别": "让 AI 工具读取银行数据，并非市场研究"
          }
        ],
        note: "以上均不构成投资建议，请查看各项目的现行条款。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Vibe-Trading 免费吗？",
            a: "代码为 MIT 许可证。托管模型和付费数据由各提供方收费。"
          },
          {
            q: "能用真实资金自动交易吗？",
            a: "仅限通过你授权的券商，并在你设定且可随时中止的范围内；据官网默认只读。项目方称其为实验功能。"
          },
          {
            q: "它会保管我的资金吗？",
            a: "不会。项目称资金留在券商处。"
          },
          {
            q: "能完全离线吗？",
            a: "推理可由本地模型完成，但除非提供本地行情文件，市场数据需在线获取。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Vibe-Trading适合想把问题变成回测、能读代码并质疑结果的人。支持本地模型。除非你理解授权额度设置并接受实验性状态，否则请关闭券商接入。本文不构成投资建议，也不承诺任何结果。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Vibe-Trading website](https://vibetrading.wiki) — 产品介绍与边界，2026年12月25日阅读。",
          "[README](https://github.com/HKUDS/Vibe-Trading#readme) — 功能与免责声明，2026年12月25日阅读。",
          "[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — 提供方、Ollama 与网络默认值，2026年12月25日阅读。",
          "[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — 生成代码与官方渠道，2026年12月25日阅读。",
          "[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — 各版本日期，2026年12月25日阅读。",
          "[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — 过往问题与修复版本，2026年12月25日阅读。",
          "[环境示例文件](https://github.com/HKUDS/Vibe-Trading/blob/main/agent/.env.example) — Ollama设置，2027年1月1日读取。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Daily Stock Analysis 评测](/zh/power-local-llm/daily-stock-analysis-review) — 多市场定时股票报告。",
          "[Vibe-Research 评测](/zh/power-local-llm/vibe-research-review) — 本地股票研究工作台。",
          "[BankMCP 评测](/zh/power-local-llm/bankmcp-review) — 供 AI 助手访问银行账户。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。"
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
    title: "Vibe-Trading 리뷰: 말로 요청하는 백테스트 (GitHub)",
    seoTitle: "Vibe-Trading 리뷰: 말로 요청하는 백테스트 (GitHub)",
    intro: "Vibe-Trading은 HKUDS 그룹의 오픈소스 금융 리서치 에이전트로, 코드는 GitHub에 있고 [프로젝트 웹사이트](https://vibetrading.wiki)도 있습니다. 질문하면 시장 데이터를 모으고 백테스트를 실행해 보고서를 씁니다. 이 페이지는 투자 자문이 아닙니다.",
    metaDescription: "GitHub의 Vibe-Trading은 일상어로 쓴 금융 질문을 백테스트와 보고서로 만들며 로컬 Ollama를 지원합니다. 설치 방법과 로컬 모델, 대안을 정리했습니다.",
    twitterDescription: "GitHub의 Vibe-Trading은 일상어로 쓴 금융 질문을 백테스트와 보고서로 만들며 로컬 Ollama를 지원합니다. 설치 방법과 로컬 모델, 대안을 정리했습니다.",
    audience: "AI 에이전트로 금융 리서치를 살펴보려 하며 무엇이든 연결하기 전에 한계를 알고 싶은, 기술에 익숙한 독자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "vibe-trading 리뷰",
    targetKeywords: [
      "vibe-trading 리뷰",
      "vibe-trading ollama",
      "vibe-trading 설치",
      "vibe-trading docker",
      "hkuds vibe-trading",
      "로컬 AI 백테스트 에이전트"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**프로젝트에 따르면 Vibe-Trading은 일상어로 백테스트를 요청하면 실행해 결과를 정리하며, Ollama를 통한 로컬 모델도 선택할 수 있습니다.** **MIT 라이선스의 무료 소프트웨어이며, 허용한 증권사를 통해 주문을 낼 수도 있지만 개발자는 이 기능을 실험적이라고 합니다.**",
    quickAnswerTop: {
      ko: {
        question: "Vibe-Trading은 로컬 모델로 동작합니까?",
        answer: "그렇습니다. 설치 안내서는 Ollama를 API 키가 필요 없는 로컬 제공자로 안내합니다. 시장 데이터는 계속 온라인에서 가져옵니다.",
        bullets: [
          "Python 3.11~3.14에서 pip로 설치합니다.",
          "Docker 구성은 내 컴퓨터에서 웹 앱을 제공합니다.",
          "소프트웨어는 무료이며 호스팅 모델은 별도 과금입니다."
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
        label: "Vibe-Trading 설치 전에 확인할 것",
        anchor: "before-you-install"
      },
      {
        label: "Vibe-Trading란 무엇입니까",
        anchor: "what-is-vibe-trading"
      },
      {
        label: "설치 경로",
        anchor: "get-it"
      },
      {
        label: "Vibe-Trading 설치 방법",
        anchor: "setup"
      },
      {
        label: "요구 사양",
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
        label: "이런 분께 적합합니다",
        anchor: "who-should-use"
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
            text: "Vibe-Trading은 시장 조사, 백테스트, 모의 포트폴리오를 위한 AI 에이전트로 내 컴퓨터에서 실행합니다."
          },
          {
            type: "plain-terms",
            text: "금융 질문을 입력하면 데이터를 모으고 과거 가격으로 아이디어를 검증한 뒤 수행 내용을 기록합니다."
          }
        ],
        items: [
          "유지보수: 0.1.21 버전은 2026년 12월 18일에 출시됐고, 코드는 2027년 1월 1일에 마지막으로 변경됐습니다.",
          "가격: MIT 라이선스 소프트웨어이며, 호스팅 모델과 유료 데이터 비용은 본인 부담입니다.",
          "범위: 리서치, 백테스트, 모의 거래, 그리고 증권사를 허용한 경우에만 실주문.",
          "자금: 프로젝트는 자금을 보관하지 않고 거래소도 운영하지 않는다고 밝힙니다."
        ],
        callouts: [
          {
            type: "note",
            text: "투자 자문이 아닙니다. 백테스트는 과거를 설명할 뿐 결과를 예측하지 않습니다. 직접 사용해 보지 않았습니다. 이 리뷰는 프로젝트 웹사이트와 저장소 문서를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vibe-Trading 설치 전에 확인할 것",
        content: "**연구용 소프트웨어로 다루고, 증권사 연결은 따로 판단하십시오.**",
        items: [
          "증권 거래: [README 면책 조항](https://github.com/HKUDS/Vibe-Trading#readme)은 이 기능이 실험적이며 개발자가 실제 증권 계좌에서 검증하지 않았다고 밝힙니다.",
          "시장 데이터: 로컬 모델을 써도 오프라인이 되지는 않습니다. [설치 가이드](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md)에 따르면 데이터는 Yahoo, Tencent, OKX 등에서 가져오며 일부는 키가 필요합니다.",
          "생성 코드: 백테스트는 생성된 Python 코드를 PC에서 실행할 수 있습니다. [보안 정책](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md)은 전략을 검토하고, 신뢰할 수 없는 코드를 민감한 파일 옆에서 실행하지 말라고 합니다.",
          "대안: 데스크톱 앱이 있는 예약 주식 보고서는 [Daily Stock Analysis](/ko/power-local-llm/daily-stock-analysis-review), 주식 리서치 작업 환경은 [Vibe-Research](/ko/power-local-llm/vibe-research-review)입니다."
        ],
        note: "프로젝트 자체 페이지 기준(2027년 1월 1일 확인)."
      },
      overview: {
        id: "what-is-vibe-trading",
        title: "Vibe-Trading란 무엇입니까",
        content: [
          "**Vibe-Trading은 언어 모델을 시장 데이터, 백테스트 엔진, 리서치 스킬에 연결하고 실행마다 사용한 내용을 기록합니다.** 명령줄, 웹 앱, API, MCP 서버를 제공합니다.",
          "투자위원회나 위험 점검 같은 사전 구성 팀에 조사를 맡기고 프로젝트로 저장할 수 있습니다. 섀도 계좌 기능은 거래 일지를 읽어 규칙 기반 재현 결과와 비교합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 경로",
        content: [
          "**터미널 버전은 pip로 설치하고 웹 앱은 저장소에서 Docker로 빌드합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "터미널",
            "받는 방법": "`pip install vibe-trading-ai` 후 `vibe-trading init`"
          },
          {
            "항목": "웹 앱",
            "받는 방법": "`git clone` 후 `agent/.env`에 제공자 설정, `docker compose up --build`"
          },
          {
            "항목": "로컬 모델",
            "받는 방법": "`LANGCHAIN_PROVIDER=ollama`와 `OLLAMA_BASE_URL`"
          },
          {
            "항목": "패키지",
            "받는 방법": "[pypi.org/project/vibe-trading-ai](https://pypi.org/project/vibe-trading-ai/)"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[vibetrading.wiki](https://vibetrading.wiki)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/HKUDS/Vibe-Trading](https://github.com/HKUDS/Vibe-Trading)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "웹사이트에서 처리방침 페이지를 찾지 못했습니다"
          }
        ],
        note: "확인한 버전은 0.1.21입니다. 터미널이 필요합니다. 저장소에는 데스크톱 셸도 있으나 자체 설명에서 비공식 커뮤니티 빌드라고 하므로 설치 방법으로 소개하지 않습니다."
      },
      setup: {
        id: "setup",
        title: "Vibe-Trading 설치 방법",
        content: [
          "**README 기준 터미널 설치는 네 단계입니다.**"
        ],
        numberedItems: [
          "Python 3.11~3.14를 설치합니다.",
          "`pip install vibe-trading-ai`를 실행합니다.",
          "`vibe-trading init`을 실행해 모델 제공자를 선택합니다. Ollama는 API 키가 필요 없습니다.",
          "`vibe-trading`으로 대화형 터미널을 엽니다.",
          "웹 앱을 쓰려면 저장소를 복제하고 `cp agent/.env.example agent/.env`를 실행한 뒤 제공자를 설정하고, `docker compose up --build` 후 `http://localhost:8899`를 엽니다."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사양",
        content: [
          "**요구 사양은 주로 선택한 모델에 달려 있습니다.**"
        ],
        columns: [
          "조건",
          "출처의 설명"
        ],
        rows: [
          {
            "조건": "Python",
            "출처의 설명": "3.11~3.14"
          },
          {
            "조건": "웹 앱",
            "출처의 설명": "Docker, 기본적으로 127.0.0.1의 8899 포트"
          },
          {
            "조건": "모델",
            "출처의 설명": "호스팅 제공자의 API 키 또는 로컬 Ollama 서버"
          },
          {
            "조건": "데이터",
            "출처의 설명": "일반 주식과 암호자산은 공개 출처, 일부 피드는 자체 인증 정보 필요"
          }
        ],
        note: "RAM이나 VRAM 수치는 없으며 예시 설정은 Ollama용으로 32B 모델을 듭니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**문서에 있는 로컬 제공자는 Ollama입니다.**"
        ],
        items: [
          "`LANGCHAIN_PROVIDER=ollama`, 모델 이름, `OLLAMA_BASE_URL=http://localhost:11434`를 설정합니다. 예시 파일에는 `qwen2.5:32b`가 적혀 있습니다.",
          "Docker에서는 `host.docker.internal`로 PC의 Ollama에 연결하며, 제공되는 compose 파일의 기본값입니다.",
          "모델 선택이 중요합니다. [설치 가이드](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md)는 소형·증류 모델은 도구 호출이 불안정하므로 피하라고 권합니다."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**한 문장으로 백테스트:** `vibe-trading run -p \"Backtest a BTC-USDT 20/50 moving-average crossover for 2024. Compare it with buy-and-hold and report maximum drawdown.\"`",
          "**내 거래 복기:** 터미널의 `/journal`로 내보낸 거래 내역을 분석하고 `/shadow`로 규칙 기반 대안과 비교합니다.",
          "**미리 구성된 팀 실행:** `vibe-trading desk run investment_committee '{\"target\":\"TSLA\",\"market\":\"US\"}'`"
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: [
          "**다음은 프로젝트가 설명하는 기능입니다.**"
        ],
        items: [
          "**백테스트.** 여러 나라 주식, 암호자산, 선물, 외환, 옵션용 엔진.",
          "**리서치 팀.** 위원회, 퀀트, 위험, 거시 관점의 다중 에이전트 흐름.",
          "**포트폴리오 보기.** 읽기 전용 증권사 보유 종목이나 가져온 데이터를 목표 비중과 비교합니다.",
          "**모의 거래.** 일별 체결과 평가액을 추적하는 가상 주문.",
          "**정기 브리핑.** 반복 리서치 실행.",
          "**MCP.** 같은 패키지가 MCP 클라이언트에 도구를 제공합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**Ollama를 쓰면 모델 프롬프트는 내 컴퓨터에 남지만 데이터 요청은 시장 데이터 출처로 전송됩니다.** 호스팅 제공자를 쓰면 프롬프트와 그 내용이 해당 회사로 갑니다.",
          "설치 안내서에 따르면 Docker는 기본적으로 내 컴퓨터에만 서비스를 공개합니다. 다른 기기에서 쓰려면 강력한 `API_AUTH_KEY`를 요구합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "웹사이트에는 개인정보 처리방침이 없습니다. 과거의 심각한 보안 권고는 0.1.7 버전에서 수정된 것으로 표시되어 있습니다. 최신 버전을 사용하십시오."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "자주 하는 실수",
        items: [
          "**소형 모델 사용.** 가이드에 따르면 스킬을 불러오거나 백테스트를 하지 않고 기억으로 답할 수 있습니다.",
          "**Docker에서 Ollama 주소를 `localhost`로 지정.** 컨테이너 안의 `localhost`는 컨테이너 자체입니다.",
          "**키 없이 다른 기기에서 웹 앱 열기.** 강력한 `API_AUTH_KEY`를 설정하기 전까지 민감한 엔드포인트는 403을 반환합니다.",
          "**`docker compose down -v` 실행.** 저장된 실행 기록, 메모리, 증권사 설정이 삭제됩니다.",
          "**지갑 연결 요청을 믿기.** [보안 정책](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md)에 따르면 프로젝트는 암호화폐 지갑 연결이나 서명을 요구하지 않습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**에이전트 기반 리서치와 백테스트의 구조를 배우려는 학생과 개발자.**",
          "**데이터 출처와 가정을 스스로 검증할 수 있는 분.**",
          "**모델은 로컬에 두고 시장 데이터는 외부에서 받는 것을 받아들이는 분.**"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Daily Stock Analysis](/ko/power-local-llm/daily-stock-analysis-review)",
            "가격 / 라이선스": "무료, MIT, 모델 비용 별도",
            "주요 차이": "정기 주식 보고서와 알림, Windows·macOS 다운로드 제공"
          },
          {
            "앱": "[Vibe-Research](/ko/power-local-llm/vibe-research-review)",
            "가격 / 라이선스": "무료, MIT, 모델 비용 별도",
            "주요 차이": "중국어 화면의 주식 리서치 작업대"
          },
          {
            "앱": "[BankMCP](/ko/power-local-llm/bankmcp-review)",
            "가격 / 라이선스": "해당 리뷰 참조",
            "주요 차이": "AI 도구의 은행 데이터 접근이며 시장 리서치가 아님"
          }
        ],
        note: "어느 것도 투자 자문이 아니며 각 프로젝트의 현재 조건을 확인하십시오."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Vibe-Trading은 무료입니까?",
            a: "코드는 MIT 라이선스입니다. 호스팅 모델과 유료 데이터는 각 제공자가 청구합니다."
          },
          {
            q: "실제 자금으로 자동 매매를 합니까?",
            a: "승인한 증권사를 통해, 직접 정하고 중단할 수 있는 한도 안에서만 가능하며 사이트에 따르면 기본은 읽기 전용입니다. 관리자들은 실험 기능이라고 합니다."
          },
          {
            q: "제 돈을 보관합니까?",
            a: "아닙니다. 프로젝트는 자금이 증권사에 남는다고 밝힙니다."
          },
          {
            q: "완전히 오프라인으로 씁니까?",
            a: "추론은 로컬 모델이 하지만 로컬 가격 파일을 제공하지 않으면 시장 데이터는 온라인에서 가져옵니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Vibe-Trading은 질문을 백테스트로 만들고 싶고, 코드를 읽고 결과를 의심할 수 있는 사람에게 맞습니다. 로컬 모델을 지원합니다. 위임 설정을 이해하고 실험적 상태를 받아들이지 않는다면 증권사 연결은 꺼 두십시오. 투자 자문이 아니며 어떤 결과도 약속하지 않습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Vibe-Trading website](https://vibetrading.wiki) — 제품 설명과 범위, 2026년 12월 25일 확인.",
          "[README](https://github.com/HKUDS/Vibe-Trading#readme) — 기능과 면책 조항, 2026년 12월 25일 확인.",
          "[Installation guide](https://github.com/HKUDS/Vibe-Trading/blob/main/guides/installation.md) — 제공자, Ollama, 네트워크 기본값, 2026년 12월 25일 확인.",
          "[Security policy](https://github.com/HKUDS/Vibe-Trading/blob/main/SECURITY.md) — 생성 코드와 공식 채널, 2026년 12월 25일 확인.",
          "[Releases](https://github.com/HKUDS/Vibe-Trading/releases) — 버전별 날짜, 2026년 12월 25일 확인.",
          "[Security advisories](https://github.com/HKUDS/Vibe-Trading/security/advisories) — 과거 문제와 수정 버전, 2026년 12월 25일 확인.",
          "[환경 예시 파일](https://github.com/HKUDS/Vibe-Trading/blob/main/agent/.env.example) — Ollama 설정(2027년 1월 1일 확인)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Daily Stock Analysis 리뷰](/ko/power-local-llm/daily-stock-analysis-review) — 여러 시장의 정기 주식 보고서.",
          "[Vibe-Research 리뷰](/ko/power-local-llm/vibe-research-review) — 로컬 주식 리서치 작업대.",
          "[BankMCP 리뷰](/ko/power-local-llm/bankmcp-review) — AI 어시스턴트용 은행 계좌 접근.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
