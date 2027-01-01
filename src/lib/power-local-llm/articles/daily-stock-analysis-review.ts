// Daily Stock Analysis (DSA) Review: LLM-based stock report system (ZhuLinsen)
// Slug: daily-stock-analysis-review
// Sources (all read 2026-12-25, no hands-on testing, not investment advice): dsa.zhulinsen.tech (repo homepage field),
// github.com/ZhuLinsen/daily_stock_analysis (README, docs/README_EN.md, LLM_CONFIG_GUIDE_EN.md, FAQ_EN.md, full-guide_EN.md,
// desktop-package.md, releases, commits). Free MIT software: no prices published by the project for itself, so no currency
// localisation applies (sponsor offers in the README are not quoted). No privacy policy or terms page on the website (404).
// No stock picks, sample scores or performance figures are repeated.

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
    originalSource: "https://dsa.zhulinsen.tech",
    nugget: {
      angle: "scheduled watchlist reports without a server",
      fact: "The README says the recommended GitHub Actions route deploys in about 5 minutes with no server and pushes a daily decision dashboard to chat or mail.",
      sourceUrl: "https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/README_EN.md",
      readDate: "2027-01-01"
    },
    title: "Daily Stock Analysis Review: Scheduled AI Watchlist Reports",
    seoTitle: "Daily Stock Analysis Review: Scheduled AI Stock Reports",
    intro: "Daily Stock Analysis (DSA) is an MIT-licensed system that collects market data and news for a watchlist, has a language model write a report and sends it to you; it has its own [project website](https://dsa.zhulinsen.tech). Nothing here is investment advice.",
    metaDescription: "Daily Stock Analysis is a free MIT tool that sends AI reports on your watchlist to Telegram, Discord, Slack or email. Setup, Ollama and alternatives.",
    twitterDescription: "Daily Stock Analysis is a free MIT tool that sends AI reports on your watchlist to Telegram, Discord, Slack or email. Setup, Ollama and alternatives.",
    audience: "Readers who want automated research notes on their own watchlist and can judge for themselves what a model-written rating is worth.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "daily stock analysis review",
    targetKeywords: [
      "daily stock analysis review",
      "daily_stock_analysis ollama",
      "daily stock analysis install",
      "daily stock analysis docker",
      "zhulinsen dsa",
      "ai stock report local model"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Per its README, Daily Stock Analysis sends a scheduled AI report on your stock watchlist to Telegram, Discord, Slack or email, and can run on GitHub Actions in about 5 minutes with no server.** It is free, MIT-licensed software and also supports a local Ollama model. The ratings and price levels in a report are model output, not investment advice.",
    quickAnswerTop: {
      en: {
        question: "Can Daily Stock Analysis use a local model?",
        answer: "Yes. The configuration guide supports Ollama without an API key; market data and news still come from online services. It can also send the report on a schedule through GitHub Actions, with no server of your own.",
        bullets: [
          "Desktop downloads for Windows and macOS.",
          "Also runs with Python, Docker or GitHub Actions.",
          "Software is free; models and some data services bill separately."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install Daily Stock Analysis",
        anchor: "before-you-install"
      },
      {
        label: "What Is Daily Stock Analysis?",
        anchor: "what-is-daily-stock-analysis"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "How to Set Up Daily Stock Analysis",
        anchor: "setup"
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
            text: "Daily Stock Analysis is a tool that regularly turns market data and news about your chosen stocks into a written AI report."
          },
          {
            type: "plain-terms",
            text: "You list the stocks, the program gathers prices and headlines, a language model writes a summary, and you receive it by chat or mail."
          }
        ],
        items: [
          "Maintenance: version 3.37.0 was released on 20 December 2026 and commits continued to 1 January 2027.",
          "Price: the MIT software is free; hosted models and token-based data feeds are paid to their providers.",
          "Local model: Ollama is documented; data sources stay online."
        ],
        callouts: [
          {
            type: "note",
            text: "Not investment advice. The project itself says it is for study and research only and accepts no liability for losses. Not hands-on tested; this review rests on the website and repository documentation, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Daily Stock Analysis",
        content: "**Know where it runs, who receives your data and how the Mac app is signed.**",
        items: [
          "Mac download: the [desktop packaging guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md) says the macOS DMG is neither signed with an Apple Developer certificate nor notarized, so Gatekeeper asks you to allow it. Download only from the official releases.",
          "GitHub Actions: the route the [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) recommends runs on GitHub, not on your computer; a local Ollama model suits desktop, local or Docker setups.",
          "Sponsors: the README also promotes sponsor model gateways with referral links; you can instead choose a provider yourself or use Ollama.",
          "Alternatives: [Vibe-Trading](/power-local-llm/vibe-trading-review) for backtesting and research workflows, or [Vibe-Research](/power-local-llm/vibe-research-review) for a stock research workbench."
        ]
      },
      overview: {
        id: "what-is-daily-stock-analysis",
        title: "What Is Daily Stock Analysis?",
        content: [
          "**The system combines quotes, news and technical indicators for your watchlist and has a model produce a decision-style report.** The project lists markets including China, Hong Kong, the US, Japan, Korea, Taiwan and Australia.",
          "A web or desktop workspace holds past reports, a portfolio view, a direction backtest and a chat about single stocks. Delivery options include Telegram, Discord, Slack, mail and several Chinese chat services."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The desktop download needs no Python; the other routes need a terminal or a GitHub account.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Desktop",
            "How to get it": "Installer or ZIP for Windows, DMG for Apple silicon and Intel Macs"
          },
          {
            Option: "Docker",
            "How to get it": "`docker-compose -f ./docker/docker-compose.yml up -d server`"
          },
          {
            Option: "Python",
            "How to get it": "`pip install -r requirements.txt`, then `python main.py`"
          },
          {
            Option: "Download",
            "How to get it": "[GitHub Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases)"
          },
          {
            Option: "Website",
            "How to get it": "[dsa.zhulinsen.tech](https://dsa.zhulinsen.tech)"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "No privacy page found on the website"
          }
        ],
        note: "Version reviewed: 3.37.0. The release includes a SHA256SUMS file for checking downloads. Back up the database before upgrading, as the release notes ask."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**You need a model, a watchlist and, for delivery, a notification channel.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Desktop",
            "What the sources say": "Windows or macOS"
          },
          {
            Item: "Source install",
            "What the sources say": "Python 3.10 or newer"
          },
          {
            Item: "Model",
            "What the sources say": "A provider API key or a local Ollama server"
          },
          {
            Item: "Data",
            "What the sources say": "Free sources by default; optional token-based feeds"
          }
        ],
        note: "No RAM or graphics memory figure is stated; needs depend on the local model."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Daily Stock Analysis",
        content: [
          "**The GitHub Actions route follows the [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) and needs no server.**"
        ],
        numberedItems: [
          "Fork the [repository](https://github.com/ZhuLinsen/daily_stock_analysis) to your own GitHub account.",
          "Under Settings, Secrets and variables, Actions, add at least one model key, one notification channel and your `STOCK_LIST`.",
          "Enable Actions in the fork and run the workflow named 每日股票分析 (daily stock analysis) by hand once.",
          "To run locally instead, use `pip install -r requirements.txt` and `python main.py`, or `docker-compose -f ./docker/docker-compose.yml up -d server`.",
          "For a local model, set `LLM_CHANNELS=ollama`, `LLM_OLLAMA_BASE_URL=http://127.0.0.1:11434` and `LLM_OLLAMA_MODELS=qwen3:8b`."
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        items: [
          "**Morning report.** Schedule a run on trading days and read the decision dashboard in Telegram or mail.",
          "**Follow-up.** In the agent chat, ask about one stock using one of the built-in strategy templates.",
          "**Dry run.** `python main.py --dry-run --no-market-review --no-notify` runs without sending messages."
        ]
      },
      features: {
        id: "key-features",
        title: "Features",
        items: [
          "**Reports.** Summary, rating, trend, price levels, risk notes and catalysts.",
          "**Data fallback.** Several market data providers with automatic switching.",
          "**Agent chat.** Follow-up questions using built-in strategy templates.",
          "**Scheduling.** Trading-day runs with push delivery.",
          "**Portfolio and alerts.** Holdings view, exposure and rule-based alerts.",
          "**Review.** A check of past report direction against later prices."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**With Ollama the model runs on your machine, while quote, news and notification services still receive requests.** With a hosted model, your stock list and report material go to that provider.",
          "The web interface binds to your own computer by default in the desktop app. The guide advises turning on administrator authentication before opening it to a network."
        ],
        callouts: [
          {
            type: "note",
            text: "No privacy page was found on the website. Keep API keys and webhook addresses out of public repositories."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Putting the Ollama address in `OPENAI_BASE_URL`.** The configuration guide says this gives a 404; use the Ollama variables.",
          "**Skipping the config check.** `python main.py --doctor` checks the settings offline.",
          "**Opening the web interface to a network without a login.** Turn on administrator authentication first.",
          "**Upgrading without a backup.** The release notes ask you to back up the database first."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Private investors** who want a research summary and will check the underlying data.",
          "**Developers** who like configurable pipelines and can read the setup guides.",
          "**Local model users** running the desktop app or Docker with Ollama."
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
            App: "[Vibe-Trading](/power-local-llm/vibe-trading-review)",
            "Price / license": "Free, MIT; model costs separate",
            "Key difference": "Backtesting and research teams, pip or Docker setup"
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
            q: "Is Daily Stock Analysis free?",
            a: "The software is MIT-licensed. Model usage and optional data feeds are billed by their providers."
          },
          {
            q: "Are the buy or sell levels recommendations?",
            a: "No. They are model output. The project states they are not investment advice."
          },
          {
            q: "Does it need a server?",
            a: "No. It runs as a desktop app, locally, in Docker or through GitHub Actions."
          },
          {
            q: "Is there an English interface or documentation?",
            a: "The project offers an English website and English guides; much material is written in Chinese first."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Daily Stock Analysis is an actively maintained way to automate research notes, with a documented local model option. Treat every rating and price level as unverified model output, and decide before installing whether an app without Apple notarization is acceptable. It is not investment advice, and this review promises no outcome."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Project website](https://dsa.zhulinsen.tech) — product description and sample notice, read 25 December 2026.",
          "[README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) — features, routes, sponsors and disclaimer, read 25 December 2026.",
          "[LLM configuration guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/LLM_CONFIG_GUIDE_EN.md) — Ollama and provider setup, read 25 December 2026.",
          "[Desktop packaging guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md) — macOS signing and network binding, read 25 December 2026.",
          "[Full setup guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/full-guide_EN.md) — Docker and authentication, read 25 December 2026.",
          "[Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases) — version 3.37.0 and files, read 25 December 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Vibe-Trading Review](/power-local-llm/vibe-trading-review) — a finance research agent with backtests.",
          "[Vibe-Research Review](/power-local-llm/vibe-research-review) — a local stock research workbench.",
          "[BankMCP Review](/power-local-llm/bankmcp-review) — bank account access for AI assistants.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Daily Stock Analysis Review: Scheduled AI Watchlist Reports",
      description: "Daily Stock Analysis is a free MIT tool that sends AI reports on your watchlist to Telegram, Discord, Slack or email. Setup, Ollama and alternatives.",
      url: "https://www.promptquorum.com/power-local-llm/daily-stock-analysis-review",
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
        audienceType: "Readers who want automated research notes on their own watchlist and can judge for themselves what a model-written rating is worth."
      },
      about: [
        {
          "@type": "Thing",
          name: "Daily Stock Analysis"
        },
        {
          "@type": "Thing",
          name: "Stock research"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        },
        {
          "@type": "Thing",
          name: "Automation"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/daily-stock-analysis-review"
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
          name: "Daily Stock Analysis Review",
          item: "https://www.promptquorum.com/power-local-llm/daily-stock-analysis-review"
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
    title: "Daily Stock Analysis im Überblick: Geplante KI-Aktienberichte",
    seoTitle: "Daily Stock Analysis Rezension: Geplante KI-Aktienberichte",
    intro: "Daily Stock Analysis (DSA) ist ein System unter MIT-Lizenz, das Marktdaten und Nachrichten zu einer Watchlist sammelt, ein Sprachmodell einen Bericht schreiben lässt und ihn zustellt; es hat eine eigene [Projektwebsite](https://dsa.zhulinsen.tech). Nichts hier ist Anlageberatung.",
    metaDescription: "Daily Stock Analysis ist ein kostenloses MIT-Tool, das KI-Berichte zu Ihrer Watchlist per Telegram, Discord, Slack oder Mail schickt. Mit Ollama.",
    twitterDescription: "Daily Stock Analysis ist ein kostenloses MIT-Tool, das KI-Berichte zu Ihrer Watchlist per Telegram, Discord, Slack oder Mail schickt. Mit Ollama.",
    audience: "Leser, die automatische Recherchenotizen zur eigenen Watchlist möchten und selbst einordnen können, was eine Modellbewertung wert ist.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "daily stock analysis test",
    targetKeywords: [
      "daily stock analysis test",
      "daily_stock_analysis ollama",
      "daily stock analysis installieren",
      "daily stock analysis docker",
      "zhulinsen dsa",
      "ki aktienbericht lokales modell"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Laut README schickt Daily Stock Analysis zu Ihrer Aktien-Watchlist einen geplanten KI-Bericht an Telegram, Discord, Slack oder per Mail und läuft auf GitHub Actions in etwa 5 Minuten ohne eigenen Server.** Die Software ist kostenlos unter MIT-Lizenz und unterstützt auch ein lokales Ollama-Modell. Bewertungen und Kursmarken im Bericht sind Modellausgaben und keine Anlageberatung.",
    quickAnswerTop: {
      de: {
        question: "Kann Daily Stock Analysis ein lokales Modell nutzen?",
        answer: "Ja. Die Konfigurationsanleitung unterstützt Ollama ohne API-Schlüssel; Marktdaten und Nachrichten kommen weiterhin aus Online-Diensten. Den Bericht kann es außerdem zeitgesteuert über GitHub Actions verschicken, ohne eigenen Server.",
        bullets: [
          "Desktop-Downloads für Windows und macOS.",
          "Läuft auch mit Python, Docker oder GitHub Actions.",
          "Software kostenlos; Modelle und manche Datendienste kosten extra."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Daily Stock Analysis installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Daily Stock Analysis?",
        anchor: "what-is-daily-stock-analysis"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "Voraussetzungen",
        anchor: "requirements"
      },
      {
        label: "Daily Stock Analysis einrichten",
        anchor: "setup"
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
            text: "Daily Stock Analysis ist ein Werkzeug, das regelmäßig Marktdaten und Nachrichten zu ausgewählten Aktien in einen KI-Bericht verwandelt."
          },
          {
            type: "plain-terms",
            text: "Sie nennen die Aktien, das Programm holt Kurse und Schlagzeilen, ein Sprachmodell fasst zusammen, und Sie bekommen es per Chat oder Mail."
          }
        ],
        items: [
          "Wartung: Version 3.37.0 erschien am 20. Dezember 2026, Commits liefen bis zum 1. Januar 2027.",
          "Preis: Die MIT-Software ist kostenlos; gehostete Modelle und Daten mit Token bezahlen Sie bei den Anbietern.",
          "Lokales Modell: Ollama ist dokumentiert; die Datenquellen bleiben online."
        ],
        callouts: [
          {
            type: "note",
            text: "Keine Anlageberatung. Das Projekt selbst erklärt, es diene nur Studium und Forschung und hafte nicht für Verluste. Nicht selbst ausprobiert; Grundlage sind Website und Repository-Dokumentation, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Daily Stock Analysis installieren",
        content: "**Klären Sie, wo es läuft, wer Ihre Daten erhält und wie die Mac-App signiert ist.**",
        items: [
          "Mac-Download: Laut [Anleitung zum Desktop-Paket](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md) ist die macOS-DMG weder mit einem Apple-Entwicklerzertifikat signiert noch notarisiert, daher müssen Sie sie in Gatekeeper freigeben. Laden Sie nur aus den offiziellen Releases.",
          "GitHub Actions: Der in der [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) empfohlene Weg läuft bei GitHub, nicht auf Ihrem Rechner; ein lokales Ollama-Modell passt zu Desktop-, lokalem oder Docker-Betrieb.",
          "Sponsoren: Die README bewirbt außerdem Modell-Gateways von Sponsoren mit Empfehlungslinks; Sie können den Anbieter selbst wählen oder Ollama nutzen.",
          "Alternativen: [Vibe-Trading](/de/power-local-llm/vibe-trading-review) für Backtests und Recherche-Abläufe oder [Vibe-Research](/de/power-local-llm/vibe-research-review) als Recherche-Werkbank für Aktien."
        ]
      },
      overview: {
        id: "what-is-daily-stock-analysis",
        title: "Was ist Daily Stock Analysis?",
        content: [
          "**Das System kombiniert Kurse, Nachrichten und technische Indikatoren zur Watchlist und lässt ein Modell einen Entscheidungsbericht erstellen.** Das Projekt nennt unter anderem die Märkte China, Hongkong, USA, Japan, Korea, Taiwan und Australien.",
          "Ein Web- oder Desktop-Arbeitsbereich hält alte Berichte, eine Depotansicht, einen Richtungs-Backtest und einen Chat zu einzelnen Aktien bereit. Zugestellt wird unter anderem über Telegram, Discord, Slack, Mail und mehrere chinesische Chatdienste."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Der Desktop-Download braucht kein Python; die anderen Wege brauchen ein Terminal oder ein GitHub-Konto.**"
        ],
        columns: [
          "Option",
          "So bekommen Sie es"
        ],
        rows: [
          {
            Option: "Desktop",
            "So bekommen Sie es": "Installer oder ZIP für Windows, DMG für Macs mit Apple-Chip und Intel"
          },
          {
            Option: "Docker",
            "So bekommen Sie es": "`docker-compose -f ./docker/docker-compose.yml up -d server`"
          },
          {
            Option: "Python",
            "So bekommen Sie es": "`pip install -r requirements.txt`, dann `python main.py`"
          },
          {
            Option: "Download",
            "So bekommen Sie es": "[GitHub Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases)"
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[dsa.zhulinsen.tech](https://dsa.zhulinsen.tech)"
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[github.com/ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis)"
          },
          {
            Option: "Datenschutzerklärung",
            "So bekommen Sie es": "Auf der Website keine Datenschutzseite gefunden"
          }
        ],
        note: "Geprüfte Version: 3.37.0. Das Release enthält eine Datei SHA256SUMS zur Prüfung der Downloads. Sichern Sie vor einem Update die Datenbank, wie es die Release-Notizen verlangen."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Voraussetzungen",
        content: [
          "**Sie brauchen ein Modell, eine Watchlist und für die Zustellung einen Benachrichtigungskanal.**"
        ],
        columns: [
          "Punkt",
          "Laut Quellen"
        ],
        rows: [
          {
            Punkt: "Desktop",
            "Laut Quellen": "Windows oder macOS"
          },
          {
            Punkt: "Aus dem Quellcode",
            "Laut Quellen": "Python 3.10 oder neuer"
          },
          {
            Punkt: "Modell",
            "Laut Quellen": "API-Schlüssel eines Anbieters oder lokaler Ollama-Server"
          },
          {
            Punkt: "Daten",
            "Laut Quellen": "Standardmäßig freie Quellen; optionale Feeds mit Token"
          }
        ],
        note: "Angaben zu RAM oder Grafikspeicher fehlen; der Bedarf hängt vom lokalen Modell ab."
      },
      setup: {
        id: "setup",
        title: "Daily Stock Analysis einrichten",
        content: [
          "**Der Weg über GitHub Actions folgt der [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) und braucht keinen Server.**"
        ],
        numberedItems: [
          "Forken Sie das [Repository](https://github.com/ZhuLinsen/daily_stock_analysis) in Ihr GitHub-Konto.",
          "Legen Sie unter Settings, Secrets and variables, Actions mindestens einen Modellschlüssel, einen Benachrichtigungskanal und Ihre `STOCK_LIST` an.",
          "Aktivieren Sie Actions im Fork und starten Sie den Workflow 每日股票分析 (tägliche Aktienanalyse) einmal von Hand.",
          "Lokal geht es mit `pip install -r requirements.txt` und `python main.py` oder mit `docker-compose -f ./docker/docker-compose.yml up -d server`.",
          "Für ein lokales Modell setzen Sie `LLM_CHANNELS=ollama`, `LLM_OLLAMA_BASE_URL=http://127.0.0.1:11434` und `LLM_OLLAMA_MODELS=qwen3:8b`."
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        items: [
          "**Bericht am Morgen.** Läufe an Handelstagen planen und das Entscheidungs-Dashboard in Telegram oder per Mail lesen.",
          "**Nachfragen.** Im Agenten-Chat mit einer eingebauten Strategievorlage nach einer Aktie fragen.",
          "**Probelauf.** `python main.py --dry-run --no-market-review --no-notify` läuft, ohne Nachrichten zu senden."
        ]
      },
      features: {
        id: "key-features",
        title: "Funktionen",
        items: [
          "**Berichte.** Zusammenfassung, Bewertung, Trend, Kursmarken, Risiken und Impulse.",
          "**Datenrückfall.** Mehrere Marktdatenanbieter mit automatischem Wechsel.",
          "**Agenten-Chat.** Rückfragen mit eingebauten Strategievorlagen.",
          "**Zeitplan.** Läufe an Handelstagen mit Zustellung.",
          "**Depot und Alarme.** Bestandsansicht, Gewichtung und regelbasierte Alarme.",
          "**Rückblick.** Abgleich früherer Richtungsaussagen mit späteren Kursen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Mit Ollama läuft das Modell auf Ihrem Rechner, Kurs-, Nachrichten- und Benachrichtigungsdienste erhalten trotzdem Anfragen.** Bei gehosteten Modellen gehen Aktienliste und Berichtsmaterial an den Anbieter.",
          "Die Weboberfläche ist in der Desktop-App standardmäßig nur auf dem eigenen Rechner erreichbar. Vor einer Netzwerkfreigabe rät die Anleitung, die Administrator-Anmeldung zu aktivieren."
        ],
        callouts: [
          {
            type: "note",
            text: "Auf der Website wurde keine Datenschutzerklärung gefunden. Halten Sie API-Schlüssel und Webhook-Adressen aus öffentlichen Repositorys heraus."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Die Ollama-Adresse in `OPENAI_BASE_URL` eintragen.** Laut Konfigurationsanleitung führt das zu 404; nutzen Sie die Ollama-Variablen.",
          "**Den Konfigurationscheck auslassen.** `python main.py --doctor` prüft die Einstellungen offline.",
          "**Die Weboberfläche ohne Anmeldung im Netz öffnen.** Aktivieren Sie zuerst die Administrator-Anmeldung.",
          "**Ohne Sicherung aktualisieren.** Die Release-Notes verlangen vorher ein Backup der Datenbank."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen geeignet",
        items: [
          "**Privatanleger**, die eine Recherche-Zusammenfassung wollen und die Daten selbst prüfen.",
          "**Entwickler**, die konfigurierbare Abläufe mögen und die Anleitungen lesen.",
          "**Nutzer lokaler Modelle** mit Desktop-App oder Docker und Ollama."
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
            App: "[Vibe-Trading](/de/power-local-llm/vibe-trading-review)",
            "Preis / Lizenz": "Kostenlos, MIT; Modellkosten separat",
            "Wichtigster Unterschied": "Backtests und Recherche-Teams, Einrichtung per pip oder Docker"
          },
          {
            App: "[Vibe-Research](/de/power-local-llm/vibe-research-review)",
            "Preis / Lizenz": "Kostenlos, MIT; Modellkosten separat",
            "Wichtigster Unterschied": "Recherche-Werkbank für Aktien mit chinesischsprachiger Oberfläche"
          },
          {
            App: "[BankMCP](/de/power-local-llm/bankmcp-review)",
            "Preis / Lizenz": "Siehe Rezension",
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
            q: "Ist Daily Stock Analysis kostenlos?",
            a: "Die Software steht unter MIT-Lizenz. Modellnutzung und optionale Datenfeeds rechnen die Anbieter ab."
          },
          {
            q: "Sind die Kauf- oder Verkaufsmarken Empfehlungen?",
            a: "Nein. Es sind Modellausgaben; das Projekt erklärt, dass sie keine Anlageberatung sind."
          },
          {
            q: "Braucht es einen Server?",
            a: "Nein. Es läuft als Desktop-App, lokal, in Docker oder über GitHub Actions."
          },
          {
            q: "Gibt es Englisch?",
            a: "Das Projekt hat eine englische Website und englische Anleitungen; vieles entsteht zuerst auf Chinesisch."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Daily Stock Analysis ist ein aktiv gepflegter Weg, Recherchenotizen zu automatisieren, mit dokumentierter lokaler Modelloption. Behandeln Sie jede Bewertung und Kursmarke als ungeprüfte Modellausgabe und entscheiden Sie vor der Installation, ob eine App ohne Apple-Notarisierung für Sie infrage kommt. Dies ist keine Anlageberatung, und diese Rezension verspricht kein Ergebnis."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Project website](https://dsa.zhulinsen.tech) — Produktbeschreibung und Hinweis zum Beispiel, gelesen am 25. Dezember 2026.",
          "[README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) — Funktionen, Wege, Sponsoren und Haftungsausschluss, gelesen am 25. Dezember 2026.",
          "[LLM configuration guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/LLM_CONFIG_GUIDE_EN.md) — Einrichtung von Ollama und Anbietern, gelesen am 25. Dezember 2026.",
          "[Desktop packaging guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md) — macOS-Signierung und Netzwerkbindung, gelesen am 25. Dezember 2026.",
          "[Full setup guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/full-guide_EN.md) — Docker und Anmeldung, gelesen am 25. Dezember 2026.",
          "[Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases) — Version 3.37.0 und Dateien, gelesen am 25. Dezember 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Vibe-Trading im Überblick](/de/power-local-llm/vibe-trading-review) — ein Finanzrecherche-Agent mit Backtests.",
          "[Vibe-Research im Überblick](/de/power-local-llm/vibe-research-review) — eine lokale Recherche-Werkbank für Aktien.",
          "[BankMCP im Überblick](/de/power-local-llm/bankmcp-review) — Kontozugriff für KI-Assistenten.",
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
    title: "Reseña de Daily Stock Analysis: informes bursátiles de IA programados",
    seoTitle: "Reseña de Daily Stock Analysis: informes de IA",
    intro: "Daily Stock Analysis (DSA) es un sistema con licencia MIT que recopila datos de mercado y noticias de una lista de seguimiento, hace que un modelo de lenguaje redacte un informe y te lo envía; tiene su propia [web del proyecto](https://dsa.zhulinsen.tech). Nada de esto es asesoramiento de inversión.",
    metaDescription: "Daily Stock Analysis es una herramienta MIT gratuita que envía informes de IA sobre tus valores por Telegram, Discord, Slack o correo. Instalación y Ollama.",
    twitterDescription: "Daily Stock Analysis es una herramienta MIT gratuita que envía informes de IA sobre tus valores por Telegram, Discord, Slack o correo. Instalación y Ollama.",
    audience: "Lectores que quieren notas de investigación automáticas sobre su lista y saben juzgar cuánto vale una valoración escrita por un modelo.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "daily stock analysis opiniones",
    targetKeywords: [
      "daily stock analysis opiniones",
      "daily_stock_analysis ollama",
      "instalar daily stock analysis",
      "daily stock analysis docker",
      "zhulinsen dsa",
      "informe bursátil ia modelo local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Según su README, Daily Stock Analysis envía un informe de IA programado sobre tu lista de valores a Telegram, Discord, Slack o por correo, y puede ejecutarse en GitHub Actions en unos 5 minutos sin servidor.** Es software gratuito con licencia MIT y admite también un modelo Ollama local. Las valoraciones y niveles de precio son salida del modelo, no asesoramiento de inversión.",
    quickAnswerTop: {
      es: {
        question: "¿Puede Daily Stock Analysis usar un modelo local?",
        answer: "Sí. La guía de configuración admite Ollama sin clave API; los datos de mercado y las noticias siguen viniendo de servicios en línea. También puede enviar el informe de forma programada mediante GitHub Actions, sin servidor propio.",
        bullets: [
          "Descargas de escritorio para Windows y macOS.",
          "También funciona con Python, Docker o GitHub Actions.",
          "Software gratis; modelos y algunos datos se cobran aparte."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar Daily Stock Analysis",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Daily Stock Analysis?",
        anchor: "what-is-daily-stock-analysis"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Cómo instalar Daily Stock Analysis",
        anchor: "setup"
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
            text: "Daily Stock Analysis es una herramienta que convierte periódicamente datos y noticias de tus valores en un informe escrito por IA."
          },
          {
            type: "plain-terms",
            text: "Indicas los valores, el programa reúne precios y titulares, un modelo redacta un resumen y lo recibes por chat o correo."
          }
        ],
        items: [
          "Mantenimiento: la versión 3.37.0 salió el 20 de diciembre de 2026 y los commits siguieron hasta el 1 de enero de 2027.",
          "Precio: el software MIT es gratis; los modelos alojados y los datos con token se pagan a sus proveedores.",
          "Modelo local: Ollama está documentado; las fuentes de datos siguen en línea."
        ],
        callouts: [
          {
            type: "note",
            text: "No es asesoramiento de inversión. El propio proyecto dice que es solo para estudio e investigación y no asume responsabilidad por pérdidas. Sin pruebas prácticas propias; la reseña se basa en la web y la documentación del repositorio, leídas el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Daily Stock Analysis",
        content: "**Aclara dónde se ejecuta, quién recibe tus datos y cómo está firmada la app de Mac.**",
        items: [
          "Descarga para Mac: según la [guía del paquete de escritorio](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md), el DMG de macOS no está firmado con un certificado de desarrollador de Apple ni notarizado, así que Gatekeeper pide que lo autorices. Descarga solo desde las versiones oficiales.",
          "GitHub Actions: la vía que recomienda el [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) se ejecuta en GitHub, no en tu equipo; un modelo Ollama local encaja con instalaciones de escritorio, locales o Docker.",
          "Patrocinadores: el README también promociona pasarelas de modelos de patrocinadores con enlaces de referido; puedes elegir tú el proveedor o usar Ollama.",
          "Alternativas: [Vibe-Trading](/es/power-local-llm/vibe-trading-review) para backtesting e investigación, o [Vibe-Research](/es/power-local-llm/vibe-research-review) como banco de trabajo bursátil."
        ]
      },
      overview: {
        id: "what-is-daily-stock-analysis",
        title: "¿Qué es Daily Stock Analysis?",
        content: [
          "**El sistema combina cotizaciones, noticias e indicadores técnicos de tu lista y hace que un modelo redacte un informe orientado a decidir.** El proyecto cita mercados como China, Hong Kong, EE. UU., Japón, Corea, Taiwán y Australia.",
          "Un espacio web o de escritorio guarda informes, vista de cartera, un backtest de dirección y un chat sobre valores concretos. Entrega por Telegram, Discord, Slack, correo y varios servicios de chat chinos."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**La descarga de escritorio no necesita Python; las otras vías piden terminal o cuenta de GitHub.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "Escritorio",
            "Cómo obtenerlo": "Instalador o ZIP para Windows, DMG para Mac con chip Apple e Intel"
          },
          {
            "Opción": "Docker",
            "Cómo obtenerlo": "`docker-compose -f ./docker/docker-compose.yml up -d server`"
          },
          {
            "Opción": "Python",
            "Cómo obtenerlo": "`pip install -r requirements.txt` y luego `python main.py`"
          },
          {
            "Opción": "Descarga",
            "Cómo obtenerlo": "[GitHub Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[dsa.zhulinsen.tech](https://dsa.zhulinsen.tech)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "No se encontró página de privacidad en la web"
          }
        ],
        note: "Versión analizada: 3.37.0. La publicación incluye un archivo SHA256SUMS para verificar descargas. Haz copia de la base de datos antes de actualizar, como piden las notas."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Necesitas un modelo, una lista de valores y, para recibir avisos, un canal.**"
        ],
        columns: [
          "Aspecto",
          "Qué dicen las fuentes"
        ],
        rows: [
          {
            Aspecto: "Escritorio",
            "Qué dicen las fuentes": "Windows o macOS"
          },
          {
            Aspecto: "Desde el código",
            "Qué dicen las fuentes": "Python 3.10 o posterior"
          },
          {
            Aspecto: "Modelo",
            "Qué dicen las fuentes": "Clave API de un proveedor o servidor Ollama local"
          },
          {
            Aspecto: "Datos",
            "Qué dicen las fuentes": "Fuentes gratuitas por defecto; feeds opcionales con token"
          }
        ],
        note: "No se indica RAM ni memoria gráfica; depende del modelo local."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Daily Stock Analysis",
        content: [
          "**La vía de GitHub Actions sigue el [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) y no necesita servidor.**"
        ],
        numberedItems: [
          "Haz un fork del [repositorio](https://github.com/ZhuLinsen/daily_stock_analysis) en tu cuenta de GitHub.",
          "En Settings, Secrets and variables, Actions, añade al menos una clave de modelo, un canal de notificación y tu `STOCK_LIST`.",
          "Activa Actions en el fork y ejecuta a mano una vez el workflow 每日股票分析 (análisis diario de valores).",
          "En local, usa `pip install -r requirements.txt` y `python main.py`, o `docker-compose -f ./docker/docker-compose.yml up -d server`.",
          "Para un modelo local, define `LLM_CHANNELS=ollama`, `LLM_OLLAMA_BASE_URL=http://127.0.0.1:11434` y `LLM_OLLAMA_MODELS=qwen3:8b`."
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        items: [
          "**Informe de la mañana.** Programa una ejecución en días de mercado y lee el panel de decisión en Telegram o por correo.",
          "**Preguntas de seguimiento.** En el chat del agente, pregunta por un valor con una plantilla de estrategia integrada.",
          "**Prueba sin envío.** `python main.py --dry-run --no-market-review --no-notify` se ejecuta sin enviar mensajes."
        ]
      },
      features: {
        id: "key-features",
        title: "Funciones",
        items: [
          "**Informes.** Resumen, valoración, tendencia, niveles de precio, riesgos y catalizadores.",
          "**Respaldo de datos.** Varios proveedores de mercado con cambio automático.",
          "**Chat con agente.** Repreguntas con plantillas de estrategia incluidas.",
          "**Programación.** Ejecuciones en días de mercado con envío.",
          "**Cartera y alertas.** Vista de posiciones, exposición y alertas por reglas.",
          "**Revisión.** Comparación de la dirección de informes pasados con precios posteriores."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Con Ollama el modelo corre en tu equipo, pero los servicios de cotizaciones, noticias y avisos siguen recibiendo peticiones.** Con un modelo alojado, tu lista y el material del informe van al proveedor.",
          "En la app de escritorio la interfaz web solo escucha en tu ordenador por defecto. La guía aconseja activar la autenticación de administrador antes de abrirla a la red."
        ],
        callouts: [
          {
            type: "note",
            text: "No se encontró ninguna página de privacidad en la web. Mantén las claves API y las direcciones de webhook fuera de repositorios públicos."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Poner la dirección de Ollama en `OPENAI_BASE_URL`.** La guía de configuración dice que da un 404; usa las variables de Ollama.",
          "**Saltarse la comprobación.** `python main.py --doctor` revisa la configuración sin conexión.",
          "**Abrir la interfaz web a la red sin inicio de sesión.** Activa antes la autenticación de administrador.",
          "**Actualizar sin copia de seguridad.** Las notas de versión piden guardar antes la base de datos."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Inversores particulares** que quieren un resumen y comprobarán los datos.",
          "**Desarrolladores** que prefieren flujos configurables y leen las guías.",
          "**Usuarios de modelos locales** con la app de escritorio o Docker y Ollama."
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
            App: "[Vibe-Trading](/es/power-local-llm/vibe-trading-review)",
            "Precio / licencia": "Gratis, MIT; modelo aparte",
            "Diferencia principal": "Backtests y equipos de investigación, instalación con pip o Docker"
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
            q: "¿Es gratis Daily Stock Analysis?",
            a: "El software tiene licencia MIT. El uso de modelos y los datos opcionales los cobran sus proveedores."
          },
          {
            q: "¿Son recomendaciones los niveles de compra o venta?",
            a: "No. Son salida de un modelo; el proyecto indica que no son asesoramiento de inversión."
          },
          {
            q: "¿Necesita un servidor?",
            a: "No. Funciona como app de escritorio, en local, en Docker o con GitHub Actions."
          },
          {
            q: "¿Hay versión en inglés?",
            a: "El proyecto tiene web y guías en inglés; mucho material se escribe primero en chino."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Daily Stock Analysis es una forma mantenida activamente de automatizar notas de investigación, con opción documentada de modelo local. Trata cada valoración y nivel de precio como salida no verificada y decide antes de instalar si aceptas una app sin notarización de Apple. No es asesoramiento de inversión y este análisis no promete ningún resultado."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Project website](https://dsa.zhulinsen.tech) — descripción y aviso del ejemplo, leído el 25 de diciembre de 2026.",
          "[README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) — funciones, vías, patrocinadores y descargo, leído el 25 de diciembre de 2026.",
          "[LLM configuration guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/LLM_CONFIG_GUIDE_EN.md) — configuración de Ollama y proveedores, leído el 25 de diciembre de 2026.",
          "[Desktop packaging guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md) — firma en macOS y red, leído el 25 de diciembre de 2026.",
          "[Full setup guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/full-guide_EN.md) — Docker y autenticación, leído el 25 de diciembre de 2026.",
          "[Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases) — versión 3.37.0 y archivos, leído el 25 de diciembre de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de Vibe-Trading](/es/power-local-llm/vibe-trading-review) — un agente de investigación financiera con backtests.",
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
    title: "Avis Daily Stock Analysis : des rapports boursiers IA programmés",
    seoTitle: "Avis Daily Stock Analysis : rapports boursiers IA",
    intro: "Daily Stock Analysis (DSA) est un système sous licence MIT qui collecte données de marché et actualités pour une liste de suivi, fait rédiger un rapport par un modèle de langage et vous l’envoie ; il a son propre [site de projet](https://dsa.zhulinsen.tech). Rien ici n’est un conseil en investissement.",
    metaDescription: "Daily Stock Analysis est un outil MIT gratuit qui envoie des rapports IA sur vos actions par Telegram, Discord, Slack ou mail. Installation et Ollama.",
    twitterDescription: "Daily Stock Analysis est un outil MIT gratuit qui envoie des rapports IA sur vos actions par Telegram, Discord, Slack ou mail. Installation et Ollama.",
    audience: "Lecteurs qui veulent des notes de recherche automatiques sur leurs valeurs et savent juger ce que vaut une note rédigée par un modèle.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "test daily stock analysis",
    targetKeywords: [
      "test daily stock analysis",
      "daily_stock_analysis ollama",
      "installer daily stock analysis",
      "daily stock analysis docker",
      "zhulinsen dsa",
      "rapport boursier ia modèle local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Selon son README, Daily Stock Analysis envoie un rapport IA programmé sur vos actions suivies vers Telegram, Discord, Slack ou par mail, et peut tourner sur GitHub Actions en environ 5 minutes sans serveur.** C’est un logiciel gratuit sous licence MIT qui prend aussi en charge un modèle Ollama local. Les notes et niveaux de cours sont des sorties de modèle, pas un conseil en investissement.",
    quickAnswerTop: {
      fr: {
        question: "Daily Stock Analysis peut-il utiliser un modèle local ?",
        answer: "Oui. Le guide de configuration prend en charge Ollama sans clé API ; données de marché et actualités viennent toujours de services en ligne. Il peut aussi envoyer le rapport à heures fixes via GitHub Actions, sans serveur à vous.",
        bullets: [
          "Téléchargements de bureau pour Windows et macOS.",
          "Fonctionne aussi avec Python, Docker ou GitHub Actions.",
          "Logiciel gratuit ; modèles et certaines données à part."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer Daily Stock Analysis",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Daily Stock Analysis ?",
        anchor: "what-is-daily-stock-analysis"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Installer Daily Stock Analysis",
        anchor: "setup"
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
        label: "Circulation des données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Erreurs courantes",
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
            text: "Daily Stock Analysis est un outil qui transforme régulièrement données et actualités de vos valeurs en un rapport rédigé par IA."
          },
          {
            type: "plain-terms",
            text: "Vous indiquez les valeurs, le programme réunit cours et titres, un modèle rédige un résumé et vous le recevez par messagerie ou e-mail."
          }
        ],
        items: [
          "Maintenance : la version 3.37.0 est sortie le 20 décembre 2026 et les commits se sont poursuivis jusqu’au 1er janvier 2027.",
          "Prix : le logiciel MIT est gratuit ; modèles hébergés et données à jeton sont payés aux fournisseurs.",
          "Modèle local : Ollama est documenté ; les sources de données restent en ligne."
        ],
        callouts: [
          {
            type: "note",
            text: "Pas un conseil en investissement. Le projet précise lui-même qu’il est destiné à l’étude et à la recherche et n’assume aucune responsabilité pour les pertes. Pas d’essai pratique de notre part ; cet avis repose sur le site et la documentation du dépôt, lus le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Daily Stock Analysis",
        content: "**Sachez où il tourne, qui reçoit vos données et comment l’appli Mac est signée.**",
        items: [
          "Téléchargement Mac : selon le [guide du paquet desktop](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md), le DMG macOS n’est ni signé avec un certificat développeur Apple ni notarisé, Gatekeeper demande donc de l’autoriser. Téléchargez uniquement depuis les versions officielles.",
          "GitHub Actions : la voie recommandée par le [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) tourne chez GitHub, pas sur votre ordinateur ; un modèle Ollama local convient aux installations desktop, locale ou Docker.",
          "Sponsors : le README met aussi en avant des passerelles de modèles de sponsors avec des liens de parrainage ; vous pouvez choisir votre fournisseur ou utiliser Ollama.",
          "Alternatives : [Vibe-Trading](/fr/power-local-llm/vibe-trading-review) pour les backtests et la recherche, ou [Vibe-Research](/fr/power-local-llm/vibe-research-review) comme atelier de recherche boursière."
        ]
      },
      overview: {
        id: "what-is-daily-stock-analysis",
        title: "Qu’est-ce que Daily Stock Analysis ?",
        content: [
          "**Le système combine cours, actualités et indicateurs techniques de votre liste et fait rédiger par un modèle un rapport d’aide à la décision.** Le projet cite notamment la Chine, Hong Kong, les États-Unis, le Japon, la Corée, Taïwan et l’Australie.",
          "Un espace web ou de bureau conserve les rapports, une vue de portefeuille, un backtest de direction et une discussion sur chaque valeur. Envoi possible par Telegram, Discord, Slack, e-mail et plusieurs messageries chinoises."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Le téléchargement de bureau se passe de Python ; les autres voies demandent un terminal ou un compte GitHub.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Bureau",
            "Comment l’obtenir": "Installateur ou ZIP Windows, DMG pour Mac à puce Apple et Intel"
          },
          {
            Option: "Docker",
            "Comment l’obtenir": "`docker-compose -f ./docker/docker-compose.yml up -d server`"
          },
          {
            Option: "Python",
            "Comment l’obtenir": "`pip install -r requirements.txt`, puis `python main.py`"
          },
          {
            Option: "Téléchargement",
            "Comment l’obtenir": "[GitHub Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases)"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[dsa.zhulinsen.tech](https://dsa.zhulinsen.tech)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[github.com/ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "Aucune page de confidentialité trouvée sur le site"
          }
        ],
        note: "Version examinée : 3.37.0. La publication comprend un fichier SHA256SUMS pour vérifier les téléchargements. Sauvegardez la base avant toute mise à jour, comme le demandent les notes."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**Il faut un modèle, une liste de valeurs et, pour l’envoi, un canal de notification.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Bureau",
            "Ce que disent les sources": "Windows ou macOS"
          },
          {
            "Élément": "Depuis les sources",
            "Ce que disent les sources": "Python 3.10 ou plus récent"
          },
          {
            "Élément": "Modèle",
            "Ce que disent les sources": "Clé API d’un fournisseur ou serveur Ollama local"
          },
          {
            "Élément": "Données",
            "Ce que disent les sources": "Sources gratuites par défaut ; flux à jeton en option"
          }
        ],
        note: "Aucune indication de RAM ou de mémoire graphique ; tout dépend du modèle local."
      },
      setup: {
        id: "setup",
        title: "Installer Daily Stock Analysis",
        content: [
          "**La voie GitHub Actions suit le [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) et ne demande aucun serveur.**"
        ],
        numberedItems: [
          "Forkez le [dépôt](https://github.com/ZhuLinsen/daily_stock_analysis) sur votre compte GitHub.",
          "Dans Settings, Secrets and variables, Actions, ajoutez au moins une clé de modèle, un canal de notification et votre `STOCK_LIST`.",
          "Activez Actions dans le fork et lancez une fois à la main le workflow 每日股票分析 (analyse quotidienne des actions).",
          "En local, utilisez `pip install -r requirements.txt` puis `python main.py`, ou `docker-compose -f ./docker/docker-compose.yml up -d server`.",
          "Pour un modèle local, définissez `LLM_CHANNELS=ollama`, `LLM_OLLAMA_BASE_URL=http://127.0.0.1:11434` et `LLM_OLLAMA_MODELS=qwen3:8b`."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        items: [
          "**Rapport du matin.** Programmez une exécution les jours de bourse et lisez le tableau de décision dans Telegram ou par mail.",
          "**Question de suivi.** Dans le chat agent, interrogez une action avec un modèle de stratégie intégré.",
          "**Essai à blanc.** `python main.py --dry-run --no-market-review --no-notify` s’exécute sans envoyer de message."
        ]
      },
      features: {
        id: "key-features",
        title: "Fonctions",
        items: [
          "**Rapports.** Résumé, note, tendance, niveaux de prix, risques et catalyseurs.",
          "**Relais de données.** Plusieurs fournisseurs de marché avec bascule automatique.",
          "**Discussion avec agent.** Questions de suivi à partir de modèles de stratégie.",
          "**Planification.** Exécutions les jours de marché avec envoi.",
          "**Portefeuille et alertes.** Positions, exposition et alertes à règles.",
          "**Relecture.** Confrontation des directions annoncées avec les cours ultérieurs."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Circulation des données et confidentialité",
        content: [
          "**Avec Ollama, le modèle tourne chez vous, mais les services de cours, d’actualités et de notification reçoivent toujours des requêtes.** Avec un modèle hébergé, votre liste et la matière du rapport vont au fournisseur.",
          "Dans l’application de bureau, l’interface web n’écoute par défaut que sur votre ordinateur. Le guide conseille d’activer l’authentification administrateur avant de l’ouvrir au réseau."
        ],
        callouts: [
          {
            type: "note",
            text: "Aucune page de confidentialité n’a été trouvée sur le site. Gardez les clés API et adresses de webhook hors des dépôts publics."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Mettre l’adresse Ollama dans `OPENAI_BASE_URL`.** Selon le guide de configuration, cela renvoie une erreur 404 ; utilisez les variables Ollama.",
          "**Sauter la vérification de configuration.** `python main.py --doctor` contrôle les réglages hors ligne.",
          "**Ouvrir l’interface web au réseau sans connexion.** Activez d’abord l’authentification administrateur.",
          "**Mettre à jour sans sauvegarde.** Les notes de version demandent de sauvegarder la base avant."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui s’adresse l’outil",
        items: [
          "**Particuliers** qui veulent une synthèse et vérifieront les données.",
          "**Développeurs** à l’aise avec des chaînes configurables et les guides.",
          "**Adeptes des modèles locaux** avec l’appli de bureau ou Docker et Ollama."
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
            Application: "[Vibe-Trading](/fr/power-local-llm/vibe-trading-review)",
            "Prix / licence": "Gratuit, MIT ; modèle à part",
            "Différence principale": "Backtests et équipes de recherche, installation par pip ou Docker"
          },
          {
            Application: "[Vibe-Research](/fr/power-local-llm/vibe-research-review)",
            "Prix / licence": "Gratuit, MIT ; modèle à part",
            "Différence principale": "Atelier de recherche sur les actions avec interface en chinois"
          },
          {
            Application: "[BankMCP](/fr/power-local-llm/bankmcp-review)",
            "Prix / licence": "Voir son avis",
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
            q: "Daily Stock Analysis est-il gratuit ?",
            a: "Le logiciel est sous licence MIT. L’usage des modèles et les données en option sont facturés par leurs fournisseurs."
          },
          {
            q: "Les niveaux d’achat ou de vente sont-ils des recommandations ?",
            a: "Non. Ce sont des sorties de modèle ; le projet précise qu’il ne s’agit pas de conseil en investissement."
          },
          {
            q: "Faut-il un serveur ?",
            a: "Non. Il fonctionne en application de bureau, en local, dans Docker ou via GitHub Actions."
          },
          {
            q: "Existe-t-il une version anglaise ?",
            a: "Le projet propose un site et des guides en anglais ; beaucoup de contenu est d’abord rédigé en chinois."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Daily Stock Analysis est un moyen activement maintenu d’automatiser des notes de recherche, avec une option de modèle local documentée. Traitez chaque note et niveau de prix comme une sortie non vérifiée et décidez avant d’installer si une appli sans notarisation Apple vous convient. Ce n’est pas un conseil en investissement et cet avis ne promet aucun résultat."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Project website](https://dsa.zhulinsen.tech) — description et mention de l’exemple, lu le 25 décembre 2026.",
          "[README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) — fonctions, voies, sponsors et clause, lu le 25 décembre 2026.",
          "[LLM configuration guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/LLM_CONFIG_GUIDE_EN.md) — configuration d’Ollama et des fournisseurs, lu le 25 décembre 2026.",
          "[Desktop packaging guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md) — signature macOS et réseau, lu le 25 décembre 2026.",
          "[Full setup guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/full-guide_EN.md) — Docker et authentification, lu le 25 décembre 2026.",
          "[Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases) — version 3.37.0 et fichiers, lu le 25 décembre 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur Vibe-Trading](/fr/power-local-llm/vibe-trading-review) — un agent de recherche financière avec backtests.",
          "[Avis sur Vibe-Research](/fr/power-local-llm/vibe-research-review) — un atelier local de recherche sur les actions.",
          "[Avis sur BankMCP](/fr/power-local-llm/bankmcp-review) — accès aux comptes bancaires pour assistants d’IA.",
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
    title: "Daily Stock Analysisレビュー：株をAI分析",
    seoTitle: "Daily Stock Analysisレビュー：株をAI分析",
    intro: "Daily Stock Analysis（DSA）はMITライセンスのシステムで、監視銘柄の市場データとニュースを集め、言語モデルにレポートを書かせて配信します。独自の[プロジェクトサイト](https://dsa.zhulinsen.tech)があります。ここに投資助言は含まれません。",
    metaDescription: "Daily Stock Analysisは、監視銘柄のAIレポートをTelegramやDiscord、Slack、メールに届ける無料のMITツールです。導入手順とOllama対応を解説します。",
    twitterDescription: "Daily Stock Analysisは、監視銘柄のAIレポートをTelegramやDiscord、Slack、メールに届ける無料のMITツールです。導入手順とOllama対応を解説します。",
    audience: "監視銘柄の調査メモを自動化したく、モデルが付けた評価の価値を自分で判断できる読者。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "daily stock analysis レビュー",
    targetKeywords: [
      "daily stock analysis レビュー",
      "daily_stock_analysis ollama",
      "daily stock analysis インストール",
      "daily stock analysis docker",
      "zhulinsen dsa",
      "AI 株式レポート ローカルモデル"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**READMEによると、Daily Stock Analysisは監視銘柄のAIレポートを定期的にTelegram、Discord、Slack、メールへ届け、GitHub Actionsならサーバーなしで約5分で動かせます。** MITライセンスの無料ソフトで、ローカルのOllamaモデルにも対応します。レポートの評価や価格水準はモデルの出力であり、投資助言ではありません。",
    quickAnswerTop: {
      ja: {
        question: "Daily Stock Analysisはローカルモデルで使えますか。",
        answer: "使えます。設定ガイドはAPIキー不要のOllamaに対応しています。市場データとニュースはオンラインサービスから取得します。GitHub Actionsを使えば、自分のサーバーなしでレポートを定期配信することもできます。",
        bullets: [
          "WindowsとmacOS向けのデスクトップ版があります。",
          "Python、Docker、GitHub Actionsでも動きます。",
          "ソフトは無料で、モデルや一部データは別料金です。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "簡単な回答",
        anchor: "quick-answer"
      },
      {
        label: "Daily Stock Analysisを導入する前に",
        anchor: "before-you-install"
      },
      {
        label: "Daily Stock Analysisとは",
        anchor: "what-is-daily-stock-analysis"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "Daily Stock Analysisの導入手順",
        anchor: "setup"
      },
      {
        label: "使い方の例",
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
            text: "Daily Stock Analysisは、選んだ銘柄の市場データとニュースを定期的にAIレポートにまとめるツールです。"
          },
          {
            type: "plain-terms",
            text: "銘柄を指定すると価格と見出しを集め、言語モデルが要約を書き、チャットやメールで届けます。"
          }
        ],
        items: [
          "保守状況：バージョン3.37.0は2026年12月20日公開で、コミットは2027年1月1日まで続いています。",
          "価格：MITのソフトは無料。ホスト型モデルやトークン制のデータは各事業者に支払います。",
          "ローカルモデル：Ollamaに対応。データ源はオンラインです。"
        ],
        callouts: [
          {
            type: "note",
            text: "投資助言ではありません。プロジェクト自身も学習と研究専用で損失の責任は負わないとしています。実機では使用していません。サイトとリポジトリの文書を2027年1月1日に確認してまとめています。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Daily Stock Analysisを導入する前に",
        content: "**どこで動くか、誰がデータを受け取るか、Mac版の署名状況を確認してください。**",
        items: [
          "Mac版：[デスクトップ版の配布手順](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md)によると、macOSのDMGはApple開発者証明書の署名も公証もないため、Gatekeeperで許可する必要があります。公式リリースからのみ入手してください。",
          "GitHub Actions：[README](https://github.com/ZhuLinsen/daily_stock_analysis#readme)が勧める方法は自分のPCではなくGitHub上で動きます。ローカルのOllamaはデスクトップ、ローカル実行、Docker向きです。",
          "スポンサー：READMEはスポンサーのモデル中継サービスを紹介リンク付きで案内しています。提供元は自分で選ぶか、Ollamaを使えます。",
          "代替手段：バックテストや調査の流れなら[Vibe-Trading](/ja/power-local-llm/vibe-trading-review)、株式調査の作業台なら[Vibe-Research](/ja/power-local-llm/vibe-research-review)があります。"
        ]
      },
      overview: {
        id: "what-is-daily-stock-analysis",
        title: "Daily Stock Analysisとは",
        content: [
          "**監視銘柄の株価、ニュース、テクニカル指標を組み合わせ、判断材料の形のレポートをモデルに作らせます。** 中国、香港、米国、日本、韓国、台湾、豪州などの市場が挙げられています。",
          "Webまたはデスクトップの画面で過去レポート、保有状況、方向性の検証、銘柄ごとのチャットを扱えます。配信はTelegram、Discord、Slack、メール、中国の各種チャットに対応します。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**デスクトップ版はPython不要で、他の方法はターミナルかGitHubアカウントが必要です。**"
        ],
        columns: [
          "項目",
          "入手方法"
        ],
        rows: [
          {
            "項目": "デスクトップ",
            "入手方法": "Windowsはインストーラーまたはzip、MacはAppleシリコンとIntel向けDMG"
          },
          {
            "項目": "Docker",
            "入手方法": "`docker-compose -f ./docker/docker-compose.yml up -d server`"
          },
          {
            "項目": "Python",
            "入手方法": "`pip install -r requirements.txt`の後に`python main.py`"
          },
          {
            "項目": "ダウンロード",
            "入手方法": "[GitHub Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[dsa.zhulinsen.tech](https://dsa.zhulinsen.tech)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "サイトにプライバシーのページは見当たりません"
          }
        ],
        note: "確認したバージョンは3.37.0です。配布物には確認用のSHA256SUMSがあります。更新前にはリリースノートの指示どおりデータベースを控えてください。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**モデル、監視銘柄、配信する場合は通知先が必要です。**"
        ],
        columns: [
          "条件",
          "情報源の記載"
        ],
        rows: [
          {
            "条件": "デスクトップ",
            "情報源の記載": "WindowsまたはmacOS"
          },
          {
            "条件": "ソースから",
            "情報源の記載": "Python 3.10以降"
          },
          {
            "条件": "モデル",
            "情報源の記載": "提供元のAPIキー、またはローカルのOllamaサーバー"
          },
          {
            "条件": "データ",
            "情報源の記載": "標準は無料ソース。トークン制の配信は任意"
          }
        ],
        note: "RAMやVRAMの目安は示されておらず、ローカルモデル次第です。"
      },
      setup: {
        id: "setup",
        title: "Daily Stock Analysisの導入手順",
        content: [
          "**GitHub Actionsを使う方法は[README](https://github.com/ZhuLinsen/daily_stock_analysis#readme)に沿っており、サーバーは不要です。**"
        ],
        numberedItems: [
          "[リポジトリ](https://github.com/ZhuLinsen/daily_stock_analysis)を自分のGitHubアカウントにフォークします。",
          "Settings、Secrets and variables、Actionsで、モデルのキー、通知先、`STOCK_LIST`を少なくとも1つずつ登録します。",
          "フォークでActionsを有効にし、ワークフロー「每日股票分析」（毎日の株式分析）を一度手動で実行します。",
          "ローカルで動かすには`pip install -r requirements.txt`と`python main.py`、または`docker-compose -f ./docker/docker-compose.yml up -d server`を使います。",
          "ローカルモデルには`LLM_CHANNELS=ollama`、`LLM_OLLAMA_BASE_URL=http://127.0.0.1:11434`、`LLM_OLLAMA_MODELS=qwen3:8b`を設定します。"
        ]
      },
      usage: {
        id: "usage",
        title: "使い方の例",
        items: [
          "**朝のレポート。** 取引日に実行を予約し、判断ダッシュボードをTelegramやメールで読みます。",
          "**追加の質問。** エージェントチャットで、組み込みの戦略テンプレートを使って銘柄を調べます。",
          "**試し実行。** `python main.py --dry-run --no-market-review --no-notify`は通知を送らずに動きます。"
        ]
      },
      features: {
        id: "key-features",
        title: "主な機能",
        items: [
          "**レポート。** 要約、評価、トレンド、価格水準、リスク、材料。",
          "**データの切替。** 複数の市場データ提供元を自動で切り替えます。",
          "**エージェントチャット。** 組み込みの戦略テンプレートで追加質問できます。",
          "**定期実行。** 取引日に実行して配信します。",
          "**保有と通知。** 保有表示、比率、ルールに基づく通知。",
          "**振り返り。** 過去の方向性の判断を後の株価と照合します。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**Ollamaならモデルは自分のPCで動きますが、株価、ニュース、通知の各サービスには通信が発生します。** ホスト型モデルでは銘柄一覧とレポート材料が提供元に送られます。",
          "デスクトップ版のWeb画面は標準で自分のPCからのみ接続できます。ネットワークに公開する前に管理者認証を有効にするよう案内されています。"
        ],
        callouts: [
          {
            type: "note",
            text: "サイトにプライバシーポリシーのページは見つかりませんでした。APIキーやWebhookのURLを公開リポジトリに置かないでください。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**Ollamaのアドレスを`OPENAI_BASE_URL`に入れる。** 設定ガイドによると404になります。Ollama用の変数を使います。",
          "**設定確認を飛ばす。** `python main.py --doctor`でオフライン確認できます。",
          "**認証なしでWeb画面をネットワークに公開する。** 先に管理者認証を有効にします。",
          "**バックアップせずに更新する。** リリースノートは事前のデータベース保存を求めています。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**調査の要約がほしく、元データを自分で確認する個人投資家。**",
          "**設定可能な処理を好み、手順書を読める開発者。**",
          "**デスクトップ版かDockerとOllamaを使うローカルモデル利用者。**"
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
            "アプリ": "[Vibe-Trading](/ja/power-local-llm/vibe-trading-review)",
            "価格・ライセンス": "無料・MIT。モデル費用は別",
            "主な違い": "バックテストと調査チーム。pipかDockerで導入"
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
            a: "ソフトはMITライセンスです。モデル利用と任意のデータは各事業者が請求します。"
          },
          {
            q: "売買の価格水準は推奨ですか。",
            a: "いいえ。モデルの出力であり、プロジェクトも投資助言ではないとしています。"
          },
          {
            q: "サーバーは必要ですか。",
            a: "不要です。デスクトップ版、ローカル、Docker、GitHub Actionsで動きます。"
          },
          {
            q: "英語の情報はありますか。",
            a: "英語版サイトと英語の手順書があります。多くの資料は中国語が先です。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "まとめ",
        content: "Daily Stock Analysisは調査メモを自動化する、活発に保守されている手段で、ローカルモデルの利用も文書化されています。評価や価格水準は未検証のモデル出力として扱い、Appleの公証がないアプリを受け入れられるか導入前に判断してください。投資助言ではなく、本稿は何の成果も約束しません。"
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Project website](https://dsa.zhulinsen.tech) — 製品説明と例示の注記。2026年12月25日確認。",
          "[README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) — 機能、導入方法、スポンサー、免責。2026年12月25日確認。",
          "[LLM configuration guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/LLM_CONFIG_GUIDE_EN.md) — Ollamaと提供元の設定。2026年12月25日確認。",
          "[Desktop packaging guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md) — macOSの署名と通信設定。2026年12月25日確認。",
          "[Full setup guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/full-guide_EN.md) — Dockerと認証。2026年12月25日確認。",
          "[Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases) — バージョン3.37.0と配布物。2026年12月25日確認。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Vibe-Tradingレビュー](/ja/power-local-llm/vibe-trading-review) — バックテストを備えた金融調査エージェント。",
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
    title: "Análise do Daily Stock Analysis: relatórios de ações com IA agendados",
    seoTitle: "Análise do Daily Stock Analysis: relatórios com IA",
    intro: "O Daily Stock Analysis (DSA) é um sistema sob licença MIT que coleta dados de mercado e notícias de uma lista acompanhada, faz um modelo de linguagem redigir um relatório e o envia a você; tem seu próprio [site do projeto](https://dsa.zhulinsen.tech). Nada aqui é recomendação de investimento.",
    metaDescription: "O Daily Stock Analysis é uma ferramenta MIT gratuita que envia relatórios de IA sobre suas ações por Telegram, Discord, Slack ou e-mail. Com Ollama.",
    twitterDescription: "O Daily Stock Analysis é uma ferramenta MIT gratuita que envia relatórios de IA sobre suas ações por Telegram, Discord, Slack ou e-mail. Com Ollama.",
    audience: "Leitores que querem notas de pesquisa automáticas sobre suas ações e sabem avaliar o peso de uma nota escrita por um modelo.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "daily stock analysis análise",
    targetKeywords: [
      "daily stock analysis análise",
      "daily_stock_analysis ollama",
      "instalar daily stock analysis",
      "daily stock analysis docker",
      "zhulinsen dsa",
      "relatório de ações ia modelo local"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Segundo o README, o Daily Stock Analysis envia um relatório de IA agendado sobre sua lista de ações para Telegram, Discord, Slack ou e-mail, e pode rodar no GitHub Actions em cerca de 5 minutos, sem servidor.** É um software gratuito sob licença MIT e também aceita um modelo Ollama local. As notas e níveis de preço são saída de modelo, não recomendação de investimento.",
    quickAnswerTop: {
      pt: {
        question: "O Daily Stock Analysis pode usar um modelo local?",
        answer: "Sim. O guia de configuração aceita Ollama sem chave de API; dados de mercado e notícias continuam vindo de serviços online. Também pode enviar o relatório de forma agendada pelo GitHub Actions, sem servidor próprio.",
        bullets: [
          "Downloads para desktop em Windows e macOS.",
          "Também roda com Python, Docker ou GitHub Actions.",
          "Software gratuito; modelos e alguns dados à parte."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar o Daily Stock Analysis",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Daily Stock Analysis?",
        anchor: "what-is-daily-stock-analysis"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Como instalar o Daily Stock Analysis",
        anchor: "setup"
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
            text: "Daily Stock Analysis é uma ferramenta que transforma periodicamente dados e notícias das suas ações em um relatório escrito por IA."
          },
          {
            type: "plain-terms",
            text: "Você lista as ações, o programa junta preços e manchetes, um modelo escreve um resumo e você o recebe por chat ou e-mail."
          }
        ],
        items: [
          "Manutenção: a versão 3.37.0 saiu em 20 de dezembro de 2026 e os commits seguiram até 1º de janeiro de 2027.",
          "Preço: o software MIT é gratuito; modelos hospedados e dados com token são pagos aos provedores.",
          "Modelo local: o Ollama está documentado; as fontes de dados seguem online."
        ],
        callouts: [
          {
            type: "note",
            text: "Não é recomendação de investimento. O próprio projeto diz ser apenas para estudo e pesquisa e não assume responsabilidade por perdas. Não foi usado na prática por nós; a análise se baseia no site e na documentação do repositório, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Daily Stock Analysis",
        content: "**Saiba onde ele roda, quem recebe seus dados e como o app de Mac é assinado.**",
        items: [
          "Download para Mac: segundo o [guia do pacote desktop](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md), o DMG do macOS não é assinado com certificado de desenvolvedor Apple nem notarizado, então o Gatekeeper pede que você o autorize. Baixe apenas das versões oficiais.",
          "GitHub Actions: o caminho recomendado pelo [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) roda no GitHub, não no seu computador; um modelo Ollama local combina com instalação desktop, local ou Docker.",
          "Patrocinadores: o README também divulga gateways de modelos de patrocinadores com links de indicação; você pode escolher o provedor ou usar o Ollama.",
          "Alternativas: [Vibe-Trading](/pt/power-local-llm/vibe-trading-review) para backtests e pesquisa, ou [Vibe-Research](/pt/power-local-llm/vibe-research-review) como bancada de pesquisa de ações."
        ]
      },
      overview: {
        id: "what-is-daily-stock-analysis",
        title: "O que é o Daily Stock Analysis?",
        content: [
          "**O sistema combina cotações, notícias e indicadores técnicos da sua lista e faz um modelo produzir um relatório voltado à decisão.** O projeto cita mercados como China, Hong Kong, EUA, Japão, Coreia, Taiwan e Austrália.",
          "Um ambiente web ou de desktop guarda relatórios, visão de carteira, um backtest de direção e um chat sobre cada ação. A entrega pode ser por Telegram, Discord, Slack, e-mail e vários chats chineses."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O download de desktop dispensa Python; os outros caminhos pedem terminal ou conta no GitHub.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Desktop",
            "Como obter": "Instalador ou ZIP para Windows, DMG para Mac com chip Apple e Intel"
          },
          {
            "Opção": "Docker",
            "Como obter": "`docker-compose -f ./docker/docker-compose.yml up -d server`"
          },
          {
            "Opção": "Python",
            "Como obter": "`pip install -r requirements.txt` e depois `python main.py`"
          },
          {
            "Opção": "Download",
            "Como obter": "[GitHub Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases)"
          },
          {
            "Opção": "Site",
            "Como obter": "[dsa.zhulinsen.tech](https://dsa.zhulinsen.tech)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Nenhuma página de privacidade encontrada no site"
          }
        ],
        note: "Versão analisada: 3.37.0. O release inclui um arquivo SHA256SUMS para conferir os downloads. Faça backup do banco antes de atualizar, como pedem as notas."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Você precisa de um modelo, uma lista de ações e, para receber, um canal de notificação.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Desktop",
            "O que dizem as fontes": "Windows ou macOS"
          },
          {
            Item: "Pelo código",
            "O que dizem as fontes": "Python 3.10 ou mais novo"
          },
          {
            Item: "Modelo",
            "O que dizem as fontes": "Chave de API de um provedor ou servidor Ollama local"
          },
          {
            Item: "Dados",
            "O que dizem as fontes": "Fontes gratuitas por padrão; feeds com token opcionais"
          }
        ],
        note: "Não há indicação de RAM ou memória de vídeo; depende do modelo local."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Daily Stock Analysis",
        content: [
          "**O caminho pelo GitHub Actions segue o [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) e não exige servidor.**"
        ],
        numberedItems: [
          "Faça um fork do [repositório](https://github.com/ZhuLinsen/daily_stock_analysis) na sua conta do GitHub.",
          "Em Settings, Secrets and variables, Actions, adicione ao menos uma chave de modelo, um canal de notificação e sua `STOCK_LIST`.",
          "Ative o Actions no fork e execute uma vez manualmente o workflow 每日股票分析 (análise diária de ações).",
          "Localmente, use `pip install -r requirements.txt` e `python main.py`, ou `docker-compose -f ./docker/docker-compose.yml up -d server`.",
          "Para um modelo local, defina `LLM_CHANNELS=ollama`, `LLM_OLLAMA_BASE_URL=http://127.0.0.1:11434` e `LLM_OLLAMA_MODELS=qwen3:8b`."
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        items: [
          "**Relatório matinal.** Agende a execução em dias de pregão e leia o painel de decisão no Telegram ou por e-mail.",
          "**Perguntas de acompanhamento.** No chat do agente, pergunte sobre uma ação com um modelo de estratégia embutido.",
          "**Execução de teste.** `python main.py --dry-run --no-market-review --no-notify` roda sem enviar mensagens."
        ]
      },
      features: {
        id: "key-features",
        title: "Recursos",
        items: [
          "**Relatórios.** Resumo, nota, tendência, níveis de preço, riscos e catalisadores.",
          "**Redundância de dados.** Vários provedores de mercado com troca automática.",
          "**Chat com agente.** Perguntas de acompanhamento com modelos de estratégia.",
          "**Agendamento.** Execuções em dias de pregão com envio.",
          "**Carteira e alertas.** Posições, exposição e alertas por regras.",
          "**Revisão.** Comparação da direção apontada com preços posteriores."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Com o Ollama o modelo roda no seu computador, mas serviços de cotação, notícia e notificação ainda recebem requisições.** Com modelo hospedado, sua lista e o material do relatório vão ao provedor.",
          "No app de desktop a interface web atende por padrão só no seu computador. O guia aconselha ativar a autenticação de administrador antes de abri-la à rede."
        ],
        callouts: [
          {
            type: "note",
            text: "Não foi encontrada página de privacidade no site. Mantenha chaves de API e endereços de webhook fora de repositórios públicos."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Colocar o endereço do Ollama em `OPENAI_BASE_URL`.** O guia de configuração diz que isso gera 404; use as variáveis do Ollama.",
          "**Pular a verificação.** `python main.py --doctor` confere a configuração offline.",
          "**Abrir a interface web na rede sem login.** Ative antes a autenticação de administrador.",
          "**Atualizar sem backup.** As notas de versão pedem salvar o banco de dados antes."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Investidores pessoa física** que querem um resumo e conferem os dados.",
          "**Desenvolvedores** que gostam de fluxos configuráveis e leem os guias.",
          "**Usuários de modelos locais** com o app de desktop ou Docker e Ollama."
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
            App: "[Vibe-Trading](/pt/power-local-llm/vibe-trading-review)",
            "Preço / licença": "Gratuito, MIT; modelo à parte",
            "Principal diferença": "Backtests e equipes de pesquisa, instalação por pip ou Docker"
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
            q: "O Daily Stock Analysis é gratuito?",
            a: "O software é MIT. O uso de modelos e dados opcionais é cobrado pelos provedores."
          },
          {
            q: "Os níveis de compra ou venda são recomendações?",
            a: "Não. São saída de um modelo; o projeto afirma que não são recomendação de investimento."
          },
          {
            q: "Precisa de servidor?",
            a: "Não. Roda como app de desktop, localmente, em Docker ou via GitHub Actions."
          },
          {
            q: "Há versão em inglês?",
            a: "O projeto tem site e guias em inglês; muito material é escrito primeiro em chinês."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "Daily Stock Analysis é uma forma mantida ativamente de automatizar notas de pesquisa, com opção documentada de modelo local. Trate cada nota e nível de preço como saída não verificada e decida antes de instalar se aceita um app sem notarização da Apple. Não é recomendação de investimento, e esta análise não promete resultado algum."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Project website](https://dsa.zhulinsen.tech) — descrição e aviso do exemplo, lido em 25 de dezembro de 2026.",
          "[README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) — recursos, caminhos, patrocinadores e aviso legal, lido em 25 de dezembro de 2026.",
          "[LLM configuration guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/LLM_CONFIG_GUIDE_EN.md) — configuração do Ollama e provedores, lido em 25 de dezembro de 2026.",
          "[Desktop packaging guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md) — assinatura no macOS e rede, lido em 25 de dezembro de 2026.",
          "[Full setup guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/full-guide_EN.md) — Docker e autenticação, lido em 25 de dezembro de 2026.",
          "[Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases) — versão 3.37.0 e arquivos, lido em 25 de dezembro de 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Análise do Vibe-Trading](/pt/power-local-llm/vibe-trading-review) — um agente de pesquisa financeira com backtests.",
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
    title: "مراجعة Daily Stock Analysis: تقارير أسهم مجدولة بالذكاء الاصطناعي",
    seoTitle: "مراجعة Daily Stock Analysis: تقارير أسهم مجدولة",
    intro: "Daily Stock Analysis (DSA) نظام برخصة MIT يجمع بيانات السوق والأخبار لقائمة متابعة، ويجعل نموذجًا لغويًا يكتب تقريرًا ويرسله إليك، وله [موقع مشروع](https://dsa.zhulinsen.tech) خاص. لا شيء هنا نصيحة استثمارية.",
    metaDescription: "Daily Stock Analysis أداة مجانية برخصة MIT ترسل تقارير ذكاء اصطناعي عن أسهمك إلى Telegram أو Discord أو Slack أو البريد. الإعداد وOllama.",
    twitterDescription: "Daily Stock Analysis أداة مجانية برخصة MIT ترسل تقارير ذكاء اصطناعي عن أسهمك إلى Telegram أو Discord أو Slack أو البريد. الإعداد وOllama.",
    audience: "قرّاء يريدون ملاحظات بحث تلقائية عن أسهمهم ويستطيعون تقدير قيمة تقييم يكتبه نموذج.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة daily stock analysis",
    targetKeywords: [
      "مراجعة daily stock analysis",
      "daily_stock_analysis ollama",
      "تثبيت daily stock analysis",
      "daily stock analysis docker",
      "zhulinsen dsa",
      "تقرير أسهم بنموذج محلي"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**بحسب README، ترسل Daily Stock Analysis تقرير ذكاء اصطناعي مجدولًا عن قائمة أسهمك إلى Telegram أو Discord أو Slack أو البريد، ويمكن تشغيلها عبر GitHub Actions خلال نحو 5 دقائق دون خادم.** وهي برنامج مجاني برخصة MIT ويدعم أيضًا نموذج Ollama المحلي. التقييمات ومستويات الأسعار مخرجات نموذج وليست نصيحة استثمارية.",
    quickAnswerTop: {
      ar: {
        question: "هل يمكن لـ Daily Stock Analysis استخدام نموذج محلي؟",
        answer: "نعم. يدعم دليل الإعداد Ollama دون مفتاح API، وتظل بيانات السوق والأخبار من خدمات على الإنترنت. ويمكنه أيضًا إرسال التقرير وفق جدول عبر GitHub Actions دون خادم خاص بك.",
        bullets: [
          "تنزيلات لسطح المكتب على Windows وmacOS.",
          "يعمل أيضًا بـ Python أو Docker أو GitHub Actions.",
          "البرنامج مجاني، والنماذج وبعض البيانات منفصلة."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل تثبيت Daily Stock Analysis",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Daily Stock Analysis؟",
        anchor: "what-is-daily-stock-analysis"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "كيفية إعداد Daily Stock Analysis",
        anchor: "setup"
      },
      {
        label: "أمثلة على الاستخدام",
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
            text: "Daily Stock Analysis أداة تحوّل بيانات أسهمك وأخبارها دوريًا إلى تقرير يكتبه الذكاء الاصطناعي."
          },
          {
            type: "plain-terms",
            text: "تحدد الأسهم فيجمع البرنامج الأسعار والعناوين، ويكتب النموذج ملخصًا يصلك عبر المحادثة أو البريد."
          }
        ],
        items: [
          "الصيانة: صدر الإصدار 3.37.0 في 20 ديسمبر 2026 واستمرت التعديلات حتى 1 يناير 2027.",
          "السعر: برنامج MIT مجاني، وتدفع النماذج المستضافة والبيانات ذات الرموز لمزوديها.",
          "النموذج المحلي: Ollama موثّق، ومصادر البيانات تبقى على الإنترنت."
        ],
        callouts: [
          {
            type: "note",
            text: "ليست نصيحة استثمارية. يقول المشروع نفسه إنه للدراسة والبحث فقط ولا يتحمل مسؤولية الخسائر. لم نجرّبه عمليًا؛ تستند المراجعة إلى الموقع ووثائق المستودع، وقد قُرئت في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Daily Stock Analysis",
        content: "**اعرف أين يعمل ومن يستقبل بياناتك وكيف وُقّع تطبيق Mac.**",
        items: [
          "نسخة Mac: بحسب [دليل حزمة سطح المكتب](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md) ملف DMG غير موقّع بشهادة مطوّر Apple وغير موثَّق منها، لذا يطلب Gatekeeper السماح به. نزّل من الإصدارات الرسمية فقط.",
          "GitHub Actions: الطريقة التي يوصي بها [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) تعمل على GitHub لا على جهازك؛ ونموذج Ollama المحلي يناسب تطبيق سطح المكتب أو التشغيل المحلي أو Docker.",
          "الرعاة: يروّج README أيضًا لبوابات نماذج من الرعاة بروابط إحالة؛ يمكنك اختيار المزوّد بنفسك أو استخدام Ollama.",
          "البدائل: [Vibe-Trading](/ar/power-local-llm/vibe-trading-review) للاختبار الرجعي والبحث، أو [Vibe-Research](/ar/power-local-llm/vibe-research-review) كمنصة بحث في الأسهم."
        ]
      },
      overview: {
        id: "what-is-daily-stock-analysis",
        title: "ما هو Daily Stock Analysis؟",
        content: [
          "**يجمع النظام الأسعار والأخبار والمؤشرات الفنية لقائمتك ويجعل نموذجًا ينتج تقريرًا بصيغة داعمة للقرار.** ويذكر المشروع أسواقًا منها الصين وهونغ كونغ والولايات المتحدة واليابان وكوريا وتايوان وأستراليا.",
          "تحفظ واجهة الويب أو سطح المكتب التقارير السابقة وعرض المحفظة واختبار الاتجاه ومحادثة حول كل سهم. ويمكن الإرسال عبر Telegram وDiscord وSlack والبريد وعدة خدمات محادثة صينية."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**تنزيل سطح المكتب لا يحتاج Python، وبقية الطرق تحتاج طرفية أو حساب GitHub.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "سطح المكتب",
            "طريقة الحصول": "مثبّت أو ZIP لـ Windows وملف DMG لأجهزة Mac بشريحة Apple وIntel"
          },
          {
            "الخيار": "Docker",
            "طريقة الحصول": "`docker-compose -f ./docker/docker-compose.yml up -d server`"
          },
          {
            "الخيار": "Python",
            "طريقة الحصول": "`pip install -r requirements.txt` ثم `python main.py`"
          },
          {
            "الخيار": "التنزيل",
            "طريقة الحصول": "[GitHub Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[dsa.zhulinsen.tech](https://dsa.zhulinsen.tech)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[github.com/ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "لم نجد صفحة خصوصية في الموقع"
          }
        ],
        note: "الإصدار المراجَع: 3.37.0. يتضمن الإصدار ملف SHA256SUMS للتحقق من التنزيلات. انسخ قاعدة البيانات احتياطيًا قبل الترقية كما تطلب ملاحظات الإصدار."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**تحتاج إلى نموذج وقائمة أسهم، وإلى قناة إشعار للتسليم.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "سطح المكتب",
            "ما تقوله المصادر": "Windows أو macOS"
          },
          {
            "البند": "من المصدر",
            "ما تقوله المصادر": "Python 3.10 أو أحدث"
          },
          {
            "البند": "النموذج",
            "ما تقوله المصادر": "مفتاح API من مزوّد أو خادم Ollama محلي"
          },
          {
            "البند": "البيانات",
            "ما تقوله المصادر": "مصادر مجانية افتراضيًا وتغذيات اختيارية برموز"
          }
        ],
        note: "لا يُذكر رقم للذاكرة أو ذاكرة الرسوميات، والأمر يتوقف على النموذج المحلي."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Daily Stock Analysis",
        content: [
          "**طريقة GitHub Actions تتبع [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) ولا تحتاج إلى خادم.**"
        ],
        numberedItems: [
          "انسخ [المستودع](https://github.com/ZhuLinsen/daily_stock_analysis) (fork) إلى حسابك على GitHub.",
          "في Settings ثم Secrets and variables ثم Actions أضف على الأقل مفتاح نموذج وقناة إشعارات و`STOCK_LIST`.",
          "فعّل Actions في النسخة وشغّل سير العمل 每日股票分析 (التحليل اليومي للأسهم) يدويًا مرة واحدة.",
          "للتشغيل المحلي استخدم `pip install -r requirements.txt` ثم `python main.py`، أو `docker-compose -f ./docker/docker-compose.yml up -d server`.",
          "لنموذج محلي اضبط `LLM_CHANNELS=ollama` و`LLM_OLLAMA_BASE_URL=http://127.0.0.1:11434` و`LLM_OLLAMA_MODELS=qwen3:8b`."
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        items: [
          "**تقرير الصباح.** جدول تشغيلًا في أيام التداول واقرأ لوحة القرار في Telegram أو البريد.",
          "**أسئلة متابعة.** اسأل في دردشة الوكيل عن سهم باستخدام أحد قوالب الاستراتيجية المدمجة.",
          "**تشغيل تجريبي.** `python main.py --dry-run --no-market-review --no-notify` يعمل دون إرسال رسائل."
        ]
      },
      features: {
        id: "key-features",
        title: "الميزات",
        items: [
          "**التقارير.** ملخص وتقييم واتجاه ومستويات سعرية ومخاطر ومحفزات.",
          "**تبديل البيانات.** عدة مزوّدين لبيانات السوق مع انتقال تلقائي.",
          "**محادثة الوكيل.** أسئلة متابعة بقوالب استراتيجيات مدمجة.",
          "**الجدولة.** تشغيل في أيام التداول مع الإرسال.",
          "**المحفظة والتنبيهات.** عرض الحيازات والتعرّض وتنبيهات بقواعد.",
          "**المراجعة.** مقارنة اتجاه التقارير السابقة بالأسعار اللاحقة."
        ]
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**مع Ollama يعمل النموذج على جهازك، لكن خدمات الأسعار والأخبار والإشعارات تستقبل الطلبات.** ومع نموذج مستضاف تذهب قائمة أسهمك ومادة التقرير إلى المزوّد.",
          "في تطبيق سطح المكتب لا تستمع واجهة الويب افتراضيًا إلا على جهازك. وينصح الدليل بتفعيل مصادقة المسؤول قبل فتحها للشبكة."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يُعثر على صفحة خصوصية في الموقع. أبقِ مفاتيح API وعناوين webhook خارج المستودعات العامة."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**وضع عنوان Ollama في `OPENAI_BASE_URL`.** يقول دليل الإعداد إن ذلك يعيد الخطأ 404؛ استخدم متغيرات Ollama.",
          "**تخطي فحص الإعدادات.** يفحص `python main.py --doctor` الإعدادات دون اتصال.",
          "**فتح واجهة الويب على الشبكة دون تسجيل دخول.** فعّل مصادقة المدير أولًا.",
          "**الترقية دون نسخة احتياطية.** تطلب ملاحظات الإصدار حفظ قاعدة البيانات أولًا."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**المستثمرون الأفراد** الذين يريدون ملخصًا ويتحققون من البيانات.",
          "**المطورون** الذين يفضّلون المسارات القابلة للضبط ويقرؤون الأدلة.",
          "**مستخدمو النماذج المحلية** بتطبيق سطح المكتب أو Docker مع Ollama."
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
            "التطبيق": "[Vibe-Trading](/ar/power-local-llm/vibe-trading-review)",
            "السعر / الترخيص": "مجاني برخصة MIT، وتكلفة النموذج منفصلة",
            "الفرق الأساسي": "اختبار رجعي وفرق بحث، تثبيت عبر pip أو Docker"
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
            q: "هل Daily Stock Analysis مجاني؟",
            a: "البرنامج برخصة MIT، ويحاسبك المزوّدون على النماذج والبيانات الاختيارية."
          },
          {
            q: "هل مستويات الشراء والبيع توصيات؟",
            a: "لا. هي مخرجات نموذج، ويذكر المشروع أنها ليست نصيحة استثمارية."
          },
          {
            q: "هل يحتاج إلى خادم؟",
            a: "لا. يعمل تطبيقَ سطح مكتب أو محليًا أو في Docker أو عبر GitHub Actions."
          },
          {
            q: "هل توجد مواد بالإنجليزية؟",
            a: "للمشروع موقع وأدلة بالإنجليزية، وكثير من المواد يُكتب بالصينية أولًا."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Daily Stock Analysis وسيلة نشطة الصيانة لأتمتة ملاحظات البحث مع خيار موثّق للنموذج المحلي. تعامل مع كل تقييم ومستوى سعري على أنه مخرج غير متحقق منه، وقرّر قبل التثبيت هل تقبل تطبيقًا دون توثيق Apple. ليست نصيحة استثمارية، ولا تعد هذه المراجعة بأي نتيجة."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[Project website](https://dsa.zhulinsen.tech) — وصف المنتج وتنبيه المثال، قُرئ في 25 ديسمبر 2026.",
          "[README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) — الوظائف والطرق والرعاة وإخلاء المسؤولية، قُرئ في 25 ديسمبر 2026.",
          "[LLM configuration guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/LLM_CONFIG_GUIDE_EN.md) — إعداد Ollama والمزوّدين، قُرئ في 25 ديسمبر 2026.",
          "[Desktop packaging guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md) — توقيع macOS وإعدادات الشبكة، قُرئ في 25 ديسمبر 2026.",
          "[Full setup guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/full-guide_EN.md) — Docker والمصادقة، قُرئ في 25 ديسمبر 2026.",
          "[Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases) — الإصدار 3.37.0 وملفاته، قُرئ في 25 ديسمبر 2026."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Vibe-Trading](/ar/power-local-llm/vibe-trading-review) — وكيل أبحاث مالية مع اختبار رجعي.",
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
    title: "Daily Stock Analysis 评测：AI 股票日报",
    seoTitle: "Daily Stock Analysis 评测：AI 股票日报",
    intro: "Daily Stock Analysis（DSA）是 MIT 许可的系统，收集自选股的行情和新闻，让语言模型撰写报告并推送给你；项目有自己的[网站](https://dsa.zhulinsen.tech)。本文不含任何投资建议。",
    metaDescription: "Daily Stock Analysis 是免费的 MIT 工具，把自选股 AI 报告推送到 Telegram、Discord、Slack 或邮箱。本文介绍安装、Ollama 支持和替代方案。",
    twitterDescription: "Daily Stock Analysis 是免费的 MIT 工具，把自选股 AI 报告推送到 Telegram、Discord、Slack 或邮箱。本文介绍安装、Ollama 支持和替代方案。",
    audience: "希望自动生成自选股研究笔记，并能自行判断模型评分价值的读者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "daily stock analysis 评测",
    targetKeywords: [
      "daily stock analysis 评测",
      "daily_stock_analysis ollama",
      "daily stock analysis 安装",
      "daily stock analysis docker",
      "zhulinsen dsa",
      "ai 股票报告 本地模型"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**据其 README，Daily Stock Analysis 定时把自选股的 AI 报告推送到 Telegram、Discord、Slack 或邮箱，用 GitHub Actions 约 5 分钟即可部署，无需服务器。** 它是 MIT 许可的免费软件，也支持本地 Ollama 模型。报告中的评级和价位是模型输出，不构成投资建议。",
    quickAnswerTop: {
      zh: {
        question: "Daily Stock Analysis 能用本地模型吗？",
        answer: "可以。配置指南支持无需 API 密钥的 Ollama；行情和新闻仍来自在线服务。它还能通过 GitHub Actions 定时推送报告，无需自备服务器。",
        bullets: [
          "提供 Windows 和 macOS 桌面版下载。",
          "也可用 Python、Docker 或 GitHub Actions 运行。",
          "软件免费，模型和部分数据服务另计。"
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装 Daily Stock Analysis 之前",
        anchor: "before-you-install"
      },
      {
        label: "Daily Stock Analysis 是什么？",
        anchor: "what-is-daily-stock-analysis"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "运行要求",
        anchor: "requirements"
      },
      {
        label: "如何安装和设置 Daily Stock Analysis",
        anchor: "setup"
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
            text: "Daily Stock Analysis 是定期把所选股票的行情和新闻整理成 AI 报告的工具。"
          },
          {
            type: "plain-terms",
            text: "填入股票代码，程序收集价格和标题，语言模型写出摘要，再通过聊天工具或邮件发给你。"
          }
        ],
        items: [
          "维护情况：3.37.0 版于 2026 年 12 月 20 日发布，提交持续到 2027 年 1 月 1 日。",
          "价格：MIT 软件免费；托管模型和需令牌的数据向各提供方付费。",
          "本地模型：有 Ollama 文档说明；数据来源仍在线。"
        ],
        callouts: [
          {
            type: "note",
            text: "不构成投资建议。项目自身声明仅供学习研究，不对损失负责。我们未实际上手使用；本文依据网站和代码库文档（2027 年 1 月 1 日查阅）。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Daily Stock Analysis 之前",
        content: "**先弄清它在哪里运行、谁接收你的数据、Mac 版如何签名。**",
        items: [
          "Mac 版：据[桌面打包说明](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md)，macOS DMG 既没有 Apple 开发者证书签名，也未经公证，需要在 Gatekeeper 中手动允许。请只从官方发布页下载。",
          "GitHub Actions：[README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) 推荐的方式在 GitHub 上运行，而不是你的电脑；本地 Ollama 模型适合桌面、本地或 Docker 部署。",
          "赞助商：README 还推广带推荐链接的赞助商模型网关；你可以自行选择提供商或使用 Ollama。",
          "替代方案：回测和研究流程可用 [Vibe-Trading](/zh/power-local-llm/vibe-trading-review)，股票研究工作台可用 [Vibe-Research](/zh/power-local-llm/vibe-research-review)。"
        ]
      },
      overview: {
        id: "what-is-daily-stock-analysis",
        title: "Daily Stock Analysis 是什么？",
        content: [
          "**系统把自选股的行情、新闻和技术指标结合起来，让模型生成决策参考式报告。** 项目列出的市场包括 A 股、港股、美股、日股、韩股、台股和澳股。",
          "网页或桌面工作台保存历史报告、持仓视图、方向回测和个股对话。推送支持 Telegram、Discord、Slack、邮件以及多种国内聊天工具。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**桌面版无需 Python；其他方式需要终端或 GitHub 账号。**"
        ],
        columns: [
          "项目",
          "获取方式"
        ],
        rows: [
          {
            "项目": "桌面版",
            "获取方式": "Windows 安装包或 ZIP，Apple 芯片与 Intel Mac 的 DMG"
          },
          {
            "项目": "Docker",
            "获取方式": "`docker-compose -f ./docker/docker-compose.yml up -d server`"
          },
          {
            "项目": "Python",
            "获取方式": "`pip install -r requirements.txt`，然后 `python main.py`"
          },
          {
            "项目": "下载",
            "获取方式": "[GitHub Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases)"
          },
          {
            "项目": "官网",
            "获取方式": "[dsa.zhulinsen.tech](https://dsa.zhulinsen.tech)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "官网未找到隐私政策页面"
          }
        ],
        note: "本文查看的版本为 3.37.0。发布页附有用于校验下载的 SHA256SUMS。升级前请按发布说明备份数据库。"
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "运行要求",
        content: [
          "**需要一个模型、一份自选股清单，推送还需要通知渠道。**"
        ],
        columns: [
          "条件",
          "来源说明"
        ],
        rows: [
          {
            "条件": "桌面版",
            "来源说明": "Windows 或 macOS"
          },
          {
            "条件": "源码运行",
            "来源说明": "Python 3.10 或更高"
          },
          {
            "条件": "模型",
            "来源说明": "提供方 API 密钥或本地 Ollama 服务器"
          },
          {
            "条件": "数据",
            "来源说明": "默认免费来源，可选需令牌的数据源"
          }
        ],
        note: "未给出内存或显存数字，取决于本地模型。"
      },
      setup: {
        id: "setup",
        title: "如何安装和设置 Daily Stock Analysis",
        content: [
          "**GitHub Actions 方式依据 [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme)，无需服务器。**"
        ],
        numberedItems: [
          "把[代码库](https://github.com/ZhuLinsen/daily_stock_analysis) Fork 到自己的 GitHub 账号。",
          "在 Settings、Secrets and variables、Actions 中添加至少一个模型密钥、一个通知渠道和 `STOCK_LIST`。",
          "在 Fork 中启用 Actions，手动运行一次「每日股票分析」工作流。",
          "本地运行可用 `pip install -r requirements.txt` 和 `python main.py`，或 `docker-compose -f ./docker/docker-compose.yml up -d server`。",
          "使用本地模型时设置 `LLM_CHANNELS=ollama`、`LLM_OLLAMA_BASE_URL=http://127.0.0.1:11434` 和 `LLM_OLLAMA_MODELS=qwen3:8b`。"
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        items: [
          "**晨间报告。** 设定交易日运行，在 Telegram 或邮件里查看决策看板。",
          "**追问。** 在代理对话中用内置策略模板询问某只股票。",
          "**试运行。** `python main.py --dry-run --no-market-review --no-notify` 运行但不发送消息。"
        ]
      },
      features: {
        id: "key-features",
        title: "功能",
        items: [
          "**报告。** 结论、评分、趋势、价位、风险和催化因素。",
          "**数据兜底。** 多个行情提供方自动切换。",
          "**智能体问股。** 用内置策略模板追问。",
          "**定时运行。** 交易日执行并推送。",
          "**持仓与告警。** 持仓视图、风险暴露和规则告警。",
          "**复盘。** 将过往方向判断与后续价格对照。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**使用 Ollama 时模型在本机运行，但行情、新闻和通知服务仍会收到请求。** 使用托管模型时，股票清单和报告素材会发给提供方。",
          "桌面版的网页界面默认只能从本机访问。指南建议在向网络开放前启用管理员认证。"
        ],
        callouts: [
          {
            type: "note",
            text: "网站上未找到隐私页面。请勿把 API 密钥和 Webhook 地址放进公开仓库。"
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**把 Ollama 地址填到 `OPENAI_BASE_URL`。** 配置指南称这会返回 404；应使用 Ollama 变量。",
          "**跳过配置检查。** `python main.py --doctor` 可离线检查设置。",
          "**未启用登录就把网页界面开放到网络。** 请先打开管理员认证。",
          "**升级前不备份。** 发布说明要求先备份数据库。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**想要研究摘要并会自行核对数据的个人投资者。**",
          "**喜欢可配置流程、愿意阅读指南的开发者。**",
          "**用桌面版或 Docker 搭配 Ollama 的本地模型用户。**"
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
            "应用": "[Vibe-Trading](/zh/power-local-llm/vibe-trading-review)",
            "价格 / 许可证": "免费，MIT；模型费用另计",
            "主要区别": "回测与研究团队，用 pip 或 Docker 安装"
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
            q: "Daily Stock Analysis 免费吗？",
            a: "软件为 MIT 许可证。模型调用和可选数据由各提供方收费。"
          },
          {
            q: "买卖价位是推荐吗？",
            a: "不是。它们是模型输出，项目声明不构成投资建议。"
          },
          {
            q: "需要服务器吗？",
            a: "不需要。可用桌面版、本地、Docker 或 GitHub Actions 运行。"
          },
          {
            q: "有英文资料吗？",
            a: "项目有英文官网和英文指南，很多内容先以中文撰写。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Daily Stock Analysis 是一个维护活跃的研究笔记自动化工具，本地模型用法有文档说明。请把每个评分和价位视为未经核实的模型输出，并在安装前决定能否接受未经 Apple 公证的应用。本文不构成投资建议，也不对任何结果作承诺。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Project website](https://dsa.zhulinsen.tech) — 产品介绍与示例声明，2026年12月25日阅读。",
          "[README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) — 功能、运行方式、赞助商与免责声明，2026年12月25日阅读。",
          "[LLM configuration guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/LLM_CONFIG_GUIDE_EN.md) — Ollama 与提供方配置，2026年12月25日阅读。",
          "[Desktop packaging guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md) — macOS 签名与监听设置，2026年12月25日阅读。",
          "[Full setup guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/full-guide_EN.md) — Docker 与认证，2026年12月25日阅读。",
          "[Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases) — 3.37.0 版本与文件，2026年12月25日阅读。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Vibe-Trading 评测](/zh/power-local-llm/vibe-trading-review) — 带回测的金融研究智能体。",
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
    title: "Daily Stock Analysis 리뷰: 관심 종목 AI 리포트 예약 전송",
    seoTitle: "Daily Stock Analysis 리뷰: AI 주식 리포트 전송",
    intro: "Daily Stock Analysis(DSA)는 관심 종목의 시장 데이터와 뉴스를 모아 언어 모델이 리포트를 작성해 보내 주는 MIT 라이선스 시스템으로, 자체 [프로젝트 웹사이트](https://dsa.zhulinsen.tech)가 있습니다. 이 글의 어떤 내용도 투자 조언이 아닙니다.",
    metaDescription: "Daily Stock Analysis는 관심 종목 AI 리포트를 Telegram, Discord, Slack, 메일로 보내는 무료 MIT 도구입니다. 설치, Ollama 지원, 대안을 정리했습니다.",
    twitterDescription: "Daily Stock Analysis는 관심 종목 AI 리포트를 Telegram, Discord, Slack, 메일로 보내는 무료 MIT 도구입니다. 설치, Ollama 지원, 대안을 정리했습니다.",
    audience: "관심 종목 리서치 노트를 자동화하려 하며 모델이 매긴 평가의 가치를 스스로 판단할 수 있는 독자.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "daily stock analysis 리뷰",
    targetKeywords: [
      "daily stock analysis 리뷰",
      "daily_stock_analysis ollama",
      "daily stock analysis 설치",
      "daily stock analysis docker",
      "zhulinsen dsa",
      "AI 주식 보고서 로컬 모델"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**README에 따르면 Daily Stock Analysis는 관심 종목의 AI 리포트를 예약해 Telegram, Discord, Slack, 메일로 보내며, GitHub Actions를 쓰면 서버 없이 약 5분 만에 실행할 수 있습니다.** MIT 라이선스의 무료 소프트웨어이며 로컬 Ollama 모델도 지원합니다. 리포트의 평가와 가격대는 모델의 출력이며 투자 조언이 아닙니다.",
    quickAnswerTop: {
      ko: {
        question: "Daily Stock Analysis는 로컬 모델을 쓸 수 있습니까?",
        answer: "그렇습니다. 설정 안내서는 API 키가 필요 없는 Ollama를 지원합니다. 시세와 뉴스는 계속 온라인 서비스에서 옵니다. GitHub Actions를 쓰면 자체 서버 없이 리포트를 예약 전송할 수도 있습니다.",
        bullets: [
          "Windows와 macOS용 데스크톱 다운로드가 있습니다.",
          "Python, Docker, GitHub Actions로도 실행합니다.",
          "소프트웨어는 무료이며 모델과 일부 데이터는 별도입니다."
        ],
        updatedDate: "2027-01-01"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "Daily Stock Analysis 설치 전에 확인할 것",
        anchor: "before-you-install"
      },
      {
        label: "Daily Stock Analysis란 무엇입니까",
        anchor: "what-is-daily-stock-analysis"
      },
      {
        label: "설치 경로",
        anchor: "get-it"
      },
      {
        label: "요구 사양",
        anchor: "requirements"
      },
      {
        label: "Daily Stock Analysis 설치와 설정 방법",
        anchor: "setup"
      },
      {
        label: "활용 예시",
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
        label: "흔한 실수",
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
            text: "Daily Stock Analysis는 선택한 종목의 시세와 뉴스를 주기적으로 AI 보고서로 정리하는 도구입니다."
          },
          {
            type: "plain-terms",
            text: "종목을 적으면 가격과 헤드라인을 모으고 언어 모델이 요약해 메신저나 메일로 보냅니다."
          }
        ],
        items: [
          "유지 관리: 3.37.0 버전은 2026년 12월 20일에 나왔고 커밋은 2027년 1월 1일까지 이어졌습니다.",
          "가격: MIT 소프트웨어는 무료이며 호스팅 모델과 토큰 방식 데이터는 제공자에게 냅니다.",
          "로컬 모델: Ollama가 문서화되어 있고 데이터 출처는 온라인입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "투자 조언이 아닙니다. 프로젝트 스스로 학습·연구용이며 손실에 책임지지 않는다고 밝힙니다. 직접 사용해 보지 않았으며, 웹사이트와 저장소 문서를 2027년 1월 1일에 확인해 작성했습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Daily Stock Analysis 설치 전에 확인할 것",
        content: "**어디서 실행되는지, 누가 데이터를 받는지, Mac 앱 서명 상태를 확인하십시오.**",
        items: [
          "Mac 다운로드: [데스크톱 패키징 안내](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md)에 따르면 macOS DMG는 Apple 개발자 인증서로 서명되지 않았고 공증도 없어 Gatekeeper에서 허용해야 합니다. 공식 릴리스에서만 받으세요.",
          "GitHub Actions: [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme)가 권장하는 방식은 내 컴퓨터가 아니라 GitHub에서 실행됩니다. 로컬 Ollama 모델은 데스크톱, 로컬, Docker 구성에 맞습니다.",
          "스폰서: README는 추천 링크가 붙은 스폰서 모델 게이트웨이도 소개합니다. 제공업체를 직접 고르거나 Ollama를 쓸 수 있습니다.",
          "대안: 백테스트와 리서치 흐름은 [Vibe-Trading](/ko/power-local-llm/vibe-trading-review), 주식 리서치 작업대는 [Vibe-Research](/ko/power-local-llm/vibe-research-review)가 있습니다."
        ]
      },
      overview: {
        id: "what-is-daily-stock-analysis",
        title: "Daily Stock Analysis란 무엇입니까",
        content: [
          "**관심 종목의 시세, 뉴스, 기술 지표를 묶어 모델이 판단 참고용 보고서를 만듭니다.** 중국, 홍콩, 미국, 일본, 한국, 대만, 호주 시장 등이 안내되어 있습니다.",
          "웹 또는 데스크톱 화면에서 지난 보고서, 보유 현황, 방향 검증, 종목별 대화를 다룹니다. Telegram, Discord, Slack, 메일과 여러 중국 메신저로 전달할 수 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 경로",
        content: [
          "**데스크톱 다운로드는 Python이 필요 없고, 다른 방법은 터미널이나 GitHub 계정이 필요합니다.**"
        ],
        columns: [
          "항목",
          "받는 방법"
        ],
        rows: [
          {
            "항목": "데스크톱",
            "받는 방법": "Windows 설치 파일 또는 ZIP, Apple 실리콘과 Intel Mac용 DMG"
          },
          {
            "항목": "Docker",
            "받는 방법": "`docker-compose -f ./docker/docker-compose.yml up -d server`"
          },
          {
            "항목": "Python",
            "받는 방법": "`pip install -r requirements.txt` 후 `python main.py`"
          },
          {
            "항목": "다운로드",
            "받는 방법": "[GitHub Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases)"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[dsa.zhulinsen.tech](https://dsa.zhulinsen.tech)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/ZhuLinsen/daily_stock_analysis](https://github.com/ZhuLinsen/daily_stock_analysis)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "웹사이트에서 처리방침 페이지를 찾지 못했습니다"
          }
        ],
        note: "확인한 버전은 3.37.0입니다. 릴리스에는 다운로드 검증용 SHA256SUMS 파일이 있습니다. 업데이트 전에 릴리스 노트대로 데이터베이스를 백업하십시오."
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사양",
        content: [
          "**모델과 관심 종목 목록이 필요하고, 전달받으려면 알림 채널이 필요합니다.**"
        ],
        columns: [
          "조건",
          "출처의 설명"
        ],
        rows: [
          {
            "조건": "데스크톱",
            "출처의 설명": "Windows 또는 macOS"
          },
          {
            "조건": "소스 설치",
            "출처의 설명": "Python 3.10 이상"
          },
          {
            "조건": "모델",
            "출처의 설명": "제공자의 API 키 또는 로컬 Ollama 서버"
          },
          {
            "조건": "데이터",
            "출처의 설명": "기본은 무료 출처, 토큰 방식 피드는 선택"
          }
        ],
        note: "RAM이나 VRAM 수치는 없으며 로컬 모델에 달려 있습니다."
      },
      setup: {
        id: "setup",
        title: "Daily Stock Analysis 설치와 설정 방법",
        content: [
          "**GitHub Actions 방식은 [README](https://github.com/ZhuLinsen/daily_stock_analysis#readme)를 따르며 서버가 필요 없습니다.**"
        ],
        numberedItems: [
          "[저장소](https://github.com/ZhuLinsen/daily_stock_analysis)를 자신의 GitHub 계정으로 포크합니다.",
          "Settings, Secrets and variables, Actions에서 모델 키, 알림 채널, `STOCK_LIST`를 하나 이상씩 등록합니다.",
          "포크에서 Actions를 켜고 「每日股票分析」(일일 주식 분석) 워크플로를 한 번 수동 실행합니다.",
          "로컬에서는 `pip install -r requirements.txt` 후 `python main.py`, 또는 `docker-compose -f ./docker/docker-compose.yml up -d server`를 사용합니다.",
          "로컬 모델은 `LLM_CHANNELS=ollama`, `LLM_OLLAMA_BASE_URL=http://127.0.0.1:11434`, `LLM_OLLAMA_MODELS=qwen3:8b`를 설정합니다."
        ]
      },
      usage: {
        id: "usage",
        title: "활용 예시",
        items: [
          "**아침 리포트.** 거래일 실행을 예약하고 의사결정 대시보드를 Telegram이나 메일로 확인합니다.",
          "**추가 질문.** 에이전트 채팅에서 내장 전략 템플릿으로 종목을 물어봅니다.",
          "**시험 실행.** `python main.py --dry-run --no-market-review --no-notify`는 메시지를 보내지 않고 실행합니다."
        ]
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        items: [
          "**보고서.** 요약, 평가, 추세, 가격대, 위험, 재료.",
          "**데이터 대체.** 여러 시세 제공자를 자동 전환합니다.",
          "**에이전트 대화.** 내장 전략 템플릿으로 추가 질문합니다.",
          "**예약 실행.** 거래일에 실행해 전달합니다.",
          "**보유와 알림.** 보유 현황, 비중, 규칙 기반 알림.",
          "**검토.** 과거 방향 판단을 이후 가격과 비교합니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**Ollama를 쓰면 모델은 내 컴퓨터에서 돌지만 시세, 뉴스, 알림 서비스에는 요청이 갑니다.** 호스팅 모델이면 종목 목록과 보고서 자료가 제공자에게 전송됩니다.",
          "데스크톱 앱의 웹 화면은 기본적으로 내 컴퓨터에서만 접속됩니다. 네트워크에 열기 전에 관리자 인증을 켜라고 안내합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "웹사이트에서 개인정보 처리 페이지를 찾지 못했습니다. API 키와 웹훅 주소를 공개 저장소에 두지 마세요."
          }
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**Ollama 주소를 `OPENAI_BASE_URL`에 넣기.** 설정 안내에 따르면 404가 납니다. Ollama 변수를 쓰세요.",
          "**설정 점검 건너뛰기.** `python main.py --doctor`로 오프라인에서 확인할 수 있습니다.",
          "**로그인 없이 웹 화면을 네트워크에 열기.** 먼저 관리자 인증을 켜세요.",
          "**백업 없이 업그레이드하기.** 릴리스 노트는 먼저 데이터베이스를 백업하라고 합니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합합니다",
        items: [
          "**요약이 필요하고 원자료를 직접 확인할 개인 투자자.**",
          "**설정 가능한 흐름을 좋아하고 안내서를 읽는 개발자.**",
          "**데스크톱 앱이나 Docker와 Ollama를 쓰는 로컬 모델 사용자.**"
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
            "앱": "[Vibe-Trading](/ko/power-local-llm/vibe-trading-review)",
            "가격 / 라이선스": "무료, MIT, 모델 비용 별도",
            "주요 차이": "백테스트와 리서치 팀, pip 또는 Docker 설치"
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
            q: "Daily Stock Analysis는 무료입니까?",
            a: "소프트웨어는 MIT 라이선스입니다. 모델 사용과 선택 데이터는 제공자가 청구합니다."
          },
          {
            q: "매수·매도 가격대는 추천입니까?",
            a: "아닙니다. 모델 출력이며 프로젝트도 투자 자문이 아니라고 밝힙니다."
          },
          {
            q: "서버가 필요합니까?",
            a: "아닙니다. 데스크톱 앱, 로컬, Docker, GitHub Actions로 실행합니다."
          },
          {
            q: "영어 자료가 있습니까?",
            a: "영어 웹사이트와 영어 안내서가 있으며 많은 자료는 중국어가 먼저입니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Daily Stock Analysis는 리서치 노트를 자동화하는, 활발히 관리되는 도구이며 로컬 모델 사용이 문서화되어 있습니다. 모든 평가와 가격대는 검증되지 않은 모델 출력으로 다루고, Apple 공증이 없는 앱을 받아들일지 설치 전에 결정하십시오. 투자 자문이 아니며 이 리뷰는 어떤 결과도 약속하지 않습니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Project website](https://dsa.zhulinsen.tech) — 제품 설명과 예시 고지, 2026년 12월 25일 확인.",
          "[README](https://github.com/ZhuLinsen/daily_stock_analysis#readme) — 기능, 실행 방식, 후원사, 면책 조항, 2026년 12월 25일 확인.",
          "[LLM configuration guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/LLM_CONFIG_GUIDE_EN.md) — Ollama와 제공자 설정, 2026년 12월 25일 확인.",
          "[Desktop packaging guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/desktop-package.md) — macOS 서명과 네트워크 설정, 2026년 12월 25일 확인.",
          "[Full setup guide](https://github.com/ZhuLinsen/daily_stock_analysis/blob/main/docs/full-guide_EN.md) — Docker와 인증, 2026년 12월 25일 확인.",
          "[Releases](https://github.com/ZhuLinsen/daily_stock_analysis/releases) — 3.37.0 버전과 파일, 2026년 12월 25일 확인."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Vibe-Trading 리뷰](/ko/power-local-llm/vibe-trading-review) — 백테스트를 갖춘 금융 리서치 에이전트.",
          "[Vibe-Research 리뷰](/ko/power-local-llm/vibe-research-review) — 로컬 주식 리서치 작업대.",
          "[BankMCP 리뷰](/ko/power-local-llm/bankmcp-review) — AI 어시스턴트용 은행 계좌 접근.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다."
        ]
      }
    }
  }
}
