// AIPOCH Open-Science Review: research workbench with local model presets
// Slug: aipoch-open-science-review
// Facts read 2026-12-23 from aipoch.com/open-science (home, download, privacy policy, terms of service), the GitHub repo and API (aipoch/open-science: Apache-2.0,
// v1.4.7 released 2026-12-22, last commit 2026-12-23), the README, the v1.3.5 and v1.4.7 release notes, docs/security.md and the Ollama/LM Studio/llama.cpp/vLLM preset source. Not hands-on tested, no network capture.
// Stale-project warning is OFF (last commit 2026-12-23). Different project from open-science-desktop (ai4s-research/open-science).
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
    "heroImage": "/images/aipoch-open-science-review-hero-en.webp",
    "title": "AIPOCH Open-Science Review: Research Workbench with Local Models",
    "seoTitle": "AIPOCH Open-Science Review: Research App, Local Models",
    "intro": "AIPOCH Open-Science is an open-source desktop app for research projects: an agent reads your files, runs Python and R, searches literature and records how each result was produced. You choose the model, including local models through Ollama or LM Studio. This review covers installation, local model support, what leaves your computer and what to compare.",
    "metaDescription": "AIPOCH Open-Science is an Apache-2.0 research workbench for macOS, Windows and Linux: Python and R notebooks, .science packages and local model presets.",
    "twitterDescription": "AIPOCH Open-Science review: research workbench with Python and R, provenance records and local model presets. Sources checked, not hands-on tested.",
    "audience": "Researchers and data-heavy students who want an agent that keeps a record of its work and who can connect a model provider or a local model server.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aipoch open-science review",
    "targetKeywords": [
      "aipoch open-science review",
      "aipoch open science",
      "ai research workbench",
      "open source research agent",
      "local ai research assistant"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AIPOCH Open-Science is an open-source desktop workbench where an agent runs research tasks in Python and R and records the evidence behind each result.** According to the project, project data stays on your computer, and you can use a local model server such as Ollama, but model requests go to whichever provider you choose. This review is based on the website, README and release notes, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can AIPOCH Open-Science use a local model?",
        "answer": "Yes, according to the release notes: version 1.3.5 added presets for Ollama, LM Studio, llama.cpp and vLLM, with local model discovery.",
        "bullets": [
          "Apache-2.0 and free; model providers and compute services may charge separately.",
          "Installers for macOS, Windows and Linux, plus Homebrew, WinGet and an npm command-line version.",
          "Model requests, web searches and connectors send data to the services you select."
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
        "label": "Get AIPOCH Open-Science",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-aipoch-open-science"
      },
      {
        "label": "Local Models",
        "anchor": "local-models"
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
            "text": "AIPOCH Open-Science is an open-source research workbench that runs agent tasks, Python and R notebooks and literature searches, and records how each result was made."
          },
          {
            "type": "plain-terms",
            "text": "You describe a research task, the agent works in a project on your computer, and each figure or table can be traced back to its code and inputs."
          }
        ],
        "items": [
          "Exports a .science package or a narrated Research Film so others can inspect the recorded steps.",
          "Connects to cloud providers, a custom gateway or local model servers; the model is your choice.",
          "Version 1.4.7 was released on 22 December 2026.",
          "Desktop installers exist for macOS, Windows and Linux; a terminal is optional.",
          "AIPOCH publishes its own benchmark results; PromptQuorum did not rerun them."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get AIPOCH Open-Science",
        "content": [
          "**Download the installer for your system from the official page, then connect a model provider in the first-run wizard.** On macOS, `brew install --cask open-science` also works; on Windows, `winget install --id AIPOCH.Open-Science --exact --source winget` (README)."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[aipoch.com/open-science](https://aipoch.com/open-science)"
          },
          {
            "Item": "Download page",
            "Link": "[Download Open-Science](https://aipoch.com/open-science/download)"
          },
          {
            "Item": "Source code",
            "Link": "[aipoch/open-science on GitHub](https://github.com/aipoch/open-science)"
          },
          {
            "Item": "Windows",
            "Link": "[Microsoft Store listing](https://apps.microsoft.com/detail/XP99DM5G64X10X)"
          },
          {
            "Item": "Documentation",
            "Link": "[AIPOCH docs](https://aipoch.com/docs/)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[AIPOCH privacy policy](https://aipoch.com/privacy-policy)"
          },
          {
            "Item": "Terms",
            "Link": "[AIPOCH terms of service](https://aipoch.com/terms-of-service)"
          }
        ],
        "note": "Linux ships as AppImage and .deb for x64 and ARM64; macOS needs version 12 or later. A command-line and browser version installs with npm and Node.js 22.13.0 or later. The privacy policy covers aipoch.com and related AIPOCH services; PromptQuorum did not check which parts apply to the desktop app."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "AIPOCH Open-Science"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "AIPOCH Open-Science": "1.4.7"
          },
          {
            "Attribute": "Last updated",
            "AIPOCH Open-Science": "23 December 2026"
          },
          {
            "Attribute": "License",
            "AIPOCH Open-Science": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "AIPOCH Open-Science": "macOS 12+, Windows 10/11 x64, Linux x64 and ARM64"
          },
          {
            "Attribute": "Hardware",
            "AIPOCH Open-Science": "Not stated; depends on the model you connect"
          },
          {
            "Attribute": "Models",
            "AIPOCH Open-Science": "Cloud providers, custom gateway, local presets"
          },
          {
            "Attribute": "Price",
            "AIPOCH Open-Science": "Free; provider and compute costs separate"
          },
          {
            "Attribute": "Company",
            "AIPOCH Open-Science": "AIPOCH PTE. LTD.; terms cite Singapore law"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aipoch-open-science",
        "title": "What AIPOCH Open-Science Does",
        "content": [
          "**AIPOCH Open-Science combines a research agent, Python and R notebooks and a record of every step in one desktop app.** You create a project, describe the goal and attach files; the agent reads them, runs code in a Notebook and shows each result with a Provenance view of its inputs, code and execution history.",
          "The README lists literature review (Zotero import, PubMed search), data analysis, tracing results and handing them off as a `.science` package. A package opens read-only on another installation, where the recipient sets up their own model provider. Research Film turns a finished conversation into a narrated HTML or MP4 presentation.",
          "It is a different project from [Open Science Desktop](/power-local-llm/open-science-desktop-review), which has another maintainer and is listed separately."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Local Models and Connections",
        "content": [
          "**Version 1.3.5 added local model presets for Ollama, LM Studio, llama.cpp and vLLM, with local model discovery.** The release notes say these presets keep traffic on the machine or network you point them at.",
          "The website also lists built-in providers, a compatible custom gateway and eligible Claude, Codex or xAI subscriptions."
        ],
        "columns": [
          "Option",
          "Where requests go"
        ],
        "rows": [
          {
            "Option": "Ollama, LM Studio, llama.cpp, vLLM",
            "Where requests go": "Your machine or network"
          },
          {
            "Option": "Cloud gateway presets",
            "Where requests go": "The gateway provider"
          },
          {
            "Option": "Built-in cloud providers",
            "Where requests go": "The provider you select"
          },
          {
            "Option": "Claude, Codex or xAI subscription",
            "Where requests go": "The subscription provider"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the project, research data, settings and provenance records stay on your computer and logs are not uploaded automatically, but data leaves the machine wherever you connect an external service.** PromptQuorum did not inspect network traffic."
        ],
        "items": [
          "Model requests send the prompt and necessary context to the selected provider; web searches and remote connectors send their displayed parameters to external services (README).",
          "The app can also contact update servers, skill marketplace catalogs and runtime or model download services (README).",
          "Approval modes range from asking for approval to Full access, which automatically allows edits, commands, network and connectors; the README advises the narrowest profile that fits the task.",
          "The project notes that approving an action does not make its content safe: untrusted documents and tool output can try to redirect an agent (security notes).",
          "AIPOCH reports benchmark scores from its own runs with different models and metrics; PromptQuorum has not reproduced them."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AIPOCH Open-Science vs. Alternatives",
        "content": [
          "These cover parts of the same ground."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "AIPOCH Open-Science",
            "Pick it when": "You want an agent that records code, inputs and evidence per result",
            "Price": "Free"
          },
          {
            "Tool": "[Open Science Desktop](/power-local-llm/open-science-desktop-review)",
            "Pick it when": "You want a separate desktop research workbench with its own agent runtime",
            "Price": "Free"
          },
          {
            "Tool": "[Local Deep Research](/power-local-llm/local-deep-research-review)",
            "Pick it when": "You mainly want cited multi-step research reports",
            "Price": "Free"
          },
          {
            "Tool": "[GPT Researcher](/power-local-llm/gpt-researcher-review)",
            "Pick it when": "You want an agent that writes cited research reports",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is AIPOCH Open-Science free?",
            "a": "The software is free under Apache-2.0 with no seat license, according to the website; external models, scientific services and compute providers may charge separately."
          },
          {
            "q": "Does it need an internet connection?",
            "a": "Local model presets point the agent at a server on your own machine or network, but web search, connectors, updates and cloud providers need a connection."
          },
          {
            "q": "Can I share a result with someone who has no model account?",
            "a": "Yes. A `.science` package opens as a read-only record without signing in to a model provider; continuing the work needs a writable fork and your own provider."
          },
          {
            "q": "Does it have a command line?",
            "a": "Yes. A standalone CLI and local web interface install with npm, and external agents can connect through MCP servers."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "AIPOCH Open-Science suits researchers who want an agent that works in notebooks and leaves a traceable record, and who are fine choosing and paying for their own model or running one locally.",
          "The reservations: no hardware requirement is stated, data leaves the computer once you use cloud models or connectors, Full access mode is powerful, and the benchmark scores are AIPOCH's own."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/aipoch/open-science) — features, install options, data flow and benchmarks.",
          "[AIPOCH Open-Science website](https://aipoch.com/open-science) — product overview, license and model options.",
          "[Download page](https://aipoch.com/open-science/download) — installers per platform.",
          "[Release 1.4.7](https://github.com/aipoch/open-science/releases/tag/v1.4.7) — version and date.",
          "[Release 1.3.5](https://github.com/aipoch/open-science/releases/tag/v1.3.5) — local model presets and data-flow note.",
          "[Security model](https://github.com/aipoch/open-science/blob/main/docs/security.md) — data flows and approvals.",
          "[Privacy policy](https://aipoch.com/privacy-policy) and [terms of service](https://aipoch.com/terms-of-service) — company and governing law."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Open Science Desktop Review](/power-local-llm/open-science-desktop-review) — another desktop research workbench.",
          "[Local Deep Research Review](/power-local-llm/local-deep-research-review) — self-hosted cited research.",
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
    "heroImage": "/images/aipoch-open-science-review-hero-de.webp",
    "title": "AIPOCH Open-Science im Test: Forschungsumgebung mit lokalen Modellen",
    "seoTitle": "AIPOCH Open-Science Test: Forschung mit lokalen Modellen",
    "intro": "AIPOCH Open-Science ist eine Open-Source-Desktop-App für Forschungsprojekte: Ein Agent liest Ihre Dateien, führt Python und R aus, recherchiert Literatur und dokumentiert, wie jedes Ergebnis entstanden ist. Das Modell wählen Sie selbst, auch lokale Modelle über Ollama oder LM Studio. Der Test zeigt Installation, lokale Modelle, Datenabfluss und Alternativen.",
    "metaDescription": "AIPOCH Open-Science ist eine Apache-2.0-Forschungsumgebung für macOS, Windows und Linux: Python- und R-Notebooks, .science-Pakete, lokale Modelle.",
    "twitterDescription": "AIPOCH Open-Science im Test: Forschungsumgebung mit Python, R, Herkunftsnachweisen und lokalen Modell-Presets. Quellen geprüft, nicht selbst getestet.",
    "audience": "Forschende und datenintensive Studierende, die einen Agenten mit nachvollziehbarer Arbeitsdokumentation wollen und einen Modellanbieter oder lokalen Modellserver anbinden können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aipoch open-science review",
    "targetKeywords": [
      "aipoch open-science test",
      "aipoch open science",
      "ki forschungsumgebung",
      "open source forschungsagent",
      "lokale ki forschungsassistent"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AIPOCH Open-Science ist eine quelloffene Desktop-Umgebung, in der ein Agent Forschungsaufgaben in Python und R ausführt und die Belege für jedes Ergebnis festhält.** Laut Projekt bleiben Projektdaten auf Ihrem Rechner, und ein lokaler Modellserver wie Ollama ist möglich; Modellanfragen gehen aber an den Anbieter, den Sie wählen. Dieser Test stützt sich auf Website, README und Release Notes, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann AIPOCH Open-Science ein lokales Modell nutzen?",
        "answer": "Ja, laut Release Notes: Version 1.3.5 brachte Presets für Ollama, LM Studio, llama.cpp und vLLM samt Erkennung lokaler Modelle.",
        "bullets": [
          "Apache-2.0 und kostenlos; Modellanbieter und Rechendienste können gesondert Kosten verursachen.",
          "Installer für macOS, Windows und Linux sowie Homebrew, WinGet und eine npm-Kommandozeilenversion.",
          "Modellanfragen, Websuchen und Konnektoren senden Daten an die Dienste, die Sie auswählen."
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
        "label": "AIPOCH Open-Science holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-aipoch-open-science"
      },
      {
        "label": "Lokale Modelle",
        "anchor": "local-models"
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
            "text": "AIPOCH Open-Science ist eine Open-Source-Forschungsumgebung, die Agentenaufgaben, Python- und R-Notebooks sowie Literaturrecherchen ausführt und festhält, wie jedes Ergebnis entstanden ist."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben eine Forschungsaufgabe, der Agent arbeitet in einem Projekt auf Ihrem Rechner, und jede Abbildung oder Tabelle lässt sich auf Code und Eingaben zurückführen."
          }
        ],
        "items": [
          "Exportiert ein .science-Paket oder einen vertonten Research Film, damit andere die aufgezeichneten Schritte prüfen können.",
          "Verbindet sich mit Cloud-Anbietern, einem eigenen Gateway oder lokalen Modellservern; das Modell wählen Sie.",
          "Version 1.4.7 erschien am 22. Dezember 2026.",
          "Desktop-Installer gibt es für macOS, Windows und Linux; ein Terminal ist optional.",
          "AIPOCH veröffentlicht eigene Benchmark-Ergebnisse; PromptQuorum hat sie nicht nachgemessen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AIPOCH Open-Science herunterladen",
        "content": [
          "**Laden Sie den Installer für Ihr System von der offiziellen Seite und verbinden Sie im Einrichtungsassistenten einen Modellanbieter.** Auf macOS geht auch `brew install --cask open-science`, auf Windows `winget install --id AIPOCH.Open-Science --exact --source winget` (README)."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[aipoch.com/open-science](https://aipoch.com/open-science)"
          },
          {
            "Angebot": "Download-Seite",
            "Link": "[Open-Science herunterladen](https://aipoch.com/open-science/download)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[aipoch/open-science auf GitHub](https://github.com/aipoch/open-science)"
          },
          {
            "Angebot": "Windows",
            "Link": "[Eintrag im Microsoft Store](https://apps.microsoft.com/detail/XP99DM5G64X10X)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[AIPOCH-Dokumentation](https://aipoch.com/docs/)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[AIPOCH-Datenschutzerklärung](https://aipoch.com/privacy-policy)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[AIPOCH-Nutzungsbedingungen](https://aipoch.com/terms-of-service)"
          }
        ],
        "note": "Unter Linux gibt es AppImage und .deb für x64 und ARM64; macOS ab Version 12. Eine Kommandozeilen- und Browserversion lässt sich mit npm und Node.js 22.13.0 oder neuer installieren. Die Datenschutzerklärung gilt für aipoch.com und zugehörige AIPOCH-Dienste; PromptQuorum hat nicht geprüft, welche Teile für die Desktop-App gelten."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "AIPOCH Open-Science"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "AIPOCH Open-Science": "1.4.7"
          },
          {
            "Merkmal": "Letztes Update",
            "AIPOCH Open-Science": "23. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "AIPOCH Open-Science": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "AIPOCH Open-Science": "macOS 12+, Windows 10/11 x64, Linux x64 und ARM64"
          },
          {
            "Merkmal": "Hardware",
            "AIPOCH Open-Science": "Nicht angegeben; hängt vom angebundenen Modell ab"
          },
          {
            "Merkmal": "Modelle",
            "AIPOCH Open-Science": "Cloud-Anbieter, eigenes Gateway, lokale Presets"
          },
          {
            "Merkmal": "Preis",
            "AIPOCH Open-Science": "Kostenlos; Anbieter- und Rechenkosten separat"
          },
          {
            "Merkmal": "Firma",
            "AIPOCH Open-Science": "AIPOCH PTE. LTD.; Bedingungen nennen Recht Singapurs"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aipoch-open-science",
        "title": "Was AIPOCH Open-Science macht",
        "content": [
          "**AIPOCH Open-Science vereint einen Forschungsagenten, Python- und R-Notebooks und die Aufzeichnung jedes Schritts in einer Desktop-App.** Sie legen ein Projekt an, beschreiben das Ziel und hängen Dateien an; der Agent liest sie, führt Code in einem Notebook aus und zeigt jedes Ergebnis mit einer Provenance-Ansicht zu Eingaben, Code und Ausführungsverlauf.",
          "Das README nennt Literaturrecherche (Zotero-Import, PubMed-Suche), Datenanalyse, Rückverfolgung von Ergebnissen und die Weitergabe als `.science`-Paket. Ein Paket öffnet sich auf einer anderen Installation schreibgeschützt; dort richtet der Empfänger seinen eigenen Modellanbieter ein. Research Film macht aus einer abgeschlossenen Unterhaltung eine vertonte HTML- oder MP4-Präsentation.",
          "Es ist ein anderes Projekt als [Open Science Desktop](/de/power-local-llm/open-science-desktop-review), das einen anderen Maintainer hat und separat aufgeführt ist."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Lokale Modelle und Anbindungen",
        "content": [
          "**Version 1.3.5 brachte lokale Modell-Presets für Ollama, LM Studio, llama.cpp und vLLM samt Erkennung lokaler Modelle.** Laut Release Notes halten diese Presets den Datenverkehr auf dem Rechner oder Netzwerk, auf das Sie sie richten.",
          "Die Website nennt außerdem integrierte Anbieter, ein kompatibles eigenes Gateway und passende Claude-, Codex- oder xAI-Abos."
        ],
        "columns": [
          "Option",
          "Wohin die Anfragen gehen"
        ],
        "rows": [
          {
            "Option": "Ollama, LM Studio, llama.cpp, vLLM",
            "Wohin die Anfragen gehen": "Ihr Rechner oder Netzwerk"
          },
          {
            "Option": "Cloud-Gateway-Presets",
            "Wohin die Anfragen gehen": "Der Gateway-Anbieter"
          },
          {
            "Option": "Integrierte Cloud-Anbieter",
            "Wohin die Anfragen gehen": "Der gewählte Anbieter"
          },
          {
            "Option": "Claude-, Codex- oder xAI-Abo",
            "Wohin die Anfragen gehen": "Der Abo-Anbieter"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projekt bleiben Forschungsdaten, Einstellungen und Herkunftsnachweise auf Ihrem Rechner und Logs werden nicht automatisch hochgeladen, doch Daten verlassen den Rechner, sobald Sie einen externen Dienst anbinden.** PromptQuorum hat den Netzwerkverkehr nicht geprüft."
        ],
        "items": [
          "Modellanfragen senden den Prompt und den nötigen Kontext an den gewählten Anbieter; Websuchen und Remote-Konnektoren senden ihre angezeigten Parameter an externe Dienste (README).",
          "Die App kann zudem Update-Server, Kataloge des Skill-Marktplatzes und Dienste für Laufzeit- oder Modell-Downloads kontaktieren (README).",
          "Die Freigabemodi reichen von Nachfrage bei jeder Aktion bis zu Full access, das Änderungen, Befehle, Netzwerk und Konnektoren automatisch erlaubt; das README rät zum engsten passenden Profil.",
          "Das Projekt weist darauf hin, dass eine Freigabe den Inhalt nicht sicher macht: nicht vertrauenswürdige Dokumente und Tool-Ausgaben können einen Agenten umlenken (Sicherheitshinweise).",
          "AIPOCH nennt Benchmark-Werte aus eigenen Läufen mit unterschiedlichen Modellen und Metriken; PromptQuorum hat sie nicht reproduziert."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AIPOCH Open-Science im Vergleich mit Alternativen",
        "content": [
          "Diese Werkzeuge decken Teile desselben Feldes ab."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "AIPOCH Open-Science",
            "Sinnvoll, wenn": "Sie wollen einen Agenten, der Code, Eingaben und Belege je Ergebnis festhält",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Open Science Desktop](/de/power-local-llm/open-science-desktop-review)",
            "Sinnvoll, wenn": "Sie wollen eine andere Desktop-Forschungsumgebung mit eigener Agenten-Laufzeit",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Local Deep Research](/de/power-local-llm/local-deep-research-review)",
            "Sinnvoll, wenn": "Sie wollen vor allem belegte, mehrstufige Recherche-Berichte",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[GPT Researcher](/de/power-local-llm/gpt-researcher-review)",
            "Sinnvoll, wenn": "Sie wollen einen Agenten für belegte Recherche-Berichte",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist AIPOCH Open-Science kostenlos?",
            "a": "Laut Website ist die Software unter Apache-2.0 ohne Sitzplatzlizenz kostenlos; externe Modelle, wissenschaftliche Dienste und Rechenanbieter können gesondert berechnen."
          },
          {
            "q": "Braucht es eine Internetverbindung?",
            "a": "Lokale Modell-Presets richten den Agenten auf einen Server in Ihrem Rechner oder Netzwerk, doch Websuche, Konnektoren, Updates und Cloud-Anbieter brauchen eine Verbindung."
          },
          {
            "q": "Kann ich ein Ergebnis mit jemandem ohne Modellkonto teilen?",
            "a": "Ja. Ein `.science`-Paket öffnet sich als schreibgeschützte Aufzeichnung ohne Anmeldung bei einem Modellanbieter; zum Weiterarbeiten braucht es einen beschreibbaren Fork und einen eigenen Anbieter."
          },
          {
            "q": "Gibt es eine Kommandozeile?",
            "a": "Ja. Eine eigenständige CLI mit lokaler Weboberfläche lässt sich mit npm installieren, und externe Agenten können sich über MCP-Server verbinden."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "AIPOCH Open-Science passt zu Forschenden, die einen Agenten in Notebooks arbeiten lassen und eine nachvollziehbare Aufzeichnung wollen und die ihr Modell selbst wählen und bezahlen oder lokal betreiben.",
          "Die Vorbehalte: Es ist keine Hardware-Anforderung angegeben, Daten verlassen den Rechner, sobald Sie Cloud-Modelle oder Konnektoren nutzen, der Full-access-Modus ist mächtig, und die Benchmark-Werte stammen von AIPOCH selbst."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-README](https://github.com/aipoch/open-science) — Funktionen, Installationswege, Datenfluss und Benchmarks.",
          "[Website von AIPOCH Open-Science](https://aipoch.com/open-science) — Produktüberblick, Lizenz und Modelloptionen.",
          "[Download-Seite](https://aipoch.com/open-science/download) — Installer je Plattform.",
          "[Release 1.4.7](https://github.com/aipoch/open-science/releases/tag/v1.4.7) — Version und Datum.",
          "[Release 1.3.5](https://github.com/aipoch/open-science/releases/tag/v1.3.5) — lokale Modell-Presets und Hinweis zum Datenfluss.",
          "[Sicherheitsmodell](https://github.com/aipoch/open-science/blob/main/docs/security.md) — Datenflüsse und Freigaben.",
          "[Datenschutzerklärung](https://aipoch.com/privacy-policy) und [Nutzungsbedingungen](https://aipoch.com/terms-of-service) — Firma und anwendbares Recht."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Test: Open Science Desktop](/de/power-local-llm/open-science-desktop-review) — eine weitere Desktop-Forschungsumgebung.",
          "[Test: Local Deep Research](/de/power-local-llm/local-deep-research-review) — selbst gehostete, belegte Recherche.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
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
    "heroImage": "/images/aipoch-open-science-review-hero-es.webp",
    "title": "AIPOCH Open-Science: análisis de este banco de trabajo con modelos locales",
    "seoTitle": "AIPOCH Open-Science: análisis de su banco de trabajo",
    "intro": "AIPOCH Open-Science es una app de escritorio de código abierto para proyectos de investigación: un agente lee tus archivos, ejecuta Python y R, busca bibliografía y registra cómo se obtuvo cada resultado. Tú eliges el modelo, también locales mediante Ollama o LM Studio. Este análisis cubre instalación, modelos locales, qué sale de tu equipo y con qué compararlo.",
    "metaDescription": "AIPOCH Open-Science es un banco de trabajo Apache-2.0 para macOS, Windows y Linux: cuadernos de Python y R, paquetes .science y modelos locales.",
    "twitterDescription": "Análisis de AIPOCH Open-Science: banco de trabajo con Python y R, registros de procedencia y modelos locales. Fuentes revisadas, sin pruebas propias.",
    "audience": "Investigadores y estudiantes con muchos datos que quieren un agente que deje registro de su trabajo y pueden conectar un proveedor de modelos o un servidor de modelos local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aipoch open-science review",
    "targetKeywords": [
      "aipoch open-science análisis",
      "aipoch open science",
      "banco de trabajo de investigación con ia",
      "agente de investigación de código abierto",
      "asistente de investigación con ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AIPOCH Open-Science es un banco de trabajo de escritorio de código abierto en el que un agente ejecuta tareas de investigación en Python y R y registra la evidencia de cada resultado.** Según el proyecto, guarda los datos del proyecto en tu equipo y puede usar un servidor de modelos local como Ollama, pero las solicitudes al modelo van al proveedor que elijas. Este análisis se basa en la web, el README y las notas de versión, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede AIPOCH Open-Science usar un modelo local?",
        "answer": "Sí, según las notas de versión: la 1.3.5 añadió preajustes para Ollama, LM Studio, llama.cpp y vLLM, con detección de modelos locales.",
        "bullets": [
          "Apache-2.0 y gratis; los proveedores de modelos y de cómputo pueden cobrar aparte.",
          "Instaladores para macOS, Windows y Linux, además de Homebrew, WinGet y una versión de línea de comandos con npm.",
          "Las solicitudes a modelos, las búsquedas web y los conectores envían datos a los servicios que elijas."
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
        "label": "Obtener AIPOCH Open-Science",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-aipoch-open-science"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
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
            "text": "AIPOCH Open-Science es un banco de trabajo de investigación de código abierto que ejecuta tareas de agente, cuadernos de Python y R y búsquedas bibliográficas, y registra cómo se obtuvo cada resultado."
          },
          {
            "type": "plain-terms",
            "text": "Describes una tarea de investigación, el agente trabaja en un proyecto de tu equipo y cada figura o tabla se puede rastrear hasta su código y sus datos de entrada."
          }
        ],
        "items": [
          "Exporta un paquete .science o una Research Film narrada para que otros inspeccionen los pasos registrados.",
          "Se conecta a proveedores en la nube, a una pasarela propia o a servidores de modelos locales; el modelo lo eliges tú.",
          "La versión 1.4.7 se publicó el 22 de diciembre de 2026.",
          "Hay instaladores para macOS, Windows y Linux; el terminal es opcional.",
          "AIPOCH publica sus propios resultados de benchmarks; PromptQuorum no los repitió."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener AIPOCH Open-Science",
        "content": [
          "**Descarga el instalador para tu sistema desde la página oficial y conecta un proveedor de modelos en el asistente de primer inicio.** En macOS también sirve `brew install --cask open-science`; en Windows, `winget install --id AIPOCH.Open-Science --exact --source winget` (README)."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[aipoch.com/open-science](https://aipoch.com/open-science)"
          },
          {
            "Elemento": "Página de descarga",
            "Enlace": "[Descargar Open-Science](https://aipoch.com/open-science/download)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[aipoch/open-science en GitHub](https://github.com/aipoch/open-science)"
          },
          {
            "Elemento": "Windows",
            "Enlace": "[Ficha de Microsoft Store](https://apps.microsoft.com/detail/XP99DM5G64X10X)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de AIPOCH](https://aipoch.com/docs/)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de AIPOCH](https://aipoch.com/privacy-policy)"
          },
          {
            "Elemento": "Términos",
            "Enlace": "[Términos de servicio de AIPOCH](https://aipoch.com/terms-of-service)"
          }
        ],
        "note": "En Linux se ofrece AppImage y .deb para x64 y ARM64; macOS requiere la versión 12 o posterior. Una versión de línea de comandos y navegador se instala con npm y Node.js 22.13.0 o posterior. La política de privacidad cubre aipoch.com y servicios relacionados de AIPOCH; PromptQuorum no comprobó qué partes se aplican a la app de escritorio."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "AIPOCH Open-Science"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "AIPOCH Open-Science": "1.4.7"
          },
          {
            "Atributo": "Última actualización",
            "AIPOCH Open-Science": "23 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "AIPOCH Open-Science": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "AIPOCH Open-Science": "macOS 12+, Windows 10/11 x64, Linux x64 y ARM64"
          },
          {
            "Atributo": "Hardware",
            "AIPOCH Open-Science": "No indicado; depende del modelo que conectes"
          },
          {
            "Atributo": "Modelos",
            "AIPOCH Open-Science": "Proveedores en la nube, pasarela propia, preajustes locales"
          },
          {
            "Atributo": "Precio",
            "AIPOCH Open-Science": "Gratis; costes de proveedor y cómputo aparte"
          },
          {
            "Atributo": "Empresa",
            "AIPOCH Open-Science": "AIPOCH PTE. LTD.; los términos citan la ley de Singapur"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aipoch-open-science",
        "title": "Qué hace AIPOCH Open-Science",
        "content": [
          "**AIPOCH Open-Science reúne en una app de escritorio un agente de investigación, cuadernos de Python y R y el registro de cada paso.** Creas un proyecto, describes el objetivo y adjuntas archivos; el agente los lee, ejecuta código en un Notebook y muestra cada resultado con una vista de Provenance de sus entradas, su código y su historial de ejecución.",
          "El README menciona revisión bibliográfica (importación desde Zotero, búsqueda en PubMed), análisis de datos, trazabilidad de resultados y su entrega como paquete `.science`. Un paquete se abre en modo de solo lectura en otra instalación, donde el destinatario configura su propio proveedor de modelos. Research Film convierte una conversación terminada en una presentación narrada en HTML o MP4.",
          "Es un proyecto distinto de [Open Science Desktop](/es/power-local-llm/open-science-desktop-review), que tiene otro mantenedor y figura por separado."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Modelos locales y conexiones",
        "content": [
          "**La versión 1.3.5 añadió preajustes de modelos locales para Ollama, LM Studio, llama.cpp y vLLM, con detección de modelos locales.** Según las notas de versión, estos preajustes mantienen el tráfico en el equipo o la red a la que los apuntes.",
          "La web también menciona proveedores integrados, una pasarela personalizada compatible y suscripciones elegibles de Claude, Codex o xAI."
        ],
        "columns": [
          "Opción",
          "Adónde van las solicitudes"
        ],
        "rows": [
          {
            "Opción": "Ollama, LM Studio, llama.cpp, vLLM",
            "Adónde van las solicitudes": "Tu equipo o tu red"
          },
          {
            "Opción": "Preajustes de pasarela en la nube",
            "Adónde van las solicitudes": "El proveedor de la pasarela"
          },
          {
            "Opción": "Proveedores integrados en la nube",
            "Adónde van las solicitudes": "El proveedor que elijas"
          },
          {
            "Opción": "Suscripción de Claude, Codex o xAI",
            "Adónde van las solicitudes": "El proveedor de la suscripción"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proyecto, los datos de investigación, los ajustes y los registros de procedencia permanecen en tu equipo y los logs no se suben automáticamente, pero los datos salen del equipo cuando conectas un servicio externo.** PromptQuorum no inspeccionó el tráfico de red."
        ],
        "items": [
          "Las solicitudes a modelos envían el prompt y el contexto necesario al proveedor elegido; las búsquedas web y los conectores remotos envían los parámetros mostrados a servicios externos (README).",
          "La app también puede contactar servidores de actualización, catálogos del mercado de skills y servicios de descarga de entornos o modelos (README).",
          "Los modos de aprobación van desde pedir aprobación hasta Full access, que permite automáticamente ediciones, comandos, red y conectores; el README recomienda el perfil más estricto que sirva para la tarea.",
          "El proyecto señala que aprobar una acción no hace seguro su contenido: documentos no fiables y salidas de herramientas pueden intentar redirigir a un agente (notas de seguridad).",
          "AIPOCH informa de puntuaciones de benchmarks de sus propias ejecuciones con distintos modelos y métricas; PromptQuorum no las ha reproducido."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AIPOCH Open-Science frente a las alternativas",
        "content": [
          "Estas opciones cubren parte del mismo terreno."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "AIPOCH Open-Science",
            "Elígela si": "Quieres un agente que registre código, entradas y evidencia por resultado",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Open Science Desktop](/es/power-local-llm/open-science-desktop-review)",
            "Elígela si": "Quieres otro banco de trabajo de escritorio con su propio entorno de agente",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Local Deep Research](/es/power-local-llm/local-deep-research-review)",
            "Elígela si": "Sobre todo quieres informes de investigación multipaso con citas",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[GPT Researcher](/es/power-local-llm/gpt-researcher-review)",
            "Elígela si": "Quieres un agente que escriba informes de investigación con citas",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿AIPOCH Open-Science es gratis?",
            "a": "Según la web, el software es gratuito con Apache-2.0 y sin licencia por usuario; los modelos externos, los servicios científicos y los proveedores de cómputo pueden cobrar aparte."
          },
          {
            "q": "¿Necesita conexión a internet?",
            "a": "Los preajustes locales apuntan el agente a un servidor de tu equipo o red, pero la búsqueda web, los conectores, las actualizaciones y los proveedores en la nube necesitan conexión."
          },
          {
            "q": "¿Puedo compartir un resultado con alguien sin cuenta de modelo?",
            "a": "Sí. Un paquete `.science` se abre como registro de solo lectura sin iniciar sesión en un proveedor de modelos; para seguir trabajando hace falta una copia editable y un proveedor propio."
          },
          {
            "q": "¿Tiene línea de comandos?",
            "a": "Sí. Una CLI independiente con interfaz web local se instala con npm, y los agentes externos pueden conectarse mediante servidores MCP."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "AIPOCH Open-Science encaja con investigadores que quieren un agente que trabaje en cuadernos y deje un registro trazable, y que eligen y pagan su propio modelo o lo ejecutan en local.",
          "Las reservas: no se indica un requisito de hardware, los datos salen del equipo si usas modelos en la nube o conectores, el modo Full access es potente y las puntuaciones de benchmarks son del propio AIPOCH."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README en GitHub](https://github.com/aipoch/open-science) — funciones, opciones de instalación, flujo de datos y benchmarks.",
          "[Sitio web de AIPOCH Open-Science](https://aipoch.com/open-science) — resumen del producto, licencia y opciones de modelos.",
          "[Página de descarga](https://aipoch.com/open-science/download) — instaladores por plataforma.",
          "[Versión 1.4.7](https://github.com/aipoch/open-science/releases/tag/v1.4.7) — versión y fecha.",
          "[Versión 1.3.5](https://github.com/aipoch/open-science/releases/tag/v1.3.5) — preajustes locales y nota sobre el flujo de datos.",
          "[Modelo de seguridad](https://github.com/aipoch/open-science/blob/main/docs/security.md) — flujos de datos y aprobaciones.",
          "[Política de privacidad](https://aipoch.com/privacy-policy) y [términos de servicio](https://aipoch.com/terms-of-service) — empresa y ley aplicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Open Science Desktop](/es/power-local-llm/open-science-desktop-review) — otro banco de trabajo de escritorio.",
          "[Análisis de Local Deep Research](/es/power-local-llm/local-deep-research-review) — investigación con citas autoalojada.",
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
    "heroImage": "/images/aipoch-open-science-review-hero-fr.webp",
    "title": "AIPOCH Open-Science : test de cet atelier de recherche avec modèles locaux",
    "seoTitle": "AIPOCH Open-Science : test de l’atelier de recherche",
    "intro": "AIPOCH Open-Science est une appli de bureau open source pour les projets de recherche : un agent lit vos fichiers, exécute Python et R, cherche de la littérature et consigne la façon dont chaque résultat a été obtenu. Vous choisissez le modèle, y compris local via Ollama ou LM Studio. Ce test couvre l’installation, les modèles locaux, ce qui quitte votre ordinateur et les alternatives.",
    "metaDescription": "AIPOCH Open-Science est un atelier de recherche Apache-2.0 pour macOS, Windows et Linux : carnets Python et R, paquets .science, modèles locaux.",
    "twitterDescription": "Test d’AIPOCH Open-Science : atelier de recherche avec Python, R, traçabilité et modèles locaux. Sources vérifiées, non testé en conditions réelles.",
    "audience": "Chercheurs et étudiants travaillant sur beaucoup de données, qui veulent un agent laissant une trace de son travail et peuvent connecter un fournisseur de modèles ou un serveur de modèles local.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aipoch open-science review",
    "targetKeywords": [
      "aipoch open-science test",
      "aipoch open science",
      "atelier de recherche ia",
      "agent de recherche open source",
      "assistant de recherche ia locale"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AIPOCH Open-Science est un atelier de bureau open source où un agent exécute des tâches de recherche en Python et R et consigne les preuves de chaque résultat.** Selon le projet, il garde les données du projet sur votre ordinateur et peut utiliser un serveur de modèles local comme Ollama, mais les requêtes au modèle vont au fournisseur que vous choisissez. Ce test repose sur le site, le README et les notes de version, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "AIPOCH Open-Science peut-il utiliser un modèle local ?",
        "answer": "Oui, selon les notes de version : la 1.3.5 a ajouté des préréglages pour Ollama, LM Studio, llama.cpp et vLLM, avec détection des modèles locaux.",
        "bullets": [
          "Apache-2.0 et gratuit ; les fournisseurs de modèles et de calcul peuvent facturer à part.",
          "Installeurs pour macOS, Windows et Linux, plus Homebrew, WinGet et une version en ligne de commande via npm.",
          "Les requêtes aux modèles, les recherches web et les connecteurs envoient des données aux services que vous choisissez."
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
        "label": "Obtenir AIPOCH Open-Science",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-aipoch-open-science"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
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
            "text": "AIPOCH Open-Science est un atelier de recherche open source qui exécute des tâches d’agent, des carnets Python et R et des recherches bibliographiques, et consigne la façon dont chaque résultat a été obtenu."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez une tâche de recherche, l’agent travaille dans un projet sur votre ordinateur, et chaque figure ou tableau peut être relié à son code et à ses entrées."
          }
        ],
        "items": [
          "Exporte un paquet .science ou un Research Film commenté pour que d’autres inspectent les étapes enregistrées.",
          "Se connecte à des fournisseurs cloud, à une passerelle personnalisée ou à des serveurs de modèles locaux ; le modèle est votre choix.",
          "La version 1.4.7 est sortie le 22 décembre 2026.",
          "Des installeurs existent pour macOS, Windows et Linux ; le terminal est facultatif.",
          "AIPOCH publie ses propres résultats de benchmarks ; PromptQuorum ne les a pas refaits."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir AIPOCH Open-Science",
        "content": [
          "**Téléchargez l’installeur de votre système depuis la page officielle, puis connectez un fournisseur de modèles dans l’assistant du premier lancement.** Sous macOS, `brew install --cask open-science` fonctionne aussi ; sous Windows, `winget install --id AIPOCH.Open-Science --exact --source winget` (README)."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[aipoch.com/open-science](https://aipoch.com/open-science)"
          },
          {
            "Élément": "Page de téléchargement",
            "Lien": "[Télécharger Open-Science](https://aipoch.com/open-science/download)"
          },
          {
            "Élément": "Code source",
            "Lien": "[aipoch/open-science sur GitHub](https://github.com/aipoch/open-science)"
          },
          {
            "Élément": "Windows",
            "Lien": "[Fiche Microsoft Store](https://apps.microsoft.com/detail/XP99DM5G64X10X)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation AIPOCH](https://aipoch.com/docs/)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité d’AIPOCH](https://aipoch.com/privacy-policy)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions d’utilisation d’AIPOCH](https://aipoch.com/terms-of-service)"
          }
        ],
        "note": "Sous Linux, AppImage et .deb existent pour x64 et ARM64 ; macOS demande la version 12 ou ultérieure. Une version en ligne de commande et navigateur s’installe avec npm et Node.js 22.13.0 ou plus. La politique de confidentialité couvre aipoch.com et les services AIPOCH associés ; PromptQuorum n’a pas vérifié quelles parties s’appliquent à l’appli de bureau."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "AIPOCH Open-Science"
        ],
        "rows": [
          {
            "Critère": "Version",
            "AIPOCH Open-Science": "1.4.7"
          },
          {
            "Critère": "Dernière mise à jour",
            "AIPOCH Open-Science": "23 décembre 2026"
          },
          {
            "Critère": "Licence",
            "AIPOCH Open-Science": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "AIPOCH Open-Science": "macOS 12+, Windows 10/11 x64, Linux x64 et ARM64"
          },
          {
            "Critère": "Matériel",
            "AIPOCH Open-Science": "Non précisé ; dépend du modèle connecté"
          },
          {
            "Critère": "Modèles",
            "AIPOCH Open-Science": "Fournisseurs cloud, passerelle, préréglages locaux"
          },
          {
            "Critère": "Prix",
            "AIPOCH Open-Science": "Gratuit ; coûts fournisseur et calcul à part"
          },
          {
            "Critère": "Société",
            "AIPOCH Open-Science": "AIPOCH PTE. LTD. ; conditions citant le droit de Singapour"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aipoch-open-science",
        "title": "Ce que fait AIPOCH Open-Science",
        "content": [
          "**AIPOCH Open-Science réunit dans une appli de bureau un agent de recherche, des carnets Python et R et la trace de chaque étape.** Vous créez un projet, décrivez l’objectif et joignez des fichiers ; l’agent les lit, exécute du code dans un Notebook et présente chaque résultat avec une vue Provenance de ses entrées, de son code et de son historique d’exécution.",
          "Le README cite la revue de littérature (import Zotero, recherche PubMed), l’analyse de données, le traçage des résultats et leur transmission sous forme de paquet `.science`. Un paquet s’ouvre en lecture seule sur une autre installation, où le destinataire configure son propre fournisseur de modèles. Research Film transforme une conversation terminée en présentation commentée HTML ou MP4.",
          "C’est un projet différent de [Open Science Desktop](/fr/power-local-llm/open-science-desktop-review), qui a un autre mainteneur et figure séparément."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Modèles locaux et connexions",
        "content": [
          "**La version 1.3.5 a ajouté des préréglages de modèles locaux pour Ollama, LM Studio, llama.cpp et vLLM, avec détection des modèles locaux.** Selon les notes de version, ces préréglages gardent le trafic sur la machine ou le réseau que vous indiquez.",
          "Le site cite aussi des fournisseurs intégrés, une passerelle personnalisée compatible et des abonnements Claude, Codex ou xAI éligibles."
        ],
        "columns": [
          "Option",
          "Destination des requêtes"
        ],
        "rows": [
          {
            "Option": "Ollama, LM Studio, llama.cpp, vLLM",
            "Destination des requêtes": "Votre machine ou réseau"
          },
          {
            "Option": "Préréglages de passerelle cloud",
            "Destination des requêtes": "Le fournisseur de la passerelle"
          },
          {
            "Option": "Fournisseurs cloud intégrés",
            "Destination des requêtes": "Le fournisseur choisi"
          },
          {
            "Option": "Abonnement Claude, Codex ou xAI",
            "Destination des requêtes": "Le fournisseur de l’abonnement"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le projet, les données de recherche, les réglages et les traces de provenance restent sur votre ordinateur et les journaux ne sont pas envoyés automatiquement, mais des données quittent la machine dès que vous connectez un service externe.** PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "Les requêtes aux modèles envoient le prompt et le contexte nécessaire au fournisseur choisi ; les recherches web et les connecteurs distants envoient leurs paramètres affichés à des services externes (README).",
          "L’appli peut aussi contacter des serveurs de mise à jour, des catalogues de la place de marché de skills et des services de téléchargement d’environnements ou de modèles (README).",
          "Les modes d’approbation vont de la demande d’accord à Full access, qui autorise automatiquement modifications, commandes, réseau et connecteurs ; le README conseille le profil le plus restreint adapté à la tâche.",
          "Le projet précise qu’approuver une action ne rend pas son contenu sûr : des documents non fiables et des sorties d’outils peuvent tenter de détourner un agent (notes de sécurité).",
          "AIPOCH indique des scores de benchmarks issus de ses propres essais, avec des modèles et métriques différents ; PromptQuorum ne les a pas reproduits."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AIPOCH Open-Science face aux alternatives",
        "content": [
          "Ces outils couvrent une partie du même terrain."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "AIPOCH Open-Science",
            "À choisir si": "Vous voulez un agent qui consigne code, entrées et preuves par résultat",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Open Science Desktop](/fr/power-local-llm/open-science-desktop-review)",
            "À choisir si": "Vous voulez un autre atelier de bureau avec son propre environnement d’agent",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Local Deep Research](/fr/power-local-llm/local-deep-research-review)",
            "À choisir si": "Vous voulez surtout des rapports de recherche sourcés en plusieurs étapes",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[GPT Researcher](/fr/power-local-llm/gpt-researcher-review)",
            "À choisir si": "Vous voulez un agent qui rédige des rapports de recherche sourcés",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "AIPOCH Open-Science est-il gratuit ?",
            "a": "Selon le site, le logiciel est gratuit sous Apache-2.0, sans licence par utilisateur ; les modèles externes, les services scientifiques et les fournisseurs de calcul peuvent facturer à part."
          },
          {
            "q": "Faut-il une connexion internet ?",
            "a": "Les préréglages locaux dirigent l’agent vers un serveur de votre machine ou réseau, mais la recherche web, les connecteurs, les mises à jour et les fournisseurs cloud demandent une connexion."
          },
          {
            "q": "Puis-je partager un résultat avec quelqu’un sans compte de modèle ?",
            "a": "Oui. Un paquet `.science` s’ouvre en lecture seule sans connexion à un fournisseur de modèles ; pour poursuivre le travail, il faut une copie modifiable et son propre fournisseur."
          },
          {
            "q": "Existe-t-il une ligne de commande ?",
            "a": "Oui. Une CLI autonome avec interface web locale s’installe avec npm, et des agents externes peuvent se connecter via des serveurs MCP."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "AIPOCH Open-Science convient aux chercheurs qui veulent un agent travaillant dans des carnets et laissant une trace vérifiable, et qui choisissent et paient leur modèle ou le font tourner en local.",
          "Les réserves : aucune exigence matérielle n’est indiquée, les données quittent l’ordinateur dès que vous utilisez des modèles cloud ou des connecteurs, le mode Full access est puissant et les scores de benchmarks viennent d’AIPOCH."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README GitHub](https://github.com/aipoch/open-science) — fonctions, options d’installation, flux de données et benchmarks.",
          "[Site d’AIPOCH Open-Science](https://aipoch.com/open-science) — présentation, licence et options de modèles.",
          "[Page de téléchargement](https://aipoch.com/open-science/download) — installeurs par plateforme.",
          "[Version 1.4.7](https://github.com/aipoch/open-science/releases/tag/v1.4.7) — version et date.",
          "[Version 1.3.5](https://github.com/aipoch/open-science/releases/tag/v1.3.5) — préréglages locaux et note sur les flux de données.",
          "[Modèle de sécurité](https://github.com/aipoch/open-science/blob/main/docs/security.md) — flux de données et approbations.",
          "[Politique de confidentialité](https://aipoch.com/privacy-policy) et [conditions d’utilisation](https://aipoch.com/terms-of-service) — société et droit applicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’Open Science Desktop](/fr/power-local-llm/open-science-desktop-review) — un autre atelier de recherche de bureau.",
          "[Test de Local Deep Research](/fr/power-local-llm/local-deep-research-review) — recherche sourcée auto-hébergée.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/aipoch-open-science-review-hero-ja.webp",
    "title": "AIPOCH Open-Science レビュー：ローカルモデル対応の研究ツール",
    "seoTitle": "AIPOCH Open-Science：ローカルモデル対応の研究ツール",
    "intro": "AIPOCH Open-Scienceは研究プロジェクト向けのオープンソースのデスクトップアプリです。エージェントがファイルを読み、PythonとRを実行し、文献を検索し、各結果の作成過程を記録します。モデルは自分で選べ、OllamaやLM Studio経由のローカルモデルも使えます。インストール、ローカルモデル、外部に出るデータ、比較対象を整理します。",
    "metaDescription": "AIPOCH Open-ScienceはmacOS・Windows・Linux向けのApache-2.0研究ワークベンチ。Python/Rノートブック、.scienceパッケージ、ローカルモデルのプリセットを備えます。",
    "twitterDescription": "AIPOCH Open-Scienceレビュー：PythonとR、来歴記録、ローカルモデル用プリセットを備えた研究ワークベンチ。情報源を確認済みで、実機テストは未実施です。",
    "audience": "作業の記録を残すエージェントを求め、モデル提供元またはローカルのモデルサーバーを接続できる研究者やデータ分析の多い学生向けです。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aipoch open-science review",
    "targetKeywords": [
      "aipoch open-science レビュー",
      "aipoch open science",
      "AI研究ワークベンチ",
      "オープンソース 研究エージェント",
      "ローカルAI 研究アシスタント"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AIPOCH Open-Scienceは、エージェントがPythonとRで研究タスクを実行し、各結果の根拠を記録するオープンソースのデスクトップワークベンチです。** プロジェクトによると、プロジェクトのデータは自分のPCに置かれ、Ollamaなどのローカルモデルサーバーも使えますが、モデルへのリクエストは選んだ提供元に送られます。このレビューは公式サイト、README、リリースノートに基づき、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "AIPOCH Open-Scienceでローカルモデルは使えますか？",
        "answer": "はい。リリースノートによると、バージョン1.3.5でOllama、LM Studio、llama.cpp、vLLM用のプリセットとローカルモデルの検出が追加されました。",
        "bullets": [
          "Apache-2.0で無料。モデル提供元や計算サービスは別料金になる場合があります。",
          "macOS・Windows・Linux用インストーラーに加え、Homebrew、WinGet、npmのコマンドライン版があります。",
          "モデルへのリクエスト、Web検索、コネクターは、選んだサービスにデータを送ります。"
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
        "label": "AIPOCH Open-Scienceの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-aipoch-open-science"
      },
      {
        "label": "ローカルモデル",
        "anchor": "local-models"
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
            "text": "AIPOCH Open-Scienceは、エージェントのタスク、PythonとRのノートブック、文献検索を実行し、各結果の作成過程を記録するオープンソースの研究ワークベンチです。"
          },
          {
            "type": "plain-terms",
            "text": "研究タスクを書くと、エージェントがPC上のプロジェクトで作業し、図や表はコードと入力まで遡って確認できます。"
          }
        ],
        "items": [
          ".scienceパッケージやナレーション付きResearch Filmを書き出し、記録された手順を他の人が確認できます。",
          "クラウド提供元、独自ゲートウェイ、ローカルのモデルサーバーに接続でき、モデルは自分で選びます。",
          "バージョン1.4.7は2026年12月22日に公開されました。",
          "macOS・Windows・Linux向けのデスクトップ用インストーラーがあり、ターミナルは必須ではありません。",
          "AIPOCHは独自のベンチマーク結果を公開しており、PromptQuorumは再現していません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AIPOCH Open-Scienceの入手方法",
        "content": [
          "**公式ページから自分のOS用インストーラーを入手し、初回設定ウィザードでモデル提供元を接続します。** macOSでは`brew install --cask open-science`、Windowsでは`winget install --id AIPOCH.Open-Science --exact --source winget`も使えます（README）。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[aipoch.com/open-science](https://aipoch.com/open-science)"
          },
          {
            "項目": "ダウンロードページ",
            "リンク": "[Open-Scienceのダウンロード](https://aipoch.com/open-science/download)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのaipoch/open-science](https://github.com/aipoch/open-science)"
          },
          {
            "項目": "Windows",
            "リンク": "[Microsoft Storeの掲載ページ](https://apps.microsoft.com/detail/XP99DM5G64X10X)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[AIPOCHのドキュメント](https://aipoch.com/docs/)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[AIPOCHのプライバシーポリシー](https://aipoch.com/privacy-policy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[AIPOCHの利用規約](https://aipoch.com/terms-of-service)"
          }
        ],
        "note": "Linuxはx64とARM64向けにAppImageと.debがあり、macOSはバージョン12以降が必要です。コマンドライン版とブラウザ版は、npmとNode.js 22.13.0以降でインストールできます。プライバシーポリシーはaipoch.comと関連するAIPOCHサービスを対象としており、デスクトップアプリのどの部分に当てはまるかはPromptQuorumでは確認していません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "AIPOCH Open-Science"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "AIPOCH Open-Science": "1.4.7"
          },
          {
            "項目": "最終更新",
            "AIPOCH Open-Science": "2026年12月23日"
          },
          {
            "項目": "ライセンス",
            "AIPOCH Open-Science": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "AIPOCH Open-Science": "macOS 12以降、Windows 10/11 x64、Linux x64・ARM64"
          },
          {
            "項目": "必要環境",
            "AIPOCH Open-Science": "記載なし。接続するモデルによる"
          },
          {
            "項目": "モデル",
            "AIPOCH Open-Science": "クラウド提供元、独自ゲートウェイ、ローカルのプリセット"
          },
          {
            "項目": "料金",
            "AIPOCH Open-Science": "無料。提供元・計算の費用は別"
          },
          {
            "項目": "運営会社",
            "AIPOCH Open-Science": "AIPOCH PTE. LTD.（規約はシンガポール法に言及）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aipoch-open-science",
        "title": "AIPOCH Open-Scienceでできること",
        "content": [
          "**AIPOCH Open-Scienceは、研究エージェント、PythonとRのノートブック、各手順の記録を1つのデスクトップアプリにまとめます。** プロジェクトを作成して目的を書き、ファイルを添付すると、エージェントがそれを読み、Notebookでコードを実行し、入力・コード・実行履歴を示すProvenanceビューとともに各結果を表示します。",
          "READMEには、文献レビュー（Zoteroからの取り込み、PubMed検索）、データ分析、結果の追跡、`.science`パッケージとしての受け渡しが挙げられています。パッケージは別の環境で読み取り専用として開け、受け取った側が自分のモデル提供元を設定します。Research Filmは、完了した会話をナレーション付きのHTMLまたはMP4のプレゼンテーションにします。",
          "別のメンテナによる[Open Science Desktop](/ja/power-local-llm/open-science-desktop-review)とは異なるプロジェクトで、別項目として掲載しています。"
        ]
      },
      "details": {
        "id": "local-models",
        "title": "ローカルモデルと接続先",
        "content": [
          "**バージョン1.3.5で、Ollama、LM Studio、llama.cpp、vLLM用のローカルモデルのプリセットとローカルモデルの検出が追加されました。** リリースノートによると、これらのプリセットは指定したPCやネットワーク内に通信をとどめます。",
          "公式サイトには、組み込みの提供元、互換性のある独自ゲートウェイ、対象となるClaude・Codex・xAIのサブスクリプションも挙げられています。"
        ],
        "columns": [
          "選択肢",
          "リクエストの送信先"
        ],
        "rows": [
          {
            "選択肢": "Ollama、LM Studio、llama.cpp、vLLM",
            "リクエストの送信先": "自分のPCまたはネットワーク"
          },
          {
            "選択肢": "クラウドゲートウェイのプリセット",
            "リクエストの送信先": "ゲートウェイの提供元"
          },
          {
            "選択肢": "組み込みのクラウド提供元",
            "リクエストの送信先": "選んだ提供元"
          },
          {
            "選択肢": "Claude・Codex・xAIのサブスクリプション",
            "リクエストの送信先": "サブスクリプションの提供元"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プロジェクトによると、研究データ、設定、来歴記録はPC内に保存され、ログは自動ではアップロードされませんが、外部サービスを接続するとデータはPCの外に出ます。** PromptQuorumは通信内容を確認していません。"
        ],
        "items": [
          "モデルへのリクエストは、プロンプトと必要な文脈を選んだ提供元に送ります。Web検索やリモートコネクターは、表示されるパラメーターを外部サービスに送ります（README）。",
          "アプリは更新サーバー、スキルマーケットのカタログ、ランタイムやモデルのダウンロードサービスにも接続することがあります（README）。",
          "承認モードは、都度承認から、編集・コマンド・ネットワーク・コネクターを自動で許可するFull accessまであり、READMEは作業に合う最も狭い設定を勧めています。",
          "プロジェクトは、承認しても内容が安全になるわけではなく、信頼できない文書やツールの出力がエージェントを誘導しうると述べています（セキュリティの説明）。",
          "AIPOCHは自社の実行によるベンチマーク結果を掲載しており、モデルや指標は異なります。PromptQuorumは再現していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AIPOCH Open-Scienceと代替候補",
        "content": [
          "次のツールは、同じ領域の一部をカバーします。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "AIPOCH Open-Science",
            "向いている場合": "結果ごとにコード・入力・根拠を記録するエージェントが欲しいとき",
            "料金": "無料"
          },
          {
            "ツール": "[Open Science Desktop](/ja/power-local-llm/open-science-desktop-review)",
            "向いている場合": "独自のエージェント実行環境を持つ別のデスクトップ研究ツールが欲しいとき",
            "料金": "無料"
          },
          {
            "ツール": "[Local Deep Research](/ja/power-local-llm/local-deep-research-review)",
            "向いている場合": "出典付きの多段階リサーチレポートが主な目的のとき",
            "料金": "無料"
          },
          {
            "ツール": "[GPT Researcher](/ja/power-local-llm/gpt-researcher-review)",
            "向いている場合": "出典付きのリサーチレポートを書くエージェントが欲しいとき",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "AIPOCH Open-Scienceは無料ですか？",
            "a": "公式サイトによると、ソフトウェアはApache-2.0で席数ライセンスなしで無料です。外部のモデル、科学データサービス、計算提供元は別料金になる場合があります。"
          },
          {
            "q": "インターネット接続は必要ですか？",
            "a": "ローカルモデルのプリセットは自分のPCやネットワーク内のサーバーを使いますが、Web検索、コネクター、更新、クラウド提供元には接続が必要です。"
          },
          {
            "q": "モデルのアカウントがない人に結果を共有できますか？",
            "a": "はい。`.science`パッケージは、モデル提供元にサインインしなくても読み取り専用の記録として開けます。作業を続けるには、編集可能なフォークと自分の提供元が必要です。"
          },
          {
            "q": "コマンドラインはありますか？",
            "a": "はい。ローカルのWebインターフェース付きの単体CLIがnpmでインストールでき、外部のエージェントはMCPサーバーで接続できます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "AIPOCH Open-Scienceは、ノートブックで作業して追跡できる記録を残すエージェントが欲しく、モデルを自分で選んで支払うか、ローカルで動かせる研究者に向いています。",
          "留意点は、ハードウェア要件が書かれていないこと、クラウドモデルやコネクターを使うとデータが外に出ること、Full accessモードの権限が強いこと、ベンチマークがAIPOCH自身の結果であることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHubのREADME](https://github.com/aipoch/open-science) — 機能、インストール方法、データの流れ、ベンチマーク。",
          "[AIPOCH Open-Scienceの公式サイト](https://aipoch.com/open-science) — 製品概要、ライセンス、モデルの選択肢。",
          "[ダウンロードページ](https://aipoch.com/open-science/download) — 各OS用インストーラー。",
          "[リリース1.4.7](https://github.com/aipoch/open-science/releases/tag/v1.4.7) — バージョンと日付。",
          "[リリース1.3.5](https://github.com/aipoch/open-science/releases/tag/v1.3.5) — ローカルモデルのプリセットとデータの流れの注記。",
          "[セキュリティモデル](https://github.com/aipoch/open-science/blob/main/docs/security.md) — データの流れと承認。",
          "[プライバシーポリシー](https://aipoch.com/privacy-policy)と[利用規約](https://aipoch.com/terms-of-service) — 運営会社と準拠法。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Open Science Desktopのレビュー](/ja/power-local-llm/open-science-desktop-review) — 別のデスクトップ研究ツール。",
          "[Local Deep Researchのレビュー](/ja/power-local-llm/local-deep-research-review) — セルフホスト型の出典付きリサーチ。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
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
    "heroImage": "/images/aipoch-open-science-review-hero-zh.webp",
    "title": "AIPOCH Open-Science 评测：支持本地模型的科研工作台",
    "seoTitle": "AIPOCH Open-Science 评测：支持本地模型的科研工作台",
    "intro": "AIPOCH Open-Science 是面向科研项目的开源桌面应用：智能体读取你的文件、运行 Python 和 R、检索文献，并记录每个结果的产生过程。模型由你选择，也可以通过 Ollama 或 LM Studio 使用本地模型。本文介绍安装方式、本地模型支持、哪些数据会离开电脑以及可对比的工具。",
    "metaDescription": "AIPOCH Open-Science 是适用于 macOS、Windows 和 Linux 的 Apache-2.0 科研工作台，提供 Python/R 笔记本、.science 包和本地模型预设。",
    "twitterDescription": "AIPOCH Open-Science 评测：支持 Python、R、溯源记录和本地模型预设的科研工作台。已核对来源，未做实机测试。",
    "audience": "希望智能体留下工作记录、并能接入模型服务商或本地模型服务器的研究人员和数据量大的学生。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aipoch open-science review",
    "targetKeywords": [
      "aipoch open-science 评测",
      "aipoch open science",
      "AI 科研工作台",
      "开源科研智能体",
      "本地 AI 科研助手"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AIPOCH Open-Science 是一款开源桌面工作台，智能体在其中用 Python 和 R 执行科研任务，并记录每个结果背后的证据。** 据项目介绍，项目数据保存在你的电脑上，也可使用 Ollama 等本地模型服务器，但模型请求会发送到你选择的服务商。本文基于官网、README 和版本说明，没有做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "AIPOCH Open-Science 能使用本地模型吗？",
        "answer": "可以。据版本说明，1.3.5 版新增了 Ollama、LM Studio、llama.cpp 和 vLLM 的预设，并支持发现本地模型。",
        "bullets": [
          "Apache-2.0 协议，免费；模型服务商和算力服务可能另行收费。",
          "提供 macOS、Windows 和 Linux 安装包，另有 Homebrew、WinGet 和 npm 命令行版本。",
          "模型请求、网页搜索和连接器会把数据发送到你选择的服务。"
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
        "label": "获取 AIPOCH Open-Science",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-aipoch-open-science"
      },
      {
        "label": "本地模型",
        "anchor": "local-models"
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
            "text": "AIPOCH Open-Science 是一款开源科研工作台，可运行智能体任务、Python 和 R 笔记本及文献检索，并记录每个结果的产生过程。"
          },
          {
            "type": "plain-terms",
            "text": "你描述科研任务，智能体在电脑上的项目中工作，每张图表都能追溯到对应的代码和输入。"
          }
        ],
        "items": [
          "可导出 .science 包或带旁白的 Research Film，供他人查看记录的步骤。",
          "可连接云服务商、自定义网关或本地模型服务器，模型由你选择。",
          "1.4.7 版发布于2026年12月22日。",
          "提供 macOS、Windows 和 Linux 桌面安装包，不一定需要终端。",
          "AIPOCH 公布了自己的基准测试结果，PromptQuorum 未复现。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 AIPOCH Open-Science",
        "content": [
          "**从官方页面下载适合你系统的安装包，然后在首次启动向导中连接模型服务商。** macOS 也可用 `brew install --cask open-science`，Windows 可用 `winget install --id AIPOCH.Open-Science --exact --source winget`（README）。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[aipoch.com/open-science](https://aipoch.com/open-science)"
          },
          {
            "项目": "下载页面",
            "链接": "[下载 Open-Science](https://aipoch.com/open-science/download)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 aipoch/open-science](https://github.com/aipoch/open-science)"
          },
          {
            "项目": "Windows",
            "链接": "[Microsoft Store 页面](https://apps.microsoft.com/detail/XP99DM5G64X10X)"
          },
          {
            "项目": "文档",
            "链接": "[AIPOCH 文档](https://aipoch.com/docs/)"
          },
          {
            "项目": "隐私政策",
            "链接": "[AIPOCH 隐私政策](https://aipoch.com/privacy-policy)"
          },
          {
            "项目": "服务条款",
            "链接": "[AIPOCH 服务条款](https://aipoch.com/terms-of-service)"
          }
        ],
        "note": "Linux 提供 x64 和 ARM64 的 AppImage 与 .deb；macOS 需要 12 或更高版本。命令行和浏览器版本可用 npm 安装，需要 Node.js 22.13.0 或更高版本。隐私政策适用于 aipoch.com 及相关 AIPOCH 服务；PromptQuorum 未核实其中哪些部分适用于桌面应用。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "AIPOCH Open-Science"
        ],
        "rows": [
          {
            "项目": "版本",
            "AIPOCH Open-Science": "1.4.7"
          },
          {
            "项目": "最后更新",
            "AIPOCH Open-Science": "2026年12月23日"
          },
          {
            "项目": "许可证",
            "AIPOCH Open-Science": "Apache-2.0"
          },
          {
            "项目": "平台",
            "AIPOCH Open-Science": "macOS 12+、Windows 10/11 x64、Linux x64 和 ARM64"
          },
          {
            "项目": "硬件",
            "AIPOCH Open-Science": "未说明；取决于所连接的模型"
          },
          {
            "项目": "模型",
            "AIPOCH Open-Science": "云服务商、自定义网关、本地预设"
          },
          {
            "项目": "价格",
            "AIPOCH Open-Science": "免费；服务商和算力费用另计"
          },
          {
            "项目": "公司",
            "AIPOCH Open-Science": "AIPOCH PTE. LTD.；条款援引新加坡法律"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aipoch-open-science",
        "title": "AIPOCH Open-Science 的功能",
        "content": [
          "**AIPOCH Open-Science 把科研智能体、Python 和 R 笔记本以及每一步的记录整合进一个桌面应用。** 你新建项目、描述目标并附上文件；智能体读取文件，在 Notebook 中运行代码，并用 Provenance 视图展示每个结果的输入、代码和执行历史。",
          "README 列出了文献综述（从 Zotero 导入、检索 PubMed）、数据分析、结果溯源，以及以 `.science` 包的形式交接。包在另一台安装中以只读方式打开，接收方需自行配置模型服务商。Research Film 可把已完成的对话做成带旁白的 HTML 或 MP4 演示。",
          "它与 [Open Science Desktop](/zh/power-local-llm/open-science-desktop-review) 是不同的项目，维护者不同，本站单独收录。"
        ]
      },
      "details": {
        "id": "local-models",
        "title": "本地模型与连接方式",
        "content": [
          "**1.3.5 版新增了 Ollama、LM Studio、llama.cpp 和 vLLM 的本地模型预设，并支持发现本地模型。** 据版本说明，这些预设会把流量保持在你指定的本机或网络内。",
          "官网还列出了内置服务商、兼容的自定义网关，以及符合条件的 Claude、Codex 或 xAI 订阅。"
        ],
        "columns": [
          "选项",
          "请求发往何处"
        ],
        "rows": [
          {
            "选项": "Ollama、LM Studio、llama.cpp、vLLM",
            "请求发往何处": "你的本机或网络"
          },
          {
            "选项": "云网关预设",
            "请求发往何处": "网关服务商"
          },
          {
            "选项": "内置云服务商",
            "请求发往何处": "你选择的服务商"
          },
          {
            "选项": "Claude、Codex 或 xAI 订阅",
            "请求发往何处": "订阅服务商"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据项目介绍，研究数据、设置和溯源记录保存在你的电脑上，日志不会自动上传，但一旦连接外部服务，数据就会离开电脑。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "模型请求会把提示词和必要的上下文发送给所选服务商；网页搜索和远程连接器会把显示的参数发送给外部服务（README）。",
          "应用还可能访问更新服务器、技能市场目录以及运行时或模型下载服务（README）。",
          "审批模式从逐项审批到 Full access，后者会自动允许编辑、命令、网络和连接器；README 建议选择满足任务的最窄权限。",
          "项目指出，批准某个操作并不会让其内容变得安全：不可信的文档和工具输出可能试图操纵智能体（安全说明）。",
          "AIPOCH 公布的基准分数来自自己的运行，所用模型和指标各不相同；PromptQuorum 未复现。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AIPOCH Open-Science 与同类工具",
        "content": [
          "这些工具覆盖相近领域的一部分。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "AIPOCH Open-Science",
            "适合场景": "你想要按结果记录代码、输入和证据的智能体",
            "价格": "免费"
          },
          {
            "工具": "[Open Science Desktop](/zh/power-local-llm/open-science-desktop-review)",
            "适合场景": "你想要另一款带自有智能体运行环境的桌面科研工作台",
            "价格": "免费"
          },
          {
            "工具": "[Local Deep Research](/zh/power-local-llm/local-deep-research-review)",
            "适合场景": "你主要想要带引用的多步骤研究报告",
            "价格": "免费"
          },
          {
            "工具": "[GPT Researcher](/zh/power-local-llm/gpt-researcher-review)",
            "适合场景": "你想要撰写带引用研究报告的智能体",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "AIPOCH Open-Science 免费吗？",
            "a": "据官网，软件采用 Apache-2.0 协议，无需按席位授权，免费使用；外部模型、科研数据服务和算力服务商可能另行收费。"
          },
          {
            "q": "需要联网吗？",
            "a": "本地模型预设会让智能体连接你本机或网络内的服务器，但网页搜索、连接器、更新和云服务商需要联网。"
          },
          {
            "q": "能把结果分享给没有模型账号的人吗？",
            "a": "可以。`.science` 包无需登录模型服务商即可以只读记录打开；继续工作则需要可编辑的副本和自己的服务商。"
          },
          {
            "q": "有命令行吗？",
            "a": "有。带本地网页界面的独立 CLI 可用 npm 安装，外部智能体可通过 MCP 服务器连接。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "AIPOCH Open-Science 适合希望智能体在笔记本中工作并留下可追溯记录、自己选择并付费使用模型或在本地运行模型的研究人员。",
          "需要注意：未说明硬件要求，使用云模型或连接器时数据会离开电脑，Full access 模式权限很大，基准分数来自 AIPOCH 自己。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/aipoch/open-science) — 功能、安装方式、数据流向和基准测试。",
          "[AIPOCH Open-Science 官网](https://aipoch.com/open-science) — 产品概览、许可证和模型选项。",
          "[下载页面](https://aipoch.com/open-science/download) — 各平台安装包。",
          "[1.4.7 版发布](https://github.com/aipoch/open-science/releases/tag/v1.4.7) — 版本与日期。",
          "[1.3.5 版发布](https://github.com/aipoch/open-science/releases/tag/v1.3.5) — 本地模型预设和数据流向说明。",
          "[安全模型](https://github.com/aipoch/open-science/blob/main/docs/security.md) — 数据流向与审批。",
          "[隐私政策](https://aipoch.com/privacy-policy)和[服务条款](https://aipoch.com/terms-of-service) — 公司与适用法律。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Open Science Desktop 评测](/zh/power-local-llm/open-science-desktop-review) — 另一款桌面科研工作台。",
          "[Local Deep Research 评测](/zh/power-local-llm/local-deep-research-review) — 自托管的带引用研究。",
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
    "heroImage": "/images/aipoch-open-science-review-hero-pt.webp",
    "title": "AIPOCH Open-Science: análise da bancada de pesquisa com modelos locais",
    "seoTitle": "AIPOCH Open-Science: análise da bancada de pesquisa",
    "intro": "O AIPOCH Open-Science é um app de desktop de código aberto para projetos de pesquisa: um agente lê seus arquivos, executa Python e R, busca literatura e registra como cada resultado foi obtido. Você escolhe o modelo, inclusive locais via Ollama ou LM Studio. Esta análise cobre instalação, modelos locais, o que sai do seu computador e com o que comparar.",
    "metaDescription": "O AIPOCH Open-Science é uma bancada de pesquisa Apache-2.0 para macOS, Windows e Linux: notebooks de Python e R, pacotes .science e modelos locais.",
    "twitterDescription": "Análise do AIPOCH Open-Science: bancada de pesquisa com Python e R, registro de proveniência e modelos locais. Fontes verificadas, sem teste prático.",
    "audience": "Pesquisadores e estudantes com muitos dados que querem um agente que registre seu trabalho e podem conectar um provedor de modelos ou um servidor de modelos local.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aipoch open-science review",
    "targetKeywords": [
      "aipoch open-science análise",
      "aipoch open science",
      "bancada de pesquisa com ia",
      "agente de pesquisa de código aberto",
      "assistente de pesquisa com ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O AIPOCH Open-Science é uma bancada de desktop de código aberto em que um agente executa tarefas de pesquisa em Python e R e registra as evidências de cada resultado.** Segundo o projeto, ele mantém os dados do projeto no seu computador e pode usar um servidor de modelos local como o Ollama, mas as requisições ao modelo vão para o provedor que você escolher. Esta análise se baseia no site, no README e nas notas de versão, não em teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O AIPOCH Open-Science pode usar um modelo local?",
        "answer": "Sim, segundo as notas de versão: a 1.3.5 adicionou predefinições para Ollama, LM Studio, llama.cpp e vLLM, com descoberta de modelos locais.",
        "bullets": [
          "Apache-2.0 e gratuito; provedores de modelos e de computação podem cobrar à parte.",
          "Instaladores para macOS, Windows e Linux, além de Homebrew, WinGet e uma versão de linha de comando via npm.",
          "Requisições a modelos, buscas na web e conectores enviam dados aos serviços que você escolher."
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
        "label": "Obter o AIPOCH Open-Science",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-aipoch-open-science"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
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
            "text": "O AIPOCH Open-Science é uma bancada de pesquisa de código aberto que executa tarefas de agente, notebooks de Python e R e buscas de literatura, e registra como cada resultado foi obtido."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve uma tarefa de pesquisa, o agente trabalha em um projeto no seu computador e cada figura ou tabela pode ser rastreada até o código e as entradas."
          }
        ],
        "items": [
          "Exporta um pacote .science ou um Research Film narrado para que outros inspecionem as etapas registradas.",
          "Conecta-se a provedores na nuvem, a um gateway próprio ou a servidores de modelos locais; o modelo é escolha sua.",
          "A versão 1.4.7 foi lançada em 22 de dezembro de 2026.",
          "Há instaladores para macOS, Windows e Linux; o terminal é opcional.",
          "A AIPOCH publica seus próprios resultados de benchmarks; a PromptQuorum não os reproduziu."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o AIPOCH Open-Science",
        "content": [
          "**Baixe o instalador do seu sistema na página oficial e conecte um provedor de modelos no assistente do primeiro uso.** No macOS, `brew install --cask open-science` também funciona; no Windows, `winget install --id AIPOCH.Open-Science --exact --source winget` (README)."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[aipoch.com/open-science](https://aipoch.com/open-science)"
          },
          {
            "Item": "Página de download",
            "Link": "[Baixar o Open-Science](https://aipoch.com/open-science/download)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[aipoch/open-science no GitHub](https://github.com/aipoch/open-science)"
          },
          {
            "Item": "Windows",
            "Link": "[Página na Microsoft Store](https://apps.microsoft.com/detail/XP99DM5G64X10X)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação da AIPOCH](https://aipoch.com/docs/)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade da AIPOCH](https://aipoch.com/privacy-policy)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos de serviço da AIPOCH](https://aipoch.com/terms-of-service)"
          }
        ],
        "note": "No Linux há AppImage e .deb para x64 e ARM64; o macOS exige a versão 12 ou posterior. Uma versão de linha de comando e navegador se instala com npm e Node.js 22.13.0 ou posterior. A política de privacidade cobre aipoch.com e serviços relacionados da AIPOCH; a PromptQuorum não verificou quais partes se aplicam ao app de desktop."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "AIPOCH Open-Science"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "AIPOCH Open-Science": "1.4.7"
          },
          {
            "Atributo": "Última atualização",
            "AIPOCH Open-Science": "23 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "AIPOCH Open-Science": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "AIPOCH Open-Science": "macOS 12+, Windows 10/11 x64, Linux x64 e ARM64"
          },
          {
            "Atributo": "Hardware",
            "AIPOCH Open-Science": "Não informado; depende do modelo conectado"
          },
          {
            "Atributo": "Modelos",
            "AIPOCH Open-Science": "Provedores na nuvem, gateway próprio, predefinições locais"
          },
          {
            "Atributo": "Preço",
            "AIPOCH Open-Science": "Gratuito; custos de provedor e computação à parte"
          },
          {
            "Atributo": "Empresa",
            "AIPOCH Open-Science": "AIPOCH PTE. LTD.; termos citam a lei de Singapura"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aipoch-open-science",
        "title": "O que o AIPOCH Open-Science faz",
        "content": [
          "**O AIPOCH Open-Science reúne em um app de desktop um agente de pesquisa, notebooks de Python e R e o registro de cada etapa.** Você cria um projeto, descreve o objetivo e anexa arquivos; o agente os lê, executa código em um Notebook e mostra cada resultado com uma visão de Provenance das entradas, do código e do histórico de execução.",
          "O README cita revisão de literatura (importação do Zotero, busca no PubMed), análise de dados, rastreamento de resultados e a entrega como pacote `.science`. Um pacote abre somente para leitura em outra instalação, onde o destinatário configura o próprio provedor de modelos. O Research Film transforma uma conversa concluída em uma apresentação narrada em HTML ou MP4.",
          "É um projeto diferente do [Open Science Desktop](/pt/power-local-llm/open-science-desktop-review), que tem outro mantenedor e aparece separadamente."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "Modelos locais e conexões",
        "content": [
          "**A versão 1.3.5 adicionou predefinições de modelos locais para Ollama, LM Studio, llama.cpp e vLLM, com descoberta de modelos locais.** Segundo as notas de versão, essas predefinições mantêm o tráfego na máquina ou na rede que você indicar.",
          "O site também cita provedores integrados, um gateway personalizado compatível e assinaturas elegíveis do Claude, Codex ou xAI."
        ],
        "columns": [
          "Opção",
          "Para onde vão as requisições"
        ],
        "rows": [
          {
            "Opção": "Ollama, LM Studio, llama.cpp, vLLM",
            "Para onde vão as requisições": "Sua máquina ou rede"
          },
          {
            "Opção": "Predefinições de gateway na nuvem",
            "Para onde vão as requisições": "O provedor do gateway"
          },
          {
            "Opção": "Provedores integrados na nuvem",
            "Para onde vão as requisições": "O provedor escolhido"
          },
          {
            "Opção": "Assinatura do Claude, Codex ou xAI",
            "Para onde vão as requisições": "O provedor da assinatura"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o projeto, dados de pesquisa, configurações e registros de proveniência ficam no seu computador e os logs não são enviados automaticamente, mas os dados saem da máquina quando você conecta um serviço externo.** A PromptQuorum não inspecionou o tráfego de rede."
        ],
        "items": [
          "As requisições a modelos enviam o prompt e o contexto necessário ao provedor escolhido; buscas na web e conectores remotos enviam os parâmetros exibidos a serviços externos (README).",
          "O app também pode contatar servidores de atualização, catálogos do mercado de skills e serviços de download de ambientes ou modelos (README).",
          "Os modos de aprovação vão de pedir aprovação a Full access, que permite automaticamente edições, comandos, rede e conectores; o README recomenda o perfil mais restrito que sirva à tarefa.",
          "O projeto observa que aprovar uma ação não torna seu conteúdo seguro: documentos não confiáveis e saídas de ferramentas podem tentar redirecionar um agente (notas de segurança).",
          "A AIPOCH informa pontuações de benchmarks de execuções próprias, com modelos e métricas diferentes; a PromptQuorum não as reproduziu."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AIPOCH Open-Science e as alternativas",
        "content": [
          "Estas opções cobrem parte do mesmo terreno."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "AIPOCH Open-Science",
            "Escolha se": "Você quer um agente que registre código, entradas e evidências por resultado",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Open Science Desktop](/pt/power-local-llm/open-science-desktop-review)",
            "Escolha se": "Você quer outra bancada de desktop com ambiente de agente próprio",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Local Deep Research](/pt/power-local-llm/local-deep-research-review)",
            "Escolha se": "Você quer principalmente relatórios de pesquisa em várias etapas, com citações",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[GPT Researcher](/pt/power-local-llm/gpt-researcher-review)",
            "Escolha se": "Você quer um agente que escreva relatórios de pesquisa com citações",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O AIPOCH Open-Science é gratuito?",
            "a": "Segundo o site, o software é gratuito sob Apache-2.0, sem licença por assento; modelos externos, serviços científicos e provedores de computação podem cobrar à parte."
          },
          {
            "q": "Precisa de conexão com a internet?",
            "a": "As predefinições locais apontam o agente para um servidor na sua máquina ou rede, mas busca na web, conectores, atualizações e provedores na nuvem precisam de conexão."
          },
          {
            "q": "Posso compartilhar um resultado com alguém sem conta de modelo?",
            "a": "Sim. Um pacote `.science` abre como registro somente leitura sem login em um provedor de modelos; para continuar o trabalho é preciso uma cópia editável e um provedor próprio."
          },
          {
            "q": "Tem linha de comando?",
            "a": "Sim. Uma CLI independente com interface web local se instala com npm, e agentes externos podem se conectar por servidores MCP."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O AIPOCH Open-Science combina com pesquisadores que querem um agente que trabalhe em notebooks e deixe um registro rastreável, e que escolhem e pagam o próprio modelo ou o executam localmente.",
          "As ressalvas: não há requisito de hardware informado, os dados saem do computador ao usar modelos na nuvem ou conectores, o modo Full access é poderoso e as pontuações de benchmarks são da própria AIPOCH."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README no GitHub](https://github.com/aipoch/open-science) — recursos, opções de instalação, fluxo de dados e benchmarks.",
          "[Site do AIPOCH Open-Science](https://aipoch.com/open-science) — visão geral, licença e opções de modelos.",
          "[Página de download](https://aipoch.com/open-science/download) — instaladores por plataforma.",
          "[Versão 1.4.7](https://github.com/aipoch/open-science/releases/tag/v1.4.7) — versão e data.",
          "[Versão 1.3.5](https://github.com/aipoch/open-science/releases/tag/v1.3.5) — predefinições locais e nota sobre o fluxo de dados.",
          "[Modelo de segurança](https://github.com/aipoch/open-science/blob/main/docs/security.md) — fluxos de dados e aprovações.",
          "[Política de privacidade](https://aipoch.com/privacy-policy) e [termos de serviço](https://aipoch.com/terms-of-service) — empresa e lei aplicável."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Open Science Desktop](/pt/power-local-llm/open-science-desktop-review) — outra bancada de pesquisa de desktop.",
          "[Análise do Local Deep Research](/pt/power-local-llm/local-deep-research-review) — pesquisa com citações auto-hospedada.",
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
    "heroImage": "/images/aipoch-open-science-review-hero-ar.webp",
    "title": "مراجعة AIPOCH Open-Science: منصة بحث تدعم النماذج المحلية",
    "seoTitle": "مراجعة AIPOCH Open-Science: منصة بحث بنماذج محلية",
    "intro": "AIPOCH Open-Science تطبيق مكتبي مفتوح المصدر للمشاريع البحثية: يقرأ وكيل ملفاتك ويشغّل Python وR ويبحث في الأدبيات ويسجّل كيف تم الوصول إلى كل نتيجة. أنت تختار النموذج، ومنه النماذج المحلية عبر Ollama أو LM Studio. تغطي المراجعة التثبيت ودعم النماذج المحلية وما يغادر حاسوبك وما يمكن مقارنته به.",
    "metaDescription": "AIPOCH Open-Science منصة بحث مفتوحة المصدر بترخيص Apache-2.0 لأنظمة macOS وWindows وLinux: دفاتر Python وR وحزم .science وإعدادات مسبقة للنماذج المحلية.",
    "twitterDescription": "مراجعة AIPOCH Open-Science: منصة بحث مع Python وR وسجلات المصدر وإعدادات النماذج المحلية. المصادر مراجعة ولم تُجرَّب عمليًا.",
    "audience": "الباحثون وطلاب العلوم كثيفة البيانات الذين يريدون وكيلًا يسجّل عمله ويمكنهم ربط مزوّد نماذج أو خادم نماذج محلي.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aipoch open-science review",
    "targetKeywords": [
      "مراجعة aipoch open-science",
      "aipoch open science",
      "منصة بحث بالذكاء الاصطناعي",
      "وكيل بحث مفتوح المصدر",
      "مساعد بحث بالذكاء الاصطناعي المحلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AIPOCH Open-Science منصة مكتبية مفتوحة المصدر ينفّذ فيها وكيل مهام بحثية بلغتي Python وR ويسجّل الأدلة وراء كل نتيجة.** بحسب المشروع، تبقى بيانات المشروع على حاسوبك ويمكن استخدام خادم نماذج محلي مثل Ollama، لكن طلبات النموذج تذهب إلى المزوّد الذي تختاره. تستند هذه المراجعة إلى الموقع وملف README وملاحظات الإصدار، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن لـ AIPOCH Open-Science استخدام نموذج محلي؟",
        "answer": "نعم، بحسب ملاحظات الإصدار: أضاف الإصدار 1.3.5 إعدادات مسبقة لـ Ollama وLM Studio وllama.cpp وvLLM مع اكتشاف النماذج المحلية.",
        "bullets": [
          "ترخيص Apache-2.0 ومجاني؛ وقد يفرض مزوّدو النماذج والحوسبة رسومًا منفصلة.",
          "مثبّتات لأنظمة macOS وWindows وLinux، إضافة إلى Homebrew وWinGet ونسخة سطر أوامر عبر npm.",
          "طلبات النماذج وعمليات البحث على الويب والموصّلات ترسل البيانات إلى الخدمات التي تختارها."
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
        "label": "الحصول على AIPOCH Open-Science",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-aipoch-open-science"
      },
      {
        "label": "النماذج المحلية",
        "anchor": "local-models"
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
            "text": "AIPOCH Open-Science منصة بحث مفتوحة المصدر تشغّل مهام الوكيل ودفاتر Python وR وعمليات البحث في الأدبيات وتسجّل كيف أُنتجت كل نتيجة."
          },
          {
            "type": "plain-terms",
            "text": "تصف مهمة بحثية، فيعمل الوكيل داخل مشروع على حاسوبك، ويمكن تتبّع كل شكل أو جدول إلى الشيفرة والمدخلات."
          }
        ],
        "items": [
          "تصدّر حزمة .science أو فيلمًا بحثيًا مصحوبًا بتعليق صوتي ليتمكن الآخرون من فحص الخطوات المسجّلة.",
          "تتصل بمزوّدي السحابة أو ببوابة مخصصة أو بخوادم نماذج محلية؛ والنموذج من اختيارك.",
          "صدر الإصدار 1.4.7 في 22 ديسمبر 2026.",
          "تتوفر مثبّتات سطح المكتب لأنظمة macOS وWindows وLinux، ولا يلزم الطرفية.",
          "تنشر AIPOCH نتائج اختباراتها المرجعية الخاصة، ولم تعد PromptQuorum إنتاجها."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على AIPOCH Open-Science",
        "content": [
          "**نزّل المثبّت المناسب لنظامك من الصفحة الرسمية ثم اربط مزوّد نماذج في معالج الإعداد الأول.** على macOS يعمل أيضًا `brew install --cask open-science`، وعلى Windows `winget install --id AIPOCH.Open-Science --exact --source winget` (README)."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[aipoch.com/open-science](https://aipoch.com/open-science)"
          },
          {
            "البند": "صفحة التنزيل",
            "الرابط": "[تنزيل Open-Science](https://aipoch.com/open-science/download)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[aipoch/open-science على GitHub](https://github.com/aipoch/open-science)"
          },
          {
            "البند": "Windows",
            "الرابط": "[صفحة Microsoft Store](https://apps.microsoft.com/detail/XP99DM5G64X10X)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[توثيق AIPOCH](https://aipoch.com/docs/)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية AIPOCH](https://aipoch.com/privacy-policy)"
          },
          {
            "البند": "الشروط",
            "الرابط": "[شروط خدمة AIPOCH](https://aipoch.com/terms-of-service)"
          }
        ],
        "note": "يتوفر على Linux ملف AppImage وحزمة .deb لـ x64 وARM64؛ ويتطلب macOS الإصدار 12 أو أحدث. ويمكن تثبيت نسخة سطر الأوامر والمتصفح عبر npm مع Node.js 22.13.0 أو أحدث. تغطي سياسة الخصوصية موقع aipoch.com وخدمات AIPOCH ذات الصلة؛ ولم تتحقق PromptQuorum من الأجزاء المنطبقة على التطبيق المكتبي."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "AIPOCH Open-Science"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "AIPOCH Open-Science": "1.4.7"
          },
          {
            "البند": "آخر تحديث",
            "AIPOCH Open-Science": "23 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "AIPOCH Open-Science": "Apache-2.0"
          },
          {
            "البند": "المنصة",
            "AIPOCH Open-Science": "macOS 12+ وWindows 10/11 x64 وLinux x64 وARM64"
          },
          {
            "البند": "العتاد",
            "AIPOCH Open-Science": "غير مذكور؛ يعتمد على النموذج المتصل"
          },
          {
            "البند": "النماذج",
            "AIPOCH Open-Science": "مزوّدو السحابة وبوابة مخصصة وإعدادات محلية مسبقة"
          },
          {
            "البند": "السعر",
            "AIPOCH Open-Science": "مجاني؛ تكاليف المزوّد والحوسبة منفصلة"
          },
          {
            "البند": "الشركة",
            "AIPOCH Open-Science": "AIPOCH PTE. LTD.؛ الشروط تشير إلى قانون سنغافورة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aipoch-open-science",
        "title": "ماذا يفعل AIPOCH Open-Science",
        "content": [
          "**يجمع AIPOCH Open-Science في تطبيق مكتبي واحد وكيلًا بحثيًا ودفاتر Python وR وسجلًّا لكل خطوة.** تنشئ مشروعًا وتصف الهدف وترفق الملفات؛ يقرؤها الوكيل ويشغّل الشيفرة في Notebook ويعرض كل نتيجة مع عرض Provenance لمدخلاتها وشيفرتها وسجل تنفيذها.",
          "يذكر README مراجعة الأدبيات (الاستيراد من Zotero والبحث في PubMed) وتحليل البيانات وتتبّع النتائج وتسليمها في حزمة `.science`. تُفتح الحزمة للقراءة فقط على تثبيت آخر، حيث يُعدّ المستلم مزوّد النماذج الخاص به. ويحوّل Research Film محادثة مكتملة إلى عرض HTML أو MP4 بتعليق صوتي.",
          "هو مشروع مختلف عن [Open Science Desktop](/ar/power-local-llm/open-science-desktop-review) الذي له مشرف آخر ويُدرج بشكل منفصل."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "النماذج المحلية وطرق الاتصال",
        "content": [
          "**أضاف الإصدار 1.3.5 إعدادات مسبقة للنماذج المحلية لـ Ollama وLM Studio وllama.cpp وvLLM مع اكتشاف النماذج المحلية.** بحسب ملاحظات الإصدار، تُبقي هذه الإعدادات حركة البيانات على الجهاز أو الشبكة التي توجّهها إليها.",
          "يذكر الموقع أيضًا مزوّدين مدمجين وبوابة مخصصة متوافقة واشتراكات Claude أو Codex أو xAI المؤهلة."
        ],
        "columns": [
          "الخيار",
          "وجهة الطلبات"
        ],
        "rows": [
          {
            "الخيار": "Ollama وLM Studio وllama.cpp وvLLM",
            "وجهة الطلبات": "جهازك أو شبكتك"
          },
          {
            "الخيار": "إعدادات بوابات السحابة",
            "وجهة الطلبات": "مزوّد البوابة"
          },
          {
            "الخيار": "مزوّدو السحابة المدمجون",
            "وجهة الطلبات": "المزوّد الذي تختاره"
          },
          {
            "الخيار": "اشتراك Claude أو Codex أو xAI",
            "وجهة الطلبات": "مزوّد الاشتراك"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب المشروع، تبقى بيانات البحث والإعدادات وسجلات المصدر على حاسوبك ولا تُرفع السجلات تلقائيًا، لكن البيانات تغادر الجهاز كلما ربطت خدمة خارجية.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "ترسل طلبات النماذج الموجّه والسياق اللازم إلى المزوّد المختار؛ وترسل عمليات البحث على الويب والموصّلات البعيدة معاملاتها المعروضة إلى خدمات خارجية (README).",
          "وقد يتصل التطبيق أيضًا بخوادم التحديث وفهارس سوق المهارات وخدمات تنزيل بيئات التشغيل أو النماذج (README).",
          "تتراوح أوضاع الموافقة بين طلب الموافقة وFull access الذي يسمح تلقائيًا بالتعديلات والأوامر والشبكة والموصّلات؛ وينصح README بأضيق ملف صلاحيات يناسب المهمة.",
          "يشير المشروع إلى أن الموافقة على إجراء لا تجعل محتواه آمنًا: فقد تحاول المستندات غير الموثوقة ومخرجات الأدوات توجيه الوكيل (ملاحظات الأمان).",
          "تعرض AIPOCH نتائج اختبارات مرجعية من تشغيلاتها الخاصة بنماذج ومقاييس مختلفة؛ ولم تعد PromptQuorum إنتاجها."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AIPOCH Open-Science مقارنة بالبدائل",
        "content": [
          "تغطي هذه الأدوات جزءًا من المجال نفسه."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "AIPOCH Open-Science",
            "اخترها إذا": "تريد وكيلًا يسجّل الشيفرة والمدخلات والأدلة لكل نتيجة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Open Science Desktop](/ar/power-local-llm/open-science-desktop-review)",
            "اخترها إذا": "تريد منصة بحث مكتبية أخرى لها بيئة وكيل خاصة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Local Deep Research](/ar/power-local-llm/local-deep-research-review)",
            "اخترها إذا": "تريد أساسًا تقارير بحثية متعددة الخطوات مع مراجع",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[GPT Researcher](/ar/power-local-llm/gpt-researcher-review)",
            "اخترها إذا": "تريد وكيلًا يكتب تقارير بحثية مع مراجع",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل AIPOCH Open-Science مجاني؟",
            "a": "بحسب الموقع، البرنامج مجاني بترخيص Apache-2.0 دون ترخيص لكل مقعد؛ وقد يفرض مزوّدو النماذج الخارجية والخدمات العلمية والحوسبة رسومًا منفصلة."
          },
          {
            "q": "هل يحتاج إلى اتصال بالإنترنت؟",
            "a": "تُوجّه الإعدادات المحلية الوكيل إلى خادم على جهازك أو شبكتك، لكن البحث على الويب والموصّلات والتحديثات ومزوّدي السحابة تحتاج إلى اتصال."
          },
          {
            "q": "هل يمكنني مشاركة نتيجة مع شخص ليس لديه حساب نموذج؟",
            "a": "نعم. تُفتح حزمة `.science` كسجل للقراءة فقط دون تسجيل الدخول إلى مزوّد نماذج؛ ومتابعة العمل تتطلب نسخة قابلة للتحرير ومزوّدًا خاصًا بك."
          },
          {
            "q": "هل يوجد سطر أوامر؟",
            "a": "نعم. يمكن تثبيت واجهة سطر أوامر مستقلة مع واجهة ويب محلية عبر npm، ويمكن للوكلاء الخارجيين الاتصال عبر خوادم MCP."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب AIPOCH Open-Science الباحثين الذين يريدون وكيلًا يعمل في الدفاتر ويترك سجلًّا قابلًا للتتبّع، ويختارون نموذجهم ويدفعون ثمنه بأنفسهم أو يشغّلونه محليًا.",
          "التحفظات: لا يُذكر أي متطلب للعتاد، وتغادر البيانات الحاسوب عند استخدام نماذج سحابية أو موصّلات، ووضع Full access قوي الصلاحيات، ونتائج الاختبارات المرجعية من AIPOCH نفسها."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README على GitHub](https://github.com/aipoch/open-science) — الميزات وخيارات التثبيت وتدفق البيانات والاختبارات المرجعية.",
          "[موقع AIPOCH Open-Science](https://aipoch.com/open-science) — نظرة عامة على المنتج والترخيص وخيارات النماذج.",
          "[صفحة التنزيل](https://aipoch.com/open-science/download) — المثبّتات لكل منصة.",
          "[الإصدار 1.4.7](https://github.com/aipoch/open-science/releases/tag/v1.4.7) — الإصدار والتاريخ.",
          "[الإصدار 1.3.5](https://github.com/aipoch/open-science/releases/tag/v1.3.5) — الإعدادات المحلية المسبقة وملاحظة تدفق البيانات.",
          "[نموذج الأمان](https://github.com/aipoch/open-science/blob/main/docs/security.md) — تدفقات البيانات والموافقات.",
          "[سياسة الخصوصية](https://aipoch.com/privacy-policy) و[شروط الخدمة](https://aipoch.com/terms-of-service) — الشركة والقانون المطبّق."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Open Science Desktop](/ar/power-local-llm/open-science-desktop-review) — منصة بحث مكتبية أخرى.",
          "[مراجعة Local Deep Research](/ar/power-local-llm/local-deep-research-review) — بحث موثّق بالمراجع ذاتي الاستضافة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "heroImage": "/images/aipoch-open-science-review-hero-ko.webp",
    "title": "AIPOCH Open-Science 리뷰: 로컬 모델을 지원하는 연구 워크벤치",
    "seoTitle": "AIPOCH Open-Science 리뷰: 로컬 모델 지원 연구 도구",
    "intro": "AIPOCH Open-Science는 연구 프로젝트용 오픈소스 데스크톱 앱입니다. 에이전트가 파일을 읽고 Python과 R을 실행하며 문헌을 검색하고, 각 결과가 어떻게 나왔는지 기록합니다. 모델은 직접 고르며 Ollama나 LM Studio를 통한 로컬 모델도 쓸 수 있습니다. 설치, 로컬 모델 지원, 컴퓨터 밖으로 나가는 데이터, 비교 대상을 정리합니다.",
    "metaDescription": "AIPOCH Open-Science는 macOS·Windows·Linux용 Apache-2.0 연구 워크벤치로, Python/R 노트북, .science 패키지, 로컬 모델 프리셋을 제공합니다.",
    "twitterDescription": "AIPOCH Open-Science 리뷰: Python·R, 출처 기록, 로컬 모델 프리셋을 갖춘 연구 워크벤치. 출처는 확인했으며 직접 테스트는 하지 않았습니다.",
    "audience": "작업 기록을 남기는 에이전트를 원하고 모델 제공업체나 로컬 모델 서버를 연결할 수 있는 연구자와 데이터 작업이 많은 학생입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aipoch open-science review",
    "targetKeywords": [
      "aipoch open-science 리뷰",
      "aipoch open science",
      "AI 연구 워크벤치",
      "오픈소스 연구 에이전트",
      "로컬 AI 연구 어시스턴트"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**AIPOCH Open-Science는 에이전트가 Python과 R로 연구 작업을 실행하고 각 결과의 근거를 기록하는 오픈소스 데스크톱 워크벤치입니다.** 프로젝트에 따르면 프로젝트 데이터는 내 컴퓨터에 보관되며 Ollama 같은 로컬 모델 서버도 쓸 수 있지만, 모델 요청은 선택한 제공업체로 전송됩니다. 이 리뷰는 공식 웹사이트, README, 릴리스 노트를 바탕으로 하며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "AIPOCH Open-Science에서 로컬 모델을 쓸 수 있습니까?",
        "answer": "네. 릴리스 노트에 따르면 1.3.5 버전에서 Ollama, LM Studio, llama.cpp, vLLM 프리셋과 로컬 모델 검색이 추가되었습니다.",
        "bullets": [
          "Apache-2.0이며 무료입니다. 모델 제공업체와 컴퓨팅 서비스는 별도로 요금을 받을 수 있습니다.",
          "macOS·Windows·Linux 설치 파일과 함께 Homebrew, WinGet, npm 명령줄 버전이 있습니다.",
          "모델 요청, 웹 검색, 커넥터는 선택한 서비스로 데이터를 보냅니다."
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
        "label": "AIPOCH Open-Science 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-aipoch-open-science"
      },
      {
        "label": "로컬 모델",
        "anchor": "local-models"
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
            "text": "AIPOCH Open-Science는 에이전트 작업, Python·R 노트북, 문헌 검색을 실행하고 각 결과가 만들어진 과정을 기록하는 오픈소스 연구 워크벤치입니다."
          },
          {
            "type": "plain-terms",
            "text": "연구 작업을 설명하면 에이전트가 내 컴퓨터의 프로젝트에서 작업하고, 모든 그림과 표는 코드와 입력까지 거슬러 확인할 수 있습니다."
          }
        ],
        "items": [
          ".science 패키지나 내레이션이 있는 Research Film을 내보내 다른 사람이 기록된 단계를 살펴볼 수 있습니다.",
          "클라우드 제공업체, 사용자 지정 게이트웨이, 로컬 모델 서버에 연결할 수 있으며 모델은 직접 고릅니다.",
          "1.4.7 버전은 2026년 12월 22일에 공개되었습니다.",
          "macOS·Windows·Linux용 데스크톱 설치 파일이 있으며 터미널은 필수가 아닙니다.",
          "AIPOCH는 자체 벤치마크 결과를 공개하며 PromptQuorum은 재현하지 않았습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "AIPOCH Open-Science 받기",
        "content": [
          "**공식 페이지에서 내 시스템용 설치 파일을 받은 뒤 첫 실행 마법사에서 모델 제공업체를 연결합니다.** macOS에서는 `brew install --cask open-science`, Windows에서는 `winget install --id AIPOCH.Open-Science --exact --source winget`도 쓸 수 있습니다(README)."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[aipoch.com/open-science](https://aipoch.com/open-science)"
          },
          {
            "항목": "다운로드 페이지",
            "링크": "[Open-Science 다운로드](https://aipoch.com/open-science/download)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 aipoch/open-science](https://github.com/aipoch/open-science)"
          },
          {
            "항목": "Windows",
            "링크": "[Microsoft Store 페이지](https://apps.microsoft.com/detail/XP99DM5G64X10X)"
          },
          {
            "항목": "문서",
            "링크": "[AIPOCH 문서](https://aipoch.com/docs/)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[AIPOCH 개인정보 처리방침](https://aipoch.com/privacy-policy)"
          },
          {
            "항목": "이용약관",
            "링크": "[AIPOCH 이용약관](https://aipoch.com/terms-of-service)"
          }
        ],
        "note": "Linux는 x64와 ARM64용 AppImage와 .deb이 있으며, macOS는 12 이상이 필요합니다. 명령줄·브라우저 버전은 npm과 Node.js 22.13.0 이상으로 설치합니다. 개인정보 처리방침은 aipoch.com과 관련 AIPOCH 서비스를 다루며, 데스크톱 앱에 어느 부분이 적용되는지는 PromptQuorum이 확인하지 않았습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "AIPOCH Open-Science"
        ],
        "rows": [
          {
            "항목": "버전",
            "AIPOCH Open-Science": "1.4.7"
          },
          {
            "항목": "최근 업데이트",
            "AIPOCH Open-Science": "2026년 12월 23일"
          },
          {
            "항목": "라이선스",
            "AIPOCH Open-Science": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "AIPOCH Open-Science": "macOS 12+, Windows 10/11 x64, Linux x64·ARM64"
          },
          {
            "항목": "사양",
            "AIPOCH Open-Science": "명시되지 않음. 연결하는 모델에 따라 다름"
          },
          {
            "항목": "모델",
            "AIPOCH Open-Science": "클라우드 제공업체, 사용자 지정 게이트웨이, 로컬 프리셋"
          },
          {
            "항목": "가격",
            "AIPOCH Open-Science": "무료. 제공업체·컴퓨팅 비용은 별도"
          },
          {
            "항목": "회사",
            "AIPOCH Open-Science": "AIPOCH PTE. LTD., 약관은 싱가포르 법을 언급"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aipoch-open-science",
        "title": "AIPOCH Open-Science의 기능",
        "content": [
          "**AIPOCH Open-Science는 연구 에이전트, Python·R 노트북, 모든 단계의 기록을 하나의 데스크톱 앱에 담습니다.** 프로젝트를 만들고 목표를 설명한 뒤 파일을 첨부하면, 에이전트가 파일을 읽고 Notebook에서 코드를 실행하며 입력·코드·실행 기록을 보여 주는 Provenance 보기와 함께 각 결과를 표시합니다.",
          "README에는 문헌 검토(Zotero 가져오기, PubMed 검색), 데이터 분석, 결과 추적, `.science` 패키지로 전달하기가 나와 있습니다. 패키지는 다른 설치본에서 읽기 전용으로 열리며, 받는 사람이 자신의 모델 제공업체를 설정합니다. Research Film은 완료된 대화를 내레이션이 있는 HTML 또는 MP4 발표 자료로 만듭니다.",
          "[Open Science Desktop](/ko/power-local-llm/open-science-desktop-review)과는 유지관리자가 다른 별개의 프로젝트이며 따로 수록되어 있습니다."
        ]
      },
      "details": {
        "id": "local-models",
        "title": "로컬 모델과 연결 방식",
        "content": [
          "**1.3.5 버전에서 Ollama, LM Studio, llama.cpp, vLLM용 로컬 모델 프리셋과 로컬 모델 검색이 추가되었습니다.** 릴리스 노트에 따르면 이 프리셋은 지정한 컴퓨터나 네트워크 안에 트래픽을 유지합니다.",
          "웹사이트에는 기본 제공 업체, 호환되는 사용자 지정 게이트웨이, 사용 가능한 Claude·Codex·xAI 구독도 나와 있습니다."
        ],
        "columns": [
          "선택지",
          "요청이 가는 곳"
        ],
        "rows": [
          {
            "선택지": "Ollama, LM Studio, llama.cpp, vLLM",
            "요청이 가는 곳": "내 컴퓨터 또는 네트워크"
          },
          {
            "선택지": "클라우드 게이트웨이 프리셋",
            "요청이 가는 곳": "게이트웨이 제공업체"
          },
          {
            "선택지": "기본 제공 클라우드 업체",
            "요청이 가는 곳": "선택한 제공업체"
          },
          {
            "선택지": "Claude·Codex·xAI 구독",
            "요청이 가는 곳": "구독 제공업체"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트에 따르면 연구 데이터, 설정, 출처 기록은 내 컴퓨터에 보관되고 로그는 자동으로 업로드되지 않지만, 외부 서비스를 연결하면 데이터가 컴퓨터 밖으로 나갑니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "모델 요청은 프롬프트와 필요한 맥락을 선택한 제공업체로 보내며, 웹 검색과 원격 커넥터는 표시되는 매개변수를 외부 서비스로 보냅니다(README).",
          "앱은 업데이트 서버, 스킬 마켓 카탈로그, 런타임·모델 다운로드 서비스에도 접속할 수 있습니다(README).",
          "승인 모드는 매번 승인을 요청하는 방식부터 편집·명령·네트워크·커넥터를 자동 허용하는 Full access까지 있으며, README는 작업에 맞는 가장 좁은 설정을 권합니다.",
          "프로젝트는 작업을 승인해도 그 내용이 안전해지는 것은 아니며, 신뢰할 수 없는 문서와 도구 출력이 에이전트를 엉뚱한 방향으로 유도할 수 있다고 밝힙니다(보안 설명).",
          "AIPOCH는 자체 실행에서 나온 벤치마크 점수를 공개하며 모델과 지표가 서로 다릅니다. PromptQuorum은 재현하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "AIPOCH Open-Science와 대안 비교",
        "content": [
          "다음 도구들은 같은 영역의 일부를 다룹니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "AIPOCH Open-Science",
            "이럴 때 선택": "결과마다 코드·입력·근거를 기록하는 에이전트가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Open Science Desktop](/ko/power-local-llm/open-science-desktop-review)",
            "이럴 때 선택": "자체 에이전트 런타임을 가진 다른 데스크톱 연구 도구가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Local Deep Research](/ko/power-local-llm/local-deep-research-review)",
            "이럴 때 선택": "출처가 달린 다단계 리서치 보고서가 주 목적일 때",
            "가격": "무료"
          },
          {
            "도구": "[GPT Researcher](/ko/power-local-llm/gpt-researcher-review)",
            "이럴 때 선택": "출처가 달린 리서치 보고서를 쓰는 에이전트가 필요할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "AIPOCH Open-Science는 무료입니까?",
            "a": "웹사이트에 따르면 소프트웨어는 Apache-2.0으로 좌석 라이선스 없이 무료입니다. 외부 모델, 과학 데이터 서비스, 컴퓨팅 제공업체는 별도로 요금을 받을 수 있습니다."
          },
          {
            "q": "인터넷 연결이 필요합니까?",
            "a": "로컬 모델 프리셋은 내 컴퓨터나 네트워크의 서버를 가리키지만, 웹 검색, 커넥터, 업데이트, 클라우드 제공업체에는 연결이 필요합니다."
          },
          {
            "q": "모델 계정이 없는 사람에게 결과를 공유할 수 있습니까?",
            "a": "네. `.science` 패키지는 모델 제공업체에 로그인하지 않아도 읽기 전용 기록으로 열립니다. 작업을 이어 가려면 편집 가능한 포크와 본인의 제공업체가 필요합니다."
          },
          {
            "q": "명령줄이 있습니까?",
            "a": "네. 로컬 웹 인터페이스가 있는 독립 실행형 CLI를 npm으로 설치할 수 있고, 외부 에이전트는 MCP 서버로 연결할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "AIPOCH Open-Science는 노트북에서 작업하며 추적 가능한 기록을 남기는 에이전트를 원하고, 모델을 직접 고르고 비용을 내거나 로컬에서 실행할 수 있는 연구자에게 어울립니다.",
          "유의할 점은 하드웨어 요건이 명시되지 않았다는 것, 클라우드 모델이나 커넥터를 쓰면 데이터가 컴퓨터 밖으로 나간다는 것, Full access 모드의 권한이 강하다는 것, 벤치마크 점수가 AIPOCH 자체 결과라는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/aipoch/open-science) — 기능, 설치 방법, 데이터 흐름, 벤치마크.",
          "[AIPOCH Open-Science 웹사이트](https://aipoch.com/open-science) — 제품 개요, 라이선스, 모델 선택지.",
          "[다운로드 페이지](https://aipoch.com/open-science/download) — 플랫폼별 설치 파일.",
          "[1.4.7 릴리스](https://github.com/aipoch/open-science/releases/tag/v1.4.7) — 버전과 날짜.",
          "[1.3.5 릴리스](https://github.com/aipoch/open-science/releases/tag/v1.3.5) — 로컬 모델 프리셋과 데이터 흐름 안내.",
          "[보안 모델](https://github.com/aipoch/open-science/blob/main/docs/security.md) — 데이터 흐름과 승인.",
          "[개인정보 처리방침](https://aipoch.com/privacy-policy)과 [이용약관](https://aipoch.com/terms-of-service) — 회사와 준거법."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Open Science Desktop 리뷰](/ko/power-local-llm/open-science-desktop-review) — 또 다른 데스크톱 연구 도구.",
          "[Local Deep Research 리뷰](/ko/power-local-llm/local-deep-research-review) — 자체 호스팅 출처 기반 리서치.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
