// OpenFlowKit Review: local-first diagram canvas with MCP server, GitHub repo maps and optional AI assistant
// Slug: openflowkit-review
// Facts read 2026-12-22 from openflowkit.com, docs.openflowkit.com (FAQ, AI generation, self-hosting, local-first diagramming), github.com/openflowkit/openflowkit (README, LICENSE, GitHub API, release v2.2.0, commits). openflowkit.com has no privacy, terms or imprint page. Not hands-on tested, no network capture.
// Stale-project warning is OFF (newest commit and release v2.2.0 both on 2026-11-07, 45 days before the run). HQ flag UNSET: no privacy policy, imprint, address or governing-law clause found; LICENSE names only "Varun".

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/openflowkit-review-hero-en.webp",
    "title": "OpenFlowKit Review: Local-First Diagram Canvas with MCP, Repo Maps and Optional AI",
    "seoTitle": "OpenFlowKit Review: Local-First Diagrams, MCP, Ollama",
    "intro": "OpenFlowKit is a free, MIT-licensed diagram app that runs in the browser: draw diagrams, write them as text (Mermaid, D2, Structurizr or its own language), map a GitHub repository, or let an agent edit the canvas over MCP. According to the project, diagrams stay in your browser; the optional AI assistant calls the provider you choose, including a local one such as Ollama. This review covers licence, AI options, privacy and limits.",
    "metaDescription": "OpenFlowKit is a free MIT diagram app for the browser with an MCP server, GitHub repo maps and an optional AI assistant that can use Ollama or cloud keys. Licence, privacy and limits checked.",
    "twitterDescription": "OpenFlowKit review: free MIT diagram canvas with MCP server, repo maps and an optional AI assistant that can use Ollama or cloud keys. Sources checked, not hands-on tested.",
    "audience": "Developers and technical writers who want diagrams as code on a canvas, with agents or AI help, and need to know what stays in the browser, what is sent where and under which licence.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openflowkit review",
    "targetKeywords": [
      "openflowkit review",
      "openflowkit mcp server",
      "openflowkit ollama",
      "openflowkit self host",
      "openflowkit github repo diagram"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenFlowKit is a free, MIT-licensed diagram app that runs in the browser and can be self-hosted with Docker; according to the project, diagrams are stored in your browser, not on a server.** Its optional AI assistant uses your own key with a cloud provider or an Ollama or OpenAI-compatible endpoint, and an MCP server lets agents such as Claude Code draw on the open canvas. This review rests on the website, documentation and repository, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does OpenFlowKit use local AI models?",
        "answer": "It can. According to the documentation, the assistant lets you pick Claude, OpenAI, Gemini, Groq, Mistral, Cerebras, NVIDIA, OpenRouter, Ollama or any OpenAI-compatible endpoint such as LM Studio, with your own key. Requests go from your browser to that provider, so they stay local only if the endpoint is local. Drawing, the code panel and exports do not need AI.",
        "bullets": [
          "Free under the MIT licence; no account needed.",
          "Basic usage stats are sent to the maker's server and can be turned off in Settings, per the documentation.",
          "Latest release read: 2.2.0, published on 7 November 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get OpenFlowKit",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-openflowkit"
      },
      {
        "label": "Editions and AI",
        "anchor": "ai-mcp-and-self-hosting"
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
            "text": "OpenFlowKit is a free, open-source diagram app that runs in the browser, turns text, Mermaid and GitHub repositories into diagrams, and lets agents edit the canvas over MCP."
          },
          {
            "type": "plain-terms",
            "text": "You open the web app, draw or paste diagram text and export the result. No account is needed; if you switch on the AI assistant, you add your own key for a cloud provider or point it at a local model server."
          }
        ],
        "items": [
          "Free, MIT-licensed web app with no account; a self-hosted copy runs from a Docker image or any static host.",
          "Per the project, documents live in the browser (IndexedDB) and nothing is synced to a server.",
          "Optional AI assistant with your own key: cloud providers, Ollama or an OpenAI-compatible endpoint; requests go from your browser to the provider you pick.",
          "The app sends basic usage stats to the maker's share server; the documentation says you can turn them off in Settings.",
          "Latest release read: 2.2.0, published on 7 November 2026; the newest commit read is from the same day."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get OpenFlowKit",
        "content": [
          "**Open OpenFlowKit in the browser, or self-host it with Docker.** The README says nothing needs to be installed for the hosted app; the command line tool and the MCP server run through npx and need Node 20.11 or newer."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[openflowkit.com](https://openflowkit.com)"
          },
          {
            "Item": "Web app",
            "Link": "[Web app](https://app.openflowkit.com)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/openflowkit/openflowkit/blob/main/LICENSE)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://docs.openflowkit.com)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/openflowkit/openflowkit)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/openflowkit/openflowkit/releases)"
          }
        ],
        "note": "The README says the app is free to use and to self-host under the MIT licence and that a Pro plan for teams is planned, with a waitlist in the app. No prices are shown."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "OpenFlowKit"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "OpenFlowKit": "2.2.0"
          },
          {
            "Attribute": "Released",
            "OpenFlowKit": "7 November 2026"
          },
          {
            "Attribute": "Last updated",
            "OpenFlowKit": "Last commit 7 November 2026"
          },
          {
            "Attribute": "Licence",
            "OpenFlowKit": "MIT"
          },
          {
            "Attribute": "Platform",
            "OpenFlowKit": "Web app (browser with WebGL); self-hosted via Docker; CLI and MCP server via npm"
          },
          {
            "Attribute": "Price",
            "OpenFlowKit": "Free; a Pro plan for teams is planned"
          },
          {
            "Attribute": "Maker",
            "OpenFlowKit": "OpenFlowKit (copyright holder named in the licence: Varun)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openflowkit",
        "title": "What OpenFlowKit Does",
        "content": [
          "**OpenFlowKit is a diagram canvas where text and shapes are the same diagram.** The README lists ten diagram types (architecture, sequence, flowchart, ERD, state, class, mind map, git graph, chart and wireframe), a text language for them, and import from Mermaid, D2, Structurizr and Excalidraw.",
          "A repo map reads a GitHub repository in the browser and draws its parts, with each connection linked to the file and line behind it, according to the README. Exports include PNG, SVG, PDF, JSON and animated formats such as GIF, MP4 and WebM.",
          "The MCP server lets agents such as Claude Code, Cursor or Codex read, draw and restyle the open canvas, and the command line tool renders and validates diagram files, for example in CI."
        ]
      },
      "details": {
        "id": "ai-mcp-and-self-hosting",
        "title": "AI Assistant, MCP Server and Self-Hosting",
        "content": [
          "**The AI assistant needs your own key and sends requests from your browser to the provider you choose; Ollama or another local endpoint keeps them on your network.** The documentation says there is no OpenFlowKit account and no relay.",
          "PromptQuorum did not use the app, run Ollama with it or test the MCP server."
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "AI providers",
            "What the project says": "Claude, OpenAI, Gemini, Groq, Mistral, Ollama and more"
          },
          {
            "Item": "Local models",
            "What the project says": "Ollama or an OpenAI-compatible endpoint such as LM Studio"
          },
          {
            "Item": "Agents (MCP)",
            "What the project says": "npx openflowkit mcp; Claude Code, Cursor, Codex, VS Code"
          },
          {
            "Item": "Self-hosting",
            "What the project says": "Docker image or any static host; no app server"
          },
          {
            "Item": "Offline use",
            "What the project says": "Hosted app needs a connection to load; self-host for none"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the project, diagrams stay in your browser, and something leaves it only when you choose.** The FAQ lists what is sent and where: AI requests go to the provider you picked, view-only share links upload an encrypted copy to the maker's Worker, and repo maps read from GitHub."
        ],
        "items": [
          "Documents are stored in the browser's IndexedDB; the FAQ says nothing is synced, and clearing site data deletes them, so export JSON for backups.",
          "AI keys are kept in the browser's local storage and, per the documentation, sent only to the provider they were entered for.",
          "The app sends basic usage stats (which features are used and how often) to share.openflowkit.com; the documentation says you can turn them off in Settings.",
          "PromptQuorum found no privacy policy, terms or imprint page on the website and no company address, so the maker's legal entity and location are unknown; the licence names only \"Varun\" as copyright holder.",
          "PromptQuorum did not inspect network traffic or verify the encryption of share links."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenFlowKit vs. Alternatives",
        "content": [
          "These diagram and documentation tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "OpenFlowKit",
            "Pick it when": "You want a free MIT diagram canvas with text, repo maps and an MCP server",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[Next AI Draw.io](/power-local-llm/next-ai-draw-io-review)",
            "Pick it when": "You want an AI that draws on an editable draw.io canvas with a provider you choose",
            "Price": "Free; Apache-2.0"
          },
          {
            "Tool": "[Docmost](/power-local-llm/docmost-review)",
            "Pick it when": "You want a self-hosted team wiki with embedded Draw.io, Excalidraw and Mermaid diagrams",
            "Price": "Free edition; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OpenFlowKit free?",
            "a": "Yes, according to the README: it is MIT licensed and free to use and to self-host. A Pro plan for teams is planned, with a waitlist in the app; no prices are shown."
          },
          {
            "q": "Does OpenFlowKit work offline?",
            "a": "Not as an installed app. The documentation says the hosted app registers no service worker and needs a connection to load; once the page is open, drawing, the code panel and exports run in it. AI, share links and repo maps need the network, and a self-hosted copy covers the no-internet case."
          },
          {
            "q": "Can OpenFlowKit use a local model?",
            "a": "According to the documentation, yes: the AI assistant accepts Ollama or any OpenAI-compatible endpoint such as LM Studio, and a self-hosted copy can reach a model only your server can reach through an optional proxy. PromptQuorum did not test it."
          },
          {
            "q": "How do I connect an agent such as Claude Code?",
            "a": "The README gives one command for Claude Code, claude mcp add -s user openflowkit -- npx -y openflowkit mcp, with similar setups for Codex, Cursor and VS Code; the MCP server needs Node 20.11 or newer. Then open Connect agent in the app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OpenFlowKit suits developers and technical writers who want architecture diagrams as text and canvas, free and without an account, and who either skip AI, use their own cloud key or point the assistant at Ollama.",
          "The reservations: the hosted app needs a connection to load, the AI assistant sends your diagrams to the provider you pick unless the endpoint is local, basic usage stats are sent unless switched off, no legal entity or imprint was found, it is a young project, and it was not hands-on tested."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Project website](https://openflowkit.com) — features and positioning.",
          "[FAQ](https://docs.openflowkit.com/faq/) — what leaves the browser and where data lives.",
          "[AI generation guide](https://docs.openflowkit.com/ai-generation/) — providers, keys and local endpoints.",
          "[Self-hosting guide](https://docs.openflowkit.com/self-hosting/) — Docker, static hosting and usage stats.",
          "[GitHub repository](https://github.com/openflowkit/openflowkit) — README and MIT licence.",
          "[Releases](https://github.com/openflowkit/openflowkit/releases) — version history."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Next AI Draw.io review](/power-local-llm/next-ai-draw-io-review) — an AI-drawn diagram canvas with MCP.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/openflowkit-review-hero-de.webp",
    "title": "OpenFlowKit im Test: Local-First-Diagramm-Canvas mit MCP, Repo-Karten und optionaler KI",
    "seoTitle": "OpenFlowKit im Test: Diagramme local-first, MCP, Ollama",
    "intro": "OpenFlowKit ist eine kostenlose, MIT-lizenzierte Diagramm-App, die im Browser läuft: Diagramme zeichnen, als Text schreiben (Mermaid, D2, Structurizr oder die eigene Sprache), ein GitHub-Repository abbilden oder einen Agenten per MCP die Zeichenfläche bearbeiten lassen. Laut Projekt bleiben Diagramme im Browser; der optionale KI-Assistent ruft den gewählten Anbieter auf, auch einen lokalen wie Ollama. Der Test behandelt Lizenz, KI-Optionen, Datenschutz und Grenzen.",
    "metaDescription": "OpenFlowKit ist eine kostenlose MIT-Diagramm-App für den Browser mit MCP-Server, GitHub-Repo-Karten und optionalem KI-Assistenten, der Ollama oder Cloud-Schlüssel nutzen kann. Lizenz und Datenschutz geprüft.",
    "twitterDescription": "OpenFlowKit im Test: kostenloser MIT-Diagramm-Canvas mit MCP-Server, Repo-Karten und optionalem KI-Assistenten mit Ollama oder Cloud-Schlüsseln. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Entwickler und technische Redakteure, die Diagramme als Code auf einer Zeichenfläche wollen, mit Agenten oder KI-Hilfe, und wissen müssen, was im Browser bleibt, was wohin gesendet wird und unter welcher Lizenz.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openflowkit review",
    "targetKeywords": [
      "openflowkit test",
      "openflowkit mcp server",
      "openflowkit ollama",
      "openflowkit selbst hosten",
      "openflowkit github repo diagramm"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenFlowKit ist eine kostenlose, MIT-lizenzierte Diagramm-App, die im Browser läuft und sich mit Docker selbst hosten lässt; laut Projekt liegen Diagramme im Browser, nicht auf einem Server.** Der optionale KI-Assistent nutzt Ihren eigenen Schlüssel bei einem Cloud-Anbieter oder einen Ollama- bzw. OpenAI-kompatiblen Endpunkt, und ein MCP-Server lässt Agenten wie Claude Code auf der offenen Zeichenfläche zeichnen. Der Test beruht auf Website, Dokumentation und Repository, nicht auf einem praktischen Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Nutzt OpenFlowKit lokale KI-Modelle?",
        "answer": "Das ist möglich. Laut Dokumentation können Sie im Assistenten Claude, OpenAI, Gemini, Groq, Mistral, Cerebras, NVIDIA, OpenRouter, Ollama oder jeden OpenAI-kompatiblen Endpunkt wie LM Studio wählen, mit eigenem Schlüssel. Anfragen gehen von Ihrem Browser an diesen Anbieter und bleiben nur dann lokal, wenn der Endpunkt lokal ist. Zeichnen, Code-Panel und Export brauchen keine KI.",
        "bullets": [
          "Kostenlos unter der MIT-Lizenz; kein Konto nötig.",
          "Laut Dokumentation gehen einfache Nutzungsstatistiken an den Server des Herstellers und lassen sich in den Einstellungen abschalten.",
          "Zuletzt gelesenes Release: 2.2.0 vom 7. November 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenFlowKit holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-openflowkit"
      },
      {
        "label": "Editionen und KI",
        "anchor": "ai-mcp-and-self-hosting"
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
            "text": "OpenFlowKit ist eine kostenlose Open-Source-Diagramm-App für den Browser, die aus Text, Mermaid und GitHub-Repositories Diagramme erzeugt und Agenten per MCP die Zeichenfläche bearbeiten lässt."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen die Web-App, zeichnen oder fügen Diagrammtext ein und exportieren das Ergebnis. Ein Konto ist nicht nötig; schalten Sie den KI-Assistenten ein, tragen Sie Ihren eigenen Schlüssel für einen Cloud-Anbieter ein oder verweisen auf einen lokalen Modellserver."
          }
        ],
        "items": [
          "Kostenlose, MIT-lizenzierte Web-App ohne Konto; eine selbst gehostete Kopie läuft aus einem Docker-Image oder auf jedem statischen Host.",
          "Laut Projekt liegen Dokumente im Browser (IndexedDB), und nichts wird mit einem Server synchronisiert.",
          "Optionaler KI-Assistent mit eigenem Schlüssel: Cloud-Anbieter, Ollama oder ein OpenAI-kompatibler Endpunkt; Anfragen gehen vom Browser an den gewählten Anbieter.",
          "Die App sendet einfache Nutzungsstatistiken an den Share-Server des Herstellers; laut Dokumentation lassen sie sich in den Einstellungen abschalten.",
          "Zuletzt gelesenes Release: 2.2.0 vom 7. November 2026; der neueste gelesene Commit stammt vom selben Tag."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenFlowKit bekommen",
        "content": [
          "**Öffnen Sie OpenFlowKit im Browser oder hosten Sie es selbst mit Docker.** Laut README muss für die gehostete App nichts installiert werden; das Kommandozeilenwerkzeug und der MCP-Server laufen über npx und brauchen Node 20.11 oder neuer."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[openflowkit.com](https://openflowkit.com)"
          },
          {
            "Angebot": "Web-App",
            "Link": "[Web-App](https://app.openflowkit.com)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://github.com/openflowkit/openflowkit/blob/main/LICENSE)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://docs.openflowkit.com)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/openflowkit/openflowkit)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/openflowkit/openflowkit/releases)"
          }
        ],
        "note": "Laut README ist die App unter der MIT-Lizenz kostenlos nutzbar und selbst hostbar; ein Pro-Tarif für Teams ist geplant, mit Warteliste in der App. Preise werden nicht genannt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "OpenFlowKit"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "OpenFlowKit": "2.2.0"
          },
          {
            "Merkmal": "Veröffentlicht",
            "OpenFlowKit": "7. November 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "OpenFlowKit": "Letzter Commit 7. November 2026"
          },
          {
            "Merkmal": "Lizenz",
            "OpenFlowKit": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "OpenFlowKit": "Web-App (Browser mit WebGL); selbst gehostet per Docker; CLI und MCP-Server über npm"
          },
          {
            "Merkmal": "Preis",
            "OpenFlowKit": "Kostenlos; ein Pro-Tarif für Teams ist geplant"
          },
          {
            "Merkmal": "Entwickler",
            "OpenFlowKit": "OpenFlowKit (in der Lizenz genannter Urheberrechtsinhaber: Varun)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openflowkit",
        "title": "Was OpenFlowKit kann",
        "content": [
          "**OpenFlowKit ist eine Diagramm-Zeichenfläche, auf der Text und Formen dasselbe Diagramm sind.** Die README nennt zehn Diagrammtypen (Architektur, Sequenz, Flussdiagramm, ERD, Zustand, Klasse, Mindmap, Git-Graph, Diagramm und Wireframe), eine Textsprache dafür und Import aus Mermaid, D2, Structurizr und Excalidraw.",
          "Eine Repo-Karte liest laut README ein GitHub-Repository im Browser und zeichnet dessen Teile, wobei jede Verbindung auf Datei und Zeile verweist. Exporte umfassen PNG, SVG, PDF, JSON und animierte Formate wie GIF, MP4 und WebM.",
          "Der MCP-Server lässt Agenten wie Claude Code, Cursor oder Codex die offene Zeichenfläche lesen, zeichnen und umgestalten; das Kommandozeilenwerkzeug rendert und prüft Diagrammdateien, etwa in CI."
        ]
      },
      "details": {
        "id": "ai-mcp-and-self-hosting",
        "title": "KI-Assistent, MCP-Server und Selbst-Hosting",
        "content": [
          "**Der KI-Assistent braucht Ihren eigenen Schlüssel und sendet Anfragen von Ihrem Browser an den gewählten Anbieter; Ollama oder ein anderer lokaler Endpunkt hält sie im eigenen Netz.** Laut Dokumentation gibt es kein OpenFlowKit-Konto und kein Relay.",
          "PromptQuorum hat die App nicht benutzt, nicht mit Ollama betrieben und den MCP-Server nicht getestet."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Punkt": "KI-Anbieter",
            "Laut Projekt": "Claude, OpenAI, Gemini, Groq, Mistral, Ollama und mehr"
          },
          {
            "Punkt": "Lokale Modelle",
            "Laut Projekt": "Ollama oder ein OpenAI-kompatibler Endpunkt wie LM Studio"
          },
          {
            "Punkt": "Agenten (MCP)",
            "Laut Projekt": "npx openflowkit mcp; Claude Code, Cursor, Codex, VS Code"
          },
          {
            "Punkt": "Selbst-Hosting",
            "Laut Projekt": "Docker-Image oder jeder statische Host; kein App-Server"
          },
          {
            "Punkt": "Offline-Nutzung",
            "Laut Projekt": "Gehostete App braucht Verbindung zum Laden; Selbst-Hosting ohne"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projekt bleiben Diagramme im Browser, und etwas verlässt ihn nur, wenn Sie es wählen.** Die FAQ listet, was wohin gesendet wird: KI-Anfragen an den gewählten Anbieter, schreibgeschützte Share-Links laden eine verschlüsselte Kopie zum Worker des Herstellers hoch, Repo-Karten lesen von GitHub."
        ],
        "items": [
          "Dokumente liegen in der IndexedDB des Browsers; laut FAQ wird nichts synchronisiert, und das Löschen der Website-Daten löscht sie, daher JSON für Sicherungen exportieren.",
          "KI-Schlüssel liegen im Local Storage des Browsers und werden laut Dokumentation nur an den Anbieter gesendet, für den sie eingegeben wurden.",
          "Die App sendet einfache Nutzungsstatistiken (welche Funktionen wie oft genutzt werden) an share.openflowkit.com; laut Dokumentation lassen sie sich in den Einstellungen abschalten.",
          "PromptQuorum fand auf der Website weder Datenschutzerklärung noch Nutzungsbedingungen oder Impressum und keine Firmenadresse; Rechtsträger und Standort des Herstellers sind daher unbekannt, die Lizenz nennt nur „Varun“ als Urheberrechtsinhaber.",
          "PromptQuorum hat den Netzwerkverkehr nicht untersucht und die Verschlüsselung der Share-Links nicht überprüft."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenFlowKit im Vergleich",
        "content": [
          "Diese Diagramm- und Dokumentationswerkzeuge stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "OpenFlowKit",
            "Wählen, wenn": "Sie wollen eine kostenlose MIT-Zeichenfläche mit Text, Repo-Karten und MCP-Server",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Tool": "[Next AI Draw.io](/de/power-local-llm/next-ai-draw-io-review)",
            "Wählen, wenn": "Sie wollen eine KI, die auf einer bearbeitbaren draw.io-Fläche mit Anbieter Ihrer Wahl zeichnet",
            "Preis": "Kostenlos; Apache-2.0"
          },
          {
            "Tool": "[Docmost](/de/power-local-llm/docmost-review)",
            "Wählen, wenn": "Sie wollen ein selbst gehostetes Team-Wiki mit eingebetteten Draw.io-, Excalidraw- und Mermaid-Diagrammen",
            "Preis": "Kostenlose Edition; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist OpenFlowKit kostenlos?",
            "a": "Ja, laut README: Es steht unter der MIT-Lizenz und ist kostenlos nutzbar und selbst hostbar. Ein Pro-Tarif für Teams ist geplant, mit Warteliste in der App; Preise werden nicht genannt."
          },
          {
            "q": "Funktioniert OpenFlowKit offline?",
            "a": "Nicht als installierte App. Laut Dokumentation registriert die gehostete App keinen Service Worker und braucht zum Laden eine Verbindung; ist die Seite offen, laufen Zeichnen, Code-Panel und Export darin. KI, Share-Links und Repo-Karten brauchen das Netz, und eine selbst gehostete Kopie deckt den Fall ohne Internet ab."
          },
          {
            "q": "Kann OpenFlowKit ein lokales Modell nutzen?",
            "a": "Laut Dokumentation ja: Der KI-Assistent akzeptiert Ollama oder jeden OpenAI-kompatiblen Endpunkt wie LM Studio, und eine selbst gehostete Kopie kann über einen optionalen Proxy ein Modell erreichen, das nur Ihr Server sieht. PromptQuorum hat es nicht getestet."
          },
          {
            "q": "Wie verbinde ich einen Agenten wie Claude Code?",
            "a": "Die README nennt für Claude Code einen Befehl, claude mcp add -s user openflowkit -- npx -y openflowkit mcp, mit ähnlichen Einrichtungen für Codex, Cursor und VS Code; der MCP-Server braucht Node 20.11 oder neuer. Danach in der App „Connect agent“ öffnen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "OpenFlowKit eignet sich für Entwickler und technische Redakteure, die Architekturdiagramme als Text und Zeichenfläche wollen, kostenlos und ohne Konto, und die entweder auf KI verzichten, einen eigenen Cloud-Schlüssel nutzen oder den Assistenten auf Ollama richten.",
          "Die Vorbehalte: Die gehostete App braucht zum Laden eine Verbindung, der KI-Assistent sendet Ihre Diagramme an den gewählten Anbieter, sofern der Endpunkt nicht lokal ist, einfache Nutzungsstatistiken werden gesendet, solange sie nicht abgeschaltet sind, es wurde kein Rechtsträger und kein Impressum gefunden, das Projekt ist jung, und es wurde nicht praktisch getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Projekt-Website](https://openflowkit.com) — Funktionen und Positionierung.",
          "[FAQ](https://docs.openflowkit.com/faq/) — was den Browser verlässt und wo Daten liegen.",
          "[Anleitung zur KI-Erzeugung](https://docs.openflowkit.com/ai-generation/) — Anbieter, Schlüssel und lokale Endpunkte.",
          "[Anleitung zum Selbst-Hosting](https://docs.openflowkit.com/self-hosting/) — Docker, statisches Hosting und Nutzungsstatistiken.",
          "[GitHub-Repository](https://github.com/openflowkit/openflowkit) — README und MIT-Lizenz.",
          "[Releases](https://github.com/openflowkit/openflowkit/releases) — Versionsverlauf."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Next-AI-Draw.io-Rezension](/de/power-local-llm/next-ai-draw-io-review) — eine von KI gezeichnete Diagramm-Fläche mit MCP.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/openflowkit-review-hero-es.webp",
    "title": "Reseña de OpenFlowKit: lienzo de diagramas local-first con MCP, mapas de repos e IA opcional",
    "seoTitle": "Reseña de OpenFlowKit: diagramas local-first, MCP, Ollama",
    "intro": "OpenFlowKit es una app de diagramas gratuita con licencia MIT que funciona en el navegador: dibuja diagramas, escríbelos como texto (Mermaid, D2, Structurizr o su propio lenguaje), mapea un repositorio de GitHub o deja que un agente edite el lienzo por MCP. Según el proyecto, los diagramas se quedan en tu navegador; el asistente de IA opcional llama al proveedor que elijas, incluido uno local como Ollama. Esta reseña cubre licencia, opciones de IA, privacidad y límites.",
    "metaDescription": "OpenFlowKit es una app de diagramas MIT gratuita para el navegador con servidor MCP, mapas de repos de GitHub y asistente de IA opcional que puede usar Ollama o claves en la nube. Licencia y privacidad revisadas.",
    "twitterDescription": "Reseña de OpenFlowKit: lienzo de diagramas MIT gratuito con servidor MCP, mapas de repos y asistente de IA opcional con Ollama o claves en la nube. Fuentes revisadas, sin prueba práctica.",
    "audience": "Desarrolladores y redactores técnicos que quieren diagramas como código en un lienzo, con agentes o ayuda de IA, y necesitan saber qué se queda en el navegador, qué se envía y adónde, y bajo qué licencia.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openflowkit review",
    "targetKeywords": [
      "reseña openflowkit",
      "openflowkit servidor mcp",
      "openflowkit ollama",
      "openflowkit autoalojado",
      "openflowkit diagrama repo github"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenFlowKit es una app de diagramas gratuita con licencia MIT que funciona en el navegador y se puede autoalojar con Docker; según el proyecto, los diagramas se guardan en tu navegador, no en un servidor.** Su asistente de IA opcional usa tu propia clave con un proveedor en la nube o un endpoint de Ollama o compatible con OpenAI, y un servidor MCP permite que agentes como Claude Code dibujen en el lienzo abierto. Esta reseña se basa en el sitio web, la documentación y el repositorio, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿OpenFlowKit usa modelos de IA locales?",
        "answer": "Puede hacerlo. Según la documentación, el asistente permite elegir Claude, OpenAI, Gemini, Groq, Mistral, Cerebras, NVIDIA, OpenRouter, Ollama o cualquier endpoint compatible con OpenAI, como LM Studio, con tu propia clave. Las solicitudes van de tu navegador a ese proveedor, así que solo se quedan en local si el endpoint es local. Dibujar, el panel de código y las exportaciones no necesitan IA.",
        "bullets": [
          "Gratis con licencia MIT; no hace falta cuenta.",
          "Según la documentación, se envían estadísticas de uso básicas al servidor del fabricante, que se pueden desactivar en Ajustes.",
          "Última versión leída: 2.2.0, publicada el 7 de noviembre de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener OpenFlowKit",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-openflowkit"
      },
      {
        "label": "Ediciones e IA",
        "anchor": "ai-mcp-and-self-hosting"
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
            "text": "OpenFlowKit es una app de diagramas gratuita y de código abierto para el navegador que convierte texto, Mermaid y repositorios de GitHub en diagramas y deja que los agentes editen el lienzo por MCP."
          },
          {
            "type": "plain-terms",
            "text": "Abres la app web, dibujas o pegas texto de diagramas y exportas el resultado. No hace falta cuenta; si activas el asistente de IA, añades tu propia clave de un proveedor en la nube o lo apuntas a un servidor de modelos local."
          }
        ],
        "items": [
          "App web gratuita con licencia MIT y sin cuenta; una copia autoalojada funciona desde una imagen de Docker o cualquier alojamiento estático.",
          "Según el proyecto, los documentos viven en el navegador (IndexedDB) y nada se sincroniza con un servidor.",
          "Asistente de IA opcional con tu propia clave: proveedores en la nube, Ollama o un endpoint compatible con OpenAI; las solicitudes van del navegador al proveedor que elijas.",
          "La app envía estadísticas de uso básicas al servidor de compartir del fabricante; la documentación dice que se pueden desactivar en Ajustes.",
          "Última versión leída: 2.2.0, publicada el 7 de noviembre de 2026; el commit más reciente leído es del mismo día."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir OpenFlowKit",
        "content": [
          "**Abre OpenFlowKit en el navegador o autoalójalo con Docker.** El README dice que la app alojada no requiere instalar nada; la herramienta de línea de comandos y el servidor MCP se ejecutan con npx y necesitan Node 20.11 o posterior."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[openflowkit.com](https://openflowkit.com)"
          },
          {
            "Elemento": "App web",
            "Enlace": "[App web](https://app.openflowkit.com)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/openflowkit/openflowkit/blob/main/LICENSE)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://docs.openflowkit.com)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/openflowkit/openflowkit)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/openflowkit/openflowkit/releases)"
          }
        ],
        "note": "El README indica que la app es gratuita y autoalojable bajo la licencia MIT y que está prevista una suscripción Pro para equipos, con lista de espera en la app. No se muestran precios."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "OpenFlowKit"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "OpenFlowKit": "2.2.0"
          },
          {
            "Atributo": "Publicada",
            "OpenFlowKit": "7 de noviembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "OpenFlowKit": "Último commit el 7 de noviembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "OpenFlowKit": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "OpenFlowKit": "App web (navegador con WebGL); autoalojada con Docker; CLI y servidor MCP por npm"
          },
          {
            "Atributo": "Precio",
            "OpenFlowKit": "Gratis; está prevista una suscripción Pro para equipos"
          },
          {
            "Atributo": "Autor",
            "OpenFlowKit": "OpenFlowKit (titular del copyright que figura en la licencia: Varun)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openflowkit",
        "title": "Qué hace OpenFlowKit",
        "content": [
          "**OpenFlowKit es un lienzo de diagramas donde el texto y las formas son el mismo diagrama.** El README enumera diez tipos de diagrama (arquitectura, secuencia, diagrama de flujo, ERD, estados, clases, mapa mental, gráfico git, gráfico y wireframe), un lenguaje de texto para ellos e importación desde Mermaid, D2, Structurizr y Excalidraw.",
          "Según el README, un mapa de repo lee un repositorio de GitHub en el navegador y dibuja sus partes, con cada conexión enlazada al archivo y la línea de origen. Las exportaciones incluyen PNG, SVG, PDF, JSON y formatos animados como GIF, MP4 y WebM.",
          "El servidor MCP permite que agentes como Claude Code, Cursor o Codex lean, dibujen y reestilicen el lienzo abierto, y la herramienta de línea de comandos renderiza y valida archivos de diagramas, por ejemplo en CI."
        ]
      },
      "details": {
        "id": "ai-mcp-and-self-hosting",
        "title": "Asistente de IA, servidor MCP y autoalojamiento",
        "content": [
          "**El asistente de IA necesita tu propia clave y envía las solicitudes de tu navegador al proveedor elegido; Ollama u otro endpoint local las mantiene en tu red.** La documentación dice que no hay cuenta de OpenFlowKit ni relé.",
          "PromptQuorum no usó la app, no la ejecutó con Ollama ni probó el servidor MCP."
        ],
        "columns": [
          "Elemento",
          "Qué dice el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Proveedores de IA",
            "Qué dice el proyecto": "Claude, OpenAI, Gemini, Groq, Mistral, Ollama y más"
          },
          {
            "Elemento": "Modelos locales",
            "Qué dice el proyecto": "Ollama o un endpoint compatible con OpenAI como LM Studio"
          },
          {
            "Elemento": "Agentes (MCP)",
            "Qué dice el proyecto": "npx openflowkit mcp; Claude Code, Cursor, Codex, VS Code"
          },
          {
            "Elemento": "Autoalojamiento",
            "Qué dice el proyecto": "Imagen de Docker o cualquier alojamiento estático; sin servidor de app"
          },
          {
            "Elemento": "Uso sin conexión",
            "Qué dice el proyecto": "La app alojada necesita conexión para cargar; autoalójala para evitarlo"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proyecto, los diagramas se quedan en tu navegador y algo sale de él solo cuando tú lo eliges.** La FAQ enumera qué se envía y adónde: las solicitudes de IA, al proveedor elegido; los enlaces para compartir de solo lectura suben una copia cifrada al Worker del fabricante; los mapas de repos leen de GitHub."
        ],
        "items": [
          "Los documentos se guardan en la IndexedDB del navegador; la FAQ dice que nada se sincroniza y que borrar los datos del sitio los elimina, por lo que conviene exportar JSON como copia de seguridad.",
          "Las claves de IA se guardan en el almacenamiento local del navegador y, según la documentación, solo se envían al proveedor para el que se introdujeron.",
          "La app envía estadísticas de uso básicas (qué funciones se usan y con qué frecuencia) a share.openflowkit.com; la documentación dice que se pueden desactivar en Ajustes.",
          "PromptQuorum no encontró en el sitio web ninguna política de privacidad, términos ni aviso legal, ni una dirección de empresa, por lo que se desconocen la entidad legal y la ubicación del fabricante; la licencia nombra solo a «Varun» como titular del copyright.",
          "PromptQuorum no inspeccionó el tráfico de red ni verificó el cifrado de los enlaces para compartir."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenFlowKit frente a las alternativas",
        "content": [
          "Estas herramientas de diagramas y documentación también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "OpenFlowKit",
            "Elígela cuando": "Quieres un lienzo MIT gratuito con texto, mapas de repos y servidor MCP",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[Next AI Draw.io](/es/power-local-llm/next-ai-draw-io-review)",
            "Elígela cuando": "Quieres una IA que dibuje en un lienzo draw.io editable con el proveedor que elijas",
            "Precio": "Gratis; Apache-2.0"
          },
          {
            "Herramienta": "[Docmost](/es/power-local-llm/docmost-review)",
            "Elígela cuando": "Quieres una wiki de equipo autoalojada con diagramas de Draw.io, Excalidraw y Mermaid integrados",
            "Precio": "Edición gratuita; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿OpenFlowKit es gratis?",
            "a": "Sí, según el README: tiene licencia MIT y es gratuito de usar y de autoalojar. Está prevista una suscripción Pro para equipos, con lista de espera en la app; no se muestran precios."
          },
          {
            "q": "¿OpenFlowKit funciona sin conexión?",
            "a": "No como app instalada. Según la documentación, la app alojada no registra un service worker y necesita conexión para cargar; con la página abierta, dibujar, el panel de código y las exportaciones funcionan en ella. La IA, los enlaces para compartir y los mapas de repos necesitan red, y una copia autoalojada cubre el caso sin internet."
          },
          {
            "q": "¿OpenFlowKit puede usar un modelo local?",
            "a": "Según la documentación, sí: el asistente acepta Ollama o cualquier endpoint compatible con OpenAI como LM Studio, y una copia autoalojada puede llegar, mediante un proxy opcional, a un modelo que solo ve tu servidor. PromptQuorum no lo probó."
          },
          {
            "q": "¿Cómo conecto un agente como Claude Code?",
            "a": "El README da un comando para Claude Code, claude mcp add -s user openflowkit -- npx -y openflowkit mcp, con configuraciones similares para Codex, Cursor y VS Code; el servidor MCP necesita Node 20.11 o posterior. Después abre «Connect agent» en la app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "OpenFlowKit encaja con desarrolladores y redactores técnicos que quieren diagramas de arquitectura como texto y lienzo, gratis y sin cuenta, y que prescinden de la IA, usan su propia clave en la nube o apuntan el asistente a Ollama.",
          "Las reservas: la app alojada necesita conexión para cargar, el asistente de IA envía tus diagramas al proveedor elegido salvo que el endpoint sea local, se envían estadísticas de uso básicas salvo que se desactiven, no se encontró entidad legal ni aviso legal, es un proyecto joven y no se probó en la práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web del proyecto](https://openflowkit.com) — funciones y posicionamiento.",
          "[FAQ](https://docs.openflowkit.com/faq/) — qué sale del navegador y dónde viven los datos.",
          "[Guía de generación con IA](https://docs.openflowkit.com/ai-generation/) — proveedores, claves y endpoints locales.",
          "[Guía de autoalojamiento](https://docs.openflowkit.com/self-hosting/) — Docker, alojamiento estático y estadísticas de uso.",
          "[Repositorio de GitHub](https://github.com/openflowkit/openflowkit) — README y licencia MIT.",
          "[Versiones](https://github.com/openflowkit/openflowkit/releases) — historial de versiones."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Next AI Draw.io](/es/power-local-llm/next-ai-draw-io-review) — un lienzo de diagramas dibujado por IA con MCP.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/openflowkit-review-hero-fr.webp",
    "title": "Test d’OpenFlowKit : canevas de diagrammes local-first avec MCP, cartes de dépôts et IA optionnelle",
    "seoTitle": "Test d’OpenFlowKit : diagrammes local-first, MCP, Ollama",
    "intro": "OpenFlowKit est une appli de diagrammes gratuite sous licence MIT qui fonctionne dans le navigateur : dessinez des diagrammes, écrivez-les en texte (Mermaid, D2, Structurizr ou son propre langage), cartographiez un dépôt GitHub ou laissez un agent modifier le canevas via MCP. Selon le projet, les diagrammes restent dans votre navigateur ; l’assistant d’IA optionnel appelle le fournisseur de votre choix, y compris un fournisseur local comme Ollama. Ce test couvre la licence, les options d’IA, la confidentialité et les limites.",
    "metaDescription": "OpenFlowKit est une appli de diagrammes MIT gratuite pour le navigateur avec serveur MCP, cartes de dépôts GitHub et assistant d’IA optionnel utilisable avec Ollama ou des clés cloud. Licence et confidentialité vérifiées.",
    "twitterDescription": "Test d’OpenFlowKit : canevas de diagrammes MIT gratuit avec serveur MCP, cartes de dépôts et assistant d’IA optionnel avec Ollama ou clés cloud. Sources vérifiées, non testé en pratique.",
    "audience": "Développeurs et rédacteurs techniques qui veulent des diagrammes en code sur un canevas, avec des agents ou une aide d’IA, et doivent savoir ce qui reste dans le navigateur, ce qui est envoyé où et sous quelle licence.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openflowkit review",
    "targetKeywords": [
      "test openflowkit",
      "openflowkit serveur mcp",
      "openflowkit ollama",
      "openflowkit auto-hébergé",
      "openflowkit diagramme dépôt github"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenFlowKit est une appli de diagrammes gratuite sous licence MIT qui fonctionne dans le navigateur et peut être auto-hébergée avec Docker ; selon le projet, les diagrammes sont stockés dans votre navigateur, pas sur un serveur.** Son assistant d’IA optionnel utilise votre propre clé chez un fournisseur cloud ou un point d’accès Ollama ou compatible OpenAI, et un serveur MCP permet à des agents comme Claude Code de dessiner sur le canevas ouvert. Ce test repose sur le site, la documentation et le dépôt, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "OpenFlowKit utilise-t-il des modèles d’IA locaux ?",
        "answer": "C’est possible. Selon la documentation, l’assistant permet de choisir Claude, OpenAI, Gemini, Groq, Mistral, Cerebras, NVIDIA, OpenRouter, Ollama ou tout point d’accès compatible OpenAI comme LM Studio, avec votre propre clé. Les requêtes partent de votre navigateur vers ce fournisseur et ne restent donc locales que si le point d’accès l’est. Dessiner, le panneau de code et les exports n’ont pas besoin d’IA.",
        "bullets": [
          "Gratuit sous licence MIT ; aucun compte requis.",
          "Selon la documentation, des statistiques d’usage de base sont envoyées au serveur de l’éditeur et peuvent être désactivées dans les réglages.",
          "Dernière version lue : 2.2.0, publiée le 7 novembre 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir OpenFlowKit",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-openflowkit"
      },
      {
        "label": "Éditions et IA",
        "anchor": "ai-mcp-and-self-hosting"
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
            "text": "OpenFlowKit est une appli de diagrammes gratuite et open source pour le navigateur, qui transforme texte, Mermaid et dépôts GitHub en diagrammes et laisse les agents modifier le canevas via MCP."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez l’appli web, dessinez ou collez du texte de diagramme et exportez le résultat. Aucun compte n’est nécessaire ; si vous activez l’assistant d’IA, vous ajoutez votre propre clé pour un fournisseur cloud ou le dirigez vers un serveur de modèles local."
          }
        ],
        "items": [
          "Appli web gratuite sous licence MIT, sans compte ; une copie auto-hébergée fonctionne depuis une image Docker ou n’importe quel hébergeur statique.",
          "Selon le projet, les documents vivent dans le navigateur (IndexedDB) et rien n’est synchronisé avec un serveur.",
          "Assistant d’IA optionnel avec votre propre clé : fournisseurs cloud, Ollama ou point d’accès compatible OpenAI ; les requêtes partent du navigateur vers le fournisseur choisi.",
          "L’appli envoie des statistiques d’usage de base au serveur de partage de l’éditeur ; la documentation indique qu’on peut les désactiver dans les réglages.",
          "Dernière version lue : 2.2.0, publiée le 7 novembre 2026 ; le commit le plus récent lu date du même jour."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir OpenFlowKit",
        "content": [
          "**Ouvrez OpenFlowKit dans le navigateur ou auto-hébergez-le avec Docker.** Selon le README, l’appli hébergée n’exige aucune installation ; l’outil en ligne de commande et le serveur MCP passent par npx et demandent Node 20.11 ou plus récent."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[openflowkit.com](https://openflowkit.com)"
          },
          {
            "Élément": "Appli web",
            "Lien": "[Appli web](https://app.openflowkit.com)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/openflowkit/openflowkit/blob/main/LICENSE)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://docs.openflowkit.com)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/openflowkit/openflowkit)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/openflowkit/openflowkit/releases)"
          }
        ],
        "note": "Le README indique que l’appli est gratuite et auto-hébergeable sous licence MIT et qu’une offre Pro pour les équipes est prévue, avec une liste d’attente dans l’appli. Aucun prix n’est affiché."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "OpenFlowKit"
        ],
        "rows": [
          {
            "Critère": "Version",
            "OpenFlowKit": "2.2.0"
          },
          {
            "Critère": "Publiée le",
            "OpenFlowKit": "7 novembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "OpenFlowKit": "Dernier commit le 7 novembre 2026"
          },
          {
            "Critère": "Licence",
            "OpenFlowKit": "MIT"
          },
          {
            "Critère": "Plateforme",
            "OpenFlowKit": "Appli web (navigateur avec WebGL) ; auto-hébergée via Docker ; CLI et serveur MCP via npm"
          },
          {
            "Critère": "Prix",
            "OpenFlowKit": "Gratuit ; une offre Pro pour les équipes est prévue"
          },
          {
            "Critère": "Auteur",
            "OpenFlowKit": "OpenFlowKit (titulaire du copyright nommé dans la licence : Varun)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openflowkit",
        "title": "Ce que fait OpenFlowKit",
        "content": [
          "**OpenFlowKit est un canevas de diagrammes où le texte et les formes forment le même diagramme.** Le README cite dix types de diagrammes (architecture, séquence, organigramme, ERD, états, classes, carte mentale, graphe git, graphique et wireframe), un langage texte pour eux et l’import depuis Mermaid, D2, Structurizr et Excalidraw.",
          "Selon le README, une carte de dépôt lit un dépôt GitHub dans le navigateur et dessine ses composants, chaque liaison renvoyant au fichier et à la ligne d’origine. Les exports incluent PNG, SVG, PDF, JSON et des formats animés comme GIF, MP4 et WebM.",
          "Le serveur MCP permet à des agents comme Claude Code, Cursor ou Codex de lire, dessiner et restyler le canevas ouvert, et l’outil en ligne de commande rend et valide des fichiers de diagrammes, par exemple en CI."
        ]
      },
      "details": {
        "id": "ai-mcp-and-self-hosting",
        "title": "Assistant d’IA, serveur MCP et auto-hébergement",
        "content": [
          "**L’assistant d’IA exige votre propre clé et envoie les requêtes de votre navigateur au fournisseur choisi ; Ollama ou un autre point d’accès local les garde sur votre réseau.** La documentation indique qu’il n’y a ni compte OpenFlowKit ni relais.",
          "PromptQuorum n’a pas utilisé l’appli, ne l’a pas fait tourner avec Ollama et n’a pas testé le serveur MCP."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Fournisseurs d’IA",
            "Selon le projet": "Claude, OpenAI, Gemini, Groq, Mistral, Ollama et d’autres"
          },
          {
            "Élément": "Modèles locaux",
            "Selon le projet": "Ollama ou un point d’accès compatible OpenAI comme LM Studio"
          },
          {
            "Élément": "Agents (MCP)",
            "Selon le projet": "npx openflowkit mcp ; Claude Code, Cursor, Codex, VS Code"
          },
          {
            "Élément": "Auto-hébergement",
            "Selon le projet": "Image Docker ou tout hébergeur statique ; pas de serveur d’appli"
          },
          {
            "Élément": "Usage hors ligne",
            "Selon le projet": "L’appli hébergée a besoin d’une connexion pour charger ; auto-hébergez"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le projet, les diagrammes restent dans votre navigateur, et rien n’en sort sans que vous le choisissiez.** La FAQ liste ce qui est envoyé et où : les requêtes d’IA vers le fournisseur choisi, les liens de partage en lecture seule déposent une copie chiffrée sur le Worker de l’éditeur, les cartes de dépôts lisent depuis GitHub."
        ],
        "items": [
          "Les documents sont stockés dans l’IndexedDB du navigateur ; selon la FAQ, rien n’est synchronisé et effacer les données du site les supprime, d’où l’intérêt d’exporter du JSON pour les sauvegardes.",
          "Les clés d’IA sont conservées dans le stockage local du navigateur et, selon la documentation, envoyées uniquement au fournisseur pour lequel elles ont été saisies.",
          "L’appli envoie des statistiques d’usage de base (quelles fonctions sont utilisées et à quelle fréquence) à share.openflowkit.com ; la documentation indique qu’on peut les désactiver dans les réglages.",
          "PromptQuorum n’a trouvé sur le site ni politique de confidentialité, ni conditions d’utilisation, ni mentions légales, ni adresse d’entreprise ; l’entité juridique et le lieu d’établissement de l’éditeur sont donc inconnus, la licence ne nommant que « Varun » comme titulaire du copyright.",
          "PromptQuorum n’a pas inspecté le trafic réseau ni vérifié le chiffrement des liens de partage."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenFlowKit face aux alternatives",
        "content": [
          "Ces outils de diagrammes et de documentation figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "OpenFlowKit",
            "À choisir si": "Vous voulez un canevas MIT gratuit avec texte, cartes de dépôts et serveur MCP",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[Next AI Draw.io](/fr/power-local-llm/next-ai-draw-io-review)",
            "À choisir si": "Vous voulez une IA qui dessine sur un canevas draw.io modifiable avec le fournisseur de votre choix",
            "Prix": "Gratuit ; Apache-2.0"
          },
          {
            "Outil": "[Docmost](/fr/power-local-llm/docmost-review)",
            "À choisir si": "Vous voulez un wiki d’équipe auto-hébergé avec diagrammes Draw.io, Excalidraw et Mermaid intégrés",
            "Prix": "Édition gratuite ; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenFlowKit est-il gratuit ?",
            "a": "Oui, selon le README : il est sous licence MIT et gratuit à utiliser comme à auto-héberger. Une offre Pro pour les équipes est prévue, avec une liste d’attente dans l’appli ; aucun prix n’est affiché."
          },
          {
            "q": "OpenFlowKit fonctionne-t-il hors ligne ?",
            "a": "Pas comme une appli installée. Selon la documentation, l’appli hébergée n’enregistre pas de service worker et exige une connexion pour charger ; une fois la page ouverte, le dessin, le panneau de code et les exports fonctionnent dedans. L’IA, les liens de partage et les cartes de dépôts ont besoin du réseau, et une copie auto-hébergée couvre le cas sans internet."
          },
          {
            "q": "OpenFlowKit peut-il utiliser un modèle local ?",
            "a": "Selon la documentation, oui : l’assistant accepte Ollama ou tout point d’accès compatible OpenAI comme LM Studio, et une copie auto-hébergée peut atteindre, via un proxy optionnel, un modèle que seul votre serveur voit. PromptQuorum ne l’a pas testé."
          },
          {
            "q": "Comment connecter un agent comme Claude Code ?",
            "a": "Le README donne une commande pour Claude Code, claude mcp add -s user openflowkit -- npx -y openflowkit mcp, avec des configurations similaires pour Codex, Cursor et VS Code ; le serveur MCP demande Node 20.11 ou plus récent. Ouvrez ensuite « Connect agent » dans l’appli."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OpenFlowKit convient aux développeurs et rédacteurs techniques qui veulent des diagrammes d’architecture en texte et sur canevas, gratuitement et sans compte, et qui se passent d’IA, utilisent leur propre clé cloud ou dirigent l’assistant vers Ollama.",
          "Les réserves : l’appli hébergée a besoin d’une connexion pour charger, l’assistant d’IA envoie vos diagrammes au fournisseur choisi sauf si le point d’accès est local, des statistiques d’usage de base sont envoyées sauf désactivation, aucune entité juridique ni mention légale n’a été trouvée, le projet est jeune et il n’a pas été testé en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site du projet](https://openflowkit.com) — fonctions et positionnement.",
          "[FAQ](https://docs.openflowkit.com/faq/) — ce qui quitte le navigateur et où vivent les données.",
          "[Guide de génération par IA](https://docs.openflowkit.com/ai-generation/) — fournisseurs, clés et points d’accès locaux.",
          "[Guide d’auto-hébergement](https://docs.openflowkit.com/self-hosting/) — Docker, hébergement statique et statistiques d’usage.",
          "[Dépôt GitHub](https://github.com/openflowkit/openflowkit) — README et licence MIT.",
          "[Versions](https://github.com/openflowkit/openflowkit/releases) — historique des versions."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Next AI Draw.io](/fr/power-local-llm/next-ai-draw-io-review) — un canevas de diagrammes dessiné par IA avec MCP.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/openflowkit-review-hero-ja.webp",
    "title": "OpenFlowKitレビュー：MCP、リポジトリマップ、任意のAIに対応したローカルファーストの図キャンバス",
    "seoTitle": "OpenFlowKitレビュー：ローカルファーストの図、MCP、Ollama",
    "intro": "OpenFlowKitは、ブラウザで動く無料のMITライセンスの作図アプリです。図を描く、テキスト（Mermaid、D2、Structurizr、独自言語）で書く、GitHubリポジトリを図にする、エージェントにMCP経由でキャンバスを編集させる、といった使い方ができます。プロジェクトによると、図はブラウザの中にとどまり、任意のAIアシスタントはOllamaなどのローカルを含め選んだプロバイダーを呼び出します。このレビューでは、ライセンス、AIの選択肢、プライバシー、制約を確認します。",
    "metaDescription": "OpenFlowKitはブラウザで使える無料のMIT作図アプリ。MCPサーバー、GitHubリポジトリのマップ、OllamaやクラウドキーでAIを使える任意のアシスタントを備えます。ライセンスとプライバシーを確認。",
    "twitterDescription": "OpenFlowKitレビュー：MCPサーバー、リポジトリマップ、OllamaやクラウドキーでAIを使える任意のアシスタントを備えた無料のMIT作図キャンバス。出典を確認済み、実機テストは未実施。",
    "audience": "図をコードとしてキャンバス上で扱い、エージェントやAIの支援も使いたい開発者やテクニカルライターで、何がブラウザに残り、何がどこへ送られ、どのライセンスなのかを知りたい方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openflowkit review",
    "targetKeywords": [
      "OpenFlowKit レビュー",
      "OpenFlowKit MCPサーバー",
      "OpenFlowKit Ollama",
      "OpenFlowKit セルフホスト",
      "OpenFlowKit GitHub リポジトリ 図"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenFlowKitは、ブラウザで動き、Dockerでセルフホストもできる無料のMITライセンスの作図アプリです。プロジェクトによると、図はサーバーではなくブラウザに保存されます。** 任意のAIアシスタントは、クラウドプロバイダーに自分のキーで接続するか、OllamaまたはOpenAI互換のエンドポイントを使います。MCPサーバーにより、Claude Codeなどのエージェントが開いているキャンバスに描画できます。このレビューは公式サイト、ドキュメント、リポジトリに基づいており、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenFlowKitはローカルのAIモデルを使えますか？",
        "answer": "使えます。ドキュメントによると、アシスタントではClaude、OpenAI、Gemini、Groq、Mistral、Cerebras、NVIDIA、OpenRouter、Ollama、LM StudioなどOpenAI互換の任意のエンドポイントを、自分のキーで選べます。リクエストはブラウザからそのプロバイダーへ送られるため、エンドポイントがローカルの場合に限りローカルにとどまります。描画、コードパネル、エクスポートにAIは不要です。",
        "bullets": [
          "MITライセンスで無料、アカウント不要。",
          "ドキュメントによると、基本的な利用統計が開発元のサーバーに送られ、設定でオフにできます。",
          "確認した最新リリース：2.2.0（2026年11月7日公開）。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenFlowKitの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-openflowkit"
      },
      {
        "label": "エディションとAI",
        "anchor": "ai-mcp-and-self-hosting"
      },
      {
        "label": "プライバシーと制約",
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
            "text": "OpenFlowKitは、テキスト、Mermaid、GitHubリポジトリから図を作り、エージェントがMCP経由でキャンバスを編集できる、ブラウザ上の無料オープンソース作図アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "Webアプリを開き、図を描くか図のテキストを貼り付けて、結果を書き出します。アカウントは不要で、AIアシスタントを有効にする場合は、クラウドプロバイダーの自分のキーを入力するか、ローカルのモデルサーバーを指定します。"
          }
        ],
        "items": [
          "アカウント不要の無料MITライセンスのWebアプリ。セルフホスト版はDockerイメージまたは任意の静的ホスティングで動きます。",
          "プロジェクトによると、ドキュメントはブラウザ（IndexedDB）に保存され、サーバーとは同期されません。",
          "任意のAIアシスタントは自分のキーで利用します。クラウドプロバイダー、Ollama、OpenAI互換エンドポイントに対応し、リクエストはブラウザから選んだプロバイダーへ送られます。",
          "アプリは基本的な利用統計を開発元の共有サーバーに送ります。ドキュメントによると、設定でオフにできます。",
          "確認した最新リリース：2.2.0（2026年11月7日公開）。確認した最新コミットも同じ日です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenFlowKitを入手する",
        "content": [
          "**OpenFlowKitはブラウザで開くか、Dockerでセルフホストします。** READMEによると、ホスト版はインストール不要です。コマンドラインツールとMCPサーバーはnpx経由で動作し、Node 20.11以上が必要です。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[openflowkit.com](https://openflowkit.com)"
          },
          {
            "項目": "Webアプリ",
            "リンク": "[Webアプリ](https://app.openflowkit.com)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/openflowkit/openflowkit/blob/main/LICENSE)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://docs.openflowkit.com)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/openflowkit/openflowkit)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/openflowkit/openflowkit/releases)"
          }
        ],
        "note": "READMEによると、アプリはMITライセンスで無料で使え、セルフホストもできます。チーム向けのProプランが予定されており、アプリ内にウェイティングリストがあります。価格は表示されていません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "OpenFlowKit"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "OpenFlowKit": "2.2.0"
          },
          {
            "項目": "公開日",
            "OpenFlowKit": "2026年11月7日"
          },
          {
            "項目": "最終更新",
            "OpenFlowKit": "最終コミット 2026年11月7日"
          },
          {
            "項目": "ライセンス",
            "OpenFlowKit": "MIT"
          },
          {
            "項目": "プラットフォーム",
            "OpenFlowKit": "Webアプリ（WebGL対応ブラウザ）、Dockerでセルフホスト、CLIとMCPサーバーはnpm"
          },
          {
            "項目": "価格",
            "OpenFlowKit": "無料、チーム向けProプランは予定"
          },
          {
            "項目": "作者",
            "OpenFlowKit": "OpenFlowKit（ライセンス上の著作権者名：Varun）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openflowkit",
        "title": "OpenFlowKitでできること",
        "content": [
          "**OpenFlowKitは、テキストと図形が同じ図になる作図キャンバスです。** READMEには、10種類の図（アーキテクチャ、シーケンス、フローチャート、ER図、状態、クラス、マインドマップ、Gitグラフ、チャート、ワイヤーフレーム）、その専用テキスト言語、Mermaid、D2、Structurizr、Excalidrawからのインポートが挙げられています。",
          "READMEによると、リポジトリマップはブラウザでGitHubリポジトリを読み取って構成要素を描き、各接続は元のファイルと行にリンクされます。エクスポートはPNG、SVG、PDF、JSON、GIF・MP4・WebMなどのアニメーション形式です。",
          "MCPサーバーを使うと、Claude Code、Cursor、Codexなどのエージェントが開いているキャンバスを読み取り、描画し、スタイルを変更できます。コマンドラインツールは図ファイルのレンダリングと検証を行え、CIでも使えます。"
        ]
      },
      "details": {
        "id": "ai-mcp-and-self-hosting",
        "title": "AIアシスタント、MCPサーバー、セルフホスト",
        "content": [
          "**AIアシスタントには自分のキーが必要で、リクエストはブラウザから選んだプロバイダーへ送られます。Ollamaなどローカルのエンドポイントなら自分のネットワーク内にとどまります。** ドキュメントによると、OpenFlowKitのアカウントも中継サーバーもありません。",
          "PromptQuorumはアプリを使用しておらず、Ollamaとの組み合わせもMCPサーバーも試していません。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "AIプロバイダー",
            "プロジェクトの説明": "Claude、OpenAI、Gemini、Groq、Mistral、Ollamaなど"
          },
          {
            "項目": "ローカルモデル",
            "プロジェクトの説明": "OllamaまたはLM StudioなどOpenAI互換エンドポイント"
          },
          {
            "項目": "エージェント（MCP）",
            "プロジェクトの説明": "npx openflowkit mcp。Claude Code、Cursor、Codex、VS Code"
          },
          {
            "項目": "セルフホスト",
            "プロジェクトの説明": "Dockerイメージまたは任意の静的ホスト。アプリサーバー不要"
          },
          {
            "項目": "オフライン利用",
            "プロジェクトの説明": "ホスト版は読み込みに接続が必要。接続なしならセルフホスト"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プロジェクトによると、図はブラウザにとどまり、外に出るのは自分で選んだときだけです。** FAQには、何がどこへ送られるかが一覧されています。AIのリクエストは選んだプロバイダーへ、閲覧専用の共有リンクは暗号化したコピーを開発元のWorkerへ、リポジトリマップはGitHubから読み取ります。"
        ],
        "items": [
          "ドキュメントはブラウザのIndexedDBに保存されます。FAQによると同期はされず、サイトデータを消去すると削除されるため、バックアップにはJSONをエクスポートしてください。",
          "AIのキーはブラウザのローカルストレージに保存され、ドキュメントによると、入力したプロバイダーにのみ送られます。",
          "アプリは基本的な利用統計（どの機能がどれだけ使われたか）をshare.openflowkit.comに送ります。ドキュメントによると、設定でオフにできます。",
          "PromptQuorumは、サイトにプライバシーポリシー、利用規約、運営者情報のページも会社の住所も見つけられなかったため、開発元の法人と所在地は不明です。ライセンスの著作権者名は「Varun」のみです。",
          "PromptQuorumはネットワーク通信を検査しておらず、共有リンクの暗号化も検証していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenFlowKitと他のツールの比較",
        "content": [
          "次の作図・ドキュメント系ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "OpenFlowKit",
            "こんなときに": "テキスト、リポジトリマップ、MCPサーバーを備えた無料のMITキャンバスがほしいとき",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[Next AI Draw.io](/ja/power-local-llm/next-ai-draw-io-review)",
            "こんなときに": "選んだプロバイダーで、編集可能なdraw.ioキャンバスにAIが描くようにしたいとき",
            "価格": "無料、Apache-2.0"
          },
          {
            "ツール": "[Docmost](/ja/power-local-llm/docmost-review)",
            "こんなときに": "Draw.io、Excalidraw、Mermaidの図を埋め込めるセルフホストのチームWikiがほしいとき",
            "価格": "無料版あり、AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenFlowKitは無料ですか？",
            "a": "はい、READMEによるとMITライセンスで、無料で使えセルフホストもできます。チーム向けのProプランが予定されており、アプリ内にウェイティングリストがあります。価格は表示されていません。"
          },
          {
            "q": "OpenFlowKitはオフラインで使えますか？",
            "a": "インストール型アプリとしては使えません。ドキュメントによると、ホスト版はservice workerを登録せず、読み込みに接続が必要です。ページを開いた後は、描画、コードパネル、エクスポートがページ内で動きます。AI、共有リンク、リポジトリマップにはネットワークが必要で、インターネットなしで使うにはセルフホストします。"
          },
          {
            "q": "OpenFlowKitはローカルモデルを使えますか？",
            "a": "ドキュメントによると使えます。アシスタントはOllamaやLM StudioなどOpenAI互換の任意のエンドポイントを受け付け、セルフホスト版ではオプションのプロキシ経由で、サーバーからしか届かないモデルにも接続できます。PromptQuorumは試していません。"
          },
          {
            "q": "Claude Codeなどのエージェントはどう接続しますか？",
            "a": "READMEにはClaude Code向けにclaude mcp add -s user openflowkit -- npx -y openflowkit mcpというコマンドがあり、Codex、Cursor、VS Codeにも同様の設定があります。MCPサーバーにはNode 20.11以上が必要です。その後アプリで「Connect agent」を開きます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "OpenFlowKitは、アーキテクチャ図をテキストとキャンバスの両方で、無料かつアカウントなしで扱いたい開発者やテクニカルライターに向いています。AIを使わない、自分のクラウドキーを使う、アシスタントをOllamaに向ける、のいずれも選べます。",
          "留意点：ホスト版は読み込みに接続が必要なこと、エンドポイントがローカルでなければAIアシスタントが図を選んだプロバイダーに送ること、オフにしない限り基本的な利用統計が送られること、法人情報や運営者情報が見つからなかったこと、新しいプロジェクトであること、そして実機テストを行っていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[公式サイト](https://openflowkit.com) — 機能と位置づけ。",
          "[FAQ](https://docs.openflowkit.com/faq/) — ブラウザから出るデータと保存場所。",
          "[AI生成ガイド](https://docs.openflowkit.com/ai-generation/) — プロバイダー、キー、ローカルエンドポイント。",
          "[セルフホストガイド](https://docs.openflowkit.com/self-hosting/) — Docker、静的ホスティング、利用統計。",
          "[GitHubリポジトリ](https://github.com/openflowkit/openflowkit) — READMEとMITライセンス。",
          "[リリース](https://github.com/openflowkit/openflowkit/releases) — バージョン履歴。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Next AI Draw.ioレビュー](/ja/power-local-llm/next-ai-draw-io-review) — MCP対応の、AIが描く図キャンバス。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/openflowkit-review-hero-zh.webp",
    "title": "OpenFlowKit 评测：本地优先的图表画布，支持 MCP、代码仓库地图和可选 AI",
    "seoTitle": "OpenFlowKit 评测：本地优先图表、MCP、Ollama",
    "intro": "OpenFlowKit 是一款在浏览器中运行的免费 MIT 许可图表应用：可以手绘图表，用文本（Mermaid、D2、Structurizr 或自带语言）编写，把 GitHub 仓库生成架构图，或让智能体通过 MCP 编辑画布。据项目介绍，图表保存在浏览器中；可选的 AI 助手会调用你选择的提供方，包括 Ollama 这类本地服务。本文介绍许可证、AI 选项、隐私和局限。",
    "metaDescription": "OpenFlowKit 是可在浏览器使用的免费 MIT 图表应用，带 MCP 服务器、GitHub 仓库地图和可选 AI 助手，可使用 Ollama 或云端密钥。已核对许可证与隐私。",
    "twitterDescription": "OpenFlowKit 评测：免费 MIT 图表画布，带 MCP 服务器、仓库地图和可选 AI 助手，可用 Ollama 或云端密钥。已核对来源，未实际测试。",
    "audience": "希望在画布上把图表当作代码来管理、并借助智能体或 AI 的开发者和技术文档作者，需要了解哪些内容留在浏览器、哪些会发送到哪里以及适用什么许可证。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openflowkit review",
    "targetKeywords": [
      "OpenFlowKit 评测",
      "OpenFlowKit MCP 服务器",
      "OpenFlowKit Ollama",
      "OpenFlowKit 自托管",
      "OpenFlowKit GitHub 仓库 图表"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenFlowKit 是一款在浏览器中运行、也可用 Docker 自托管的免费 MIT 许可图表应用；据项目介绍，图表保存在你的浏览器中，而不是服务器上。** 可选的 AI 助手使用你自己的密钥连接云端提供方，或使用 Ollama 或兼容 OpenAI 的端点；MCP 服务器则让 Claude Code 等智能体在打开的画布上绘图。本文依据官网、文档和代码仓库，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "OpenFlowKit 能用本地 AI 模型吗？",
        "answer": "可以。据文档，助手可选择 Claude、OpenAI、Gemini、Groq、Mistral、Cerebras、NVIDIA、OpenRouter、Ollama，或 LM Studio 这类任何兼容 OpenAI 的端点，使用你自己的密钥。请求从浏览器发往该提供方，因此只有端点在本地时才会留在本地。绘图、代码面板和导出都不需要 AI。",
        "bullets": [
          "MIT 许可，免费，无需账号。",
          "据文档，基础使用统计会发送到开发方的服务器，可在设置中关闭。",
          "已核对的最新版本：2.2.0，发布于2026年11月7日。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 OpenFlowKit",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-openflowkit"
      },
      {
        "label": "版本与 AI",
        "anchor": "ai-mcp-and-self-hosting"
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
            "text": "OpenFlowKit 是一款在浏览器中运行的免费开源图表应用，可把文本、Mermaid 和 GitHub 仓库变成图表，并让智能体通过 MCP 编辑画布。"
          },
          {
            "type": "plain-terms",
            "text": "你打开网页应用，手绘或粘贴图表文本，然后导出结果。无需账号；若启用 AI 助手，则填入你自己的云端提供方密钥，或指向本地模型服务器。"
          }
        ],
        "items": [
          "免费 MIT 许可的网页应用，无需账号；自托管副本可通过 Docker 镜像或任意静态主机运行。",
          "据项目介绍，文档保存在浏览器（IndexedDB）中，不会同步到服务器。",
          "可选的 AI 助手使用你自己的密钥：云端提供方、Ollama 或兼容 OpenAI 的端点；请求从浏览器发往你选择的提供方。",
          "应用会向开发方的共享服务器发送基础使用统计；文档称可在设置中关闭。",
          "已核对的最新版本：2.2.0，发布于2026年11月7日；读到的最新提交也在同一天。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 OpenFlowKit",
        "content": [
          "**在浏览器中打开 OpenFlowKit，或用 Docker 自托管。** 据 README，托管版无需安装；命令行工具和 MCP 服务器通过 npx 运行，需要 Node 20.11 或更高版本。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[openflowkit.com](https://openflowkit.com)"
          },
          {
            "项目": "网页应用",
            "链接": "[网页应用](https://app.openflowkit.com)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/openflowkit/openflowkit/blob/main/LICENSE)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://docs.openflowkit.com)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/openflowkit/openflowkit)"
          },
          {
            "项目": "发布版本",
            "链接": "[发布版本](https://github.com/openflowkit/openflowkit/releases)"
          }
        ],
        "note": "据 README，该应用在 MIT 许可下免费使用并可自托管，团队版 Pro 方案已在计划中，应用内有等候名单。页面未标注价格。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "OpenFlowKit"
        ],
        "rows": [
          {
            "项目": "版本",
            "OpenFlowKit": "2.2.0"
          },
          {
            "项目": "发布日期",
            "OpenFlowKit": "2026年11月7日"
          },
          {
            "项目": "最近更新",
            "OpenFlowKit": "最近一次提交：2026年11月7日"
          },
          {
            "项目": "许可证",
            "OpenFlowKit": "MIT"
          },
          {
            "项目": "平台",
            "OpenFlowKit": "网页应用（支持 WebGL 的浏览器）；可用 Docker 自托管；CLI 与 MCP 服务器通过 npm"
          },
          {
            "项目": "价格",
            "OpenFlowKit": "免费；计划推出面向团队的 Pro 方案"
          },
          {
            "项目": "作者",
            "OpenFlowKit": "OpenFlowKit（许可证中的版权人：Varun）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openflowkit",
        "title": "OpenFlowKit 能做什么",
        "content": [
          "**OpenFlowKit 是一块文本和图形互为同一张图的图表画布。** README 列出十种图表类型（架构图、时序图、流程图、ER 图、状态图、类图、思维导图、Git 图、图表和线框图）、配套的文本语言，以及从 Mermaid、D2、Structurizr 和 Excalidraw 导入。",
          "据 README，仓库地图会在浏览器中读取 GitHub 仓库并绘制其组成部分，每条连线都链接到对应的文件和行。导出格式包括 PNG、SVG、PDF、JSON，以及 GIF、MP4、WebM 等动画格式。",
          "MCP 服务器让 Claude Code、Cursor 或 Codex 等智能体读取、绘制并调整打开的画布；命令行工具可渲染并校验图表文件，例如在 CI 中使用。"
        ]
      },
      "details": {
        "id": "ai-mcp-and-self-hosting",
        "title": "AI 助手、MCP 服务器与自托管",
        "content": [
          "**AI 助手需要你自己的密钥，请求从浏览器发往你选择的提供方；使用 Ollama 或其他本地端点则留在你的网络内。** 文档称没有 OpenFlowKit 账号，也没有中继服务。",
          "PromptQuorum 没有使用该应用，没有配合 Ollama 运行，也没有测试 MCP 服务器。"
        ],
        "columns": [
          "项目",
          "项目的说法"
        ],
        "rows": [
          {
            "项目": "AI 提供方",
            "项目的说法": "Claude、OpenAI、Gemini、Groq、Mistral、Ollama 等"
          },
          {
            "项目": "本地模型",
            "项目的说法": "Ollama 或 LM Studio 这类兼容 OpenAI 的端点"
          },
          {
            "项目": "智能体（MCP）",
            "项目的说法": "npx openflowkit mcp；Claude Code、Cursor、Codex、VS Code"
          },
          {
            "项目": "自托管",
            "项目的说法": "Docker 镜像或任意静态主机；无需应用服务器"
          },
          {
            "项目": "离线使用",
            "项目的说法": "托管版加载需联网；需完全离线请自托管"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据项目介绍，图表保存在你的浏览器中，只有你主动选择时才会有数据离开。** FAQ 列出了发送内容和去向：AI 请求发往所选提供方，只读分享链接把加密副本上传到开发方的 Worker，仓库地图从 GitHub 读取。"
        ],
        "items": [
          "文档保存在浏览器的 IndexedDB 中；据 FAQ，不会同步，清除网站数据会删除它们，因此需要备份时请导出 JSON。",
          "AI 密钥保存在浏览器的本地存储中，据文档，只会发送给输入该密钥时对应的提供方。",
          "应用会把基础使用统计（使用了哪些功能及频率）发送到 share.openflowkit.com；文档称可在设置中关闭。",
          "PromptQuorum 在网站上没有找到隐私政策、条款或法律声明页面，也没有公司地址，因此开发方的法律主体和所在地不明；许可证中仅署名“Varun”为版权人。",
          "PromptQuorum 没有检查网络流量，也没有验证分享链接的加密。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenFlowKit 与其他工具对比",
        "content": [
          "以下图表和文档工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "OpenFlowKit",
            "适合选它的情况": "想要带文本、仓库地图和 MCP 服务器的免费 MIT 画布",
            "价格": "免费；MIT"
          },
          {
            "工具": "[Next AI Draw.io](/zh/power-local-llm/next-ai-draw-io-review)",
            "适合选它的情况": "想让 AI 用你选的提供方在可编辑的 draw.io 画布上绘图",
            "价格": "免费；Apache-2.0"
          },
          {
            "工具": "[Docmost](/zh/power-local-llm/docmost-review)",
            "适合选它的情况": "想要内嵌 Draw.io、Excalidraw 和 Mermaid 图表的自托管团队维基",
            "价格": "免费版；AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenFlowKit 免费吗？",
            "a": "是的，据 README：采用 MIT 许可，可免费使用和自托管。面向团队的 Pro 方案已在计划中，应用内有等候名单；页面未标注价格。"
          },
          {
            "q": "OpenFlowKit 能离线使用吗？",
            "a": "不能作为已安装的应用离线使用。据文档，托管版不注册 service worker，加载时需要联网；页面打开后，绘图、代码面板和导出都在页面内运行。AI、分享链接和仓库地图需要网络，完全无网络时可使用自托管副本。"
          },
          {
            "q": "OpenFlowKit 能使用本地模型吗？",
            "a": "据文档可以：AI 助手支持 Ollama 或 LM Studio 这类任何兼容 OpenAI 的端点，自托管副本还可通过可选代理访问只有你的服务器能到达的模型。PromptQuorum 没有测试。"
          },
          {
            "q": "如何连接 Claude Code 等智能体？",
            "a": "README 给出了 Claude Code 的命令 claude mcp add -s user openflowkit -- npx -y openflowkit mcp，Codex、Cursor 和 VS Code 也有类似配置；MCP 服务器需要 Node 20.11 或更高版本。之后在应用中打开“Connect agent”。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "OpenFlowKit 适合希望以文本加画布的方式免费、无账号地绘制架构图的开发者和技术文档作者，他们可以不使用 AI、使用自己的云端密钥，或把助手指向 Ollama。",
          "需要注意：托管版加载需联网；除非端点在本地，AI 助手会把你的图表发送给所选提供方；除非关闭，会发送基础使用统计；没有找到法律主体和法律声明；项目较新；且没有实际测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[项目官网](https://openflowkit.com) — 功能与定位。",
          "[FAQ](https://docs.openflowkit.com/faq/) — 哪些数据离开浏览器以及数据存放位置。",
          "[AI 生成指南](https://docs.openflowkit.com/ai-generation/) — 提供方、密钥和本地端点。",
          "[自托管指南](https://docs.openflowkit.com/self-hosting/) — Docker、静态托管和使用统计。",
          "[GitHub 仓库](https://github.com/openflowkit/openflowkit) — README 与 MIT 许可证。",
          "[发布版本](https://github.com/openflowkit/openflowkit/releases) — 版本历史。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Next AI Draw.io 点评](/zh/power-local-llm/next-ai-draw-io-review) — 由 AI 绘制、支持 MCP 的图表画布。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/openflowkit-review-hero-pt.webp",
    "title": "Análise do OpenFlowKit: tela de diagramas local-first com MCP, mapas de repositórios e IA opcional",
    "seoTitle": "Análise do OpenFlowKit: diagramas local-first, MCP, Ollama",
    "intro": "O OpenFlowKit é um app de diagramas gratuito com licença MIT que roda no navegador: desenhe diagramas, escreva-os como texto (Mermaid, D2, Structurizr ou a linguagem própria), mapeie um repositório do GitHub ou deixe um agente editar a tela por MCP. Segundo o projeto, os diagramas ficam no seu navegador; o assistente de IA opcional chama o provedor que você escolher, inclusive um local como o Ollama. Esta análise cobre licença, opções de IA, privacidade e limites.",
    "metaDescription": "O OpenFlowKit é um app de diagramas MIT gratuito para o navegador, com servidor MCP, mapas de repositórios do GitHub e assistente de IA opcional que pode usar Ollama ou chaves na nuvem. Licença e privacidade conferidas.",
    "twitterDescription": "Análise do OpenFlowKit: tela de diagramas MIT gratuita com servidor MCP, mapas de repositórios e assistente de IA opcional com Ollama ou chaves na nuvem. Fontes conferidas, sem teste prático.",
    "audience": "Desenvolvedores e redatores técnicos que querem diagramas como código em uma tela, com agentes ou ajuda de IA, e precisam saber o que fica no navegador, o que é enviado para onde e sob qual licença.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openflowkit review",
    "targetKeywords": [
      "análise openflowkit",
      "openflowkit servidor mcp",
      "openflowkit ollama",
      "openflowkit auto-hospedado",
      "openflowkit diagrama repositório github"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O OpenFlowKit é um app de diagramas gratuito com licença MIT que roda no navegador e pode ser auto-hospedado com Docker; segundo o projeto, os diagramas ficam guardados no seu navegador, não em um servidor.** O assistente de IA opcional usa sua própria chave com um provedor na nuvem ou um endpoint do Ollama ou compatível com OpenAI, e um servidor MCP permite que agentes como o Claude Code desenhem na tela aberta. Esta análise se baseia no site, na documentação e no repositório, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenFlowKit usa modelos de IA locais?",
        "answer": "Pode usar. Segundo a documentação, o assistente permite escolher Claude, OpenAI, Gemini, Groq, Mistral, Cerebras, NVIDIA, OpenRouter, Ollama ou qualquer endpoint compatível com OpenAI, como o LM Studio, com sua própria chave. As solicitações vão do seu navegador para esse provedor, então só ficam locais se o endpoint for local. Desenhar, o painel de código e as exportações não precisam de IA.",
        "bullets": [
          "Gratuito sob a licença MIT; não precisa de conta.",
          "Segundo a documentação, estatísticas de uso básicas são enviadas ao servidor do fabricante e podem ser desativadas nas configurações.",
          "Última versão lida: 2.2.0, publicada em 7 de novembro de 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o OpenFlowKit",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-openflowkit"
      },
      {
        "label": "Edições e IA",
        "anchor": "ai-mcp-and-self-hosting"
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
            "text": "O OpenFlowKit é um app de diagramas gratuito e de código aberto para o navegador que transforma texto, Mermaid e repositórios do GitHub em diagramas e deixa agentes editarem a tela por MCP."
          },
          {
            "type": "plain-terms",
            "text": "Você abre o app web, desenha ou cola o texto do diagrama e exporta o resultado. Não é preciso conta; se ligar o assistente de IA, você informa sua própria chave de um provedor na nuvem ou aponta para um servidor de modelos local."
          }
        ],
        "items": [
          "App web gratuito com licença MIT e sem conta; uma cópia auto-hospedada roda a partir de uma imagem Docker ou de qualquer hospedagem estática.",
          "Segundo o projeto, os documentos ficam no navegador (IndexedDB) e nada é sincronizado com um servidor.",
          "Assistente de IA opcional com sua própria chave: provedores na nuvem, Ollama ou um endpoint compatível com OpenAI; as solicitações vão do navegador ao provedor escolhido.",
          "O app envia estatísticas de uso básicas ao servidor de compartilhamento do fabricante; a documentação diz que dá para desativá-las nas configurações.",
          "Última versão lida: 2.2.0, publicada em 7 de novembro de 2026; o commit mais recente lido é do mesmo dia."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o OpenFlowKit",
        "content": [
          "**Abra o OpenFlowKit no navegador ou auto-hospede com Docker.** O README diz que o app hospedado não exige instalação; a ferramenta de linha de comando e o servidor MCP rodam via npx e precisam do Node 20.11 ou mais recente."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[openflowkit.com](https://openflowkit.com)"
          },
          {
            "Item": "App web",
            "Link": "[App web](https://app.openflowkit.com)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/openflowkit/openflowkit/blob/main/LICENSE)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://docs.openflowkit.com)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/openflowkit/openflowkit)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/openflowkit/openflowkit/releases)"
          }
        ],
        "note": "O README informa que o app é gratuito e auto-hospedável sob a licença MIT e que um plano Pro para equipes está previsto, com lista de espera no app. Não há preços."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "OpenFlowKit"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "OpenFlowKit": "2.2.0"
          },
          {
            "Atributo": "Publicada em",
            "OpenFlowKit": "7 de novembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "OpenFlowKit": "Último commit em 7 de novembro de 2026"
          },
          {
            "Atributo": "Licença",
            "OpenFlowKit": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "OpenFlowKit": "App web (navegador com WebGL); auto-hospedado via Docker; CLI e servidor MCP via npm"
          },
          {
            "Atributo": "Preço",
            "OpenFlowKit": "Grátis; um plano Pro para equipes está previsto"
          },
          {
            "Atributo": "Autor",
            "OpenFlowKit": "OpenFlowKit (detentor do copyright citado na licença: Varun)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openflowkit",
        "title": "O que o OpenFlowKit faz",
        "content": [
          "**O OpenFlowKit é uma tela de diagramas em que texto e formas são o mesmo diagrama.** O README lista dez tipos de diagrama (arquitetura, sequência, fluxograma, ERD, estados, classes, mapa mental, gráfico git, gráfico e wireframe), uma linguagem de texto para eles e importação de Mermaid, D2, Structurizr e Excalidraw.",
          "Segundo o README, um mapa de repositório lê um repositório do GitHub no navegador e desenha suas partes, com cada conexão ligada ao arquivo e à linha de origem. As exportações incluem PNG, SVG, PDF, JSON e formatos animados como GIF, MP4 e WebM.",
          "O servidor MCP permite que agentes como Claude Code, Cursor ou Codex leiam, desenhem e reestilizem a tela aberta, e a ferramenta de linha de comando renderiza e valida arquivos de diagramas, por exemplo em CI."
        ]
      },
      "details": {
        "id": "ai-mcp-and-self-hosting",
        "title": "Assistente de IA, servidor MCP e auto-hospedagem",
        "content": [
          "**O assistente de IA exige sua própria chave e envia as solicitações do seu navegador ao provedor escolhido; Ollama ou outro endpoint local as mantém na sua rede.** A documentação diz que não há conta do OpenFlowKit nem relay.",
          "O PromptQuorum não usou o app, não o executou com Ollama nem testou o servidor MCP."
        ],
        "columns": [
          "Item",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Item": "Provedores de IA",
            "O que o projeto diz": "Claude, OpenAI, Gemini, Groq, Mistral, Ollama e mais"
          },
          {
            "Item": "Modelos locais",
            "O que o projeto diz": "Ollama ou um endpoint compatível com OpenAI como o LM Studio"
          },
          {
            "Item": "Agentes (MCP)",
            "O que o projeto diz": "npx openflowkit mcp; Claude Code, Cursor, Codex, VS Code"
          },
          {
            "Item": "Auto-hospedagem",
            "O que o projeto diz": "Imagem Docker ou qualquer hospedagem estática; sem servidor de app"
          },
          {
            "Item": "Uso offline",
            "O que o projeto diz": "O app hospedado precisa de conexão para carregar; auto-hospede para evitar"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o projeto, os diagramas ficam no seu navegador, e algo sai dele só quando você escolhe.** O FAQ lista o que é enviado e para onde: as solicitações de IA vão ao provedor escolhido, links de compartilhamento somente leitura enviam uma cópia criptografada ao Worker do fabricante e os mapas de repositórios leem do GitHub."
        ],
        "items": [
          "Os documentos ficam no IndexedDB do navegador; segundo o FAQ, nada é sincronizado e limpar os dados do site os apaga, então exporte JSON para backups.",
          "As chaves de IA ficam no armazenamento local do navegador e, segundo a documentação, são enviadas apenas ao provedor para o qual foram digitadas.",
          "O app envia estatísticas de uso básicas (quais funções são usadas e com que frequência) para share.openflowkit.com; a documentação diz que dá para desativá-las nas configurações.",
          "O PromptQuorum não encontrou no site política de privacidade, termos nem aviso legal, nem endereço de empresa; assim, a entidade legal e a localização do fabricante são desconhecidas, e a licença cita apenas \"Varun\" como detentor do copyright.",
          "O PromptQuorum não inspecionou o tráfego de rede nem verificou a criptografia dos links de compartilhamento."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenFlowKit e as alternativas",
        "content": [
          "Estas ferramentas de diagramas e documentação também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "OpenFlowKit",
            "Escolha quando": "Você quer uma tela MIT gratuita com texto, mapas de repositórios e servidor MCP",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[Next AI Draw.io](/pt/power-local-llm/next-ai-draw-io-review)",
            "Escolha quando": "Você quer uma IA que desenhe em uma tela draw.io editável com o provedor que escolher",
            "Preço": "Grátis; Apache-2.0"
          },
          {
            "Ferramenta": "[Docmost](/pt/power-local-llm/docmost-review)",
            "Escolha quando": "Você quer uma wiki de equipe auto-hospedada com diagramas Draw.io, Excalidraw e Mermaid incorporados",
            "Preço": "Edição gratuita; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenFlowKit é gratuito?",
            "a": "Sim, segundo o README: tem licença MIT e é gratuito para usar e para auto-hospedar. Um plano Pro para equipes está previsto, com lista de espera no app; não há preços."
          },
          {
            "q": "O OpenFlowKit funciona offline?",
            "a": "Não como app instalado. Segundo a documentação, o app hospedado não registra service worker e precisa de conexão para carregar; com a página aberta, desenhar, o painel de código e as exportações rodam nela. IA, links de compartilhamento e mapas de repositórios precisam de rede, e uma cópia auto-hospedada cobre o caso sem internet."
          },
          {
            "q": "O OpenFlowKit pode usar um modelo local?",
            "a": "Segundo a documentação, sim: o assistente aceita Ollama ou qualquer endpoint compatível com OpenAI como o LM Studio, e uma cópia auto-hospedada pode alcançar, por um proxy opcional, um modelo que só o seu servidor enxerga. O PromptQuorum não testou."
          },
          {
            "q": "Como conecto um agente como o Claude Code?",
            "a": "O README traz um comando para o Claude Code, claude mcp add -s user openflowkit -- npx -y openflowkit mcp, com configurações parecidas para Codex, Cursor e VS Code; o servidor MCP precisa do Node 20.11 ou mais recente. Depois abra \"Connect agent\" no app."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O OpenFlowKit serve a desenvolvedores e redatores técnicos que querem diagramas de arquitetura como texto e tela, de graça e sem conta, e que dispensam IA, usam a própria chave na nuvem ou apontam o assistente para o Ollama.",
          "As ressalvas: o app hospedado precisa de conexão para carregar, o assistente de IA envia seus diagramas ao provedor escolhido, a menos que o endpoint seja local, estatísticas de uso básicas são enviadas se não forem desativadas, não foi encontrada entidade legal nem aviso legal, o projeto é jovem e não foi testado na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do projeto](https://openflowkit.com) — funções e posicionamento.",
          "[FAQ](https://docs.openflowkit.com/faq/) — o que sai do navegador e onde ficam os dados.",
          "[Guia de geração com IA](https://docs.openflowkit.com/ai-generation/) — provedores, chaves e endpoints locais.",
          "[Guia de auto-hospedagem](https://docs.openflowkit.com/self-hosting/) — Docker, hospedagem estática e estatísticas de uso.",
          "[Repositório do GitHub](https://github.com/openflowkit/openflowkit) — README e licença MIT.",
          "[Versões](https://github.com/openflowkit/openflowkit/releases) — histórico de versões."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Next AI Draw.io](/pt/power-local-llm/next-ai-draw-io-review) — uma tela de diagramas desenhada por IA com MCP.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/openflowkit-review-hero-ar.webp",
    "title": "مراجعة OpenFlowKit: لوحة مخططات محلية أولًا مع MCP وخرائط المستودعات وذكاء اصطناعي اختياري",
    "seoTitle": "مراجعة OpenFlowKit: مخططات محلية أولًا وMCP وOllama",
    "intro": "OpenFlowKit تطبيق مخططات مجاني برخصة MIT يعمل في المتصفح: ارسم المخططات أو اكتبها كنص (Mermaid أو D2 أو Structurizr أو لغته الخاصة)، أو حوّل مستودع GitHub إلى خريطة، أو دع وكيلًا يعدّل اللوحة عبر MCP. بحسب المشروع تبقى المخططات في متصفحك؛ ويستدعي مساعد الذكاء الاصطناعي الاختياري المزوّد الذي تختاره، بما في ذلك مزوّد محلي مثل Ollama. تغطي المراجعة الترخيص وخيارات الذكاء الاصطناعي والخصوصية والحدود.",
    "metaDescription": "OpenFlowKit تطبيق مخططات مجاني برخصة MIT للمتصفح مع خادم MCP وخرائط مستودعات GitHub ومساعد ذكاء اصطناعي اختياري يعمل مع Ollama أو مفاتيح سحابية. تم فحص الترخيص والخصوصية.",
    "twitterDescription": "مراجعة OpenFlowKit: لوحة مخططات مجانية برخصة MIT مع خادم MCP وخرائط مستودعات ومساعد ذكاء اصطناعي اختياري مع Ollama أو مفاتيح سحابية. المصادر مفحوصة دون اختبار عملي.",
    "audience": "المطوّرون وكتّاب التوثيق التقني الذين يريدون مخططات كشيفرة على لوحة، مع وكلاء أو مساعدة ذكاء اصطناعي، ويحتاجون إلى معرفة ما يبقى في المتصفح وما يُرسل وإلى أين وبأي ترخيص.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openflowkit review",
    "targetKeywords": [
      "مراجعة OpenFlowKit",
      "OpenFlowKit خادم MCP",
      "OpenFlowKit Ollama",
      "OpenFlowKit استضافة ذاتية",
      "OpenFlowKit مخطط مستودع GitHub"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenFlowKit تطبيق مخططات مجاني برخصة MIT يعمل في المتصفح ويمكن استضافته ذاتيًا عبر Docker؛ وبحسب المشروع تُحفظ المخططات في متصفحك لا على خادم.** يستخدم مساعد الذكاء الاصطناعي الاختياري مفتاحك الخاص مع مزوّد سحابي أو مع نقطة نهاية Ollama أو متوافقة مع OpenAI، ويتيح خادم MCP لوكلاء مثل Claude Code الرسم على اللوحة المفتوحة. تستند المراجعة إلى الموقع والتوثيق والمستودع، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستخدم OpenFlowKit نماذج ذكاء اصطناعي محلية؟",
        "answer": "يمكنه ذلك. بحسب التوثيق، يتيح المساعد اختيار Claude أو OpenAI أو Gemini أو Groq أو Mistral أو Cerebras أو NVIDIA أو OpenRouter أو Ollama أو أي نقطة نهاية متوافقة مع OpenAI مثل LM Studio، بمفتاحك الخاص. تذهب الطلبات من متصفحك إلى ذلك المزوّد، فلا تبقى محلية إلا إذا كانت نقطة النهاية محلية. الرسم ولوحة الشيفرة والتصدير لا تحتاج إلى ذكاء اصطناعي.",
        "bullets": [
          "مجاني برخصة MIT؛ لا حاجة إلى حساب.",
          "بحسب التوثيق، تُرسل إحصاءات استخدام أساسية إلى خادم الجهة المطوّرة ويمكن إيقافها من الإعدادات.",
          "آخر إصدار تمت قراءته: 2.2.0، نُشر في 7 نوفمبر 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على OpenFlowKit",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-openflowkit"
      },
      {
        "label": "الإصدارات والذكاء",
        "anchor": "ai-mcp-and-self-hosting"
      },
      {
        "label": "الخصوصية والحدود",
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
            "text": "OpenFlowKit تطبيق مخططات مجاني ومفتوح المصدر يعمل في المتصفح، يحوّل النص وMermaid ومستودعات GitHub إلى مخططات ويتيح للوكلاء تعديل اللوحة عبر MCP."
          },
          {
            "type": "plain-terms",
            "text": "تفتح تطبيق الويب وترسم أو تلصق نص المخطط ثم تصدّر النتيجة. لا حاجة إلى حساب؛ وإذا فعّلت مساعد الذكاء الاصطناعي فأدخل مفتاحك الخاص لمزوّد سحابي أو وجّهه إلى خادم نماذج محلي."
          }
        ],
        "items": [
          "تطبيق ويب مجاني برخصة MIT دون حساب؛ ونسخة مستضافة ذاتيًا تعمل من صورة Docker أو من أي استضافة ثابتة.",
          "بحسب المشروع تُحفظ المستندات في المتصفح (IndexedDB) ولا يُزامَن شيء مع خادم.",
          "مساعد ذكاء اصطناعي اختياري بمفتاحك الخاص: مزوّدون سحابيون أو Ollama أو نقطة نهاية متوافقة مع OpenAI؛ وتذهب الطلبات من المتصفح إلى المزوّد الذي تختاره.",
          "يرسل التطبيق إحصاءات استخدام أساسية إلى خادم المشاركة التابع للجهة المطوّرة؛ ويقول التوثيق إنه يمكن إيقافها من الإعدادات.",
          "آخر إصدار تمت قراءته: 2.2.0، نُشر في 7 نوفمبر 2026؛ وآخر commit تمت قراءته في اليوم نفسه."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على OpenFlowKit",
        "content": [
          "**افتح OpenFlowKit في المتصفح أو استضفه ذاتيًا عبر Docker.** يقول README إن التطبيق المستضاف لا يحتاج إلى تثبيت؛ وتعمل أداة سطر الأوامر وخادم MCP عبر npx وتتطلبان Node 20.11 أو أحدث."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[openflowkit.com](https://openflowkit.com)"
          },
          {
            "البند": "تطبيق الويب",
            "الرابط": "[تطبيق الويب](https://app.openflowkit.com)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[الترخيص](https://github.com/openflowkit/openflowkit/blob/main/LICENSE)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://docs.openflowkit.com)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/openflowkit/openflowkit)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/openflowkit/openflowkit/releases)"
          }
        ],
        "note": "يذكر README أن التطبيق مجاني ويمكن استضافته ذاتيًا برخصة MIT وأن خطة Pro للفرق مخطط لها مع قائمة انتظار داخل التطبيق. ولا تُعرض أسعار."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "OpenFlowKit"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "OpenFlowKit": "2.2.0"
          },
          {
            "البند": "تاريخ النشر",
            "OpenFlowKit": "7 نوفمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "OpenFlowKit": "آخر commit في 7 نوفمبر 2026"
          },
          {
            "البند": "الترخيص",
            "OpenFlowKit": "MIT"
          },
          {
            "البند": "المنصة",
            "OpenFlowKit": "تطبيق ويب (متصفح يدعم WebGL)؛ استضافة ذاتية عبر Docker؛ وCLI وخادم MCP عبر npm"
          },
          {
            "البند": "السعر",
            "OpenFlowKit": "مجاني؛ وخطة Pro للفرق مخطط لها"
          },
          {
            "البند": "المطوّر",
            "OpenFlowKit": "OpenFlowKit (صاحب حقوق النشر المذكور في الترخيص: Varun)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openflowkit",
        "title": "ما الذي يفعله OpenFlowKit",
        "content": [
          "**OpenFlowKit لوحة مخططات يكون فيها النص والأشكال المخطط نفسه.** يذكر README عشرة أنواع من المخططات (معمارية وتسلسل ومخطط انسيابي وERD وحالة وفئات وخريطة ذهنية ورسم git ومخطط بياني وwireframe) ولغة نصية لها واستيرادًا من Mermaid وD2 وStructurizr وExcalidraw.",
          "بحسب README تقرأ خريطة المستودع مستودع GitHub في المتصفح وترسم أجزاءه، ويرتبط كل اتصال بالملف والسطر الذي نشأ منه. وتشمل صيغ التصدير PNG وSVG وPDF وJSON وصيغًا متحركة مثل GIF وMP4 وWebM.",
          "يتيح خادم MCP لوكلاء مثل Claude Code أو Cursor أو Codex قراءة اللوحة المفتوحة ورسمها وتغيير أنماطها، وتقوم أداة سطر الأوامر بتصيير ملفات المخططات والتحقق منها، مثلًا في CI."
        ]
      },
      "details": {
        "id": "ai-mcp-and-self-hosting",
        "title": "مساعد الذكاء الاصطناعي وخادم MCP والاستضافة الذاتية",
        "content": [
          "**يحتاج مساعد الذكاء الاصطناعي إلى مفتاحك الخاص ويرسل الطلبات من متصفحك إلى المزوّد الذي تختاره؛ أما Ollama أو نقطة نهاية محلية أخرى فتُبقيها داخل شبكتك.** يقول التوثيق إنه لا يوجد حساب OpenFlowKit ولا وسيط.",
          "لم تستخدم PromptQuorum التطبيق ولم تشغّله مع Ollama ولم تختبر خادم MCP."
        ],
        "columns": [
          "البند",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "البند": "مزوّدو الذكاء الاصطناعي",
            "ما يقوله المشروع": "Claude وOpenAI وGemini وGroq وMistral وOllama وغيرها"
          },
          {
            "البند": "النماذج المحلية",
            "ما يقوله المشروع": "Ollama أو نقطة نهاية متوافقة مع OpenAI مثل LM Studio"
          },
          {
            "البند": "الوكلاء (MCP)",
            "ما يقوله المشروع": "npx openflowkit mcp؛ Claude Code وCursor وCodex وVS Code"
          },
          {
            "البند": "الاستضافة الذاتية",
            "ما يقوله المشروع": "صورة Docker أو أي استضافة ثابتة؛ دون خادم تطبيق"
          },
          {
            "البند": "الاستخدام دون اتصال",
            "ما يقوله المشروع": "التطبيق المستضاف يحتاج اتصالًا للتحميل؛ واستضفه ذاتيًا لتجنب ذلك"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب المشروع تبقى المخططات في متصفحك، ولا يغادره شيء إلا عندما تختار ذلك.** تسرد الأسئلة الشائعة ما يُرسل وإلى أين: طلبات الذكاء الاصطناعي إلى المزوّد الذي اخترته، وروابط المشاركة للقراءة فقط ترفع نسخة مشفرة إلى Worker التابع للجهة المطوّرة، وخرائط المستودعات تقرأ من GitHub."
        ],
        "items": [
          "تُحفظ المستندات في IndexedDB بالمتصفح؛ وتقول الأسئلة الشائعة إنه لا يُزامَن شيء وإن مسح بيانات الموقع يحذفها، لذا صدّر JSON للنسخ الاحتياطي.",
          "تُحفظ مفاتيح الذكاء الاصطناعي في التخزين المحلي للمتصفح، وبحسب التوثيق لا تُرسل إلا إلى المزوّد الذي أُدخلت من أجله.",
          "يرسل التطبيق إحصاءات استخدام أساسية (أي الميزات تُستخدم وكم مرة) إلى share.openflowkit.com؛ ويقول التوثيق إنه يمكن إيقافها من الإعدادات.",
          "لم تجد PromptQuorum في الموقع سياسة خصوصية ولا شروطًا ولا صفحة بيانات قانونية ولا عنوان شركة، فالكيان القانوني للجهة المطوّرة وموقعها غير معروفين؛ ولا يذكر الترخيص سوى «Varun» صاحبًا لحقوق النشر.",
          "لم تفحص PromptQuorum حركة الشبكة ولم تتحقق من تشفير روابط المشاركة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenFlowKit مقابل البدائل",
        "content": [
          "أدوات المخططات والتوثيق هذه موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "OpenFlowKit",
            "اختَرها عندما": "تريد لوحة MIT مجانية مع نص وخرائط مستودعات وخادم MCP",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[Next AI Draw.io](/ar/power-local-llm/next-ai-draw-io-review)",
            "اختَرها عندما": "تريد ذكاءً اصطناعيًا يرسم على لوحة draw.io قابلة للتعديل بالمزوّد الذي تختاره",
            "السعر": "مجاني؛ Apache-2.0"
          },
          {
            "الأداة": "[Docmost](/ar/power-local-llm/docmost-review)",
            "اختَرها عندما": "تريد ويكي فرق مستضافًا ذاتيًا مع مخططات Draw.io وExcalidraw وMermaid مدمجة",
            "السعر": "إصدار مجاني؛ AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OpenFlowKit مجاني؟",
            "a": "نعم، بحسب README: هو برخصة MIT ومجاني للاستخدام وللاستضافة الذاتية. خطة Pro للفرق مخطط لها مع قائمة انتظار داخل التطبيق؛ ولا تُعرض أسعار."
          },
          {
            "q": "هل يعمل OpenFlowKit دون اتصال؟",
            "a": "ليس كتطبيق مثبّت. بحسب التوثيق لا يسجّل التطبيق المستضاف service worker ويحتاج اتصالًا للتحميل؛ وبعد فتح الصفحة يعمل الرسم ولوحة الشيفرة والتصدير داخلها. أما الذكاء الاصطناعي وروابط المشاركة وخرائط المستودعات فتحتاج إلى الشبكة، وتغطي النسخة المستضافة ذاتيًا حالة عدم وجود إنترنت."
          },
          {
            "q": "هل يستطيع OpenFlowKit استخدام نموذج محلي؟",
            "a": "بحسب التوثيق نعم: يقبل المساعد Ollama أو أي نقطة نهاية متوافقة مع OpenAI مثل LM Studio، ويمكن للنسخة المستضافة ذاتيًا الوصول عبر وسيط اختياري إلى نموذج لا يراه سوى خادمك. لم تختبره PromptQuorum."
          },
          {
            "q": "كيف أربط وكيلًا مثل Claude Code؟",
            "a": "يعطي README أمرًا واحدًا لـ Claude Code هو claude mcp add -s user openflowkit -- npx -y openflowkit mcp، مع إعدادات مشابهة لـ Codex وCursor وVS Code؛ ويتطلب خادم MCP نسخة Node 20.11 أو أحدث. ثم افتح «Connect agent» في التطبيق."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب OpenFlowKit المطوّرين وكتّاب التوثيق التقني الذين يريدون مخططات معمارية كنص ولوحة، مجانًا ودون حساب، ويستغنون عن الذكاء الاصطناعي أو يستخدمون مفتاحهم السحابي أو يوجّهون المساعد إلى Ollama.",
          "التحفظات: التطبيق المستضاف يحتاج اتصالًا للتحميل، ويرسل مساعد الذكاء الاصطناعي مخططاتك إلى المزوّد المختار ما لم تكن نقطة النهاية محلية، وتُرسل إحصاءات استخدام أساسية ما لم تُوقف، ولم يُعثر على كيان قانوني أو بيانات قانونية، والمشروع حديث، ولم يُختبر عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع المشروع](https://openflowkit.com) — الميزات والتموضع.",
          "[الأسئلة الشائعة](https://docs.openflowkit.com/faq/) — ما يغادر المتصفح وأين تُحفظ البيانات.",
          "[دليل التوليد بالذكاء الاصطناعي](https://docs.openflowkit.com/ai-generation/) — المزوّدون والمفاتيح ونقاط النهاية المحلية.",
          "[دليل الاستضافة الذاتية](https://docs.openflowkit.com/self-hosting/) — Docker والاستضافة الثابتة وإحصاءات الاستخدام.",
          "[مستودع GitHub](https://github.com/openflowkit/openflowkit) — README ورخصة MIT.",
          "[الإصدارات](https://github.com/openflowkit/openflowkit/releases) — سجل الإصدارات."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Next AI Draw.io](/ar/power-local-llm/next-ai-draw-io-review) — لوحة مخططات يرسمها الذكاء الاصطناعي مع MCP.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/openflowkit-review-hero-ko.webp",
    "title": "OpenFlowKit 리뷰: MCP, 저장소 맵, 선택형 AI를 갖춘 로컬 우선 다이어그램 캔버스",
    "seoTitle": "OpenFlowKit 리뷰: 로컬 우선 다이어그램, MCP, Ollama",
    "intro": "OpenFlowKit는 브라우저에서 실행되는 무료 MIT 라이선스 다이어그램 앱입니다. 다이어그램을 그리거나, 텍스트(Mermaid, D2, Structurizr 또는 자체 언어)로 작성하거나, GitHub 저장소를 지도로 만들거나, 에이전트가 MCP로 캔버스를 편집하게 할 수 있습니다. 프로젝트에 따르면 다이어그램은 브라우저에 머물고, 선택형 AI 어시스턴트는 Ollama 같은 로컬 제공업체를 포함해 고른 제공업체를 호출합니다. 이 리뷰는 라이선스, AI 옵션, 개인정보, 한계를 다룹니다.",
    "metaDescription": "OpenFlowKit는 브라우저용 무료 MIT 다이어그램 앱으로, MCP 서버, GitHub 저장소 맵, Ollama나 클라우드 키를 쓸 수 있는 선택형 AI 어시스턴트를 제공합니다. 라이선스와 개인정보를 확인했습니다.",
    "twitterDescription": "OpenFlowKit 리뷰: MCP 서버, 저장소 맵, Ollama나 클라우드 키로 쓰는 선택형 AI 어시스턴트를 갖춘 무료 MIT 다이어그램 캔버스. 출처 확인, 직접 테스트하지 않았습니다.",
    "audience": "다이어그램을 코드처럼 캔버스에서 다루고 에이전트나 AI의 도움도 받고 싶은 개발자와 기술 문서 작성자로, 무엇이 브라우저에 남고 무엇이 어디로 전송되며 어떤 라이선스인지 알아야 하는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openflowkit review",
    "targetKeywords": [
      "OpenFlowKit 리뷰",
      "OpenFlowKit MCP 서버",
      "OpenFlowKit Ollama",
      "OpenFlowKit 자체 호스팅",
      "OpenFlowKit GitHub 저장소 다이어그램"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenFlowKit는 브라우저에서 실행되고 Docker로 자체 호스팅도 가능한 무료 MIT 라이선스 다이어그램 앱이며, 프로젝트에 따르면 다이어그램은 서버가 아니라 브라우저에 저장됩니다.** 선택형 AI 어시스턴트는 내 키로 클라우드 제공업체를 쓰거나 Ollama 또는 OpenAI 호환 엔드포인트를 사용하고, MCP 서버로 Claude Code 같은 에이전트가 열려 있는 캔버스에 그릴 수 있습니다. 이 리뷰는 웹사이트, 문서, 저장소를 근거로 했으며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenFlowKit는 로컬 AI 모델을 쓸 수 있습니까?",
        "answer": "쓸 수 있습니다. 문서에 따르면 어시스턴트에서 Claude, OpenAI, Gemini, Groq, Mistral, Cerebras, NVIDIA, OpenRouter, Ollama 또는 LM Studio 같은 OpenAI 호환 엔드포인트를 내 키로 고를 수 있습니다. 요청은 브라우저에서 해당 제공업체로 가므로 엔드포인트가 로컬일 때만 로컬에 머뭅니다. 그리기, 코드 패널, 내보내기에는 AI가 필요 없습니다.",
        "bullets": [
          "MIT 라이선스로 무료이며 계정이 필요 없습니다.",
          "문서에 따르면 기본 사용 통계가 개발사 서버로 전송되며 설정에서 끌 수 있습니다.",
          "확인한 최신 릴리스: 2.2.0(2026년 11월 7일 공개)."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenFlowKit 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-openflowkit"
      },
      {
        "label": "에디션과 AI",
        "anchor": "ai-mcp-and-self-hosting"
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
            "text": "OpenFlowKit는 텍스트, Mermaid, GitHub 저장소를 다이어그램으로 바꾸고 에이전트가 MCP로 캔버스를 편집하게 하는, 브라우저용 무료 오픈소스 다이어그램 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "웹 앱을 열어 다이어그램을 그리거나 텍스트를 붙여 넣고 결과를 내보냅니다. 계정은 필요 없으며, AI 어시스턴트를 켜면 클라우드 제공업체의 내 키를 입력하거나 로컬 모델 서버를 지정합니다."
          }
        ],
        "items": [
          "계정이 필요 없는 무료 MIT 라이선스 웹 앱이며, 자체 호스팅본은 Docker 이미지나 아무 정적 호스트에서 실행됩니다.",
          "프로젝트에 따르면 문서는 브라우저(IndexedDB)에 저장되고 서버와 동기화되지 않습니다.",
          "선택형 AI 어시스턴트는 내 키로 사용합니다. 클라우드 제공업체, Ollama, OpenAI 호환 엔드포인트를 쓸 수 있고 요청은 브라우저에서 고른 제공업체로 갑니다.",
          "앱은 기본 사용 통계를 개발사의 공유 서버로 보내며, 문서에 따르면 설정에서 끌 수 있습니다.",
          "확인한 최신 릴리스: 2.2.0(2026년 11월 7일 공개), 확인한 최신 커밋도 같은 날입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenFlowKit 받기",
        "content": [
          "**OpenFlowKit는 브라우저에서 열거나 Docker로 자체 호스팅합니다.** README에 따르면 호스팅 앱은 설치가 필요 없고, 명령줄 도구와 MCP 서버는 npx로 실행되며 Node 20.11 이상이 필요합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[openflowkit.com](https://openflowkit.com)"
          },
          {
            "항목": "웹 앱",
            "링크": "[웹 앱](https://app.openflowkit.com)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/openflowkit/openflowkit/blob/main/LICENSE)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://docs.openflowkit.com)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/openflowkit/openflowkit)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/openflowkit/openflowkit/releases)"
          }
        ],
        "note": "README에 따르면 앱은 MIT 라이선스로 무료이며 자체 호스팅할 수 있습니다. 팀용 Pro 요금제가 계획되어 있고 앱 안에 대기자 명단이 있습니다. 가격은 표시되지 않습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "OpenFlowKit"
        ],
        "rows": [
          {
            "항목": "버전",
            "OpenFlowKit": "2.2.0"
          },
          {
            "항목": "공개일",
            "OpenFlowKit": "2026년 11월 7일"
          },
          {
            "항목": "최근 업데이트",
            "OpenFlowKit": "마지막 커밋 2026년 11월 7일"
          },
          {
            "항목": "라이선스",
            "OpenFlowKit": "MIT"
          },
          {
            "항목": "플랫폼",
            "OpenFlowKit": "웹 앱(WebGL 지원 브라우저), Docker 자체 호스팅, CLI와 MCP 서버는 npm"
          },
          {
            "항목": "가격",
            "OpenFlowKit": "무료, 팀용 Pro 요금제 계획"
          },
          {
            "항목": "개발자",
            "OpenFlowKit": "OpenFlowKit(라이선스상 저작권자: Varun)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openflowkit",
        "title": "OpenFlowKit로 할 수 있는 일",
        "content": [
          "**OpenFlowKit는 텍스트와 도형이 같은 다이어그램이 되는 캔버스입니다.** README에는 열 가지 다이어그램 유형(아키텍처, 시퀀스, 순서도, ERD, 상태, 클래스, 마인드맵, Git 그래프, 차트, 와이어프레임), 이를 위한 텍스트 언어, Mermaid, D2, Structurizr, Excalidraw 가져오기가 나와 있습니다.",
          "README에 따르면 저장소 맵은 브라우저에서 GitHub 저장소를 읽어 구성 요소를 그리고, 각 연결은 근거가 된 파일과 줄에 링크됩니다. 내보내기는 PNG, SVG, PDF, JSON과 GIF, MP4, WebM 같은 애니메이션 형식을 지원합니다.",
          "MCP 서버를 쓰면 Claude Code, Cursor, Codex 같은 에이전트가 열린 캔버스를 읽고, 그리고, 스타일을 바꿀 수 있으며, 명령줄 도구는 다이어그램 파일을 렌더링하고 검증해 CI에서도 쓸 수 있습니다."
        ]
      },
      "details": {
        "id": "ai-mcp-and-self-hosting",
        "title": "AI 어시스턴트, MCP 서버, 자체 호스팅",
        "content": [
          "**AI 어시스턴트는 내 키가 필요하고 요청은 브라우저에서 고른 제공업체로 갑니다. Ollama 같은 로컬 엔드포인트를 쓰면 요청이 내 네트워크에 머뭅니다.** 문서에 따르면 OpenFlowKit 계정도 중계 서버도 없습니다.",
          "PromptQuorum은 앱을 사용하지 않았고, Ollama와 함께 실행하지도, MCP 서버를 시험하지도 않았습니다."
        ],
        "columns": [
          "항목",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "항목": "AI 제공업체",
            "프로젝트의 설명": "Claude, OpenAI, Gemini, Groq, Mistral, Ollama 등"
          },
          {
            "항목": "로컬 모델",
            "프로젝트의 설명": "Ollama 또는 LM Studio 같은 OpenAI 호환 엔드포인트"
          },
          {
            "항목": "에이전트(MCP)",
            "프로젝트의 설명": "npx openflowkit mcp, Claude Code, Cursor, Codex, VS Code"
          },
          {
            "항목": "자체 호스팅",
            "프로젝트의 설명": "Docker 이미지 또는 아무 정적 호스트, 앱 서버 불필요"
          },
          {
            "항목": "오프라인 사용",
            "프로젝트의 설명": "호스팅 앱은 로딩에 연결 필요, 연결 없이 쓰려면 자체 호스팅"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트에 따르면 다이어그램은 브라우저에 머물고, 내가 선택할 때만 밖으로 나갑니다.** FAQ는 무엇이 어디로 전송되는지 나열합니다. AI 요청은 고른 제공업체로, 읽기 전용 공유 링크는 암호화된 사본을 개발사의 Worker로, 저장소 맵은 GitHub에서 읽어 옵니다."
        ],
        "items": [
          "문서는 브라우저의 IndexedDB에 저장됩니다. FAQ에 따르면 동기화되지 않고 사이트 데이터를 지우면 삭제되므로 백업하려면 JSON으로 내보내야 합니다.",
          "AI 키는 브라우저의 로컬 스토리지에 보관되며, 문서에 따르면 입력한 제공업체로만 전송됩니다.",
          "앱은 기본 사용 통계(어떤 기능을 얼마나 쓰는지)를 share.openflowkit.com으로 보냅니다. 문서에 따르면 설정에서 끌 수 있습니다.",
          "PromptQuorum은 웹사이트에서 개인정보 처리방침, 이용약관, 사업자 정보 페이지도 회사 주소도 찾지 못했으므로 개발사의 법인과 소재지는 알 수 없습니다. 라이선스에는 저작권자로 「Varun」만 적혀 있습니다.",
          "PromptQuorum은 네트워크 트래픽을 검사하지 않았고 공유 링크의 암호화도 검증하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenFlowKit와 대안 비교",
        "content": [
          "다음 다이어그램 및 문서 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "OpenFlowKit",
            "이럴 때 선택": "텍스트, 저장소 맵, MCP 서버를 갖춘 무료 MIT 캔버스를 원할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[Next AI Draw.io](/ko/power-local-llm/next-ai-draw-io-review)",
            "이럴 때 선택": "고른 제공업체로 편집 가능한 draw.io 캔버스에 AI가 그리게 하고 싶을 때",
            "가격": "무료, Apache-2.0"
          },
          {
            "도구": "[Docmost](/ko/power-local-llm/docmost-review)",
            "이럴 때 선택": "Draw.io, Excalidraw, Mermaid 다이어그램을 삽입할 수 있는 자체 호스팅 팀 위키를 원할 때",
            "가격": "무료 에디션, AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenFlowKit는 무료입니까?",
            "a": "예, README에 따르면 MIT 라이선스이며 무료로 쓰고 자체 호스팅할 수 있습니다. 팀용 Pro 요금제가 계획되어 있고 앱 안에 대기자 명단이 있으며, 가격은 표시되지 않습니다."
          },
          {
            "q": "OpenFlowKit는 오프라인에서 쓸 수 있습니까?",
            "a": "설치형 앱으로는 쓸 수 없습니다. 문서에 따르면 호스팅 앱은 service worker를 등록하지 않아 로딩에 연결이 필요하며, 페이지가 열린 뒤에는 그리기, 코드 패널, 내보내기가 페이지 안에서 동작합니다. AI, 공유 링크, 저장소 맵에는 네트워크가 필요하고, 인터넷 없이 쓰려면 자체 호스팅본을 사용합니다."
          },
          {
            "q": "OpenFlowKit는 로컬 모델을 쓸 수 있습니까?",
            "a": "문서에 따르면 가능합니다. 어시스턴트는 Ollama나 LM Studio 같은 OpenAI 호환 엔드포인트를 받으며, 자체 호스팅본은 선택형 프록시를 통해 내 서버만 접근할 수 있는 모델에도 연결할 수 있습니다. PromptQuorum은 시험하지 않았습니다."
          },
          {
            "q": "Claude Code 같은 에이전트는 어떻게 연결합니까?",
            "a": "README는 Claude Code용으로 claude mcp add -s user openflowkit -- npx -y openflowkit mcp 명령을 안내하며 Codex, Cursor, VS Code에도 비슷한 설정이 있습니다. MCP 서버에는 Node 20.11 이상이 필요합니다. 이후 앱에서 「Connect agent」를 엽니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "OpenFlowKit는 아키텍처 다이어그램을 텍스트와 캔버스로, 무료이고 계정 없이 다루고 싶은 개발자와 기술 문서 작성자에게 맞습니다. AI를 쓰지 않거나, 본인 클라우드 키를 쓰거나, 어시스턴트를 Ollama로 향하게 할 수 있습니다.",
          "유의할 점은 다음과 같습니다. 호스팅 앱은 로딩에 연결이 필요하고, 엔드포인트가 로컬이 아니면 AI 어시스턴트가 다이어그램을 고른 제공업체로 보내며, 끄지 않으면 기본 사용 통계가 전송되고, 법인 정보나 사업자 정보를 찾지 못했으며, 비교적 새로운 프로젝트이고, 직접 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[프로젝트 웹사이트](https://openflowkit.com) — 기능과 포지셔닝.",
          "[FAQ](https://docs.openflowkit.com/faq/) — 브라우저를 떠나는 데이터와 저장 위치.",
          "[AI 생성 가이드](https://docs.openflowkit.com/ai-generation/) — 제공업체, 키, 로컬 엔드포인트.",
          "[자체 호스팅 가이드](https://docs.openflowkit.com/self-hosting/) — Docker, 정적 호스팅, 사용 통계.",
          "[GitHub 저장소](https://github.com/openflowkit/openflowkit) — README와 MIT 라이선스.",
          "[릴리스](https://github.com/openflowkit/openflowkit/releases) — 버전 기록."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Next AI Draw.io 리뷰](/ko/power-local-llm/next-ai-draw-io-review) — MCP를 지원하는, AI가 그리는 다이어그램 캔버스.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
