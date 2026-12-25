// Nanocoder Review: open-source terminal coding agent by the Nano Collective
// Slug: nanocoder-review
// Facts read 2026-12-25: nanocollective.org (nanocoder page, privacy), github.com/Nano-Collective/nanocoder (README, LICENSE MIT, docs: installation, configuration, development modes, tune, providers, Ollama, VS Code extension; releases v1.32.0; commits), npm registry. Not hands-on tested. No pictures (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "originalSource": "https://docs.nanocollective.org/nanocoder",
    "nugget": {
      "angle": "shell sandbox is off by default",
      "fact": "The configuration docs say shell commands run with the full user privileges unless nanocoder.sandbox is set to true; the default is off and Windows is not supported.",
      "sourceUrl": "https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md",
      "readDate": "2026-12-25"
    },
    "title": "Nanocoder Review: The Shell Sandbox Is Off by Default",
    "seoTitle": "Nanocoder Review: Shell Sandbox Is Off by Default",
    "intro": "[Nanocoder](https://docs.nanocollective.org/nanocoder) is an MIT-licensed coding agent for the terminal, built by the Nano Collective. You bring the model: a local one through Ollama, LM Studio or llama.cpp, or a cloud provider. One fact to know before you start is that shell commands are not sandboxed unless you switch that on. This review is based on the website, repository and documentation; PromptQuorum has not installed or tested Nanocoder.",
    "metaDescription": "Nanocoder is a free MIT terminal coding agent for local or cloud models. Its shell sandbox is off by default. Setup, small-model limits and modes checked.",
    "twitterDescription": "Nanocoder review: MIT terminal coding agent for local or cloud models. The shell sandbox is off by default. Sources read, not tested.",
    "audience": "Developers who want a terminal coding agent with a local model and need the safety and setup facts first.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nanocoder review",
    "targetKeywords": [
      "nanocoder review",
      "nanocoder ollama",
      "nanocoder sandbox",
      "nanocoder install",
      "nanocollective nanocoder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Nanocoder is a free, MIT-licensed terminal coding agent that uses local models or cloud providers.** Before you give it work, note that, according to its configuration docs, shell commands run with your full user privileges unless you enable the sandbox, and the sandbox is not supported on Windows.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Nanocoder work with local models?",
        "answer": "Yes, according to its documentation: Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI and other local servers, next to cloud providers.",
        "bullets": [
          "MIT licence; installs with npm (Node.js 22 or newer), Homebrew or Nix.",
          "Latest release read: v1.32.0, published on 4 November 2026.",
          "A VS Code extension is included in the project."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Nanocoder",
        "anchor": "before-you-install"
      },
      {
        "label": "Get Nanocoder",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Nanocoder Does",
        "anchor": "what-is"
      },
      {
        "label": "Models and Local Use",
        "anchor": "models-and-local-use"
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
            "text": "Nanocoder is an open-source coding agent for the terminal that works with local or cloud models."
          },
          {
            "type": "plain-terms",
            "text": "You start it in a project folder, pick a model and describe a task. It reads and edits files and runs commands; the mode you choose decides when it asks first."
          }
        ],
        "items": [
          "Free and MIT-licensed, built by the Nano Collective.",
          "Local models through Ollama, llama.cpp, LM Studio and other servers, or cloud providers.",
          "Five modes, from approval before every change to yolo mode without prompts.",
          "The shell sandbox is off by default and not available on Windows."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Nanocoder",
        "content": "**Decide how much freedom the agent gets before the first task.**",
        "items": [
          "Sandbox: the [configuration docs](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) say shell commands run with your full user privileges unless nanocoder.sandbox is true. Even then the command can read the rest of your files, and Windows is not supported.",
          "Modes: the [mode docs](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) say yolo mode runs every tool without a prompt; non-interactive run mode defaults to auto-accept.",
          "Small local models: the [tune docs](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) say the automatic tool profile reduces the tools for models up to 15B parameters and hides MCP tools there.",
          "Ollama: its [setup page](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) warns that Ollama’s default context window is too small for agent work and shows how to raise it.",
          "Data: with a cloud provider, your prompts and code context go to that provider."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Nanocoder."
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Nanocoder",
        "content": [
          "**Install Nanocoder with one command, then run nanocoder in your project folder.** The line is npm install -g @nanocollective/nanocoder; Homebrew works on macOS and Linux, and Nix flakes are also documented."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://docs.nanocollective.org/nanocoder)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        "note": "The npm package requires Node.js 22 or newer. No memory requirement is stated for the tool itself; it depends on the model you run."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Nanocoder"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Nanocoder": "v1.32.0"
          },
          {
            "Attribute": "Last updated",
            "Nanocoder": "Release 4 November 2026; latest code change read 23 December 2026"
          },
          {
            "Attribute": "Licence",
            "Nanocoder": "MIT"
          },
          {
            "Attribute": "Platforms",
            "Nanocoder": "macOS, Linux, Windows"
          },
          {
            "Attribute": "Price",
            "Nanocoder": "Free; model costs depend on your provider"
          },
          {
            "Attribute": "Maker",
            "Nanocoder": "Nano Collective"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Nanocoder Does",
        "content": [
          "**Nanocoder is a coding agent that reads and edits files and runs shell commands from your terminal.** The documentation lists plan and architect review modes, checkpoints, subagents, custom commands and tools, hooks, MCP support and a code review command.",
          "The VS Code extension adds a sidebar chat with diff previews and starts the agent for you."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Models and Local Use",
        "content": [
          "**Nanocoder is hybrid: you choose the provider.** The maker says your codebase does not leave your machine unless you send it to an API you chose."
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Local providers",
            "What the project says": "Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI, llama-swap, Rapid-MLX, Atomic Chat"
          },
          {
            "Item": "Cloud providers",
            "What the project says": "OpenRouter, Anthropic, Google, OpenAI, Mistral, Groq and others"
          },
          {
            "Item": "Modes",
            "What the project says": "Normal, auto-accept, yolo, plan, architect"
          },
          {
            "Item": "Extensions",
            "What the project says": "MCP servers, custom tools, skills, hooks, VS Code"
          },
          {
            "Item": "Cost of the tool",
            "What the project says": "No paid tiers, according to the README"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The project states that it sends no telemetry with your prompts.** We did not inspect network traffic to check this."
        ],
        "items": [
          "The [privacy policy](https://nanocollective.org/privacy) covers the website only, not the app.",
          "According to the sandbox docs, custom tools and MCP servers are not sandboxed.",
          "A small set of destructive commands is refused in every mode, but the docs call this no security boundary.",
          "The maker is a community collective; no company, address or governing law was found."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nanocoder vs. Alternatives",
        "content": [
          "These terminal coding agents are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Nanocoder",
            "Pick it when": "You want a community-built terminal agent with a VS Code sidebar",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[OpenCode](/power-local-llm/opencode-review)",
            "Pick it when": "You want a terminal-first agent with 75+ model providers",
            "Price": "Free core; paid hosted models; MIT"
          },
          {
            "Tool": "[Aider](/power-local-llm/aider-review)",
            "Pick it when": "You want a terminal pair programmer with git-native diffs",
            "Price": "Free; Apache 2.0"
          },
          {
            "Tool": "[Crush](/power-local-llm/crush-review)",
            "Pick it when": "You want a polished terminal agent and accept a source-available licence",
            "Price": "Free; FSL-1.1-MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Nanocoder free?",
            "a": "Yes, the tool is MIT-licensed with no paid tiers. A cloud provider bills you for model use."
          },
          {
            "q": "Does Nanocoder work offline?",
            "a": "With a local model the model calls stay on your machine; web search and fetch tools use the network."
          },
          {
            "q": "Is Nanocoder safe to run?",
            "a": "It can run commands as you. The sandbox and normal mode reduce the risk but do not remove it; this is not security advice."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Nanocoder suits developers who want an open-source terminal agent that runs with local models and a VS Code sidebar.",
          "Turn on the sandbox on macOS or Linux, keep normal mode for unfamiliar code, and raise the context size for Ollama."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Nanocoder page](https://docs.nanocollective.org/nanocoder) — official project page.",
          "[GitHub README](https://github.com/Nano-Collective/nanocoder) — providers, install and project principles.",
          "[Configuration docs](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — sandbox behaviour.",
          "[Development modes](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — approval modes.",
          "[Tune docs](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — tool profiles for small models.",
          "[Releases](https://github.com/Nano-Collective/nanocoder/releases) — version v1.32.0 and date.",
          "[Privacy policy](https://nanocollective.org/privacy) — website data handling."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenCode review](/power-local-llm/opencode-review) — another open-source terminal agent.",
          "[Aider review](/power-local-llm/aider-review) — terminal pair programming.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Nanocoder Review: Die Shell-Sandbox ist standardmäßig aus",
    "seoTitle": "Nanocoder Review: Shell-Sandbox ist zunächst aus",
    "intro": "[Nanocoder](https://docs.nanocollective.org/nanocoder) ist ein Coding-Agent fürs Terminal unter MIT-Lizenz vom Nano Collective. Das Modell bringen Sie mit: lokal über Ollama, LM Studio oder llama.cpp oder von einem Cloud-Anbieter. Wichtig vor dem Start: Shell-Befehle laufen nur dann in einer Sandbox, wenn Sie diese einschalten. Grundlage sind Website, Repository und Dokumentation; PromptQuorum hat Nanocoder nicht installiert oder getestet.",
    "metaDescription": "Nanocoder ist ein freier MIT-Coding-Agent fürs Terminal mit lokalen oder Cloud-Modellen. Die Shell-Sandbox ist aus. Setup, Grenzen und Modi geprüft.",
    "twitterDescription": "Nanocoder Review: MIT-Coding-Agent fürs Terminal mit lokalen oder Cloud-Modellen. Die Shell-Sandbox ist standardmäßig aus. Nicht getestet.",
    "audience": "Entwickler, die einen Terminal-Agenten mit lokalem Modell wollen und zuerst Sicherheit und Einrichtung kennen müssen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nanocoder review",
    "targetKeywords": [
      "nanocoder review",
      "nanocoder ollama",
      "nanocoder sandbox",
      "nanocoder installieren",
      "nanocollective nanocoder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Nanocoder ist ein kostenloser Coding-Agent fürs Terminal unter MIT-Lizenz, der lokale Modelle oder Cloud-Anbieter nutzt.** Bevor Sie ihm Aufgaben geben: Laut Konfigurationsdokumentation laufen Shell-Befehle mit Ihren vollen Benutzerrechten, solange die Sandbox nicht aktiviert ist, und unter Windows wird die Sandbox nicht unterstützt.",
    "quickAnswerTop": {
      "de": {
        "question": "Arbeitet Nanocoder mit lokalen Modellen?",
        "answer": "Ja, laut Dokumentation: Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI und weitere lokale Server, neben Cloud-Anbietern.",
        "bullets": [
          "MIT-Lizenz; Installation über npm (Node.js 22 oder neuer), Homebrew oder Nix.",
          "Zuletzt gelesene Version: v1.32.0 vom 4. November 2026.",
          "Das Projekt enthält eine VS-Code-Erweiterung."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Nanocoder installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Nanocoder bekommen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Nanocoder macht",
        "anchor": "what-is"
      },
      {
        "label": "Modelle und lokale Nutzung",
        "anchor": "models-and-local-use"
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
            "text": "Nanocoder ist ein Open-Source-Coding-Agent fürs Terminal, der mit lokalen oder Cloud-Modellen arbeitet."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten ihn im Projektordner, wählen ein Modell und beschreiben eine Aufgabe. Er liest und ändert Dateien und führt Befehle aus; der Modus entscheidet, wann er vorher fragt."
          }
        ],
        "items": [
          "Kostenlos und unter MIT-Lizenz, entwickelt vom Nano Collective.",
          "Lokale Modelle über Ollama, llama.cpp, LM Studio und weitere Server oder Cloud-Anbieter.",
          "Fünf Modi, von Freigabe vor jeder Änderung bis zum Yolo-Modus ohne Abfragen.",
          "Die Shell-Sandbox ist standardmäßig aus und unter Windows nicht verfügbar."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Nanocoder installieren",
        "content": "**Legen Sie vor der ersten Aufgabe fest, wie viel Freiheit der Agent bekommt.**",
        "items": [
          "Sandbox: Laut [Konfigurationsdokumentation](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) laufen Shell-Befehle mit Ihren vollen Rechten, solange nanocoder.sandbox nicht auf true steht. Auch dann kann der Befehl Ihre übrigen Dateien lesen; Windows wird nicht unterstützt.",
          "Modi: Laut [Modus-Dokumentation](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) führt der Yolo-Modus jedes Werkzeug ohne Abfrage aus; der nicht interaktive run-Modus nutzt standardmäßig auto-accept.",
          "Kleine lokale Modelle: Laut [Tune-Dokumentation](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) reduziert das automatische Werkzeugprofil die Werkzeuge für Modelle bis 15 Mrd. Parameter und blendet dort MCP-Werkzeuge aus.",
          "Ollama: Die [Einrichtungsseite](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) warnt, dass Ollamas Standard-Kontextfenster für Agentenarbeit zu klein ist, und zeigt, wie man es vergrößert.",
          "Daten: Bei einem Cloud-Anbieter gehen Eingaben und Code-Kontext an diesen Anbieter."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Nanocoder nicht installiert oder getestet."
      },
      "getIt": {
        "id": "get-it",
        "title": "Nanocoder bekommen",
        "content": [
          "**Installieren Sie Nanocoder mit einem Befehl und starten Sie dann nanocoder im Projektordner.** Der Befehl lautet npm install -g @nanocollective/nanocoder; Homebrew geht unter macOS und Linux, Nix Flakes sind ebenfalls dokumentiert."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[Website](https://docs.nanocollective.org/nanocoder)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        "note": "Das npm-Paket verlangt Node.js 22 oder neuer. Eine Speicheranforderung für das Werkzeug selbst wird nicht genannt; sie hängt vom Modell ab."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Nanocoder"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Nanocoder": "v1.32.0"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Nanocoder": "Version vom 4. November 2026; letzte gelesene Codeänderung 23. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Nanocoder": "MIT"
          },
          {
            "Merkmal": "Plattformen",
            "Nanocoder": "macOS, Linux, Windows"
          },
          {
            "Merkmal": "Preis",
            "Nanocoder": "Kostenlos; Modellkosten je nach Anbieter"
          },
          {
            "Merkmal": "Entwickler",
            "Nanocoder": "Nano Collective"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Nanocoder macht",
        "content": [
          "**Nanocoder ist ein Coding-Agent, der vom Terminal aus Dateien liest und ändert und Shell-Befehle ausführt.** Die Dokumentation nennt Plan- und Architect-Modus, Checkpoints, Unteragenten, eigene Befehle und Werkzeuge, Hooks, MCP-Unterstützung und einen Code-Review-Befehl.",
          "Die VS-Code-Erweiterung ergänzt einen Seitenleisten-Chat mit Diff-Vorschau und startet den Agenten selbst."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelle und lokale Nutzung",
        "content": [
          "**Nanocoder ist hybrid: Sie wählen den Anbieter.** Laut Hersteller verlässt Ihr Code den Rechner nur, wenn Sie ihn an eine von Ihnen gewählte API senden."
        ],
        "columns": [
          "Angebot",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Angebot": "Lokale Anbieter",
            "Laut Projekt": "Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI, llama-swap, Rapid-MLX, Atomic Chat"
          },
          {
            "Angebot": "Cloud-Anbieter",
            "Laut Projekt": "OpenRouter, Anthropic, Google, OpenAI, Mistral, Groq und weitere"
          },
          {
            "Angebot": "Modi",
            "Laut Projekt": "Normal, auto-accept, yolo, plan, architect"
          },
          {
            "Angebot": "Erweiterungen",
            "Laut Projekt": "MCP-Server, eigene Werkzeuge, Skills, Hooks, VS Code"
          },
          {
            "Angebot": "Kosten des Werkzeugs",
            "Laut Projekt": "Laut README keine Bezahlstufen"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Projekt wird keine Telemetrie mit Ihren Eingaben versendet.** Den Netzwerkverkehr haben wir nicht geprüft."
        ],
        "items": [
          "Die [Datenschutzerklärung](https://nanocollective.org/privacy) betrifft nur die Website, nicht die App.",
          "Laut Sandbox-Dokumentation laufen eigene Werkzeuge und MCP-Server nicht in der Sandbox.",
          "Einige zerstörerische Befehle werden in jedem Modus abgelehnt; die Dokumentation nennt das keine Sicherheitsgrenze.",
          "Hinter dem Projekt steht ein Community-Kollektiv; Firma, Adresse oder anwendbares Recht haben wir nicht gefunden."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nanocoder im Vergleich mit Alternativen",
        "content": [
          "Diese Terminal-Coding-Agenten stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Nanocoder",
            "Wählen, wenn": "Sie wollen einen von der Community gebauten Terminal-Agenten mit VS-Code-Seitenleiste",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[OpenCode](/de/power-local-llm/opencode-review)",
            "Wählen, wenn": "Sie wollen einen Terminal-Agenten mit über 75 Modellanbietern",
            "Preis": "Kern kostenlos; bezahlte gehostete Modelle; MIT"
          },
          {
            "Werkzeug": "[Aider](/de/power-local-llm/aider-review)",
            "Wählen, wenn": "Sie wollen Pair Programming im Terminal mit Git-nativen Diffs",
            "Preis": "Kostenlos; Apache 2.0"
          },
          {
            "Werkzeug": "[Crush](/de/power-local-llm/crush-review)",
            "Wählen, wenn": "Sie wollen einen ausgefeilten Terminal-Agenten und akzeptieren eine Source-available-Lizenz",
            "Preis": "Kostenlos; FSL-1.1-MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Nanocoder kostenlos?",
            "a": "Ja, das Werkzeug steht unter MIT-Lizenz ohne Bezahlstufen. Ein Cloud-Anbieter rechnet die Modellnutzung ab."
          },
          {
            "q": "Funktioniert Nanocoder offline?",
            "a": "Mit lokalem Modell bleiben die Modellaufrufe auf Ihrem Rechner; Websuche und Abruf nutzen das Netz."
          },
          {
            "q": "Ist Nanocoder sicher?",
            "a": "Er kann Befehle in Ihrem Namen ausführen. Sandbox und Normalmodus senken das Risiko, beseitigen es aber nicht; dies ist keine Sicherheitsberatung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Nanocoder passt zu Entwicklern, die einen Open-Source-Terminal-Agenten mit lokalen Modellen und VS-Code-Seitenleiste wollen.",
          "Aktivieren Sie unter macOS oder Linux die Sandbox, bleiben Sie bei fremdem Code im Normalmodus und vergrößern Sie den Kontext für Ollama."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Nanocoder-Seite](https://docs.nanocollective.org/nanocoder) — offizielle Projektseite.",
          "[README auf GitHub](https://github.com/Nano-Collective/nanocoder) — Anbieter, Installation und Grundsätze.",
          "[Konfigurationsdokumentation](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — Verhalten der Sandbox.",
          "[Entwicklungsmodi](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — Freigabemodi.",
          "[Tune-Dokumentation](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — Werkzeugprofile für kleine Modelle.",
          "[Releases](https://github.com/Nano-Collective/nanocoder/releases) — Version v1.32.0 und Datum.",
          "[Datenschutzerklärung](https://nanocollective.org/privacy) — Daten auf der Website."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[OpenCode im Überblick](/de/power-local-llm/opencode-review) — ein weiterer Open-Source-Terminal-Agent.",
          "[Aider im Überblick](/de/power-local-llm/aider-review) — Pair Programming im Terminal.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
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
    "theme": "Overview & Reference",
    "title": "Nanocoder : le bac à sable du shell est désactivé",
    "seoTitle": "Nanocoder : le bac à sable du shell est désactivé",
    "intro": "[Nanocoder](https://docs.nanocollective.org/nanocoder) est un agent de code pour le terminal, sous licence MIT, créé par le Nano Collective. Vous apportez le modèle : local avec Ollama, LM Studio ou llama.cpp, ou chez un fournisseur cloud. À savoir avant de commencer : les commandes shell ne sont isolées que si vous l’activez. Cette fiche repose sur le site, le dépôt et la documentation ; PromptQuorum n’a ni installé ni testé Nanocoder.",
    "metaDescription": "Nanocoder, agent de code MIT pour terminal avec modèles locaux ou cloud. Son bac à sable shell est désactivé par défaut. Installation et limites vérifiées.",
    "twitterDescription": "Nanocoder : agent de code MIT pour terminal, modèles locaux ou cloud. Le bac à sable shell est désactivé par défaut. Non testé.",
    "audience": "Les développeurs qui veulent un agent en terminal avec un modèle local et ont d’abord besoin des faits de sécurité et d’installation.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nanocoder review",
    "targetKeywords": [
      "nanocoder avis",
      "nanocoder ollama",
      "nanocoder bac à sable",
      "installer nanocoder",
      "nanocollective nanocoder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Nanocoder est un agent de code gratuit sous licence MIT pour le terminal, avec des modèles locaux ou des fournisseurs cloud.** Avant de lui confier une tâche : selon la documentation de configuration, les commandes shell s’exécutent avec tous vos droits utilisateur tant que le bac à sable n’est pas activé, et Windows n’est pas pris en charge pour celui-ci.",
    "quickAnswerTop": {
      "fr": {
        "question": "Nanocoder fonctionne-t-il avec des modèles locaux ?",
        "answer": "Oui, selon sa documentation : Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI et d’autres serveurs locaux, en plus des fournisseurs cloud.",
        "bullets": [
          "Licence MIT ; installation par npm (Node.js 22 ou plus), Homebrew ou Nix.",
          "Dernière version lue : v1.32.0, publiée le 4 novembre 2026.",
          "Le projet inclut une extension VS Code."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Nanocoder",
        "anchor": "before-you-install"
      },
      {
        "label": "Obtenir Nanocoder",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Nanocoder",
        "anchor": "what-is"
      },
      {
        "label": "Modèles et usage local",
        "anchor": "models-and-local-use"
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
        "label": "À lire aussi",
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
            "text": "Nanocoder est un agent de code open source pour le terminal, avec des modèles locaux ou cloud."
          },
          {
            "type": "plain-terms",
            "text": "Vous le lancez dans le dossier du projet, choisissez un modèle et décrivez une tâche. Il lit et modifie des fichiers et lance des commandes ; le mode choisi décide quand il demande d’abord."
          }
        ],
        "items": [
          "Gratuit, sous licence MIT, développé par le Nano Collective.",
          "Modèles locaux via Ollama, llama.cpp, LM Studio et d’autres serveurs, ou fournisseurs cloud.",
          "Cinq modes, de l’approbation avant chaque changement au mode yolo sans demande.",
          "Le bac à sable shell est désactivé par défaut et absent sous Windows."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Nanocoder",
        "content": "**Décidez de la liberté laissée à l’agent avant la première tâche.**",
        "items": [
          "Bac à sable : la [documentation de configuration](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) indique que les commandes shell s’exécutent avec tous vos droits tant que nanocoder.sandbox n’est pas sur true. Même alors, la commande peut lire le reste de vos fichiers, et Windows n’est pas pris en charge.",
          "Modes : la [documentation des modes](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) indique que le mode yolo exécute tout outil sans demander ; le mode non interactif run est en auto-accept par défaut.",
          "Petits modèles locaux : la [documentation tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) indique que le profil automatique réduit les outils pour les modèles jusqu’à 15 milliards de paramètres et y masque les outils MCP.",
          "Ollama : sa [page de configuration](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) avertit que la fenêtre de contexte par défaut d’Ollama est trop petite pour un agent et montre comment l’agrandir.",
          "Données : avec un fournisseur cloud, vos demandes et le contexte de code vont chez lui."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Nanocoder."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Nanocoder",
        "content": [
          "**Installez Nanocoder avec une commande, puis lancez nanocoder dans le dossier du projet.** La commande est npm install -g @nanocollective/nanocoder ; Homebrew fonctionne sous macOS et Linux, et les flakes Nix sont aussi documentés."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://docs.nanocollective.org/nanocoder)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        "note": "Le paquet npm exige Node.js 22 ou plus récent. Aucune exigence de mémoire n’est indiquée pour l’outil ; elle dépend du modèle."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "Nanocoder"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Nanocoder": "v1.32.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "Nanocoder": "Version du 4 novembre 2026 ; dernière modification de code lue le 23 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Nanocoder": "MIT"
          },
          {
            "Critère": "Plateformes",
            "Nanocoder": "macOS, Linux, Windows"
          },
          {
            "Critère": "Prix",
            "Nanocoder": "Gratuit ; coût des modèles selon le fournisseur"
          },
          {
            "Critère": "Éditeur",
            "Nanocoder": "Nano Collective"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Nanocoder",
        "content": [
          "**Nanocoder lit et modifie des fichiers et lance des commandes depuis votre terminal.** La documentation cite les modes plan et architect, les points de contrôle, les sous-agents, des commandes et outils personnalisés, les hooks, le support MCP et une commande de revue de code.",
          "L’extension VS Code ajoute un chat latéral avec aperçu des diffs et démarre l’agent pour vous."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modèles et usage local",
        "content": [
          "**Nanocoder est hybride : vous choisissez le fournisseur.** L’éditeur indique que votre code ne quitte pas la machine sauf si vous l’envoyez à une API que vous avez choisie."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Fournisseurs locaux",
            "Selon le projet": "Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI, llama-swap, Rapid-MLX, Atomic Chat"
          },
          {
            "Élément": "Fournisseurs cloud",
            "Selon le projet": "OpenRouter, Anthropic, Google, OpenAI, Mistral, Groq et d’autres"
          },
          {
            "Élément": "Modes",
            "Selon le projet": "Normal, auto-accept, yolo, plan, architect"
          },
          {
            "Élément": "Extensions",
            "Selon le projet": "Serveurs MCP, outils personnalisés, skills, hooks, VS Code"
          },
          {
            "Élément": "Coût de l’outil",
            "Selon le projet": "Aucune offre payante, selon le README"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Le projet indique ne pas envoyer de télémétrie avec vos demandes.** Nous n’avons pas inspecté le trafic réseau."
        ],
        "items": [
          "La [politique de confidentialité](https://nanocollective.org/privacy) ne couvre que le site web, pas l’application.",
          "Selon la documentation du bac à sable, les outils personnalisés et les serveurs MCP ne sont pas isolés.",
          "Quelques commandes destructrices sont refusées dans tous les modes, mais la documentation précise que ce n’est pas une barrière de sécurité.",
          "Le projet est porté par un collectif ; nous n’avons trouvé ni société, ni adresse, ni droit applicable."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nanocoder face aux alternatives",
        "content": [
          "Ces agents de code en terminal figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Nanocoder",
            "À choisir si": "Vous voulez un agent communautaire en terminal avec un panneau VS Code",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[OpenCode](/fr/power-local-llm/opencode-review)",
            "À choisir si": "Vous voulez un agent en terminal avec plus de 75 fournisseurs",
            "Prix": "Cœur gratuit ; modèles hébergés payants ; MIT"
          },
          {
            "Outil": "[Aider](/fr/power-local-llm/aider-review)",
            "À choisir si": "Vous voulez un binôme de code en terminal avec des diffs git",
            "Prix": "Gratuit ; Apache 2.0"
          },
          {
            "Outil": "[Crush](/fr/power-local-llm/crush-review)",
            "À choisir si": "Vous voulez un agent soigné et acceptez une licence source disponible",
            "Prix": "Gratuit ; FSL-1.1-MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Nanocoder est-il gratuit ?",
            "a": "Oui, l’outil est sous licence MIT sans offre payante. Un fournisseur cloud facture l’usage des modèles."
          },
          {
            "q": "Nanocoder fonctionne-t-il hors ligne ?",
            "a": "Avec un modèle local, les appels au modèle restent sur votre machine ; la recherche web et la récupération de pages utilisent le réseau."
          },
          {
            "q": "Nanocoder est-il sûr ?",
            "a": "Il peut lancer des commandes en votre nom. Le bac à sable et le mode normal réduisent le risque sans l’éliminer ; ceci n’est pas un conseil de sécurité."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Nanocoder convient aux développeurs qui veulent un agent open source en terminal avec des modèles locaux et un panneau VS Code.",
          "Activez le bac à sable sous macOS ou Linux, restez en mode normal sur du code inconnu et augmentez le contexte pour Ollama."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page Nanocoder](https://docs.nanocollective.org/nanocoder) — page officielle du projet.",
          "[README sur GitHub](https://github.com/Nano-Collective/nanocoder) — fournisseurs, installation et principes.",
          "[Documentation de configuration](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — comportement du bac à sable.",
          "[Modes de développement](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — modes d’approbation.",
          "[Documentation tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — profils d’outils pour petits modèles.",
          "[Versions](https://github.com/Nano-Collective/nanocoder/releases) — version v1.32.0 et date.",
          "[Politique de confidentialité](https://nanocollective.org/privacy) — données du site web."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Fiche OpenCode](/fr/power-local-llm/opencode-review) — un autre agent open source en terminal.",
          "[Fiche Aider](/fr/power-local-llm/aider-review) — programmation en binôme dans le terminal.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "theme": "Overview & Reference",
    "title": "Nanocoder: el sandbox de la shell viene desactivado",
    "seoTitle": "Nanocoder: el sandbox de la shell está desactivado",
    "intro": "[Nanocoder](https://docs.nanocollective.org/nanocoder) es un agente de programación para la terminal con licencia MIT, creado por el Nano Collective. Tú pones el modelo: local con Ollama, LM Studio o llama.cpp, o de un proveedor en la nube. Conviene saber antes de empezar que los comandos de la shell solo se aíslan si lo activas. Este análisis se basa en la web, el repositorio y la documentación; PromptQuorum no ha instalado ni probado Nanocoder.",
    "metaDescription": "Nanocoder es un agente de código MIT para terminal con modelos locales o en la nube. El sandbox de la shell viene desactivado. Instalación y límites.",
    "twitterDescription": "Nanocoder: agente de código MIT para terminal, modelos locales o en la nube. El sandbox de la shell está desactivado. Sin probar.",
    "audience": "Desarrolladores que quieren un agente en terminal con un modelo local y necesitan antes los datos de seguridad e instalación.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nanocoder review",
    "targetKeywords": [
      "nanocoder análisis",
      "nanocoder ollama",
      "nanocoder sandbox",
      "instalar nanocoder",
      "nanocollective nanocoder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Nanocoder es un agente de programación gratuito con licencia MIT para la terminal, con modelos locales o proveedores en la nube.** Antes de darle tareas: según la documentación de configuración, los comandos de la shell se ejecutan con todos tus permisos de usuario mientras no actives el sandbox, y este no es compatible con Windows.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Nanocoder con modelos locales?",
        "answer": "Sí, según su documentación: Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI y otros servidores locales, además de proveedores en la nube.",
        "bullets": [
          "Licencia MIT; se instala con npm (Node.js 22 o posterior), Homebrew o Nix.",
          "Última versión leída: v1.32.0, publicada el 4 de noviembre de 2026.",
          "El proyecto incluye una extensión para VS Code."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Nanocoder",
        "anchor": "before-you-install"
      },
      {
        "label": "Conseguir Nanocoder",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Nanocoder",
        "anchor": "what-is"
      },
      {
        "label": "Modelos y uso local",
        "anchor": "models-and-local-use"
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
            "text": "Nanocoder es un agente de programación de código abierto para la terminal que trabaja con modelos locales o en la nube."
          },
          {
            "type": "plain-terms",
            "text": "Lo abres en la carpeta del proyecto, eliges un modelo y describes una tarea. Lee y edita archivos y ejecuta comandos; el modo que elijas decide cuándo pregunta antes."
          }
        ],
        "items": [
          "Gratis, con licencia MIT, creado por el Nano Collective.",
          "Modelos locales con Ollama, llama.cpp, LM Studio y otros servidores, o proveedores en la nube.",
          "Cinco modos, desde aprobar cada cambio hasta el modo yolo sin preguntas.",
          "El sandbox de la shell viene desactivado y no existe en Windows."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Nanocoder",
        "content": "**Decide cuánta libertad tiene el agente antes de la primera tarea.**",
        "items": [
          "Sandbox: la [documentación de configuración](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) dice que los comandos de la shell se ejecutan con todos tus permisos salvo que nanocoder.sandbox sea true. Aun así, el comando puede leer el resto de tus archivos, y Windows no es compatible.",
          "Modos: la [documentación de modos](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) dice que el modo yolo ejecuta cualquier herramienta sin preguntar; el modo no interactivo run usa auto-accept por defecto.",
          "Modelos locales pequeños: la [documentación de tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) dice que el perfil automático reduce las herramientas para modelos de hasta 15.000 millones de parámetros y oculta allí las herramientas MCP.",
          "Ollama: su [página de configuración](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) avisa de que la ventana de contexto predeterminada de Ollama es demasiado pequeña para un agente y explica cómo ampliarla.",
          "Datos: con un proveedor en la nube, tus peticiones y el contexto de código van a ese proveedor."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Nanocoder."
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Nanocoder",
        "content": [
          "**Instala Nanocoder con un comando y ejecuta nanocoder en la carpeta de tu proyecto.** El comando es npm install -g @nanocollective/nanocoder; Homebrew funciona en macOS y Linux, y también se documentan los flakes de Nix."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://docs.nanocollective.org/nanocoder)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        "note": "El paquete npm requiere Node.js 22 o posterior. No se indica un requisito de memoria para la herramienta; depende del modelo."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Nanocoder"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Nanocoder": "v1.32.0"
          },
          {
            "Atributo": "Última actualización",
            "Nanocoder": "Versión del 4 de noviembre de 2026; último cambio de código leído el 23 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Nanocoder": "MIT"
          },
          {
            "Atributo": "Plataformas",
            "Nanocoder": "macOS, Linux, Windows"
          },
          {
            "Atributo": "Precio",
            "Nanocoder": "Gratis; el coste del modelo depende del proveedor"
          },
          {
            "Atributo": "Desarrollador",
            "Nanocoder": "Nano Collective"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Nanocoder",
        "content": [
          "**Nanocoder lee y edita archivos y ejecuta comandos desde tu terminal.** La documentación cita los modos plan y architect, puntos de control, subagentes, comandos y herramientas propios, hooks, compatibilidad con MCP y un comando de revisión de código.",
          "La extensión de VS Code añade un chat lateral con vista previa de diferencias e inicia el agente por ti."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos y uso local",
        "content": [
          "**Nanocoder es híbrido: tú eliges el proveedor.** El fabricante dice que tu código no sale del equipo salvo que lo envíes a una API que hayas elegido."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Proveedores locales",
            "Según el proyecto": "Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI, llama-swap, Rapid-MLX, Atomic Chat"
          },
          {
            "Elemento": "Proveedores en la nube",
            "Según el proyecto": "OpenRouter, Anthropic, Google, OpenAI, Mistral, Groq y otros"
          },
          {
            "Elemento": "Modos",
            "Según el proyecto": "Normal, auto-accept, yolo, plan, architect"
          },
          {
            "Elemento": "Ampliaciones",
            "Según el proyecto": "Servidores MCP, herramientas propias, skills, hooks, VS Code"
          },
          {
            "Elemento": "Coste de la herramienta",
            "Según el proyecto": "Sin planes de pago, según el README"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El proyecto afirma que no envía telemetría con tus peticiones.** No hemos inspeccionado el tráfico de red."
        ],
        "items": [
          "La [política de privacidad](https://nanocollective.org/privacy) solo cubre la web, no la aplicación.",
          "Según la documentación del sandbox, las herramientas propias y los servidores MCP no se aíslan.",
          "Algunos comandos destructivos se rechazan en todos los modos, pero la documentación aclara que no es una barrera de seguridad.",
          "El proyecto lo mantiene un colectivo; no encontramos empresa, dirección ni legislación aplicable."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nanocoder frente a las alternativas",
        "content": [
          "Estos agentes de programación de terminal también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Nanocoder",
            "Elígela si": "Quieres un agente de terminal hecho por la comunidad con panel en VS Code",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[OpenCode](/es/power-local-llm/opencode-review)",
            "Elígela si": "Quieres un agente de terminal con más de 75 proveedores",
            "Precio": "Núcleo gratis; modelos alojados de pago; MIT"
          },
          {
            "Herramienta": "[Aider](/es/power-local-llm/aider-review)",
            "Elígela si": "Quieres programar en pareja en la terminal con diffs de git",
            "Precio": "Gratis; Apache 2.0"
          },
          {
            "Herramienta": "[Crush](/es/power-local-llm/crush-review)",
            "Elígela si": "Quieres un agente cuidado y aceptas una licencia de código disponible",
            "Precio": "Gratis; FSL-1.1-MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Nanocoder?",
            "a": "Sí, la herramienta tiene licencia MIT y no hay planes de pago. Un proveedor en la nube cobra el uso de los modelos."
          },
          {
            "q": "¿Funciona Nanocoder sin conexión?",
            "a": "Con un modelo local, las llamadas al modelo se quedan en tu equipo; la búsqueda y la descarga de páginas usan la red."
          },
          {
            "q": "¿Es seguro Nanocoder?",
            "a": "Puede ejecutar comandos en tu nombre. El sandbox y el modo normal reducen el riesgo, pero no lo eliminan; esto no es asesoramiento de seguridad."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Nanocoder encaja con quien quiera un agente de terminal de código abierto con modelos locales y panel en VS Code.",
          "Activa el sandbox en macOS o Linux, usa el modo normal con código desconocido y amplía el contexto de Ollama."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de Nanocoder](https://docs.nanocollective.org/nanocoder) — página oficial del proyecto.",
          "[README en GitHub](https://github.com/Nano-Collective/nanocoder) — proveedores, instalación y principios.",
          "[Documentación de configuración](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — comportamiento del sandbox.",
          "[Modos de desarrollo](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — modos de aprobación.",
          "[Documentación de tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — perfiles para modelos pequeños.",
          "[Versiones](https://github.com/Nano-Collective/nanocoder/releases) — versión v1.32.0 y fecha.",
          "[Política de privacidad](https://nanocollective.org/privacy) — datos de la web."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de OpenCode](/es/power-local-llm/opencode-review) — otro agente de terminal de código abierto.",
          "[Análisis de Aider](/es/power-local-llm/aider-review) — programación en pareja en terminal.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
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
    "theme": "Overview & Reference",
    "title": "Nanocoder: o sandbox do shell vem desativado",
    "seoTitle": "Nanocoder: o sandbox do shell vem desativado no início",
    "intro": "O [Nanocoder](https://docs.nanocollective.org/nanocoder) é um agente de programação para o terminal com licença MIT, criado pelo Nano Collective. Você traz o modelo: local com Ollama, LM Studio ou llama.cpp, ou de um provedor em nuvem. Antes de começar, saiba que os comandos do shell só são isolados se você ativar isso. Esta análise usa o site, o repositório e a documentação; a PromptQuorum não instalou nem testou o Nanocoder.",
    "metaDescription": "Nanocoder é um agente de código MIT para terminal com modelos locais ou em nuvem. O sandbox do shell vem desativado. Instalação, modos e limites.",
    "twitterDescription": "Nanocoder: agente de código MIT para terminal, modelos locais ou em nuvem. O sandbox do shell vem desativado. Sem teste.",
    "audience": "Desenvolvedores que querem um agente no terminal com modelo local e precisam antes dos fatos de segurança e instalação.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nanocoder review",
    "targetKeywords": [
      "nanocoder análise",
      "nanocoder ollama",
      "nanocoder sandbox",
      "instalar nanocoder",
      "nanocollective nanocoder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Nanocoder é um agente de programação gratuito com licença MIT para o terminal, com modelos locais ou provedores em nuvem.** Antes de dar tarefas a ele: segundo a documentação de configuração, os comandos do shell rodam com todas as suas permissões de usuário enquanto o sandbox não for ativado, e ele não funciona no Windows.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Nanocoder funciona com modelos locais?",
        "answer": "Sim, segundo a documentação: Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI e outros servidores locais, além de provedores em nuvem.",
        "bullets": [
          "Licença MIT; instalação por npm (Node.js 22 ou mais recente), Homebrew ou Nix.",
          "Última versão lida: v1.32.0, publicada em 4 de novembro de 2026.",
          "O projeto inclui uma extensão para o VS Code."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Nanocoder",
        "anchor": "before-you-install"
      },
      {
        "label": "Obter o Nanocoder",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Nanocoder faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelos e uso local",
        "anchor": "models-and-local-use"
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
        "label": "Leitura relacionada",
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
            "text": "O Nanocoder é um agente de programação de código aberto para o terminal que usa modelos locais ou em nuvem."
          },
          {
            "type": "plain-terms",
            "text": "Você o abre na pasta do projeto, escolhe um modelo e descreve a tarefa. Ele lê e edita arquivos e executa comandos; o modo escolhido decide quando ele pergunta antes."
          }
        ],
        "items": [
          "Gratuito, com licença MIT, feito pelo Nano Collective.",
          "Modelos locais com Ollama, llama.cpp, LM Studio e outros servidores, ou provedores em nuvem.",
          "Cinco modos, da aprovação de cada mudança ao modo yolo sem perguntas.",
          "O sandbox do shell vem desativado e não existe no Windows."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Nanocoder",
        "content": "**Decida quanta liberdade o agente terá antes da primeira tarefa.**",
        "items": [
          "Sandbox: a [documentação de configuração](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) diz que os comandos do shell rodam com todas as suas permissões, a menos que nanocoder.sandbox seja true. Mesmo assim o comando pode ler o resto dos seus arquivos, e o Windows não é suportado.",
          "Modos: a [documentação dos modos](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) diz que o modo yolo executa qualquer ferramenta sem perguntar; o modo não interativo run usa auto-accept por padrão.",
          "Modelos locais pequenos: a [documentação do tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) diz que o perfil automático reduz as ferramentas para modelos de até 15 bilhões de parâmetros e oculta ali as ferramentas MCP.",
          "Ollama: a [página de configuração](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) avisa que a janela de contexto padrão do Ollama é pequena demais para um agente e mostra como aumentá-la.",
          "Dados: com um provedor em nuvem, seus pedidos e o contexto de código vão para ele."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Nanocoder."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Nanocoder",
        "content": [
          "**Instale o Nanocoder com um comando e rode nanocoder na pasta do projeto.** O comando é npm install -g @nanocollective/nanocoder; o Homebrew funciona em macOS e Linux, e os flakes do Nix também são documentados."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://docs.nanocollective.org/nanocoder)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        "note": "O pacote npm exige Node.js 22 ou mais recente. Não há requisito de memória informado para a ferramenta; depende do modelo."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Nanocoder"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Nanocoder": "v1.32.0"
          },
          {
            "Atributo": "Última atualização",
            "Nanocoder": "Versão de 4 de novembro de 2026; última mudança de código lida em 23 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Nanocoder": "MIT"
          },
          {
            "Atributo": "Plataformas",
            "Nanocoder": "macOS, Linux, Windows"
          },
          {
            "Atributo": "Preço",
            "Nanocoder": "Grátis; o custo do modelo depende do provedor"
          },
          {
            "Atributo": "Desenvolvedor",
            "Nanocoder": "Nano Collective"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Nanocoder faz",
        "content": [
          "**O Nanocoder lê e edita arquivos e executa comandos a partir do terminal.** A documentação cita os modos plan e architect, checkpoints, subagentes, comandos e ferramentas próprios, hooks, suporte a MCP e um comando de revisão de código.",
          "A extensão do VS Code adiciona um chat lateral com prévia de diffs e inicia o agente para você."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos e uso local",
        "content": [
          "**O Nanocoder é híbrido: você escolhe o provedor.** O fabricante diz que seu código não sai da máquina, a menos que você o envie a uma API escolhida por você."
        ],
        "columns": [
          "Item",
          "Segundo o projeto"
        ],
        "rows": [
          {
            "Item": "Provedores locais",
            "Segundo o projeto": "Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI, llama-swap, Rapid-MLX, Atomic Chat"
          },
          {
            "Item": "Provedores em nuvem",
            "Segundo o projeto": "OpenRouter, Anthropic, Google, OpenAI, Mistral, Groq e outros"
          },
          {
            "Item": "Modos",
            "Segundo o projeto": "Normal, auto-accept, yolo, plan, architect"
          },
          {
            "Item": "Extensões",
            "Segundo o projeto": "Servidores MCP, ferramentas próprias, skills, hooks, VS Code"
          },
          {
            "Item": "Custo da ferramenta",
            "Segundo o projeto": "Sem planos pagos, segundo o README"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O projeto afirma não enviar telemetria com seus pedidos.** Não inspecionamos o tráfego de rede."
        ],
        "items": [
          "A [política de privacidade](https://nanocollective.org/privacy) cobre só o site, não o aplicativo.",
          "Segundo a documentação do sandbox, ferramentas próprias e servidores MCP não são isolados.",
          "Alguns comandos destrutivos são recusados em todos os modos, mas a documentação diz que isso não é uma barreira de segurança.",
          "O projeto é de um coletivo; não encontramos empresa, endereço nem lei aplicável."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nanocoder x alternativas",
        "content": [
          "Estes agentes de programação de terminal também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Nanocoder",
            "Escolha quando": "Você quer um agente de terminal feito pela comunidade, com painel no VS Code",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[OpenCode](/pt/power-local-llm/opencode-review)",
            "Escolha quando": "Você quer um agente de terminal com mais de 75 provedores",
            "Preço": "Núcleo grátis; modelos hospedados pagos; MIT"
          },
          {
            "Ferramenta": "[Aider](/pt/power-local-llm/aider-review)",
            "Escolha quando": "Você quer programar em par no terminal com diffs do git",
            "Preço": "Grátis; Apache 2.0"
          },
          {
            "Ferramenta": "[Crush](/pt/power-local-llm/crush-review)",
            "Escolha quando": "Você quer um agente bem acabado e aceita licença de código disponível",
            "Preço": "Grátis; FSL-1.1-MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Nanocoder é grátis?",
            "a": "Sim, a ferramenta tem licença MIT e não há planos pagos. Um provedor em nuvem cobra pelo uso dos modelos."
          },
          {
            "q": "O Nanocoder funciona offline?",
            "a": "Com um modelo local, as chamadas ao modelo ficam na sua máquina; busca e leitura de páginas usam a rede."
          },
          {
            "q": "O Nanocoder é seguro?",
            "a": "Ele pode executar comandos em seu nome. O sandbox e o modo normal reduzem o risco, mas não o eliminam; isto não é consultoria de segurança."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Nanocoder combina com quem quer um agente de terminal de código aberto com modelos locais e painel no VS Code.",
          "Ative o sandbox no macOS ou Linux, use o modo normal em código desconhecido e aumente o contexto do Ollama."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do Nanocoder](https://docs.nanocollective.org/nanocoder) — página oficial do projeto.",
          "[README no GitHub](https://github.com/Nano-Collective/nanocoder) — provedores, instalação e princípios.",
          "[Documentação de configuração](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — comportamento do sandbox.",
          "[Modos de desenvolvimento](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — modos de aprovação.",
          "[Documentação do tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — perfis para modelos pequenos.",
          "[Versões](https://github.com/Nano-Collective/nanocoder/releases) — versão v1.32.0 e data.",
          "[Política de privacidade](https://nanocollective.org/privacy) — dados do site."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do OpenCode](/pt/power-local-llm/opencode-review) — outro agente de terminal de código aberto.",
          "[Análise do Aider](/pt/power-local-llm/aider-review) — programação em par no terminal.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "theme": "Overview & Reference",
    "title": "Nanocoder：シェルのサンドボックスは初期状態でオフ",
    "seoTitle": "Nanocoder：シェルのサンドボックスは初期オフ",
    "intro": "[Nanocoder](https://docs.nanocollective.org/nanocoder)は、Nano Collectiveが作るMITライセンスのターミナル用コーディングエージェントです。モデルは自分で用意します。Ollama、LM Studio、llama.cppのローカルモデル、またはクラウドの提供元です。始める前に知っておきたいのは、シェルコマンドは設定を有効にしない限りサンドボックス化されないことです。本ページは公式サイト、リポジトリ、ドキュメントに基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Nanocoderはローカルやクラウドのモデルで使える無料のMIT製ターミナルコーディングエージェントです。シェルのサンドボックスは初期オフ。導入と制限を確認。",
    "twitterDescription": "Nanocoder：ローカル／クラウドのモデルに対応するMITのターミナルエージェント。サンドボックスは初期オフ。未テスト。",
    "audience": "ローカルモデルでターミナルエージェントを使いたく、安全性と導入の事実を先に知りたい開発者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nanocoder review",
    "targetKeywords": [
      "nanocoder レビュー",
      "nanocoder ollama",
      "nanocoder サンドボックス",
      "nanocoder インストール",
      "nanocollective nanocoder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Nanocoderは、ローカルモデルまたはクラウド提供元を使う無料のMITライセンス製ターミナルコーディングエージェントです。**作業を任せる前に確認してください。設定ドキュメントによると、サンドボックスを有効にしない限りシェルコマンドは利用者の全権限で実行され、サンドボックスはWindowsに対応していません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Nanocoderはローカルモデルで使えますか？",
        "answer": "はい。ドキュメントによると、Ollama、llama.cpp、LM Studio、MLX Server、vLLM、LocalAIなどのローカルサーバーと、クラウドの提供元に対応します。",
        "bullets": [
          "MITライセンス。npm（Node.js 22以降）、Homebrew、Nixで導入できます。",
          "確認した最新版は2026年11月4日公開のv1.32.0です。",
          "VS Code拡張機能が付属します。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Nanocoderをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Nanocoderの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Nanocoderでできること",
        "anchor": "what-is"
      },
      {
        "label": "モデルとローカル利用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "評価",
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
            "text": "Nanocoderは、ローカルまたはクラウドのモデルで動くオープンソースのターミナル用コーディングエージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "プロジェクトのフォルダで起動し、モデルを選んで作業を説明します。ファイルの読み書きとコマンド実行を行い、いつ確認するかはモードで決まります。"
          }
        ],
        "items": [
          "無料でMITライセンス。Nano Collectiveが開発しています。",
          "Ollama、llama.cpp、LM Studioなどのローカルモデル、またはクラウド提供元。",
          "モードは5つで、毎回の承認から確認なしのyoloモードまであります。",
          "シェルのサンドボックスは初期状態でオフで、Windowsでは使えません。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Nanocoderをインストールする前に",
        "content": "**最初の作業の前に、エージェントにどこまで任せるか決めてください。**",
        "items": [
          "サンドボックス：[設定ドキュメント](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)によると、nanocoder.sandboxをtrueにしない限り、シェルコマンドは利用者の全権限で実行されます。有効にしてもほかのファイルは読め、Windowsは非対応です。",
          "モード：[モードの説明](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md)では、yoloモードはすべてのツールを確認なしで実行し、非対話のrunモードは既定でauto-acceptです。",
          "小型のローカルモデル：[tuneの説明](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md)によると、自動プロファイルは150億パラメータまでのモデルでツールを減らし、MCPツールを隠します。",
          "Ollama：[設定ページ](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)は、Ollamaの既定のコンテキスト長がエージェント作業には小さすぎると注意し、広げ方を示しています。",
          "データ：クラウド提供元を使うと、依頼内容とコードの文脈はその提供元に送られます。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはNanocoderをインストール・テストしていません。"
      },
      "getIt": {
        "id": "get-it",
        "title": "Nanocoderの入手方法",
        "content": [
          "**1つのコマンドで導入し、プロジェクトのフォルダでnanocoderを実行します。**コマンドはnpm install -g @nanocollective/nanocoderです。HomebrewはmacOSとLinuxで使え、Nix flakesも案内されています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://docs.nanocollective.org/nanocoder)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        "note": "npmパッケージはNode.js 22以降が必要です。ツール自体のメモリ要件は示されておらず、使うモデル次第です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Nanocoder"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Nanocoder": "v1.32.0"
          },
          {
            "項目": "最終更新",
            "Nanocoder": "2026年11月4日のリリース。確認した最新のコード変更は2026年12月23日"
          },
          {
            "項目": "ライセンス",
            "Nanocoder": "MIT"
          },
          {
            "項目": "対応環境",
            "Nanocoder": "macOS、Linux、Windows"
          },
          {
            "項目": "価格",
            "Nanocoder": "無料（モデル費用は提供元による）"
          },
          {
            "項目": "開発元",
            "Nanocoder": "Nano Collective"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Nanocoderでできること",
        "content": [
          "**Nanocoderはターミナルからファイルを読み書きし、コマンドを実行します。**ドキュメントには、planとarchitectの確認モード、チェックポイント、サブエージェント、独自コマンドとツール、フック、MCP対応、コードレビューのコマンドが挙げられています。",
          "VS Code拡張機能は差分プレビュー付きのサイドバーチャットを追加し、エージェントも自動で起動します。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "モデルとローカル利用",
        "content": [
          "**Nanocoderはハイブリッド型で、提供元は利用者が選びます。**開発元は、選んだAPIに送らない限りコードはマシンから出ないとしています。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "ローカル提供元",
            "プロジェクトの説明": "Ollama、llama.cpp、LM Studio、MLX Server、vLLM、LocalAI、llama-swap、Rapid-MLX、Atomic Chat"
          },
          {
            "項目": "クラウド提供元",
            "プロジェクトの説明": "OpenRouter、Anthropic、Google、OpenAI、Mistral、Groqなど"
          },
          {
            "項目": "モード",
            "プロジェクトの説明": "Normal、auto-accept、yolo、plan、architect"
          },
          {
            "項目": "拡張",
            "プロジェクトの説明": "MCPサーバー、独自ツール、スキル、フック、VS Code"
          },
          {
            "項目": "ツールの費用",
            "プロジェクトの説明": "READMEによると有料プランなし"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プロジェクトは、依頼内容をテレメトリーとして送らないとしています。**通信内容は確認していません。"
        ],
        "items": [
          "[プライバシーポリシー](https://nanocollective.org/privacy)の対象はウェブサイトのみで、アプリは含みません。",
          "サンドボックスの説明では、独自ツールとMCPサーバーは隔離されません。",
          "一部の破壊的なコマンドは全モードで拒否されますが、ドキュメントは安全の境界ではないとしています。",
          "運営はコミュニティ団体で、会社、住所、準拠法は見つかりませんでした。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nanocoderと代替ツール",
        "content": [
          "次のターミナル用コーディングエージェントもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Nanocoder",
            "向いている場合": "VS Codeのサイドバーがあるコミュニティ製のターミナルエージェントが欲しい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[OpenCode](/ja/power-local-llm/opencode-review)",
            "向いている場合": "75以上の提供元に対応するターミナル向けエージェントが欲しい",
            "価格": "本体は無料、ホスト型モデルは有料、MIT"
          },
          {
            "ツール": "[Aider](/ja/power-local-llm/aider-review)",
            "向いている場合": "gitの差分と連携するターミナルのペアプログラマが欲しい",
            "価格": "無料、Apache 2.0"
          },
          {
            "ツール": "[Crush](/ja/power-local-llm/crush-review)",
            "向いている場合": "作り込まれたエージェントが欲しく、ソース公開型ライセンスを許容できる",
            "価格": "無料、FSL-1.1-MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Nanocoderは無料ですか？",
            "a": "はい。ツールはMITライセンスで有料プランはありません。クラウド提供元はモデル利用料を請求します。"
          },
          {
            "q": "オフラインで動きますか？",
            "a": "ローカルモデルならモデル呼び出しは手元で完結します。Web検索やページ取得は通信します。"
          },
          {
            "q": "Nanocoderは安全ですか？",
            "a": "利用者の権限でコマンドを実行できます。サンドボックスと通常モードは危険を減らしますがなくしません。セキュリティ助言ではありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": [
          "Nanocoderは、ローカルモデルとVS Codeサイドバーを使えるオープンソースのターミナルエージェントを求める開発者に向きます。",
          "macOSやLinuxではサンドボックスを有効にし、慣れないコードでは通常モードを使い、Ollamaのコンテキストを広げてください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Nanocoderのページ](https://docs.nanocollective.org/nanocoder) — 公式プロジェクトページ。",
          "[GitHubのREADME](https://github.com/Nano-Collective/nanocoder) — 提供元、導入、方針。",
          "[設定ドキュメント](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — サンドボックスの挙動。",
          "[開発モード](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — 承認モード。",
          "[tuneの説明](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — 小型モデル向けツール構成。",
          "[リリース](https://github.com/Nano-Collective/nanocoder/releases) — 版v1.32.0と日付。",
          "[プライバシーポリシー](https://nanocollective.org/privacy) — ウェブサイトのデータ。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenCodeの紹介](/ja/power-local-llm/opencode-review) — 別のオープンソースのターミナルエージェント。",
          "[Aiderの紹介](/ja/power-local-llm/aider-review) — ターミナルでのペアプログラミング。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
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
    "theme": "Overview & Reference",
    "title": "Nanocoder：Shell 沙箱默认处于关闭状态",
    "seoTitle": "Nanocoder 评测：Shell 沙箱默认处于关闭状态",
    "intro": "[Nanocoder](https://docs.nanocollective.org/nanocoder) 是 Nano Collective 开发的 MIT 许可终端编程智能体。模型由你提供：通过 Ollama、LM Studio 或 llama.cpp 使用本地模型，或使用云端服务商。开始前需要知道：除非你手动启用，否则 shell 命令不会在沙箱中运行。本页依据官网、代码仓库和文档编写；PromptQuorum 未安装或测试过 Nanocoder。",
    "metaDescription": "Nanocoder 是支持本地或云端模型的免费 MIT 终端编程智能体，Shell 沙箱默认关闭。本文核对安装方式、小模型限制、审批模式以及各项数据流向。",
    "twitterDescription": "Nanocoder：支持本地或云端模型的 MIT 终端编程智能体，Shell 沙箱默认关闭。仅阅读资料，未实测。",
    "audience": "想用本地模型运行终端智能体、需要先了解安全与安装事实的开发者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nanocoder review",
    "targetKeywords": [
      "nanocoder 评测",
      "nanocoder ollama",
      "nanocoder 沙箱",
      "nanocoder 安装",
      "nanocollective nanocoder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Nanocoder 是一款免费、MIT 许可的终端编程智能体，可使用本地模型或云端服务商。**交给它任务前请注意：配置文档指出，未启用沙箱时，shell 命令以你的全部用户权限运行，且该沙箱不支持 Windows。",
    "quickAnswerTop": {
      "zh": {
        "question": "Nanocoder 支持本地模型吗？",
        "answer": "支持。文档列出 Ollama、llama.cpp、LM Studio、MLX Server、vLLM、LocalAI 等本地服务器，同时支持云端服务商。",
        "bullets": [
          "MIT 许可；可用 npm（Node.js 22 及以上）、Homebrew 或 Nix 安装。",
          "读取到的最新版本为2026年11月4日发布的 v1.32.0。",
          "项目附带 VS Code 扩展。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Nanocoder 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "获取 Nanocoder",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Nanocoder 能做什么",
        "anchor": "what-is"
      },
      {
        "label": "模型与本地使用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代工具",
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
        "label": "延伸阅读",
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
            "text": "Nanocoder 是一款可使用本地或云端模型的开源终端编程智能体。"
          },
          {
            "type": "plain-terms",
            "text": "在项目文件夹中启动，选择模型并描述任务。它会读写文件、执行命令，何时先征求同意取决于所选模式。"
          }
        ],
        "items": [
          "免费、MIT 许可，由 Nano Collective 开发。",
          "通过 Ollama、llama.cpp、LM Studio 等使用本地模型，或使用云端服务商。",
          "五种模式，从每次改动都需批准到无任何提示的 yolo 模式。",
          "Shell 沙箱默认关闭，Windows 上不可用。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Nanocoder 之前",
        "content": "**在第一个任务之前，先决定给智能体多大权限。**",
        "items": [
          "沙箱：[配置文档](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)指出，除非将 nanocoder.sandbox 设为 true，shell 命令以你的全部权限运行。即便启用，命令仍可读取其他文件，且不支持 Windows。",
          "模式：[模式说明](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md)指出 yolo 模式执行任何工具都不提示；非交互的 run 模式默认为 auto-accept。",
          "小型本地模型：[tune 说明](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md)指出，自动工具配置会为 150 亿参数以内的模型缩减工具，并隐藏 MCP 工具。",
          "Ollama：其[配置页](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)提醒 Ollama 默认上下文窗口对智能体工作过小，并说明如何调大。",
          "数据：使用云端服务商时，你的请求和代码上下文会发给该服务商。"
        ],
        "note": "读取于2026年12月25日；PromptQuorum 未安装或测试过 Nanocoder。"
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Nanocoder",
        "content": [
          "**一行命令安装，然后在项目文件夹中运行 nanocoder。**命令为 npm install -g @nanocollective/nanocoder；Homebrew 适用于 macOS 和 Linux，文档也介绍了 Nix flakes。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官网](https://docs.nanocollective.org/nanocoder)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            "项目": "版本发布",
            "链接": "[版本发布](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        "note": "npm 包需要 Node.js 22 或更高版本。工具本身未给出内存要求，取决于所运行的模型。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Nanocoder"
        ],
        "rows": [
          {
            "属性": "版本",
            "Nanocoder": "v1.32.0"
          },
          {
            "属性": "最后更新",
            "Nanocoder": "2026年11月4日发布；读取到的最新代码改动为2026年12月23日"
          },
          {
            "属性": "许可证",
            "Nanocoder": "MIT"
          },
          {
            "属性": "平台",
            "Nanocoder": "macOS、Linux、Windows"
          },
          {
            "属性": "价格",
            "Nanocoder": "免费；模型费用取决于服务商"
          },
          {
            "属性": "开发者",
            "Nanocoder": "Nano Collective"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Nanocoder 能做什么",
        "content": [
          "**Nanocoder 在终端中读写文件并执行 shell 命令。**文档列出了 plan 和 architect 审查模式、检查点、子智能体、自定义命令与工具、钩子、MCP 支持和代码审查命令。",
          "VS Code 扩展提供带差异预览的侧边栏聊天，并自动启动智能体。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "模型与本地使用",
        "content": [
          "**Nanocoder 是混合型：服务商由你选择。**开发方称，除非你把代码发送给所选 API，否则代码不会离开你的机器。"
        ],
        "columns": [
          "项目",
          "项目说明"
        ],
        "rows": [
          {
            "项目": "本地服务商",
            "项目说明": "Ollama、llama.cpp、LM Studio、MLX Server、vLLM、LocalAI、llama-swap、Rapid-MLX、Atomic Chat"
          },
          {
            "项目": "云端服务商",
            "项目说明": "OpenRouter、Anthropic、Google、OpenAI、Mistral、Groq 等"
          },
          {
            "项目": "模式",
            "项目说明": "Normal、auto-accept、yolo、plan、architect"
          },
          {
            "项目": "扩展",
            "项目说明": "MCP 服务器、自定义工具、技能、钩子、VS Code"
          },
          {
            "项目": "工具费用",
            "项目说明": "README 称没有付费档位"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**项目称不会以遥测方式发送你的请求。**我们未检查网络流量。"
        ],
        "items": [
          "[隐私政策](https://nanocollective.org/privacy)只涵盖网站，不涵盖应用。",
          "沙箱文档指出，自定义工具和 MCP 服务器不受沙箱限制。",
          "少数破坏性命令在任何模式下都会被拒绝，但文档称这并非安全边界。",
          "项目由社区团体维护；未找到公司、地址或适用法律。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nanocoder 与替代工具",
        "content": [
          "以下终端编程智能体也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Nanocoder",
            "适合场景": "想要带 VS Code 侧边栏的社区开发终端智能体",
            "价格": "免费；MIT"
          },
          {
            "工具": "[OpenCode](/zh/power-local-llm/opencode-review)",
            "适合场景": "想要支持 75 个以上服务商的终端智能体",
            "价格": "核心免费；托管模型收费；MIT"
          },
          {
            "工具": "[Aider](/zh/power-local-llm/aider-review)",
            "适合场景": "想要与 git 差异紧密结合的终端结对编程工具",
            "价格": "免费；Apache 2.0"
          },
          {
            "工具": "[Crush](/zh/power-local-llm/crush-review)",
            "适合场景": "想要打磨精细的终端智能体且接受源码可见许可",
            "价格": "免费；FSL-1.1-MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Nanocoder 免费吗？",
            "a": "免费。工具采用 MIT 许可，没有付费档位。云端服务商按模型使用量收费。"
          },
          {
            "q": "Nanocoder 能离线使用吗？",
            "a": "使用本地模型时模型调用留在本机；网页搜索和抓取工具会联网。"
          },
          {
            "q": "Nanocoder 安全吗？",
            "a": "它能以你的身份执行命令。沙箱和普通模式可降低风险但无法消除；本文不构成安全建议。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Nanocoder 适合想用本地模型和 VS Code 侧边栏的开源终端智能体用户。",
          "在 macOS 或 Linux 上启用沙箱，处理陌生代码时使用普通模式，并为 Ollama 调大上下文。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Nanocoder 页面](https://docs.nanocollective.org/nanocoder) — 官方项目页。",
          "[GitHub README](https://github.com/Nano-Collective/nanocoder) — 服务商、安装与项目原则。",
          "[配置文档](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — 沙箱行为。",
          "[开发模式](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — 审批模式。",
          "[tune 文档](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — 小模型的工具配置。",
          "[版本发布](https://github.com/Nano-Collective/nanocoder/releases) — 版本 v1.32.0 与日期。",
          "[隐私政策](https://nanocollective.org/privacy) — 网站数据处理。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[OpenCode 介绍](/zh/power-local-llm/opencode-review) — 另一款开源终端智能体。",
          "[Aider 介绍](/zh/power-local-llm/aider-review) — 终端结对编程。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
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
    "theme": "Overview & Reference",
    "title": "Nanocoder: عزل أوامر الطرفية معطّل افتراضيًا",
    "seoTitle": "مراجعة Nanocoder: عزل أوامر الطرفية معطّل افتراضيًا",
    "intro": "[Nanocoder](https://docs.nanocollective.org/nanocoder) وكيل برمجة للطرفية برخصة MIT من Nano Collective. أنت تختار النموذج: محليًا عبر Ollama أو LM Studio أو llama.cpp، أو لدى مزوّد سحابي. ومن المهم قبل البدء أن أوامر الطرفية لا تُعزل إلا إذا فعّلت ذلك. تستند هذه المراجعة إلى الموقع والمستودع والتوثيق؛ ولم تثبّت PromptQuorum البرنامج أو تختبره.",
    "metaDescription": "Nanocoder وكيل برمجة مجاني برخصة MIT للطرفية بنماذج محلية أو سحابية. عزل الأوامر معطّل افتراضيًا. التثبيت والأوضاع وحدود النماذج الصغيرة.",
    "twitterDescription": "Nanocoder: وكيل برمجة MIT للطرفية بنماذج محلية أو سحابية، وعزل الأوامر معطّل افتراضيًا. قراءة للمصادر دون اختبار.",
    "audience": "المطوّرون الذين يريدون وكيلًا في الطرفية مع نموذج محلي ويحتاجون أولًا إلى معرفة الأمان والإعداد.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nanocoder review",
    "targetKeywords": [
      "مراجعة nanocoder",
      "nanocoder ollama",
      "nanocoder sandbox",
      "تثبيت nanocoder",
      "nanocollective nanocoder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Nanocoder وكيل برمجة مجاني برخصة MIT للطرفية يعمل مع نماذج محلية أو مزوّدين سحابيين.** قبل تكليفه بمهمة: بحسب توثيق الإعدادات تعمل أوامر الطرفية بكامل صلاحياتك ما لم تُفعّل العزل، والعزل غير مدعوم على Windows.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Nanocoder مع النماذج المحلية؟",
        "answer": "نعم، بحسب توثيقه: Ollama وllama.cpp وLM Studio وMLX Server وvLLM وLocalAI وخوادم محلية أخرى، إضافة إلى المزوّدين السحابيين.",
        "bullets": [
          "رخصة MIT؛ يُثبَّت عبر npm (مع Node.js 22 أو أحدث) أو Homebrew أو Nix.",
          "أحدث إصدار قرأناه: v1.32.0، نُشر في 4 نوفمبر 2026.",
          "يتضمن المشروع إضافة لـ VS Code."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Nanocoder",
        "anchor": "before-you-install"
      },
      {
        "label": "الحصول على Nanocoder",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل Nanocoder",
        "anchor": "what-is"
      },
      {
        "label": "النماذج والاستخدام المحلي",
        "anchor": "models-and-local-use"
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
        "label": "الحكم",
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
            "text": "Nanocoder وكيل برمجة مفتوح المصدر للطرفية يعمل مع نماذج محلية أو سحابية."
          },
          {
            "type": "plain-terms",
            "text": "تشغّله في مجلد المشروع وتختار نموذجًا وتصف المهمة. يقرأ الملفات ويعدّلها وينفّذ الأوامر؛ والوضع الذي تختاره يحدّد متى يسأل أولًا."
          }
        ],
        "items": [
          "مجاني وبرخصة MIT، من تطوير Nano Collective.",
          "نماذج محلية عبر Ollama وllama.cpp وLM Studio وغيرها، أو مزوّدون سحابيون.",
          "خمسة أوضاع، من الموافقة على كل تغيير إلى وضع yolo بلا أي سؤال.",
          "عزل أوامر الطرفية معطّل افتراضيًا وغير متاح على Windows."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Nanocoder",
        "content": "**حدّد مقدار الحرية التي تمنحها للوكيل قبل أول مهمة.**",
        "items": [
          "العزل: يقول [توثيق الإعدادات](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) إن أوامر الطرفية تعمل بكامل صلاحياتك ما لم يكن nanocoder.sandbox بقيمة true. وحتى عندها يستطيع الأمر قراءة بقية ملفاتك، ولا يُدعم Windows.",
          "الأوضاع: يقول [توثيق الأوضاع](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) إن وضع yolo ينفّذ كل أداة دون سؤال، ووضع run غير التفاعلي يستخدم auto-accept افتراضيًا.",
          "النماذج المحلية الصغيرة: يقول [توثيق tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) إن الملف التلقائي يقلّص الأدوات للنماذج حتى 15 مليار معامل ويخفي أدوات MCP فيها.",
          "Ollama: تحذّر [صفحة الإعداد](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md) من أن نافذة السياق الافتراضية في Ollama صغيرة جدًا لعمل الوكيل وتشرح توسيعها.",
          "البيانات: مع مزوّد سحابي تذهب طلباتك وسياق الشيفرة إليه."
        ],
        "note": "اطّلعنا عليها في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت Nanocoder أو اختباره."
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Nanocoder",
        "content": [
          "**ثبّت Nanocoder بأمر واحد ثم شغّل nanocoder في مجلد مشروعك.** الأمر هو npm install -g @nanocollective/nanocoder؛ ويعمل Homebrew على macOS وLinux، كما يوثّق المشروع استخدام Nix flakes."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[الموقع الرسمي](https://docs.nanocollective.org/nanocoder)"
          },
          {
            "العنصر": "التوثيق",
            "الرابط": "[التوثيق](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            "العنصر": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            "العنصر": "الرخصة",
            "الرابط": "[الرخصة](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        "note": "تتطلب حزمة npm إصدار Node.js 22 أو أحدث. لا يُذكر متطلب ذاكرة للأداة نفسها؛ فهو يعتمد على النموذج."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Nanocoder"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Nanocoder": "v1.32.0"
          },
          {
            "الخاصية": "آخر تحديث",
            "Nanocoder": "إصدار 4 نوفمبر 2026؛ وآخر تغيير للشيفرة قرأناه 23 ديسمبر 2026"
          },
          {
            "الخاصية": "الرخصة",
            "Nanocoder": "MIT"
          },
          {
            "الخاصية": "المنصات",
            "Nanocoder": "macOS وLinux وWindows"
          },
          {
            "الخاصية": "السعر",
            "Nanocoder": "مجاني؛ تكلفة النموذج بحسب المزوّد"
          },
          {
            "الخاصية": "المطوّر",
            "Nanocoder": "Nano Collective"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل Nanocoder",
        "content": [
          "**يقرأ Nanocoder الملفات ويعدّلها وينفّذ الأوامر من الطرفية.** يذكر التوثيق وضعَي المراجعة plan وarchitect ونقاط الاستعادة والوكلاء الفرعيين والأوامر والأدوات المخصصة والخطافات ودعم MCP وأمر مراجعة الشيفرة.",
          "تضيف إضافة VS Code محادثة جانبية مع معاينة للفروقات وتشغّل الوكيل نيابةً عنك."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "النماذج والاستخدام المحلي",
        "content": [
          "**Nanocoder أداة هجينة: أنت تختار المزوّد.** تقول الجهة المطوّرة إن شيفرتك لا تغادر جهازك ما لم ترسلها إلى واجهة برمجية اخترتها."
        ],
        "columns": [
          "العنصر",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "العنصر": "المزوّدون المحليون",
            "ما يقوله المشروع": "Ollama وllama.cpp وLM Studio وMLX Server وvLLM وLocalAI وllama-swap وRapid-MLX وAtomic Chat"
          },
          {
            "العنصر": "المزوّدون السحابيون",
            "ما يقوله المشروع": "OpenRouter وAnthropic وGoogle وOpenAI وMistral وGroq وغيرهم"
          },
          {
            "العنصر": "الأوضاع",
            "ما يقوله المشروع": "Normal وauto-accept وyolo وplan وarchitect"
          },
          {
            "العنصر": "التوسعة",
            "ما يقوله المشروع": "خوادم MCP وأدوات مخصصة ومهارات وخطافات وVS Code"
          },
          {
            "العنصر": "تكلفة الأداة",
            "ما يقوله المشروع": "لا توجد خطط مدفوعة بحسب README"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يقول المشروع إنه لا يرسل طلباتك ضمن أي قياس عن بُعد.** لم نفحص حركة الشبكة."
        ],
        "items": [
          "تغطي [سياسة الخصوصية](https://nanocollective.org/privacy) الموقع فقط لا التطبيق.",
          "بحسب توثيق العزل، لا تخضع الأدوات المخصصة وخوادم MCP للعزل.",
          "تُرفض بعض الأوامر المدمّرة في كل الأوضاع، لكن التوثيق يقول إن ذلك ليس حدًّا أمنيًا.",
          "المشروع تديره مجموعة مجتمعية؛ ولم نجد شركة أو عنوانًا أو قانونًا واجب التطبيق."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nanocoder مقارنةً بالبدائل",
        "content": [
          "وكلاء البرمجة عبر الطرفية التالية مدرجة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Nanocoder",
            "اختره عندما": "تريد وكيلًا للطرفية من تطوير المجتمع مع لوحة في VS Code",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[OpenCode](/ar/power-local-llm/opencode-review)",
            "اختره عندما": "تريد وكيلًا للطرفية مع أكثر من 75 مزوّدًا",
            "السعر": "النواة مجانية؛ نماذج مستضافة مدفوعة؛ MIT"
          },
          {
            "الأداة": "[Aider](/ar/power-local-llm/aider-review)",
            "اختره عندما": "تريد برمجة ثنائية في الطرفية مع فروقات git",
            "السعر": "مجاني؛ Apache 2.0"
          },
          {
            "الأداة": "[Crush](/ar/power-local-llm/crush-review)",
            "اختره عندما": "تريد وكيلًا مصقولًا وتقبل رخصة المصدر المتاح",
            "السعر": "مجاني؛ FSL-1.1-MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Nanocoder مجاني؟",
            "a": "نعم، الأداة برخصة MIT دون خطط مدفوعة. يحاسبك المزوّد السحابي على استخدام النماذج."
          },
          {
            "q": "هل يعمل Nanocoder دون اتصال؟",
            "a": "مع نموذج محلي تبقى استدعاءات النموذج على جهازك؛ أما البحث وجلب الصفحات فيستخدمان الشبكة."
          },
          {
            "q": "هل Nanocoder آمن؟",
            "a": "يستطيع تنفيذ أوامر باسمك. يقلّل العزل والوضع العادي الخطر ولا يزيلانه؛ وهذه ليست استشارة أمنية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب Nanocoder المطوّرين الذين يريدون وكيلًا مفتوح المصدر للطرفية مع نماذج محلية ولوحة في VS Code.",
          "فعّل العزل على macOS أو Linux، واستخدم الوضع العادي مع الشيفرة غير المألوفة، ووسّع السياق في Ollama."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة Nanocoder](https://docs.nanocollective.org/nanocoder) — صفحة المشروع الرسمية.",
          "[ملف README على GitHub](https://github.com/Nano-Collective/nanocoder) — المزوّدون والتثبيت والمبادئ.",
          "[توثيق الإعدادات](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — سلوك العزل.",
          "[أوضاع التطوير](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — أوضاع الموافقة.",
          "[توثيق tune](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — ملفات الأدوات للنماذج الصغيرة.",
          "[الإصدارات](https://github.com/Nano-Collective/nanocoder/releases) — الإصدار v1.32.0 وتاريخه.",
          "[سياسة الخصوصية](https://nanocollective.org/privacy) — بيانات الموقع."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل آخر مفتوح المصدر للطرفية.",
          "[مراجعة Aider](/ar/power-local-llm/aider-review) — برمجة ثنائية في الطرفية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Overview & Reference",
    "title": "Nanocoder: 셸 샌드박스는 기본적으로 꺼져 있습니다",
    "seoTitle": "Nanocoder 리뷰: 셸 샌드박스는 기본값이 꺼짐",
    "intro": "[Nanocoder](https://docs.nanocollective.org/nanocoder)는 Nano Collective가 만든 MIT 라이선스 터미널 코딩 에이전트입니다. 모델은 직접 고릅니다. Ollama, LM Studio, llama.cpp의 로컬 모델이나 클라우드 제공업체입니다. 시작 전에 알아둘 점은 셸 명령이 설정을 켜야만 샌드박스에서 실행된다는 것입니다. 이 글은 웹사이트, 저장소, 문서를 바탕으로 하며 PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Nanocoder는 로컬·클라우드 모델을 쓰는 무료 MIT 터미널 코딩 에이전트입니다. 셸 샌드박스는 기본값이 꺼짐이며 설치와 모드, 한계를 확인했습니다.",
    "twitterDescription": "Nanocoder: 로컬·클라우드 모델용 MIT 터미널 에이전트. 셸 샌드박스는 기본적으로 꺼져 있습니다. 테스트하지 않았습니다.",
    "audience": "로컬 모델로 터미널 에이전트를 쓰려 하며 보안과 설치 정보를 먼저 확인하려는 개발자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "nanocoder review",
    "targetKeywords": [
      "nanocoder 리뷰",
      "nanocoder ollama",
      "nanocoder 샌드박스",
      "nanocoder 설치",
      "nanocollective nanocoder"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Nanocoder는 로컬 모델이나 클라우드 제공업체를 쓰는 무료 MIT 터미널 코딩 에이전트입니다.** 작업을 맡기기 전에 확인하세요. 설정 문서에 따르면 샌드박스를 켜지 않으면 셸 명령이 사용자 권한 전체로 실행되며, 샌드박스는 Windows를 지원하지 않습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Nanocoder는 로컬 모델을 지원하나요?",
        "answer": "네. 문서에 따르면 Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI 등 로컬 서버와 클라우드 제공업체를 지원합니다.",
        "bullets": [
          "MIT 라이선스이며 npm(Node.js 22 이상), Homebrew, Nix로 설치합니다.",
          "확인한 최신 버전은 2026년 11월 4일에 공개된 v1.32.0입니다.",
          "VS Code 확장이 포함되어 있습니다."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Nanocoder 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Nanocoder 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Nanocoder의 기능",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 사용",
        "anchor": "models-and-local-use"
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
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Nanocoder는 로컬 또는 클라우드 모델과 작동하는 오픈소스 터미널 코딩 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "프로젝트 폴더에서 실행해 모델을 고르고 작업을 설명합니다. 파일을 읽고 고치며 명령을 실행하고, 언제 먼저 물을지는 모드가 정합니다."
          }
        ],
        "items": [
          "무료이며 MIT 라이선스, Nano Collective가 개발합니다.",
          "Ollama, llama.cpp, LM Studio 등의 로컬 모델이나 클라우드 제공업체.",
          "모든 변경마다 승인하는 모드부터 확인 없는 yolo 모드까지 다섯 가지.",
          "셸 샌드박스는 기본적으로 꺼져 있고 Windows에서는 쓸 수 없습니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Nanocoder 설치 전에",
        "content": "**첫 작업 전에 에이전트에 얼마나 맡길지 정하세요.**",
        "items": [
          "샌드박스: [설정 문서](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md)에 따르면 nanocoder.sandbox를 true로 하지 않으면 셸 명령이 사용자 권한 전체로 실행됩니다. 켜도 다른 파일은 읽을 수 있고 Windows는 지원하지 않습니다.",
          "모드: [모드 문서](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md)에 따르면 yolo 모드는 모든 도구를 확인 없이 실행하며, 비대화형 run 모드의 기본값은 auto-accept입니다.",
          "작은 로컬 모델: [tune 문서](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md)에 따르면 자동 프로필은 150억 파라미터 이하 모델의 도구를 줄이고 MCP 도구를 숨깁니다.",
          "Ollama: [설정 페이지](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/providers/ollama.md)는 Ollama 기본 컨텍스트 창이 에이전트 작업에 너무 작다고 경고하고 늘리는 법을 안내합니다.",
          "데이터: 클라우드 제공업체를 쓰면 요청과 코드 맥락이 그 업체로 전달됩니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 Nanocoder를 설치하거나 테스트하지 않았습니다."
      },
      "getIt": {
        "id": "get-it",
        "title": "Nanocoder 받기",
        "content": [
          "**명령 한 줄로 설치한 뒤 프로젝트 폴더에서 nanocoder를 실행합니다.** 명령은 npm install -g @nanocollective/nanocoder입니다. Homebrew는 macOS와 Linux에서 쓸 수 있고 Nix flakes도 안내합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://docs.nanocollective.org/nanocoder)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://docs.nanocollective.org/nanocoder/docs)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/Nano-Collective/nanocoder)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/Nano-Collective/nanocoder/releases)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/Nano-Collective/nanocoder/blob/main/LICENSE)"
          }
        ],
        "note": "npm 패키지는 Node.js 22 이상이 필요합니다. 도구 자체의 메모리 요구 사항은 없으며 실행하는 모델에 따라 다릅니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Nanocoder"
        ],
        "rows": [
          {
            "속성": "버전",
            "Nanocoder": "v1.32.0"
          },
          {
            "속성": "마지막 업데이트",
            "Nanocoder": "2026년 11월 4일 릴리스, 확인한 최근 코드 변경 2026년 12월 23일"
          },
          {
            "속성": "라이선스",
            "Nanocoder": "MIT"
          },
          {
            "속성": "플랫폼",
            "Nanocoder": "macOS, Linux, Windows"
          },
          {
            "속성": "가격",
            "Nanocoder": "무료. 모델 비용은 제공업체에 따름"
          },
          {
            "속성": "개발사",
            "Nanocoder": "Nano Collective"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Nanocoder의 기능",
        "content": [
          "**Nanocoder는 터미널에서 파일을 읽고 고치며 명령을 실행합니다.** 문서에는 plan·architect 검토 모드, 체크포인트, 하위 에이전트, 사용자 명령과 도구, 훅, MCP 지원, 코드 리뷰 명령이 있습니다.",
          "VS Code 확장은 diff 미리보기가 있는 사이드바 채팅을 더하고 에이전트를 대신 실행합니다."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "모델과 로컬 사용",
        "content": [
          "**Nanocoder는 하이브리드 도구로, 제공업체는 사용자가 고릅니다.** 개발 측은 선택한 API로 보내지 않는 한 코드가 기기를 벗어나지 않는다고 밝힙니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명"
        ],
        "rows": [
          {
            "항목": "로컬 제공업체",
            "프로젝트 설명": "Ollama, llama.cpp, LM Studio, MLX Server, vLLM, LocalAI, llama-swap, Rapid-MLX, Atomic Chat"
          },
          {
            "항목": "클라우드 제공업체",
            "프로젝트 설명": "OpenRouter, Anthropic, Google, OpenAI, Mistral, Groq 등"
          },
          {
            "항목": "모드",
            "프로젝트 설명": "Normal, auto-accept, yolo, plan, architect"
          },
          {
            "항목": "확장",
            "프로젝트 설명": "MCP 서버, 사용자 도구, 스킬, 훅, VS Code"
          },
          {
            "항목": "도구 비용",
            "프로젝트 설명": "README에 따르면 유료 등급 없음"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**프로젝트는 요청 내용을 원격 측정으로 보내지 않는다고 밝힙니다.** 네트워크 트래픽은 확인하지 않았습니다."
        ],
        "items": [
          "[개인정보 처리방침](https://nanocollective.org/privacy)은 앱이 아니라 웹사이트만 다룹니다.",
          "샌드박스 문서에 따르면 사용자 도구와 MCP 서버는 격리되지 않습니다.",
          "일부 파괴적 명령은 모든 모드에서 거부되지만 문서는 보안 경계가 아니라고 설명합니다.",
          "커뮤니티 단체가 운영하며 회사, 주소, 준거법은 찾지 못했습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Nanocoder와 대안 비교",
        "content": [
          "다음 터미널 코딩 에이전트도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Nanocoder",
            "이럴 때 선택": "VS Code 사이드바가 있는 커뮤니티 터미널 에이전트를 원할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[OpenCode](/ko/power-local-llm/opencode-review)",
            "이럴 때 선택": "75개 이상 제공업체를 지원하는 터미널 에이전트를 원할 때",
            "가격": "코어 무료, 호스팅 모델 유료, MIT"
          },
          {
            "도구": "[Aider](/ko/power-local-llm/aider-review)",
            "이럴 때 선택": "git diff와 함께 쓰는 터미널 페어 프로그래밍을 원할 때",
            "가격": "무료, Apache 2.0"
          },
          {
            "도구": "[Crush](/ko/power-local-llm/crush-review)",
            "이럴 때 선택": "완성도 높은 에이전트를 원하고 소스 공개형 라이선스를 받아들일 때",
            "가격": "무료, FSL-1.1-MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Nanocoder는 무료인가요?",
            "a": "네. MIT 라이선스이고 유료 등급이 없습니다. 클라우드 제공업체는 모델 사용료를 청구합니다."
          },
          {
            "q": "오프라인에서 작동하나요?",
            "a": "로컬 모델을 쓰면 모델 호출은 기기 안에서 끝나며, 웹 검색과 가져오기는 네트워크를 씁니다."
          },
          {
            "q": "Nanocoder는 안전한가요?",
            "a": "사용자 권한으로 명령을 실행할 수 있습니다. 샌드박스와 일반 모드는 위험을 줄일 뿐 없애지 않으며, 이 글은 보안 자문이 아닙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Nanocoder는 로컬 모델과 VS Code 사이드바를 갖춘 오픈소스 터미널 에이전트를 원하는 개발자에게 맞습니다.",
          "macOS나 Linux에서는 샌드박스를 켜고, 낯선 코드에는 일반 모드를 쓰며, Ollama의 컨텍스트를 늘리세요."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Nanocoder 페이지](https://docs.nanocollective.org/nanocoder) — 공식 프로젝트 페이지.",
          "[GitHub README](https://github.com/Nano-Collective/nanocoder) — 제공업체, 설치, 원칙.",
          "[설정 문서](https://github.com/Nano-Collective/nanocoder/blob/main/docs/configuration/index.md) — 샌드박스 동작.",
          "[개발 모드](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/development-modes.md) — 승인 모드.",
          "[tune 문서](https://github.com/Nano-Collective/nanocoder/blob/main/docs/features/tune.md) — 작은 모델용 도구 프로필.",
          "[릴리스](https://github.com/Nano-Collective/nanocoder/releases) — v1.32.0 버전과 날짜.",
          "[개인정보 처리방침](https://nanocollective.org/privacy) — 웹사이트 데이터."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 다른 오픈소스 터미널 에이전트.",
          "[Aider 리뷰](/ko/power-local-llm/aider-review) — 터미널 페어 프로그래밍.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
