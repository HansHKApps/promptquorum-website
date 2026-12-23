// PenEcho Review: open-source multi-agent workspace (PenEcho Lines) with an interactive AI canvas; local models only via an OpenAI-compatible endpoint
// Slug: penecho-review
// Facts read 2026-12-23 from penecho.ai (home, lines, downloads, models, privacy, terms), github.com/penecho/penecho (README, docs/architecture.md, docs/mcp-setup.md, releases) and the GitHub API.
// Not hands-on tested, no network capture. HQ not stated in the privacy policy or terms (no company, address or governing country named) -> no HQ flag.
// Stale-project warning is OFF (release v1.5.1 and last commit both on 2026-12-03).
// The README's Kimi link carries an affiliate-style ?aff= parameter; it is deliberately not linked here.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/penecho-review-hero-en.webp",
    "title": "PenEcho Review: Agent Workspace With an AI Canvas",
    "seoTitle": "PenEcho Review: Multi-Agent Workspace and AI Canvas",
    "intro": "PenEcho is an open-source workspace that puts several coding agents on one shared Line and adds an interactive canvas for handwriting, diagrams, interface mockups and slide templates. The app runs on your computer, while the agents and models behind it are the ones you connect. This review covers install, the local-model route, privacy and what to compare.",
    "metaDescription": "PenEcho is an AGPL-3.0 workspace that runs Claude Code, Codex and other agents on one Line, with an AI canvas for diagrams and slides. Sources checked.",
    "twitterDescription": "PenEcho review: open-source multi-agent workspace with an AI canvas for handwriting, diagrams and slides. Sources checked, not hands-on tested.",
    "audience": "Developers and makers who already use coding agents such as Claude Code or Codex and want one workspace for review, token savings and a canvas for sketches, diagrams and slide drafts.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "penecho review",
    "targetKeywords": [
      "penecho review",
      "penecho lines",
      "multi agent workspace",
      "ai canvas handwriting diagrams",
      "claude code codex one workspace"
    ],
    "current_models_mentioned": [
      "Claude Code",
      "Codex",
      "OpenCode",
      "Antigravity",
      "Kimi",
      "Pi",
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenEcho is an open-source workspace that runs several coding agents on one Line and adds an AI canvas for handwriting, diagrams and slide templates.** The app is free on your computer, but it brings no model of its own to run locally: the agents you connect use their own providers. This review is based on the website, README and docs, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does PenEcho run AI models locally?",
        "answer": "Not by itself, according to the docs: the app runs on your computer, the agents you add call their own providers, and a local or self-hosted model can be connected through an OpenAI-compatible URL.",
        "bullets": [
          "AGPL-3.0 with a commercial licence available; the app is free on your computer, and PenEcho Cloud plans with credits are optional.",
          "Desktop installers for macOS and Windows; Linux through npm (Node.js 22.19 or newer) or from source.",
          "Latest release v1.5.1 (3 December 2026), the same day as the last commit."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get PenEcho",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-penecho"
      },
      {
        "label": "Agents and Models",
        "anchor": "agents-and-models"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PenEcho is an open-source workspace that lets several coding agents share one Line, with one-click review and an AI canvas for sketches, diagrams and slides."
          },
          {
            "type": "plain-terms",
            "text": "You open a project folder, add the agents you already use, and PenEcho coordinates them and gives you a canvas where your marks reach the agents next to your prompt."
          }
        ],
        "items": [
          "Works with Claude Code, Codex, OpenCode, Antigravity, Kimi, Pi, DeepSeek Harness, omp and a built-in runner, per the README.",
          "Version 1.5.1 adds 20 UI design and 13 five-slide presentation templates, an embedded browser per Line and an Orchestrator that is on by default.",
          "Desktop apps for macOS and Windows, an npm command, a browser version at penecho.ai and a run-from-source route.",
          "A local or self-hosted model works through an OpenAI-compatible URL; the Codex and Claude Code modes do not select a local provider.",
          "The privacy policy covers PenEcho Cloud, and says a local or self-hosted installation may process data entirely on your own computer or server."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get PenEcho",
        "content": [
          "**Download the desktop app for macOS or Windows from penecho.ai, run `npm install -g penecho`, or open the browser version.** The README says to choose an access code, open a project folder and add your agents under Settings, Agents."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[penecho.ai](https://penecho.ai/)"
          },
          {
            "Item": "Source code",
            "Link": "[PenEcho on GitHub](https://github.com/penecho/penecho)"
          },
          {
            "Item": "Download",
            "Link": "[Downloads page](https://penecho.ai/downloads.html)"
          },
          {
            "Item": "npm package",
            "Link": "[npm install (README)](https://github.com/penecho/penecho#install)"
          },
          {
            "Item": "MCP setup",
            "Link": "[MCP setup](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md)"
          },
          {
            "Item": "Releases",
            "Link": "[GitHub Releases](https://github.com/penecho/penecho/releases)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[PenEcho Cloud privacy policy](https://penecho.ai/privacy.html)"
          },
          {
            "Item": "Terms",
            "Link": "[PenEcho Cloud terms](https://penecho.ai/terms.html)"
          }
        ],
        "note": "The downloads page lists macOS 13 or newer and Windows 10 or newer; code signing is not stated there. Linux has no installer file in release 1.5.1. Checked on 23 December 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "PenEcho"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "PenEcho": "1.5.1, released 3 December 2026"
          },
          {
            "Attribute": "Last updated",
            "PenEcho": "3 December 2026 (release and last commit)"
          },
          {
            "Attribute": "License",
            "PenEcho": "AGPL-3.0-only; commercial licence available"
          },
          {
            "Attribute": "Platform",
            "PenEcho": "macOS, Windows, Linux (npm or source), browser"
          },
          {
            "Attribute": "Hardware",
            "PenEcho": "No model runs inside the app; Node.js 22.19 or newer for npm or source"
          },
          {
            "Attribute": "Mobile apps",
            "PenEcho": "None listed"
          },
          {
            "Attribute": "Price",
            "PenEcho": "Free on your computer; optional paid PenEcho Cloud plans"
          },
          {
            "Attribute": "Maker",
            "PenEcho": "PenEcho project on GitHub; no company named"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-penecho",
        "title": "What PenEcho Does",
        "content": [
          "**PenEcho Lines lets several coding agents work on one project record and lets you review their output in one click.** One agent can design, another implement and another review, and a Send fixes action passes findings back on the same Line without copying context between chat windows.",
          "An Orchestrator splits larger jobs and assigns the parts to agents by task ratings and model prices, according to the project. The project also says its context handling roughly halves token use on long tasks; PromptQuorum did not measure this.",
          "The AI Canvas is the second half of the product: handwriting, equations, diagrams, UI mockups and five-slide presentations from templates, with notes and cards, Lasso AI for marked regions, collaboration links and an MCP service that other tools can call."
        ]
      },
      "details": {
        "id": "agents-and-models",
        "title": "Agents and Models",
        "content": [
          "**PenEcho brings no local model of its own; it drives agents and connects to endpoints.** You use the agent plans you already pay for, your own API key or PenEcho models, and you add agents under Settings.",
          "The architecture document states that local or self-hosted model endpoints use the API provider mode with an OpenAI-compatible URL, and that the Codex and Claude Code modes do not select an Ollama-style provider."
        ],
        "columns": [
          "Route",
          "What it is",
          "Where requests go"
        ],
        "rows": [
          {
            "Route": "Agent CLIs",
            "What it is": "Claude Code, Codex, OpenCode and others added in Settings",
            "Where requests go": "The provider each agent uses"
          },
          {
            "Route": "PenEcho models",
            "What it is": "Models offered with PenEcho Cloud plans",
            "Where requests go": "PenEcho Cloud"
          },
          {
            "Route": "Own endpoint",
            "What it is": "OpenAI-compatible URL set with AI_PROVIDER=api",
            "Where requests go": "Your own server or provider"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to its privacy policy, PenEcho Cloud, the website, accounts and device relay are covered by the policy, and a self-hosted or local installation may process data entirely on your own computer or server.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "The policy was last updated on 2 November 2026 and is marked trial operation. It names no operating company, address or governing country, and the terms refer only to the law applicable to the service operator.",
          "Agents that call a cloud model send your prompt and project context to that provider; which provider that is depends on the agent you add, not on PenEcho.",
          "The architecture document says the server listens on all network interfaces by default, so LAN access works; the README asks you to choose an access code at setup.",
          "The policy describes usage counts that can be switched off, and says model API keys entered for a local computer stay on the linked computer.",
          "AGPL-3.0 applies to the source in the repository; the paid PenEcho Cloud service has its own terms, and the README says a commercial licence is available."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PenEcho vs. Alternatives",
        "content": [
          "These tools cover parts of the same ground: running coding agents, drawing diagrams or generating slides."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "PenEcho",
            "Pick it when": "You want several agents on one Line plus a canvas for sketches, diagrams and slide drafts",
            "Price": "Free; paid cloud optional"
          },
          {
            "Tool": "[Orca](/power-local-llm/orca-review)",
            "Pick it when": "You want an MIT-licensed desktop app that runs coding agents in parallel git worktrees",
            "Price": "Free"
          },
          {
            "Tool": "[T3 Code](/power-local-llm/t3-code-review)",
            "Pick it when": "You want a plain interface for coding agents already installed on your computer",
            "Price": "Free"
          },
          {
            "Tool": "[Next AI Draw.io](/power-local-llm/next-ai-draw-io-review)",
            "Pick it when": "You only need chat-driven diagrams in draw.io",
            "Price": "Free"
          },
          {
            "Tool": "[Presenton](/power-local-llm/presenton-review)",
            "Pick it when": "You only need prompt-to-slides with a local or cloud model",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is PenEcho free?",
            "a": "The app is free on your computer and needs no account, according to the README. PenEcho Cloud has paid plans with monthly credits in its terms, and the agents you connect bill you under their own plans."
          },
          {
            "q": "Does PenEcho work offline with a local model?",
            "a": "Only partly. The app itself runs on your computer, but its agents call external providers unless you point the API mode at a local OpenAI-compatible server, which the architecture document describes."
          },
          {
            "q": "Which agents does it support?",
            "a": "The README lists Claude Code, Codex, OpenCode, Antigravity, Kimi, Pi, DeepSeek Harness, omp and a built-in runner. You add them in Settings."
          },
          {
            "q": "Is there a phone app?",
            "a": "No mobile app is listed on the website or in the README. The browser version at penecho.ai is the nearest option."
          },
          {
            "q": "Is it maintained?",
            "a": "Release 1.5.1 came out on 3 December 2026, after 1.5.0 on 26 November 2026 and 1.4.0 on 7 October 2026. The project is young, with its repository created in July 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "PenEcho suits developers who already run several coding agents and want shared review, token tracking and a canvas for sketches, diagrams and slide drafts in one open-source workspace.",
          "The reservations: no model of its own, so local use needs an OpenAI-compatible endpoint; no named company or governing country in the policy and terms; no mobile app; and a young project with fast-moving releases."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[PenEcho website](https://penecho.ai/) — product pages, downloads and models.",
          "[GitHub repository](https://github.com/penecho/penecho) — README, licence and architecture document.",
          "[MCP setup guide](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md) — built-in MCP service.",
          "[Privacy policy](https://penecho.ai/privacy.html) — scope, local installations and analytics.",
          "[Terms](https://penecho.ai/terms.html) — cloud plans and applicable law.",
          "[Release v1.5.1](https://github.com/penecho/penecho/releases/tag/v1.5.1) — assets and release date."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Orca Review](/power-local-llm/orca-review) — parallel coding agents in git worktrees.",
          "[T3 Code Review](/power-local-llm/t3-code-review) — an interface for installed coding agents.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/penecho-review-hero-de.webp",
    "title": "PenEcho Test: Agenten-Arbeitsbereich mit KI-Leinwand",
    "seoTitle": "PenEcho Test: Multi-Agenten-Arbeitsbereich, KI-Leinwand",
    "intro": "PenEcho ist ein quelloffener Arbeitsbereich, der mehrere Coding-Agenten auf einer gemeinsamen Line zusammenbringt und eine interaktive Leinwand für Handschrift, Diagramme, Oberflächenentwürfe und Folienvorlagen ergänzt. Die App läuft auf Ihrem Rechner, die Agenten und Modelle dahinter binden Sie selbst an. Dieser Test behandelt Installation, den Weg zu lokalen Modellen, Datenschutz und Alternativen.",
    "metaDescription": "PenEcho ist ein AGPL-3.0-Arbeitsbereich, der Claude Code, Codex und weitere Agenten auf einer Line laufen lässt, mit KI-Leinwand für Diagramme und Folien.",
    "twitterDescription": "PenEcho im Test: quelloffener Multi-Agenten-Arbeitsbereich mit KI-Leinwand für Handschrift, Diagramme und Folien. Quellen geprüft, nicht selbst getestet.",
    "audience": "Entwickler und Macher, die schon Coding-Agenten wie Claude Code oder Codex nutzen und einen Arbeitsbereich für Review, Token-Ersparnis und eine Leinwand für Skizzen, Diagramme und Folienentwürfe suchen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "penecho review",
    "targetKeywords": [
      "penecho test",
      "penecho lines",
      "multi-agenten-arbeitsbereich",
      "ki-leinwand handschrift diagramme",
      "claude code codex ein arbeitsbereich"
    ],
    "current_models_mentioned": [
      "Claude Code",
      "Codex",
      "OpenCode",
      "Antigravity",
      "Kimi",
      "Pi",
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenEcho ist ein quelloffener Arbeitsbereich, der mehrere Coding-Agenten auf einer Line laufen lässt und eine KI-Leinwand für Handschrift, Diagramme und Folienvorlagen ergänzt.** Die App ist auf Ihrem Rechner kostenlos, bringt aber kein eigenes Modell zum lokalen Betrieb mit: Die angebundenen Agenten nutzen ihre eigenen Anbieter. Dieser Test stützt sich auf Website, README und Dokumentation, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt PenEcho KI-Modelle lokal aus?",
        "answer": "Laut Dokumentation nicht von selbst: Die App läuft auf Ihrem Rechner, die hinzugefügten Agenten rufen ihre eigenen Anbieter auf, und ein lokales oder selbst gehostetes Modell lässt sich über eine OpenAI-kompatible URL anbinden.",
        "bullets": [
          "AGPL-3.0, kommerzielle Lizenz erhältlich; die App ist auf Ihrem Rechner kostenlos, PenEcho-Cloud-Tarife mit Guthaben sind optional.",
          "Desktop-Installer für macOS und Windows; Linux über npm (Node.js 22.19 oder neuer) oder aus dem Quellcode.",
          "Letztes Release v1.5.1 (3. Dezember 2026), am selben Tag wie der letzte Commit."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "PenEcho herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-penecho"
      },
      {
        "label": "Agenten und Modelle",
        "anchor": "agents-and-models"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PenEcho ist ein quelloffener Arbeitsbereich, in dem mehrere Coding-Agenten eine Line teilen, mit Ein-Klick-Review und einer KI-Leinwand für Skizzen, Diagramme und Folien."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen einen Projektordner, fügen die Agenten hinzu, die Sie schon nutzen, und PenEcho koordiniert sie und bietet eine Leinwand, deren Markierungen die Agenten neben Ihrem Prompt sehen."
          }
        ],
        "items": [
          "Laut README funktioniert es mit Claude Code, Codex, OpenCode, Antigravity, Kimi, Pi, DeepSeek Harness, omp und einem eingebauten Runner.",
          "Version 1.5.1 bringt 20 UI-Design- und 13 Fünf-Folien-Vorlagen, einen eingebetteten Browser je Line und einen standardmäßig aktiven Orchestrator.",
          "Desktop-Apps für macOS und Windows, ein npm-Befehl, eine Browserversion unter penecho.ai und ein Weg aus dem Quellcode.",
          "Ein lokales oder selbst gehostetes Modell läuft über eine OpenAI-kompatible URL; die Modi für Codex und Claude Code wählen keinen lokalen Anbieter.",
          "Die Datenschutzerklärung gilt für PenEcho Cloud und besagt, dass eine lokale oder selbst gehostete Installation Daten vollständig auf Ihrem Rechner oder Server verarbeiten kann."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "PenEcho herunterladen",
        "content": [
          "**Laden Sie die Desktop-App für macOS oder Windows von penecho.ai, führen Sie `npm install -g penecho` aus oder öffnen Sie die Browserversion.** Laut README wählen Sie einen Zugangscode, öffnen einen Projektordner und fügen Ihre Agenten unter Settings, Agents hinzu."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[penecho.ai](https://penecho.ai/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[PenEcho auf GitHub](https://github.com/penecho/penecho)"
          },
          {
            "Angebot": "Download",
            "Link": "[Download-Seite](https://penecho.ai/downloads.html)"
          },
          {
            "Angebot": "npm-Paket",
            "Link": "[npm-Installation (README)](https://github.com/penecho/penecho#install)"
          },
          {
            "Angebot": "MCP-Einrichtung",
            "Link": "[MCP-Einrichtung](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md)"
          },
          {
            "Angebot": "Releases",
            "Link": "[GitHub Releases](https://github.com/penecho/penecho/releases)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung (PenEcho Cloud)](https://penecho.ai/privacy.html)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen (PenEcho Cloud)](https://penecho.ai/terms.html)"
          }
        ],
        "note": "Die Download-Seite nennt macOS 13 oder neuer und Windows 10 oder neuer; zur Codesignierung steht dort nichts. Für Linux gibt es in Release 1.5.1 keine Installationsdatei. Geprüft am 23. Dezember 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "PenEcho"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "PenEcho": "1.5.1, veröffentlicht am 3. Dezember 2026"
          },
          {
            "Merkmal": "Letztes Update",
            "PenEcho": "3. Dezember 2026 (Release und letzter Commit)"
          },
          {
            "Merkmal": "Lizenz",
            "PenEcho": "AGPL-3.0-only; kommerzielle Lizenz erhältlich"
          },
          {
            "Merkmal": "Plattform",
            "PenEcho": "macOS, Windows, Linux (npm oder Quellcode), Browser"
          },
          {
            "Merkmal": "Hardware",
            "PenEcho": "In der App läuft kein Modell; Node.js 22.19 oder neuer für npm oder Quellcode"
          },
          {
            "Merkmal": "Mobile Apps",
            "PenEcho": "Keine angegeben"
          },
          {
            "Merkmal": "Preis",
            "PenEcho": "Auf dem eigenen Rechner kostenlos; optionale kostenpflichtige PenEcho-Cloud-Tarife"
          },
          {
            "Merkmal": "Hersteller",
            "PenEcho": "PenEcho-Projekt auf GitHub; keine Firma genannt"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-penecho",
        "title": "Was PenEcho macht",
        "content": [
          "**PenEcho Lines lässt mehrere Coding-Agenten an einem Projektprotokoll arbeiten und Ergebnisse mit einem Klick prüfen.** Ein Agent kann entwerfen, ein zweiter umsetzen und ein dritter prüfen; die Aktion „Send fixes“ gibt Befunde auf derselben Line zurück, ohne Kontext zwischen Chatfenstern zu kopieren.",
          "Ein Orchestrator zerlegt größere Aufgaben und verteilt die Teile laut Projekt nach Aufgabenbewertungen und Modellpreisen auf Agenten. Außerdem gibt das Projekt an, seine Kontextverwaltung halbiere bei langen Aufgaben etwa den Token-Verbrauch; PromptQuorum hat das nicht gemessen.",
          "Die KI-Leinwand ist die zweite Hälfte des Produkts: Handschrift, Formeln, Diagramme, Oberflächenentwürfe und Fünf-Folien-Präsentationen aus Vorlagen, dazu Notizen und Karten, Lasso AI für markierte Bereiche, Kollaborationslinks und ein MCP-Dienst, den andere Werkzeuge aufrufen können."
        ]
      },
      "details": {
        "id": "agents-and-models",
        "title": "Agenten und Modelle",
        "content": [
          "**PenEcho bringt kein eigenes lokales Modell mit; es steuert Agenten und verbindet Endpunkte.** Sie nutzen die Agenten-Tarife, die Sie schon bezahlen, einen eigenen API-Schlüssel oder PenEcho-Modelle und fügen Agenten unter Settings hinzu.",
          "Das Architekturdokument hält fest, dass lokale oder selbst gehostete Modell-Endpunkte den API-Anbietermodus mit einer OpenAI-kompatiblen URL nutzen und dass die Modi für Codex und Claude Code keinen Ollama-artigen Anbieter wählen."
        ],
        "columns": [
          "Weg",
          "Was es ist",
          "Wohin Anfragen gehen"
        ],
        "rows": [
          {
            "Weg": "Agenten-CLIs",
            "Was es ist": "Claude Code, Codex, OpenCode u. a., in Settings hinzugefügt",
            "Wohin Anfragen gehen": "Zum Anbieter des jeweiligen Agenten"
          },
          {
            "Weg": "PenEcho-Modelle",
            "Was es ist": "Modelle in den PenEcho-Cloud-Tarifen",
            "Wohin Anfragen gehen": "PenEcho Cloud"
          },
          {
            "Weg": "Eigener Endpunkt",
            "Was es ist": "OpenAI-kompatible URL mit AI_PROVIDER=api",
            "Wohin Anfragen gehen": "Ihr eigener Server oder Anbieter"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Datenschutzerklärung deckt diese PenEcho Cloud, Website, Konten und Geräte-Relay ab, und eine selbst gehostete oder lokale Installation kann Daten vollständig auf Ihrem Rechner oder Server verarbeiten.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Die Erklärung wurde zuletzt am 2. November 2026 aktualisiert und trägt den Vermerk Testbetrieb. Sie nennt keine Betreiberfirma, Adresse oder Rechtsordnung, und die Bedingungen verweisen nur auf das für den Dienstbetreiber geltende Recht.",
          "Agenten, die ein Cloud-Modell aufrufen, senden Ihren Prompt und Projektkontext an diesen Anbieter; welcher das ist, hängt vom hinzugefügten Agenten ab, nicht von PenEcho.",
          "Laut Architekturdokument lauscht der Server standardmäßig auf allen Netzwerkschnittstellen, sodass Zugriff im LAN funktioniert; das README verlangt bei der Einrichtung einen Zugangscode.",
          "Die Erklärung beschreibt Nutzungszählungen, die sich abschalten lassen, und sagt, dass für einen lokalen Rechner eingegebene Modell-API-Schlüssel auf dem verknüpften Rechner bleiben.",
          "Die AGPL-3.0 gilt für den Quellcode im Repository; der kostenpflichtige Dienst PenEcho Cloud hat eigene Bedingungen, und laut README ist eine kommerzielle Lizenz erhältlich."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PenEcho im Vergleich mit Alternativen",
        "content": [
          "Diese Werkzeuge decken Teile desselben Feldes ab: Coding-Agenten ausführen, Diagramme zeichnen oder Folien erzeugen."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "PenEcho",
            "Sinnvoll, wenn": "Sie wollen mehrere Agenten auf einer Line und eine Leinwand für Skizzen, Diagramme und Folienentwürfe",
            "Preis": "Kostenlos; Cloud optional kostenpflichtig"
          },
          {
            "Werkzeug": "[Orca](/de/power-local-llm/orca-review)",
            "Sinnvoll, wenn": "Sie wollen eine Desktop-App unter MIT-Lizenz, die Coding-Agenten in parallelen Git-Worktrees ausführt",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[T3 Code](/de/power-local-llm/t3-code-review)",
            "Sinnvoll, wenn": "Sie wollen eine schlichte Oberfläche für bereits installierte Coding-Agenten",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Next AI Draw.io](/de/power-local-llm/next-ai-draw-io-review)",
            "Sinnvoll, wenn": "Sie brauchen nur chatgesteuerte Diagramme in draw.io",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Presenton](/de/power-local-llm/presenton-review)",
            "Sinnvoll, wenn": "Sie brauchen nur Folien aus einem Prompt mit lokalem oder Cloud-Modell",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist PenEcho kostenlos?",
            "a": "Die App ist laut README auf Ihrem Rechner kostenlos und braucht kein Konto. PenEcho Cloud hat laut Bedingungen kostenpflichtige Tarife mit monatlichem Guthaben, und die angebundenen Agenten rechnen nach ihren eigenen Tarifen ab."
          },
          {
            "q": "Läuft PenEcho offline mit einem lokalen Modell?",
            "a": "Nur teilweise. Die App selbst läuft auf Ihrem Rechner, doch ihre Agenten rufen externe Anbieter auf, es sei denn, Sie richten den API-Modus auf einen lokalen OpenAI-kompatiblen Server, wie es das Architekturdokument beschreibt."
          },
          {
            "q": "Welche Agenten werden unterstützt?",
            "a": "Das README nennt Claude Code, Codex, OpenCode, Antigravity, Kimi, Pi, DeepSeek Harness, omp und einen eingebauten Runner. Sie fügen sie in Settings hinzu."
          },
          {
            "q": "Gibt es eine Handy-App?",
            "a": "Auf der Website und im README ist keine mobile App aufgeführt. Die Browserversion unter penecho.ai kommt dem am nächsten."
          },
          {
            "q": "Wird es gepflegt?",
            "a": "Release 1.5.1 erschien am 3. Dezember 2026, nach 1.5.0 am 26. November 2026 und 1.4.0 am 7. Oktober 2026. Das Projekt ist jung, sein Repository wurde im Juli 2026 angelegt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "PenEcho eignet sich für Entwickler, die schon mehrere Coding-Agenten betreiben und gemeinsames Review, Token-Auswertung und eine Leinwand für Skizzen, Diagramme und Folienentwürfe in einem quelloffenen Arbeitsbereich wollen.",
          "Die Vorbehalte: kein eigenes Modell, lokale Nutzung braucht also einen OpenAI-kompatiblen Endpunkt; keine genannte Firma und keine Rechtsordnung in Erklärung und Bedingungen; keine mobile App; und ein junges Projekt mit schnellen Releases."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[PenEcho-Website](https://penecho.ai/) — Produktseiten, Downloads und Modelle.",
          "[GitHub-Repository](https://github.com/penecho/penecho) — README, Lizenz und Architekturdokument.",
          "[MCP-Einrichtungsanleitung](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md) — eingebauter MCP-Dienst.",
          "[Datenschutzerklärung](https://penecho.ai/privacy.html) — Geltungsbereich, lokale Installationen und Analysen.",
          "[Nutzungsbedingungen](https://penecho.ai/terms.html) — Cloud-Tarife und anwendbares Recht.",
          "[Release v1.5.1](https://github.com/penecho/penecho/releases/tag/v1.5.1) — Dateien und Veröffentlichungsdatum."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Orca Test](/de/power-local-llm/orca-review) — parallele Coding-Agenten in Git-Worktrees.",
          "[T3 Code Test](/de/power-local-llm/t3-code-review) — Oberfläche für installierte Coding-Agenten.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Tools für lokale KI."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/penecho-review-hero-es.webp",
    "title": "PenEcho, análisis: espacio de agentes con lienzo de IA",
    "seoTitle": "PenEcho: espacio multiagente con lienzo de IA, análisis",
    "intro": "PenEcho es un espacio de trabajo de código abierto que reúne varios agentes de programación en una misma Line y añade un lienzo interactivo para escritura a mano, diagramas, maquetas de interfaz y plantillas de diapositivas. La aplicación funciona en tu ordenador, y los agentes y modelos que hay detrás los conectas tú. Este análisis cubre instalación, la vía de modelos locales, privacidad y alternativas.",
    "metaDescription": "PenEcho es un espacio de trabajo AGPL-3.0 que ejecuta Claude Code, Codex y otros agentes en una Line, con lienzo de IA para diagramas y diapositivas.",
    "twitterDescription": "Análisis de PenEcho: espacio multiagente de código abierto con lienzo de IA para escritura, diagramas y diapositivas. Fuentes revisadas, sin pruebas propias.",
    "audience": "Desarrolladores y creadores que ya usan agentes de programación como Claude Code o Codex y quieren un solo espacio para revisión, ahorro de tokens y un lienzo para bocetos, diagramas y borradores de diapositivas.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "penecho review",
    "targetKeywords": [
      "análisis penecho",
      "penecho lines",
      "espacio de trabajo multiagente",
      "lienzo ia escritura a mano diagramas",
      "claude code codex un espacio"
    ],
    "current_models_mentioned": [
      "Claude Code",
      "Codex",
      "OpenCode",
      "Antigravity",
      "Kimi",
      "Pi",
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenEcho es un espacio de trabajo de código abierto que ejecuta varios agentes de programación en una Line y añade un lienzo de IA para escritura a mano, diagramas y plantillas de diapositivas.** La app es gratuita en tu ordenador, pero no trae un modelo propio para ejecutar en local: los agentes que conectes usan sus propios proveedores. Este análisis se basa en el sitio web, el README y la documentación, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿PenEcho ejecuta modelos de IA en local?",
        "answer": "No por sí mismo, según la documentación: la app funciona en tu ordenador, los agentes que añades llaman a sus propios proveedores, y un modelo local o autoalojado se puede conectar mediante una URL compatible con OpenAI.",
        "bullets": [
          "AGPL-3.0 con licencia comercial disponible; la app es gratuita en tu ordenador y los planes de PenEcho Cloud con créditos son opcionales.",
          "Instaladores de escritorio para macOS y Windows; Linux mediante npm (Node.js 22.19 o posterior) o desde el código fuente.",
          "Última versión v1.5.1 (3 de diciembre de 2026), el mismo día que el último commit."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar PenEcho",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-penecho"
      },
      {
        "label": "Agentes y modelos",
        "anchor": "agents-and-models"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PenEcho es un espacio de trabajo de código abierto donde varios agentes de programación comparten una Line, con revisión en un clic y un lienzo de IA para bocetos, diagramas y diapositivas."
          },
          {
            "type": "plain-terms",
            "text": "Abres una carpeta de proyecto, añades los agentes que ya usas, y PenEcho los coordina y te da un lienzo cuyas marcas llegan a los agentes junto con tu prompt."
          }
        ],
        "items": [
          "Según el README, funciona con Claude Code, Codex, OpenCode, Antigravity, Kimi, Pi, DeepSeek Harness, omp y un ejecutor integrado.",
          "La versión 1.5.1 añade 20 plantillas de diseño de interfaz y 13 de presentaciones de cinco diapositivas, un navegador integrado por Line y un Orchestrator activado por defecto.",
          "Apps de escritorio para macOS y Windows, un comando npm, una versión en el navegador en penecho.ai y una vía desde el código fuente.",
          "Un modelo local o autoalojado funciona mediante una URL compatible con OpenAI; los modos de Codex y Claude Code no eligen un proveedor local.",
          "La política de privacidad cubre PenEcho Cloud y dice que una instalación local o autoalojada puede procesar los datos íntegramente en tu ordenador o servidor."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar PenEcho",
        "content": [
          "**Descarga la app de escritorio para macOS o Windows desde penecho.ai, ejecuta `npm install -g penecho` o abre la versión en el navegador.** Según el README, eliges un código de acceso, abres una carpeta de proyecto y añades tus agentes en Settings, Agents."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[penecho.ai](https://penecho.ai/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[PenEcho en GitHub](https://github.com/penecho/penecho)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Página de descargas](https://penecho.ai/downloads.html)"
          },
          {
            "Elemento": "Paquete npm",
            "Enlace": "[Instalación con npm (README)](https://github.com/penecho/penecho#install)"
          },
          {
            "Elemento": "Configuración de MCP",
            "Enlace": "[Configuración de MCP](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[GitHub Releases](https://github.com/penecho/penecho/releases)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad (PenEcho Cloud)](https://penecho.ai/privacy.html)"
          },
          {
            "Elemento": "Términos",
            "Enlace": "[Términos (PenEcho Cloud)](https://penecho.ai/terms.html)"
          }
        ],
        "note": "La página de descargas indica macOS 13 o posterior y Windows 10 o posterior; no menciona la firma de código. Para Linux no hay archivo instalador en la versión 1.5.1. Comprobado el 23 de diciembre de 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "PenEcho"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "PenEcho": "1.5.1, publicada el 3 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "PenEcho": "3 de diciembre de 2026 (versión y último commit)"
          },
          {
            "Atributo": "Licencia",
            "PenEcho": "AGPL-3.0-only; licencia comercial disponible"
          },
          {
            "Atributo": "Plataforma",
            "PenEcho": "macOS, Windows, Linux (npm o código fuente), navegador"
          },
          {
            "Atributo": "Hardware",
            "PenEcho": "Ningún modelo se ejecuta dentro de la app; Node.js 22.19 o posterior para npm o código fuente"
          },
          {
            "Atributo": "Apps móviles",
            "PenEcho": "Ninguna indicada"
          },
          {
            "Atributo": "Precio",
            "PenEcho": "Gratis en tu ordenador; planes de pago opcionales de PenEcho Cloud"
          },
          {
            "Atributo": "Desarrollador",
            "PenEcho": "Proyecto PenEcho en GitHub; no se nombra ninguna empresa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-penecho",
        "title": "Qué hace PenEcho",
        "content": [
          "**PenEcho Lines permite que varios agentes de programación trabajen sobre un mismo registro de proyecto y que revises su resultado con un clic.** Un agente puede diseñar, otro implementar y otro revisar, y la acción Send fixes devuelve los hallazgos en la misma Line sin copiar contexto entre ventanas de chat.",
          "Según el proyecto, un Orchestrator divide los trabajos grandes y reparte las partes entre agentes según valoraciones de tareas y precios de modelos. El proyecto también afirma que su gestión del contexto reduce a la mitad, aproximadamente, el uso de tokens en tareas largas; PromptQuorum no lo midió.",
          "El lienzo de IA es la otra mitad del producto: escritura a mano, ecuaciones, diagramas, maquetas de interfaz y presentaciones de cinco diapositivas a partir de plantillas, con notas y tarjetas, Lasso AI para zonas marcadas, enlaces de colaboración y un servicio MCP al que pueden llamar otras herramientas."
        ]
      },
      "details": {
        "id": "agents-and-models",
        "title": "Agentes y modelos",
        "content": [
          "**PenEcho no trae ningún modelo local propio; maneja agentes y se conecta a endpoints.** Usas los planes de agentes que ya pagas, tu propia clave de API o modelos de PenEcho, y añades los agentes en Settings.",
          "El documento de arquitectura indica que los endpoints de modelos locales o autoalojados usan el modo de proveedor API con una URL compatible con OpenAI, y que los modos de Codex y Claude Code no eligen un proveedor al estilo Ollama."
        ],
        "columns": [
          "Vía",
          "Qué es",
          "Adónde van las peticiones"
        ],
        "rows": [
          {
            "Vía": "CLI de agentes",
            "Qué es": "Claude Code, Codex, OpenCode y otros, añadidos en Settings",
            "Adónde van las peticiones": "El proveedor de cada agente"
          },
          {
            "Vía": "Modelos de PenEcho",
            "Qué es": "Modelos incluidos en los planes de PenEcho Cloud",
            "Adónde van las peticiones": "PenEcho Cloud"
          },
          {
            "Vía": "Endpoint propio",
            "Qué es": "URL compatible con OpenAI con AI_PROVIDER=api",
            "Adónde van las peticiones": "Tu propio servidor o proveedor"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según su política de privacidad, esta cubre PenEcho Cloud, el sitio web, las cuentas y el relé de dispositivos, y una instalación autoalojada o local puede procesar los datos íntegramente en tu ordenador o servidor.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "La política se actualizó por última vez el 2 de noviembre de 2026 y figura como operación de prueba. No nombra empresa operadora, dirección ni país de la ley aplicable, y los términos solo remiten a la ley aplicable al operador del servicio.",
          "Los agentes que llaman a un modelo en la nube envían tu prompt y el contexto del proyecto a ese proveedor; cuál sea depende del agente que añadas, no de PenEcho.",
          "El documento de arquitectura dice que el servidor escucha en todas las interfaces de red por defecto, de modo que el acceso por LAN funciona; el README pide elegir un código de acceso al configurar.",
          "La política describe recuentos de uso que se pueden desactivar y dice que las claves de API de modelos introducidas para un ordenador local permanecen en el ordenador vinculado.",
          "La AGPL-3.0 se aplica al código del repositorio; el servicio de pago PenEcho Cloud tiene sus propios términos, y el README indica que hay una licencia comercial disponible."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PenEcho frente a las alternativas",
        "content": [
          "Estas herramientas cubren partes del mismo terreno: ejecutar agentes de programación, dibujar diagramas o generar diapositivas."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "PenEcho",
            "Elígela si": "Quieres varios agentes en una Line y un lienzo para bocetos, diagramas y borradores de diapositivas",
            "Precio": "Gratis; nube de pago opcional"
          },
          {
            "Herramienta": "[Orca](/es/power-local-llm/orca-review)",
            "Elígela si": "Quieres una app de escritorio con licencia MIT que ejecute agentes de programación en git worktrees paralelos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[T3 Code](/es/power-local-llm/t3-code-review)",
            "Elígela si": "Quieres una interfaz sencilla para agentes de programación ya instalados en tu ordenador",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Next AI Draw.io](/es/power-local-llm/next-ai-draw-io-review)",
            "Elígela si": "Solo necesitas diagramas de draw.io guiados por chat",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Presenton](/es/power-local-llm/presenton-review)",
            "Elígela si": "Solo necesitas diapositivas a partir de un prompt con un modelo local o en la nube",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿PenEcho es gratis?",
            "a": "Según el README, la app es gratuita en tu ordenador y no necesita cuenta. PenEcho Cloud tiene planes de pago con créditos mensuales en sus términos, y los agentes que conectes se facturan según sus propios planes."
          },
          {
            "q": "¿PenEcho funciona sin conexión con un modelo local?",
            "a": "Solo en parte. La app funciona en tu ordenador, pero sus agentes llaman a proveedores externos salvo que apuntes el modo API a un servidor local compatible con OpenAI, como describe el documento de arquitectura."
          },
          {
            "q": "¿Qué agentes admite?",
            "a": "El README enumera Claude Code, Codex, OpenCode, Antigravity, Kimi, Pi, DeepSeek Harness, omp y un ejecutor integrado. Los añades en Settings."
          },
          {
            "q": "¿Hay app para el móvil?",
            "a": "No hay ninguna app móvil indicada en el sitio web ni en el README. La versión en el navegador en penecho.ai es lo más cercano."
          },
          {
            "q": "¿Se mantiene?",
            "a": "La versión 1.5.1 salió el 3 de diciembre de 2026, tras la 1.5.0 del 26 de noviembre de 2026 y la 1.4.0 del 7 de octubre de 2026. El proyecto es joven: su repositorio se creó en julio de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "PenEcho encaja con desarrolladores que ya usan varios agentes de programación y quieren revisión compartida, seguimiento de tokens y un lienzo para bocetos, diagramas y borradores de diapositivas en un espacio de código abierto.",
          "Las reservas: no trae modelo propio, así que el uso local requiere un endpoint compatible con OpenAI; la política y los términos no nombran empresa ni país de ley aplicable; no hay app móvil; y es un proyecto joven con versiones muy frecuentes."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de PenEcho](https://penecho.ai/) — páginas de producto, descargas y modelos.",
          "[Repositorio de GitHub](https://github.com/penecho/penecho) — README, licencia y documento de arquitectura.",
          "[Guía de configuración de MCP](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md) — servicio MCP integrado.",
          "[Política de privacidad](https://penecho.ai/privacy.html) — alcance, instalaciones locales y analítica.",
          "[Términos](https://penecho.ai/terms.html) — planes en la nube y ley aplicable.",
          "[Versión v1.5.1](https://github.com/penecho/penecho/releases/tag/v1.5.1) — archivos y fecha de publicación."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Orca](/es/power-local-llm/orca-review) — agentes de programación en paralelo con git worktrees.",
          "[Análisis de T3 Code](/es/power-local-llm/t3-code-review) — interfaz para agentes de programación instalados.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/penecho-review-hero-fr.webp",
    "title": "Test de PenEcho : espace d’agents avec canevas IA",
    "seoTitle": "Test de PenEcho : espace multi-agents et canevas IA",
    "intro": "PenEcho est un espace de travail open source qui réunit plusieurs agents de code sur une même Line et ajoute un canevas interactif pour l’écriture manuscrite, les schémas, les maquettes d’interface et les modèles de diapositives. L’application tourne sur votre ordinateur, et les agents et modèles qui la prolongent sont ceux que vous connectez. Ce test couvre l’installation, la voie des modèles locaux, la confidentialité et les alternatives.",
    "metaDescription": "PenEcho est un espace de travail AGPL-3.0 qui exécute Claude Code, Codex et d’autres agents sur une Line, avec canevas IA pour schémas et diapositives.",
    "twitterDescription": "Test de PenEcho : espace multi-agents open source avec canevas IA pour écriture, schémas et diapositives. Sources vérifiées, pas de test pratique.",
    "audience": "Développeurs et créateurs qui utilisent déjà des agents de code comme Claude Code ou Codex et veulent un seul espace pour la relecture, les économies de tokens et un canevas pour croquis, schémas et brouillons de diapositives.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "penecho review",
    "targetKeywords": [
      "test penecho",
      "penecho lines",
      "espace de travail multi-agents",
      "canevas ia écriture manuscrite schémas",
      "claude code codex un seul espace"
    ],
    "current_models_mentioned": [
      "Claude Code",
      "Codex",
      "OpenCode",
      "Antigravity",
      "Kimi",
      "Pi",
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenEcho est un espace de travail open source qui fait tourner plusieurs agents de code sur une Line et ajoute un canevas IA pour l’écriture manuscrite, les schémas et les modèles de diapositives.** L’application est gratuite sur votre ordinateur, mais elle n’apporte pas de modèle propre à exécuter en local : les agents que vous connectez utilisent leurs propres fournisseurs. Ce test repose sur le site, le README et la documentation, non sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "PenEcho exécute-t-il des modèles d’IA en local ?",
        "answer": "Pas de lui-même, selon la documentation : l’application tourne sur votre ordinateur, les agents ajoutés appellent leurs propres fournisseurs, et un modèle local ou auto-hébergé se connecte via une URL compatible OpenAI.",
        "bullets": [
          "AGPL-3.0 avec licence commerciale disponible ; l’application est gratuite sur votre ordinateur, les forfaits PenEcho Cloud avec crédits sont facultatifs.",
          "Installeurs de bureau pour macOS et Windows ; Linux via npm (Node.js 22.19 ou plus récent) ou depuis le code source.",
          "Dernière version v1.5.1 (3 décembre 2026), le jour du dernier commit."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Télécharger PenEcho",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-penecho"
      },
      {
        "label": "Agents et modèles",
        "anchor": "agents-and-models"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "label": "Lectures associées",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PenEcho est un espace de travail open source où plusieurs agents de code partagent une Line, avec relecture en un clic et un canevas IA pour croquis, schémas et diapositives."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez un dossier de projet, ajoutez les agents que vous utilisez déjà, et PenEcho les coordonne et vous donne un canevas dont les annotations parviennent aux agents avec votre prompt."
          }
        ],
        "items": [
          "Selon le README, il fonctionne avec Claude Code, Codex, OpenCode, Antigravity, Kimi, Pi, DeepSeek Harness, omp et un exécuteur intégré.",
          "La version 1.5.1 ajoute 20 modèles de design d’interface et 13 modèles de présentations de cinq diapositives, un navigateur intégré par Line et un Orchestrator activé par défaut.",
          "Applications de bureau pour macOS et Windows, une commande npm, une version navigateur sur penecho.ai et une voie depuis le code source.",
          "Un modèle local ou auto-hébergé fonctionne via une URL compatible OpenAI ; les modes Codex et Claude Code ne choisissent pas de fournisseur local.",
          "La politique de confidentialité couvre PenEcho Cloud et indique qu’une installation locale ou auto-hébergée peut traiter les données entièrement sur votre ordinateur ou serveur."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger PenEcho",
        "content": [
          "**Téléchargez l’application de bureau pour macOS ou Windows sur penecho.ai, exécutez `npm install -g penecho` ou ouvrez la version navigateur.** Selon le README, vous choisissez un code d’accès, ouvrez un dossier de projet et ajoutez vos agents dans Settings, Agents."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[penecho.ai](https://penecho.ai/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[PenEcho sur GitHub](https://github.com/penecho/penecho)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Page de téléchargement](https://penecho.ai/downloads.html)"
          },
          {
            "Élément": "Paquet npm",
            "Lien": "[Installation npm (README)](https://github.com/penecho/penecho#install)"
          },
          {
            "Élément": "Configuration MCP",
            "Lien": "[Configuration MCP](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md)"
          },
          {
            "Élément": "Versions publiées",
            "Lien": "[GitHub Releases](https://github.com/penecho/penecho/releases)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité (PenEcho Cloud)](https://penecho.ai/privacy.html)"
          },
          {
            "Élément": "Conditions d’utilisation",
            "Lien": "[Conditions (PenEcho Cloud)](https://penecho.ai/terms.html)"
          }
        ],
        "note": "La page de téléchargement indique macOS 13 ou plus récent et Windows 10 ou plus récent ; la signature du code n’y est pas mentionnée. Il n’y a pas de fichier d’installation pour Linux dans la version 1.5.1. Vérifié le 23 décembre 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "PenEcho"
        ],
        "rows": [
          {
            "Critère": "Version",
            "PenEcho": "1.5.1, publiée le 3 décembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "PenEcho": "3 décembre 2026 (version et dernier commit)"
          },
          {
            "Critère": "Licence",
            "PenEcho": "AGPL-3.0-only ; licence commerciale disponible"
          },
          {
            "Critère": "Plateforme",
            "PenEcho": "macOS, Windows, Linux (npm ou code source), navigateur"
          },
          {
            "Critère": "Matériel",
            "PenEcho": "Aucun modèle ne tourne dans l’application ; Node.js 22.19 ou plus récent pour npm ou le code source"
          },
          {
            "Critère": "Applications mobiles",
            "PenEcho": "Aucune indiquée"
          },
          {
            "Critère": "Prix",
            "PenEcho": "Gratuit sur votre ordinateur ; forfaits PenEcho Cloud payants facultatifs"
          },
          {
            "Critère": "Éditeur",
            "PenEcho": "Projet PenEcho sur GitHub ; aucune société nommée"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-penecho",
        "title": "Ce que fait PenEcho",
        "content": [
          "**PenEcho Lines permet à plusieurs agents de code de travailler sur un même dossier de projet et de relire leur production en un clic.** Un agent peut concevoir, un autre implémenter et un troisième relire, et l’action Send fixes renvoie les constats sur la même Line sans copier le contexte entre fenêtres de discussion.",
          "Selon le projet, un Orchestrator découpe les gros travaux et répartit les parties entre agents d’après des notes de tâches et des prix de modèles. Le projet affirme aussi que sa gestion du contexte divise à peu près par deux la consommation de tokens sur les longues tâches ; PromptQuorum ne l’a pas mesuré.",
          "Le canevas IA est l’autre moitié du produit : écriture manuscrite, équations, schémas, maquettes d’interface et présentations de cinq diapositives à partir de modèles, avec notes et cartes, Lasso AI pour les zones marquées, liens de collaboration et un service MCP que d’autres outils peuvent appeler."
        ]
      },
      "details": {
        "id": "agents-and-models",
        "title": "Agents et modèles",
        "content": [
          "**PenEcho n’apporte aucun modèle local propre ; il pilote des agents et se connecte à des endpoints.** Vous utilisez les forfaits d’agents que vous payez déjà, votre propre clé d’API ou des modèles PenEcho, et vous ajoutez les agents dans Settings.",
          "Le document d’architecture indique que les endpoints de modèles locaux ou auto-hébergés utilisent le mode fournisseur API avec une URL compatible OpenAI, et que les modes Codex et Claude Code ne choisissent pas de fournisseur de type Ollama."
        ],
        "columns": [
          "Voie",
          "De quoi il s’agit",
          "Destination des requêtes"
        ],
        "rows": [
          {
            "Voie": "CLI d’agents",
            "De quoi il s’agit": "Claude Code, Codex, OpenCode et d’autres, ajoutés dans Settings",
            "Destination des requêtes": "Le fournisseur de chaque agent"
          },
          {
            "Voie": "Modèles PenEcho",
            "De quoi il s’agit": "Modèles inclus dans les forfaits PenEcho Cloud",
            "Destination des requêtes": "PenEcho Cloud"
          },
          {
            "Voie": "Endpoint personnel",
            "De quoi il s’agit": "URL compatible OpenAI avec AI_PROVIDER=api",
            "Destination des requêtes": "Votre serveur ou fournisseur"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon sa politique de confidentialité, celle-ci couvre PenEcho Cloud, le site, les comptes et le relais d’appareils, et une installation auto-hébergée ou locale peut traiter les données entièrement sur votre ordinateur ou serveur.** PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "La politique a été mise à jour pour la dernière fois le 2 novembre 2026 et porte la mention exploitation d’essai. Elle ne nomme ni société exploitante, ni adresse, ni pays de droit applicable, et les conditions renvoient seulement au droit applicable à l’exploitant du service.",
          "Les agents qui appellent un modèle cloud envoient votre prompt et le contexte du projet à ce fournisseur ; lequel dépend de l’agent ajouté, non de PenEcho.",
          "Le document d’architecture indique que le serveur écoute par défaut sur toutes les interfaces réseau, si bien que l’accès en réseau local fonctionne ; le README demande de choisir un code d’accès à l’installation.",
          "La politique décrit des comptages d’usage désactivables et indique que les clés d’API de modèles saisies pour un ordinateur local restent sur l’ordinateur lié.",
          "L’AGPL-3.0 s’applique au code du dépôt ; le service payant PenEcho Cloud a ses propres conditions, et le README indique qu’une licence commerciale est disponible."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PenEcho face aux alternatives",
        "content": [
          "Ces outils couvrent une partie du même terrain : exécuter des agents de code, dessiner des schémas ou générer des diapositives."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "PenEcho",
            "À choisir si": "Vous voulez plusieurs agents sur une Line et un canevas pour croquis, schémas et brouillons de diapositives",
            "Prix": "Gratuit ; cloud payant facultatif"
          },
          {
            "Outil": "[Orca](/fr/power-local-llm/orca-review)",
            "À choisir si": "Vous voulez une application de bureau sous licence MIT qui exécute des agents de code dans des git worktrees parallèles",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[T3 Code](/fr/power-local-llm/t3-code-review)",
            "À choisir si": "Vous voulez une interface simple pour des agents de code déjà installés sur votre ordinateur",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Next AI Draw.io](/fr/power-local-llm/next-ai-draw-io-review)",
            "À choisir si": "Il vous faut seulement des schémas draw.io pilotés par chat",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Presenton](/fr/power-local-llm/presenton-review)",
            "À choisir si": "Il vous faut seulement des diapositives à partir d’un prompt avec un modèle local ou cloud",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "PenEcho est-il gratuit ?",
            "a": "Selon le README, l’application est gratuite sur votre ordinateur et ne demande pas de compte. PenEcho Cloud propose des forfaits payants avec crédits mensuels dans ses conditions, et les agents connectés vous facturent selon leurs propres forfaits."
          },
          {
            "q": "PenEcho fonctionne-t-il hors ligne avec un modèle local ?",
            "a": "Seulement en partie. L’application tourne sur votre ordinateur, mais ses agents appellent des fournisseurs externes, sauf si vous pointez le mode API vers un serveur local compatible OpenAI, comme le décrit le document d’architecture."
          },
          {
            "q": "Quels agents sont pris en charge ?",
            "a": "Le README cite Claude Code, Codex, OpenCode, Antigravity, Kimi, Pi, DeepSeek Harness, omp et un exécuteur intégré. Vous les ajoutez dans Settings."
          },
          {
            "q": "Existe-t-il une application pour téléphone ?",
            "a": "Aucune application mobile n’est indiquée sur le site ni dans le README. La version navigateur sur penecho.ai s’en rapproche le plus."
          },
          {
            "q": "Est-il maintenu ?",
            "a": "La version 1.5.1 est sortie le 3 décembre 2026, après la 1.5.0 du 26 novembre 2026 et la 1.4.0 du 7 octobre 2026. Le projet est jeune : son dépôt a été créé en juillet 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "PenEcho convient aux développeurs qui font déjà tourner plusieurs agents de code et veulent relecture partagée, suivi des tokens et un canevas pour croquis, schémas et brouillons de diapositives dans un espace open source.",
          "Les réserves : pas de modèle propre, donc l’usage local exige un endpoint compatible OpenAI ; ni société ni pays de droit applicable nommés dans la politique et les conditions ; pas d’application mobile ; et un projet jeune aux versions très rapprochées."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de PenEcho](https://penecho.ai/) — pages produit, téléchargements et modèles.",
          "[Dépôt GitHub](https://github.com/penecho/penecho) — README, licence et document d’architecture.",
          "[Guide de configuration MCP](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md) — service MCP intégré.",
          "[Politique de confidentialité](https://penecho.ai/privacy.html) — périmètre, installations locales et mesures d’audience.",
          "[Conditions](https://penecho.ai/terms.html) — forfaits cloud et droit applicable.",
          "[Version v1.5.1](https://github.com/penecho/penecho/releases/tag/v1.5.1) — fichiers et date de publication."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’Orca](/fr/power-local-llm/orca-review) — agents de code en parallèle dans des git worktrees.",
          "[Test de T3 Code](/fr/power-local-llm/t3-code-review) — interface pour agents de code installés.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/penecho-review-hero-ja.webp",
    "title": "PenEchoレビュー：AIキャンバス付きエージェント環境",
    "seoTitle": "PenEchoレビュー：マルチエージェントとAIキャンバス",
    "intro": "PenEchoは、複数のコーディングエージェントを1本のLineにまとめ、手書き、図、UIモックアップ、スライドテンプレート用のインタラクティブなキャンバスを加えたオープンソースの作業環境です。アプリは自分のPCで動き、その先のエージェントやモデルは自分で接続します。このレビューでは導入、ローカルモデルの使い方、プライバシー、比較候補を扱います。",
    "metaDescription": "PenEchoはClaude CodeやCodexなどを1本のLineで動かすAGPL-3.0の作業環境で、図やスライド用のAIキャンバスも備えます。情報源を確認済みです。",
    "twitterDescription": "PenEchoレビュー：手書き、図、スライド用のAIキャンバスを備えたオープンソースのマルチエージェント環境。情報源を確認しましたが、実機検証はしていません。",
    "audience": "Claude CodeやCodexなどのコーディングエージェントをすでに使っていて、レビュー、トークン節約、スケッチ・図・スライド案用のキャンバスを1つの環境にまとめたい開発者やメイカー。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "penecho review",
    "targetKeywords": [
      "PenEcho レビュー",
      "PenEcho Lines",
      "マルチエージェント 作業環境",
      "AIキャンバス 手書き 図",
      "Claude Code Codex 一元管理"
    ],
    "current_models_mentioned": [
      "Claude Code",
      "Codex",
      "OpenCode",
      "Antigravity",
      "Kimi",
      "Pi",
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenEchoは、複数のコーディングエージェントを1本のLineで動かし、手書き・図・スライドテンプレート用のAIキャンバスを加えたオープンソースの作業環境です。** アプリは自分のPCで無料ですが、ローカルで動かす独自モデルは付属せず、接続したエージェントがそれぞれのプロバイダーを使います。このレビューは公式サイト、README、ドキュメントに基づくもので、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "PenEchoはAIモデルをローカルで動かしますか？",
        "answer": "ドキュメントによると、PenEcho自体は動かしません。アプリは自分のPCで動きますが、追加したエージェントはそれぞれのプロバイダーを呼び出し、ローカルまたはセルフホストのモデルはOpenAI互換のURLで接続します。",
        "bullets": [
          "AGPL-3.0で商用ライセンスもあり、アプリは自分のPCで無料。クレジット制のPenEcho Cloudプランは任意です。",
          "macOSとWindowsはデスクトップ用インストーラー、Linuxはnpm（Node.js 22.19以上）またはソースから。",
          "最新リリースはv1.5.1（2026年12月3日）で、最後のコミットも同じ日です。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "PenEchoを入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "主な機能",
        "anchor": "what-is-penecho"
      },
      {
        "label": "エージェントとモデル",
        "anchor": "agents-and-models"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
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
        "label": "出典",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PenEchoは、複数のコーディングエージェントが1本のLineを共有し、ワンクリックのレビューと、スケッチ・図・スライド用のAIキャンバスを使えるオープンソースの作業環境です。"
          },
          {
            "type": "plain-terms",
            "text": "プロジェクトフォルダを開き、すでに使っているエージェントを追加すると、PenEchoがそれらを調整し、キャンバス上の書き込みがプロンプトと一緒にエージェントへ届きます。"
          }
        ],
        "items": [
          "READMEによると、Claude Code、Codex、OpenCode、Antigravity、Kimi、Pi、DeepSeek Harness、omp、内蔵ランナーに対応します。",
          "バージョン1.5.1では、UIデザイン20種と5枚構成のスライド13種のテンプレート、Lineごとの内蔵ブラウザー、初期状態で有効なOrchestratorが加わりました。",
          "macOSとWindows向けデスクトップアプリ、npmコマンド、penecho.aiのブラウザー版、ソースから動かす方法があります。",
          "ローカルまたはセルフホストのモデルはOpenAI互換のURLで使えます。CodexモードとClaude Codeモードはローカルプロバイダーを選びません。",
          "プライバシーポリシーはPenEcho Cloudを対象とし、ローカルまたはセルフホストのインストールでは、データを自分のPCやサーバー内だけで処理できる場合があると記しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "PenEchoを入手する",
        "content": [
          "**macOSまたはWindows用のデスクトップアプリをpenecho.aiからダウンロードするか、`npm install -g penecho`を実行するか、ブラウザー版を開きます。** READMEによると、アクセスコードを決め、プロジェクトフォルダを開き、Settings、Agentsでエージェントを追加します。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[penecho.ai](https://penecho.ai/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[PenEcho （GitHub）](https://github.com/penecho/penecho)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[ダウンロードページ](https://penecho.ai/downloads.html)"
          },
          {
            "項目": "npmパッケージ",
            "リンク": "[npmでのインストール（README）](https://github.com/penecho/penecho#install)"
          },
          {
            "項目": "MCPの設定",
            "リンク": "[MCPの設定](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md)"
          },
          {
            "項目": "リリース",
            "リンク": "[GitHubのリリース](https://github.com/penecho/penecho/releases)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー（PenEcho Cloud）](https://penecho.ai/privacy.html)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約（PenEcho Cloud）](https://penecho.ai/terms.html)"
          }
        ],
        "note": "ダウンロードページにはmacOS 13以降とWindows 10以降と書かれていますが、コード署名の記載はありません。リリース1.5.1にLinux用のインストーラーはありません。2026年12月23日に確認しました。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "PenEcho"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "PenEcho": "1.5.1（2026年12月3日公開）"
          },
          {
            "項目": "最終更新",
            "PenEcho": "2026年12月3日（リリースと最後のコミット）"
          },
          {
            "項目": "ライセンス",
            "PenEcho": "AGPL-3.0-only。商用ライセンスあり"
          },
          {
            "項目": "対応環境",
            "PenEcho": "macOS、Windows、Linux（npmまたはソース）、ブラウザー"
          },
          {
            "項目": "必要環境",
            "PenEcho": "アプリ内でモデルは動かない。npmまたはソースにはNode.js 22.19以上が必要"
          },
          {
            "項目": "モバイルアプリ",
            "PenEcho": "記載なし"
          },
          {
            "項目": "料金",
            "PenEcho": "自分のPCでは無料。有料のPenEcho Cloudプランは任意"
          },
          {
            "項目": "開発元",
            "PenEcho": "GitHubのPenEchoプロジェクト。会社名の記載なし"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-penecho",
        "title": "PenEchoでできること",
        "content": [
          "**PenEcho Linesでは、複数のコーディングエージェントが1つのプロジェクト記録で作業し、その成果をワンクリックでレビューできます。** 1つのエージェントが設計し、別のエージェントが実装し、さらに別のエージェントがレビューする形が取れ、Send fixesでチャット画面間のコピーなしに指摘を同じLineへ戻せます。",
          "プロジェクトによると、Orchestratorは大きな作業を分割し、タスク評価とモデル価格に基づいて各部分をエージェントに割り当てます。また、長い作業のトークン使用量をコンテキスト管理で約半分にできるとしていますが、PromptQuorumは測定していません。",
          "AIキャンバスは製品のもう半分で、手書き、数式、図、UIモックアップ、テンプレートからの5枚構成スライドに加え、ノートとカード、選択範囲向けのLasso AI、共同編集リンク、他のツールから呼び出せるMCPサービスを備えます。"
        ]
      },
      "details": {
        "id": "agents-and-models",
        "title": "エージェントとモデル",
        "content": [
          "**PenEchoには独自のローカルモデルは付属せず、エージェントを操作し、エンドポイントにつなぎます。** すでに契約しているエージェントのプラン、自分のAPIキー、またはPenEchoのモデルを使い、エージェントはSettingsで追加します。",
          "アーキテクチャ文書によると、ローカルまたはセルフホストのモデルのエンドポイントはAPIプロバイダーモードとOpenAI互換のURLを使い、CodexモードとClaude CodeモードはOllama型のプロバイダーを選びません。"
        ],
        "columns": [
          "経路",
          "内容",
          "送信先"
        ],
        "rows": [
          {
            "経路": "エージェントCLI",
            "内容": "Settingsで追加するClaude Code、Codex、OpenCodeなど",
            "送信先": "各エージェントのプロバイダー"
          },
          {
            "経路": "PenEchoのモデル",
            "内容": "PenEcho Cloudのプランで使えるモデル",
            "送信先": "PenEcho Cloud"
          },
          {
            "経路": "自前のエンドポイント",
            "内容": "AI_PROVIDER=apiで指定するOpenAI互換URL",
            "送信先": "自分のサーバーやプロバイダー"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プライバシーポリシーによると、対象はPenEcho Cloud、ウェブサイト、アカウント、デバイスリレーで、セルフホストまたはローカルのインストールではデータを自分のPCやサーバー内だけで処理できる場合があります。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "ポリシーの最終更新は2026年11月2日で、試験運用と記されています。運営会社、住所、準拠法の国は書かれておらず、利用規約はサービス運営者に適用される法律とだけ述べています。",
          "クラウドモデルを呼び出すエージェントは、プロンプトとプロジェクトの内容をそのプロバイダーに送ります。どのプロバイダーかは、PenEchoではなく追加したエージェントで決まります。",
          "アーキテクチャ文書によると、サーバーは初期状態ですべてのネットワークインターフェースで待ち受けるため、LANからも使えます。READMEはセットアップ時にアクセスコードを決めるよう案内しています。",
          "ポリシーには、オフにできる利用回数の集計があり、ローカルPC用に入力したモデルのAPIキーは連携したPCに残ると書かれています。",
          "AGPL-3.0はリポジトリのソースに適用されます。有料のPenEcho Cloudには別の利用規約があり、READMEは商用ライセンスが用意されていると記しています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PenEchoと代替候補の比較",
        "content": [
          "これらのツールは、コーディングエージェントの実行、図の作成、スライド生成のどれかを重なる形で担います。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "PenEcho",
            "向いている場合": "1本のLineで複数のエージェントを動かし、スケッチ・図・スライド案用のキャンバスも使いたい",
            "料金": "無料。有料クラウドは任意"
          },
          {
            "ツール": "[Orca](/ja/power-local-llm/orca-review)",
            "向いている場合": "MITライセンスのデスクトップアプリで、並列のgit worktreeでコーディングエージェントを動かしたい",
            "料金": "無料"
          },
          {
            "ツール": "[T3 Code](/ja/power-local-llm/t3-code-review)",
            "向いている場合": "PCに入れたコーディングエージェント向けのシンプルな画面がほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Next AI Draw.io](/ja/power-local-llm/next-ai-draw-io-review)",
            "向いている場合": "チャットで操作するdraw.ioの図だけでよい",
            "料金": "無料"
          },
          {
            "ツール": "[Presenton](/ja/power-local-llm/presenton-review)",
            "向いている場合": "ローカルまたはクラウドのモデルでプロンプトからスライドを作れれば十分",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "PenEchoは無料ですか？",
            "a": "READMEによると、アプリは自分のPCで無料で、アカウントも不要です。PenEcho Cloudには利用規約で月ごとのクレジット付き有料プランがあり、接続したエージェントはそれぞれのプランで課金されます。"
          },
          {
            "q": "ローカルモデルでオフライン利用できますか？",
            "a": "一部のみです。アプリ自体は自分のPCで動きますが、エージェントは外部プロバイダーを呼び出します。アーキテクチャ文書にあるとおり、APIモードをローカルのOpenAI互換サーバーに向ければ別です。"
          },
          {
            "q": "どのエージェントに対応していますか？",
            "a": "READMEにはClaude Code、Codex、OpenCode、Antigravity、Kimi、Pi、DeepSeek Harness、omp、内蔵ランナーが挙がっています。Settingsで追加します。"
          },
          {
            "q": "スマホアプリはありますか？",
            "a": "公式サイトにもREADMEにもモバイルアプリの記載はありません。近い手段はpenecho.aiのブラウザー版です。"
          },
          {
            "q": "メンテナンスされていますか？",
            "a": "リリース1.5.1は2026年12月3日に出ており、その前は2026年11月26日の1.5.0、2026年10月7日の1.4.0です。リポジトリは2026年7月に作られた新しいプロジェクトです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "PenEchoは、すでに複数のコーディングエージェントを使っていて、共有レビュー、トークンの確認、スケッチ・図・スライド案用のキャンバスを1つのオープンソース環境にまとめたい開発者に向いています。",
          "留意点は次のとおりです。独自モデルがないためローカル利用にはOpenAI互換のエンドポイントが必要なこと、ポリシーと規約に会社名も準拠法の国もないこと、モバイルアプリがないこと、そして新しく更新の速いプロジェクトであることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[PenEcho公式サイト](https://penecho.ai/) — 製品ページ、ダウンロード、モデル。",
          "[GitHubリポジトリ](https://github.com/penecho/penecho) — README、ライセンス、アーキテクチャ文書。",
          "[MCP設定ガイド](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md) — 内蔵のMCPサービス。",
          "[プライバシーポリシー](https://penecho.ai/privacy.html) — 適用範囲、ローカルインストール、利用状況の集計。",
          "[利用規約](https://penecho.ai/terms.html) — クラウドプランと準拠法。",
          "[リリースv1.5.1](https://github.com/penecho/penecho/releases/tag/v1.5.1) — 配布ファイルと公開日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Orcaレビュー](/ja/power-local-llm/orca-review) — git worktreeで並列に動くコーディングエージェント。",
          "[T3 Codeレビュー](/ja/power-local-llm/t3-code-review) — 導入済みのコーディングエージェント向けの画面。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/penecho-review-hero-zh.webp",
    "title": "PenEcho 评测：带 AI 画布的 Agent 工作区",
    "seoTitle": "PenEcho 评测：多 Agent 工作区与 AI 画布",
    "intro": "PenEcho 是一个开源工作区，把多个编程 Agent 放到同一条 Line 上，并提供用于手写、图表、界面草图和幻灯片模板的交互式画布。应用在你自己的电脑上运行，背后的 Agent 和模型由你自行接入。本评测涵盖安装、本地模型的接入方式、隐私和同类工具。",
    "metaDescription": "PenEcho 是 AGPL-3.0 开源工作区，可让 Claude Code、Codex 等 Agent 在同一条 Line 上协作，并带有用于图表和幻灯片的 AI 画布，来源已核对。",
    "twitterDescription": "PenEcho 评测：带 AI 画布的开源多 Agent 工作区，可用于手写、图表和幻灯片。已核对来源，未做实际测试。",
    "audience": "已经在用 Claude Code 或 Codex 等编程 Agent，想把审查、节省 token 以及草图、图表和幻灯片草稿画布放进同一个工作区的开发者和创作者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "penecho review",
    "targetKeywords": [
      "PenEcho 评测",
      "PenEcho Lines",
      "多 Agent 工作区",
      "AI 画布 手写 图表",
      "Claude Code Codex 同一工作区"
    ],
    "current_models_mentioned": [
      "Claude Code",
      "Codex",
      "OpenCode",
      "Antigravity",
      "Kimi",
      "Pi",
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenEcho 是一个开源工作区，让多个编程 Agent 在同一条 Line 上协作，并附带用于手写、图表和幻灯片模板的 AI 画布。** 应用在你的电脑上免费使用，但没有自带可在本地运行的模型：你接入的 Agent 使用各自的服务商。本评测基于官网、README 和文档，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "PenEcho 会在本地运行 AI 模型吗？",
        "answer": "据文档，它本身不会：应用在你的电脑上运行，你添加的 Agent 会调用各自的服务商，本地或自托管模型可通过兼容 OpenAI 的 URL 接入。",
        "bullets": [
          "AGPL-3.0，另有商业许可；应用在你的电脑上免费，带额度的 PenEcho Cloud 套餐为可选。",
          "macOS 和 Windows 有桌面安装包；Linux 通过 npm（Node.js 22.19 及以上）或源码安装。",
          "最新版本为 v1.5.1（2026 年 12 月 3 日），与最近一次提交是同一天。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 PenEcho",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "主要功能",
        "anchor": "what-is-penecho"
      },
      {
        "label": "Agent 与模型",
        "anchor": "agents-and-models"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "同类工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PenEcho 是一个开源工作区，多个编程 Agent 共用一条 Line，支持一键审查，并带有用于草图、图表和幻灯片的 AI 画布。"
          },
          {
            "type": "plain-terms",
            "text": "你打开项目文件夹，添加已在使用的 Agent，PenEcho 负责协调它们，并提供一块画布，画布上的标注会连同提示词一起交给 Agent。"
          }
        ],
        "items": [
          "据 README，支持 Claude Code、Codex、OpenCode、Antigravity、Kimi、Pi、DeepSeek Harness、omp 和内置运行器。",
          "1.5.1 版新增 20 个界面设计模板和 13 个五页幻灯片模板、每条 Line 一个内嵌浏览器，以及默认开启的 Orchestrator。",
          "提供 macOS 和 Windows 桌面应用、npm 命令、penecho.ai 的浏览器版，以及从源码运行的方式。",
          "本地或自托管模型通过兼容 OpenAI 的 URL 使用；Codex 和 Claude Code 模式不会选择本地服务商。",
          "隐私政策涵盖 PenEcho Cloud，并称本地或自托管安装可能完全在你自己的电脑或服务器上处理数据。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 PenEcho",
        "content": [
          "**从 penecho.ai 下载 macOS 或 Windows 桌面应用，运行 `npm install -g penecho`，或直接打开浏览器版。** 据 README，需要设置访问码、打开项目文件夹，并在 Settings、Agents 中添加 Agent。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[penecho.ai](https://penecho.ai/)"
          },
          {
            "项目": "源代码",
            "链接": "[PenEcho （GitHub）](https://github.com/penecho/penecho)"
          },
          {
            "项目": "下载",
            "链接": "[下载页面](https://penecho.ai/downloads.html)"
          },
          {
            "项目": "npm 包",
            "链接": "[npm 安装（README）](https://github.com/penecho/penecho#install)"
          },
          {
            "项目": "MCP 设置",
            "链接": "[MCP 设置](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md)"
          },
          {
            "项目": "发布版本",
            "链接": "[GitHub 发布页](https://github.com/penecho/penecho/releases)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策（PenEcho Cloud）](https://penecho.ai/privacy.html)"
          },
          {
            "项目": "服务条款",
            "链接": "[服务条款（PenEcho Cloud）](https://penecho.ai/terms.html)"
          }
        ],
        "note": "下载页面标注需要 macOS 13 或更高版本、Windows 10 或更高版本，未提及代码签名。1.5.1 版没有 Linux 安装包。核对于 2026 年 12 月 23 日。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "PenEcho"
        ],
        "rows": [
          {
            "项目": "版本",
            "PenEcho": "1.5.1，发布于 2026 年 12 月 3 日"
          },
          {
            "项目": "最后更新",
            "PenEcho": "2026 年 12 月 3 日（发布和最后一次提交）"
          },
          {
            "项目": "许可证",
            "PenEcho": "AGPL-3.0-only；提供商业许可"
          },
          {
            "项目": "平台",
            "PenEcho": "macOS、Windows、Linux（npm 或源码）、浏览器"
          },
          {
            "项目": "硬件",
            "PenEcho": "应用内不运行模型；npm 或源码需要 Node.js 22.19 及以上"
          },
          {
            "项目": "手机应用",
            "PenEcho": "未列出"
          },
          {
            "项目": "价格",
            "PenEcho": "在自己的电脑上免费；PenEcho Cloud 付费套餐为可选"
          },
          {
            "项目": "开发者",
            "PenEcho": "GitHub 上的 PenEcho 项目；未提及公司"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-penecho",
        "title": "PenEcho 能做什么",
        "content": [
          "**PenEcho Lines 让多个编程 Agent 在同一份项目记录上协作，并可一键审查它们的产出。** 一个 Agent 负责设计，另一个负责实现，再一个负责审查，Send fixes 操作会把发现的问题送回同一条 Line，无需在各个聊天窗口之间复制上下文。",
          "据项目介绍，Orchestrator 会拆分较大的任务，并按任务评分和模型价格把各部分分配给 Agent。项目还称其上下文管理可把长任务的 token 用量大致减半；PromptQuorum 未对此做测量。",
          "AI 画布是产品的另一半：手写、公式、图表、界面草图，以及由模板生成的五页幻灯片，另有笔记与卡片、针对选区的 Lasso AI、协作链接，以及可供其他工具调用的 MCP 服务。"
        ]
      },
      "details": {
        "id": "agents-and-models",
        "title": "Agent 与模型",
        "content": [
          "**PenEcho 自身不带本地模型，它负责驱动 Agent 并连接各类端点。** 你可以使用已订阅的 Agent 套餐、自己的 API 密钥或 PenEcho 模型，并在 Settings 中添加 Agent。",
          "架构文档写明，本地或自托管模型端点使用 API 提供方模式和兼容 OpenAI 的 URL，而 Codex 和 Claude Code 模式不会选择 Ollama 式的提供方。"
        ],
        "columns": [
          "途径",
          "说明",
          "请求去向"
        ],
        "rows": [
          {
            "途径": "Agent CLI",
            "说明": "在 Settings 中添加的 Claude Code、Codex、OpenCode 等",
            "请求去向": "各 Agent 使用的服务商"
          },
          {
            "途径": "PenEcho 模型",
            "说明": "PenEcho Cloud 套餐提供的模型",
            "请求去向": "PenEcho Cloud"
          },
          {
            "途径": "自有端点",
            "说明": "用 AI_PROVIDER=api 设置的兼容 OpenAI 的 URL",
            "请求去向": "你自己的服务器或服务商"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据其隐私政策，该政策涵盖 PenEcho Cloud、网站、账户和设备中继，而自托管或本地安装可能完全在你自己的电脑或服务器上处理数据。** PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "该政策最后更新于 2026 年 11 月 2 日，标注为试运行。其中没有写明运营公司、地址或适用法律所属国家，服务条款只提到适用于服务运营方的法律。",
          "调用云端模型的 Agent 会把你的提示词和项目上下文发送给该服务商；具体是哪家，取决于你添加的 Agent，而不是 PenEcho。",
          "架构文档称服务器默认监听所有网络接口，因此局域网内可以访问；README 要求在设置时选择一个访问码。",
          "政策提到可关闭的使用次数统计，并称为本地电脑输入的模型 API 密钥保留在所关联的电脑上。",
          "AGPL-3.0 适用于仓库中的源码；付费的 PenEcho Cloud 服务另有条款，README 称可提供商业许可。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PenEcho 与同类工具对比",
        "content": [
          "这些工具各自覆盖相近领域的一部分：运行编程 Agent、绘制图表或生成幻灯片。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "PenEcho",
            "适合场景": "想让多个 Agent 共用一条 Line，并有一块画布用于草图、图表和幻灯片草稿",
            "价格": "免费；付费云服务可选"
          },
          {
            "工具": "[Orca](/zh/power-local-llm/orca-review)",
            "适合场景": "想要 MIT 许可的桌面应用，在并行的 git worktree 中运行编程 Agent",
            "价格": "免费"
          },
          {
            "工具": "[T3 Code](/zh/power-local-llm/t3-code-review)",
            "适合场景": "想要一个简洁界面，来操作已装在电脑上的编程 Agent",
            "价格": "免费"
          },
          {
            "工具": "[Next AI Draw.io](/zh/power-local-llm/next-ai-draw-io-review)",
            "适合场景": "只需要用聊天生成 draw.io 图表",
            "价格": "免费"
          },
          {
            "工具": "[Presenton](/zh/power-local-llm/presenton-review)",
            "适合场景": "只需要用本地或云端模型根据提示词生成幻灯片",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "PenEcho 免费吗？",
            "a": "据 README，应用在你的电脑上免费，无需账户。PenEcho Cloud 的条款中有带每月额度的付费套餐，你接入的 Agent 则按各自的套餐计费。"
          },
          {
            "q": "PenEcho 能用本地模型离线使用吗？",
            "a": "只能部分实现。应用本身在你的电脑上运行，但其 Agent 会调用外部服务商，除非按架构文档所述，把 API 模式指向本地兼容 OpenAI 的服务器。"
          },
          {
            "q": "支持哪些 Agent？",
            "a": "README 列出 Claude Code、Codex、OpenCode、Antigravity、Kimi、Pi、DeepSeek Harness、omp 和内置运行器，可在 Settings 中添加。"
          },
          {
            "q": "有手机应用吗？",
            "a": "官网和 README 都没有列出手机应用，最接近的是 penecho.ai 的浏览器版。"
          },
          {
            "q": "还在维护吗？",
            "a": "1.5.1 版发布于 2026 年 12 月 3 日，此前是 2026 年 11 月 26 日的 1.5.0 和 2026 年 10 月 7 日的 1.4.0。项目较新，仓库创建于 2026 年 7 月。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "PenEcho 适合已经在用多个编程 Agent 的开发者，他们想在一个开源工作区里获得共享审查、token 统计，以及用于草图、图表和幻灯片草稿的画布。",
          "需要留意的是：没有自带模型，本地使用需要兼容 OpenAI 的端点；政策和条款中没有公司名称或适用法律所属国家；没有手机应用；项目较新且版本更新很快。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[PenEcho 官网](https://penecho.ai/) — 产品页面、下载和模型。",
          "[GitHub 仓库](https://github.com/penecho/penecho) — README、许可证和架构文档。",
          "[MCP 设置指南](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md) — 内置 MCP 服务。",
          "[隐私政策](https://penecho.ai/privacy.html) — 适用范围、本地安装和使用统计。",
          "[服务条款](https://penecho.ai/terms.html) — 云端套餐和适用法律。",
          "[发布版本 v1.5.1](https://github.com/penecho/penecho/releases/tag/v1.5.1) — 文件和发布日期。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Orca 评测](/zh/power-local-llm/orca-review) — 在 git worktree 中并行运行的编程 Agent。",
          "[T3 Code 评测](/zh/power-local-llm/t3-code-review) — 面向已安装编程 Agent 的界面。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/penecho-review-hero-pt.webp",
    "title": "PenEcho, análise: espaço de agentes com tela de IA",
    "seoTitle": "PenEcho: espaço multiagente com tela de IA, análise",
    "intro": "O PenEcho é um espaço de trabalho de código aberto que reúne vários agentes de programação em uma mesma Line e acrescenta uma tela interativa para escrita à mão, diagramas, protótipos de interface e modelos de slides. O aplicativo roda no seu computador, e os agentes e modelos por trás dele são os que você conecta. Esta análise cobre instalação, o caminho para modelos locais, privacidade e alternativas.",
    "metaDescription": "O PenEcho é um espaço de trabalho AGPL-3.0 que roda Claude Code, Codex e outros agentes em uma Line, com tela de IA para diagramas e slides.",
    "twitterDescription": "Análise do PenEcho: espaço multiagente de código aberto com tela de IA para escrita, diagramas e slides. Fontes verificadas, sem testes práticos.",
    "audience": "Desenvolvedores e criadores que já usam agentes de programação como Claude Code ou Codex e querem um só espaço para revisão, economia de tokens e uma tela para esboços, diagramas e rascunhos de slides.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "penecho review",
    "targetKeywords": [
      "análise penecho",
      "penecho lines",
      "espaço de trabalho multiagente",
      "tela ia escrita à mão diagramas",
      "claude code codex um espaço"
    ],
    "current_models_mentioned": [
      "Claude Code",
      "Codex",
      "OpenCode",
      "Antigravity",
      "Kimi",
      "Pi",
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O PenEcho é um espaço de trabalho de código aberto que roda vários agentes de programação em uma Line e acrescenta uma tela de IA para escrita à mão, diagramas e modelos de slides.** O app é gratuito no seu computador, mas não traz um modelo próprio para rodar localmente: os agentes que você conecta usam seus próprios provedores. Esta análise se baseia no site, no README e na documentação, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O PenEcho executa modelos de IA localmente?",
        "answer": "Não por conta própria, segundo a documentação: o app roda no seu computador, os agentes adicionados chamam seus próprios provedores, e um modelo local ou auto-hospedado pode ser conectado por uma URL compatível com a OpenAI.",
        "bullets": [
          "AGPL-3.0 com licença comercial disponível; o app é gratuito no seu computador e os planos do PenEcho Cloud com créditos são opcionais.",
          "Instaladores de desktop para macOS e Windows; Linux por npm (Node.js 22.19 ou mais recente) ou pelo código-fonte.",
          "Última versão v1.5.1 (3 de dezembro de 2026), no mesmo dia do último commit."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o PenEcho",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-penecho"
      },
      {
        "label": "Agentes e modelos",
        "anchor": "agents-and-models"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "label": "Leituras relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O PenEcho é um espaço de trabalho de código aberto em que vários agentes de programação compartilham uma Line, com revisão em um clique e uma tela de IA para esboços, diagramas e slides."
          },
          {
            "type": "plain-terms",
            "text": "Você abre uma pasta de projeto, adiciona os agentes que já usa, e o PenEcho os coordena e oferece uma tela cujas marcações chegam aos agentes junto com o seu prompt."
          }
        ],
        "items": [
          "Segundo o README, funciona com Claude Code, Codex, OpenCode, Antigravity, Kimi, Pi, DeepSeek Harness, omp e um executor integrado.",
          "A versão 1.5.1 traz 20 modelos de design de interface e 13 de apresentações de cinco slides, um navegador integrado por Line e um Orchestrator ativado por padrão.",
          "Apps de desktop para macOS e Windows, um comando npm, uma versão no navegador em penecho.ai e um caminho pelo código-fonte.",
          "Um modelo local ou auto-hospedado funciona por uma URL compatível com a OpenAI; os modos do Codex e do Claude Code não escolhem um provedor local.",
          "A política de privacidade cobre o PenEcho Cloud e diz que uma instalação local ou auto-hospedada pode processar os dados inteiramente no seu computador ou servidor."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o PenEcho",
        "content": [
          "**Baixe o app de desktop para macOS ou Windows em penecho.ai, execute `npm install -g penecho` ou abra a versão no navegador.** Segundo o README, você escolhe um código de acesso, abre uma pasta de projeto e adiciona seus agentes em Settings, Agents."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[penecho.ai](https://penecho.ai/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[PenEcho no GitHub](https://github.com/penecho/penecho)"
          },
          {
            "Item": "Download",
            "Link": "[Página de downloads](https://penecho.ai/downloads.html)"
          },
          {
            "Item": "Pacote npm",
            "Link": "[Instalação com npm (README)](https://github.com/penecho/penecho#install)"
          },
          {
            "Item": "Configuração do MCP",
            "Link": "[Configuração do MCP](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md)"
          },
          {
            "Item": "Versões",
            "Link": "[GitHub Releases](https://github.com/penecho/penecho/releases)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade (PenEcho Cloud)](https://penecho.ai/privacy.html)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos (PenEcho Cloud)](https://penecho.ai/terms.html)"
          }
        ],
        "note": "A página de downloads indica macOS 13 ou mais recente e Windows 10 ou mais recente; a assinatura de código não é mencionada. Não há arquivo instalador para Linux na versão 1.5.1. Verificado em 23 de dezembro de 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "PenEcho"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "PenEcho": "1.5.1, publicada em 3 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "PenEcho": "3 de dezembro de 2026 (versão e último commit)"
          },
          {
            "Atributo": "Licença",
            "PenEcho": "AGPL-3.0-only; licença comercial disponível"
          },
          {
            "Atributo": "Plataforma",
            "PenEcho": "macOS, Windows, Linux (npm ou código-fonte), navegador"
          },
          {
            "Atributo": "Hardware",
            "PenEcho": "Nenhum modelo roda dentro do app; Node.js 22.19 ou mais recente para npm ou código-fonte"
          },
          {
            "Atributo": "Apps móveis",
            "PenEcho": "Nenhum indicado"
          },
          {
            "Atributo": "Preço",
            "PenEcho": "Grátis no seu computador; planos pagos opcionais do PenEcho Cloud"
          },
          {
            "Atributo": "Desenvolvedor",
            "PenEcho": "Projeto PenEcho no GitHub; nenhuma empresa citada"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-penecho",
        "title": "O que o PenEcho faz",
        "content": [
          "**O PenEcho Lines permite que vários agentes de programação trabalhem em um mesmo registro de projeto e que você revise o resultado com um clique.** Um agente pode projetar, outro implementar e outro revisar, e a ação Send fixes devolve os achados na mesma Line sem copiar contexto entre janelas de chat.",
          "Segundo o projeto, um Orchestrator divide trabalhos maiores e distribui as partes entre agentes conforme avaliações de tarefas e preços de modelos. O projeto também afirma que sua gestão de contexto reduz à metade, aproximadamente, o uso de tokens em tarefas longas; o PromptQuorum não mediu isso.",
          "A tela de IA é a outra metade do produto: escrita à mão, equações, diagramas, protótipos de interface e apresentações de cinco slides a partir de modelos, com notas e cartões, Lasso AI para áreas marcadas, links de colaboração e um serviço MCP que outras ferramentas podem chamar."
        ]
      },
      "details": {
        "id": "agents-and-models",
        "title": "Agentes e modelos",
        "content": [
          "**O PenEcho não traz nenhum modelo local próprio; ele controla agentes e se conecta a endpoints.** Você usa os planos de agentes que já paga, sua própria chave de API ou modelos do PenEcho, e adiciona agentes em Settings.",
          "O documento de arquitetura afirma que endpoints de modelos locais ou auto-hospedados usam o modo de provedor API com uma URL compatível com a OpenAI, e que os modos do Codex e do Claude Code não escolhem um provedor ao estilo Ollama."
        ],
        "columns": [
          "Caminho",
          "O que é",
          "Para onde vão os pedidos"
        ],
        "rows": [
          {
            "Caminho": "CLIs de agentes",
            "O que é": "Claude Code, Codex, OpenCode e outros, adicionados em Settings",
            "Para onde vão os pedidos": "O provedor de cada agente"
          },
          {
            "Caminho": "Modelos do PenEcho",
            "O que é": "Modelos incluídos nos planos do PenEcho Cloud",
            "Para onde vão os pedidos": "PenEcho Cloud"
          },
          {
            "Caminho": "Endpoint próprio",
            "O que é": "URL compatível com a OpenAI com AI_PROVIDER=api",
            "Para onde vão os pedidos": "Seu próprio servidor ou provedor"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a política de privacidade, ela cobre o PenEcho Cloud, o site, as contas e o relé de dispositivos, e uma instalação auto-hospedada ou local pode processar os dados inteiramente no seu computador ou servidor.** O PromptQuorum não inspecionou o tráfego de rede."
        ],
        "items": [
          "A política foi atualizada pela última vez em 2 de novembro de 2026 e consta como operação de teste. Ela não cita empresa operadora, endereço nem país da lei aplicável, e os termos remetem apenas à lei aplicável ao operador do serviço.",
          "Agentes que chamam um modelo na nuvem enviam seu prompt e o contexto do projeto a esse provedor; qual é depende do agente adicionado, não do PenEcho.",
          "O documento de arquitetura diz que o servidor escuta em todas as interfaces de rede por padrão, de modo que o acesso pela rede local funciona; o README pede para escolher um código de acesso na configuração.",
          "A política descreve contagens de uso que podem ser desativadas e diz que as chaves de API de modelos inseridas para um computador local permanecem no computador vinculado.",
          "A AGPL-3.0 se aplica ao código do repositório; o serviço pago PenEcho Cloud tem termos próprios, e o README informa que há licença comercial disponível."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PenEcho e as alternativas",
        "content": [
          "Estas ferramentas cobrem partes do mesmo terreno: executar agentes de programação, desenhar diagramas ou gerar slides."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "PenEcho",
            "Escolha se": "Você quer vários agentes em uma Line e uma tela para esboços, diagramas e rascunhos de slides",
            "Preço": "Grátis; nuvem paga opcional"
          },
          {
            "Ferramenta": "[Orca](/pt/power-local-llm/orca-review)",
            "Escolha se": "Você quer um app de desktop com licença MIT que roda agentes de programação em git worktrees paralelos",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[T3 Code](/pt/power-local-llm/t3-code-review)",
            "Escolha se": "Você quer uma interface simples para agentes de programação já instalados no computador",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Next AI Draw.io](/pt/power-local-llm/next-ai-draw-io-review)",
            "Escolha se": "Você só precisa de diagramas do draw.io guiados por chat",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Presenton](/pt/power-local-llm/presenton-review)",
            "Escolha se": "Você só precisa de slides a partir de um prompt com modelo local ou na nuvem",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O PenEcho é gratuito?",
            "a": "Segundo o README, o app é gratuito no seu computador e não exige conta. O PenEcho Cloud tem planos pagos com créditos mensais nos seus termos, e os agentes que você conecta cobram conforme seus próprios planos."
          },
          {
            "q": "O PenEcho funciona offline com um modelo local?",
            "a": "Só em parte. O app roda no seu computador, mas seus agentes chamam provedores externos, a menos que você aponte o modo API para um servidor local compatível com a OpenAI, como descreve o documento de arquitetura."
          },
          {
            "q": "Quais agentes ele suporta?",
            "a": "O README lista Claude Code, Codex, OpenCode, Antigravity, Kimi, Pi, DeepSeek Harness, omp e um executor integrado. Você os adiciona em Settings."
          },
          {
            "q": "Existe app para celular?",
            "a": "Nenhum app móvel é indicado no site nem no README. A versão no navegador em penecho.ai é a opção mais próxima."
          },
          {
            "q": "Ele é mantido?",
            "a": "A versão 1.5.1 saiu em 3 de dezembro de 2026, depois da 1.5.0 de 26 de novembro de 2026 e da 1.4.0 de 7 de outubro de 2026. O projeto é jovem: seu repositório foi criado em julho de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O PenEcho serve a desenvolvedores que já usam vários agentes de programação e querem revisão compartilhada, acompanhamento de tokens e uma tela para esboços, diagramas e rascunhos de slides em um espaço de código aberto.",
          "As ressalvas: não traz modelo próprio, então o uso local exige um endpoint compatível com a OpenAI; a política e os termos não citam empresa nem país da lei aplicável; não há app móvel; e é um projeto jovem com versões frequentes."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do PenEcho](https://penecho.ai/) — páginas do produto, downloads e modelos.",
          "[Repositório no GitHub](https://github.com/penecho/penecho) — README, licença e documento de arquitetura.",
          "[Guia de configuração do MCP](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md) — serviço MCP integrado.",
          "[Política de privacidade](https://penecho.ai/privacy.html) — escopo, instalações locais e métricas de uso.",
          "[Termos](https://penecho.ai/terms.html) — planos na nuvem e lei aplicável.",
          "[Versão v1.5.1](https://github.com/penecho/penecho/releases/tag/v1.5.1) — arquivos e data de publicação."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Orca](/pt/power-local-llm/orca-review) — agentes de programação em paralelo com git worktrees.",
          "[Análise do T3 Code](/pt/power-local-llm/t3-code-review) — interface para agentes de programação instalados.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/penecho-review-hero-ar.webp",
    "title": "مراجعة PenEcho: مساحة وكلاء بلوحة ذكاء اصطناعي",
    "seoTitle": "مراجعة PenEcho: مساحة متعددة الوكلاء ولوحة ذكاء اصطناعي",
    "intro": "PenEcho مساحة عمل مفتوحة المصدر تجمع عدة وكلاء برمجة على Line واحد، وتضيف لوحة تفاعلية للكتابة اليدوية والمخططات ونماذج الواجهات وقوالب الشرائح. يعمل التطبيق على حاسوبك، أما الوكلاء والنماذج التي خلفه فتوصلها أنت. تشمل هذه المراجعة التثبيت وطريق النماذج المحلية والخصوصية والبدائل.",
    "metaDescription": "PenEcho مساحة عمل بترخيص AGPL-3.0 تشغّل Claude Code وCodex ووكلاء آخرين على Line واحد، مع لوحة ذكاء اصطناعي للمخططات والشرائح. المصادر مفحوصة.",
    "twitterDescription": "مراجعة PenEcho: مساحة عمل مفتوحة المصدر متعددة الوكلاء بلوحة ذكاء اصطناعي للكتابة اليدوية والمخططات والشرائح. المصادر مفحوصة دون تجربة عملية.",
    "audience": "مطوّرون وصنّاع يستخدمون وكلاء برمجة مثل Claude Code أو Codex ويريدون مساحة واحدة للمراجعة وتوفير الرموز ولوحة للرسوم التخطيطية والمخططات ومسودات الشرائح.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "penecho review",
    "targetKeywords": [
      "مراجعة PenEcho",
      "PenEcho Lines",
      "مساحة عمل متعددة الوكلاء",
      "لوحة ذكاء اصطناعي كتابة يدوية مخططات",
      "Claude Code Codex مساحة واحدة"
    ],
    "current_models_mentioned": [
      "Claude Code",
      "Codex",
      "OpenCode",
      "Antigravity",
      "Kimi",
      "Pi",
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenEcho مساحة عمل مفتوحة المصدر تشغّل عدة وكلاء برمجة على Line واحد وتضيف لوحة ذكاء اصطناعي للكتابة اليدوية والمخططات وقوالب الشرائح.** التطبيق مجاني على حاسوبك، لكنه لا يأتي بنموذج خاص للتشغيل محليًا: الوكلاء الذين توصلهم يستخدمون مزوّديهم. تعتمد المراجعة على الموقع وملف README والتوثيق، لا على تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل PenEcho نماذج الذكاء الاصطناعي محليًا؟",
        "answer": "ليس بنفسه بحسب التوثيق: التطبيق يعمل على حاسوبك، والوكلاء الذين تضيفهم يستدعون مزوّديهم، ويمكن ربط نموذج محلي أو مستضاف ذاتيًا عبر رابط متوافق مع OpenAI.",
        "bullets": [
          "ترخيص AGPL-3.0 مع ترخيص تجاري متاح؛ التطبيق مجاني على حاسوبك، وخطط PenEcho Cloud بالرصيد اختيارية.",
          "مثبّتات سطح المكتب لنظامي macOS وWindows؛ وLinux عبر npm (إصدار Node.js 22.19 أو أحدث) أو من الشيفرة المصدرية.",
          "آخر إصدار v1.5.1 (3 ديسمبر 2026)، وهو يوم آخر commit نفسه."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على PenEcho",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-penecho"
      },
      {
        "label": "الوكلاء والنماذج",
        "anchor": "agents-and-models"
      },
      {
        "label": "الخصوصية والقيود",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PenEcho مساحة عمل مفتوحة المصدر يتشارك فيها عدة وكلاء برمجة Line واحدًا، مع مراجعة بنقرة واحدة ولوحة ذكاء اصطناعي للرسوم والمخططات والشرائح."
          },
          {
            "type": "plain-terms",
            "text": "تفتح مجلد مشروع وتضيف الوكلاء الذين تستخدمهم أصلًا، فينسّقهم PenEcho ويمنحك لوحة تصل علاماتك عليها إلى الوكلاء مع طلبك."
          }
        ],
        "items": [
          "بحسب README، يعمل مع Claude Code وCodex وOpenCode وAntigravity وKimi وPi وDeepSeek Harness وomp ومشغّل مدمج.",
          "يضيف الإصدار 1.5.1 عشرين قالب تصميم واجهات و13 قالب عرض من خمس شرائح، ومتصفحًا مدمجًا لكل Line، وOrchestrator مفعّلًا افتراضيًا.",
          "تطبيقات سطح المكتب لنظامي macOS وWindows، وأمر npm، ونسخة في المتصفح على penecho.ai، وطريق التشغيل من الشيفرة المصدرية.",
          "يعمل النموذج المحلي أو المستضاف ذاتيًا عبر رابط متوافق مع OpenAI؛ أما وضعا Codex وClaude Code فلا يختاران مزوّدًا محليًا.",
          "تغطي سياسة الخصوصية PenEcho Cloud، وتقول إن التثبيت المحلي أو المستضاف ذاتيًا قد يعالج البيانات كليًا على حاسوبك أو خادمك."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على PenEcho",
        "content": [
          "**نزّل تطبيق سطح المكتب لنظام macOS أو Windows من penecho.ai، أو شغّل `npm install -g penecho`، أو افتح نسخة المتصفح.** بحسب README تختار رمز دخول، وتفتح مجلد مشروع، وتضيف وكلاءك من Settings ثم Agents."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[penecho.ai](https://penecho.ai/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[PenEcho على GitHub](https://github.com/penecho/penecho)"
          },
          {
            "البند": "التنزيل",
            "الرابط": "[صفحة التنزيل](https://penecho.ai/downloads.html)"
          },
          {
            "البند": "حزمة npm",
            "الرابط": "[التثبيت عبر npm (README)](https://github.com/penecho/penecho#install)"
          },
          {
            "البند": "إعداد MCP",
            "الرابط": "[إعداد MCP](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[إصدارات GitHub](https://github.com/penecho/penecho/releases)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية (PenEcho Cloud)](https://penecho.ai/privacy.html)"
          },
          {
            "البند": "الشروط",
            "الرابط": "[الشروط (PenEcho Cloud)](https://penecho.ai/terms.html)"
          }
        ],
        "note": "تذكر صفحة التنزيل macOS 13 أو أحدث وWindows 10 أو أحدث، ولا تذكر توقيع الشيفرة. لا يوجد ملف تثبيت لنظام Linux في الإصدار 1.5.1. جرى الفحص في 23 ديسمبر 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "PenEcho"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "PenEcho": "1.5.1، صدر في 3 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "PenEcho": "3 ديسمبر 2026 (الإصدار وآخر commit)"
          },
          {
            "البند": "الرخصة",
            "PenEcho": "AGPL-3.0-only؛ ترخيص تجاري متاح"
          },
          {
            "البند": "المنصة",
            "PenEcho": "macOS وWindows وLinux (npm أو المصدر) والمتصفح"
          },
          {
            "البند": "العتاد",
            "PenEcho": "لا يعمل أي نموذج داخل التطبيق؛ Node.js 22.19 أو أحدث لـ npm أو المصدر"
          },
          {
            "البند": "تطبيقات الهاتف",
            "PenEcho": "لا يوجد"
          },
          {
            "البند": "السعر",
            "PenEcho": "مجاني على حاسوبك؛ خطط PenEcho Cloud المدفوعة اختيارية"
          },
          {
            "البند": "المطوّر",
            "PenEcho": "مشروع PenEcho على GitHub؛ دون ذكر شركة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-penecho",
        "title": "ماذا يفعل PenEcho",
        "content": [
          "**يتيح PenEcho Lines لعدة وكلاء برمجة العمل على سجل مشروع واحد ومراجعة مخرجاتهم بنقرة واحدة.** يمكن لوكيل أن يصمّم وآخر أن ينفّذ وثالث أن يراجع، وتعيد عملية Send fixes الملاحظات إلى Line نفسه دون نسخ السياق بين نوافذ الدردشة.",
          "بحسب المشروع، يقسّم Orchestrator المهام الكبيرة ويوزّع الأجزاء على الوكلاء وفق تقييمات المهام وأسعار النماذج. ويذكر المشروع أيضًا أن إدارته للسياق تخفض استهلاك الرموز في المهام الطويلة إلى النصف تقريبًا؛ ولم يقس PromptQuorum ذلك.",
          "اللوحة نصف المنتج الآخر: كتابة يدوية ومعادلات ومخططات ونماذج واجهات وعروض من خمس شرائح من قوالب، مع ملاحظات وبطاقات وLasso AI للمناطق المحددة وروابط تعاون وخدمة MCP يمكن لأدوات أخرى استدعاؤها."
        ]
      },
      "details": {
        "id": "agents-and-models",
        "title": "الوكلاء والنماذج",
        "content": [
          "**لا يأتي PenEcho بنموذج محلي خاص؛ فهو يدير الوكلاء ويتصل بنقاط نهاية.** تستخدم خطط الوكلاء التي تدفع ثمنها أصلًا، أو مفتاح API خاصًا بك، أو نماذج PenEcho، وتضيف الوكلاء من Settings.",
          "تنص وثيقة البنية على أن نقاط نهاية النماذج المحلية أو المستضافة ذاتيًا تستخدم وضع مزوّد API مع رابط متوافق مع OpenAI، وأن وضعي Codex وClaude Code لا يختاران مزوّدًا على طراز Ollama."
        ],
        "columns": [
          "الطريق",
          "ما هو",
          "وجهة الطلبات"
        ],
        "rows": [
          {
            "الطريق": "واجهات الوكلاء",
            "ما هو": "Claude Code وCodex وOpenCode وغيرها تُضاف من Settings",
            "وجهة الطلبات": "مزوّد كل وكيل"
          },
          {
            "الطريق": "نماذج PenEcho",
            "ما هو": "نماذج ضمن خطط PenEcho Cloud",
            "وجهة الطلبات": "PenEcho Cloud"
          },
          {
            "الطريق": "نقطة نهاية خاصة",
            "ما هو": "رابط متوافق مع OpenAI عبر AI_PROVIDER=api",
            "وجهة الطلبات": "خادمك أو مزوّدك"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب سياسة الخصوصية، تغطي السياسة PenEcho Cloud والموقع والحسابات وترحيل الأجهزة، وقد يعالج التثبيت المستضاف ذاتيًا أو المحلي البيانات كليًا على حاسوبك أو خادمك.** لم يفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "حُدّثت السياسة آخر مرة في 2 نوفمبر 2026 وتحمل وصف تشغيل تجريبي. لا تذكر شركة مشغّلة ولا عنوانًا ولا بلد القانون المطبق، وتحيل الشروط فقط إلى القانون المطبق على مشغّل الخدمة.",
          "الوكلاء الذين يستدعون نموذجًا سحابيًا يرسلون طلبك وسياق المشروع إلى ذلك المزوّد؛ ويتوقف تحديده على الوكيل الذي تضيفه لا على PenEcho.",
          "تقول وثيقة البنية إن الخادم يستمع افتراضيًا على كل واجهات الشبكة، فيعمل الوصول عبر الشبكة المحلية؛ ويطلب README اختيار رمز دخول عند الإعداد.",
          "تصف السياسة عدّادات استخدام يمكن إيقافها، وتقول إن مفاتيح API للنماذج المدخلة لحاسوب محلي تبقى على الحاسوب المرتبط.",
          "ينطبق AGPL-3.0 على الشيفرة في المستودع؛ أما خدمة PenEcho Cloud المدفوعة فلها شروطها، ويذكر README توفر ترخيص تجاري."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PenEcho مقابل البدائل",
        "content": [
          "تغطي هذه الأدوات أجزاء من المجال نفسه: تشغيل وكلاء البرمجة أو رسم المخططات أو توليد الشرائح."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "PenEcho",
            "اخترها إذا": "تريد عدة وكلاء على Line واحد ولوحة للرسوم والمخططات ومسودات الشرائح",
            "السعر": "مجاني؛ السحابة المدفوعة اختيارية"
          },
          {
            "الأداة": "[Orca](/ar/power-local-llm/orca-review)",
            "اخترها إذا": "تريد تطبيق سطح مكتب بترخيص MIT يشغّل وكلاء البرمجة في git worktrees متوازية",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[T3 Code](/ar/power-local-llm/t3-code-review)",
            "اخترها إذا": "تريد واجهة بسيطة لوكلاء برمجة مثبّتين على حاسوبك",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Next AI Draw.io](/ar/power-local-llm/next-ai-draw-io-review)",
            "اخترها إذا": "تحتاج فقط إلى مخططات draw.io بالمحادثة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Presenton](/ar/power-local-llm/presenton-review)",
            "اخترها إذا": "تحتاج فقط إلى شرائح من طلب نصي بنموذج محلي أو سحابي",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل PenEcho مجاني؟",
            "a": "بحسب README التطبيق مجاني على حاسوبك ولا يحتاج حسابًا. لدى PenEcho Cloud خطط مدفوعة برصيد شهري في شروطه، ويحاسبك الوكلاء الذين توصلهم وفق خططهم."
          },
          {
            "q": "هل يعمل PenEcho دون اتصال بنموذج محلي؟",
            "a": "جزئيًا فقط. يعمل التطبيق على حاسوبك، لكن وكلاءه يستدعون مزوّدين خارجيين ما لم توجّه وضع API إلى خادم محلي متوافق مع OpenAI كما تصف وثيقة البنية."
          },
          {
            "q": "ما الوكلاء المدعومون؟",
            "a": "يذكر README كلًّا من Claude Code وCodex وOpenCode وAntigravity وKimi وPi وDeepSeek Harness وomp ومشغّلًا مدمجًا. تضيفها من Settings."
          },
          {
            "q": "هل يوجد تطبيق للهاتف؟",
            "a": "لا يُذكر تطبيق للهاتف في الموقع ولا في README. أقرب خيار هو نسخة المتصفح على penecho.ai."
          },
          {
            "q": "هل هو مُصان؟",
            "a": "صدر الإصدار 1.5.1 في 3 ديسمبر 2026 بعد 1.5.0 في 26 نوفمبر 2026 و1.4.0 في 7 أكتوبر 2026. المشروع حديث، فقد أُنشئ مستودعه في يوليو 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب PenEcho المطوّرين الذين يشغّلون أصلًا عدة وكلاء برمجة ويريدون مراجعة مشتركة وتتبعًا للرموز ولوحة للرسوم والمخططات ومسودات الشرائح داخل مساحة مفتوحة المصدر.",
          "التحفظات: لا نموذج خاصًا به، فالاستخدام المحلي يحتاج نقطة نهاية متوافقة مع OpenAI؛ ولا شركة ولا بلد قانون مطبق في السياسة والشروط؛ ولا تطبيق للهاتف؛ والمشروع حديث بإصدارات متلاحقة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع PenEcho](https://penecho.ai/) — صفحات المنتج والتنزيلات والنماذج.",
          "[مستودع GitHub](https://github.com/penecho/penecho) — README والترخيص ووثيقة البنية.",
          "[دليل إعداد MCP](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md) — خدمة MCP المدمجة.",
          "[سياسة الخصوصية](https://penecho.ai/privacy.html) — النطاق والتثبيت المحلي وإحصاءات الاستخدام.",
          "[الشروط](https://penecho.ai/terms.html) — الخطط السحابية والقانون المطبق.",
          "[الإصدار v1.5.1](https://github.com/penecho/penecho/releases/tag/v1.5.1) — الملفات وتاريخ النشر."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Orca](/ar/power-local-llm/orca-review) — وكلاء برمجة بالتوازي في git worktrees.",
          "[مراجعة T3 Code](/ar/power-local-llm/t3-code-review) — واجهة لوكلاء برمجة مثبّتين.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/penecho-review-hero-ko.webp",
    "title": "PenEcho 리뷰: AI 캔버스를 갖춘 에이전트 작업 공간",
    "seoTitle": "PenEcho 리뷰: 멀티 에이전트 작업 공간과 AI 캔버스",
    "intro": "PenEcho는 여러 코딩 에이전트를 하나의 Line에 모으고, 손글씨, 다이어그램, UI 목업, 슬라이드 템플릿용 인터랙티브 캔버스를 더한 오픈소스 작업 공간입니다. 앱은 내 컴퓨터에서 실행되고, 그 뒤의 에이전트와 모델은 직접 연결합니다. 이 리뷰는 설치, 로컬 모델 연결 방법, 개인정보, 비교 대상을 다룹니다.",
    "metaDescription": "PenEcho는 Claude Code, Codex 등 에이전트를 하나의 Line에서 돌리는 AGPL-3.0 작업 공간으로, 다이어그램과 슬라이드용 AI 캔버스도 갖췄습니다. 출처 확인 완료.",
    "twitterDescription": "PenEcho 리뷰: 손글씨, 다이어그램, 슬라이드용 AI 캔버스를 갖춘 오픈소스 멀티 에이전트 작업 공간. 출처를 확인했으며 직접 테스트는 하지 않았습니다.",
    "audience": "Claude Code나 Codex 같은 코딩 에이전트를 이미 쓰고 있으며, 리뷰, 토큰 절약, 스케치·다이어그램·슬라이드 초안용 캔버스를 한 작업 공간에 모으려는 개발자와 메이커.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "penecho review",
    "targetKeywords": [
      "PenEcho 리뷰",
      "PenEcho Lines",
      "멀티 에이전트 작업 공간",
      "AI 캔버스 손글씨 다이어그램",
      "Claude Code Codex 하나로"
    ],
    "current_models_mentioned": [
      "Claude Code",
      "Codex",
      "OpenCode",
      "Antigravity",
      "Kimi",
      "Pi",
      "DeepSeek Harness"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**PenEcho는 여러 코딩 에이전트를 하나의 Line에서 실행하고, 손글씨·다이어그램·슬라이드 템플릿용 AI 캔버스를 더한 오픈소스 작업 공간입니다.** 앱은 내 컴퓨터에서 무료지만 로컬에서 돌릴 자체 모델은 포함하지 않으며, 연결한 에이전트가 각자의 제공업체를 사용합니다. 이 리뷰는 공식 사이트, README, 문서를 바탕으로 하며 직접 테스트한 것은 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "PenEcho는 AI 모델을 로컬에서 실행하나요?",
        "answer": "문서에 따르면 PenEcho 자체는 그렇지 않습니다. 앱은 내 컴퓨터에서 실행되지만 추가한 에이전트는 각자의 제공업체를 호출하고, 로컬 또는 셀프 호스팅 모델은 OpenAI 호환 URL로 연결합니다.",
        "bullets": [
          "AGPL-3.0이며 상용 라이선스도 있습니다. 앱은 내 컴퓨터에서 무료이고, 크레딧 방식의 PenEcho Cloud 요금제는 선택 사항입니다.",
          "macOS와 Windows는 데스크톱 설치 파일, Linux는 npm(Node.js 22.19 이상) 또는 소스로 설치합니다.",
          "최신 릴리스는 v1.5.1(2026년 12월 3일)이며 마지막 커밋과 같은 날입니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "PenEcho 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-penecho"
      },
      {
        "label": "에이전트와 모델",
        "anchor": "agents-and-models"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "대안",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "PenEcho는 여러 코딩 에이전트가 하나의 Line을 공유하고, 원클릭 리뷰와 스케치·다이어그램·슬라이드용 AI 캔버스를 쓸 수 있는 오픈소스 작업 공간입니다."
          },
          {
            "type": "plain-terms",
            "text": "프로젝트 폴더를 열고 이미 쓰는 에이전트를 추가하면 PenEcho가 이들을 조율하고, 캔버스에 한 표시가 프롬프트와 함께 에이전트에 전달됩니다."
          }
        ],
        "items": [
          "README에 따르면 Claude Code, Codex, OpenCode, Antigravity, Kimi, Pi, DeepSeek Harness, omp, 내장 러너와 함께 쓸 수 있습니다.",
          "버전 1.5.1에는 UI 디자인 템플릿 20개와 5장짜리 프레젠테이션 템플릿 13개, Line별 내장 브라우저, 기본으로 켜진 Orchestrator가 추가되었습니다.",
          "macOS와 Windows용 데스크톱 앱, npm 명령, penecho.ai의 브라우저 버전, 소스 실행 방법이 있습니다.",
          "로컬 또는 셀프 호스팅 모델은 OpenAI 호환 URL로 쓰며, Codex와 Claude Code 모드는 로컬 제공업체를 고르지 않습니다.",
          "개인정보 처리방침은 PenEcho Cloud를 다루며, 로컬 또는 셀프 호스팅 설치는 데이터를 내 컴퓨터나 서버 안에서만 처리할 수 있다고 밝힙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "PenEcho 받기",
        "content": [
          "**penecho.ai에서 macOS 또는 Windows용 데스크톱 앱을 내려받거나, `npm install -g penecho`를 실행하거나, 브라우저 버전을 엽니다.** README에 따르면 접근 코드를 정하고, 프로젝트 폴더를 열고, Settings의 Agents에서 에이전트를 추가합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[penecho.ai](https://penecho.ai/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[PenEcho (GitHub)](https://github.com/penecho/penecho)"
          },
          {
            "항목": "다운로드",
            "링크": "[다운로드 페이지](https://penecho.ai/downloads.html)"
          },
          {
            "항목": "npm 패키지",
            "링크": "[npm 설치(README)](https://github.com/penecho/penecho#install)"
          },
          {
            "항목": "MCP 설정",
            "링크": "[MCP 설정](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md)"
          },
          {
            "항목": "릴리스",
            "링크": "[GitHub 릴리스](https://github.com/penecho/penecho/releases)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침(PenEcho Cloud)](https://penecho.ai/privacy.html)"
          },
          {
            "항목": "이용약관",
            "링크": "[이용약관(PenEcho Cloud)](https://penecho.ai/terms.html)"
          }
        ],
        "note": "다운로드 페이지에는 macOS 13 이상과 Windows 10 이상이 적혀 있고, 코드 서명은 언급되지 않습니다. 릴리스 1.5.1에는 Linux용 설치 파일이 없습니다. 2026년 12월 23일에 확인했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "PenEcho"
        ],
        "rows": [
          {
            "항목": "버전",
            "PenEcho": "1.5.1, 2026년 12월 3일 공개"
          },
          {
            "항목": "최근 업데이트",
            "PenEcho": "2026년 12월 3일(릴리스와 마지막 커밋)"
          },
          {
            "항목": "라이선스",
            "PenEcho": "AGPL-3.0-only, 상용 라이선스 제공"
          },
          {
            "항목": "플랫폼",
            "PenEcho": "macOS, Windows, Linux(npm 또는 소스), 브라우저"
          },
          {
            "항목": "하드웨어",
            "PenEcho": "앱 안에서 모델이 실행되지 않음, npm이나 소스에는 Node.js 22.19 이상 필요"
          },
          {
            "항목": "모바일 앱",
            "PenEcho": "표시 없음"
          },
          {
            "항목": "가격",
            "PenEcho": "내 컴퓨터에서는 무료, 유료 PenEcho Cloud 요금제는 선택"
          },
          {
            "항목": "개발자",
            "PenEcho": "GitHub의 PenEcho 프로젝트, 회사 이름 없음"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-penecho",
        "title": "PenEcho가 하는 일",
        "content": [
          "**PenEcho Lines는 여러 코딩 에이전트가 하나의 프로젝트 기록에서 작업하게 하고, 결과를 원클릭으로 리뷰하게 해 줍니다.** 한 에이전트가 설계하고 다른 에이전트가 구현하고 또 다른 에이전트가 리뷰할 수 있으며, Send fixes는 채팅 창 사이에 맥락을 복사하지 않고 지적 사항을 같은 Line으로 돌려보냅니다.",
          "프로젝트에 따르면 Orchestrator는 큰 작업을 나누고 작업 평가와 모델 가격을 기준으로 각 부분을 에이전트에 배정합니다. 또한 컨텍스트 관리로 긴 작업의 토큰 사용량을 대략 절반으로 줄인다고 하지만, PromptQuorum은 이를 측정하지 않았습니다.",
          "AI 캔버스는 제품의 나머지 절반으로, 손글씨, 수식, 다이어그램, UI 목업, 템플릿으로 만드는 5장짜리 프레젠테이션에 더해 노트와 카드, 선택 영역용 Lasso AI, 협업 링크, 다른 도구가 호출할 수 있는 MCP 서비스를 제공합니다."
        ]
      },
      "details": {
        "id": "agents-and-models",
        "title": "에이전트와 모델",
        "content": [
          "**PenEcho에는 자체 로컬 모델이 없으며, 에이전트를 구동하고 엔드포인트에 연결합니다.** 이미 결제 중인 에이전트 요금제, 내 API 키, 또는 PenEcho 모델을 쓰며, 에이전트는 Settings에서 추가합니다.",
          "아키텍처 문서에는 로컬 또는 셀프 호스팅 모델 엔드포인트가 API 제공업체 모드와 OpenAI 호환 URL을 쓰고, Codex와 Claude Code 모드는 Ollama식 제공업체를 고르지 않는다고 적혀 있습니다."
        ],
        "columns": [
          "경로",
          "내용",
          "요청이 가는 곳"
        ],
        "rows": [
          {
            "경로": "에이전트 CLI",
            "내용": "Settings에서 추가하는 Claude Code, Codex, OpenCode 등",
            "요청이 가는 곳": "각 에이전트의 제공업체"
          },
          {
            "경로": "PenEcho 모델",
            "내용": "PenEcho Cloud 요금제에 포함된 모델",
            "요청이 가는 곳": "PenEcho Cloud"
          },
          {
            "경로": "자체 엔드포인트",
            "내용": "AI_PROVIDER=api로 지정하는 OpenAI 호환 URL",
            "요청이 가는 곳": "내 서버 또는 제공업체"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침에 따르면 방침은 PenEcho Cloud, 웹사이트, 계정, 기기 릴레이를 다루며, 셀프 호스팅 또는 로컬 설치는 데이터를 내 컴퓨터나 서버 안에서만 처리할 수 있습니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "방침은 2026년 11월 2일에 마지막으로 갱신되었고 시범 운영으로 표시되어 있습니다. 운영 회사, 주소, 준거법 국가는 적혀 있지 않으며, 약관은 서비스 운영자에게 적용되는 법률만 언급합니다.",
          "클라우드 모델을 호출하는 에이전트는 프롬프트와 프로젝트 맥락을 해당 제공업체에 보냅니다. 어느 업체인지는 PenEcho가 아니라 추가한 에이전트에 달려 있습니다.",
          "아키텍처 문서에 따르면 서버는 기본으로 모든 네트워크 인터페이스에서 수신하므로 LAN 접속이 가능하며, README는 설정할 때 접근 코드를 정하라고 안내합니다.",
          "방침에는 끌 수 있는 사용 횟수 집계가 있고, 로컬 컴퓨터용으로 입력한 모델 API 키는 연결된 컴퓨터에 남는다고 적혀 있습니다.",
          "AGPL-3.0은 저장소의 소스에 적용됩니다. 유료 PenEcho Cloud 서비스에는 별도 약관이 있고, README는 상용 라이선스를 제공한다고 밝힙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "PenEcho와 대안 비교",
        "content": [
          "이 도구들은 코딩 에이전트 실행, 다이어그램 작성, 슬라이드 생성 중 일부를 겹쳐서 다룹니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "PenEcho",
            "이럴 때 선택": "하나의 Line에서 여러 에이전트를 돌리고 스케치·다이어그램·슬라이드 초안용 캔버스도 쓰고 싶을 때",
            "가격": "무료, 유료 클라우드는 선택"
          },
          {
            "도구": "[Orca](/ko/power-local-llm/orca-review)",
            "이럴 때 선택": "병렬 git worktree에서 코딩 에이전트를 돌리는 MIT 라이선스 데스크톱 앱이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[T3 Code](/ko/power-local-llm/t3-code-review)",
            "이럴 때 선택": "컴퓨터에 설치된 코딩 에이전트용 단순한 화면이 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Next AI Draw.io](/ko/power-local-llm/next-ai-draw-io-review)",
            "이럴 때 선택": "채팅으로 만드는 draw.io 다이어그램만 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Presenton](/ko/power-local-llm/presenton-review)",
            "이럴 때 선택": "로컬 또는 클라우드 모델로 프롬프트에서 슬라이드만 만들면 될 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "PenEcho는 무료인가요?",
            "a": "README에 따르면 앱은 내 컴퓨터에서 무료이며 계정이 필요 없습니다. PenEcho Cloud는 약관에 월 크레딧이 포함된 유료 요금제가 있고, 연결한 에이전트는 각자의 요금제로 과금됩니다."
          },
          {
            "q": "로컬 모델로 오프라인에서 쓸 수 있나요?",
            "a": "일부만 가능합니다. 앱 자체는 내 컴퓨터에서 실행되지만 에이전트는 외부 제공업체를 호출하며, 아키텍처 문서에 나온 대로 API 모드를 로컬 OpenAI 호환 서버로 돌리면 달라집니다."
          },
          {
            "q": "어떤 에이전트를 지원하나요?",
            "a": "README에는 Claude Code, Codex, OpenCode, Antigravity, Kimi, Pi, DeepSeek Harness, omp, 내장 러너가 나옵니다. Settings에서 추가합니다."
          },
          {
            "q": "휴대폰 앱이 있나요?",
            "a": "공식 사이트와 README에 모바일 앱은 표시되어 있지 않습니다. 가장 가까운 방법은 penecho.ai의 브라우저 버전입니다."
          },
          {
            "q": "유지보수되고 있나요?",
            "a": "릴리스 1.5.1은 2026년 12월 3일에 나왔고, 앞서 2026년 11월 26일에 1.5.0, 2026년 10월 7일에 1.4.0이 나왔습니다. 저장소는 2026년 7월에 만들어진 신생 프로젝트입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "PenEcho는 이미 여러 코딩 에이전트를 쓰고 있으며, 공유 리뷰, 토큰 확인, 스케치·다이어그램·슬라이드 초안용 캔버스를 하나의 오픈소스 작업 공간에서 쓰고 싶은 개발자에게 맞습니다.",
          "유의할 점은 자체 모델이 없어 로컬 사용에 OpenAI 호환 엔드포인트가 필요하다는 것, 방침과 약관에 회사나 준거법 국가가 없다는 것, 모바일 앱이 없다는 것, 그리고 릴리스가 잦은 신생 프로젝트라는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[PenEcho 공식 사이트](https://penecho.ai/) — 제품 페이지, 다운로드, 모델.",
          "[GitHub 저장소](https://github.com/penecho/penecho) — README, 라이선스, 아키텍처 문서.",
          "[MCP 설정 가이드](https://github.com/penecho/penecho/blob/main/docs/mcp-setup.md) — 내장 MCP 서비스.",
          "[개인정보 처리방침](https://penecho.ai/privacy.html) — 적용 범위, 로컬 설치, 사용 통계.",
          "[이용약관](https://penecho.ai/terms.html) — 클라우드 요금제와 준거법.",
          "[릴리스 v1.5.1](https://github.com/penecho/penecho/releases/tag/v1.5.1) — 배포 파일과 공개일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Orca 리뷰](/ko/power-local-llm/orca-review) — git worktree에서 병렬로 도는 코딩 에이전트.",
          "[T3 Code 리뷰](/ko/power-local-llm/t3-code-review) — 설치된 코딩 에이전트용 화면.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
