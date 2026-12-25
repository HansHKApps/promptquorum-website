// TradingAgents Review: command-line research agent for markets (Tauric Research)
// Slug: tradingagents-review. Companion to: vibe-research-review, agent-zero-review
// Sources (read 2026-12-25, no hands-on testing): tauric.ai (+/terms, /privacy), docs.tauric.ai limits page, GitHub README, docs/, src/data/routes.ts, release 1.0.4 (2026-12-23).
// Neutral finance wording: no return claims; not investment advice. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://tauric.ai",
    "nugget": {
      "angle": "without a Tauric key, only quotes and daily prices",
      "fact": "The routing table in the source code serves statements, filings, news, profiles and macro series only from the Tauric API; Yahoo covers only quotes and daily price history, so a local model alone does not give the full research data.",
      "sourceUrl": "https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts",
      "readDate": "2026-12-25"
    },
    "title": "TradingAgents Review: What Works Without a Tauric Key",
    "seoTitle": "TradingAgents Review: What Works Without a Tauric Key",
    "intro": "TradingAgents is an Apache-2.0 command-line agent from Tauric Research that researches companies and markets and cites a source for each figure. It accepts a local model server such as Ollama.",
    "metaDescription": "TradingAgents review: an open-source market research agent that runs in your terminal. A local model works, but filings and news need a Tauric API key.",
    "twitterDescription": "TradingAgents review: an open-source market research agent that runs in your terminal. A local model works, but filings and news need a Tauric API key.",
    "audience": "Developers and self-directed researchers on macOS or Linux who want to know what a local model covers before installing.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tradingagents review",
    "targetKeywords": [
      "tradingagents review",
      "tradingagents ollama",
      "tradingagents local llm",
      "tauric api key",
      "ai stock research agent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**TradingAgents is a terminal research agent from Tauric Research that can use a model on your own server.** **The catch: without a Tauric API key, its own routing only fetches quotes, daily prices and prediction-market odds.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can TradingAgents run with a local model only?",
        "answer": "The model part can: vLLM, Ollama and LM Studio work through their OpenAI-style API. Market data still comes over the internet, and the deeper company data needs a Tauric API key.",
        "bullets": [
          "Version 1.0.4, released 23 December 2026.",
          "Builds for macOS and Linux; no Windows build is listed.",
          "Research output only, not investment advice."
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
        "label": "Before You Install TradingAgents",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is TradingAgents?",
        "anchor": "what-is-tradingagents"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "TradingAgents answers market questions in your terminal with agents that plan, fetch data and calculate."
          },
          {
            "type": "plain-terms",
            "text": "You ask about a company or market, the agent collects numbers, lets specialist sub-agents look at them and writes an answer with numbered sources."
          }
        ],
        "items": [
          "Maintenance: version 1.0.4 was released on GitHub on 23 December 2026, so no stale-project warning applies.",
          "Specialists: equity research, macro strategy, quant research and risk analysis.",
          "Output: PDF report or Markdown transcript.",
          "Publisher: Tauric Research; its terms are governed by California law."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the official site, repository and policies, read on 25 December 2026. PromptQuorum has not installed or tested TradingAgents. Nothing here is investment advice, and no return is promised."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install TradingAgents",
        "content": "**Decide where your data will come from before you pick a model.**",
        "items": [
          "Data: company statements, filings, news and macro series are served only by the Tauric API, per the [routing table](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts). Yahoo covers quotes and daily prices.",
          "Allowance: the default Standard tier gives 10,000 credits per day and 60 requests per minute, per the [limits page](https://docs.tauric.ai/get-started/limits-and-usage), which states no price for it.",
          "Privacy: the model you choose receives your questions. With a hosted provider or the Tauric API, they leave your machine.",
          "Accuracy: the [Tauric terms](https://tauric.ai/terms) say AI output may contain errors or confident but incorrect results.",
          "Alternatives: [Vibe-Research](/power-local-llm/vibe-research-review) for a browser workbench for China, US and Hong Kong shares."
        ],
        "note": "Every statement above comes from the pages listed under Sources."
      },
      "overview": {
        "id": "what-is-tradingagents",
        "title": "What Is TradingAgents?",
        "content": [
          "**TradingAgents is a research tool for the terminal, published by Tauric Research together with a [paper on multi-agent trading frameworks](https://arxiv.org/abs/2412.20138).** You type a question; a main agent plans the work and can brief four specialists.",
          "It ships sixteen research methods, such as an earnings review or a discounted cash flow valuation, and you can add your own as Markdown files. A plan mode shows the research plan before it runs."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Get It",
        "content": [
          "**The project publishes a single executable that you install with one terminal command.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Installer script",
            "Details": "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` (macOS and Linux)"
          },
          {
            "Option": "npm",
            "Details": "`npm i -g @tauric/tradingagents`"
          },
          {
            "Option": "Release files",
            "Details": "[GitHub releases](https://github.com/TauricResearch/TradingAgents/releases) with SHA256SUMS"
          },
          {
            "Option": "Price",
            "Details": "Code is free under Apache-2.0; model and data providers have their own terms"
          },
          {
            "Option": "Website",
            "Details": "[tauric.ai](https://tauric.ai)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[tauric.ai/privacy](https://tauric.ai/privacy)"
          },
          {
            "Option": "Source",
            "Details": "[GitHub](https://github.com/TauricResearch/TradingAgents)"
          }
        ],
        "note": "A terminal is required. On macOS a file downloaded in a browser may need to be allowed once in the system settings, the install guide says."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These come from the README, the documentation and the source code; none was run here.**"
        ],
        "items": [
          "**Local models.** Set the address of an OpenAI-style server and the model name in the config file.",
          "**Sources.** Each figure carries a number that points to the tool, the data origin and the date.",
          "**Sessions.** Every session is kept and can be resumed or deleted.",
          "**Scripting.** A one-question mode prints the answer, optionally as JSON.",
          "**Limits.** You can cap time, tokens and steps per question."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Settings, keys and sessions are stored in a folder in your home directory.** Syncing sessions to a Tauric account is off until you turn it on.",
          "The install guide describes a daily update check that sends no identifier and can be switched off. The [privacy policy](https://tauric.ai/privacy) for Tauric services says prompts, results and activity records are collected there and may be processed in the United States."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the publisher’s statements; PromptQuorum has not inspected network traffic."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[Vibe-Research](/power-local-llm/vibe-research-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "MIT",
            "Key difference": "Browser workbench for stock research with a Chinese-language interface"
          },
          {
            "Tool": "[Agent Zero](/power-local-llm/agent-zero-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "MIT",
            "Key difference": "General autonomous agent, not specialised in finance"
          }
        ],
        "note": "None of these tools was tested against TradingAgents."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does TradingAgents run on Windows?",
            "a": "The documentation lists builds for Linux (x64 and arm64) and macOS only."
          },
          {
            "q": "Does a ChatGPT plan work instead of an API key?",
            "a": "Yes, the documentation describes signing in from the terminal; questions count toward the plan’s usage limits."
          },
          {
            "q": "Will it tell me what to buy?",
            "a": "It produces research text. Tauric’s terms state that nothing in its services is investment advice, and decisions remain yours."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "TradingAgents fits people comfortable in a terminal who want sourced research answers and can accept a data service behind them. A local model keeps the model step on your own server, not the data step. Treat every figure as something to check, and do not read an answer as investment advice."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Vibe-Research](/power-local-llm/vibe-research-review) — a stock research workbench on your computer.",
          "[Agent Zero](/power-local-llm/agent-zero-review) — a general autonomous agent.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "TradingAgents Review: What Works Without a Tauric Key",
      "description": "TradingAgents review: an open-source market research agent that runs in your terminal. A local model works, but filings and news need a Tauric API key.",
      "url": "https://www.promptquorum.com/power-local-llm/tradingagents-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "TradingAgents"
        },
        {
          "@type": "Thing",
          "name": "AI research agents"
        },
        {
          "@type": "Thing",
          "name": "Financial data"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/tradingagents-review"
      }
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
          "name": "TradingAgents Review",
          "item": "https://www.promptquorum.com/power-local-llm/tradingagents-review"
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
    "title": "TradingAgents im Test: Was ohne Tauric-Key wirklich geht",
    "seoTitle": "TradingAgents im Test: Was ohne Tauric-Key wirklich geht",
    "intro": "TradingAgents ist ein Kommandozeilen-Agent unter Apache-2.0 von Tauric Research, der Unternehmen und Märkte recherchiert und jede Zahl mit einer Quelle versieht. Ein lokaler Modellserver wie Ollama ist möglich.",
    "metaDescription": "TradingAgents geprüft: quelloffener Markt-Rechercheagent im Terminal. Ein lokales Modell geht, doch Berichte und News brauchen einen Tauric-API-Key.",
    "twitterDescription": "TradingAgents geprüft: quelloffener Markt-Rechercheagent im Terminal. Ein lokales Modell geht, doch Berichte und News brauchen einen Tauric-API-Key.",
    "audience": "Entwickler und eigenständig Recherchierende unter macOS oder Linux, die vor der Installation wissen wollen, was ein lokales Modell abdeckt.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tradingagents test",
    "targetKeywords": [
      "tradingagents test",
      "tradingagents ollama",
      "tradingagents lokales llm",
      "tauric api key",
      "ki aktienrecherche agent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**TradingAgents ist ein Recherche-Agent im Terminal, der ein Modell auf Ihrem eigenen Server nutzen kann.** **Der Haken: Ohne Tauric-API-Key holt das Programm laut Quellcode nur Kurse, Tagespreise und Quoten von Prognosemärkten.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft TradingAgents nur mit einem lokalen Modell?",
        "answer": "Der Modellteil ja: vLLM, Ollama und LM Studio funktionieren über ihre OpenAI-kompatible Schnittstelle. Marktdaten kommen weiter aus dem Internet, tiefere Unternehmensdaten brauchen einen Tauric-API-Key.",
        "bullets": [
          "Version 1.0.4, veröffentlicht am 23. Dezember 2026.",
          "Builds für macOS und Linux; kein Windows-Build aufgeführt.",
          "Nur Recherche, keine Anlageberatung."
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
        "label": "Vor der Installation von TradingAgents",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist TradingAgents?",
        "anchor": "what-is-tradingagents"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Durch die Quellen belegte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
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
        "label": "Weiterführende Artikel",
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
            "text": "TradingAgents beantwortet Marktfragen im Terminal mit Agenten, die planen, Daten abrufen und rechnen."
          },
          {
            "type": "plain-terms",
            "text": "Sie fragen nach einem Unternehmen oder Markt, der Agent sammelt Zahlen, lässt spezialisierte Unteragenten darauf schauen und schreibt eine Antwort mit nummerierten Quellen."
          }
        ],
        "items": [
          "Pflege: Version 1.0.4 erschien am 23. Dezember 2026 auf GitHub, daher keine Warnung vor einem verwaisten Projekt.",
          "Spezialisten: Aktienanalyse, Makrostrategie, Quant-Analyse und Risikoanalyse.",
          "Ausgabe: PDF-Bericht oder Markdown-Protokoll.",
          "Herausgeber: Tauric Research; die Nutzungsbedingungen unterliegen kalifornischem Recht."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dieser Test beruht auf Website, Repository und Richtlinien, gelesen am 25. Dezember 2026. PromptQuorum hat TradingAgents weder installiert noch getestet. Nichts hier ist Anlageberatung, eine Rendite wird nicht versprochen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von TradingAgents",
        "content": "**Klären Sie, woher die Daten kommen, bevor Sie ein Modell wählen.**",
        "items": [
          "Daten: Abschlüsse, Pflichtmeldungen, Nachrichten und Makroreihen liefert laut [Routing-Tabelle](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts) nur die Tauric-API. Yahoo deckt Kurse und Tagespreise ab.",
          "Kontingent: Die Standardstufe bietet 10.000 Credits pro Tag und 60 Anfragen pro Minute, so die [Limits-Seite](https://docs.tauric.ai/get-started/limits-and-usage), die dafür keinen Preis nennt.",
          "Datenschutz: Das gewählte Modell erhält Ihre Fragen. Bei einem gehosteten Anbieter oder der Tauric-API verlassen sie Ihren Rechner.",
          "Genauigkeit: Laut den [Tauric-Bedingungen](https://tauric.ai/terms) kann KI-Ausgabe Fehler oder überzeugt klingende, falsche Ergebnisse enthalten.",
          "Alternative: [Vibe-Research](/de/power-local-llm/vibe-research-review) als Browser-Werkbank für Aktien aus China, den USA und Hongkong."
        ],
        "note": "Alle Angaben oben stammen von den unter Quellen genannten Seiten."
      },
      "overview": {
        "id": "what-is-tradingagents",
        "title": "Was ist TradingAgents?",
        "content": [
          "**TradingAgents ist ein Recherchewerkzeug für das Terminal, das Tauric Research zusammen mit einem [Fachartikel über Multi-Agenten-Handelsframeworks](https://arxiv.org/abs/2412.20138) veröffentlicht.** Sie tippen eine Frage; ein Hauptagent plant die Arbeit und kann vier Spezialisten beauftragen.",
          "Mitgeliefert sind sechzehn Recherchemethoden, etwa eine Quartalsanalyse oder eine Discounted-Cashflow-Bewertung; eigene ergänzen Sie als Markdown-Dateien. Ein Planmodus zeigt den Rechercheplan vor der Ausführung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Bezugsquelle",
        "content": [
          "**Das Projekt liefert eine einzelne ausführbare Datei, die Sie mit einem Terminalbefehl installieren.**"
        ],
        "columns": [
          "Option",
          "Angaben"
        ],
        "rows": [
          {
            "Option": "Installationsskript",
            "Angaben": "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` (macOS und Linux)"
          },
          {
            "Option": "npm",
            "Angaben": "`npm i -g @tauric/tradingagents`"
          },
          {
            "Option": "Release-Dateien",
            "Angaben": "[GitHub-Releases](https://github.com/TauricResearch/TradingAgents/releases) mit SHA256SUMS"
          },
          {
            "Option": "Preis",
            "Angaben": "Code kostenlos unter Apache-2.0; Modell- und Datenanbieter haben eigene Bedingungen"
          },
          {
            "Option": "Website",
            "Angaben": "[tauric.ai](https://tauric.ai)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Angaben": "[tauric.ai/privacy](https://tauric.ai/privacy)"
          },
          {
            "Option": "Quellcode",
            "Angaben": "[GitHub](https://github.com/TauricResearch/TradingAgents)"
          }
        ],
        "note": "Ein Terminal ist erforderlich. Unter macOS muss eine im Browser geladene Datei laut Anleitung eventuell einmal in den Systemeinstellungen erlaubt werden."
      },
      "features": {
        "id": "key-features",
        "title": "Durch die Quellen belegte Funktionen",
        "content": [
          "**Diese Angaben stammen aus README, Dokumentation und Quellcode; nichts davon wurde hier ausgeführt.**"
        ],
        "items": [
          "**Lokale Modelle.** Adresse eines OpenAI-kompatiblen Servers und Modellname kommen in die Konfigurationsdatei.",
          "**Quellen.** Jede Zahl trägt eine Nummer, die auf Werkzeug, Datenherkunft und Datum verweist.",
          "**Sitzungen.** Jede Sitzung bleibt erhalten und lässt sich fortsetzen oder löschen.",
          "**Skripte.** Ein Einzelfrage-Modus gibt die Antwort aus, auf Wunsch als JSON.",
          "**Grenzen.** Zeit, Tokens und Schritte pro Frage lassen sich begrenzen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Einstellungen, Schlüssel und Sitzungen liegen in einem Ordner in Ihrem Benutzerverzeichnis.** Die Synchronisierung mit einem Tauric-Konto ist aus, bis Sie sie einschalten.",
          "Die Anleitung beschreibt eine tägliche Update-Prüfung ohne Kennung, die sich abschalten lässt. Laut [Datenschutzerklärung](https://tauric.ai/privacy) werden bei den Tauric-Diensten Eingaben, Ergebnisse und Aktivitäten erfasst und eventuell in den USA verarbeitet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben des Herausgebers; PromptQuorum hat keinen Netzwerkverkehr untersucht."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Tool",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Tool": "[Vibe-Research](/de/power-local-llm/vibe-research-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Browser-Werkbank für Aktienrecherche mit chinesischer Oberfläche"
          },
          {
            "Tool": "[Agent Zero](/de/power-local-llm/agent-zero-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Allgemeiner autonomer Agent ohne Finanzschwerpunkt"
          }
        ],
        "note": "Keines dieser Tools wurde gegen TradingAgents getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Läuft TradingAgents unter Windows?",
            "a": "Die Dokumentation nennt nur Builds für Linux (x64 und arm64) und macOS."
          },
          {
            "q": "Geht ein ChatGPT-Abo statt eines API-Keys?",
            "a": "Ja, die Dokumentation beschreibt die Anmeldung aus dem Terminal; Fragen zählen auf das Nutzungslimit des Abos."
          },
          {
            "q": "Sagt das Programm, was ich kaufen soll?",
            "a": "Es erzeugt Recherchetexte. Laut den Tauric-Bedingungen ist nichts davon Anlageberatung, die Entscheidung bleibt bei Ihnen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "TradingAgents passt zu Menschen, die sich im Terminal wohlfühlen, belegte Rechercheantworten wollen und einen Datendienst dahinter akzeptieren. Ein lokales Modell hält nur den Modellschritt auf Ihrem Server, nicht den Datenschritt. Prüfen Sie jede Zahl und lesen Sie keine Antwort als Anlageberatung."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Vibe-Research](/de/power-local-llm/vibe-research-review) — Aktienrecherche auf dem eigenen Rechner.",
          "[Agent Zero](/de/power-local-llm/agent-zero-review) — ein allgemeiner autonomer Agent.",
          "[Verzeichnis für lokale KI-Software](/de/directory) — weitere Tools für lokale KI."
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
    "title": "TradingAgents : ce qui fonctionne sans clé API Tauric",
    "seoTitle": "TradingAgents : ce qui fonctionne sans clé API Tauric",
    "intro": "TradingAgents est un agent en ligne de commande sous Apache-2.0, édité par Tauric Research, qui étudie entreprises et marchés et cite une source pour chaque chiffre. Un serveur de modèles local comme Ollama est accepté.",
    "metaDescription": "Avis TradingAgents : agent de recherche boursière open source dans le terminal. Un modèle local suffit, mais dépôts et actualités exigent une clé Tauric.",
    "twitterDescription": "Avis TradingAgents : agent de recherche boursière open source dans le terminal. Un modèle local suffit, mais dépôts et actualités exigent une clé Tauric.",
    "audience": "Développeurs et chercheurs autonomes sous macOS ou Linux qui veulent savoir ce qu’un modèle local couvre avant d’installer.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tradingagents avis",
    "targetKeywords": [
      "tradingagents avis",
      "tradingagents ollama",
      "tradingagents llm local",
      "clé api tauric",
      "agent ia recherche actions"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**TradingAgents est un agent de recherche dans le terminal capable d’utiliser un modèle sur votre propre serveur.** **La limite : sans clé API Tauric, son routage ne récupère que les cours, les prix quotidiens et les cotes de marchés prédictifs.**",
    "quickAnswerTop": {
      "fr": {
        "question": "TradingAgents fonctionne-t-il avec un modèle local seul ?",
        "answer": "Pour la partie modèle, oui : vLLM, Ollama et LM Studio fonctionnent via leur API de type OpenAI. Les données de marché viennent toujours d’internet, et les données d’entreprise détaillées exigent une clé Tauric.",
        "bullets": [
          "Version 1.0.4, publiée le 23 décembre 2026.",
          "Versions pour macOS et Linux ; aucune pour Windows.",
          "Recherche uniquement, pas un conseil en investissement."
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
        "label": "Avant d’installer TradingAgents",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que TradingAgents ?",
        "anchor": "what-is-tradingagents"
      },
      {
        "label": "Obtenir l’outil",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
            "text": "TradingAgents répond aux questions de marché dans le terminal avec des agents qui planifient, collectent et calculent."
          },
          {
            "type": "plain-terms",
            "text": "Vous interrogez une entreprise ou un marché, l’agent rassemble les chiffres, les confie à des sous-agents spécialisés et rédige une réponse avec des sources numérotées."
          }
        ],
        "items": [
          "Entretien : la version 1.0.4 est parue sur GitHub le 23 décembre 2026, aucun avertissement de projet délaissé ne s’applique.",
          "Spécialistes : actions, stratégie macro, recherche quantitative et analyse des risques.",
          "Sortie : rapport PDF ou transcription Markdown.",
          "Éditeur : Tauric Research ; ses conditions relèvent du droit californien."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur le site, le dépôt et les politiques officielles, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé TradingAgents. Rien ici n’est un conseil en investissement et aucun rendement n’est promis."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer TradingAgents",
        "content": "**Décidez d’où viendront vos données avant de choisir un modèle.**",
        "items": [
          "Données : comptes, dépôts réglementaires, actualités et séries macro ne sont servis que par l’API Tauric, selon la [table de routage](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts). Yahoo couvre cours et prix quotidiens.",
          "Quota : le niveau Standard offre 10 000 crédits par jour et 60 requêtes par minute, selon la [page des limites](https://docs.tauric.ai/get-started/limits-and-usage), qui n’en indique aucun prix.",
          "Confidentialité : le modèle choisi reçoit vos questions. Avec un fournisseur hébergé ou l’API Tauric, elles quittent votre machine.",
          "Exactitude : les [conditions de Tauric](https://tauric.ai/terms) indiquent que les sorties d’IA peuvent contenir des erreurs ou des résultats faux mais assurés.",
          "Alternative : [Vibe-Research](/fr/power-local-llm/vibe-research-review), un atelier dans le navigateur pour les actions chinoises, américaines et de Hong Kong."
        ],
        "note": "Toutes les indications ci-dessus proviennent des pages citées dans les sources."
      },
      "overview": {
        "id": "what-is-tradingagents",
        "title": "Qu’est-ce que TradingAgents ?",
        "content": [
          "**TradingAgents est un outil de recherche pour le terminal, publié par Tauric Research avec un [article sur les systèmes multi-agents de trading](https://arxiv.org/abs/2412.20138).** Vous tapez une question ; un agent principal planifie et peut solliciter quatre spécialistes.",
          "Seize méthodes sont fournies, comme une revue de résultats ou une valorisation par flux actualisés, et vous pouvez ajouter les vôtres en fichiers Markdown. Un mode plan montre la démarche avant exécution."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Obtenir l’outil",
        "content": [
          "**Le projet publie un exécutable unique que l’on installe avec une seule commande.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Script d’installation",
            "Détails": "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` (macOS et Linux)"
          },
          {
            "Option": "npm",
            "Détails": "`npm i -g @tauric/tradingagents`"
          },
          {
            "Option": "Fichiers de version",
            "Détails": "[versions GitHub](https://github.com/TauricResearch/TradingAgents/releases) avec SHA256SUMS"
          },
          {
            "Option": "Prix",
            "Détails": "Code gratuit sous Apache-2.0 ; les fournisseurs de modèles et de données ont leurs conditions"
          },
          {
            "Option": "Site web",
            "Détails": "[tauric.ai](https://tauric.ai)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "[tauric.ai/privacy](https://tauric.ai/privacy)"
          },
          {
            "Option": "Code source",
            "Détails": "[GitHub](https://github.com/TauricResearch/TradingAgents)"
          }
        ],
        "note": "Un terminal est nécessaire. Sous macOS, un fichier téléchargé par le navigateur peut devoir être autorisé une fois dans les réglages, précise le guide."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent du README, de la documentation et du code ; rien n’a été exécuté ici.**"
        ],
        "items": [
          "**Modèles locaux.** L’adresse d’un serveur compatible OpenAI et le nom du modèle vont dans le fichier de configuration.",
          "**Sources.** Chaque chiffre porte un numéro qui renvoie à l’outil, à l’origine et à la date.",
          "**Sessions.** Chaque session est conservée, reprenable ou supprimable.",
          "**Scripts.** Un mode à question unique imprime la réponse, au besoin en JSON.",
          "**Limites.** Durée, jetons et étapes peuvent être plafonnés."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Réglages, clés et sessions sont stockés dans un dossier de votre répertoire personnel.** La synchronisation avec un compte Tauric est désactivée tant que vous ne l’activez pas.",
          "Le guide décrit une vérification quotidienne des mises à jour sans identifiant, désactivable. La [politique de confidentialité](https://tauric.ai/privacy) des services Tauric indique que requêtes, résultats et activité y sont collectés et peuvent être traités aux États-Unis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Il s’agit des déclarations de l’éditeur ; PromptQuorum n’a pas analysé le trafic réseau."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[Vibe-Research](/fr/power-local-llm/vibe-research-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "MIT",
            "Différence principale": "Atelier dans le navigateur pour l’analyse d’actions, interface en chinois"
          },
          {
            "Outil": "[Agent Zero](/fr/power-local-llm/agent-zero-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "MIT",
            "Différence principale": "Agent autonome généraliste, sans spécialité financière"
          }
        ],
        "note": "Aucun de ces outils n’a été testé face à TradingAgents."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "TradingAgents fonctionne-t-il sous Windows ?",
            "a": "La documentation ne liste que des versions Linux (x64 et arm64) et macOS."
          },
          {
            "q": "Un abonnement ChatGPT peut-il remplacer une clé API ?",
            "a": "Oui, la documentation décrit la connexion depuis le terminal ; les questions comptent dans les limites de l’abonnement."
          },
          {
            "q": "Dira-t-il quoi acheter ?",
            "a": "Il produit du texte de recherche. Selon les conditions de Tauric, rien n’est un conseil en investissement et la décision reste la vôtre."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "TradingAgents convient aux personnes à l’aise dans un terminal qui veulent des réponses sourcées et acceptent un service de données derrière. Un modèle local garde l’étape du modèle chez vous, pas celle des données. Vérifiez chaque chiffre et ne lisez aucune réponse comme un conseil."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Vibe-Research](/fr/power-local-llm/vibe-research-review) — un atelier de recherche boursière sur votre ordinateur.",
          "[Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent autonome généraliste.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "title": "TradingAgents: qué funciona sin clave API de Tauric",
    "seoTitle": "TradingAgents: qué funciona sin clave API de Tauric",
    "intro": "TradingAgents es un agente de línea de comandos con licencia Apache-2.0, de Tauric Research, que investiga empresas y mercados y cita una fuente para cada cifra. Admite un servidor de modelos local como Ollama.",
    "metaDescription": "Análisis de TradingAgents: agente de investigación bursátil de código abierto en la terminal. Un modelo local sirve, pero las noticias piden clave.",
    "twitterDescription": "Análisis de TradingAgents: agente de investigación bursátil de código abierto en la terminal. Un modelo local sirve, pero las noticias piden clave.",
    "audience": "Desarrolladores e investigadores independientes en macOS o Linux que quieren saber qué cubre un modelo local antes de instalar.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tradingagents opiniones",
    "targetKeywords": [
      "tradingagents opiniones",
      "tradingagents ollama",
      "tradingagents llm local",
      "clave api tauric",
      "agente ia análisis de acciones"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**TradingAgents es un agente de investigación en la terminal que puede usar un modelo en tu propio servidor.** **La pega: sin clave de API de Tauric, su enrutado solo obtiene cotizaciones, precios diarios y probabilidades de mercados de predicción.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede TradingAgents funcionar solo con un modelo local?",
        "answer": "La parte del modelo sí: vLLM, Ollama y LM Studio funcionan mediante su API de estilo OpenAI. Los datos de mercado siguen llegando de internet y los datos de empresa detallados requieren una clave de Tauric.",
        "bullets": [
          "Versión 1.0.4, publicada el 23 de diciembre de 2026.",
          "Compilaciones para macOS y Linux; ninguna para Windows.",
          "Solo investigación, no asesoramiento de inversión."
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
        "label": "Antes de instalar TradingAgents",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es TradingAgents?",
        "anchor": "what-is-tradingagents"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
            "text": "TradingAgents responde preguntas de mercado en tu terminal con agentes que planifican, buscan datos y calculan."
          },
          {
            "type": "plain-terms",
            "text": "Preguntas por una empresa o un mercado, el agente reúne cifras, deja que subagentes especializados las revisen y redacta una respuesta con fuentes numeradas."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.0.4 salió en GitHub el 23 de diciembre de 2026, así que no procede aviso de proyecto abandonado.",
          "Especialistas: análisis de acciones, estrategia macro, investigación cuantitativa y riesgo.",
          "Salida: informe PDF o transcripción Markdown.",
          "Editor: Tauric Research; sus condiciones se rigen por la ley de California."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en la web, el repositorio y las políticas oficiales, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado TradingAgents. Nada aquí es asesoramiento de inversión ni se promete rentabilidad."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar TradingAgents",
        "content": "**Decide de dónde saldrán tus datos antes de elegir un modelo.**",
        "items": [
          "Datos: estados financieros, documentos regulatorios, noticias y series macro solo los sirve la API de Tauric, según la [tabla de enrutado](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts). Yahoo cubre cotizaciones y precios diarios.",
          "Cupo: el nivel Standard da 10.000 créditos al día y 60 solicitudes por minuto, según la [página de límites](https://docs.tauric.ai/get-started/limits-and-usage), que no indica precio.",
          "Privacidad: el modelo que elijas recibe tus preguntas. Con un proveedor alojado o la API de Tauric, salen de tu equipo.",
          "Precisión: las [condiciones de Tauric](https://tauric.ai/terms) dicen que la salida de la IA puede contener errores o resultados incorrectos expresados con seguridad.",
          "Alternativa: [Vibe-Research](/es/power-local-llm/vibe-research-review), un banco de trabajo en el navegador para acciones de China, EE. UU. y Hong Kong."
        ],
        "note": "Todo lo anterior procede de las páginas citadas en Fuentes."
      },
      "overview": {
        "id": "what-is-tradingagents",
        "title": "¿Qué es TradingAgents?",
        "content": [
          "**TradingAgents es una herramienta de investigación para la terminal que Tauric Research publica junto a un [artículo sobre marcos multiagente de trading](https://arxiv.org/abs/2412.20138).** Escribes una pregunta; un agente principal planifica y puede encargar trabajo a cuatro especialistas.",
          "Incluye dieciséis métodos, como una revisión de resultados o una valoración por flujo de caja descontado, y puedes añadir los tuyos como archivos Markdown. Un modo plan muestra el plan antes de ejecutarlo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Cómo conseguirlo",
        "content": [
          "**El proyecto publica un único ejecutable que se instala con un comando.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Script de instalación",
            "Detalles": "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` (macOS y Linux)"
          },
          {
            "Opción": "npm",
            "Detalles": "`npm i -g @tauric/tradingagents`"
          },
          {
            "Opción": "Archivos de versión",
            "Detalles": "[versiones en GitHub](https://github.com/TauricResearch/TradingAgents/releases) con SHA256SUMS"
          },
          {
            "Opción": "Precio",
            "Detalles": "Código gratuito bajo Apache-2.0; los proveedores de modelos y datos tienen sus condiciones"
          },
          {
            "Opción": "Sitio web",
            "Detalles": "[tauric.ai](https://tauric.ai)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "[tauric.ai/privacy](https://tauric.ai/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "[GitHub](https://github.com/TauricResearch/TradingAgents)"
          }
        ],
        "note": "Hace falta una terminal. En macOS, un archivo descargado desde el navegador puede necesitar permiso en los ajustes, según la guía."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Proceden del README, la documentación y el código; aquí no se ejecutó nada.**"
        ],
        "items": [
          "**Modelos locales.** La dirección de un servidor compatible con OpenAI y el nombre del modelo van en el archivo de configuración.",
          "**Fuentes.** Cada cifra lleva un número que remite a la herramienta, el origen y la fecha.",
          "**Sesiones.** Cada sesión se guarda y se puede reanudar o borrar.",
          "**Scripts.** Un modo de una pregunta imprime la respuesta, opcionalmente en JSON.",
          "**Límites.** Puedes limitar tiempo, tokens y pasos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Ajustes, claves y sesiones se guardan en una carpeta de tu directorio personal.** La sincronización con una cuenta de Tauric está desactivada hasta que la actives.",
          "La guía describe una comprobación diaria de actualizaciones sin identificador y desactivable. La [política de privacidad](https://tauric.ai/privacy) de los servicios de Tauric indica que allí se recogen consultas, resultados y actividad y que pueden tratarse en Estados Unidos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del editor; PromptQuorum no ha inspeccionado el tráfico de red."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "Herramienta": "[Vibe-Research](/es/power-local-llm/vibe-research-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "MIT",
            "Diferencia clave": "Banco de trabajo en el navegador para acciones, con interfaz en chino"
          },
          {
            "Herramienta": "[Agent Zero](/es/power-local-llm/agent-zero-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "MIT",
            "Diferencia clave": "Agente autónomo generalista, sin especialidad financiera"
          }
        ],
        "note": "Ninguna de estas herramientas se probó frente a TradingAgents."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Funciona TradingAgents en Windows?",
            "a": "La documentación solo enumera compilaciones para Linux (x64 y arm64) y macOS."
          },
          {
            "q": "¿Sirve un plan de ChatGPT en lugar de una clave de API?",
            "a": "Sí, la documentación describe el inicio de sesión desde la terminal; las preguntas cuentan para los límites del plan."
          },
          {
            "q": "¿Me dirá qué comprar?",
            "a": "Produce texto de investigación. Según las condiciones de Tauric, nada es asesoramiento de inversión y la decisión es tuya."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "TradingAgents encaja con quien se maneja en la terminal, quiere respuestas con fuentes y acepta un servicio de datos detrás. Un modelo local mantiene en tu servidor el paso del modelo, no el de los datos. Verifica cada cifra y no leas ninguna respuesta como asesoramiento."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Vibe-Research](/es/power-local-llm/vibe-research-review) — investigación bursátil en tu ordenador.",
          "[Agent Zero](/es/power-local-llm/agent-zero-review) — un agente autónomo generalista.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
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
    "title": "TradingAgents: o que funciona sem a chave Tauric",
    "seoTitle": "TradingAgents: o que funciona sem a chave Tauric",
    "intro": "O TradingAgents é um agente de linha de comando sob Apache-2.0, da Tauric Research, que pesquisa empresas e mercados e cita uma fonte para cada número. Ele aceita um servidor de modelos local como o Ollama.",
    "metaDescription": "Análise do TradingAgents: agente de pesquisa de mercado open source no terminal. Um modelo local funciona, mas notícias pedem chave da API Tauric.",
    "twitterDescription": "Análise do TradingAgents: agente de pesquisa de mercado open source no terminal. Um modelo local funciona, mas notícias pedem chave da API Tauric.",
    "audience": "Desenvolvedores e pesquisadores independentes em macOS ou Linux que querem saber o que um modelo local cobre antes de instalar.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tradingagents análise",
    "targetKeywords": [
      "tradingagents análise",
      "tradingagents ollama",
      "tradingagents llm local",
      "chave api tauric",
      "agente ia pesquisa de ações"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**O TradingAgents é um agente de pesquisa no terminal que pode usar um modelo no seu próprio servidor.** **O porém: sem uma chave da API Tauric, o roteamento só busca cotações, preços diários e probabilidades de mercados de previsão.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O TradingAgents funciona só com um modelo local?",
        "answer": "A parte do modelo sim: vLLM, Ollama e LM Studio funcionam pela API no estilo OpenAI. Os dados de mercado continuam vindo da internet, e os dados detalhados de empresas exigem uma chave Tauric.",
        "bullets": [
          "Versão 1.0.4, lançada em 23 de dezembro de 2026.",
          "Versões para macOS e Linux; nenhuma para Windows.",
          "Apenas pesquisa, não é recomendação de investimento."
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
        "label": "Antes de instalar o TradingAgents",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o TradingAgents?",
        "anchor": "what-is-tradingagents"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
            "text": "O TradingAgents responde perguntas de mercado no terminal com agentes que planejam, buscam dados e calculam."
          },
          {
            "type": "plain-terms",
            "text": "Você pergunta sobre uma empresa ou um mercado, o agente reúne números, deixa subagentes especializados analisarem e escreve uma resposta com fontes numeradas."
          }
        ],
        "items": [
          "Manutenção: a versão 1.0.4 saiu no GitHub em 23 de dezembro de 2026, portanto não há aviso de projeto parado.",
          "Especialistas: ações, estratégia macro, pesquisa quantitativa e análise de risco.",
          "Saída: relatório PDF ou transcrição em Markdown.",
          "Publicador: Tauric Research; os termos seguem a lei da Califórnia."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no site, no repositório e nas políticas oficiais, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o TradingAgents. Nada aqui é recomendação de investimento, e nenhum retorno é prometido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o TradingAgents",
        "content": "**Decida de onde virão os dados antes de escolher um modelo.**",
        "items": [
          "Dados: demonstrações, documentos regulatórios, notícias e séries macro são fornecidos apenas pela API Tauric, segundo a [tabela de roteamento](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts). O Yahoo cobre cotações e preços diários.",
          "Cota: o nível Standard oferece 10.000 créditos por dia e 60 requisições por minuto, segundo a [página de limites](https://docs.tauric.ai/get-started/limits-and-usage), que não informa preço.",
          "Privacidade: o modelo escolhido recebe suas perguntas. Com um provedor hospedado ou a API Tauric, elas saem do seu computador.",
          "Precisão: os [termos da Tauric](https://tauric.ai/terms) dizem que a saída de IA pode conter erros ou resultados incorretos ditos com convicção.",
          "Alternativa: [Vibe-Research](/pt/power-local-llm/vibe-research-review), uma bancada no navegador para ações da China, dos EUA e de Hong Kong."
        ],
        "note": "Tudo o que está acima vem das páginas listadas em Fontes."
      },
      "overview": {
        "id": "what-is-tradingagents",
        "title": "O que é o TradingAgents?",
        "content": [
          "**O TradingAgents é uma ferramenta de pesquisa para o terminal, publicada pela Tauric Research junto de um [artigo sobre estruturas multiagente de trading](https://arxiv.org/abs/2412.20138).** Você digita uma pergunta; um agente principal planeja e pode acionar quatro especialistas.",
          "Vêm dezesseis métodos, como revisão de resultados ou avaliação por fluxo de caixa descontado, e você pode criar os seus em arquivos Markdown. Um modo de plano mostra o roteiro antes de executar."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Como obter",
        "content": [
          "**O projeto publica um único executável, instalado com um comando.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Script de instalação",
            "Detalhes": "`curl -fsSL https://tauric.ai/tradingagents/install.sh | sh` (macOS e Linux)"
          },
          {
            "Opção": "npm",
            "Detalhes": "`npm i -g @tauric/tradingagents`"
          },
          {
            "Opção": "Arquivos de release",
            "Detalhes": "[releases no GitHub](https://github.com/TauricResearch/TradingAgents/releases) com SHA256SUMS"
          },
          {
            "Opção": "Preço",
            "Detalhes": "Código gratuito sob Apache-2.0; provedores de modelos e dados têm seus próprios termos"
          },
          {
            "Opção": "Site",
            "Detalhes": "[tauric.ai](https://tauric.ai)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "[tauric.ai/privacy](https://tauric.ai/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "[GitHub](https://github.com/TauricResearch/TradingAgents)"
          }
        ],
        "note": "É preciso usar o terminal. No macOS, um arquivo baixado pelo navegador pode precisar ser liberado nos ajustes, diz o guia."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Vêm do README, da documentação e do código; nada foi executado aqui.**"
        ],
        "items": [
          "**Modelos locais.** O endereço de um servidor compatível com OpenAI e o nome do modelo vão no arquivo de configuração.",
          "**Fontes.** Cada número leva uma marca que aponta a ferramenta, a origem e a data.",
          "**Sessões.** Cada sessão é guardada e pode ser retomada ou apagada.",
          "**Scripts.** Um modo de pergunta única imprime a resposta, se quiser em JSON.",
          "**Limites.** Dá para limitar tempo, tokens e passos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Configurações, chaves e sessões ficam em uma pasta do seu diretório pessoal.** A sincronização com uma conta Tauric fica desligada até você ativar.",
          "O guia descreve uma verificação diária de atualização sem identificador e que pode ser desligada. A [política de privacidade](https://tauric.ai/privacy) dos serviços Tauric diz que ali são coletados pedidos, resultados e atividade, que podem ser processados nos Estados Unidos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do publicador; a PromptQuorum não inspecionou o tráfego de rede."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[Vibe-Research](/pt/power-local-llm/vibe-research-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Bancada no navegador para pesquisa de ações, com interface em chinês"
          },
          {
            "Ferramenta": "[Agent Zero](/pt/power-local-llm/agent-zero-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "MIT",
            "Principal diferença": "Agente autônomo genérico, sem foco em finanças"
          }
        ],
        "note": "Nenhuma dessas ferramentas foi testada contra o TradingAgents."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O TradingAgents roda no Windows?",
            "a": "A documentação lista apenas versões para Linux (x64 e arm64) e macOS."
          },
          {
            "q": "Um plano do ChatGPT substitui a chave de API?",
            "a": "Sim, a documentação descreve o login pelo terminal; as perguntas contam nos limites do plano."
          },
          {
            "q": "Ele vai dizer o que comprar?",
            "a": "Ele produz texto de pesquisa. Pelos termos da Tauric, nada é recomendação de investimento, e a decisão é sua."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O TradingAgents serve a quem se sente à vontade no terminal, quer respostas com fontes e aceita um serviço de dados por trás. Um modelo local mantém no seu servidor a etapa do modelo, não a dos dados. Confira cada número e não leia nenhuma resposta como recomendação."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Vibe-Research](/pt/power-local-llm/vibe-research-review) — pesquisa de ações no seu computador.",
          "[Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente autônomo genérico.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "title": "TradingAgentsレビュー：Tauricキーなしで何ができるか",
    "seoTitle": "TradingAgentsレビュー：Tauricキーなしで何ができるか",
    "intro": "TradingAgentsは、Tauric ResearchがApache-2.0で公開するコマンドライン型のエージェントです。企業や市場を調べ、数値ごとに出典を示します。Ollamaなどのローカルモデルサーバーも指定できます。",
    "metaDescription": "TradingAgentsレビュー。端末で動くオープンソースの市場調査エージェントです。ローカルモデルは使えますが、開示資料やニュースにはTauricのAPIキーが必要です。",
    "twitterDescription": "TradingAgentsレビュー。端末で動くオープンソースの市場調査エージェントです。ローカルモデルは使えますが、開示資料やニュースにはTauricのAPIキーが必要です。",
    "audience": "導入前にローカルモデルでどこまで使えるかを知りたい、macOSやLinuxの開発者と個人の調査者。",
    "readTime": "4分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tradingagents レビュー",
    "targetKeywords": [
      "tradingagents レビュー",
      "tradingagents ollama",
      "tradingagents ローカルllm",
      "tauric apiキー",
      "ai 株式調査 エージェント"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**TradingAgentsは、自分のサーバーのモデルも使える端末向け調査エージェントです。** **注意点は、TauricのAPIキーがないと取得できるのが株価、日足、予測市場のオッズに限られることです。**",
    "quickAnswerTop": {
      "ja": {
        "question": "TradingAgentsはローカルモデルだけで動きますか？",
        "answer": "モデル部分は可能です。vLLM、Ollama、LM StudioをOpenAI互換APIで利用できます。ただし市場データはインターネットから取得し、詳しい企業データにはTauricのAPIキーが必要です。",
        "bullets": [
          "バージョン1.0.4（2026年12月23日公開）。",
          "ビルドはmacOSとLinux向けで、Windows版の記載はありません。",
          "調査用であり、投資助言ではありません。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "TradingAgentsを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "TradingAgentsとは",
        "anchor": "what-is-tradingagents"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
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
            "text": "TradingAgentsは、計画・データ取得・計算を行うエージェントが端末で市場の質問に答えるツールです。"
          },
          {
            "type": "plain-terms",
            "text": "企業や市場について質問すると、エージェントが数値を集め、専門のサブエージェントに確認させて、番号付きの出典がある回答を書きます。"
          }
        ],
        "items": [
          "保守状況：バージョン1.0.4が2026年12月23日にGitHubで公開されており、放置プロジェクトの警告は該当しません。",
          "専門担当は株式調査、マクロ戦略、クオンツ、リスク分析の4つです。",
          "出力はPDFレポートまたはMarkdownの記録です。",
          "公開元はTauric Researchで、利用規約の準拠法はカリフォルニア州法です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本レビューは公式サイト、リポジトリ、各ポリシー（2026年12月25日閲覧）に基づきます。PromptQuorumはTradingAgentsを導入・テストしていません。本記事は投資助言ではなく、収益を約束するものでもありません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "TradingAgentsを入れる前に",
        "content": "**モデルを選ぶ前に、データの取得元を決めてください。**",
        "items": [
          "データ：[ルーティング表](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts)によると、財務諸表、開示資料、ニュース、マクロ系列はTauric APIだけが提供します。Yahooは株価と日足のみです。",
          "利用枠：[制限ページ](https://docs.tauric.ai/get-started/limits-and-usage)によると標準ティアは1日10,000クレジット、毎分60リクエストです。同ページに料金の記載はありません。",
          "プライバシー：質問は選んだモデルに送られます。外部事業者やTauric APIを使うと手元の端末の外に出ます。",
          "正確性：[Tauricの利用規約](https://tauric.ai/terms)は、AIの出力に誤りや自信ありげな誤答が含まれうるとしています。",
          "代替：中国・米国・香港株向けのブラウザー型ツール[Vibe-Research](/ja/power-local-llm/vibe-research-review)。"
        ],
        "note": "上記の内容はすべて「情報源」に挙げたページに基づきます。"
      },
      "overview": {
        "id": "what-is-tradingagents",
        "title": "TradingAgentsとは",
        "content": [
          "**TradingAgentsは端末向けの調査ツールで、Tauric Researchが[マルチエージェント取引フレームワークの論文](https://arxiv.org/abs/2412.20138)とともに公開しています。** 質問を入力すると、主エージェントが計画し、4つの専門担当に依頼できます。",
          "決算レビューやDCF評価など16の調査手順が同梱され、独自の手順もMarkdownファイルで追加できます。プランモードでは実行前に調査計画を確認できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "入手方法",
        "content": [
          "**配布物は単一の実行ファイルで、端末のコマンド1つで導入できます。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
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
        "note": "端末の操作が必要です。macOSではブラウザーで入手したファイルをシステム設定で一度許可する場合があると案内されています。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できた機能",
        "content": [
          "**以下はREADME、ドキュメント、ソースコードに基づくもので、当サイトでは実行していません。**"
        ],
        "items": [
          "**ローカルモデル。** OpenAI互換サーバーのアドレスとモデル名を設定ファイルに書きます。",
          "**出典表示。** 各数値の番号が、ツール、データの出所、日付を指します。",
          "**セッション。** すべて保存され、再開や削除ができます。",
          "**スクリプト利用。** 1問モードは回答を出力し、JSONも選べます。",
          "**上限設定。** 質問ごとの時間、トークン、手順数を制限できます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**設定、キー、セッションはホームディレクトリのフォルダーに保存されます。** Tauricアカウントへの同期は、有効にするまでオフです。",
          "導入ガイドによると、更新確認は1日1回で識別子を送らず、無効化できます。Tauricのサービス向け[プライバシーポリシー](https://tauric.ai/privacy)は、入力内容、結果、利用記録を収集し、米国で処理する場合があるとしています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは公開元の説明であり、PromptQuorumは通信内容を検査していません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "ツール",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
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
        "note": "いずれもTradingAgentsと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Windowsで使えますか？",
            "a": "ドキュメントに記載されたビルドはLinux（x64・arm64）とmacOSのみです。"
          },
          {
            "q": "APIキーの代わりにChatGPTの契約は使えますか？",
            "a": "はい。端末からサインインする方法が案内されており、質問は契約の利用上限に数えられます。"
          },
          {
            "q": "何を買うべきか教えてくれますか？",
            "a": "出力は調査の文章です。Tauricの規約はサービスのいかなる内容も投資助言ではないとしており、判断はご自身に委ねられます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "TradingAgentsは、端末操作に慣れていて出典付きの調査回答を求め、背後のデータサービスを受け入れられる人に向いています。ローカルモデルで手元に残るのはモデル処理だけで、データ取得は別です。数値は必ず確認し、回答を投資助言と受け取らないでください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Vibe-Research](/ja/power-local-llm/vibe-research-review)：手元の端末で使う株式調査ツール。",
          "[Agent Zero](/ja/power-local-llm/agent-zero-review)：汎用の自律エージェント。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — その他のローカルAIツール。"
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
    "title": "TradingAgents 评测：无 Tauric 密钥能做什么",
    "seoTitle": "TradingAgents 评测：无 Tauric 密钥能做什么",
    "intro": "TradingAgents 是 Tauric Research 以 Apache-2.0 发布的命令行智能体，用于研究公司和市场，并为每个数字标注来源。它支持接入 Ollama 等本地模型服务器。",
    "metaDescription": "TradingAgents 评测：在终端运行的开源市场研究智能体。可以用本地模型，但财报文件、公司资料和新闻需要 Tauric API 密钥。本文不构成投资建议，请自行核对数据。",
    "twitterDescription": "TradingAgents 评测：在终端运行的开源市场研究智能体。可以用本地模型，但财报文件、公司资料和新闻需要 Tauric API 密钥。本文不构成投资建议，请自行核对数据。",
    "audience": "想在安装前了解本地模型能覆盖到什么程度的 macOS、Linux 开发者和个人研究者。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tradingagents 评测",
    "targetKeywords": [
      "tradingagents 评测",
      "tradingagents ollama",
      "tradingagents 本地模型",
      "tauric api 密钥",
      "ai 股票研究智能体"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**TradingAgents 是一款终端研究智能体，可以使用你自己服务器上的模型。** **限制在于：没有 Tauric API 密钥时，它只能获取行情、日线价格和预测市场赔率。**",
    "quickAnswerTop": {
      "zh": {
        "question": "TradingAgents 能只靠本地模型运行吗？",
        "answer": "模型部分可以：vLLM、Ollama 和 LM Studio 可通过 OpenAI 兼容接口接入。市场数据仍需联网获取，详细的公司数据需要 Tauric API 密钥。",
        "bullets": [
          "版本 1.0.4，发布于 2026年12月23日。",
          "提供 macOS 和 Linux 版本，未列出 Windows 版本。",
          "仅供研究，不是投资建议。"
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
        "label": "安装 TradingAgents 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "TradingAgents 是什么",
        "anchor": "what-is-tradingagents"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "来源可证实的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "竞品与替代方案",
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
            "text": "TradingAgents 在终端里用会规划、取数和计算的智能体回答市场问题。"
          },
          {
            "type": "plain-terms",
            "text": "你询问某家公司或某个市场，智能体收集数据，交给专门的子智能体分析，再写出带编号来源的回答。"
          }
        ],
        "items": [
          "维护情况：1.0.4 版于 2026年12月23日在 GitHub 发布，无需给出项目停滞警告。",
          "专门角色：股票研究、宏观策略、量化研究和风险分析。",
          "输出：PDF 报告或 Markdown 记录。",
          "发布方：Tauric Research，其服务条款适用加州法律。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据官网、代码仓库和政策页面（2026年12月25日查阅）。PromptQuorum 未安装或测试 TradingAgents。本文不构成投资建议，也不承诺任何收益。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 TradingAgents 之前",
        "content": "**选模型之前，先想清楚数据从哪里来。**",
        "items": [
          "数据：根据[路由表](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts)，财务报表、监管文件、新闻和宏观序列只由 Tauric API 提供；Yahoo 仅提供行情和日线价格。",
          "额度：[限制页面](https://docs.tauric.ai/get-started/limits-and-usage)显示标准档每天 10,000 积分、每分钟 60 次请求，该页面未标明价格。",
          "隐私：你的问题会发送给所选模型。使用托管服务商或 Tauric API 时，内容会离开本机。",
          "准确性：[Tauric 条款](https://tauric.ai/terms)指出，AI 输出可能包含错误，或语气肯定但结果错误。",
          "替代方案：面向 A 股、美股和港股的浏览器工作台 [Vibe-Research](/zh/power-local-llm/vibe-research-review)。"
        ],
        "note": "以上内容均来自“来源”中列出的页面。"
      },
      "overview": {
        "id": "what-is-tradingagents",
        "title": "TradingAgents 是什么",
        "content": [
          "**TradingAgents 是面向终端的研究工具，由 Tauric Research 随[一篇多智能体交易框架论文](https://arxiv.org/abs/2412.20138)一起发布。** 你输入问题，主智能体负责规划，并可调用四个专门角色。",
          "内置十六种研究方法，例如财报回顾或现金流折现估值，也可以用 Markdown 文件添加自己的方法。计划模式会在执行前展示研究计划。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "获取方式",
        "content": [
          "**项目提供单个可执行文件，用一条终端命令即可安装。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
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
        "note": "需要使用终端。安装指南提到，macOS 上通过浏览器下载的文件可能需要在系统设置中放行一次。"
      },
      "features": {
        "id": "key-features",
        "title": "来源可证实的功能",
        "content": [
          "**以下内容来自 README、文档和源代码，本站未运行验证。**"
        ],
        "items": [
          "**本地模型。** 在配置文件中填写 OpenAI 兼容服务器地址和模型名称。",
          "**来源标注。** 每个数字的编号指向所用工具、数据出处和日期。",
          "**会话。** 所有会话都会保存，可继续或删除。",
          "**脚本调用。** 单问题模式直接输出回答，可选 JSON。",
          "**上限。** 可限制每个问题的时间、token 和步骤数。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**设置、密钥和会话保存在用户主目录下的文件夹中。** 与 Tauric 账户同步默认关闭，需手动开启。",
          "安装指南称每天检查一次更新，不发送标识符，且可以关闭。Tauric 服务的[隐私政策](https://tauric.ai/privacy)表示会收集提问、结果和使用记录，并可能在美国处理。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为发布方的说明，PromptQuorum 未检查网络流量。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "工具",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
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
        "note": "以上工具均未与 TradingAgents 做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "TradingAgents 能在 Windows 上运行吗？",
            "a": "文档只列出 Linux（x64 和 arm64）和 macOS 版本。"
          },
          {
            "q": "可以用 ChatGPT 订阅代替 API 密钥吗？",
            "a": "可以，文档介绍了从终端登录的方式，提问会计入订阅的用量限制。"
          },
          {
            "q": "它会告诉我该买什么吗？",
            "a": "它生成的是研究文字。Tauric 条款写明其服务中的任何内容都不是投资建议，决定由你自己作出。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "TradingAgents 适合习惯终端、想要带来源的研究回答、并能接受背后数据服务的用户。本地模型只让模型推理留在你的服务器上，取数环节并不在本地。请核对每个数字，不要把任何回答当作投资建议。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Vibe-Research](/zh/power-local-llm/vibe-research-review)：在本机运行的股票研究工作台。",
          "[Agent Zero](/zh/power-local-llm/agent-zero-review)：通用自主智能体。",
          "[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。"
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
    "title": "مراجعة TradingAgents: ما الذي يعمل دون مفتاح Tauric API",
    "seoTitle": "مراجعة TradingAgents: ما الذي يعمل دون مفتاح Tauric API",
    "intro": "TradingAgents وكيل يعمل من سطر الأوامر بترخيص Apache-2.0 من Tauric Research، يبحث في الشركات والأسواق ويذكر مصدرًا لكل رقم. ويقبل خادم نماذج محليًا مثل Ollama.",
    "metaDescription": "مراجعة TradingAgents: وكيل مفتوح المصدر لبحث الأسواق في الطرفية. يعمل مع نموذج محلي، لكن الإفصاحات والأخبار تحتاج مفتاح Tauric API.",
    "twitterDescription": "مراجعة TradingAgents: وكيل مفتوح المصدر لبحث الأسواق في الطرفية. يعمل مع نموذج محلي، لكن الإفصاحات والأخبار تحتاج مفتاح Tauric API.",
    "audience": "المطورون والباحثون المستقلون على macOS أو Linux الذين يريدون معرفة ما يغطيه النموذج المحلي قبل التثبيت.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة tradingagents",
    "targetKeywords": [
      "مراجعة tradingagents",
      "tradingagents ollama",
      "tradingagents نموذج محلي",
      "مفتاح tauric api",
      "وكيل ذكاء اصطناعي لأبحاث الأسهم"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**TradingAgents وكيل بحث في الطرفية يمكنه استخدام نموذج على خادمك الخاص.** **القيد: دون مفتاح Tauric API لا يجلب سوى الأسعار اللحظية والأسعار اليومية واحتمالات أسواق التنبؤ.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل TradingAgents بنموذج محلي فقط؟",
        "answer": "جزء النموذج نعم: تعمل vLLM وOllama وLM Studio عبر واجهة متوافقة مع OpenAI. لكن بيانات السوق تأتي من الإنترنت، وبيانات الشركات التفصيلية تتطلب مفتاح Tauric.",
        "bullets": [
          "الإصدار 1.0.4 صدر في 23 ديسمبر 2026.",
          "نسخ لنظامي macOS وLinux، ولا توجد نسخة Windows مذكورة.",
          "للبحث فقط وليس نصيحة استثمارية."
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
        "label": "قبل تثبيت TradingAgents",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو TradingAgents؟",
        "anchor": "what-is-tradingagents"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
            "text": "يجيب TradingAgents عن أسئلة السوق في الطرفية بوكلاء يخططون ويجلبون البيانات ويحسبون."
          },
          {
            "type": "plain-terms",
            "text": "تسأل عن شركة أو سوق، فيجمع الوكيل الأرقام ويكلف وكلاء متخصصين بفحصها ثم يكتب إجابة بمصادر مرقمة."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.0.4 على GitHub في 23 ديسمبر 2026، فلا ينطبق تحذير المشروع المهمل.",
          "المتخصصون: أبحاث الأسهم والاقتصاد الكلي والتحليل الكمي وتحليل المخاطر.",
          "المخرجات: تقرير PDF أو سجل Markdown.",
          "الناشر: Tauric Research، وتخضع شروطها لقانون كاليفورنيا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند المراجعة إلى الموقع والمستودع والسياسات الرسمية كما قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum أداة TradingAgents ولم تختبرها. لا شيء هنا نصيحة استثمارية ولا وعد بأي عائد."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت TradingAgents",
        "content": "**حدد مصدر بياناتك قبل اختيار النموذج.**",
        "items": [
          "البيانات: وفق [جدول التوجيه](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts) لا توفر القوائم المالية والإفصاحات والأخبار والسلاسل الكلية إلا واجهة Tauric، أما Yahoo فيغطي الأسعار اللحظية واليومية.",
          "الحصة: تمنح الفئة القياسية 10,000 رصيد يوميًا و60 طلبًا في الدقيقة حسب [صفحة الحدود](https://docs.tauric.ai/get-started/limits-and-usage) التي لا تذكر لها سعرًا.",
          "الخصوصية: يتلقى النموذج الذي تختاره أسئلتك، ومع مزود مستضاف أو واجهة Tauric تغادر جهازك.",
          "الدقة: تقول [شروط Tauric](https://tauric.ai/terms) إن مخرجات الذكاء الاصطناعي قد تتضمن أخطاء أو نتائج خاطئة تبدو واثقة.",
          "البديل: [Vibe-Research](/ar/power-local-llm/vibe-research-review)، منصة في المتصفح لأسهم الصين والولايات المتحدة وهونغ كونغ."
        ],
        "note": "كل ما ورد أعلاه مأخوذ من الصفحات المذكورة في المصادر."
      },
      "overview": {
        "id": "what-is-tradingagents",
        "title": "ما هو TradingAgents؟",
        "content": [
          "**TradingAgents أداة بحث للطرفية تنشرها Tauric Research مع [ورقة علمية عن أطر التداول متعددة الوكلاء](https://arxiv.org/abs/2412.20138).** تكتب سؤالًا فيخطط الوكيل الرئيسي ويمكنه تكليف أربعة متخصصين.",
          "تأتي معها ست عشرة طريقة بحث، مثل مراجعة الأرباح أو التقييم بالتدفقات النقدية المخصومة، ويمكنك إضافة طرقك بملفات Markdown. ويعرض وضع التخطيط الخطة قبل تنفيذها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "طريقة الحصول عليه",
        "content": [
          "**ينشر المشروع ملفًا تنفيذيًا واحدًا يُثبَّت بأمر واحد.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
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
        "note": "يلزم استخدام الطرفية. وعلى macOS قد يلزم السماح مرة واحدة بملف نُزّل عبر المتصفح من إعدادات النظام، بحسب الدليل."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**مستمدة من ملف README والتوثيق والشيفرة، ولم يُشغَّل شيء منها هنا.**"
        ],
        "items": [
          "**النماذج المحلية.** تضع عنوان خادم متوافق مع OpenAI واسم النموذج في ملف الإعداد.",
          "**المصادر.** يحمل كل رقم مرجعًا إلى الأداة ومصدر البيانات والتاريخ.",
          "**الجلسات.** تُحفظ كل جلسة ويمكن استئنافها أو حذفها.",
          "**البرمجة النصية.** وضع السؤال الواحد يطبع الإجابة، ويمكن بصيغة JSON.",
          "**الحدود.** يمكن تقييد الوقت والرموز والخطوات."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تُحفظ الإعدادات والمفاتيح والجلسات في مجلد ضمن دليلك الشخصي.** والمزامنة مع حساب Tauric متوقفة حتى تفعّلها.",
          "يصف دليل التثبيت فحصًا يوميًا للتحديثات دون معرّف ويمكن إيقافه. وتقول [سياسة الخصوصية](https://tauric.ai/privacy) لخدمات Tauric إنها تجمع الطلبات والنتائج وسجل النشاط وقد تعالجها في الولايات المتحدة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات الناشر، ولم تفحص PromptQuorum حركة الشبكة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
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
        "note": "لم تُختبر أي من هذه الأدوات مقابل TradingAgents."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يعمل TradingAgents على Windows؟",
            "a": "لا يذكر التوثيق إلا نسخ Linux (x64 وarm64) وmacOS."
          },
          {
            "q": "هل يغني اشتراك ChatGPT عن مفتاح API؟",
            "a": "نعم، يصف التوثيق تسجيل الدخول من الطرفية، وتُحتسب الأسئلة ضمن حدود الاشتراك."
          },
          {
            "q": "هل سيخبرني ماذا أشتري؟",
            "a": "ينتج نصوصًا بحثية. وتنص شروط Tauric على أن لا شيء في خدماتها نصيحة استثمارية، والقرار لك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب TradingAgents من يرتاح للطرفية ويريد إجابات موثقة المصادر ويقبل خدمة بيانات خلفها. النموذج المحلي يُبقي خطوة النموذج على خادمك لا خطوة البيانات. تحقق من كل رقم ولا تعامل أي إجابة كنصيحة استثمارية."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Vibe-Research](/ar/power-local-llm/vibe-research-review) — منصة لأبحاث الأسهم على حاسوبك.",
          "[Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستقل عام.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "title": "TradingAgents 리뷰: Tauric 키 없이 되는 것",
    "seoTitle": "TradingAgents 리뷰: Tauric 키 없이 되는 것",
    "intro": "TradingAgents는 Tauric Research가 Apache-2.0으로 공개한 명령줄 에이전트입니다. 기업과 시장을 조사하고 수치마다 출처를 표시하며, Ollama 같은 로컬 모델 서버를 연결할 수 있습니다.",
    "metaDescription": "TradingAgents 리뷰. 터미널에서 실행하는 오픈소스 시장 조사 에이전트입니다. 로컬 모델은 쓸 수 있지만 공시와 뉴스에는 Tauric API 키가 필요합니다. 투자 조언이 아닙니다.",
    "twitterDescription": "TradingAgents 리뷰. 터미널에서 실행하는 오픈소스 시장 조사 에이전트입니다. 로컬 모델은 쓸 수 있지만 공시와 뉴스에는 Tauric API 키가 필요합니다. 투자 조언이 아닙니다.",
    "audience": "설치 전에 로컬 모델로 어디까지 되는지 알고 싶은 macOS, Linux 개발자와 개인 조사자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "tradingagents 리뷰",
    "targetKeywords": [
      "tradingagents 리뷰",
      "tradingagents ollama",
      "tradingagents 로컬 llm",
      "tauric api 키",
      "ai 주식 조사 에이전트"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "macOS",
      "Linux"
    ],
    "leadAnswerBlock": "**TradingAgents는 자체 서버의 모델도 사용할 수 있는 터미널 조사 에이전트입니다.** **주의할 점은 Tauric API 키가 없으면 시세, 일별 가격, 예측 시장 확률만 가져온다는 것입니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "TradingAgents는 로컬 모델만으로 실행됩니까?",
        "answer": "모델 부분은 가능합니다. vLLM, Ollama, LM Studio를 OpenAI 호환 API로 연결합니다. 다만 시장 데이터는 인터넷에서 받고, 상세 기업 데이터에는 Tauric API 키가 필요합니다.",
        "bullets": [
          "버전 1.0.4, 2026년 12월 23일 공개.",
          "macOS와 Linux용 빌드만 있고 Windows 빌드는 없습니다.",
          "조사용이며 투자 조언이 아닙니다."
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
        "label": "TradingAgents 설치 전에 확인할 것",
        "anchor": "before-you-install"
      },
      {
        "label": "TradingAgents이란",
        "anchor": "what-is-tradingagents"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "출처로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 도구와 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "결론",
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
            "text": "TradingAgents는 계획, 데이터 수집, 계산을 하는 에이전트로 터미널에서 시장 질문에 답합니다."
          },
          {
            "type": "plain-terms",
            "text": "기업이나 시장을 물으면 에이전트가 수치를 모으고 전문 하위 에이전트에게 검토시킨 뒤 번호가 붙은 출처와 함께 답을 작성합니다."
          }
        ],
        "items": [
          "유지 관리: 버전 1.0.4가 2026년 12월 23일 GitHub에 공개되어 방치 경고 대상이 아닙니다.",
          "전문 담당: 주식 조사, 거시 전략, 퀀트 조사, 위험 분석.",
          "출력: PDF 보고서 또는 Markdown 기록.",
          "배포사: Tauric Research이며 약관에는 캘리포니아주 법이 적용됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 확인한 공식 사이트, 저장소, 정책 문서를 바탕으로 합니다. PromptQuorum은 TradingAgents를 설치하거나 시험하지 않았습니다. 이 글은 투자 조언이 아니며 어떤 수익도 약속하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "TradingAgents 설치 전에 확인할 것",
        "content": "**모델을 고르기 전에 데이터를 어디서 받을지부터 정하십시오.**",
        "items": [
          "데이터: [라우팅 표](https://github.com/TauricResearch/TradingAgents/blob/main/src/data/routes.ts)에 따르면 재무제표, 공시, 뉴스, 거시 지표는 Tauric API만 제공하며 Yahoo는 시세와 일별 가격만 담당합니다.",
          "사용량: [제한 안내](https://docs.tauric.ai/get-started/limits-and-usage)에 따르면 기본 등급은 하루 10,000 크레딧, 분당 60건이며 해당 페이지에 가격은 없습니다.",
          "개인정보: 질문은 선택한 모델로 전송됩니다. 외부 업체나 Tauric API를 쓰면 내 컴퓨터 밖으로 나갑니다.",
          "정확성: [Tauric 약관](https://tauric.ai/terms)은 AI 출력에 오류나 확신에 찬 잘못된 결과가 있을 수 있다고 밝힙니다.",
          "대안: 중국, 미국, 홍콩 주식용 브라우저 도구 [Vibe-Research](/ko/power-local-llm/vibe-research-review)."
        ],
        "note": "위 내용은 모두 ‘출처’에 적은 페이지를 근거로 합니다."
      },
      "overview": {
        "id": "what-is-tradingagents",
        "title": "TradingAgents이란",
        "content": [
          "**TradingAgents는 터미널용 조사 도구로, Tauric Research가 [다중 에이전트 트레이딩 프레임워크 논문](https://arxiv.org/abs/2412.20138)과 함께 공개했습니다.** 질문을 입력하면 주 에이전트가 계획하고 네 전문 담당에게 맡길 수 있습니다.",
          "실적 검토, 현금흐름할인 평가 등 16가지 조사 방법이 들어 있고 Markdown 파일로 직접 추가할 수 있습니다. 계획 모드는 실행 전에 조사 계획을 보여 줍니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "받는 방법",
        "content": [
          "**배포물은 실행 파일 하나이며 터미널 명령 한 줄로 설치합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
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
        "note": "터미널 사용이 필요합니다. 설치 안내에 따르면 macOS에서 브라우저로 받은 파일은 시스템 설정에서 한 번 허용해야 할 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "출처로 확인한 기능",
        "content": [
          "**README, 문서, 소스 코드에서 확인한 내용이며 직접 실행해 보지는 않았습니다.**"
        ],
        "items": [
          "**로컬 모델.** 설정 파일에 OpenAI 호환 서버 주소와 모델 이름을 적습니다.",
          "**출처 표시.** 수치마다 번호가 붙어 도구, 데이터 출처, 날짜를 가리킵니다.",
          "**세션.** 모두 저장되며 이어서 하거나 삭제할 수 있습니다.",
          "**스크립트.** 단일 질문 모드는 답을 출력하고 JSON도 지원합니다.",
          "**상한.** 질문별 시간, 토큰, 단계 수를 제한합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**설정, 키, 세션은 홈 디렉터리의 폴더에 저장됩니다.** Tauric 계정 동기화는 직접 켜기 전까지 꺼져 있습니다.",
          "설치 안내는 업데이트 확인이 하루 한 번이며 식별자를 보내지 않고 끌 수 있다고 설명합니다. Tauric 서비스의 [개인정보 처리방침](https://tauric.ai/privacy)은 입력, 결과, 이용 기록을 수집하며 미국에서 처리할 수 있다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "배포사의 설명이며 PromptQuorum은 네트워크 통신을 점검하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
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
        "note": "이 도구들을 TradingAgents와 비교 시험하지는 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Windows에서 실행됩니까?",
            "a": "문서에는 Linux(x64, arm64)와 macOS 빌드만 나와 있습니다."
          },
          {
            "q": "API 키 대신 ChatGPT 구독을 쓸 수 있습니까?",
            "a": "예. 터미널에서 로그인하는 방법이 안내되어 있으며 질문은 구독의 사용 한도에 포함됩니다."
          },
          {
            "q": "무엇을 사야 하는지 알려 줍니까?",
            "a": "조사 글을 만들어 낼 뿐입니다. Tauric 약관은 서비스의 어떤 내용도 투자 조언이 아니라고 밝히며 결정은 본인의 몫입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "TradingAgents는 터미널에 익숙하고 출처가 달린 조사 답변을 원하며 뒤에 있는 데이터 서비스를 받아들일 수 있는 사람에게 맞습니다. 로컬 모델은 모델 처리만 내 서버에 두며 데이터 수집은 그렇지 않습니다. 모든 수치를 확인하고 어떤 답변도 투자 조언으로 받아들이지 마십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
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
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Vibe-Research](/ko/power-local-llm/vibe-research-review) — 내 컴퓨터에서 쓰는 주식 조사 도구.",
          "[Agent Zero](/ko/power-local-llm/agent-zero-review) — 범용 자율 에이전트.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
