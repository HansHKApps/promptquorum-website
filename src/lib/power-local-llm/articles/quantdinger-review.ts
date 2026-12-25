// QuantDinger Review
// Slug: quantdinger-review
// Sources read 2026-12-25 (no hands-on testing): see docs/name-search-facts/quantdinger.md
// No pictures (owner rule 2026-12-25). No amounts of money are stated, so no currency localisation applies.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://github.com/OpenByteInc/QuantDinger",
    "nugget": {
      "angle": "The AI Trade Filter Fails Open",
      "fact": "The example environment file says that if neither JEV nor the configured LLM is available, new entries are allowed and the outcome is logged.",
      "sourceUrl": "https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example",
      "readDate": "2026-12-25"
    },
    "title": "QuantDinger Review: The AI Trade Filter Fails Open",
    "seoTitle": "QuantDinger Review: The AI Trade Filter Fails Open",
    "intro": "QuantDinger is an open-source trading platform with AI research, Python strategies, backtesting and live execution, run through Docker. This review is based on the [README](https://github.com/OpenByteInc/QuantDinger), configuration file and release notes, checked on 25 December 2026; PromptQuorum has not installed, traded with or tested it. Nothing here is investment advice.",
    "metaDescription": "QuantDinger is a self-hosted AI trading platform with live exchange links. Its optional AI entry filter lets trades through when no model is available.",
    "twitterDescription": "QuantDinger review: a self-hosted AI trading platform. If no model is reachable, the optional AI entry filter allows the trade.",
    "audience": "Traders and Python strategy authors who want to run research, backtests and live orders on their own machine and accept the risk of losing money.",
    "readTime": "7 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "quantdinger ai trading",
    "targetKeywords": [
      "quantdinger ai trading",
      "quantdinger review",
      "openbyteinc quantdinger",
      "quantdinger ollama",
      "self-hosted ai trading platform"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QuantDinger is a self-hosted platform from Open Byte Inc. for AI-assisted market research, Python strategies, backtests and live orders.** **Its optional AI filter for new entries does not block trades when no model is available, so it is not a safety net on its own.** The README says rule-based risk checks still apply.",
    "quickAnswerTop": {
      "en": {
        "question": "Can QuantDinger use a local model?",
        "answer": "Yes. The example environment file shows `LLM_PROVIDER=custom` with an Ollama address. The default provider in that file is OpenRouter, a hosted service.",
        "bullets": [
          "Version 7.2.2, released 25 December 2026.",
          "Apache 2.0 licence.",
          "Needs Docker with Compose.",
          "A hosted version and paid services also exist."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install QuantDinger",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is QuantDinger?",
        "anchor": "what-is-quantdinger"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Stated by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and Open Questions",
        "anchor": "limits"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Related Reading",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "QuantDinger is a trading workbench you host yourself, with AI research, strategy code, backtests and broker connections."
          },
          {
            "type": "plain-terms",
            "text": "You write or copy strategies, test them on past data, and can let them place real orders through your exchange or broker account."
          }
        ],
        "items": [
          "Maintenance: version 7.2.2 and the latest commits are dated 25 December 2026, so no stale-project warning applies.",
          "Venues: Binance, OKX, Bitget, Bybit, Gate and HTX, plus IBKR, Alpaca, Tiger, Webull and Forthright.",
          "Access: web, mobile web, Android APK, API, MCP server and command line.",
          "Practice mode: signal-only virtual accounts that send no orders."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Trading can lose some or all of your money. PromptQuorum gives no financial advice and measured no results."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install QuantDinger",
        "content": "**Know what happens when the AI is offline before you enable live orders.**",
        "items": [
          "What the feature list does not stress: the [example environment file](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example) says entries are allowed, and logged, when neither the JEV service nor your configured model is available.",
          "Extra cost or risk: the default model provider is hosted, and JEV is a separate external service that needs its own key. The maker may earn a referral commission on exchange sign-up links.",
          "Known limit: the maker's own [preprint](https://doi.org/10.5281/zenodo.25245206) reports 146 of 224 directional calls correct (65.18%), above a single majority baseline (59.38%) but below per-market baselines (70.54%), both computed after the outcomes were known.",
          "Alternatives: [Vibe-Trading](/power-local-llm/vibe-trading-review) or [TradingAgents](/power-local-llm/tradingagents-review) if you want research without a full trading server.",
          "What this page adds: the filter behaviour, data flow and install effort in one place."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not tested QuantDinger."
      },
      "overview": {
        "id": "what-is-quantdinger",
        "title": "What Is QuantDinger?",
        "content": [
          "**QuantDinger calls itself an AI Trading OS for independent traders, strategy authors and small teams.** It keeps market data, strategy code, broker credentials and deployment under your control when you host it.",
          "It offers research chat over fundamentals, filings and news, Python indicators, a strategy interface, server-side backtests, parameter search, a factor lab and a community strategy library."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The source code is free; choose a launcher, script, source build or the hosted app.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows / macOS launcher",
            "How to get it": "[QuantDinger-Launcher.zip](https://quantdinger.com/assets/launcher/QuantDinger-Launcher.zip) (`QuantDinger-Start.bat` / `.command`)"
          },
          {
            "Option": "Linux / macOS script",
            "How to get it": "`curl -fsSL https://raw.githubusercontent.com/OpenByteInc/QuantDinger/main/install.sh | bash`"
          },
          {
            "Option": "From source",
            "How to get it": "`python scripts/bootstrap_env.py`, `docker compose up -d --build`"
          },
          {
            "Option": "Hosted",
            "How to get it": "[ai.quantdinger.com](https://ai.quantdinger.com)"
          },
          {
            "Option": "Website",
            "How to get it": "[quantdinger.com](https://quantdinger.com)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/OpenByteInc/QuantDinger)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "None found on the website or in the repository"
          }
        ],
        "note": "All self-hosted routes need Docker with Compose v2. The web client opens at `http://127.0.0.1:8888`."
      },
      "features": {
        "id": "key-features",
        "title": "Features Stated by the Sources",
        "content": [
          "**These are the maker's stated features; none was tested here.**"
        ],
        "items": [
          "**Research.** Multi-provider AI analysis with fundamentals, filings and news.",
          "**Strategies.** Python indicators, Strategy API V2, backtests and parameter evolution.",
          "**Signal-only accounts.** Virtual orders with a fixed 0.05% fee and 0.05% slippage.",
          "**Safeguards.** The README says deterministic risk checks stay in charge and exits bypass the AI filter."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Self-hosting keeps credentials and strategy code on your server, but model calls and orders leave it.** Prompts go to the model provider you set, orders go to your exchange or broker, and market data comes from outside sources.",
          "Deployment registration with a domain and email is described as voluntary. The source build pulls its default Python base image from the third-party mirror `docker.1ms.run`, pinned by digest; you can point it elsewhere."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No privacy policy was found, and PromptQuorum has not inspected network traffic or the code for data collection."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Python strategy authors** who want backtests and execution in one place.",
          "**Self-hosters** comfortable with Docker, API keys and server security.",
          "**Cautious testers** who start with signal-only accounts."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and Open Questions",
        "items": [
          "**No performance promise.** The maker says backtests and AI output do not guarantee results.",
          "**Legal duties.** Licensing, tax and exchange terms in your country are your responsibility.",
          "**Exchange keys.** Live use means storing keys on your server; restrict their permissions.",
          "**Branding.** The licence does not grant the QuantDinger name or logo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Vibe-Trading](/power-local-llm/vibe-trading-review)",
            "Platforms": "macOS / Windows / Linux / self-hosted",
            "License": "MIT",
            "Key difference": "A finance research agent with backtests, research teams and paper portfolios"
          },
          {
            "App": "[daily_stock_analysis](/power-local-llm/daily-stock-analysis-review)",
            "Platforms": "macOS / Windows / Linux / self-hosted",
            "License": "MIT",
            "Key difference": "Scheduled language-model reports on a stock watchlist"
          },
          {
            "App": "[TradingAgents](/power-local-llm/tradingagents-review)",
            "Platforms": "macOS / Linux",
            "License": "Apache-2.0",
            "Key difference": "A terminal research agent that cites its sources"
          }
        ],
        "note": "Check each project's page for current details; none was compared by test. TradingAgents' deeper data needs a Tauric API key."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is QuantDinger free?",
            "a": "The source code is Apache 2.0. Hosted plans, professional services and your model or market providers can cost money."
          },
          {
            "q": "Does it trade without real money?",
            "a": "Yes, signal-only virtual accounts turn notification signals into internal virtual orders and never connect to a broker."
          },
          {
            "q": "Is this financial advice?",
            "a": "No. Neither the project nor this page gives investment advice."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "QuantDinger is for technically confident traders who want one self-hosted stack and will set their own limits. Start with signal-only accounts, restrict API keys and decide whether entries should continue when the AI is unreachable. If you only want research, a smaller agent is less to run."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[QuantDinger README](https://github.com/OpenByteInc/QuantDinger#readme) — features, venues, install routes and notices",
          "[.env.example](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example) — model providers and the AI filter comment",
          "[Release v7.2.2](https://github.com/OpenByteInc/QuantDinger/releases/tag/v7.2.2) — version and date",
          "[Live trading safety guide](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/trading/LIVE_TRADING_SAFETY.md) — scope of safety checks",
          "[Maker preprint (Zenodo)](https://doi.org/10.5281/zenodo.25245206) — the maker's own accuracy study"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Vibe-Trading](/power-local-llm/vibe-trading-review) — A finance research agent with backtests, research teams and paper portfolios.",
          "[daily_stock_analysis](/power-local-llm/daily-stock-analysis-review) — Scheduled language-model reports on a stock watchlist.",
          "[TradingAgents](/power-local-llm/tradingagents-review) — A terminal research agent that cites its sources.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "QuantDinger Review: The AI Trade Filter Fails Open",
      "description": "QuantDinger is a self-hosted AI trading platform with live exchange links. Its optional AI entry filter lets trades through when no model is available.",
      "url": "https://www.promptquorum.com/power-local-llm/quantdinger-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Advanced",
      "proficiencyLevel": "Advanced",
      "about": [
        {
          "@type": "Thing",
          "name": "QuantDinger"
        },
        {
          "@type": "Thing",
          "name": "Algorithmic trading platform"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/quantdinger-review"
      },
      "author": authorRef()
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "QuantDinger Review",
          "item": "https://www.promptquorum.com/power-local-llm/quantdinger-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "QuantDinger Review: Der KI-Handelsfilter lässt durch",
    "seoTitle": "QuantDinger Review: Der KI-Handelsfilter lässt durch",
    "intro": "QuantDinger ist eine Open-Source-Handelsplattform mit KI-Analyse, Python-Strategien, Backtests und Live-Ausführung, betrieben über Docker. Diese Review stützt sich auf die [README](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/README_DE.md), die Konfigurationsdatei und die Versionshinweise, geprüft am 25. Dezember 2026. PromptQuorum hat das Programm weder installiert noch damit gehandelt oder es getestet. Nichts hier ist Anlageberatung.",
    "metaDescription": "QuantDinger ist eine selbst gehostete KI-Handelsplattform mit Börsenanbindung. Ist kein Modell erreichbar, lässt der optionale KI-Filter Einstiege durch.",
    "twitterDescription": "QuantDinger Review: selbst gehostete KI-Handelsplattform. Ohne erreichbares Modell lässt der optionale KI-Einstiegsfilter den Trade zu.",
    "audience": "Für Trader und Python-Strategieautoren, die Analyse, Backtests und echte Orders auf eigener Hardware betreiben wollen und das Verlustrisiko tragen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "quantdinger ki trading",
    "targetKeywords": [
      "quantdinger ki trading",
      "quantdinger review",
      "openbyteinc quantdinger",
      "quantdinger ollama",
      "selbst gehostete ki handelsplattform"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QuantDinger ist eine selbst gehostete Plattform von Open Byte Inc. für KI-gestützte Marktanalyse, Python-Strategien, Backtests und echte Orders.** **Der optionale KI-Filter für neue Einstiege blockiert keine Trades, wenn kein Modell verfügbar ist; als alleinige Absicherung taugt er also nicht.** Laut README gelten regelbasierte Risikoprüfungen weiterhin.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann QuantDinger ein lokales Modell nutzen?",
        "answer": "Ja. Die Beispiel-Umgebungsdatei zeigt `LLM_PROVIDER=custom` mit einer Ollama-Adresse. Voreingestellt ist dort OpenRouter, ein gehosteter Dienst.",
        "bullets": [
          "Version 7.2.2, erschienen am 25. Dezember 2026.",
          "Apache-2.0-Lizenz.",
          "Benötigt Docker mit Compose.",
          "Außerdem gibt es eine gehostete Version und kostenpflichtige Dienste."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von QuantDinger",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist QuantDinger?",
        "anchor": "what-is-quantdinger"
      },
      {
        "label": "Bezug und Installation",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und offene Fragen",
        "anchor": "limits"
      },
      {
        "label": "Konkurrenz und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
        "anchor": "faq"
      },
      {
        "label": "Fazit",
        "anchor": "verdict"
      },
      {
        "label": "Quellen",
        "anchor": "sources"
      },
      {
        "label": "Weiterlesen",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "QuantDinger ist eine selbst gehostete Handelswerkbank mit KI-Analyse, Strategiecode, Backtests und Broker-Anbindungen."
          },
          {
            "type": "plain-terms",
            "text": "Sie schreiben oder kopieren Strategien, prüfen sie an Vergangenheitsdaten und können sie echte Orders über Ihr Börsen- oder Brokerkonto ausführen lassen."
          }
        ],
        "items": [
          "Pflege: Version 7.2.2 und die letzten Commits stammen vom 25. Dezember 2026; eine Inaktivitätswarnung ist nicht nötig.",
          "Handelsplätze: Binance, OKX, Bitget, Bybit, Gate und HTX sowie IBKR, Alpaca, Tiger, Webull und Forthright.",
          "Zugriff: Web, mobiles Web, Android-APK, API, MCP-Server und Kommandozeile.",
          "Übungsmodus: reine Signalkonten, die keine Orders senden."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Beim Handel kann Ihr Geld teilweise oder ganz verloren gehen. PromptQuorum gibt keine Finanzberatung und hat keine Ergebnisse gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von QuantDinger",
        "content": "**Klären Sie vor echten Orders, was bei ausgefallener KI geschieht.**",
        "items": [
          "Was die Funktionsliste nicht betont: Laut [Beispiel-Umgebungsdatei](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example) werden Einstiege zugelassen und protokolliert, wenn weder der Dienst JEV noch Ihr eingestelltes Modell verfügbar ist.",
          "Zusatzkosten oder Risiko: Der voreingestellte Modellanbieter ist gehostet, und JEV ist ein externer Dienst mit eigenem Schlüssel. Der Hersteller kann an Börsen-Empfehlungslinks eine Provision verdienen.",
          "Bekannte Grenze: Laut dem [Preprint](https://doi.org/10.5281/zenodo.25245206) des Herstellers waren 146 von 224 Richtungsprognosen korrekt (65,18 %), mehr als eine gemeinsame Mehrheits-Baseline (59,38 %), aber weniger als marktspezifische Baselines (70,54 %), beide erst nach Kenntnis der Ergebnisse berechnet.",
          "Alternativen: [Vibe-Trading](/de/power-local-llm/vibe-trading-review) oder [TradingAgents](/de/power-local-llm/tradingagents-review), wenn Sie Analyse ohne eigenen Handelsserver wollen.",
          "Was diese Seite ergänzt: Filterverhalten, Datenfluss und Installationsaufwand an einem Ort."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat QuantDinger nicht getestet."
      },
      "overview": {
        "id": "what-is-quantdinger",
        "title": "Was ist QuantDinger?",
        "content": [
          "**QuantDinger nennt sich ein AI Trading OS für unabhängige Trader, Strategieautoren und kleine Teams.** Beim Selbsthosten bleiben Marktdaten, Strategiecode, Broker-Zugangsdaten und Betrieb unter Ihrer Kontrolle.",
          "Geboten werden Analyse-Chat zu Fundamentaldaten, Pflichtmitteilungen und Nachrichten, Python-Indikatoren, eine Strategie-Schnittstelle, serverseitige Backtests, Parametersuche, ein Faktor-Labor und eine Community-Bibliothek."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**Der Quellcode ist kostenlos; wählen Sie Launcher, Skript, eigenen Build oder die gehostete App.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Launcher für Windows / macOS",
            "So bekommen Sie es": "[QuantDinger-Launcher.zip](https://quantdinger.com/assets/launcher/QuantDinger-Launcher.zip) (`QuantDinger-Start.bat` / `.command`)"
          },
          {
            "Option": "Skript für Linux / macOS",
            "So bekommen Sie es": "`curl -fsSL https://raw.githubusercontent.com/OpenByteInc/QuantDinger/main/install.sh | bash`"
          },
          {
            "Option": "Aus dem Quellcode",
            "So bekommen Sie es": "`python scripts/bootstrap_env.py`, `docker compose up -d --build`"
          },
          {
            "Option": "Gehostet",
            "So bekommen Sie es": "[ai.quantdinger.com](https://ai.quantdinger.com)"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[quantdinger.com](https://quantdinger.com)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/README_DE.md)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "Weder auf der Website noch im Repository gefunden"
          }
        ],
        "note": "Alle selbst gehosteten Wege brauchen Docker mit Compose v2. Die Weboberfläche läuft unter `http://127.0.0.1:8888`."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Dies sind Angaben des Herstellers; nichts davon wurde hier getestet.**"
        ],
        "items": [
          "**Analyse.** KI-Auswertung mit mehreren Anbietern zu Fundamentaldaten, Pflichtmitteilungen und Nachrichten.",
          "**Strategien.** Python-Indikatoren, Strategy API V2, Backtests und Parameteroptimierung.",
          "**Signalkonten.** Virtuelle Orders mit fester Gebühr von 0,05 % und 0,05 % Slippage.",
          "**Schutzmechanismen.** Laut README bleiben deterministische Risikoprüfungen maßgeblich, und Ausstiege umgehen den KI-Filter."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Selbsthosting hält Zugangsdaten und Code auf Ihrem Server, Modellaufrufe und Orders verlassen ihn jedoch.** Prompts gehen an Ihren Modellanbieter, Orders an Börse oder Broker, und Marktdaten kommen von außen.",
          "Die Registrierung einer Installation mit Domain und E-Mail wird als freiwillig beschrieben. Der Eigenbau lädt sein voreingestelltes Python-Basisimage vom Drittanbieter-Spiegel `docker.1ms.run`, per Digest fixiert; Sie können die Quelle ändern."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Es wurde keine Datenschutzerklärung gefunden; PromptQuorum hat weder Netzwerkverkehr noch Code auf Datensammlung untersucht."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Python-Strategieautoren**, die Backtests und Ausführung an einem Ort wollen.",
          "**Selbst-Hoster**, die mit Docker, API-Schlüsseln und Serversicherheit vertraut sind.",
          "**Vorsichtige Einsteiger**, die mit reinen Signalkonten beginnen."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und offene Fragen",
        "items": [
          "**Keine Erfolgszusage.** Laut Hersteller garantieren Backtests und KI-Ausgaben keine Ergebnisse.",
          "**Rechtliche Pflichten.** Zulassung, Steuern und Börsenbedingungen in Ihrem Land sind Ihre Sache.",
          "**Börsenschlüssel.** Für den Live-Betrieb liegen Schlüssel auf Ihrem Server; begrenzen Sie deren Rechte.",
          "**Marke.** Die Lizenz gewährt nicht den Namen oder das Logo QuantDinger."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenz und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Vibe-Trading](/de/power-local-llm/vibe-trading-review)",
            "Plattformen": "macOS / Windows / Linux / selbst gehostet",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Ein Finanz-Rechercheagent mit Backtests, Analystenteams und Musterdepots"
          },
          {
            "App": "[daily_stock_analysis](/de/power-local-llm/daily-stock-analysis-review)",
            "Plattformen": "macOS / Windows / Linux / selbst gehostet",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Zeitgesteuerte Sprachmodell-Berichte zu einer Aktien-Watchlist"
          },
          {
            "App": "[TradingAgents](/de/power-local-llm/tradingagents-review)",
            "Plattformen": "macOS / Linux",
            "Lizenz": "Apache-2.0",
            "Wichtigster Unterschied": "Ein Rechercheagent im Terminal, der seine Quellen nennt"
          }
        ],
        "note": "Details stehen auf den Seiten der Projekte; verglichen wurde nicht per Test. Die tieferen Daten von TradingAgents benötigen einen Tauric-API-Schlüssel."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist QuantDinger kostenlos?",
            "a": "Der Quellcode steht unter Apache 2.0. Gehostete Tarife, Dienstleistungen sowie Modell- oder Marktdatenanbieter können Geld kosten."
          },
          {
            "q": "Funktioniert es ohne echtes Geld?",
            "a": "Ja. Reine Signalkonten machen aus Hinweissignalen interne virtuelle Orders und verbinden sich nie mit einem Broker."
          },
          {
            "q": "Ist das eine Finanzberatung?",
            "a": "Nein. Weder das Projekt noch diese Seite gibt Anlageberatung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "QuantDinger richtet sich an technisch versierte Trader, die einen eigenen Gesamtstack wollen und ihre Grenzen selbst setzen. Beginnen Sie mit Signalkonten, beschränken Sie API-Schlüssel und entscheiden Sie, ob Einstiege bei nicht erreichbarer KI weiterlaufen sollen. Wer nur recherchieren will, betreibt mit einem kleineren Agenten weniger."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[QuantDinger README](https://github.com/OpenByteInc/QuantDinger#readme) — Funktionen, Handelsplätze, Installationswege und Hinweise",
          "[.env.example](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example) — Modellanbieter und Kommentar zum KI-Filter",
          "[Release v7.2.2](https://github.com/OpenByteInc/QuantDinger/releases/tag/v7.2.2) — Version und Datum",
          "[Live trading safety guide](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/trading/LIVE_TRADING_SAFETY.md) — Umfang der Schutzprüfungen",
          "[Maker preprint (Zenodo)](https://doi.org/10.5281/zenodo.25245206) — eigene Trefferquoten-Studie des Herstellers"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Vibe-Trading](/de/power-local-llm/vibe-trading-review) — Ein Finanz-Rechercheagent mit Backtests, Analystenteams und Musterdepots.",
          "[daily_stock_analysis](/de/power-local-llm/daily-stock-analysis-review) — Zeitgesteuerte Sprachmodell-Berichte zu einer Aktien-Watchlist.",
          "[TradingAgents](/de/power-local-llm/tradingagents-review) — Ein Rechercheagent im Terminal, der seine Quellen nennt.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der komplette Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "QuantDinger : le filtre IA laisse passer les ordres",
    "seoTitle": "QuantDinger : le filtre IA laisse passer les ordres",
    "intro": "QuantDinger est une plateforme de trading open source avec analyse par IA, stratégies Python, backtests et exécution réelle, lancée via Docker. Cet avis s'appuie sur le [README](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/README_FR.md), le fichier de configuration et les notes de version, consultés le 25 décembre 2026. PromptQuorum ne l'a ni installée, ni utilisée pour trader, ni testée. Rien ici n'est un conseil en investissement.",
    "metaDescription": "QuantDinger est une plateforme de trading avec IA à héberger, reliée aux bourses. Sans modèle disponible, son filtre IA optionnel laisse passer l'ordre.",
    "twitterDescription": "Avis sur QuantDinger : plateforme de trading IA auto-hébergée. Sans modèle joignable, le filtre IA facultatif autorise l'entrée.",
    "audience": "Pour les traders et auteurs de stratégies Python qui veulent analyse, backtests et ordres réels sur leur machine et acceptent le risque de perte.",
    "readTime": "7 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "quantdinger trading ia",
    "targetKeywords": [
      "quantdinger trading ia",
      "quantdinger avis",
      "openbyteinc quantdinger",
      "quantdinger ollama",
      "plateforme de trading ia auto-hébergée"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QuantDinger est une plateforme auto-hébergée d'Open Byte Inc. pour l'analyse de marché assistée par IA, les stratégies Python, les backtests et les ordres réels.** **Son filtre IA facultatif pour les nouvelles entrées ne bloque pas les transactions quand aucun modèle n'est disponible : il ne suffit donc pas comme filet de sécurité.** Selon le README, les contrôles de risque à règles restent actifs.",
    "quickAnswerTop": {
      "fr": {
        "question": "QuantDinger peut-il utiliser un modèle local ?",
        "answer": "Oui. Le fichier d'environnement d'exemple montre `LLM_PROVIDER=custom` avec une adresse Ollama. Le fournisseur par défaut y est OpenRouter, un service hébergé.",
        "bullets": [
          "Version 7.2.2, publiée le 25 décembre 2026.",
          "Licence Apache 2.0.",
          "Demande Docker avec Compose.",
          "Une version hébergée et des services payants existent aussi."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d'installer QuantDinger",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que QuantDinger ?",
        "anchor": "what-is-quantdinger"
      },
      {
        "label": "Où le trouver",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions annoncées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et questions ouvertes",
        "anchor": "limits"
      },
      {
        "label": "Concurrents et alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "À lire aussi",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "QuantDinger est un atelier de trading à héberger soi-même, avec analyse IA, code de stratégie, backtests et connexions aux courtiers."
          },
          {
            "type": "plain-terms",
            "text": "Vous écrivez ou copiez des stratégies, les testez sur l'historique et pouvez les laisser passer de vrais ordres via votre compte de bourse ou de courtier."
          }
        ],
        "items": [
          "Entretien : la version 7.2.2 et les derniers commits datent du 25 décembre 2026 ; aucune alerte de projet inactif.",
          "Places : Binance, OKX, Bitget, Bybit, Gate et HTX, plus IBKR, Alpaca, Tiger, Webull et Forthright.",
          "Accès : web, web mobile, APK Android, API, serveur MCP et ligne de commande.",
          "Entraînement : des comptes virtuels à signaux qui n’envoient aucun ordre."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Le trading peut faire perdre tout ou partie de votre argent. PromptQuorum ne donne aucun conseil financier et n'a mesuré aucun résultat."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer QuantDinger",
        "content": "**Sachez ce qui se passe quand l'IA est indisponible avant d'activer les ordres réels.**",
        "items": [
          "Ce que la liste des fonctions ne met pas en avant : selon le [fichier d'environnement d'exemple](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example), les entrées sont autorisées et journalisées quand ni le service JEV ni votre modèle configuré n'est disponible.",
          "Coût ou risque supplémentaire : le fournisseur de modèle par défaut est hébergé, et JEV est un service externe avec sa propre clé. L'éditeur peut toucher une commission sur les liens de parrainage des bourses.",
          "Limite connue : la [prépublication](https://doi.org/10.5281/zenodo.25245206) de l'éditeur indique 146 prévisions de direction justes sur 224 (65,18 %), au-dessus d'une base majoritaire unique (59,38 %) mais sous des bases par marché (70,54 %), toutes deux calculées après les résultats.",
          "Alternatives : [Vibe-Trading](/fr/power-local-llm/vibe-trading-review) ou [TradingAgents](/fr/power-local-llm/tradingagents-review) si vous voulez analyser sans serveur de trading complet.",
          "L'apport de cette page : comportement du filtre, flux de données et effort d'installation au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n'a pas testé QuantDinger."
      },
      "overview": {
        "id": "what-is-quantdinger",
        "title": "Qu'est-ce que QuantDinger ?",
        "content": [
          "**QuantDinger se présente comme un « AI Trading OS » pour traders indépendants, auteurs de stratégies et petites équipes.** En auto-hébergement, données de marché, code, identifiants de courtier et déploiement restent sous votre contrôle.",
          "Il propose un chat d'analyse sur les fondamentaux, les publications réglementaires et l'actualité, des indicateurs Python, une interface de stratégies, des backtests côté serveur, la recherche de paramètres, un laboratoire de facteurs et une bibliothèque communautaire."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où le trouver",
        "content": [
          "**Le code est gratuit ; choisissez le lanceur, le script, la compilation ou la version hébergée.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Lanceur Windows / macOS",
            "Comment l'obtenir": "[QuantDinger-Launcher.zip](https://quantdinger.com/assets/launcher/QuantDinger-Launcher.zip) (`QuantDinger-Start.bat` / `.command`)"
          },
          {
            "Option": "Script Linux / macOS",
            "Comment l'obtenir": "`curl -fsSL https://raw.githubusercontent.com/OpenByteInc/QuantDinger/main/install.sh | bash`"
          },
          {
            "Option": "Depuis les sources",
            "Comment l'obtenir": "`python scripts/bootstrap_env.py`, `docker compose up -d --build`"
          },
          {
            "Option": "Hébergé",
            "Comment l'obtenir": "[ai.quantdinger.com](https://ai.quantdinger.com)"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[quantdinger.com](https://quantdinger.com)"
          },
          {
            "Option": "Code source",
            "Comment l'obtenir": "[GitHub](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/README_FR.md)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l'obtenir": "Aucune trouvée sur le site ni dans le dépôt"
          }
        ],
        "note": "Toutes les voies auto-hébergées demandent Docker avec Compose v2. L'interface web s'ouvre sur `http://127.0.0.1:8888`."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions annoncées par les sources",
        "content": [
          "**Voici les fonctions annoncées par l'éditeur ; aucune n'a été testée ici.**"
        ],
        "items": [
          "**Analyse.** Analyse par IA avec plusieurs fournisseurs sur fondamentaux, publications et actualités.",
          "**Stratégies.** Indicateurs Python, Strategy API V2, backtests et évolution de paramètres.",
          "**Comptes à signaux.** Ordres virtuels avec frais fixes de 0,05 % et glissement de 0,05 %.",
          "**Garde-fous.** Le README indique que des contrôles de risque déterministes priment et que les sorties contournent le filtre IA."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**L'auto-hébergement garde identifiants et code sur votre serveur, mais les appels au modèle et les ordres en sortent.** Les prompts vont au fournisseur configuré, les ordres à votre bourse ou courtier, et les données de marché viennent de l'extérieur.",
          "L'enregistrement d'un déploiement avec domaine et e-mail est présenté comme facultatif. La compilation récupère par défaut son image Python de base sur le miroir tiers `docker.1ms.run`, fixée par empreinte ; la source est modifiable."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Aucune politique de confidentialité n'a été trouvée ; PromptQuorum n'a examiné ni le trafic ni le code sous l'angle de la collecte de données."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Les auteurs de stratégies Python** qui veulent backtests et exécution au même endroit.",
          "**Les auto-hébergeurs** à l’aise avec Docker, les clés API et la sécurité serveur.",
          "**Les prudents** qui commencent par les comptes à signaux."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et questions ouvertes",
        "items": [
          "**Aucune promesse de performance.** L'éditeur indique que backtests et réponses de l'IA ne garantissent rien.",
          "**Obligations légales.** Agréments, fiscalité et conditions des bourses vous incombent.",
          "**Clés de bourse.** Le trading réel suppose des clés stockées sur votre serveur ; limitez leurs droits.",
          "**Marque.** La licence n'accorde ni le nom ni le logo QuantDinger."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Vibe-Trading](/fr/power-local-llm/vibe-trading-review)",
            "Plateformes": "macOS / Windows / Linux / auto-hébergé",
            "Licence": "MIT",
            "Différence principale": "Un agent de recherche financière avec backtests, équipes d’analyse et portefeuilles fictifs"
          },
          {
            "Application": "[daily_stock_analysis](/fr/power-local-llm/daily-stock-analysis-review)",
            "Plateformes": "macOS / Windows / Linux / auto-hébergé",
            "Licence": "MIT",
            "Différence principale": "Des rapports programmés par modèle de langage sur une liste d’actions"
          },
          {
            "Application": "[TradingAgents](/fr/power-local-llm/tradingagents-review)",
            "Plateformes": "macOS / Linux",
            "Licence": "Apache-2.0",
            "Différence principale": "Un agent de recherche en terminal qui cite ses sources"
          }
        ],
        "note": "Vérifiez les détails sur la page de chaque projet ; aucune comparaison par test. Les données approfondies de TradingAgents demandent une clé API Tauric."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "QuantDinger est-il gratuit ?",
            "a": "Le code est sous licence Apache 2.0. Offres hébergées, services, fournisseurs de modèles ou de données peuvent coûter de l'argent."
          },
          {
            "q": "Peut-on l’essayer sans argent réel ?",
            "a": "Oui. Les comptes à signaux transforment les alertes en ordres virtuels internes et ne se connectent jamais à un courtier."
          },
          {
            "q": "Est-ce un conseil financier ?",
            "a": "Non. Ni le projet ni cette page ne donnent de conseil en investissement."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "QuantDinger s'adresse aux traders à l'aise techniquement qui veulent une pile auto-hébergée et fixent leurs propres limites. Commencez par les comptes à signaux, restreignez les clés API et décidez si les entrées doivent continuer quand l'IA est injoignable. Pour la seule recherche, un agent plus petit suffit."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[QuantDinger README](https://github.com/OpenByteInc/QuantDinger#readme) — fonctions, places, installation et mentions",
          "[.env.example](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example) — fournisseurs de modèles et commentaire sur le filtre IA",
          "[Release v7.2.2](https://github.com/OpenByteInc/QuantDinger/releases/tag/v7.2.2) — version et date",
          "[Live trading safety guide](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/trading/LIVE_TRADING_SAFETY.md) — portée des contrôles de sécurité",
          "[Maker preprint (Zenodo)](https://doi.org/10.5281/zenodo.25245206) — étude de précision de l'éditeur"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Vibe-Trading](/fr/power-local-llm/vibe-trading-review) — Un agent de recherche financière avec backtests, équipes d’analyse et portefeuilles fictifs.",
          "[daily_stock_analysis](/fr/power-local-llm/daily-stock-analysis-review) — Des rapports programmés par modèle de langage sur une liste d’actions.",
          "[TradingAgents](/fr/power-local-llm/tradingagents-review) — Un agent de recherche en terminal qui cite ses sources.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d'IA locale."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "QuantDinger: el filtro de IA deja pasar las órdenes",
    "seoTitle": "QuantDinger: el filtro de IA deja pasar las órdenes",
    "intro": "QuantDinger es una plataforma de trading de código abierto con análisis por IA, estrategias en Python, backtests y ejecución real, desplegada con Docker. Este análisis se basa en el [README](https://github.com/OpenByteInc/QuantDinger), el archivo de configuración y las notas de versión, consultados el 25 de diciembre de 2026. PromptQuorum no la ha instalado, ni operado con ella, ni probado. Nada de esto es asesoramiento de inversión.",
    "metaDescription": "QuantDinger es una plataforma de trading con IA autoalojada y conectada a exchanges. Sin modelo disponible, su filtro de IA opcional deja pasar entradas.",
    "twitterDescription": "Análisis de QuantDinger: trading con IA autoalojado. Si no hay modelo accesible, el filtro de IA opcional permite la entrada.",
    "audience": "Para traders y autores de estrategias en Python que quieren análisis, backtests y órdenes reales en su equipo y asumen el riesgo de perder dinero.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "quantdinger trading ia",
    "targetKeywords": [
      "quantdinger trading ia",
      "quantdinger análisis",
      "openbyteinc quantdinger",
      "quantdinger ollama",
      "plataforma de trading ia autoalojada"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QuantDinger es una plataforma autoalojada de Open Byte Inc. para análisis de mercado con IA, estrategias en Python, backtests y órdenes reales.** **Su filtro de IA opcional para nuevas entradas no bloquea operaciones cuando no hay modelo disponible, así que no basta como red de seguridad.** Según el README, las comprobaciones de riesgo por reglas siguen vigentes.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede QuantDinger usar un modelo local?",
        "answer": "Sí. El archivo de entorno de ejemplo muestra `LLM_PROVIDER=custom` con una dirección de Ollama. El proveedor por defecto es OpenRouter, un servicio alojado.",
        "bullets": [
          "Versión 7.2.2, publicada el 25 de diciembre de 2026.",
          "Licencia Apache 2.0.",
          "Necesita Docker con Compose.",
          "También existen una versión alojada y servicios de pago."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar QuantDinger",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es QuantDinger?",
        "anchor": "what-is-quantdinger"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que indican las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "A quién le sirve",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y preguntas abiertas",
        "anchor": "limits"
      },
      {
        "label": "Competidores y alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fuentes",
        "anchor": "sources"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "QuantDinger es un banco de trabajo de trading que alojas tú, con análisis por IA, código de estrategias, backtests y conexiones con brókers."
          },
          {
            "type": "plain-terms",
            "text": "Escribes o copias estrategias, las pruebas con datos históricos y puedes dejar que envíen órdenes reales con tu cuenta de exchange o bróker."
          }
        ],
        "items": [
          "Mantenimiento: la versión 7.2.2 y los últimos commits son del 25 de diciembre de 2026; no corresponde aviso de proyecto parado.",
          "Mercados: Binance, OKX, Bitget, Bybit, Gate y HTX, además de IBKR, Alpaca, Tiger, Webull y Forthright.",
          "Acceso: web, web móvil, APK de Android, API, servidor MCP y línea de comandos.",
          "Modo de práctica: cuentas virtuales de solo señales que no envían órdenes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Operar puede hacerte perder parte o todo tu dinero. PromptQuorum no da asesoramiento financiero ni midió resultados."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar QuantDinger",
        "content": "**Sabe qué ocurre cuando la IA no responde antes de activar órdenes reales.**",
        "items": [
          "Lo que la lista de funciones no destaca: según el [archivo de entorno de ejemplo](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example), las entradas se permiten, y se registran, cuando ni el servicio JEV ni tu modelo configurado están disponibles.",
          "Coste o riesgo adicional: el proveedor de modelo por defecto es alojado, y JEV es un servicio externo con su propia clave. El fabricante puede cobrar comisión por los enlaces de referido de exchanges.",
          "Límite conocido: el [preprint](https://doi.org/10.5281/zenodo.25245206) del fabricante indica 146 aciertos de dirección en 224 informes (65,18 %), por encima de una base mayoritaria única (59,38 %) pero por debajo de bases por mercado (70,54 %), ambas calculadas después de conocer los resultados.",
          "Alternativas: [Vibe-Trading](/es/power-local-llm/vibe-trading-review) o [TradingAgents](/es/power-local-llm/tradingagents-review) si quieres analizar sin un servidor de trading completo.",
          "Lo que aporta esta página: comportamiento del filtro, flujo de datos y esfuerzo de instalación en un solo sitio."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha probado QuantDinger."
      },
      "overview": {
        "id": "what-is-quantdinger",
        "title": "¿Qué es QuantDinger?",
        "content": [
          "**QuantDinger se define como un «AI Trading OS» para traders independientes, autores de estrategias y equipos pequeños.** Si lo alojas tú, datos de mercado, código, credenciales del bróker y despliegue quedan bajo tu control.",
          "Ofrece chat de análisis sobre fundamentales, documentos regulatorios y noticias, indicadores en Python, una interfaz de estrategias, backtests en el servidor, búsqueda de parámetros, un laboratorio de factores y una biblioteca comunitaria."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**El código es gratuito; elige lanzador, script, compilación propia o la app alojada.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Lanzador para Windows / macOS",
            "Cómo conseguirlo": "[QuantDinger-Launcher.zip](https://quantdinger.com/assets/launcher/QuantDinger-Launcher.zip) (`QuantDinger-Start.bat` / `.command`)"
          },
          {
            "Opción": "Script para Linux / macOS",
            "Cómo conseguirlo": "`curl -fsSL https://raw.githubusercontent.com/OpenByteInc/QuantDinger/main/install.sh | bash`"
          },
          {
            "Opción": "Desde el código",
            "Cómo conseguirlo": "`python scripts/bootstrap_env.py`, `docker compose up -d --build`"
          },
          {
            "Opción": "Alojado",
            "Cómo conseguirlo": "[ai.quantdinger.com](https://ai.quantdinger.com)"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[quantdinger.com](https://quantdinger.com)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/OpenByteInc/QuantDinger)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "No se encontró en el sitio ni en el repositorio"
          }
        ],
        "note": "Todas las vías autoalojadas requieren Docker con Compose v2. La web se abre en `http://127.0.0.1:8888`."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que indican las fuentes",
        "content": [
          "**Estas son funciones declaradas por el fabricante; ninguna se probó aquí.**"
        ],
        "items": [
          "**Análisis.** IA con varios proveedores sobre fundamentales, documentos y noticias.",
          "**Estrategias.** Indicadores en Python, Strategy API V2, backtests y evolución de parámetros.",
          "**Cuentas de señales.** Órdenes virtuales con comisión fija del 0,05 % y deslizamiento del 0,05 %.",
          "**Salvaguardas.** Según el README mandan las comprobaciones de riesgo deterministas y las salidas omiten el filtro de IA."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El autoalojamiento deja credenciales y código en tu servidor, pero las llamadas al modelo y las órdenes salen de él.** Los prompts van al proveedor que configures, las órdenes a tu exchange o bróker y los datos de mercado llegan de fuera.",
          "El registro del despliegue con dominio y correo se describe como voluntario. La compilación descarga por defecto su imagen base de Python del espejo de terceros `docker.1ms.run`, fijada por digest; puedes cambiar el origen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No se encontró política de privacidad; PromptQuorum no ha inspeccionado el tráfico ni el código en busca de recogida de datos."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "A quién le sirve",
        "items": [
          "**Autores de estrategias en Python** que quieren backtests y ejecución en un sitio.",
          "**Autoalojadores** cómodos con Docker, claves API y seguridad de servidores.",
          "**Probadores prudentes** que empiezan con cuentas de solo señales."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y preguntas abiertas",
        "items": [
          "**Sin promesa de rentabilidad.** El fabricante dice que backtests y respuestas de IA no garantizan resultados.",
          "**Obligaciones legales.** Licencias, impuestos y condiciones de los exchanges son cosa tuya.",
          "**Claves de exchange.** Operar en real implica guardar claves en tu servidor; limita sus permisos.",
          "**Marca.** La licencia no concede el nombre ni el logotipo de QuantDinger."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Vibe-Trading](/es/power-local-llm/vibe-trading-review)",
            "Plataformas": "macOS / Windows / Linux / autoalojado",
            "Licencia": "MIT",
            "Diferencia principal": "Un agente de investigación financiera con backtests, equipos de análisis y carteras de práctica"
          },
          {
            "Aplicación": "[daily_stock_analysis](/es/power-local-llm/daily-stock-analysis-review)",
            "Plataformas": "macOS / Windows / Linux / autoalojado",
            "Licencia": "MIT",
            "Diferencia principal": "Informes programados con un modelo de lenguaje sobre una lista de acciones"
          },
          {
            "Aplicación": "[TradingAgents](/es/power-local-llm/tradingagents-review)",
            "Plataformas": "macOS / Linux",
            "Licencia": "Apache-2.0",
            "Diferencia principal": "Un agente de investigación en terminal que cita sus fuentes"
          }
        ],
        "note": "Consulta los detalles en la página de cada proyecto; no se comparó con pruebas. Los datos ampliados de TradingAgents requieren una clave API de Tauric."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿QuantDinger es gratis?",
            "a": "El código usa Apache 2.0. Planes alojados, servicios y proveedores de modelos o datos pueden costar dinero."
          },
          {
            "q": "¿Sirve sin dinero real?",
            "a": "Sí. Las cuentas de señales convierten avisos en órdenes virtuales internas y nunca se conectan a un bróker."
          },
          {
            "q": "¿Es asesoramiento financiero?",
            "a": "No. Ni el proyecto ni esta página dan consejos de inversión."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "QuantDinger es para traders con soltura técnica que quieren un sistema autoalojado y fijan sus propios límites. Empieza con cuentas de señales, restringe las claves API y decide si las entradas deben seguir cuando la IA no responde. Para solo investigar, un agente más pequeño basta."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[QuantDinger README](https://github.com/OpenByteInc/QuantDinger#readme) — funciones, mercados, instalación y avisos",
          "[.env.example](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example) — proveedores de modelos y comentario sobre el filtro de IA",
          "[Release v7.2.2](https://github.com/OpenByteInc/QuantDinger/releases/tag/v7.2.2) — versión y fecha",
          "[Live trading safety guide](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/trading/LIVE_TRADING_SAFETY.md) — alcance de las comprobaciones de seguridad",
          "[Maker preprint (Zenodo)](https://doi.org/10.5281/zenodo.25245206) — estudio de aciertos del propio fabricante"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Vibe-Trading](/es/power-local-llm/vibe-trading-review) — Un agente de investigación financiera con backtests, equipos de análisis y carteras de práctica.",
          "[daily_stock_analysis](/es/power-local-llm/daily-stock-analysis-review) — Informes programados con un modelo de lenguaje sobre una lista de acciones.",
          "[TradingAgents](/es/power-local-llm/tradingagents-review) — Un agente de investigación en terminal que cita sus fuentes.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "QuantDinger: o filtro de IA deixa a ordem passar",
    "seoTitle": "QuantDinger: o filtro de IA deixa a ordem passar",
    "intro": "O QuantDinger é uma plataforma de trading de código aberto com análise por IA, estratégias em Python, backtests e execução real, via Docker. Esta análise se baseia no [README](https://github.com/OpenByteInc/QuantDinger), no arquivo de configuração e nas notas de versão, consultados em 25 de dezembro de 2026. A PromptQuorum não a instalou, não operou com ela e não a testou. Nada aqui é consultoria de investimento.",
    "metaDescription": "O QuantDinger é uma plataforma de trading com IA hospedada por você, ligada a corretoras. Sem modelo disponível, o filtro de IA opcional libera entradas.",
    "twitterDescription": "Análise do QuantDinger: trading com IA na sua máquina. Sem modelo acessível, o filtro de IA opcional permite a entrada.",
    "audience": "Para traders e autores de estratégias em Python que querem análise, backtests e ordens reais no próprio computador e aceitam o risco de perder dinheiro.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "quantdinger trading ia",
    "targetKeywords": [
      "quantdinger trading ia",
      "quantdinger análise",
      "openbyteinc quantdinger",
      "quantdinger ollama",
      "plataforma de trading com ia auto-hospedada"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O QuantDinger é uma plataforma auto-hospedada da Open Byte Inc. para análise de mercado com IA, estratégias em Python, backtests e ordens reais.** **O filtro de IA opcional para novas entradas não bloqueia operações quando não há modelo disponível, então não basta como proteção.** Segundo o README, as verificações de risco por regras continuam valendo.",
    "quickAnswerTop": {
      "pt": {
        "question": "O QuantDinger pode usar um modelo local?",
        "answer": "Sim. O arquivo de ambiente de exemplo mostra `LLM_PROVIDER=custom` com um endereço do Ollama. O provedor padrão nele é o OpenRouter, um serviço hospedado.",
        "bullets": [
          "Versão 7.2.2, lançada em 25 de dezembro de 2026.",
          "Licença Apache 2.0.",
          "Precisa de Docker com Compose.",
          "Há também versão hospedada e serviços pagos."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o QuantDinger",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o QuantDinger?",
        "anchor": "what-is-quantdinger"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos informados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e perguntas em aberto",
        "anchor": "limits"
      },
      {
        "label": "Concorrentes e alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O QuantDinger é uma bancada de trading que você hospeda, com análise por IA, código de estratégias, backtests e conexões com corretoras."
          },
          {
            "type": "plain-terms",
            "text": "Você escreve ou copia estratégias, testa com dados do passado e pode deixá-las enviar ordens reais pela sua conta na corretora ou exchange."
          }
        ],
        "items": [
          "Manutenção: a versão 7.2.2 e os últimos commits são de 25 de dezembro de 2026; não cabe aviso de projeto parado.",
          "Mercados: Binance, OKX, Bitget, Bybit, Gate e HTX, além de IBKR, Alpaca, Tiger, Webull e Forthright.",
          "Acesso: web, web móvel, APK Android, API, servidor MCP e linha de comando.",
          "Modo de treino: contas virtuais só de sinais, que não enviam ordens."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Operar pode fazer você perder parte ou todo o dinheiro. A PromptQuorum não dá consultoria financeira nem mediu resultados."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o QuantDinger",
        "content": "**Saiba o que acontece quando a IA não responde antes de ligar ordens reais.**",
        "items": [
          "O que a lista de recursos não destaca: segundo o [arquivo de ambiente de exemplo](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example), as entradas são liberadas, e registradas, quando nem o serviço JEV nem o seu modelo configurado estão disponíveis.",
          "Custo ou risco extra: o provedor de modelo padrão é hospedado, e o JEV é um serviço externo com chave própria. O fabricante pode ganhar comissão em links de indicação de exchanges.",
          "Limite conhecido: o [preprint](https://doi.org/10.5281/zenodo.25245206) do fabricante relata 146 acertos de direção em 224 relatórios (65,18 %), acima de uma base majoritária única (59,38 %), mas abaixo de bases por mercado (70,54 %), ambas calculadas depois de conhecidos os resultados.",
          "Alternativas: [Vibe-Trading](/pt/power-local-llm/vibe-trading-review) ou [TradingAgents](/pt/power-local-llm/tradingagents-review), se você quer pesquisar sem um servidor de trading completo.",
          "O que esta página acrescenta: comportamento do filtro, fluxo de dados e esforço de instalação em um só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não testou o QuantDinger."
      },
      "overview": {
        "id": "what-is-quantdinger",
        "title": "O que é o QuantDinger?",
        "content": [
          "**O QuantDinger se apresenta como um “AI Trading OS” para traders independentes, autores de estratégias e equipes pequenas.** Hospedando você mesmo, dados de mercado, código, credenciais e implantação ficam sob o seu controle.",
          "Oferece chat de pesquisa sobre fundamentos, documentos regulatórios e notícias, indicadores em Python, uma interface de estratégias, backtests no servidor, busca de parâmetros, um laboratório de fatores e uma biblioteca da comunidade."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O código é gratuito; escolha o lançador, o script, a compilação própria ou o app hospedado.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Lançador para Windows / macOS",
            "Como obter": "[QuantDinger-Launcher.zip](https://quantdinger.com/assets/launcher/QuantDinger-Launcher.zip) (`QuantDinger-Start.bat` / `.command`)"
          },
          {
            "Opção": "Script para Linux / macOS",
            "Como obter": "`curl -fsSL https://raw.githubusercontent.com/OpenByteInc/QuantDinger/main/install.sh | bash`"
          },
          {
            "Opção": "A partir do código",
            "Como obter": "`python scripts/bootstrap_env.py`, `docker compose up -d --build`"
          },
          {
            "Opção": "Hospedado",
            "Como obter": "[ai.quantdinger.com](https://ai.quantdinger.com)"
          },
          {
            "Opção": "Site",
            "Como obter": "[quantdinger.com](https://quantdinger.com)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/OpenByteInc/QuantDinger)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Nenhuma encontrada no site ou no repositório"
          }
        ],
        "note": "Todos os caminhos auto-hospedados exigem Docker com Compose v2. A interface web abre em `http://127.0.0.1:8888`."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos informados pelas fontes",
        "content": [
          "**São recursos declarados pelo fabricante; nenhum foi testado aqui.**"
        ],
        "items": [
          "**Pesquisa.** IA com vários provedores sobre fundamentos, documentos e notícias.",
          "**Estratégias.** Indicadores em Python, Strategy API V2, backtests e evolução de parâmetros.",
          "**Contas de sinais.** Ordens virtuais com taxa fixa de 0,05 % e derrapagem de 0,05 %.",
          "**Proteções.** Segundo o README, verificações de risco determinísticas prevalecem e as saídas ignoram o filtro de IA."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A auto-hospedagem mantém credenciais e código no seu servidor, mas as chamadas ao modelo e as ordens saem dele.** Os prompts vão para o provedor configurado, as ordens para a sua exchange ou corretora e os dados de mercado vêm de fora.",
          "O registro da instalação com domínio e e-mail é descrito como voluntário. A compilação baixa por padrão a imagem base do Python do espelho de terceiros `docker.1ms.run`, fixada por digest; a origem pode ser trocada."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não foi encontrada política de privacidade; a PromptQuorum não inspecionou o tráfego nem o código quanto à coleta de dados."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Autores de estratégias em Python** que querem backtests e execução no mesmo lugar.",
          "**Quem hospeda por conta própria** e domina Docker, chaves de API e segurança de servidor.",
          "**Iniciantes cautelosos** que começam pelas contas de sinais."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e perguntas em aberto",
        "items": [
          "**Sem promessa de ganho.** O fabricante diz que backtests e respostas da IA não garantem resultados.",
          "**Deveres legais.** Licenças, impostos e termos das exchanges são responsabilidade sua.",
          "**Chaves de exchange.** Operar de verdade exige guardar chaves no servidor; limite as permissões.",
          "**Marca.** A licença não concede o nome nem o logotipo QuantDinger."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Vibe-Trading](/pt/power-local-llm/vibe-trading-review)",
            "Plataformas": "macOS / Windows / Linux / auto-hospedado",
            "Licença": "MIT",
            "Principal diferença": "Um agente de pesquisa financeira com backtests, equipes de análise e carteiras de teste"
          },
          {
            "Aplicativo": "[daily_stock_analysis](/pt/power-local-llm/daily-stock-analysis-review)",
            "Plataformas": "macOS / Windows / Linux / auto-hospedado",
            "Licença": "MIT",
            "Principal diferença": "Relatórios programados com modelo de linguagem sobre uma lista de ações"
          },
          {
            "Aplicativo": "[TradingAgents](/pt/power-local-llm/tradingagents-review)",
            "Plataformas": "macOS / Linux",
            "Licença": "Apache-2.0",
            "Principal diferença": "Um agente de pesquisa no terminal que cita as fontes"
          }
        ],
        "note": "Confira os detalhes na página de cada projeto; não houve comparação por teste. Os dados avançados do TradingAgents pedem uma chave de API da Tauric."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O QuantDinger é gratuito?",
            "a": "O código usa Apache 2.0. Planos hospedados, serviços e provedores de modelos ou dados podem custar dinheiro."
          },
          {
            "q": "Funciona sem dinheiro real?",
            "a": "Sim. As contas de sinais transformam alertas em ordens virtuais internas e nunca se conectam a uma corretora."
          },
          {
            "q": "Isto é consultoria financeira?",
            "a": "Não. Nem o projeto nem esta página dão recomendação de investimento."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O QuantDinger é para traders com boa base técnica que querem um sistema próprio e definem os próprios limites. Comece pelas contas de sinais, restrinja as chaves de API e decida se as entradas devem continuar quando a IA não responde. Para só pesquisar, um agente menor basta."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[QuantDinger README](https://github.com/OpenByteInc/QuantDinger#readme) — recursos, mercados, instalação e avisos",
          "[.env.example](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example) — provedores de modelos e comentário sobre o filtro de IA",
          "[Release v7.2.2](https://github.com/OpenByteInc/QuantDinger/releases/tag/v7.2.2) — versão e data",
          "[Live trading safety guide](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/trading/LIVE_TRADING_SAFETY.md) — alcance das verificações de segurança",
          "[Maker preprint (Zenodo)](https://doi.org/10.5281/zenodo.25245206) — estudo de acerto do próprio fabricante"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Vibe-Trading](/pt/power-local-llm/vibe-trading-review) — Um agente de pesquisa financeira com backtests, equipes de análise e carteiras de teste.",
          "[daily_stock_analysis](/pt/power-local-llm/daily-stock-analysis-review) — Relatórios programados com modelo de linguagem sobre uma lista de ações.",
          "[TradingAgents](/pt/power-local-llm/tradingagents-review) — Um agente de pesquisa no terminal que cita as fontes.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "QuantDingerレビュー：AIフィルターは素通りも",
    "seoTitle": "QuantDingerレビュー：AIフィルターは素通りも",
    "intro": "QuantDingerは、AI分析、Python戦略、バックテスト、実取引を備え、Dockerで動かすオープンソースの取引基盤です。このレビューは2026年12月25日に確認した[README](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/README_JA.md)、設定ファイル、リリース情報に基づきます。PromptQuorumは導入も取引も検証もしていません。本ページは投資助言ではありません。",
    "metaDescription": "QuantDingerは取引所とつなぐ自己ホスト型のAI取引基盤です。任意のAIエントリーフィルターは、利用できるモデルがないと注文を通します。",
    "twitterDescription": "QuantDingerレビュー：自己ホスト型のAI取引基盤。モデルに接続できないと、任意のAIフィルターは新規注文を許可します。",
    "audience": "分析、バックテスト、実注文を自分の環境で行いたく、資金を失うリスクを受け入れるトレーダーやPython戦略の作者向けです。",
    "readTime": "7分で読める",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "quantdinger ai 取引",
    "targetKeywords": [
      "quantdinger ai 取引",
      "quantdinger レビュー",
      "openbyteinc quantdinger",
      "quantdinger ollama",
      "セルフホスト ai 取引プラットフォーム"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QuantDingerはOpen Byte Inc.の自己ホスト型プラットフォームで、AIによる市場分析、Python戦略、バックテスト、実注文に対応します。** **新規エントリー向けの任意のAIフィルターは、使えるモデルがないと取引を止めないため、それだけでは安全策になりません。** READMEによると、ルールベースのリスク確認は引き続き適用されます。",
    "quickAnswerTop": {
      "ja": {
        "question": "QuantDingerはローカルモデルを使えますか？",
        "answer": "はい。環境変数の例には`LLM_PROVIDER=custom`とOllamaのアドレスがあります。同ファイルの既定はホスト型のOpenRouterです。",
        "bullets": [
          "バージョン7.2.2、2026年12月25日公開。",
          "Apache 2.0ライセンス。",
          "DockerとComposeが必要。",
          "ホスト版と有料サービスもあります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡易回答",
        "anchor": "quick-answer"
      },
      {
        "label": "QuantDingerをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "QuantDingerとは",
        "anchor": "what-is-quantdinger"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源に記載された機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "こんな人向け",
        "anchor": "who-should-use"
      },
      {
        "label": "制限と未解決の点",
        "anchor": "limits"
      },
      {
        "label": "競合と代替",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "QuantDingerは、AI分析、戦略コード、バックテスト、証券会社接続を備えた自己ホスト型の取引作業環境です。"
          },
          {
            "type": "plain-terms",
            "text": "戦略を書くか取り込んで過去データで試し、取引所や証券口座を通じて実注文を出させることもできます。"
          }
        ],
        "items": [
          "更新状況：7.2.2と最新コミットは2026年12月25日で、更新停止の警告は不要です。",
          "接続先：Binance、OKX、Bitget、Bybit、Gate、HTXと、IBKR、Alpaca、Tiger、Webull、Forthright。",
          "利用手段：Web、モバイルWeb、Android APK、API、MCPサーバー、コマンドライン。",
          "練習用：注文を送らないシグナル専用の仮想口座。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "取引では資金の一部または全部を失う可能性があります。PromptQuorumは金融助言をせず、成果も計測していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "QuantDingerをインストールする前に",
        "content": "**実注文を有効にする前に、AIが使えないときの挙動を確認してください。**",
        "items": [
          "機能一覧で目立たない点：[環境変数の例](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example)によると、JEVも設定したモデルも使えない場合、新規エントリーは許可され、記録されます。",
          "追加の費用とリスク：既定のモデル提供元はホスト型で、JEVは別のキーが必要な外部サービスです。開発元は取引所の紹介リンクで手数料を得る場合があります。",
          "既知の限界：開発元の[プレプリント](https://doi.org/10.5281/zenodo.25245206)では、方向予測は224件中146件が的中（65.18%）。全体の多数派ベースライン（59.38%）は上回り、市場別ベースライン（70.54%）は下回りました。どちらも結果判明後の計算です。",
          "代替：完全な取引サーバーが不要なら[Vibe-Trading](/ja/power-local-llm/vibe-trading-review)や[TradingAgents](/ja/power-local-llm/tradingagents-review)があります。",
          "このページの補足：フィルターの挙動、データの流れ、導入の手間を1か所にまとめています。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはQuantDingerを検証していません。"
      },
      "overview": {
        "id": "what-is-quantdinger",
        "title": "QuantDingerとは",
        "content": [
          "**QuantDingerは、個人トレーダー、戦略の作者、小規模チーム向けの「AI Trading OS」と称しています。** 自己ホストすれば、市場データ、戦略コード、証券口座の認証情報、運用環境を自分で管理できます。",
          "財務情報、開示書類、ニュースの分析チャット、Pythonインジケーター、戦略インターフェース、サーバー側バックテスト、パラメーター探索、ファクター研究機能、コミュニティの戦略集があります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**ソースコードは無料です。ランチャー、スクリプト、ソースからのビルド、ホスト版から選べます。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Windows / macOSランチャー",
            "入手方法": "[QuantDinger-Launcher.zip](https://quantdinger.com/assets/launcher/QuantDinger-Launcher.zip) (`QuantDinger-Start.bat` / `.command`)"
          },
          {
            "項目": "Linux / macOSスクリプト",
            "入手方法": "`curl -fsSL https://raw.githubusercontent.com/OpenByteInc/QuantDinger/main/install.sh | bash`"
          },
          {
            "項目": "ソースから",
            "入手方法": "`python scripts/bootstrap_env.py`, `docker compose up -d --build`"
          },
          {
            "項目": "ホスト版",
            "入手方法": "[ai.quantdinger.com](https://ai.quantdinger.com)"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[quantdinger.com](https://quantdinger.com)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/README_JA.md)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "公式サイトとリポジトリに見つかりません"
          }
        ],
        "note": "自己ホストはどの方法もDocker（Compose v2）が必要です。Web画面は`http://127.0.0.1:8888`で開きます。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源に記載された機能",
        "content": [
          "**以下は開発元が示す機能で、当サイトでは検証していません。**"
        ],
        "items": [
          "**分析。** 複数の提供元のAIで財務情報、開示書類、ニュースを分析します。",
          "**戦略。** Pythonインジケーター、Strategy API V2、バックテスト、パラメーター進化。",
          "**シグナル口座。** 手数料0.05%とスリッページ0.05%を固定で適用する仮想注文。",
          "**安全策。** READMEでは決定論的なリスク確認が優先し、決済はAIフィルターを通さないとしています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**自己ホストなら認証情報とコードはサーバーに残りますが、モデル呼び出しと注文は外部に出ます。** プロンプトは設定した提供元へ、注文は取引所や証券会社へ送られ、市場データは外部から取得します。",
          "ドメインとメールによる導入登録は任意とされています。ソースからのビルドは既定で第三者ミラー`docker.1ms.run`からPythonのベースイメージを取得し、ダイジェストで固定しています。取得元は変更できます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "プライバシーポリシーは見つからず、PromptQuorumは通信内容もコードのデータ収集も調べていません。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "こんな人向け",
        "items": [
          "**Python戦略の作者**：バックテストと執行を一か所で行いたい人。",
          "**セルフホスト派**：Docker、APIキー、サーバー防御に慣れた人。",
          "**慎重に試す人**：シグナル専用口座から始めたい人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制限と未解決の点",
        "items": [
          "**成果の保証なし。** 開発元はバックテストもAI出力も成果を保証しないとしています。",
          "**法的義務。** 各国の許認可、税、取引所規約は利用者の責任です。",
          "**取引所キー。** 実取引ではキーをサーバーに保存するため、権限を絞ってください。",
          "**ブランド。** ライセンスはQuantDingerの名称やロゴの利用を認めません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Vibe-Trading](/ja/power-local-llm/vibe-trading-review)",
            "対応環境": "macOS / Windows / Linux / セルフホスト",
            "ライセンス": "MIT",
            "主な違い": "バックテスト、分析チーム、仮想ポートフォリオを備えた金融調査エージェント"
          },
          {
            "アプリ": "[daily_stock_analysis](/ja/power-local-llm/daily-stock-analysis-review)",
            "対応環境": "macOS / Windows / Linux / セルフホスト",
            "ライセンス": "MIT",
            "主な違い": "ウォッチリストの銘柄を言語モデルで定期レポート化するツール"
          },
          {
            "アプリ": "[TradingAgents](/ja/power-local-llm/tradingagents-review)",
            "対応環境": "macOS / Linux",
            "ライセンス": "Apache-2.0",
            "主な違い": "出典を示すターミナル型の調査エージェント"
          }
        ],
        "note": "詳細は各プロジェクトのページで確認してください。比較検証はしていません。TradingAgentsの詳しいデータにはTauricのAPIキーが必要です。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "QuantDingerは無料ですか？",
            "a": "コードはApache 2.0です。ホスト版、サービス、モデルや市場データの提供元は有料の場合があります。"
          },
          {
            "q": "実際のお金を使わず試せますか？",
            "a": "はい。シグナル専用口座は通知を内部の仮想注文にし、証券会社には接続しません。"
          },
          {
            "q": "これは投資助言ですか？",
            "a": "いいえ。プロジェクトも本ページも投資助言は行いません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "QuantDingerは、自己ホストの一式を求め、自分で制限を設定できる技術に慣れたトレーダー向けです。まずシグナル口座で試し、APIキーの権限を絞り、AIに接続できないときも新規注文を続けるかを決めてください。調査だけなら小型のエージェントのほうが手軽です。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[QuantDinger README](https://github.com/OpenByteInc/QuantDinger#readme) — 機能、接続先、導入手順、注意事項",
          "[.env.example](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example) — モデル提供元とAIフィルターの注記",
          "[Release v7.2.2](https://github.com/OpenByteInc/QuantDinger/releases/tag/v7.2.2) — バージョンと日付",
          "[Live trading safety guide](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/trading/LIVE_TRADING_SAFETY.md) — 安全確認の範囲",
          "[Maker preprint (Zenodo)](https://doi.org/10.5281/zenodo.25245206) — 開発元による的中率の調査"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Vibe-Trading](/ja/power-local-llm/vibe-trading-review) — バックテスト、分析チーム、仮想ポートフォリオを備えた金融調査エージェント。",
          "[daily_stock_analysis](/ja/power-local-llm/daily-stock-analysis-review) — ウォッチリストの銘柄を言語モデルで定期レポート化するツール。",
          "[TradingAgents](/ja/power-local-llm/tradingagents-review) — 出典を示すターミナル型の調査エージェント。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "QuantDinger 评测：AI 过滤器失效时放行",
    "seoTitle": "QuantDinger 评测：AI 过滤器失效时放行",
    "intro": "QuantDinger 是开源交易平台，提供 AI 研究、Python 策略、回测和实盘执行，通过 Docker 运行。本评测依据 2026年12月25日 查阅的 [README](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/README_CN.md)、配置文件和发布说明。PromptQuorum 未安装、未用其交易，也未测试。本页内容不构成投资建议。",
    "metaDescription": "QuantDinger 是可自托管、能连接交易所的 AI 交易平台。其可选的 AI 开仓过滤器在没有可用模型时会放行订单，不能单独当作安全网。",
    "twitterDescription": "QuantDinger 评测：自托管 AI 交易平台。模型无法访问时，可选的 AI 开仓过滤器会放行交易。",
    "audience": "适合想在自己的机器上做研究、回测和实盘下单，并能承受亏损风险的交易者和 Python 策略作者。",
    "readTime": "阅读约7分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "quantdinger ai 交易",
    "targetKeywords": [
      "quantdinger ai 交易",
      "quantdinger 评测",
      "openbyteinc quantdinger",
      "quantdinger ollama",
      "自托管 ai 交易平台"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QuantDinger 是 Open Byte Inc. 的自托管平台，用于 AI 辅助市场研究、Python 策略、回测和实盘下单。** **针对新开仓的可选 AI 过滤器在没有可用模型时不会拦截交易，因此不能单独作为安全保障。** README 称基于规则的风控检查仍然生效。",
    "quickAnswerTop": {
      "zh": {
        "question": "QuantDinger 能使用本地模型吗？",
        "answer": "可以。示例环境文件给出了 `LLM_PROVIDER=custom` 和 Ollama 地址；该文件默认的提供方是托管服务 OpenRouter。",
        "bullets": [
          "版本 7.2.2，发布于 2026年12月25日。",
          "Apache 2.0 许可证。",
          "需要 Docker 和 Compose。",
          "另有托管版和付费服务。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 QuantDinger 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 QuantDinger？",
        "anchor": "what-is-quantdinger"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源中说明的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "限制与未解问题",
        "anchor": "limits"
      },
      {
        "label": "同类产品与替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      },
      {
        "label": "结论",
        "anchor": "verdict"
      },
      {
        "label": "来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "QuantDinger 是可自行托管的交易工作台，包含 AI 研究、策略代码、回测和券商连接。"
          },
          {
            "type": "plain-terms",
            "text": "你可以编写或复制策略，用历史数据检验，也可以让它通过交易所或券商账户下真实订单。"
          }
        ],
        "items": [
          "维护情况：7.2.2 版和最新提交均为 2026年12月25日，无需停更提示。",
          "交易场所：Binance、OKX、Bitget、Bybit、Gate、HTX，以及 IBKR、Alpaca、老虎、Webull 和 Forthright。",
          "访问方式：网页、移动网页、Android APK、API、MCP 服务器和命令行。",
          "练习模式：只发信号、不下单的虚拟账户。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "交易可能造成部分或全部本金损失。PromptQuorum 不提供财务建议，也未测量任何收益。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 QuantDinger 之前",
        "content": "**开启实盘前，先弄清 AI 不可用时会发生什么。**",
        "items": [
          "功能清单里不显眼的一点：[示例环境文件](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example)说明，当 JEV 服务和你配置的模型都不可用时，新开仓会被放行并记录。",
          "额外费用与风险：默认模型提供方为托管服务，JEV 是需要单独密钥的外部服务。厂商可能从交易所推荐链接中赚取佣金。",
          "已知局限：厂商自己的[预印本](https://doi.org/10.5281/zenodo.25245206)称 224 份报告中有 146 份方向判断正确（65.18%），高于单一多数基线（59.38%），但低于分市场基线（70.54%），两者都是在结果揭晓后计算的。",
          "替代方案：若只想做研究、不需要完整交易服务器，可看 [Vibe-Trading](/zh/power-local-llm/vibe-trading-review) 或 [TradingAgents](/zh/power-local-llm/tradingagents-review)。",
          "本页补充：把过滤器行为、数据流向和安装工作量放在一处说明。"
        ],
        "note": "查阅日期 2026年12月25日；PromptQuorum 未测试 QuantDinger。"
      },
      "overview": {
        "id": "what-is-quantdinger",
        "title": "什么是 QuantDinger？",
        "content": [
          "**QuantDinger 自称面向独立交易者、策略作者和小团队的“AI Trading OS”。** 自行托管时，行情数据、策略代码、券商凭据和部署都由你掌控。",
          "它提供基本面、公告和新闻的研究对话、Python 指标、策略接口、服务器端回测、参数搜索、因子实验室以及社区策略库。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**源代码免费；可选启动器、脚本、源码构建或托管版。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows / macOS 启动器",
            "获取方式": "[QuantDinger-Launcher.zip](https://quantdinger.com/assets/launcher/QuantDinger-Launcher.zip) (`QuantDinger-Start.bat` / `.command`)"
          },
          {
            "项目": "Linux / macOS 脚本",
            "获取方式": "`curl -fsSL https://raw.githubusercontent.com/OpenByteInc/QuantDinger/main/install.sh | bash`"
          },
          {
            "项目": "源码构建",
            "获取方式": "`python scripts/bootstrap_env.py`, `docker compose up -d --build`"
          },
          {
            "项目": "托管版",
            "获取方式": "[ai.quantdinger.com](https://ai.quantdinger.com)"
          },
          {
            "项目": "官方网站",
            "获取方式": "[quantdinger.com](https://quantdinger.com)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/README_CN.md)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "官网和仓库中均未找到"
          }
        ],
        "note": "所有自托管方式都需要 Docker 和 Compose v2。网页端地址为 `http://127.0.0.1:8888`。"
      },
      "features": {
        "id": "key-features",
        "title": "来源中说明的功能",
        "content": [
          "**以下为厂商声明的功能，本站未做测试。**"
        ],
        "items": [
          "**研究。** 支持多家 AI 提供方分析基本面、公告和新闻。",
          "**策略。** Python 指标、Strategy API V2、回测和参数演化。",
          "**信号账户。** 虚拟订单按固定 0.05% 手续费和 0.05% 滑点计算。",
          "**防护。** README 称确定性风控检查优先，平仓指令绕过 AI 过滤器。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**自托管让凭据和代码留在你的服务器上，但模型调用和订单会外发。** 提示词发给你配置的模型提供方，订单发给交易所或券商，行情来自外部。",
          "以域名和邮箱登记部署被称为自愿行为。源码构建默认从第三方镜像 `docker.1ms.run` 拉取 Python 基础镜像（以摘要固定），可改用其他来源。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未找到隐私政策；PromptQuorum 未检查网络流量，也未审查代码中的数据收集。"
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**Python 策略作者**：希望回测和执行在一处完成。",
          "**自托管用户**：熟悉 Docker、API 密钥和服务器安全。",
          "**谨慎尝试者**：从只发信号的账户开始。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "限制与未解问题",
        "items": [
          "**不承诺收益。** 厂商说明回测和 AI 输出不保证结果。",
          "**法律义务。** 所在地区的许可、税务和交易所条款由你负责。",
          "**交易所密钥。** 实盘需把密钥存放在服务器上，应限制权限。",
          "**品牌。** 许可证不授予 QuantDinger 名称或标识的使用权。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类产品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Vibe-Trading](/zh/power-local-llm/vibe-trading-review)",
            "平台": "macOS / Windows / Linux / 自托管",
            "许可证": "MIT",
            "主要区别": "带回测、研究团队和模拟组合的金融研究代理"
          },
          {
            "应用": "[daily_stock_analysis](/zh/power-local-llm/daily-stock-analysis-review)",
            "平台": "macOS / Windows / Linux / 自托管",
            "许可证": "MIT",
            "主要区别": "定时对自选股生成大模型报告的工具"
          },
          {
            "应用": "[TradingAgents](/zh/power-local-llm/tradingagents-review)",
            "平台": "macOS / Linux",
            "许可证": "Apache-2.0",
            "主要区别": "会标注来源的终端研究代理"
          }
        ],
        "note": "请到各项目页面确认细节；未做对比测试。TradingAgents 的深度数据需要 Tauric API 密钥。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "QuantDinger 免费吗？",
            "a": "代码采用 Apache 2.0。托管套餐、专业服务以及模型或行情提供方可能收费。"
          },
          {
            "q": "能不用真金白银试用吗？",
            "a": "可以。只发信号的账户会把提醒转成内部虚拟订单，不连接券商。"
          },
          {
            "q": "这是投资建议吗？",
            "a": "不是。项目和本页都不提供投资建议。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "QuantDinger 适合技术熟练、想要一套自托管系统并自行设限的交易者。先用信号账户，收紧 API 密钥权限，并决定当 AI 无法访问时是否仍允许开仓。若只做研究，更小的代理工具负担更轻。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[QuantDinger README](https://github.com/OpenByteInc/QuantDinger#readme) — 功能、交易场所、安装方式和声明",
          "[.env.example](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example) — 模型提供方及 AI 过滤器说明",
          "[Release v7.2.2](https://github.com/OpenByteInc/QuantDinger/releases/tag/v7.2.2) — 版本与日期",
          "[Live trading safety guide](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/trading/LIVE_TRADING_SAFETY.md) — 安全检查的范围",
          "[Maker preprint (Zenodo)](https://doi.org/10.5281/zenodo.25245206) — 厂商自己的准确率研究"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Vibe-Trading](/zh/power-local-llm/vibe-trading-review) — 带回测、研究团队和模拟组合的金融研究代理。",
          "[daily_stock_analysis](/zh/power-local-llm/daily-stock-analysis-review) — 定时对自选股生成大模型报告的工具。",
          "[TradingAgents](/zh/power-local-llm/tradingagents-review) — 会标注来源的终端研究代理。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة QuantDinger: مرشّح الذكاء الاصطناعي يمرّر",
    "seoTitle": "مراجعة QuantDinger: مرشّح الذكاء الاصطناعي يمرّر",
    "intro": "QuantDinger منصة تداول مفتوحة المصدر تضم بحثاً بالذكاء الاصطناعي واستراتيجيات Python واختباراً رجعياً وتنفيذاً حقيقياً عبر Docker. تستند هذه المراجعة إلى [ملف README](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/README_AR.md) وملف الإعداد وملاحظات الإصدار، واطُّلع عليها في 25 ديسمبر 2026. لم تثبّت PromptQuorum المنصة ولم تتداول بها ولم تختبرها. ولا يُعد ما هنا نصيحة استثمارية.",
    "metaDescription": "QuantDinger منصة تداول بالذكاء الاصطناعي تستضيفها بنفسك وتتصل بالبورصات. وإذا لم يتوفر نموذج، يسمح مرشّح الدخول الاختياري بمرور الأوامر.",
    "twitterDescription": "مراجعة QuantDinger: منصة تداول ذاتية الاستضافة. إذا تعذّر الوصول إلى النموذج، يسمح المرشّح الاختياري بفتح الصفقة.",
    "audience": "للمتداولين ومؤلفي استراتيجيات Python الذين يريدون البحث والاختبار الرجعي والأوامر الحقيقية على أجهزتهم ويتحملون خطر خسارة المال.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "تداول ذكاء اصطناعي quantdinger",
    "targetKeywords": [
      "تداول ذكاء اصطناعي quantdinger",
      "مراجعة quantdinger",
      "openbyteinc quantdinger",
      "quantdinger ollama",
      "منصة تداول ذكية ذاتية الاستضافة"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QuantDinger منصة ذاتية الاستضافة من Open Byte Inc. لبحث الأسواق بالذكاء الاصطناعي واستراتيجيات Python والاختبار الرجعي والأوامر الحقيقية.** **ومرشّح الدخول الاختياري لا يمنع الصفقات حين لا يتوفر نموذج، فلا يكفي وحده وسيلةَ أمان.** ويقول ملف README إن فحوص المخاطر القائمة على القواعد تظل سارية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن لـQuantDinger استخدام نموذج محلي؟",
        "answer": "نعم. يعرض ملف البيئة النموذجي `LLM_PROVIDER=custom` مع عنوان Ollama. والمزوّد الافتراضي فيه OpenRouter، وهو خدمة مستضافة.",
        "bullets": [
          "الإصدار 7.2.2 بتاريخ 25 ديسمبر 2026.",
          "ترخيص Apache 2.0.",
          "يتطلب Docker مع Compose.",
          "توجد أيضاً نسخة مستضافة وخدمات مدفوعة."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت QuantDinger",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو QuantDinger؟",
        "anchor": "what-is-quantdinger"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات المذكورة في المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود والأسئلة المفتوحة",
        "anchor": "limits"
      },
      {
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الخلاصة",
        "anchor": "verdict"
      },
      {
        "label": "المصادر",
        "anchor": "sources"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "QuantDinger بيئة تداول تستضيفها بنفسك، تجمع البحث بالذكاء الاصطناعي وكود الاستراتيجيات والاختبار الرجعي والاتصال بالوسطاء."
          },
          {
            "type": "plain-terms",
            "text": "تكتب الاستراتيجيات أو تنسخها وتجرّبها على بيانات سابقة، ويمكنك تركها ترسل أوامر حقيقية عبر حسابك في البورصة أو لدى الوسيط."
          }
        ],
        "items": [
          "الصيانة: الإصدار 7.2.2 وآخر التعديلات بتاريخ 25 ديسمبر 2026، فلا حاجة إلى تحذير من توقف المشروع.",
          "المنصات: Binance وOKX وBitget وBybit وGate وHTX، إضافة إلى IBKR وAlpaca وTiger وWebull وForthright.",
          "الوصول: الويب وويب الهاتف وملف APK لأندرويد وواجهة API وخادم MCP وسطر الأوامر.",
          "وضع التدريب: حسابات افتراضية للإشارات فقط لا ترسل أوامر."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "قد يؤدي التداول إلى خسارة جزء من مالك أو كله. لا تقدّم PromptQuorum نصيحة مالية ولم تقس أي نتائج."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت QuantDinger",
        "content": "**اعرف ما يحدث عند تعطّل الذكاء الاصطناعي قبل تفعيل الأوامر الحقيقية.**",
        "items": [
          "ما لا تبرزه قائمة الميزات: يذكر [ملف البيئة النموذجي](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example) أن الدخول يُسمح به ويُسجَّل إذا لم تتوفر خدمة JEV ولا النموذج المضبوط.",
          "تكلفة أو مخاطرة إضافية: المزوّد الافتراضي للنموذج مستضاف، وJEV خدمة خارجية بمفتاح مستقل. وقد يحصل المطوّر على عمولة من روابط الإحالة للبورصات.",
          "قيد معروف: تذكر [مسودة البحث](https://doi.org/10.5281/zenodo.25245206) للمطوّر 146 توقعاً صحيحاً للاتجاه من 224 (65.18%)، أعلى من خط أساس أغلبية واحد (59.38%) وأدنى من خطوط أساس لكل سوق (70.54%)، وكلاهما حُسب بعد معرفة النتائج.",
          "البدائل: [Vibe-Trading](/ar/power-local-llm/vibe-trading-review) أو [TradingAgents](/ar/power-local-llm/tradingagents-review) إن أردت البحث دون خادم تداول كامل.",
          "ما تضيفه هذه الصفحة: سلوك المرشّح وتدفق البيانات وجهد التثبيت في مكان واحد."
        ],
        "note": "اطُّلع على المصادر في 25 ديسمبر 2026، ولم تختبر PromptQuorum منصة QuantDinger."
      },
      "overview": {
        "id": "what-is-quantdinger",
        "title": "ما هو QuantDinger؟",
        "content": [
          "**تصف QuantDinger نفسها بأنها «AI Trading OS» للمتداولين المستقلين ومؤلفي الاستراتيجيات والفرق الصغيرة.** وعند استضافتها بنفسك تبقى بيانات السوق والكود وبيانات اعتماد الوسيط والنشر تحت تحكمك.",
          "تقدّم محادثة بحثية حول البيانات الأساسية والإفصاحات والأخبار، ومؤشرات Python، وواجهة للاستراتيجيات، واختباراً رجعياً على الخادم، وبحثاً عن المعاملات، ومختبر عوامل، ومكتبة مجتمعية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**الشيفرة مجانية؛ اختر المشغّل أو السكربت أو البناء من المصدر أو النسخة المستضافة.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "الخيار": "مشغّل Windows / macOS",
            "طريقة الحصول عليه": "[QuantDinger-Launcher.zip](https://quantdinger.com/assets/launcher/QuantDinger-Launcher.zip) (`QuantDinger-Start.bat` / `.command`)"
          },
          {
            "الخيار": "سكربت Linux / macOS",
            "طريقة الحصول عليه": "`curl -fsSL https://raw.githubusercontent.com/OpenByteInc/QuantDinger/main/install.sh | bash`"
          },
          {
            "الخيار": "من المصدر",
            "طريقة الحصول عليه": "`python scripts/bootstrap_env.py`, `docker compose up -d --build`"
          },
          {
            "الخيار": "نسخة مستضافة",
            "طريقة الحصول عليه": "[ai.quantdinger.com](https://ai.quantdinger.com)"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول عليه": "[quantdinger.com](https://quantdinger.com)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول عليه": "[GitHub](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/README_AR.md)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "لم يُعثر عليها في الموقع ولا المستودع"
          }
        ],
        "note": "تتطلب كل طرق الاستضافة الذاتية Docker مع Compose v2. وتفتح واجهة الويب على `http://127.0.0.1:8888`."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات المذكورة في المصادر",
        "content": [
          "**هذه ميزات يعلنها المطوّر، ولم يُختبر أي منها هنا.**"
        ],
        "items": [
          "**البحث.** تحليل بالذكاء الاصطناعي عبر عدة مزوّدين للبيانات الأساسية والإفصاحات والأخبار.",
          "**الاستراتيجيات.** مؤشرات Python وStrategy API V2 واختبار رجعي وتطوير المعاملات.",
          "**حسابات الإشارات.** أوامر افتراضية برسوم ثابتة 0.05% وانزلاق سعري 0.05%.",
          "**الحماية.** يقول ملف README إن فحوص المخاطر الحتمية هي المرجع وإن أوامر الخروج تتجاوز المرشّح."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تُبقي الاستضافة الذاتية بيانات الاعتماد والكود على خادمك، لكن استدعاءات النموذج والأوامر تغادره.** تذهب الأوامر النصية إلى المزوّد الذي تضبطه، وأوامر التداول إلى البورصة أو الوسيط، وتأتي بيانات السوق من الخارج.",
          "يوصف تسجيل النشر بالنطاق والبريد بأنه اختياري. ويسحب البناء من المصدر افتراضياً صورة Python الأساسية من مرآة طرف ثالث `docker.1ms.run` مثبّتة بالبصمة، ويمكنك تغيير المصدر."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يُعثر على سياسة خصوصية، ولم تفحص PromptQuorum حركة الشبكة ولا الكود بحثاً عن جمع البيانات."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مؤلفو استراتيجيات Python** الذين يريدون الاختبار والتنفيذ في مكان واحد.",
          "**من يستضيف أدواته** ويتقن Docker ومفاتيح API وأمن الخوادم.",
          "**المجرّبون الحذرون** الذين يبدؤون بحسابات الإشارات."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود والأسئلة المفتوحة",
        "items": [
          "**لا وعد بالأداء.** يذكر المطوّر أن الاختبار الرجعي ومخرجات الذكاء الاصطناعي لا تضمن نتائج.",
          "**الالتزامات القانونية.** التراخيص والضرائب وشروط البورصات في بلدك مسؤوليتك.",
          "**مفاتيح البورصة.** التداول الحقيقي يعني تخزين المفاتيح على خادمك، فقيّد صلاحياتها.",
          "**العلامة.** لا يمنح الترخيص حق استخدام اسم QuantDinger أو شعاره."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Vibe-Trading](/ar/power-local-llm/vibe-trading-review)",
            "المنصات": "macOS / Windows / Linux / استضافة ذاتية",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "وكيل بحث مالي باختبار رجعي وفرق بحثية ومحافظ تجريبية"
          },
          {
            "التطبيق": "[daily_stock_analysis](/ar/power-local-llm/daily-stock-analysis-review)",
            "المنصات": "macOS / Windows / Linux / استضافة ذاتية",
            "الترخيص": "MIT",
            "الفرق الرئيسي": "تقارير مجدولة من نموذج لغوي عن قائمة أسهم"
          },
          {
            "التطبيق": "[TradingAgents](/ar/power-local-llm/tradingagents-review)",
            "المنصات": "macOS / Linux",
            "الترخيص": "Apache-2.0",
            "الفرق الرئيسي": "وكيل بحث في الطرفية يذكر مصادره"
          }
        ],
        "note": "راجع صفحة كل مشروع للتفاصيل؛ لم تُجرَ مقارنة باختبار. وتحتاج البيانات المتقدمة في TradingAgents إلى مفتاح API من Tauric."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل QuantDinger مجاني؟",
            "a": "الشيفرة بترخيص Apache 2.0. وقد تكلّف الخطط المستضافة والخدمات ومزوّدو النماذج أو البيانات مالاً."
          },
          {
            "q": "هل يعمل دون مال حقيقي؟",
            "a": "نعم. تحوّل حسابات الإشارات التنبيهات إلى أوامر افتراضية داخلية ولا تتصل بأي وسيط."
          },
          {
            "q": "هل هذه نصيحة مالية؟",
            "a": "لا. لا يقدّم المشروع ولا هذه الصفحة نصيحة استثمارية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب QuantDinger المتداولين المتمكنين تقنياً الذين يريدون منظومة ذاتية الاستضافة ويضبطون حدودهم بأنفسهم. ابدأ بحسابات الإشارات، وقيّد مفاتيح API، وقرّر هل تستمر أوامر الدخول عند تعذّر الوصول إلى الذكاء الاصطناعي. وإن أردت البحث فقط فوكيل أصغر أخف."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[QuantDinger README](https://github.com/OpenByteInc/QuantDinger#readme) — الميزات والمنصات وطرق التثبيت والتنبيهات",
          "[.env.example](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example) — مزوّدو النماذج وتعليق مرشّح الدخول",
          "[Release v7.2.2](https://github.com/OpenByteInc/QuantDinger/releases/tag/v7.2.2) — الإصدار والتاريخ",
          "[Live trading safety guide](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/trading/LIVE_TRADING_SAFETY.md) — نطاق فحوص السلامة",
          "[Maker preprint (Zenodo)](https://doi.org/10.5281/zenodo.25245206) — دراسة الدقة التي أعدّها المطوّر"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Vibe-Trading](/ar/power-local-llm/vibe-trading-review) — وكيل بحث مالي باختبار رجعي وفرق بحثية ومحافظ تجريبية.",
          "[daily_stock_analysis](/ar/power-local-llm/daily-stock-analysis-review) — تقارير مجدولة من نموذج لغوي عن قائمة أسهم.",
          "[TradingAgents](/ar/power-local-llm/tradingagents-review) — وكيل بحث في الطرفية يذكر مصادره.",
          "[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "QuantDinger 리뷰: AI 거래 필터는 통과시킵니다",
    "seoTitle": "QuantDinger 리뷰: AI 거래 필터는 통과시킵니다",
    "intro": "QuantDinger는 AI 분석, Python 전략, 백테스트, 실거래를 제공하며 Docker로 실행하는 오픈소스 트레이딩 플랫폼입니다. 이 리뷰는 2026년 12월 25일에 확인한 [README](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/README_KO.md), 설정 파일, 릴리스 노트를 바탕으로 합니다. PromptQuorum은 설치하거나 거래하거나 시험하지 않았습니다. 이 글은 투자 조언이 아닙니다.",
    "metaDescription": "QuantDinger는 거래소와 연결되는 셀프 호스팅 AI 트레이딩 플랫폼입니다. 선택형 AI 진입 필터는 쓸 수 있는 모델이 없으면 주문을 통과시킵니다.",
    "twitterDescription": "QuantDinger 리뷰: 셀프 호스팅 AI 트레이딩 플랫폼. 모델에 연결할 수 없으면 선택형 AI 필터가 진입을 허용합니다.",
    "audience": "분석, 백테스트, 실제 주문을 내 장비에서 하고 싶고 손실 위험을 감수하는 트레이더와 Python 전략 작성자에게 맞습니다.",
    "readTime": "7분 읽기",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "quantdinger ai 트레이딩",
    "targetKeywords": [
      "quantdinger ai 트레이딩",
      "quantdinger 리뷰",
      "openbyteinc quantdinger",
      "quantdinger ollama",
      "셀프 호스팅 ai 트레이딩 플랫폼"
    ],
    "current_models_mentioned": [
      "Llama"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**QuantDinger는 Open Byte Inc.의 셀프 호스팅 플랫폼으로 AI 시장 분석, Python 전략, 백테스트, 실제 주문을 지원합니다.** **신규 진입용 선택형 AI 필터는 사용할 모델이 없으면 거래를 막지 않으므로 그것만으로는 안전장치가 되지 않습니다.** README에 따르면 규칙 기반 위험 점검은 계속 적용됩니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "QuantDinger는 로컬 모델을 쓸 수 있나요?",
        "answer": "네. 예시 환경 파일에 `LLM_PROVIDER=custom`과 Ollama 주소가 있습니다. 그 파일의 기본 공급자는 호스팅 서비스인 OpenRouter입니다.",
        "bullets": [
          "버전 7.2.2, 2026년 12월 25일 공개.",
          "Apache 2.0 라이선스.",
          "Docker와 Compose가 필요합니다.",
          "호스팅 버전과 유료 서비스도 있습니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "QuantDinger 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "QuantDinger란 무엇입니까?",
        "anchor": "what-is-quantdinger"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처에 명시된 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 미확인 사항",
        "anchor": "limits"
      },
      {
        "label": "경쟁 제품과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "QuantDinger는 AI 분석, 전략 코드, 백테스트, 증권사 연결을 갖춘 직접 호스팅하는 트레이딩 작업 환경입니다."
          },
          {
            "type": "plain-terms",
            "text": "전략을 작성하거나 가져와 과거 데이터로 검증하고, 거래소나 증권 계좌로 실제 주문을 내게 할 수도 있습니다."
          }
        ],
        "items": [
          "유지 관리: 7.2.2와 최신 커밋은 2026년 12월 25일이므로 방치 경고는 해당되지 않습니다.",
          "거래처: Binance, OKX, Bitget, Bybit, Gate, HTX와 IBKR, Alpaca, Tiger, Webull, Forthright.",
          "접속: 웹, 모바일 웹, Android APK, API, MCP 서버, 명령줄.",
          "연습 모드: 주문을 보내지 않는 신호 전용 가상 계좌."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "거래로 자금의 일부 또는 전부를 잃을 수 있습니다. PromptQuorum은 금융 조언을 하지 않으며 성과를 측정하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "QuantDinger 설치 전에",
        "content": "**실거래를 켜기 전에 AI를 쓸 수 없을 때 어떻게 되는지 확인하세요.**",
        "items": [
          "기능 목록에서 눈에 띄지 않는 점: [예시 환경 파일](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example)에 따르면 JEV 서비스와 설정한 모델이 모두 없으면 신규 진입은 허용되고 기록됩니다.",
          "추가 비용과 위험: 기본 모델 공급자는 호스팅 서비스이고 JEV는 별도 키가 필요한 외부 서비스입니다. 개발사는 거래소 추천 링크로 수수료를 받을 수 있습니다.",
          "알려진 한계: 개발사의 [사전 공개 논문](https://doi.org/10.5281/zenodo.25245206)은 224건 중 146건의 방향 예측이 맞았다고 밝힙니다(65.18%). 단일 다수 기준선(59.38%)보다 높고 시장별 기준선(70.54%)보다 낮으며, 두 기준선 모두 결과를 본 뒤 계산했습니다.",
          "대안: 전체 거래 서버 없이 분석만 원하면 [Vibe-Trading](/ko/power-local-llm/vibe-trading-review) 또는 [TradingAgents](/ko/power-local-llm/tradingagents-review)가 있습니다.",
          "이 페이지가 더하는 점: 필터 동작, 데이터 흐름, 설치 부담을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 확인했으며, PromptQuorum은 QuantDinger를 시험하지 않았습니다."
      },
      "overview": {
        "id": "what-is-quantdinger",
        "title": "QuantDinger란 무엇입니까?",
        "content": [
          "**QuantDinger는 개인 트레이더, 전략 작성자, 소규모 팀을 위한 “AI Trading OS”를 표방합니다.** 직접 호스팅하면 시장 데이터, 전략 코드, 증권사 인증 정보, 배포를 직접 관리합니다.",
          "재무 정보, 공시, 뉴스 분석 채팅, Python 지표, 전략 인터페이스, 서버 백테스트, 파라미터 탐색, 팩터 랩, 커뮤니티 전략 모음을 제공합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**소스 코드는 무료입니다. 실행기, 스크립트, 직접 빌드, 호스팅 앱 중에서 고르세요.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows / macOS 실행기",
            "받는 방법": "[QuantDinger-Launcher.zip](https://quantdinger.com/assets/launcher/QuantDinger-Launcher.zip) (`QuantDinger-Start.bat` / `.command`)"
          },
          {
            "항목": "Linux / macOS 스크립트",
            "받는 방법": "`curl -fsSL https://raw.githubusercontent.com/OpenByteInc/QuantDinger/main/install.sh | bash`"
          },
          {
            "항목": "소스에서 빌드",
            "받는 방법": "`python scripts/bootstrap_env.py`, `docker compose up -d --build`"
          },
          {
            "항목": "호스팅",
            "받는 방법": "[ai.quantdinger.com](https://ai.quantdinger.com)"
          },
          {
            "항목": "공식 웹사이트",
            "받는 방법": "[quantdinger.com](https://quantdinger.com)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/README_KO.md)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "웹사이트와 저장소에서 찾지 못함"
          }
        ],
        "note": "셀프 호스팅 방식은 모두 Docker(Compose v2)가 필요합니다. 웹 화면은 `http://127.0.0.1:8888`에서 열립니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처에 명시된 기능",
        "content": [
          "**아래는 개발사가 밝힌 기능이며 여기서 시험하지 않았습니다.**"
        ],
        "items": [
          "**분석.** 여러 공급자의 AI로 재무 정보, 공시, 뉴스를 분석합니다.",
          "**전략.** Python 지표, Strategy API V2, 백테스트, 파라미터 진화.",
          "**신호 계좌.** 수수료 0.05%와 슬리피지 0.05%를 고정 적용하는 가상 주문.",
          "**보호 장치.** README에 따르면 결정론적 위험 점검이 우선하며 청산은 AI 필터를 거치지 않습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**셀프 호스팅은 인증 정보와 코드를 서버에 두지만 모델 호출과 주문은 밖으로 나갑니다.** 프롬프트는 설정한 공급자로, 주문은 거래소나 증권사로 전송되며 시장 데이터는 외부에서 옵니다.",
          "도메인과 이메일을 통한 배포 등록은 자발적이라고 설명합니다. 소스 빌드는 기본적으로 제3자 미러 `docker.1ms.run`에서 Python 베이스 이미지를 받으며 다이제스트로 고정되어 있고, 출처는 바꿀 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개인정보 처리방침을 찾지 못했으며, PromptQuorum은 네트워크 트래픽이나 코드의 데이터 수집을 조사하지 않았습니다."
          }
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**Python 전략 작성자**: 백테스트와 실행을 한곳에서 하려는 경우.",
          "**셀프 호스터**: Docker, API 키, 서버 보안에 익숙한 경우.",
          "**신중한 시험자**: 신호 전용 계좌로 시작하려는 경우."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 미확인 사항",
        "items": [
          "**성과 보장 없음.** 개발사는 백테스트와 AI 출력이 결과를 보장하지 않는다고 밝힙니다.",
          "**법적 의무.** 거주 국가의 인허가, 세금, 거래소 약관은 사용자 책임입니다.",
          "**거래소 키.** 실거래는 키를 서버에 저장해야 하므로 권한을 제한하세요.",
          "**상표.** 라이선스는 QuantDinger 이름이나 로고 사용권을 주지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Vibe-Trading](/ko/power-local-llm/vibe-trading-review)",
            "플랫폼": "macOS / Windows / Linux / 셀프 호스팅",
            "라이선스": "MIT",
            "주요 차이": "백테스트, 분석 팀, 모의 포트폴리오를 갖춘 금융 리서치 에이전트"
          },
          {
            "앱": "[daily_stock_analysis](/ko/power-local-llm/daily-stock-analysis-review)",
            "플랫폼": "macOS / Windows / Linux / 셀프 호스팅",
            "라이선스": "MIT",
            "주요 차이": "관심 종목에 대한 언어 모델 보고서를 예약 생성하는 도구"
          },
          {
            "앱": "[TradingAgents](/ko/power-local-llm/tradingagents-review)",
            "플랫폼": "macOS / Linux",
            "라이선스": "Apache-2.0",
            "주요 차이": "출처를 표시하는 터미널 리서치 에이전트"
          }
        ],
        "note": "자세한 내용은 각 프로젝트 페이지에서 확인하세요. 비교 시험은 하지 않았습니다. TradingAgents의 심화 데이터에는 Tauric API 키가 필요합니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "QuantDinger는 무료인가요?",
            "a": "코드는 Apache 2.0입니다. 호스팅 요금제, 전문 서비스, 모델이나 시장 데이터 공급자는 비용이 들 수 있습니다."
          },
          {
            "q": "실제 돈 없이 써 볼 수 있나요?",
            "a": "네. 신호 전용 계좌는 알림을 내부 가상 주문으로 만들며 증권사에 연결하지 않습니다."
          },
          {
            "q": "금융 조언인가요?",
            "a": "아니요. 프로젝트와 이 페이지 모두 투자 조언을 하지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "QuantDinger는 셀프 호스팅 구성 전체를 원하고 한도를 직접 정할 수 있는 기술에 익숙한 트레이더에게 맞습니다. 신호 계좌로 시작하고 API 키 권한을 제한하며, AI에 연결할 수 없을 때도 진입을 계속할지 정하세요. 분석만 필요하면 더 작은 에이전트가 가볍습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[QuantDinger README](https://github.com/OpenByteInc/QuantDinger#readme) — 기능, 거래처, 설치 방법, 고지",
          "[.env.example](https://github.com/OpenByteInc/QuantDinger/blob/main/.env.example) — 모델 공급자와 AI 필터 주석",
          "[Release v7.2.2](https://github.com/OpenByteInc/QuantDinger/releases/tag/v7.2.2) — 버전과 날짜",
          "[Live trading safety guide](https://github.com/OpenByteInc/QuantDinger/blob/main/docs/trading/LIVE_TRADING_SAFETY.md) — 안전 점검 범위",
          "[Maker preprint (Zenodo)](https://doi.org/10.5281/zenodo.25245206) — 개발사의 적중률 연구"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Vibe-Trading](/ko/power-local-llm/vibe-trading-review) — 백테스트, 분석 팀, 모의 포트폴리오를 갖춘 금융 리서치 에이전트.",
          "[daily_stock_analysis](/ko/power-local-llm/daily-stock-analysis-review) — 관심 종목에 대한 언어 모델 보고서를 예약 생성하는 도구.",
          "[TradingAgents](/ko/power-local-llm/tradingagents-review) — 출처를 표시하는 터미널 리서치 에이전트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
